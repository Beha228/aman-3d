(()=>{var Fi={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Oi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},df=0,Bc=1,pf=2;var $h=1,ec=2,Gn=3,ui=0,Ve=1,Wn=2,li=0,hs=1,Qr=2,zc=3,kc=4,mf=5,Ti=100,gf=101,_f=102,xf=103,vf=104,yf=200,Mf=201,bf=202,Sf=203,Da=204,Ua=205,Ef=206,wf=207,Tf=208,Af=209,Rf=210,Cf=211,Pf=212,If=213,Lf=214,Na=0,Fa=1,Oa=2,ps=3,Ba=4,za=5,ka=6,Ha=7,Jh=0,Df=1,Uf=2,ci=0,Nf=1,Ff=2,Of=3,Bf=4,Co=5,zf=6,Ts=7;var Kh=300,ms=301,gs=302,Va=303,Ga=304,Po=306,_s=1e3,Ci=1001,Wa=1002,rn=1003,kf=1004;var br=1005;var je=1006,ea=1007;var Xn=1008;var Zn=1009,jh=1010,Qh=1011,tr=1012,nc=1013,Pi=1014,In=1015,Un=1016,ic=1017,sc=1018,xs=1020,tu=35902,eu=1021,nu=1022,En=1023,iu=1024,su=1025,us=1026,vs=1027,rc=1028,oc=1029,ru=1030,ac=1031;var lc=1033,Zr=33776,$r=33777,Jr=33778,Kr=33779,Xa=35840,qa=35841,Ya=35842,Za=35843,$a=36196,Ja=37492,Ka=37496,ja=37808,Qa=37809,tl=37810,el=37811,nl=37812,il=37813,sl=37814,rl=37815,ol=37816,al=37817,ll=37818,cl=37819,hl=37820,ul=37821,jr=36492,fl=36494,dl=36495,ou=36283,pl=36284,ml=36285,gl=36286;var to=2300,_l=2301,na=2302,Hc=2400,Vc=2401,Gc=2402;var Hf=3200,Vf=3201;var au=0,Gf=1,Ke="",Je="srgb",As="srgb-linear",Io="linear",le="srgb";var qi=7680;var Wc=519,Wf=512,Xf=513,qf=514,lu=515,Yf=516,Zf=517,$f=518,Jf=519,Xc=35044;var qc="300 es",qn=2e3,eo=2001,$n=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},ke=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Yc=1234567,$s=Math.PI/180,er=180/Math.PI;function Bi(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ke[i&255]+ke[i>>8&255]+ke[i>>16&255]+ke[i>>24&255]+"-"+ke[t&255]+ke[t>>8&255]+"-"+ke[t>>16&15|64]+ke[t>>24&255]+"-"+ke[e&63|128]+ke[e>>8&255]+"-"+ke[e>>16&255]+ke[e>>24&255]+ke[n&255]+ke[n>>8&255]+ke[n>>16&255]+ke[n>>24&255]).toLowerCase()}function Ie(i,t,e){return Math.max(t,Math.min(e,i))}function cc(i,t){return(i%t+t)%t}function Kf(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function jf(i,t,e){return i!==t?(e-i)/(t-i):0}function Js(i,t,e){return(1-e)*i+e*t}function Qf(i,t,e,n){return Js(i,t,1-Math.exp(-e*n))}function td(i,t=1){return t-Math.abs(cc(i,t*2)-t)}function ed(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function nd(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function id(i,t){return i+Math.floor(Math.random()*(t-i+1))}function sd(i,t){return i+Math.random()*(t-i)}function rd(i){return i*(.5-Math.random())}function od(i){i!==void 0&&(Yc=i);let t=Yc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function ad(i){return i*$s}function ld(i){return i*er}function cd(i){return(i&i-1)===0&&i!==0}function hd(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function ud(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function fd(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),f=r((t-n)/2),p=o((t-n)/2),u=r((n-t)/2),g=o((n-t)/2);switch(s){case"XYX":i.set(a*h,l*f,l*p,a*c);break;case"YZY":i.set(l*p,a*h,l*f,a*c);break;case"ZXZ":i.set(l*f,l*p,a*h,a*c);break;case"XZX":i.set(a*h,l*g,l*u,a*c);break;case"YXY":i.set(l*u,a*h,l*g,a*c);break;case"ZYZ":i.set(l*g,l*u,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function as(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function We(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var cu={DEG2RAD:$s,RAD2DEG:er,generateUUID:Bi,clamp:Ie,euclideanModulo:cc,mapLinear:Kf,inverseLerp:jf,lerp:Js,damp:Qf,pingpong:td,smoothstep:ed,smootherstep:nd,randInt:id,randFloat:sd,randFloatSpread:rd,seededRandom:od,degToRad:ad,radToDeg:ld,isPowerOfTwo:cd,ceilPowerOfTwo:hd,floorPowerOfTwo:ud,setQuaternionFromProperEuler:fd,normalize:We,denormalize:as},gt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ie(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},$t=class i{constructor(t,e,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],f=n[7],p=n[2],u=n[5],g=n[8],v=s[0],d=s[3],_=s[6],w=s[1],M=s[4],y=s[7],z=s[2],P=s[5],T=s[8];return r[0]=o*v+a*w+l*z,r[3]=o*d+a*M+l*P,r[6]=o*_+a*y+l*T,r[1]=c*v+h*w+f*z,r[4]=c*d+h*M+f*P,r[7]=c*_+h*y+f*T,r[2]=p*v+u*w+g*z,r[5]=p*d+u*M+g*P,r[8]=p*_+u*y+g*T,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=h*o-a*c,p=a*l-h*r,u=c*r-o*l,g=e*f+n*p+s*u;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return t[0]=f*v,t[1]=(s*c-h*n)*v,t[2]=(a*n-s*o)*v,t[3]=p*v,t[4]=(h*e-s*l)*v,t[5]=(s*r-a*e)*v,t[6]=u*v,t[7]=(n*l-c*e)*v,t[8]=(o*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(ia.makeScale(t,e)),this}rotate(t){return this.premultiply(ia.makeRotation(-t)),this}translate(t,e){return this.premultiply(ia.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},ia=new $t;function hu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function nr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function dd(){let i=nr("canvas");return i.style.display="block",i}var Zc={};function Ys(i){i in Zc||(Zc[i]=!0,console.warn(i))}function pd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function md(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function gd(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var ee={enabled:!0,workingColorSpace:As,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===le&&(i.r=Yn(i.r),i.g=Yn(i.g),i.b=Yn(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===le&&(i.r=fs(i.r),i.g=fs(i.g),i.b=fs(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Ke?Io:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Yn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function fs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var $c=[.64,.33,.3,.6,.15,.06],Jc=[.2126,.7152,.0722],Kc=[.3127,.329],jc=new $t().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Qc=new $t().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ee.define({[As]:{primaries:$c,whitePoint:Kc,transfer:Io,toXYZ:jc,fromXYZ:Qc,luminanceCoefficients:Jc,workingColorSpaceConfig:{unpackColorSpace:Je},outputColorSpaceConfig:{drawingBufferColorSpace:Je}},[Je]:{primaries:$c,whitePoint:Kc,transfer:le,toXYZ:jc,fromXYZ:Qc,luminanceCoefficients:Jc,outputColorSpaceConfig:{drawingBufferColorSpace:Je}}});var Yi,xl=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Yi===void 0&&(Yi=nr("canvas")),Yi.width=t.width,Yi.height=t.height;let n=Yi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Yi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=nr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Yn(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Yn(e[n]/255)*255):e[n]=Yn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},_d=0,no=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:_d++}),this.uuid=Bi(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(sa(s[o].image)):r.push(sa(s[o]))}else r=sa(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function sa(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?xl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var xd=0,ze=class i extends $n{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Ci,s=Ci,r=je,o=Xn,a=En,l=Zn,c=i.DEFAULT_ANISOTROPY,h=Ke){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:xd++}),this.uuid=Bi(),this.name="",this.source=new no(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new gt(0,0),this.repeat=new gt(1,1),this.center=new gt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $t,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Kh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case _s:t.x=t.x-Math.floor(t.x);break;case Ci:t.x=t.x<0?0:1;break;case Wa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case _s:t.y=t.y-Math.floor(t.y);break;case Ci:t.y=t.y<0?0:1;break;case Wa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ze.DEFAULT_IMAGE=null;ze.DEFAULT_MAPPING=Kh;ze.DEFAULT_ANISOTROPY=1;var ve=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],p=l[1],u=l[5],g=l[9],v=l[2],d=l[6],_=l[10];if(Math.abs(h-p)<.01&&Math.abs(f-v)<.01&&Math.abs(g-d)<.01){if(Math.abs(h+p)<.1&&Math.abs(f+v)<.1&&Math.abs(g+d)<.1&&Math.abs(c+u+_-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,y=(u+1)/2,z=(_+1)/2,P=(h+p)/4,T=(f+v)/4,A=(g+d)/4;return M>y&&M>z?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=P/n,r=T/n):y>z?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=P/s,r=A/s):z<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(z),n=T/r,s=A/r),this.set(n,s,r,e),this}let w=Math.sqrt((d-g)*(d-g)+(f-v)*(f-v)+(p-h)*(p-h));return Math.abs(w)<.001&&(w=1),this.x=(d-g)/w,this.y=(f-v)/w,this.z=(p-h)/w,this.w=Math.acos((c+u+_-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},vl=class extends $n{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ve(0,0,t,e),this.scissorTest=!1,this.viewport=new ve(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:je,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new ze(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new no(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Jn=class extends vl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},io=class extends ze{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=rn,this.minFilter=rn,this.wrapR=Ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var yl=class extends ze{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=rn,this.minFilter=rn,this.wrapR=Ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var on=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],p=r[o+0],u=r[o+1],g=r[o+2],v=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f;return}if(a===1){t[e+0]=p,t[e+1]=u,t[e+2]=g,t[e+3]=v;return}if(f!==v||l!==p||c!==u||h!==g){let d=1-a,_=l*p+c*u+h*g+f*v,w=_>=0?1:-1,M=1-_*_;if(M>Number.EPSILON){let z=Math.sqrt(M),P=Math.atan2(z,_*w);d=Math.sin(d*P)/z,a=Math.sin(a*P)/z}let y=a*w;if(l=l*d+p*y,c=c*d+u*y,h=h*d+g*y,f=f*d+v*y,d===1-a){let z=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=z,c*=z,h*=z,f*=z}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[o],p=r[o+1],u=r[o+2],g=r[o+3];return t[e]=a*g+h*f+l*u-c*p,t[e+1]=l*g+h*p+c*f-a*u,t[e+2]=c*g+h*u+a*p-l*f,t[e+3]=h*g-a*f-l*p-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),f=a(r/2),p=l(n/2),u=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=p*h*f+c*u*g,this._y=c*u*f-p*h*g,this._z=c*h*g+p*u*f,this._w=c*h*f-p*u*g;break;case"YXZ":this._x=p*h*f+c*u*g,this._y=c*u*f-p*h*g,this._z=c*h*g-p*u*f,this._w=c*h*f+p*u*g;break;case"ZXY":this._x=p*h*f-c*u*g,this._y=c*u*f+p*h*g,this._z=c*h*g+p*u*f,this._w=c*h*f-p*u*g;break;case"ZYX":this._x=p*h*f-c*u*g,this._y=c*u*f+p*h*g,this._z=c*h*g-p*u*f,this._w=c*h*f+p*u*g;break;case"YZX":this._x=p*h*f+c*u*g,this._y=c*u*f+p*h*g,this._z=c*h*g-p*u*f,this._w=c*h*f-p*u*g;break;case"XZY":this._x=p*h*f-c*u*g,this._y=c*u*f-p*h*g,this._z=c*h*g+p*u*f,this._w=c*h*f+p*u*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],f=e[10],p=n+a+f;if(p>0){let u=.5/Math.sqrt(p+1);this._w=.25/u,this._x=(h-l)*u,this._y=(r-c)*u,this._z=(o-s)*u}else if(n>a&&n>f){let u=2*Math.sqrt(1+n-a-f);this._w=(h-l)/u,this._x=.25*u,this._y=(s+o)/u,this._z=(r+c)/u}else if(a>f){let u=2*Math.sqrt(1+a-n-f);this._w=(r-c)/u,this._x=(s+o)/u,this._y=.25*u,this._z=(l+h)/u}else{let u=2*Math.sqrt(1+f-n-a);this._w=(o-s)/u,this._x=(r+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ie(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let u=1-e;return this._w=u*o+e*this._w,this._x=u*n+e*this._x,this._y=u*s+e*this._y,this._z=u*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),f=Math.sin((1-e)*h)/c,p=Math.sin(e*h)/c;return this._w=o*f+this._w*p,this._x=n*f+this._x*p,this._y=s*f+this._y*p,this._z=r*f+this._z*p,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(th.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(th.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),f=2*(r*n-o*e);return this.x=e+l*c+o*f-a*h,this.y=n+l*h+a*c-r*f,this.z=s+l*f+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ra.copy(this).projectOnVector(t),this.sub(ra)}reflect(t){return this.sub(ra.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ie(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ra=new B,th=new on,Kn=class{constructor(t=new B(1/0,1/0,1/0),e=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Mn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Mn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Mn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Mn):Mn.fromBufferAttribute(r,o),Mn.applyMatrix4(t.matrixWorld),this.expandByPoint(Mn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Sr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Sr.copy(n.boundingBox)),Sr.applyMatrix4(t.matrixWorld),this.union(Sr)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Mn),Mn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Hs),Er.subVectors(this.max,Hs),Zi.subVectors(t.a,Hs),$i.subVectors(t.b,Hs),Ji.subVectors(t.c,Hs),ni.subVectors($i,Zi),ii.subVectors(Ji,$i),vi.subVectors(Zi,Ji);let e=[0,-ni.z,ni.y,0,-ii.z,ii.y,0,-vi.z,vi.y,ni.z,0,-ni.x,ii.z,0,-ii.x,vi.z,0,-vi.x,-ni.y,ni.x,0,-ii.y,ii.x,0,-vi.y,vi.x,0];return!oa(e,Zi,$i,Ji,Er)||(e=[1,0,0,0,1,0,0,0,1],!oa(e,Zi,$i,Ji,Er))?!1:(wr.crossVectors(ni,ii),e=[wr.x,wr.y,wr.z],oa(e,Zi,$i,Ji,Er))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Mn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Mn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Bn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Bn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Bn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Bn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Bn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Bn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Bn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Bn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Bn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Bn=[new B,new B,new B,new B,new B,new B,new B,new B],Mn=new B,Sr=new Kn,Zi=new B,$i=new B,Ji=new B,ni=new B,ii=new B,vi=new B,Hs=new B,Er=new B,wr=new B,yi=new B;function oa(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){yi.fromArray(i,r);let a=s.x*Math.abs(yi.x)+s.y*Math.abs(yi.y)+s.z*Math.abs(yi.z),l=t.dot(yi),c=e.dot(yi),h=n.dot(yi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var vd=new Kn,Vs=new B,aa=new B,Ii=class{constructor(t=new B,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):vd.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Vs.subVectors(t,this.center);let e=Vs.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Vs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(aa.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Vs.copy(t.center).add(aa)),this.expandByPoint(Vs.copy(t.center).sub(aa))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},zn=new B,la=new B,Tr=new B,si=new B,ca=new B,Ar=new B,ha=new B,ys=class{constructor(t=new B,e=new B(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,zn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=zn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(zn.copy(this.origin).addScaledVector(this.direction,e),zn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){la.copy(t).add(e).multiplyScalar(.5),Tr.copy(e).sub(t).normalize(),si.copy(this.origin).sub(la);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Tr),a=si.dot(this.direction),l=-si.dot(Tr),c=si.lengthSq(),h=Math.abs(1-o*o),f,p,u,g;if(h>0)if(f=o*l-a,p=o*a-l,g=r*h,f>=0)if(p>=-g)if(p<=g){let v=1/h;f*=v,p*=v,u=f*(f+o*p+2*a)+p*(o*f+p+2*l)+c}else p=r,f=Math.max(0,-(o*p+a)),u=-f*f+p*(p+2*l)+c;else p=-r,f=Math.max(0,-(o*p+a)),u=-f*f+p*(p+2*l)+c;else p<=-g?(f=Math.max(0,-(-o*r+a)),p=f>0?-r:Math.min(Math.max(-r,-l),r),u=-f*f+p*(p+2*l)+c):p<=g?(f=0,p=Math.min(Math.max(-r,-l),r),u=p*(p+2*l)+c):(f=Math.max(0,-(o*r+a)),p=f>0?r:Math.min(Math.max(-r,-l),r),u=-f*f+p*(p+2*l)+c);else p=o>0?-r:r,f=Math.max(0,-(o*p+a)),u=-f*f+p*(p+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(la).addScaledVector(Tr,p),u}intersectSphere(t,e){zn.subVectors(t.center,this.origin);let n=zn.dot(this.direction),s=zn.dot(zn)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,p=this.origin;return c>=0?(n=(t.min.x-p.x)*c,s=(t.max.x-p.x)*c):(n=(t.max.x-p.x)*c,s=(t.min.x-p.x)*c),h>=0?(r=(t.min.y-p.y)*h,o=(t.max.y-p.y)*h):(r=(t.max.y-p.y)*h,o=(t.min.y-p.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-p.z)*f,l=(t.max.z-p.z)*f):(a=(t.max.z-p.z)*f,l=(t.min.z-p.z)*f),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,zn)!==null}intersectTriangle(t,e,n,s,r){ca.subVectors(e,t),Ar.subVectors(n,t),ha.crossVectors(ca,Ar);let o=this.direction.dot(ha),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;si.subVectors(this.origin,t);let l=a*this.direction.dot(Ar.crossVectors(si,Ar));if(l<0)return null;let c=a*this.direction.dot(ca.cross(si));if(c<0||l+c>o)return null;let h=-a*si.dot(ha);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ce=class i{constructor(t,e,n,s,r,o,a,l,c,h,f,p,u,g,v,d){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,f,p,u,g,v,d)}set(t,e,n,s,r,o,a,l,c,h,f,p,u,g,v,d){let _=this.elements;return _[0]=t,_[4]=e,_[8]=n,_[12]=s,_[1]=r,_[5]=o,_[9]=a,_[13]=l,_[2]=c,_[6]=h,_[10]=f,_[14]=p,_[3]=u,_[7]=g,_[11]=v,_[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Ki.setFromMatrixColumn(t,0).length(),r=1/Ki.setFromMatrixColumn(t,1).length(),o=1/Ki.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let p=o*h,u=o*f,g=a*h,v=a*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=u+g*c,e[5]=p-v*c,e[9]=-a*l,e[2]=v-p*c,e[6]=g+u*c,e[10]=o*l}else if(t.order==="YXZ"){let p=l*h,u=l*f,g=c*h,v=c*f;e[0]=p+v*a,e[4]=g*a-u,e[8]=o*c,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=u*a-g,e[6]=v+p*a,e[10]=o*l}else if(t.order==="ZXY"){let p=l*h,u=l*f,g=c*h,v=c*f;e[0]=p-v*a,e[4]=-o*f,e[8]=g+u*a,e[1]=u+g*a,e[5]=o*h,e[9]=v-p*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let p=o*h,u=o*f,g=a*h,v=a*f;e[0]=l*h,e[4]=g*c-u,e[8]=p*c+v,e[1]=l*f,e[5]=v*c+p,e[9]=u*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let p=o*l,u=o*c,g=a*l,v=a*c;e[0]=l*h,e[4]=v-p*f,e[8]=g*f+u,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=u*f+g,e[10]=p-v*f}else if(t.order==="XZY"){let p=o*l,u=o*c,g=a*l,v=a*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=p*f+v,e[5]=o*h,e[9]=u*f-g,e[2]=g*f-u,e[6]=a*h,e[10]=v*f+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(yd,t,Md)}lookAt(t,e,n){let s=this.elements;return nn.subVectors(t,e),nn.lengthSq()===0&&(nn.z=1),nn.normalize(),ri.crossVectors(n,nn),ri.lengthSq()===0&&(Math.abs(n.z)===1?nn.x+=1e-4:nn.z+=1e-4,nn.normalize(),ri.crossVectors(n,nn)),ri.normalize(),Rr.crossVectors(nn,ri),s[0]=ri.x,s[4]=Rr.x,s[8]=nn.x,s[1]=ri.y,s[5]=Rr.y,s[9]=nn.y,s[2]=ri.z,s[6]=Rr.z,s[10]=nn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],f=n[5],p=n[9],u=n[13],g=n[2],v=n[6],d=n[10],_=n[14],w=n[3],M=n[7],y=n[11],z=n[15],P=s[0],T=s[4],A=s[8],x=s[12],m=s[1],b=s[5],D=s[9],S=s[13],C=s[2],L=s[6],U=s[10],O=s[14],F=s[3],$=s[7],rt=s[11],ht=s[15];return r[0]=o*P+a*m+l*C+c*F,r[4]=o*T+a*b+l*L+c*$,r[8]=o*A+a*D+l*U+c*rt,r[12]=o*x+a*S+l*O+c*ht,r[1]=h*P+f*m+p*C+u*F,r[5]=h*T+f*b+p*L+u*$,r[9]=h*A+f*D+p*U+u*rt,r[13]=h*x+f*S+p*O+u*ht,r[2]=g*P+v*m+d*C+_*F,r[6]=g*T+v*b+d*L+_*$,r[10]=g*A+v*D+d*U+_*rt,r[14]=g*x+v*S+d*O+_*ht,r[3]=w*P+M*m+y*C+z*F,r[7]=w*T+M*b+y*L+z*$,r[11]=w*A+M*D+y*U+z*rt,r[15]=w*x+M*S+y*O+z*ht,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],f=t[6],p=t[10],u=t[14],g=t[3],v=t[7],d=t[11],_=t[15];return g*(+r*l*f-s*c*f-r*a*p+n*c*p+s*a*u-n*l*u)+v*(+e*l*u-e*c*p+r*o*p-s*o*u+s*c*h-r*l*h)+d*(+e*c*f-e*a*u-r*o*f+n*o*u+r*a*h-n*c*h)+_*(-s*a*h-e*l*f+e*a*p+s*o*f-n*o*p+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=t[9],p=t[10],u=t[11],g=t[12],v=t[13],d=t[14],_=t[15],w=f*d*c-v*p*c+v*l*u-a*d*u-f*l*_+a*p*_,M=g*p*c-h*d*c-g*l*u+o*d*u+h*l*_-o*p*_,y=h*v*c-g*f*c+g*a*u-o*v*u-h*a*_+o*f*_,z=g*f*l-h*v*l-g*a*p+o*v*p+h*a*d-o*f*d,P=e*w+n*M+s*y+r*z;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/P;return t[0]=w*T,t[1]=(v*p*r-f*d*r-v*s*u+n*d*u+f*s*_-n*p*_)*T,t[2]=(a*d*r-v*l*r+v*s*c-n*d*c-a*s*_+n*l*_)*T,t[3]=(f*l*r-a*p*r-f*s*c+n*p*c+a*s*u-n*l*u)*T,t[4]=M*T,t[5]=(h*d*r-g*p*r+g*s*u-e*d*u-h*s*_+e*p*_)*T,t[6]=(g*l*r-o*d*r-g*s*c+e*d*c+o*s*_-e*l*_)*T,t[7]=(o*p*r-h*l*r+h*s*c-e*p*c-o*s*u+e*l*u)*T,t[8]=y*T,t[9]=(g*f*r-h*v*r-g*n*u+e*v*u+h*n*_-e*f*_)*T,t[10]=(o*v*r-g*a*r+g*n*c-e*v*c-o*n*_+e*a*_)*T,t[11]=(h*a*r-o*f*r-h*n*c+e*f*c+o*n*u-e*a*u)*T,t[12]=z*T,t[13]=(h*v*s-g*f*s+g*n*p-e*v*p-h*n*d+e*f*d)*T,t[14]=(g*a*s-o*v*s-g*n*l+e*v*l+o*n*d-e*a*d)*T,t[15]=(o*f*s-h*a*s+h*n*l-e*f*l-o*n*p+e*a*p)*T,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,f=a+a,p=r*c,u=r*h,g=r*f,v=o*h,d=o*f,_=a*f,w=l*c,M=l*h,y=l*f,z=n.x,P=n.y,T=n.z;return s[0]=(1-(v+_))*z,s[1]=(u+y)*z,s[2]=(g-M)*z,s[3]=0,s[4]=(u-y)*P,s[5]=(1-(p+_))*P,s[6]=(d+w)*P,s[7]=0,s[8]=(g+M)*T,s[9]=(d-w)*T,s[10]=(1-(p+v))*T,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Ki.set(s[0],s[1],s[2]).length(),o=Ki.set(s[4],s[5],s[6]).length(),a=Ki.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],bn.copy(this);let c=1/r,h=1/o,f=1/a;return bn.elements[0]*=c,bn.elements[1]*=c,bn.elements[2]*=c,bn.elements[4]*=h,bn.elements[5]*=h,bn.elements[6]*=h,bn.elements[8]*=f,bn.elements[9]*=f,bn.elements[10]*=f,e.setFromRotationMatrix(bn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=qn){let l=this.elements,c=2*r/(e-t),h=2*r/(n-s),f=(e+t)/(e-t),p=(n+s)/(n-s),u,g;if(a===qn)u=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===eo)u=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=u,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=qn){let l=this.elements,c=1/(e-t),h=1/(n-s),f=1/(o-r),p=(e+t)*c,u=(n+s)*h,g,v;if(a===qn)g=(o+r)*f,v=-2*f;else if(a===eo)g=r*f,v=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-p,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-u,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ki=new B,bn=new ce,yd=new B(0,0,0),Md=new B(1,1,1),ri=new B,Rr=new B,nn=new B,eh=new ce,nh=new on,Ln=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],f=s[2],p=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(Ie(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ie(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ie(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-f,u),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ie(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(p,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ie(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-Ie(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return eh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(eh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return nh.setFromEuler(this),this.setFromQuaternion(nh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ln.DEFAULT_ORDER="XYZ";var ir=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},bd=0,ih=new B,ji=new on,kn=new ce,Cr=new B,Gs=new B,Sd=new B,Ed=new on,sh=new B(1,0,0),rh=new B(0,1,0),oh=new B(0,0,1),ah={type:"added"},wd={type:"removed"},Qi={type:"childadded",child:null},ua={type:"childremoved",child:null},De=class i extends $n{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:bd++}),this.uuid=Bi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new B,e=new Ln,n=new on,s=new B(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ce},normalMatrix:{value:new $t}}),this.matrix=new ce,this.matrixWorld=new ce,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ir,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ji.setFromAxisAngle(t,e),this.quaternion.multiply(ji),this}rotateOnWorldAxis(t,e){return ji.setFromAxisAngle(t,e),this.quaternion.premultiply(ji),this}rotateX(t){return this.rotateOnAxis(sh,t)}rotateY(t){return this.rotateOnAxis(rh,t)}rotateZ(t){return this.rotateOnAxis(oh,t)}translateOnAxis(t,e){return ih.copy(t).applyQuaternion(this.quaternion),this.position.add(ih.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(sh,t)}translateY(t){return this.translateOnAxis(rh,t)}translateZ(t){return this.translateOnAxis(oh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(kn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Cr.copy(t):Cr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Gs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?kn.lookAt(Gs,Cr,this.up):kn.lookAt(Cr,Gs,this.up),this.quaternion.setFromRotationMatrix(kn),s&&(kn.extractRotation(s.matrixWorld),ji.setFromRotationMatrix(kn),this.quaternion.premultiply(ji.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ah),Qi.child=t,this.dispatchEvent(Qi),Qi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(wd),ua.child=t,this.dispatchEvent(ua),ua.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),kn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),kn.multiply(t.parent.matrixWorld)),t.applyMatrix4(kn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ah),Qi.child=t,this.dispatchEvent(Qi),Qi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gs,t,Sd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gs,Ed,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),f=o(t.shapes),p=o(t.skeletons),u=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),p.length>0&&(n.skeletons=p),u.length>0&&(n.animations=u),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};De.DEFAULT_UP=new B(0,1,0);De.DEFAULT_MATRIX_AUTO_UPDATE=!0;De.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Sn=new B,Hn=new B,fa=new B,Vn=new B,ts=new B,es=new B,lh=new B,da=new B,pa=new B,ma=new B,ga=new ve,_a=new ve,xa=new ve,Ai=class i{constructor(t=new B,e=new B,n=new B){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Sn.subVectors(t,e),s.cross(Sn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Sn.subVectors(s,e),Hn.subVectors(n,e),fa.subVectors(t,e);let o=Sn.dot(Sn),a=Sn.dot(Hn),l=Sn.dot(fa),c=Hn.dot(Hn),h=Hn.dot(fa),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let p=1/f,u=(c*l-a*h)*p,g=(o*h-a*l)*p;return r.set(1-u-g,g,u)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Vn)===null?!1:Vn.x>=0&&Vn.y>=0&&Vn.x+Vn.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Vn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Vn.x),l.addScaledVector(o,Vn.y),l.addScaledVector(a,Vn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return ga.setScalar(0),_a.setScalar(0),xa.setScalar(0),ga.fromBufferAttribute(t,e),_a.fromBufferAttribute(t,n),xa.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(ga,r.x),o.addScaledVector(_a,r.y),o.addScaledVector(xa,r.z),o}static isFrontFacing(t,e,n,s){return Sn.subVectors(n,e),Hn.subVectors(t,e),Sn.cross(Hn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Sn.subVectors(this.c,this.b),Hn.subVectors(this.a,this.b),Sn.cross(Hn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;ts.subVectors(s,n),es.subVectors(r,n),da.subVectors(t,n);let l=ts.dot(da),c=es.dot(da);if(l<=0&&c<=0)return e.copy(n);pa.subVectors(t,s);let h=ts.dot(pa),f=es.dot(pa);if(h>=0&&f<=h)return e.copy(s);let p=l*f-h*c;if(p<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(ts,o);ma.subVectors(t,r);let u=ts.dot(ma),g=es.dot(ma);if(g>=0&&u<=g)return e.copy(r);let v=u*c-l*g;if(v<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(es,a);let d=h*g-u*f;if(d<=0&&f-h>=0&&u-g>=0)return lh.subVectors(r,s),a=(f-h)/(f-h+(u-g)),e.copy(s).addScaledVector(lh,a);let _=1/(d+v+p);return o=v*_,a=p*_,e.copy(n).addScaledVector(ts,o).addScaledVector(es,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},uu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},oi={h:0,s:0,l:0},Pr={h:0,s:0,l:0};function va(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Ht=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Je){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ee.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=ee.workingColorSpace){return this.r=t,this.g=e,this.b=n,ee.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=ee.workingColorSpace){if(t=cc(t,1),e=Ie(e,0,1),n=Ie(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=va(o,r,t+1/3),this.g=va(o,r,t),this.b=va(o,r,t-1/3)}return ee.toWorkingColorSpace(this,s),this}setStyle(t,e=Je){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Je){let n=uu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Yn(t.r),this.g=Yn(t.g),this.b=Yn(t.b),this}copyLinearToSRGB(t){return this.r=fs(t.r),this.g=fs(t.g),this.b=fs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Je){return ee.fromWorkingColorSpace(He.copy(this),t),Math.round(Ie(He.r*255,0,255))*65536+Math.round(Ie(He.g*255,0,255))*256+Math.round(Ie(He.b*255,0,255))}getHexString(t=Je){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ee.workingColorSpace){ee.fromWorkingColorSpace(He.copy(this),e);let n=He.r,s=He.g,r=He.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ee.workingColorSpace){return ee.fromWorkingColorSpace(He.copy(this),e),t.r=He.r,t.g=He.g,t.b=He.b,t}getStyle(t=Je){ee.fromWorkingColorSpace(He.copy(this),t);let e=He.r,n=He.g,s=He.b;return t!==Je?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(oi),this.setHSL(oi.h+t,oi.s+e,oi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(oi),t.getHSL(Pr);let n=Js(oi.h,Pr.h,e),s=Js(oi.s,Pr.s,e),r=Js(oi.l,Pr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},He=new Ht;Ht.NAMES=uu;var Td=0,Li=class extends $n{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Td++}),this.uuid=Bi(),this.name="",this.blending=hs,this.side=ui,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Da,this.blendDst=Ua,this.blendEquation=Ti,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ht(0,0,0),this.blendAlpha=0,this.depthFunc=ps,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Wc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=qi,this.stencilZFail=qi,this.stencilZPass=qi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==hs&&(n.blending=this.blending),this.side!==ui&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Da&&(n.blendSrc=this.blendSrc),this.blendDst!==Ua&&(n.blendDst=this.blendDst),this.blendEquation!==Ti&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ps&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Wc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==qi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==qi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==qi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},ge=class extends Li{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Ht(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ln,this.combine=Jh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Se=new B,Ir=new gt,Me=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Xc,this.updateRanges=[],this.gpuType=In,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ir.fromBufferAttribute(this,e),Ir.applyMatrix3(t),this.setXY(e,Ir.x,Ir.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyMatrix3(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyMatrix4(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyNormalMatrix(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.transformDirection(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=as(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=We(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=as(e,this.array)),e}setX(t,e){return this.normalized&&(e=We(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=as(e,this.array)),e}setY(t,e){return this.normalized&&(e=We(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=as(e,this.array)),e}setZ(t,e){return this.normalized&&(e=We(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=as(e,this.array)),e}setW(t,e){return this.normalized&&(e=We(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=We(e,this.array),n=We(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=We(e,this.array),n=We(n,this.array),s=We(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=We(e,this.array),n=We(n,this.array),s=We(s,this.array),r=We(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Xc&&(t.usage=this.usage),t}};var so=class extends Me{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var ro=class extends Me{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Jt=class extends Me{constructor(t,e,n){super(new Float32Array(t),e,n)}},Ad=0,fn=new ce,ya=new De,ns=new B,sn=new Kn,Ws=new Kn,Pe=new B,ye=class i extends $n{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ad++}),this.uuid=Bi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(hu(t)?ro:so)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new $t().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return fn.makeRotationFromQuaternion(t),this.applyMatrix4(fn),this}rotateX(t){return fn.makeRotationX(t),this.applyMatrix4(fn),this}rotateY(t){return fn.makeRotationY(t),this.applyMatrix4(fn),this}rotateZ(t){return fn.makeRotationZ(t),this.applyMatrix4(fn),this}translate(t,e,n){return fn.makeTranslation(t,e,n),this.applyMatrix4(fn),this}scale(t,e,n){return fn.makeScale(t,e,n),this.applyMatrix4(fn),this}lookAt(t){return ya.lookAt(t),ya.updateMatrix(),this.applyMatrix4(ya.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ns).negate(),this.translate(ns.x,ns.y,ns.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Jt(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Kn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];sn.setFromBufferAttribute(r),this.morphTargetsRelative?(Pe.addVectors(this.boundingBox.min,sn.min),this.boundingBox.expandByPoint(Pe),Pe.addVectors(this.boundingBox.max,sn.max),this.boundingBox.expandByPoint(Pe)):(this.boundingBox.expandByPoint(sn.min),this.boundingBox.expandByPoint(sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ii);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(t){let n=this.boundingSphere.center;if(sn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Ws.setFromBufferAttribute(a),this.morphTargetsRelative?(Pe.addVectors(sn.min,Ws.min),sn.expandByPoint(Pe),Pe.addVectors(sn.max,Ws.max),sn.expandByPoint(Pe)):(sn.expandByPoint(Ws.min),sn.expandByPoint(Ws.max))}sn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Pe.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Pe));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Pe.fromBufferAttribute(a,c),l&&(ns.fromBufferAttribute(t,c),Pe.add(ns)),s=Math.max(s,n.distanceToSquared(Pe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Me(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let A=0;A<n.count;A++)a[A]=new B,l[A]=new B;let c=new B,h=new B,f=new B,p=new gt,u=new gt,g=new gt,v=new B,d=new B;function _(A,x,m){c.fromBufferAttribute(n,A),h.fromBufferAttribute(n,x),f.fromBufferAttribute(n,m),p.fromBufferAttribute(r,A),u.fromBufferAttribute(r,x),g.fromBufferAttribute(r,m),h.sub(c),f.sub(c),u.sub(p),g.sub(p);let b=1/(u.x*g.y-g.x*u.y);isFinite(b)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(f,-u.y).multiplyScalar(b),d.copy(f).multiplyScalar(u.x).addScaledVector(h,-g.x).multiplyScalar(b),a[A].add(v),a[x].add(v),a[m].add(v),l[A].add(d),l[x].add(d),l[m].add(d))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let A=0,x=w.length;A<x;++A){let m=w[A],b=m.start,D=m.count;for(let S=b,C=b+D;S<C;S+=3)_(t.getX(S+0),t.getX(S+1),t.getX(S+2))}let M=new B,y=new B,z=new B,P=new B;function T(A){z.fromBufferAttribute(s,A),P.copy(z);let x=a[A];M.copy(x),M.sub(z.multiplyScalar(z.dot(x))).normalize(),y.crossVectors(P,x);let b=y.dot(l[A])<0?-1:1;o.setXYZW(A,M.x,M.y,M.z,b)}for(let A=0,x=w.length;A<x;++A){let m=w[A],b=m.start,D=m.count;for(let S=b,C=b+D;S<C;S+=3)T(t.getX(S+0)),T(t.getX(S+1)),T(t.getX(S+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Me(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,u=n.count;p<u;p++)n.setXYZ(p,0,0,0);let s=new B,r=new B,o=new B,a=new B,l=new B,c=new B,h=new B,f=new B;if(t)for(let p=0,u=t.count;p<u;p+=3){let g=t.getX(p+0),v=t.getX(p+1),d=t.getX(p+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,d),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,d),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(d,c.x,c.y,c.z)}else for(let p=0,u=e.count;p<u;p+=3)s.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),o.fromBufferAttribute(e,p+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),n.setXYZ(p+0,h.x,h.y,h.z),n.setXYZ(p+1,h.x,h.y,h.z),n.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Pe.fromBufferAttribute(t,e),Pe.normalize(),t.setXYZ(e,Pe.x,Pe.y,Pe.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,f=a.normalized,p=new c.constructor(l.length*h),u=0,g=0;for(let v=0,d=l.length;v<d;v++){a.isInterleavedBufferAttribute?u=l[v]*a.data.stride+a.offset:u=l[v]*h;for(let _=0;_<h;_++)p[g++]=c[u++]}return new Me(p,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,f=c.length;h<f;h++){let p=c[h],u=t(p,n);l.push(u)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,p=c.length;f<p;f++){let u=c[f];h.push(u.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let p=0,u=f.length;p<u;p++)h.push(f[p].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},ch=new ce,Mi=new ys,Lr=new Ii,hh=new B,Dr=new B,Ur=new B,Nr=new B,Ma=new B,Fr=new B,uh=new B,Or=new B,te=class extends De{constructor(t=new ye,e=new ge){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Fr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],f=r[l];h!==0&&(Ma.fromBufferAttribute(f,t),o?Fr.addScaledVector(Ma,h):Fr.addScaledVector(Ma.sub(e),h))}e.add(Fr)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Lr.copy(n.boundingSphere),Lr.applyMatrix4(r),Mi.copy(t.ray).recast(t.near),!(Lr.containsPoint(Mi.origin)===!1&&(Mi.intersectSphere(Lr,hh)===null||Mi.origin.distanceToSquared(hh)>(t.far-t.near)**2))&&(ch.copy(r).invert(),Mi.copy(t.ray).applyMatrix4(ch),!(n.boundingBox!==null&&Mi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Mi)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,p=r.groups,u=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=p.length;g<v;g++){let d=p[g],_=o[d.materialIndex],w=Math.max(d.start,u.start),M=Math.min(a.count,Math.min(d.start+d.count,u.start+u.count));for(let y=w,z=M;y<z;y+=3){let P=a.getX(y),T=a.getX(y+1),A=a.getX(y+2);s=Br(this,_,t,n,c,h,f,P,T,A),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=d.materialIndex,e.push(s))}}else{let g=Math.max(0,u.start),v=Math.min(a.count,u.start+u.count);for(let d=g,_=v;d<_;d+=3){let w=a.getX(d),M=a.getX(d+1),y=a.getX(d+2);s=Br(this,o,t,n,c,h,f,w,M,y),s&&(s.faceIndex=Math.floor(d/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,v=p.length;g<v;g++){let d=p[g],_=o[d.materialIndex],w=Math.max(d.start,u.start),M=Math.min(l.count,Math.min(d.start+d.count,u.start+u.count));for(let y=w,z=M;y<z;y+=3){let P=y,T=y+1,A=y+2;s=Br(this,_,t,n,c,h,f,P,T,A),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=d.materialIndex,e.push(s))}}else{let g=Math.max(0,u.start),v=Math.min(l.count,u.start+u.count);for(let d=g,_=v;d<_;d+=3){let w=d,M=d+1,y=d+2;s=Br(this,o,t,n,c,h,f,w,M,y),s&&(s.faceIndex=Math.floor(d/3),e.push(s))}}}};function Rd(i,t,e,n,s,r,o,a){let l;if(t.side===Ve?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===ui,a),l===null)return null;Or.copy(a),Or.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Or);return c<e.near||c>e.far?null:{distance:c,point:Or.clone(),object:i}}function Br(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,Dr),i.getVertexPosition(l,Ur),i.getVertexPosition(c,Nr);let h=Rd(i,t,e,n,Dr,Ur,Nr,uh);if(h){let f=new B;Ai.getBarycoord(uh,Dr,Ur,Nr,f),s&&(h.uv=Ai.getInterpolatedAttribute(s,a,l,c,f,new gt)),r&&(h.uv1=Ai.getInterpolatedAttribute(r,a,l,c,f,new gt)),o&&(h.normal=Ai.getInterpolatedAttribute(o,a,l,c,f,new B),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let p={a,b:l,c,normal:new B,materialIndex:0};Ai.getNormal(Dr,Ur,Nr,p.normal),h.face=p,h.barycoord=f}return h}var wn=class i extends ye{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],f=[],p=0,u=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Jt(c,3)),this.setAttribute("normal",new Jt(h,3)),this.setAttribute("uv",new Jt(f,2));function g(v,d,_,w,M,y,z,P,T,A,x){let m=y/T,b=z/A,D=y/2,S=z/2,C=P/2,L=T+1,U=A+1,O=0,F=0,$=new B;for(let rt=0;rt<U;rt++){let ht=rt*b-S;for(let St=0;St<L;St++){let vt=St*m-D;$[v]=vt*w,$[d]=ht*M,$[_]=C,c.push($.x,$.y,$.z),$[v]=0,$[d]=0,$[_]=P>0?1:-1,h.push($.x,$.y,$.z),f.push(St/T),f.push(1-rt/A),O+=1}}for(let rt=0;rt<A;rt++)for(let ht=0;ht<T;ht++){let St=p+ht+L*rt,vt=p+ht+L*(rt+1),H=p+(ht+1)+L*(rt+1),nt=p+(ht+1)+L*rt;l.push(St,vt,nt),l.push(vt,H,nt),F+=6}a.addGroup(u,F,x),u+=F,p+=O}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Ms(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Xe(i){let t={};for(let e=0;e<i.length;e++){let n=Ms(i[e]);for(let s in n)t[s]=n[s]}return t}function Cd(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function fu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ee.workingColorSpace}var Pd={clone:Ms,merge:Xe},Id=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ld=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,dn=class extends Li{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Id,this.fragmentShader=Ld,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ms(t.uniforms),this.uniformsGroups=Cd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},oo=class extends De{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ce,this.projectionMatrix=new ce,this.projectionMatrixInverse=new ce,this.coordinateSystem=qn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ai=new B,fh=new gt,dh=new gt,Be=class extends oo{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=er*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan($s*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return er*2*Math.atan(Math.tan($s*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ai.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ai.x,ai.y).multiplyScalar(-t/ai.z),ai.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ai.x,ai.y).multiplyScalar(-t/ai.z)}getViewSize(t,e){return this.getViewBounds(t,fh,dh),e.subVectors(dh,fh)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan($s*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},is=-90,ss=1,fi=class extends De{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Be(is,ss,t,e);s.layers=this.layers,this.add(s);let r=new Be(is,ss,t,e);r.layers=this.layers,this.add(r);let o=new Be(is,ss,t,e);o.layers=this.layers,this.add(o);let a=new Be(is,ss,t,e);a.layers=this.layers,this.add(a);let l=new Be(is,ss,t,e);l.layers=this.layers,this.add(l);let c=new Be(is,ss,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===qn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===eo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,f=t.getRenderTarget(),p=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(f,p,u),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},ao=class extends ze{constructor(t,e,n,s,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:ms,super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},di=class extends Jn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ao(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:je}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new wn(5,5,5),r=new dn({name:"CubemapFromEquirect",uniforms:Ms(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ve,blending:li});r.uniforms.tEquirect.value=e;let o=new te(s,r),a=e.minFilter;return e.minFilter===Xn&&(e.minFilter=je),new fi(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},ba=new B,Dd=new B,Ud=new $t,qe=class{constructor(t=new B(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=ba.subVectors(n,e).cross(Dd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(ba),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Ud.getNormalMatrix(t),s=this.coplanarPoint(ba).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},bi=new Ii,zr=new B,sr=class{constructor(t=new qe,e=new qe,n=new qe,s=new qe,r=new qe,o=new qe){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=qn){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],f=s[6],p=s[7],u=s[8],g=s[9],v=s[10],d=s[11],_=s[12],w=s[13],M=s[14],y=s[15];if(n[0].setComponents(l-r,p-c,d-u,y-_).normalize(),n[1].setComponents(l+r,p+c,d+u,y+_).normalize(),n[2].setComponents(l+o,p+h,d+g,y+w).normalize(),n[3].setComponents(l-o,p-h,d-g,y-w).normalize(),n[4].setComponents(l-a,p-f,d-v,y-M).normalize(),e===qn)n[5].setComponents(l+a,p+f,d+v,y+M).normalize();else if(e===eo)n[5].setComponents(a,f,v,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),bi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),bi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(bi)}intersectsSprite(t){return bi.center.set(0,0,0),bi.radius=.7071067811865476,bi.applyMatrix4(t.matrixWorld),this.intersectsSphere(bi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(zr.x=s.normal.x>0?t.max.x:t.min.x,zr.y=s.normal.y>0?t.max.y:t.min.y,zr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(zr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function du(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Nd(i){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,f=c.byteLength,p=i.createBuffer();i.bindBuffer(l,p),i.bufferData(l,c,h),a.onUploadCallback();let u;if(c instanceof Float32Array)u=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?u=i.HALF_FLOAT:u=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=i.SHORT;else if(c instanceof Uint32Array)u=i.UNSIGNED_INT;else if(c instanceof Int32Array)u=i.INT;else if(c instanceof Int8Array)u=i.BYTE;else if(c instanceof Uint8Array)u=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:p,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,l,c){let h=l.array,f=l.updateRanges;if(i.bindBuffer(c,a),f.length===0)i.bufferSubData(c,0,h);else{f.sort((u,g)=>u.start-g.start);let p=0;for(let u=1;u<f.length;u++){let g=f[p],v=f[u];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++p,f[p]=v)}f.length=p+1;for(let u=0,g=f.length;u<g;u++){let v=f[u];i.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var an=class i extends ye{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,f=t/a,p=e/l,u=[],g=[],v=[],d=[];for(let _=0;_<h;_++){let w=_*p-o;for(let M=0;M<c;M++){let y=M*f-r;g.push(y,-w,0),v.push(0,0,1),d.push(M/a),d.push(1-_/l)}}for(let _=0;_<l;_++)for(let w=0;w<a;w++){let M=w+c*_,y=w+c*(_+1),z=w+1+c*(_+1),P=w+1+c*_;u.push(M,y,P),u.push(y,z,P)}this.setIndex(u),this.setAttribute("position",new Jt(g,3)),this.setAttribute("normal",new Jt(v,3)),this.setAttribute("uv",new Jt(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Fd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Od=`#ifdef USE_ALPHAHASH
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
#endif`,Bd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,zd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,kd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Hd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Vd=`#ifdef USE_AOMAP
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
#endif`,Gd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Wd=`#ifdef USE_BATCHING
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
#endif`,Xd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,qd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Yd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Zd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,$d=`#ifdef USE_IRIDESCENCE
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
#endif`,Jd=`#ifdef USE_BUMPMAP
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
#endif`,Kd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,jd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Qd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,tp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ep=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,np=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,ip=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,sp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,rp=`#define PI 3.141592653589793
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
} // validated`,op=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,ap=`vec3 transformedNormal = objectNormal;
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
#endif`,lp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,cp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,hp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,up=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,fp="gl_FragColor = linearToOutputTexel( gl_FragColor );",dp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,pp=`#ifdef USE_ENVMAP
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
#endif`,mp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,gp=`#ifdef USE_ENVMAP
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
#endif`,_p=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,xp=`#ifdef USE_ENVMAP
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
#endif`,vp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,yp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Mp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,bp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Sp=`#ifdef USE_GRADIENTMAP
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
}`,Ep=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,wp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Tp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ap=`uniform bool receiveShadow;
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
#endif`,Rp=`#ifdef USE_ENVMAP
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
#endif`,Cp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Pp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ip=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Lp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Dp=`PhysicalMaterial material;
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
#endif`,Up=`struct PhysicalMaterial {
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
}`,Np=`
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
#endif`,Fp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Op=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Bp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,zp=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,kp=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Hp=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Vp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Gp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Wp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Xp=`#if defined( USE_POINTS_UV )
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
#endif`,qp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Yp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Zp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,$p=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Jp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Kp=`#ifdef USE_MORPHTARGETS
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
#endif`,jp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,tm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,em=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,nm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,im=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,sm=`#ifdef USE_NORMALMAP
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
#endif`,rm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,om=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,am=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,lm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,cm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,hm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,um=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,fm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,pm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,mm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,gm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,_m=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,xm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,vm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ym=`float getShadowMask() {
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
}`,Mm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,bm=`#ifdef USE_SKINNING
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
#endif`,Sm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Em=`#ifdef USE_SKINNING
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
#endif`,wm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Tm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Am=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Rm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Cm=`#ifdef USE_TRANSMISSION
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
#endif`,Pm=`#ifdef USE_TRANSMISSION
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
#endif`,Im=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Um=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Nm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Fm=`uniform sampler2D t2D;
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
}`,Om=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Bm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,zm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,km=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hm=`#include <common>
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
}`,Vm=`#if DEPTH_PACKING == 3200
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
}`,Gm=`#define DISTANCE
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
}`,Wm=`#define DISTANCE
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
}`,Xm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,qm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ym=`uniform float scale;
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
}`,Zm=`uniform vec3 diffuse;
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
}`,$m=`#include <common>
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
}`,Jm=`uniform vec3 diffuse;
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
}`,Km=`#define LAMBERT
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
}`,jm=`#define LAMBERT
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
}`,Qm=`#define MATCAP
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
}`,t0=`#define MATCAP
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
}`,e0=`#define NORMAL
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
}`,n0=`#define NORMAL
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
}`,i0=`#define PHONG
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
}`,s0=`#define PHONG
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
}`,r0=`#define STANDARD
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
}`,o0=`#define STANDARD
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
}`,a0=`#define TOON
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
}`,l0=`#define TOON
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
}`,c0=`uniform float size;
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
}`,h0=`uniform vec3 diffuse;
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
}`,u0=`#include <common>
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
}`,f0=`uniform vec3 color;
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
}`,d0=`uniform float rotation;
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
}`,p0=`uniform vec3 diffuse;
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
}`,qt={alphahash_fragment:Fd,alphahash_pars_fragment:Od,alphamap_fragment:Bd,alphamap_pars_fragment:zd,alphatest_fragment:kd,alphatest_pars_fragment:Hd,aomap_fragment:Vd,aomap_pars_fragment:Gd,batching_pars_vertex:Wd,batching_vertex:Xd,begin_vertex:qd,beginnormal_vertex:Yd,bsdfs:Zd,iridescence_fragment:$d,bumpmap_pars_fragment:Jd,clipping_planes_fragment:Kd,clipping_planes_pars_fragment:jd,clipping_planes_pars_vertex:Qd,clipping_planes_vertex:tp,color_fragment:ep,color_pars_fragment:np,color_pars_vertex:ip,color_vertex:sp,common:rp,cube_uv_reflection_fragment:op,defaultnormal_vertex:ap,displacementmap_pars_vertex:lp,displacementmap_vertex:cp,emissivemap_fragment:hp,emissivemap_pars_fragment:up,colorspace_fragment:fp,colorspace_pars_fragment:dp,envmap_fragment:pp,envmap_common_pars_fragment:mp,envmap_pars_fragment:gp,envmap_pars_vertex:_p,envmap_physical_pars_fragment:Rp,envmap_vertex:xp,fog_vertex:vp,fog_pars_vertex:yp,fog_fragment:Mp,fog_pars_fragment:bp,gradientmap_pars_fragment:Sp,lightmap_pars_fragment:Ep,lights_lambert_fragment:wp,lights_lambert_pars_fragment:Tp,lights_pars_begin:Ap,lights_toon_fragment:Cp,lights_toon_pars_fragment:Pp,lights_phong_fragment:Ip,lights_phong_pars_fragment:Lp,lights_physical_fragment:Dp,lights_physical_pars_fragment:Up,lights_fragment_begin:Np,lights_fragment_maps:Fp,lights_fragment_end:Op,logdepthbuf_fragment:Bp,logdepthbuf_pars_fragment:zp,logdepthbuf_pars_vertex:kp,logdepthbuf_vertex:Hp,map_fragment:Vp,map_pars_fragment:Gp,map_particle_fragment:Wp,map_particle_pars_fragment:Xp,metalnessmap_fragment:qp,metalnessmap_pars_fragment:Yp,morphinstance_vertex:Zp,morphcolor_vertex:$p,morphnormal_vertex:Jp,morphtarget_pars_vertex:Kp,morphtarget_vertex:jp,normal_fragment_begin:Qp,normal_fragment_maps:tm,normal_pars_fragment:em,normal_pars_vertex:nm,normal_vertex:im,normalmap_pars_fragment:sm,clearcoat_normal_fragment_begin:rm,clearcoat_normal_fragment_maps:om,clearcoat_pars_fragment:am,iridescence_pars_fragment:lm,opaque_fragment:cm,packing:hm,premultiplied_alpha_fragment:um,project_vertex:fm,dithering_fragment:dm,dithering_pars_fragment:pm,roughnessmap_fragment:mm,roughnessmap_pars_fragment:gm,shadowmap_pars_fragment:_m,shadowmap_pars_vertex:xm,shadowmap_vertex:vm,shadowmask_pars_fragment:ym,skinbase_vertex:Mm,skinning_pars_vertex:bm,skinning_vertex:Sm,skinnormal_vertex:Em,specularmap_fragment:wm,specularmap_pars_fragment:Tm,tonemapping_fragment:Am,tonemapping_pars_fragment:Rm,transmission_fragment:Cm,transmission_pars_fragment:Pm,uv_pars_fragment:Im,uv_pars_vertex:Lm,uv_vertex:Dm,worldpos_vertex:Um,background_vert:Nm,background_frag:Fm,backgroundCube_vert:Om,backgroundCube_frag:Bm,cube_vert:zm,cube_frag:km,depth_vert:Hm,depth_frag:Vm,distanceRGBA_vert:Gm,distanceRGBA_frag:Wm,equirect_vert:Xm,equirect_frag:qm,linedashed_vert:Ym,linedashed_frag:Zm,meshbasic_vert:$m,meshbasic_frag:Jm,meshlambert_vert:Km,meshlambert_frag:jm,meshmatcap_vert:Qm,meshmatcap_frag:t0,meshnormal_vert:e0,meshnormal_frag:n0,meshphong_vert:i0,meshphong_frag:s0,meshphysical_vert:r0,meshphysical_frag:o0,meshtoon_vert:a0,meshtoon_frag:l0,points_vert:c0,points_frag:h0,shadow_vert:u0,shadow_frag:f0,sprite_vert:d0,sprite_frag:p0},Lt={common:{diffuse:{value:new Ht(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $t}},envmap:{envMap:{value:null},envMapRotation:{value:new $t},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $t}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $t}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $t},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $t},normalScale:{value:new gt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $t},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $t}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $t}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $t}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ht(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ht(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0},uvTransform:{value:new $t}},sprite:{diffuse:{value:new Ht(16777215)},opacity:{value:1},center:{value:new gt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}}},Pn={basic:{uniforms:Xe([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.fog]),vertexShader:qt.meshbasic_vert,fragmentShader:qt.meshbasic_frag},lambert:{uniforms:Xe([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,Lt.lights,{emissive:{value:new Ht(0)}}]),vertexShader:qt.meshlambert_vert,fragmentShader:qt.meshlambert_frag},phong:{uniforms:Xe([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,Lt.lights,{emissive:{value:new Ht(0)},specular:{value:new Ht(1118481)},shininess:{value:30}}]),vertexShader:qt.meshphong_vert,fragmentShader:qt.meshphong_frag},standard:{uniforms:Xe([Lt.common,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.roughnessmap,Lt.metalnessmap,Lt.fog,Lt.lights,{emissive:{value:new Ht(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag},toon:{uniforms:Xe([Lt.common,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.gradientmap,Lt.fog,Lt.lights,{emissive:{value:new Ht(0)}}]),vertexShader:qt.meshtoon_vert,fragmentShader:qt.meshtoon_frag},matcap:{uniforms:Xe([Lt.common,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,{matcap:{value:null}}]),vertexShader:qt.meshmatcap_vert,fragmentShader:qt.meshmatcap_frag},points:{uniforms:Xe([Lt.points,Lt.fog]),vertexShader:qt.points_vert,fragmentShader:qt.points_frag},dashed:{uniforms:Xe([Lt.common,Lt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qt.linedashed_vert,fragmentShader:qt.linedashed_frag},depth:{uniforms:Xe([Lt.common,Lt.displacementmap]),vertexShader:qt.depth_vert,fragmentShader:qt.depth_frag},normal:{uniforms:Xe([Lt.common,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,{opacity:{value:1}}]),vertexShader:qt.meshnormal_vert,fragmentShader:qt.meshnormal_frag},sprite:{uniforms:Xe([Lt.sprite,Lt.fog]),vertexShader:qt.sprite_vert,fragmentShader:qt.sprite_frag},background:{uniforms:{uvTransform:{value:new $t},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qt.background_vert,fragmentShader:qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $t}},vertexShader:qt.backgroundCube_vert,fragmentShader:qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qt.cube_vert,fragmentShader:qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qt.equirect_vert,fragmentShader:qt.equirect_frag},distanceRGBA:{uniforms:Xe([Lt.common,Lt.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qt.distanceRGBA_vert,fragmentShader:qt.distanceRGBA_frag},shadow:{uniforms:Xe([Lt.lights,Lt.fog,{color:{value:new Ht(0)},opacity:{value:1}}]),vertexShader:qt.shadow_vert,fragmentShader:qt.shadow_frag}};Pn.physical={uniforms:Xe([Pn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $t},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $t},clearcoatNormalScale:{value:new gt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $t},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $t},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $t},sheen:{value:0},sheenColor:{value:new Ht(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $t},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $t},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $t},transmissionSamplerSize:{value:new gt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $t},attenuationDistance:{value:0},attenuationColor:{value:new Ht(0)},specularColor:{value:new Ht(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $t},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $t},anisotropyVector:{value:new gt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $t}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag};var kr={r:0,b:0,g:0},Si=new Ln,m0=new ce;function g0(i,t,e,n,s,r,o){let a=new Ht(0),l=r===!0?0:1,c,h,f=null,p=0,u=null;function g(w){let M=w.isScene===!0?w.background:null;return M&&M.isTexture&&(M=(w.backgroundBlurriness>0?e:t).get(M)),M}function v(w){let M=!1,y=g(w);y===null?_(a,l):y&&y.isColor&&(_(y,1),M=!0);let z=i.xr.getEnvironmentBlendMode();z==="additive"?n.buffers.color.setClear(0,0,0,1,o):z==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function d(w,M){let y=g(M);y&&(y.isCubeTexture||y.mapping===Po)?(h===void 0&&(h=new te(new wn(1,1,1),new dn({name:"BackgroundCubeMaterial",uniforms:Ms(Pn.backgroundCube.uniforms),vertexShader:Pn.backgroundCube.vertexShader,fragmentShader:Pn.backgroundCube.fragmentShader,side:Ve,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(z,P,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Si.copy(M.backgroundRotation),Si.x*=-1,Si.y*=-1,Si.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Si.y*=-1,Si.z*=-1),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(m0.makeRotationFromEuler(Si)),h.material.toneMapped=ee.getTransfer(y.colorSpace)!==le,(f!==y||p!==y.version||u!==i.toneMapping)&&(h.material.needsUpdate=!0,f=y,p=y.version,u=i.toneMapping),h.layers.enableAll(),w.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new te(new an(2,2),new dn({name:"BackgroundMaterial",uniforms:Ms(Pn.background.uniforms),vertexShader:Pn.background.vertexShader,fragmentShader:Pn.background.fragmentShader,side:ui,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=ee.getTransfer(y.colorSpace)!==le,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(f!==y||p!==y.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,f=y,p=y.version,u=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null))}function _(w,M){w.getRGB(kr,fu(i)),n.buffers.color.setClear(kr.r,kr.g,kr.b,M,o)}return{getClearColor:function(){return a},setClearColor:function(w,M=1){a.set(w),l=M,_(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(w){l=w,_(a,l)},render:v,addToRenderList:d}}function _0(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=p(null),r=s,o=!1;function a(m,b,D,S,C){let L=!1,U=f(S,D,b);r!==U&&(r=U,c(r.object)),L=u(m,S,D,C),L&&g(m,S,D,C),C!==null&&t.update(C,i.ELEMENT_ARRAY_BUFFER),(L||o)&&(o=!1,y(m,b,D,S),C!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(C).buffer))}function l(){return i.createVertexArray()}function c(m){return i.bindVertexArray(m)}function h(m){return i.deleteVertexArray(m)}function f(m,b,D){let S=D.wireframe===!0,C=n[m.id];C===void 0&&(C={},n[m.id]=C);let L=C[b.id];L===void 0&&(L={},C[b.id]=L);let U=L[S];return U===void 0&&(U=p(l()),L[S]=U),U}function p(m){let b=[],D=[],S=[];for(let C=0;C<e;C++)b[C]=0,D[C]=0,S[C]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:b,enabledAttributes:D,attributeDivisors:S,object:m,attributes:{},index:null}}function u(m,b,D,S){let C=r.attributes,L=b.attributes,U=0,O=D.getAttributes();for(let F in O)if(O[F].location>=0){let rt=C[F],ht=L[F];if(ht===void 0&&(F==="instanceMatrix"&&m.instanceMatrix&&(ht=m.instanceMatrix),F==="instanceColor"&&m.instanceColor&&(ht=m.instanceColor)),rt===void 0||rt.attribute!==ht||ht&&rt.data!==ht.data)return!0;U++}return r.attributesNum!==U||r.index!==S}function g(m,b,D,S){let C={},L=b.attributes,U=0,O=D.getAttributes();for(let F in O)if(O[F].location>=0){let rt=L[F];rt===void 0&&(F==="instanceMatrix"&&m.instanceMatrix&&(rt=m.instanceMatrix),F==="instanceColor"&&m.instanceColor&&(rt=m.instanceColor));let ht={};ht.attribute=rt,rt&&rt.data&&(ht.data=rt.data),C[F]=ht,U++}r.attributes=C,r.attributesNum=U,r.index=S}function v(){let m=r.newAttributes;for(let b=0,D=m.length;b<D;b++)m[b]=0}function d(m){_(m,0)}function _(m,b){let D=r.newAttributes,S=r.enabledAttributes,C=r.attributeDivisors;D[m]=1,S[m]===0&&(i.enableVertexAttribArray(m),S[m]=1),C[m]!==b&&(i.vertexAttribDivisor(m,b),C[m]=b)}function w(){let m=r.newAttributes,b=r.enabledAttributes;for(let D=0,S=b.length;D<S;D++)b[D]!==m[D]&&(i.disableVertexAttribArray(D),b[D]=0)}function M(m,b,D,S,C,L,U){U===!0?i.vertexAttribIPointer(m,b,D,C,L):i.vertexAttribPointer(m,b,D,S,C,L)}function y(m,b,D,S){v();let C=S.attributes,L=D.getAttributes(),U=b.defaultAttributeValues;for(let O in L){let F=L[O];if(F.location>=0){let $=C[O];if($===void 0&&(O==="instanceMatrix"&&m.instanceMatrix&&($=m.instanceMatrix),O==="instanceColor"&&m.instanceColor&&($=m.instanceColor)),$!==void 0){let rt=$.normalized,ht=$.itemSize,St=t.get($);if(St===void 0)continue;let vt=St.buffer,H=St.type,nt=St.bytesPerElement,ot=H===i.INT||H===i.UNSIGNED_INT||$.gpuType===nc;if($.isInterleavedBufferAttribute){let j=$.data,at=j.stride,Rt=$.offset;if(j.isInstancedInterleavedBuffer){for(let _t=0;_t<F.locationSize;_t++)_(F.location+_t,j.meshPerAttribute);m.isInstancedMesh!==!0&&S._maxInstanceCount===void 0&&(S._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let _t=0;_t<F.locationSize;_t++)d(F.location+_t);i.bindBuffer(i.ARRAY_BUFFER,vt);for(let _t=0;_t<F.locationSize;_t++)M(F.location+_t,ht/F.locationSize,H,rt,at*nt,(Rt+ht/F.locationSize*_t)*nt,ot)}else{if($.isInstancedBufferAttribute){for(let j=0;j<F.locationSize;j++)_(F.location+j,$.meshPerAttribute);m.isInstancedMesh!==!0&&S._maxInstanceCount===void 0&&(S._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let j=0;j<F.locationSize;j++)d(F.location+j);i.bindBuffer(i.ARRAY_BUFFER,vt);for(let j=0;j<F.locationSize;j++)M(F.location+j,ht/F.locationSize,H,rt,ht*nt,ht/F.locationSize*j*nt,ot)}}else if(U!==void 0){let rt=U[O];if(rt!==void 0)switch(rt.length){case 2:i.vertexAttrib2fv(F.location,rt);break;case 3:i.vertexAttrib3fv(F.location,rt);break;case 4:i.vertexAttrib4fv(F.location,rt);break;default:i.vertexAttrib1fv(F.location,rt)}}}}w()}function z(){A();for(let m in n){let b=n[m];for(let D in b){let S=b[D];for(let C in S)h(S[C].object),delete S[C];delete b[D]}delete n[m]}}function P(m){if(n[m.id]===void 0)return;let b=n[m.id];for(let D in b){let S=b[D];for(let C in S)h(S[C].object),delete S[C];delete b[D]}delete n[m.id]}function T(m){for(let b in n){let D=n[b];if(D[m.id]===void 0)continue;let S=D[m.id];for(let C in S)h(S[C].object),delete S[C];delete D[m.id]}}function A(){x(),o=!0,r!==s&&(r=s,c(r.object))}function x(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:A,resetDefaultState:x,dispose:z,releaseStatesOfGeometry:P,releaseStatesOfProgram:T,initAttributes:v,enableAttribute:d,disableUnusedAttributes:w}}function x0(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,f){f!==0&&(i.drawArraysInstanced(n,c,h,f),e.update(h,n,f))}function a(c,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,f);let u=0;for(let g=0;g<f;g++)u+=h[g];e.update(u,n,1)}function l(c,h,f,p){if(f===0)return;let u=t.get("WEBGL_multi_draw");if(u===null)for(let g=0;g<c.length;g++)o(c[g],h[g],p[g]);else{u.multiDrawArraysInstancedWEBGL(n,c,0,h,0,p,0,f);let g=0;for(let v=0;v<f;v++)g+=h[v]*p[v];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function v0(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let T=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(T){return!(T!==En&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){let A=T===Un&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==Zn&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==In&&!A)}function l(T){if(T==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.logarithmicDepthBuffer===!0,p=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),d=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),_=i.getParameter(i.MAX_VERTEX_ATTRIBS),w=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),z=g>0,P=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reverseDepthBuffer:p,maxTextures:u,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:d,maxAttributes:_,maxVertexUniforms:w,maxVaryings:M,maxFragmentUniforms:y,vertexTextures:z,maxSamples:P}}function y0(i){let t=this,e=null,n=0,s=!1,r=!1,o=new qe,a=new $t,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,p){let u=f.length!==0||p||n!==0||s;return s=p,n=f.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,p){e=h(f,p,0)},this.setState=function(f,p,u){let g=f.clippingPlanes,v=f.clipIntersection,d=f.clipShadows,_=i.get(f);if(!s||g===null||g.length===0||r&&!d)r?h(null):c();else{let w=r?0:n,M=w*4,y=_.clippingState||null;l.value=y,y=h(g,p,M,u);for(let z=0;z!==M;++z)y[z]=e[z];_.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,p,u,g){let v=f!==null?f.length:0,d=null;if(v!==0){if(d=l.value,g!==!0||d===null){let _=u+v*4,w=p.matrixWorldInverse;a.getNormalMatrix(w),(d===null||d.length<_)&&(d=new Float32Array(_));for(let M=0,y=u;M!==v;++M,y+=4)o.copy(f[M]).applyMatrix4(w,a),o.normal.toArray(d,y),d[y+3]=o.constant}l.value=d,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,d}}function M0(i){let t=new WeakMap;function e(o,a){return a===Va?o.mapping=ms:a===Ga&&(o.mapping=gs),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Va||a===Ga)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new di(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var lo=class extends oo{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ls=4,ph=[.125,.215,.35,.446,.526,.582],Ri=20,Sa=new lo,mh=new Ht,Ea=null,wa=0,Ta=0,Aa=!1,wi=(1+Math.sqrt(5))/2,rs=1/wi,gh=[new B(-wi,rs,0),new B(wi,rs,0),new B(-rs,0,wi),new B(rs,0,wi),new B(0,wi,-rs),new B(0,wi,rs),new B(-1,1,-1),new B(1,1,-1),new B(-1,1,1),new B(1,1,1)],bs=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Ea=this._renderer.getRenderTarget(),wa=this._renderer.getActiveCubeFace(),Ta=this._renderer.getActiveMipmapLevel(),Aa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=vh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=xh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ea,wa,Ta),this._renderer.xr.enabled=Aa,t.scissorTest=!1,Hr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ms||t.mapping===gs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ea=this._renderer.getRenderTarget(),wa=this._renderer.getActiveCubeFace(),Ta=this._renderer.getActiveMipmapLevel(),Aa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:je,minFilter:je,generateMipmaps:!1,type:Un,format:En,colorSpace:As,depthBuffer:!1},s=_h(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=_h(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=b0(r)),this._blurMaterial=S0(r,t,e)}return s}_compileMaterial(t){let e=new te(this._lodPlanes[0],t);this._renderer.compile(e,Sa)}_sceneToCubeUV(t,e,n,s){let a=new Be(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,p=h.toneMapping;h.getClearColor(mh),h.toneMapping=ci,h.autoClear=!1;let u=new ge({name:"PMREM.Background",side:Ve,depthWrite:!1,depthTest:!1}),g=new te(new wn,u),v=!1,d=t.background;d?d.isColor&&(u.color.copy(d),t.background=null,v=!0):(u.color.copy(mh),v=!0);for(let _=0;_<6;_++){let w=_%3;w===0?(a.up.set(0,l[_],0),a.lookAt(c[_],0,0)):w===1?(a.up.set(0,0,l[_]),a.lookAt(0,c[_],0)):(a.up.set(0,l[_],0),a.lookAt(0,0,c[_]));let M=this._cubeSize;Hr(s,w*M,_>2?M:0,M,M),h.setRenderTarget(s),v&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=p,h.autoClear=f,t.background=d}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===ms||t.mapping===gs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=vh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=xh());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new te(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;Hr(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,Sa)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=gh[(s-r-1)%gh.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new te(this._lodPlanes[s],c),p=c.uniforms,u=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*u):2*Math.PI/(2*Ri-1),v=r/g,d=isFinite(r)?1+Math.floor(h*v):Ri;d>Ri&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${d} samples when the maximum is set to ${Ri}`);let _=[],w=0;for(let T=0;T<Ri;++T){let A=T/v,x=Math.exp(-A*A/2);_.push(x),T===0?w+=x:T<d&&(w+=2*x)}for(let T=0;T<_.length;T++)_[T]=_[T]/w;p.envMap.value=t.texture,p.samples.value=d,p.weights.value=_,p.latitudinal.value=o==="latitudinal",a&&(p.poleAxis.value=a);let{_lodMax:M}=this;p.dTheta.value=g,p.mipInt.value=M-n;let y=this._sizeLods[s],z=3*y*(s>M-ls?s-M+ls:0),P=4*(this._cubeSize-y);Hr(e,z,P,3*y,2*y),l.setRenderTarget(e),l.render(f,Sa)}};function b0(i){let t=[],e=[],n=[],s=i,r=i-ls+1+ph.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>i-ls?l=ph[o-i+ls-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,f=1+c,p=[h,h,f,h,f,f,h,h,f,f,h,f],u=6,g=6,v=3,d=2,_=1,w=new Float32Array(v*g*u),M=new Float32Array(d*g*u),y=new Float32Array(_*g*u);for(let P=0;P<u;P++){let T=P%3*2/3-1,A=P>2?0:-1,x=[T,A,0,T+2/3,A,0,T+2/3,A+1,0,T,A,0,T+2/3,A+1,0,T,A+1,0];w.set(x,v*g*P),M.set(p,d*g*P);let m=[P,P,P,P,P,P];y.set(m,_*g*P)}let z=new ye;z.setAttribute("position",new Me(w,v)),z.setAttribute("uv",new Me(M,d)),z.setAttribute("faceIndex",new Me(y,_)),t.push(z),s>ls&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function _h(i,t,e){let n=new Jn(i,t,e);return n.texture.mapping=Po,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Hr(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function S0(i,t,e){let n=new Float32Array(Ri),s=new B(0,1,0);return new dn({name:"SphericalGaussianBlur",defines:{n:Ri,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:hc(),fragmentShader:`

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
		`,blending:li,depthTest:!1,depthWrite:!1})}function xh(){return new dn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:hc(),fragmentShader:`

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
		`,blending:li,depthTest:!1,depthWrite:!1})}function vh(){return new dn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:hc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:li,depthTest:!1,depthWrite:!1})}function hc(){return`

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
	`}function E0(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Va||l===Ga,h=l===ms||l===gs;if(c||h){let f=t.get(a),p=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==p)return e===null&&(e=new bs(i)),f=c?e.fromEquirectangular(a,f):e.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{let u=a.image;return c&&u&&u.height>0||h&&u&&s(u)?(e===null&&(e=new bs(i)),f=c?e.fromEquirectangular(a):e.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function w0(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Ys("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function T0(i,t,e,n){let s={},r=new WeakMap;function o(f){let p=f.target;p.index!==null&&t.remove(p.index);for(let g in p.attributes)t.remove(p.attributes[g]);for(let g in p.morphAttributes){let v=p.morphAttributes[g];for(let d=0,_=v.length;d<_;d++)t.remove(v[d])}p.removeEventListener("dispose",o),delete s[p.id];let u=r.get(p);u&&(t.remove(u),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function a(f,p){return s[p.id]===!0||(p.addEventListener("dispose",o),s[p.id]=!0,e.memory.geometries++),p}function l(f){let p=f.attributes;for(let g in p)t.update(p[g],i.ARRAY_BUFFER);let u=f.morphAttributes;for(let g in u){let v=u[g];for(let d=0,_=v.length;d<_;d++)t.update(v[d],i.ARRAY_BUFFER)}}function c(f){let p=[],u=f.index,g=f.attributes.position,v=0;if(u!==null){let w=u.array;v=u.version;for(let M=0,y=w.length;M<y;M+=3){let z=w[M+0],P=w[M+1],T=w[M+2];p.push(z,P,P,T,T,z)}}else if(g!==void 0){let w=g.array;v=g.version;for(let M=0,y=w.length/3-1;M<y;M+=3){let z=M+0,P=M+1,T=M+2;p.push(z,P,P,T,T,z)}}else return;let d=new(hu(p)?ro:so)(p,1);d.version=v;let _=r.get(f);_&&t.remove(_),r.set(f,d)}function h(f){let p=r.get(f);if(p){let u=f.index;u!==null&&p.version<u.version&&c(f)}else c(f);return r.get(f)}return{get:a,update:l,getWireframeAttribute:h}}function A0(i,t,e){let n;function s(p){n=p}let r,o;function a(p){r=p.type,o=p.bytesPerElement}function l(p,u){i.drawElements(n,u,r,p*o),e.update(u,n,1)}function c(p,u,g){g!==0&&(i.drawElementsInstanced(n,u,r,p*o,g),e.update(u,n,g))}function h(p,u,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,p,0,g);let d=0;for(let _=0;_<g;_++)d+=u[_];e.update(d,n,1)}function f(p,u,g,v){if(g===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let _=0;_<p.length;_++)c(p[_]/o,u[_],v[_]);else{d.multiDrawElementsInstancedWEBGL(n,u,0,r,p,0,v,0,g);let _=0;for(let w=0;w<g;w++)_+=u[w]*v[w];e.update(_,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function R0(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function C0(i,t,e){let n=new WeakMap,s=new ve;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,p=n.get(a);if(p===void 0||p.count!==f){let x=function(){T.dispose(),n.delete(a),a.removeEventListener("dispose",x)};p!==void 0&&p.texture.dispose();let u=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,d=a.morphAttributes.position||[],_=a.morphAttributes.normal||[],w=a.morphAttributes.color||[],M=0;u===!0&&(M=1),g===!0&&(M=2),v===!0&&(M=3);let y=a.attributes.position.count*M,z=1;y>t.maxTextureSize&&(z=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let P=new Float32Array(y*z*4*f),T=new io(P,y,z,f);T.type=In,T.needsUpdate=!0;let A=M*4;for(let m=0;m<f;m++){let b=d[m],D=_[m],S=w[m],C=y*z*4*m;for(let L=0;L<b.count;L++){let U=L*A;u===!0&&(s.fromBufferAttribute(b,L),P[C+U+0]=s.x,P[C+U+1]=s.y,P[C+U+2]=s.z,P[C+U+3]=0),g===!0&&(s.fromBufferAttribute(D,L),P[C+U+4]=s.x,P[C+U+5]=s.y,P[C+U+6]=s.z,P[C+U+7]=0),v===!0&&(s.fromBufferAttribute(S,L),P[C+U+8]=s.x,P[C+U+9]=s.y,P[C+U+10]=s.z,P[C+U+11]=S.itemSize===4?s.w:1)}}p={count:f,texture:T,size:new gt(y,z)},n.set(a,p),a.addEventListener("dispose",x)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let u=0;for(let v=0;v<c.length;v++)u+=c[v];let g=a.morphTargetsRelative?1:1-u;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",p.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:r}}function P0(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,f=t.get(l,h);if(s.get(f)!==c&&(t.update(f),s.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let p=l.skeleton;s.get(p)!==c&&(p.update(),s.set(p,c))}return f}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var co=class extends ze{constructor(t,e,n,s,r,o,a,l,c,h=us){if(h!==us&&h!==vs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===us&&(n=Pi),n===void 0&&h===vs&&(n=xs),super(null,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:rn,this.minFilter=l!==void 0?l:rn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},pu=new ze,yh=new co(1,1),mu=new io,gu=new yl,_u=new ao,Mh=[],bh=[],Sh=new Float32Array(16),Eh=new Float32Array(9),wh=new Float32Array(4);function Rs(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Mh[s];if(r===void 0&&(r=new Float32Array(s),Mh[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function we(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Te(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Lo(i,t){let e=bh[t];e===void 0&&(e=new Int32Array(t),bh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function I0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function L0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(we(e,t))return;i.uniform2fv(this.addr,t),Te(e,t)}}function D0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(we(e,t))return;i.uniform3fv(this.addr,t),Te(e,t)}}function U0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(we(e,t))return;i.uniform4fv(this.addr,t),Te(e,t)}}function N0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(we(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Te(e,t)}else{if(we(e,n))return;wh.set(n),i.uniformMatrix2fv(this.addr,!1,wh),Te(e,n)}}function F0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(we(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Te(e,t)}else{if(we(e,n))return;Eh.set(n),i.uniformMatrix3fv(this.addr,!1,Eh),Te(e,n)}}function O0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(we(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Te(e,t)}else{if(we(e,n))return;Sh.set(n),i.uniformMatrix4fv(this.addr,!1,Sh),Te(e,n)}}function B0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function z0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(we(e,t))return;i.uniform2iv(this.addr,t),Te(e,t)}}function k0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(we(e,t))return;i.uniform3iv(this.addr,t),Te(e,t)}}function H0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(we(e,t))return;i.uniform4iv(this.addr,t),Te(e,t)}}function V0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function G0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(we(e,t))return;i.uniform2uiv(this.addr,t),Te(e,t)}}function W0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(we(e,t))return;i.uniform3uiv(this.addr,t),Te(e,t)}}function X0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(we(e,t))return;i.uniform4uiv(this.addr,t),Te(e,t)}}function q0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(yh.compareFunction=lu,r=yh):r=pu,e.setTexture2D(t||r,s)}function Y0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||gu,s)}function Z0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||_u,s)}function $0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||mu,s)}function J0(i){switch(i){case 5126:return I0;case 35664:return L0;case 35665:return D0;case 35666:return U0;case 35674:return N0;case 35675:return F0;case 35676:return O0;case 5124:case 35670:return B0;case 35667:case 35671:return z0;case 35668:case 35672:return k0;case 35669:case 35673:return H0;case 5125:return V0;case 36294:return G0;case 36295:return W0;case 36296:return X0;case 35678:case 36198:case 36298:case 36306:case 35682:return q0;case 35679:case 36299:case 36307:return Y0;case 35680:case 36300:case 36308:case 36293:return Z0;case 36289:case 36303:case 36311:case 36292:return $0}}function K0(i,t){i.uniform1fv(this.addr,t)}function j0(i,t){let e=Rs(t,this.size,2);i.uniform2fv(this.addr,e)}function Q0(i,t){let e=Rs(t,this.size,3);i.uniform3fv(this.addr,e)}function tg(i,t){let e=Rs(t,this.size,4);i.uniform4fv(this.addr,e)}function eg(i,t){let e=Rs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function ng(i,t){let e=Rs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function ig(i,t){let e=Rs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function sg(i,t){i.uniform1iv(this.addr,t)}function rg(i,t){i.uniform2iv(this.addr,t)}function og(i,t){i.uniform3iv(this.addr,t)}function ag(i,t){i.uniform4iv(this.addr,t)}function lg(i,t){i.uniform1uiv(this.addr,t)}function cg(i,t){i.uniform2uiv(this.addr,t)}function hg(i,t){i.uniform3uiv(this.addr,t)}function ug(i,t){i.uniform4uiv(this.addr,t)}function fg(i,t,e){let n=this.cache,s=t.length,r=Lo(e,s);we(n,r)||(i.uniform1iv(this.addr,r),Te(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||pu,r[o])}function dg(i,t,e){let n=this.cache,s=t.length,r=Lo(e,s);we(n,r)||(i.uniform1iv(this.addr,r),Te(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||gu,r[o])}function pg(i,t,e){let n=this.cache,s=t.length,r=Lo(e,s);we(n,r)||(i.uniform1iv(this.addr,r),Te(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||_u,r[o])}function mg(i,t,e){let n=this.cache,s=t.length,r=Lo(e,s);we(n,r)||(i.uniform1iv(this.addr,r),Te(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||mu,r[o])}function gg(i){switch(i){case 5126:return K0;case 35664:return j0;case 35665:return Q0;case 35666:return tg;case 35674:return eg;case 35675:return ng;case 35676:return ig;case 5124:case 35670:return sg;case 35667:case 35671:return rg;case 35668:case 35672:return og;case 35669:case 35673:return ag;case 5125:return lg;case 36294:return cg;case 36295:return hg;case 36296:return ug;case 35678:case 36198:case 36298:case 36306:case 35682:return fg;case 35679:case 36299:case 36307:return dg;case 35680:case 36300:case 36308:case 36293:return pg;case 36289:case 36303:case 36311:case 36292:return mg}}var Ml=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=J0(e.type)}},bl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=gg(e.type)}},Sl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Ra=/(\w+)(\])?(\[|\.)?/g;function Th(i,t){i.seq.push(t),i.map[t.id]=t}function _g(i,t,e){let n=i.name,s=n.length;for(Ra.lastIndex=0;;){let r=Ra.exec(n),o=Ra.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Th(e,c===void 0?new Ml(a,i,t):new bl(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new Sl(a),Th(e,f)),e=f}}}var ds=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);_g(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Ah(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var xg=37297,vg=0;function yg(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Rh=new $t;function Mg(i){ee._getMatrix(Rh,ee.workingColorSpace,i);let t=`mat3( ${Rh.elements.map(e=>e.toFixed(4))} )`;switch(ee.getTransfer(i)){case Io:return[t,"LinearTransferOETF"];case le:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Ch(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+yg(i.getShaderSource(t),o)}else return s}function bg(i,t){let e=Mg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Sg(i,t){let e;switch(t){case Nf:e="Linear";break;case Ff:e="Reinhard";break;case Of:e="Cineon";break;case Bf:e="ACESFilmic";break;case zf:e="AgX";break;case Ts:e="Neutral";break;case Co:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Vr=new B;function Eg(){ee.getLuminanceCoefficients(Vr);let i=Vr.x.toFixed(4),t=Vr.y.toFixed(4),e=Vr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function wg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Zs).join(`
`)}function Tg(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Ag(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Zs(i){return i!==""}function Ph(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Ih(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Rg=/^[ \t]*#include +<([\w\d./]+)>/gm;function El(i){return i.replace(Rg,Pg)}var Cg=new Map;function Pg(i,t){let e=qt[t];if(e===void 0){let n=Cg.get(t);if(n!==void 0)e=qt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return El(e)}var Ig=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Lh(i){return i.replace(Ig,Lg)}function Lg(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Dh(i){let t=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Dg(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===$h?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===ec?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Gn&&(t="SHADOWMAP_TYPE_VSM"),t}function Ug(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ms:case gs:t="ENVMAP_TYPE_CUBE";break;case Po:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Ng(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===gs&&(t="ENVMAP_MODE_REFRACTION"),t}function Fg(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Jh:t="ENVMAP_BLENDING_MULTIPLY";break;case Df:t="ENVMAP_BLENDING_MIX";break;case Uf:t="ENVMAP_BLENDING_ADD";break}return t}function Og(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Bg(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Dg(e),c=Ug(e),h=Ng(e),f=Fg(e),p=Og(e),u=wg(e),g=Tg(r),v=s.createProgram(),d,_,w=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Zs).join(`
`),d.length>0&&(d+=`
`),_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Zs).join(`
`),_.length>0&&(_+=`
`)):(d=[Dh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Zs).join(`
`),_=[Dh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ci?"#define TONE_MAPPING":"",e.toneMapping!==ci?qt.tonemapping_pars_fragment:"",e.toneMapping!==ci?Sg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",qt.colorspace_pars_fragment,bg("linearToOutputTexel",e.outputColorSpace),Eg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Zs).join(`
`)),o=El(o),o=Ph(o,e),o=Ih(o,e),a=El(a),a=Ph(a,e),a=Ih(a,e),o=Lh(o),a=Lh(a),e.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,d=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+d,_=["#define varying in",e.glslVersion===qc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===qc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);let M=w+d+o,y=w+_+a,z=Ah(s,s.VERTEX_SHADER,M),P=Ah(s,s.FRAGMENT_SHADER,y);s.attachShader(v,z),s.attachShader(v,P),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function T(b){if(i.debug.checkShaderErrors){let D=s.getProgramInfoLog(v).trim(),S=s.getShaderInfoLog(z).trim(),C=s.getShaderInfoLog(P).trim(),L=!0,U=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(L=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,z,P);else{let O=Ch(s,z,"vertex"),F=Ch(s,P,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+D+`
`+O+`
`+F)}else D!==""?console.warn("THREE.WebGLProgram: Program Info Log:",D):(S===""||C==="")&&(U=!1);U&&(b.diagnostics={runnable:L,programLog:D,vertexShader:{log:S,prefix:d},fragmentShader:{log:C,prefix:_}})}s.deleteShader(z),s.deleteShader(P),A=new ds(s,v),x=Ag(s,v)}let A;this.getUniforms=function(){return A===void 0&&T(this),A};let x;this.getAttributes=function(){return x===void 0&&T(this),x};let m=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return m===!1&&(m=s.getProgramParameter(v,xg)),m},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=vg++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=z,this.fragmentShader=P,this}var zg=0,wl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Tl(t),e.set(t,n)),n}},Tl=class{constructor(t){this.id=zg++,this.code=t,this.usedTimes=0}};function kg(i,t,e,n,s,r,o){let a=new ir,l=new wl,c=new Set,h=[],f=s.logarithmicDepthBuffer,p=s.vertexTextures,u=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(x){return c.add(x),x===0?"uv":`uv${x}`}function d(x,m,b,D,S){let C=D.fog,L=S.geometry,U=x.isMeshStandardMaterial?D.environment:null,O=(x.isMeshStandardMaterial?e:t).get(x.envMap||U),F=O&&O.mapping===Po?O.image.height:null,$=g[x.type];x.precision!==null&&(u=s.getMaxPrecision(x.precision),u!==x.precision&&console.warn("THREE.WebGLProgram.getParameters:",x.precision,"not supported, using",u,"instead."));let rt=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,ht=rt!==void 0?rt.length:0,St=0;L.morphAttributes.position!==void 0&&(St=1),L.morphAttributes.normal!==void 0&&(St=2),L.morphAttributes.color!==void 0&&(St=3);let vt,H,nt,ot;if($){let Qt=Pn[$];vt=Qt.vertexShader,H=Qt.fragmentShader}else vt=x.vertexShader,H=x.fragmentShader,l.update(x),nt=l.getVertexShaderID(x),ot=l.getFragmentShaderID(x);let j=i.getRenderTarget(),at=i.state.buffers.depth.getReversed(),Rt=S.isInstancedMesh===!0,_t=S.isBatchedMesh===!0,bt=!!x.map,K=!!x.matcap,xt=!!O,N=!!x.aoMap,Mt=!!x.lightMap,lt=!!x.bumpMap,ft=!!x.normalMap,yt=!!x.displacementMap,Ut=!!x.emissiveMap,mt=!!x.metalnessMap,I=!!x.roughnessMap,E=x.anisotropy>0,X=x.clearcoat>0,ct=x.dispersion>0,dt=x.iridescence>0,Q=x.sheen>0,Ct=x.transmission>0,k=E&&!!x.anisotropyMap,W=X&&!!x.clearcoatMap,st=X&&!!x.clearcoatNormalMap,J=X&&!!x.clearcoatRoughnessMap,pt=dt&&!!x.iridescenceMap,Pt=dt&&!!x.iridescenceThicknessMap,Ft=Q&&!!x.sheenColorMap,wt=Q&&!!x.sheenRoughnessMap,Kt=!!x.specularMap,Wt=!!x.specularColorMap,ie=!!x.specularIntensityMap,V=Ct&&!!x.transmissionMap,It=Ct&&!!x.thicknessMap,it=!!x.gradientMap,ut=!!x.alphaMap,Tt=x.alphaTest>0,At=!!x.alphaHash,Vt=!!x.extensions,jt=ci;x.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(jt=i.toneMapping);let xe={shaderID:$,shaderType:x.type,shaderName:x.name,vertexShader:vt,fragmentShader:H,defines:x.defines,customVertexShaderID:nt,customFragmentShaderID:ot,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:u,batching:_t,batchingColor:_t&&S._colorsTexture!==null,instancing:Rt,instancingColor:Rt&&S.instanceColor!==null,instancingMorph:Rt&&S.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:j===null?i.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:As,alphaToCoverage:!!x.alphaToCoverage,map:bt,matcap:K,envMap:xt,envMapMode:xt&&O.mapping,envMapCubeUVHeight:F,aoMap:N,lightMap:Mt,bumpMap:lt,normalMap:ft,displacementMap:p&&yt,emissiveMap:Ut,normalMapObjectSpace:ft&&x.normalMapType===Gf,normalMapTangentSpace:ft&&x.normalMapType===au,metalnessMap:mt,roughnessMap:I,anisotropy:E,anisotropyMap:k,clearcoat:X,clearcoatMap:W,clearcoatNormalMap:st,clearcoatRoughnessMap:J,dispersion:ct,iridescence:dt,iridescenceMap:pt,iridescenceThicknessMap:Pt,sheen:Q,sheenColorMap:Ft,sheenRoughnessMap:wt,specularMap:Kt,specularColorMap:Wt,specularIntensityMap:ie,transmission:Ct,transmissionMap:V,thicknessMap:It,gradientMap:it,opaque:x.transparent===!1&&x.blending===hs&&x.alphaToCoverage===!1,alphaMap:ut,alphaTest:Tt,alphaHash:At,combine:x.combine,mapUv:bt&&v(x.map.channel),aoMapUv:N&&v(x.aoMap.channel),lightMapUv:Mt&&v(x.lightMap.channel),bumpMapUv:lt&&v(x.bumpMap.channel),normalMapUv:ft&&v(x.normalMap.channel),displacementMapUv:yt&&v(x.displacementMap.channel),emissiveMapUv:Ut&&v(x.emissiveMap.channel),metalnessMapUv:mt&&v(x.metalnessMap.channel),roughnessMapUv:I&&v(x.roughnessMap.channel),anisotropyMapUv:k&&v(x.anisotropyMap.channel),clearcoatMapUv:W&&v(x.clearcoatMap.channel),clearcoatNormalMapUv:st&&v(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:J&&v(x.clearcoatRoughnessMap.channel),iridescenceMapUv:pt&&v(x.iridescenceMap.channel),iridescenceThicknessMapUv:Pt&&v(x.iridescenceThicknessMap.channel),sheenColorMapUv:Ft&&v(x.sheenColorMap.channel),sheenRoughnessMapUv:wt&&v(x.sheenRoughnessMap.channel),specularMapUv:Kt&&v(x.specularMap.channel),specularColorMapUv:Wt&&v(x.specularColorMap.channel),specularIntensityMapUv:ie&&v(x.specularIntensityMap.channel),transmissionMapUv:V&&v(x.transmissionMap.channel),thicknessMapUv:It&&v(x.thicknessMap.channel),alphaMapUv:ut&&v(x.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(ft||E),vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:S.isPoints===!0&&!!L.attributes.uv&&(bt||ut),fog:!!C,useFog:x.fog===!0,fogExp2:!!C&&C.isFogExp2,flatShading:x.flatShading===!0,sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:at,skinning:S.isSkinnedMesh===!0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:ht,morphTextureStride:St,numDirLights:m.directional.length,numPointLights:m.point.length,numSpotLights:m.spot.length,numSpotLightMaps:m.spotLightMap.length,numRectAreaLights:m.rectArea.length,numHemiLights:m.hemi.length,numDirLightShadows:m.directionalShadowMap.length,numPointLightShadows:m.pointShadowMap.length,numSpotLightShadows:m.spotShadowMap.length,numSpotLightShadowsWithMaps:m.numSpotLightShadowsWithMaps,numLightProbes:m.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&b.length>0,shadowMapType:i.shadowMap.type,toneMapping:jt,decodeVideoTexture:bt&&x.map.isVideoTexture===!0&&ee.getTransfer(x.map.colorSpace)===le,decodeVideoTextureEmissive:Ut&&x.emissiveMap.isVideoTexture===!0&&ee.getTransfer(x.emissiveMap.colorSpace)===le,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Wn,flipSided:x.side===Ve,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Vt&&x.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Vt&&x.extensions.multiDraw===!0||_t)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return xe.vertexUv1s=c.has(1),xe.vertexUv2s=c.has(2),xe.vertexUv3s=c.has(3),c.clear(),xe}function _(x){let m=[];if(x.shaderID?m.push(x.shaderID):(m.push(x.customVertexShaderID),m.push(x.customFragmentShaderID)),x.defines!==void 0)for(let b in x.defines)m.push(b),m.push(x.defines[b]);return x.isRawShaderMaterial===!1&&(w(m,x),M(m,x),m.push(i.outputColorSpace)),m.push(x.customProgramCacheKey),m.join()}function w(x,m){x.push(m.precision),x.push(m.outputColorSpace),x.push(m.envMapMode),x.push(m.envMapCubeUVHeight),x.push(m.mapUv),x.push(m.alphaMapUv),x.push(m.lightMapUv),x.push(m.aoMapUv),x.push(m.bumpMapUv),x.push(m.normalMapUv),x.push(m.displacementMapUv),x.push(m.emissiveMapUv),x.push(m.metalnessMapUv),x.push(m.roughnessMapUv),x.push(m.anisotropyMapUv),x.push(m.clearcoatMapUv),x.push(m.clearcoatNormalMapUv),x.push(m.clearcoatRoughnessMapUv),x.push(m.iridescenceMapUv),x.push(m.iridescenceThicknessMapUv),x.push(m.sheenColorMapUv),x.push(m.sheenRoughnessMapUv),x.push(m.specularMapUv),x.push(m.specularColorMapUv),x.push(m.specularIntensityMapUv),x.push(m.transmissionMapUv),x.push(m.thicknessMapUv),x.push(m.combine),x.push(m.fogExp2),x.push(m.sizeAttenuation),x.push(m.morphTargetsCount),x.push(m.morphAttributeCount),x.push(m.numDirLights),x.push(m.numPointLights),x.push(m.numSpotLights),x.push(m.numSpotLightMaps),x.push(m.numHemiLights),x.push(m.numRectAreaLights),x.push(m.numDirLightShadows),x.push(m.numPointLightShadows),x.push(m.numSpotLightShadows),x.push(m.numSpotLightShadowsWithMaps),x.push(m.numLightProbes),x.push(m.shadowMapType),x.push(m.toneMapping),x.push(m.numClippingPlanes),x.push(m.numClipIntersection),x.push(m.depthPacking)}function M(x,m){a.disableAll(),m.supportsVertexTextures&&a.enable(0),m.instancing&&a.enable(1),m.instancingColor&&a.enable(2),m.instancingMorph&&a.enable(3),m.matcap&&a.enable(4),m.envMap&&a.enable(5),m.normalMapObjectSpace&&a.enable(6),m.normalMapTangentSpace&&a.enable(7),m.clearcoat&&a.enable(8),m.iridescence&&a.enable(9),m.alphaTest&&a.enable(10),m.vertexColors&&a.enable(11),m.vertexAlphas&&a.enable(12),m.vertexUv1s&&a.enable(13),m.vertexUv2s&&a.enable(14),m.vertexUv3s&&a.enable(15),m.vertexTangents&&a.enable(16),m.anisotropy&&a.enable(17),m.alphaHash&&a.enable(18),m.batching&&a.enable(19),m.dispersion&&a.enable(20),m.batchingColor&&a.enable(21),x.push(a.mask),a.disableAll(),m.fog&&a.enable(0),m.useFog&&a.enable(1),m.flatShading&&a.enable(2),m.logarithmicDepthBuffer&&a.enable(3),m.reverseDepthBuffer&&a.enable(4),m.skinning&&a.enable(5),m.morphTargets&&a.enable(6),m.morphNormals&&a.enable(7),m.morphColors&&a.enable(8),m.premultipliedAlpha&&a.enable(9),m.shadowMapEnabled&&a.enable(10),m.doubleSided&&a.enable(11),m.flipSided&&a.enable(12),m.useDepthPacking&&a.enable(13),m.dithering&&a.enable(14),m.transmission&&a.enable(15),m.sheen&&a.enable(16),m.opaque&&a.enable(17),m.pointsUvs&&a.enable(18),m.decodeVideoTexture&&a.enable(19),m.decodeVideoTextureEmissive&&a.enable(20),m.alphaToCoverage&&a.enable(21),x.push(a.mask)}function y(x){let m=g[x.type],b;if(m){let D=Pn[m];b=Pd.clone(D.uniforms)}else b=x.uniforms;return b}function z(x,m){let b;for(let D=0,S=h.length;D<S;D++){let C=h[D];if(C.cacheKey===m){b=C,++b.usedTimes;break}}return b===void 0&&(b=new Bg(i,m,x,r),h.push(b)),b}function P(x){if(--x.usedTimes===0){let m=h.indexOf(x);h[m]=h[h.length-1],h.pop(),x.destroy()}}function T(x){l.remove(x)}function A(){l.dispose()}return{getParameters:d,getProgramCacheKey:_,getUniforms:y,acquireProgram:z,releaseProgram:P,releaseShaderCache:T,programs:h,dispose:A}}function Hg(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Vg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Uh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Nh(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(f,p,u,g,v,d){let _=i[t];return _===void 0?(_={id:f.id,object:f,geometry:p,material:u,groupOrder:g,renderOrder:f.renderOrder,z:v,group:d},i[t]=_):(_.id=f.id,_.object=f,_.geometry=p,_.material=u,_.groupOrder=g,_.renderOrder=f.renderOrder,_.z=v,_.group=d),t++,_}function a(f,p,u,g,v,d){let _=o(f,p,u,g,v,d);u.transmission>0?n.push(_):u.transparent===!0?s.push(_):e.push(_)}function l(f,p,u,g,v,d){let _=o(f,p,u,g,v,d);u.transmission>0?n.unshift(_):u.transparent===!0?s.unshift(_):e.unshift(_)}function c(f,p){e.length>1&&e.sort(f||Vg),n.length>1&&n.sort(p||Uh),s.length>1&&s.sort(p||Uh)}function h(){for(let f=t,p=i.length;f<p;f++){let u=i[f];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function Gg(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Nh,i.set(n,[o])):s>=r.length?(o=new Nh,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Wg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new B,color:new Ht};break;case"SpotLight":e={position:new B,direction:new B,color:new Ht,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new B,color:new Ht,distance:0,decay:0};break;case"HemisphereLight":e={direction:new B,skyColor:new Ht,groundColor:new Ht};break;case"RectAreaLight":e={color:new Ht,position:new B,halfWidth:new B,halfHeight:new B};break}return i[t.id]=e,e}}}function Xg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var qg=0;function Yg(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Zg(i){let t=new Wg,e=Xg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new B);let s=new B,r=new ce,o=new ce;function a(c){let h=0,f=0,p=0;for(let x=0;x<9;x++)n.probe[x].set(0,0,0);let u=0,g=0,v=0,d=0,_=0,w=0,M=0,y=0,z=0,P=0,T=0;c.sort(Yg);for(let x=0,m=c.length;x<m;x++){let b=c[x],D=b.color,S=b.intensity,C=b.distance,L=b.shadow&&b.shadow.map?b.shadow.map.texture:null;if(b.isAmbientLight)h+=D.r*S,f+=D.g*S,p+=D.b*S;else if(b.isLightProbe){for(let U=0;U<9;U++)n.probe[U].addScaledVector(b.sh.coefficients[U],S);T++}else if(b.isDirectionalLight){let U=t.get(b);if(U.color.copy(b.color).multiplyScalar(b.intensity),b.castShadow){let O=b.shadow,F=e.get(b);F.shadowIntensity=O.intensity,F.shadowBias=O.bias,F.shadowNormalBias=O.normalBias,F.shadowRadius=O.radius,F.shadowMapSize=O.mapSize,n.directionalShadow[u]=F,n.directionalShadowMap[u]=L,n.directionalShadowMatrix[u]=b.shadow.matrix,w++}n.directional[u]=U,u++}else if(b.isSpotLight){let U=t.get(b);U.position.setFromMatrixPosition(b.matrixWorld),U.color.copy(D).multiplyScalar(S),U.distance=C,U.coneCos=Math.cos(b.angle),U.penumbraCos=Math.cos(b.angle*(1-b.penumbra)),U.decay=b.decay,n.spot[v]=U;let O=b.shadow;if(b.map&&(n.spotLightMap[z]=b.map,z++,O.updateMatrices(b),b.castShadow&&P++),n.spotLightMatrix[v]=O.matrix,b.castShadow){let F=e.get(b);F.shadowIntensity=O.intensity,F.shadowBias=O.bias,F.shadowNormalBias=O.normalBias,F.shadowRadius=O.radius,F.shadowMapSize=O.mapSize,n.spotShadow[v]=F,n.spotShadowMap[v]=L,y++}v++}else if(b.isRectAreaLight){let U=t.get(b);U.color.copy(D).multiplyScalar(S),U.halfWidth.set(b.width*.5,0,0),U.halfHeight.set(0,b.height*.5,0),n.rectArea[d]=U,d++}else if(b.isPointLight){let U=t.get(b);if(U.color.copy(b.color).multiplyScalar(b.intensity),U.distance=b.distance,U.decay=b.decay,b.castShadow){let O=b.shadow,F=e.get(b);F.shadowIntensity=O.intensity,F.shadowBias=O.bias,F.shadowNormalBias=O.normalBias,F.shadowRadius=O.radius,F.shadowMapSize=O.mapSize,F.shadowCameraNear=O.camera.near,F.shadowCameraFar=O.camera.far,n.pointShadow[g]=F,n.pointShadowMap[g]=L,n.pointShadowMatrix[g]=b.shadow.matrix,M++}n.point[g]=U,g++}else if(b.isHemisphereLight){let U=t.get(b);U.skyColor.copy(b.color).multiplyScalar(S),U.groundColor.copy(b.groundColor).multiplyScalar(S),n.hemi[_]=U,_++}}d>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Lt.LTC_FLOAT_1,n.rectAreaLTC2=Lt.LTC_FLOAT_2):(n.rectAreaLTC1=Lt.LTC_HALF_1,n.rectAreaLTC2=Lt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=p;let A=n.hash;(A.directionalLength!==u||A.pointLength!==g||A.spotLength!==v||A.rectAreaLength!==d||A.hemiLength!==_||A.numDirectionalShadows!==w||A.numPointShadows!==M||A.numSpotShadows!==y||A.numSpotMaps!==z||A.numLightProbes!==T)&&(n.directional.length=u,n.spot.length=v,n.rectArea.length=d,n.point.length=g,n.hemi.length=_,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=w,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=y+z-P,n.spotLightMap.length=z,n.numSpotLightShadowsWithMaps=P,n.numLightProbes=T,A.directionalLength=u,A.pointLength=g,A.spotLength=v,A.rectAreaLength=d,A.hemiLength=_,A.numDirectionalShadows=w,A.numPointShadows=M,A.numSpotShadows=y,A.numSpotMaps=z,A.numLightProbes=T,n.version=qg++)}function l(c,h){let f=0,p=0,u=0,g=0,v=0,d=h.matrixWorldInverse;for(let _=0,w=c.length;_<w;_++){let M=c[_];if(M.isDirectionalLight){let y=n.directional[f];y.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(d),f++}else if(M.isSpotLight){let y=n.spot[u];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(d),y.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(d),u++}else if(M.isRectAreaLight){let y=n.rectArea[g];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(d),o.identity(),r.copy(M.matrixWorld),r.premultiply(d),o.extractRotation(r),y.halfWidth.set(M.width*.5,0,0),y.halfHeight.set(0,M.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),g++}else if(M.isPointLight){let y=n.point[p];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(d),p++}else if(M.isHemisphereLight){let y=n.hemi[v];y.direction.setFromMatrixPosition(M.matrixWorld),y.direction.transformDirection(d),v++}}}return{setup:a,setupView:l,state:n}}function Fh(i){let t=new Zg(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function $g(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Fh(i),t.set(s,[a])):r>=o.length?(a=new Fh(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Al=class extends Li{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Hf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Rl=class extends Li{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Jg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Kg=`uniform sampler2D shadow_pass;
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
}`;function jg(i,t,e){let n=new sr,s=new gt,r=new gt,o=new ve,a=new Al({depthPacking:Vf}),l=new Rl,c={},h=e.maxTextureSize,f={[ui]:Ve,[Ve]:ui,[Wn]:Wn},p=new dn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new gt},radius:{value:4}},vertexShader:Jg,fragmentShader:Kg}),u=p.clone();u.defines.HORIZONTAL_PASS=1;let g=new ye;g.setAttribute("position",new Me(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new te(g,p),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=$h;let _=this.type;this.render=function(P,T,A){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||P.length===0)return;let x=i.getRenderTarget(),m=i.getActiveCubeFace(),b=i.getActiveMipmapLevel(),D=i.state;D.setBlending(li),D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let S=_!==Gn&&this.type===Gn,C=_===Gn&&this.type!==Gn;for(let L=0,U=P.length;L<U;L++){let O=P[L],F=O.shadow;if(F===void 0){console.warn("THREE.WebGLShadowMap:",O,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);let $=F.getFrameExtents();if(s.multiply($),r.copy(F.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/$.x),s.x=r.x*$.x,F.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/$.y),s.y=r.y*$.y,F.mapSize.y=r.y)),F.map===null||S===!0||C===!0){let ht=this.type!==Gn?{minFilter:rn,magFilter:rn}:{};F.map!==null&&F.map.dispose(),F.map=new Jn(s.x,s.y,ht),F.map.texture.name=O.name+".shadowMap",F.camera.updateProjectionMatrix()}i.setRenderTarget(F.map),i.clear();let rt=F.getViewportCount();for(let ht=0;ht<rt;ht++){let St=F.getViewport(ht);o.set(r.x*St.x,r.y*St.y,r.x*St.z,r.y*St.w),D.viewport(o),F.updateMatrices(O,ht),n=F.getFrustum(),y(T,A,F.camera,O,this.type)}F.isPointLightShadow!==!0&&this.type===Gn&&w(F,A),F.needsUpdate=!1}_=this.type,d.needsUpdate=!1,i.setRenderTarget(x,m,b)};function w(P,T){let A=t.update(v);p.defines.VSM_SAMPLES!==P.blurSamples&&(p.defines.VSM_SAMPLES=P.blurSamples,u.defines.VSM_SAMPLES=P.blurSamples,p.needsUpdate=!0,u.needsUpdate=!0),P.mapPass===null&&(P.mapPass=new Jn(s.x,s.y)),p.uniforms.shadow_pass.value=P.map.texture,p.uniforms.resolution.value=P.mapSize,p.uniforms.radius.value=P.radius,i.setRenderTarget(P.mapPass),i.clear(),i.renderBufferDirect(T,null,A,p,v,null),u.uniforms.shadow_pass.value=P.mapPass.texture,u.uniforms.resolution.value=P.mapSize,u.uniforms.radius.value=P.radius,i.setRenderTarget(P.map),i.clear(),i.renderBufferDirect(T,null,A,u,v,null)}function M(P,T,A,x){let m=null,b=A.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(b!==void 0)m=b;else if(m=A.isPointLight===!0?l:a,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){let D=m.uuid,S=T.uuid,C=c[D];C===void 0&&(C={},c[D]=C);let L=C[S];L===void 0&&(L=m.clone(),C[S]=L,T.addEventListener("dispose",z)),m=L}if(m.visible=T.visible,m.wireframe=T.wireframe,x===Gn?m.side=T.shadowSide!==null?T.shadowSide:T.side:m.side=T.shadowSide!==null?T.shadowSide:f[T.side],m.alphaMap=T.alphaMap,m.alphaTest=T.alphaTest,m.map=T.map,m.clipShadows=T.clipShadows,m.clippingPlanes=T.clippingPlanes,m.clipIntersection=T.clipIntersection,m.displacementMap=T.displacementMap,m.displacementScale=T.displacementScale,m.displacementBias=T.displacementBias,m.wireframeLinewidth=T.wireframeLinewidth,m.linewidth=T.linewidth,A.isPointLight===!0&&m.isMeshDistanceMaterial===!0){let D=i.properties.get(m);D.light=A}return m}function y(P,T,A,x,m){if(P.visible===!1)return;if(P.layers.test(T.layers)&&(P.isMesh||P.isLine||P.isPoints)&&(P.castShadow||P.receiveShadow&&m===Gn)&&(!P.frustumCulled||n.intersectsObject(P))){P.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,P.matrixWorld);let S=t.update(P),C=P.material;if(Array.isArray(C)){let L=S.groups;for(let U=0,O=L.length;U<O;U++){let F=L[U],$=C[F.materialIndex];if($&&$.visible){let rt=M(P,$,x,m);P.onBeforeShadow(i,P,T,A,S,rt,F),i.renderBufferDirect(A,null,S,rt,P,F),P.onAfterShadow(i,P,T,A,S,rt,F)}}}else if(C.visible){let L=M(P,C,x,m);P.onBeforeShadow(i,P,T,A,S,L,null),i.renderBufferDirect(A,null,S,L,P,null),P.onAfterShadow(i,P,T,A,S,L,null)}}let D=P.children;for(let S=0,C=D.length;S<C;S++)y(D[S],T,A,x,m)}function z(P){P.target.removeEventListener("dispose",z);for(let A in c){let x=c[A],m=P.target.uuid;m in x&&(x[m].dispose(),delete x[m])}}}var Qg={[Na]:Fa,[Oa]:ka,[Ba]:Ha,[ps]:za,[Fa]:Na,[ka]:Oa,[Ha]:Ba,[za]:ps};function t_(i,t){function e(){let V=!1,It=new ve,it=null,ut=new ve(0,0,0,0);return{setMask:function(Tt){it!==Tt&&!V&&(i.colorMask(Tt,Tt,Tt,Tt),it=Tt)},setLocked:function(Tt){V=Tt},setClear:function(Tt,At,Vt,jt,xe){xe===!0&&(Tt*=jt,At*=jt,Vt*=jt),It.set(Tt,At,Vt,jt),ut.equals(It)===!1&&(i.clearColor(Tt,At,Vt,jt),ut.copy(It))},reset:function(){V=!1,it=null,ut.set(-1,0,0,0)}}}function n(){let V=!1,It=!1,it=null,ut=null,Tt=null;return{setReversed:function(At){if(It!==At){let Vt=t.get("EXT_clip_control");It?Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.ZERO_TO_ONE_EXT):Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.NEGATIVE_ONE_TO_ONE_EXT);let jt=Tt;Tt=null,this.setClear(jt)}It=At},getReversed:function(){return It},setTest:function(At){At?j(i.DEPTH_TEST):at(i.DEPTH_TEST)},setMask:function(At){it!==At&&!V&&(i.depthMask(At),it=At)},setFunc:function(At){if(It&&(At=Qg[At]),ut!==At){switch(At){case Na:i.depthFunc(i.NEVER);break;case Fa:i.depthFunc(i.ALWAYS);break;case Oa:i.depthFunc(i.LESS);break;case ps:i.depthFunc(i.LEQUAL);break;case Ba:i.depthFunc(i.EQUAL);break;case za:i.depthFunc(i.GEQUAL);break;case ka:i.depthFunc(i.GREATER);break;case Ha:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ut=At}},setLocked:function(At){V=At},setClear:function(At){Tt!==At&&(It&&(At=1-At),i.clearDepth(At),Tt=At)},reset:function(){V=!1,it=null,ut=null,Tt=null,It=!1}}}function s(){let V=!1,It=null,it=null,ut=null,Tt=null,At=null,Vt=null,jt=null,xe=null;return{setTest:function(Qt){V||(Qt?j(i.STENCIL_TEST):at(i.STENCIL_TEST))},setMask:function(Qt){It!==Qt&&!V&&(i.stencilMask(Qt),It=Qt)},setFunc:function(Qt,Ge,tn){(it!==Qt||ut!==Ge||Tt!==tn)&&(i.stencilFunc(Qt,Ge,tn),it=Qt,ut=Ge,Tt=tn)},setOp:function(Qt,Ge,tn){(At!==Qt||Vt!==Ge||jt!==tn)&&(i.stencilOp(Qt,Ge,tn),At=Qt,Vt=Ge,jt=tn)},setLocked:function(Qt){V=Qt},setClear:function(Qt){xe!==Qt&&(i.clearStencil(Qt),xe=Qt)},reset:function(){V=!1,It=null,it=null,ut=null,Tt=null,At=null,Vt=null,jt=null,xe=null}}}let r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},f={},p=new WeakMap,u=[],g=null,v=!1,d=null,_=null,w=null,M=null,y=null,z=null,P=null,T=new Ht(0,0,0),A=0,x=!1,m=null,b=null,D=null,S=null,C=null,L=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,O=0,F=i.getParameter(i.VERSION);F.indexOf("WebGL")!==-1?(O=parseFloat(/^WebGL (\d)/.exec(F)[1]),U=O>=1):F.indexOf("OpenGL ES")!==-1&&(O=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),U=O>=2);let $=null,rt={},ht=i.getParameter(i.SCISSOR_BOX),St=i.getParameter(i.VIEWPORT),vt=new ve().fromArray(ht),H=new ve().fromArray(St);function nt(V,It,it,ut){let Tt=new Uint8Array(4),At=i.createTexture();i.bindTexture(V,At),i.texParameteri(V,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(V,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Vt=0;Vt<it;Vt++)V===i.TEXTURE_3D||V===i.TEXTURE_2D_ARRAY?i.texImage3D(It,0,i.RGBA,1,1,ut,0,i.RGBA,i.UNSIGNED_BYTE,Tt):i.texImage2D(It+Vt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Tt);return At}let ot={};ot[i.TEXTURE_2D]=nt(i.TEXTURE_2D,i.TEXTURE_2D,1),ot[i.TEXTURE_CUBE_MAP]=nt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ot[i.TEXTURE_2D_ARRAY]=nt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ot[i.TEXTURE_3D]=nt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),j(i.DEPTH_TEST),o.setFunc(ps),lt(!1),ft(Bc),j(i.CULL_FACE),N(li);function j(V){h[V]!==!0&&(i.enable(V),h[V]=!0)}function at(V){h[V]!==!1&&(i.disable(V),h[V]=!1)}function Rt(V,It){return f[V]!==It?(i.bindFramebuffer(V,It),f[V]=It,V===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=It),V===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=It),!0):!1}function _t(V,It){let it=u,ut=!1;if(V){it=p.get(It),it===void 0&&(it=[],p.set(It,it));let Tt=V.textures;if(it.length!==Tt.length||it[0]!==i.COLOR_ATTACHMENT0){for(let At=0,Vt=Tt.length;At<Vt;At++)it[At]=i.COLOR_ATTACHMENT0+At;it.length=Tt.length,ut=!0}}else it[0]!==i.BACK&&(it[0]=i.BACK,ut=!0);ut&&i.drawBuffers(it)}function bt(V){return g!==V?(i.useProgram(V),g=V,!0):!1}let K={[Ti]:i.FUNC_ADD,[gf]:i.FUNC_SUBTRACT,[_f]:i.FUNC_REVERSE_SUBTRACT};K[xf]=i.MIN,K[vf]=i.MAX;let xt={[yf]:i.ZERO,[Mf]:i.ONE,[bf]:i.SRC_COLOR,[Da]:i.SRC_ALPHA,[Rf]:i.SRC_ALPHA_SATURATE,[Tf]:i.DST_COLOR,[Ef]:i.DST_ALPHA,[Sf]:i.ONE_MINUS_SRC_COLOR,[Ua]:i.ONE_MINUS_SRC_ALPHA,[Af]:i.ONE_MINUS_DST_COLOR,[wf]:i.ONE_MINUS_DST_ALPHA,[Cf]:i.CONSTANT_COLOR,[Pf]:i.ONE_MINUS_CONSTANT_COLOR,[If]:i.CONSTANT_ALPHA,[Lf]:i.ONE_MINUS_CONSTANT_ALPHA};function N(V,It,it,ut,Tt,At,Vt,jt,xe,Qt){if(V===li){v===!0&&(at(i.BLEND),v=!1);return}if(v===!1&&(j(i.BLEND),v=!0),V!==mf){if(V!==d||Qt!==x){if((_!==Ti||y!==Ti)&&(i.blendEquation(i.FUNC_ADD),_=Ti,y=Ti),Qt)switch(V){case hs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Qr:i.blendFunc(i.ONE,i.ONE);break;case zc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case kc:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}else switch(V){case hs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Qr:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case zc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case kc:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}w=null,M=null,z=null,P=null,T.set(0,0,0),A=0,d=V,x=Qt}return}Tt=Tt||It,At=At||it,Vt=Vt||ut,(It!==_||Tt!==y)&&(i.blendEquationSeparate(K[It],K[Tt]),_=It,y=Tt),(it!==w||ut!==M||At!==z||Vt!==P)&&(i.blendFuncSeparate(xt[it],xt[ut],xt[At],xt[Vt]),w=it,M=ut,z=At,P=Vt),(jt.equals(T)===!1||xe!==A)&&(i.blendColor(jt.r,jt.g,jt.b,xe),T.copy(jt),A=xe),d=V,x=!1}function Mt(V,It){V.side===Wn?at(i.CULL_FACE):j(i.CULL_FACE);let it=V.side===Ve;It&&(it=!it),lt(it),V.blending===hs&&V.transparent===!1?N(li):N(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),o.setFunc(V.depthFunc),o.setTest(V.depthTest),o.setMask(V.depthWrite),r.setMask(V.colorWrite);let ut=V.stencilWrite;a.setTest(ut),ut&&(a.setMask(V.stencilWriteMask),a.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),a.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),Ut(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?j(i.SAMPLE_ALPHA_TO_COVERAGE):at(i.SAMPLE_ALPHA_TO_COVERAGE)}function lt(V){m!==V&&(V?i.frontFace(i.CW):i.frontFace(i.CCW),m=V)}function ft(V){V!==df?(j(i.CULL_FACE),V!==b&&(V===Bc?i.cullFace(i.BACK):V===pf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):at(i.CULL_FACE),b=V}function yt(V){V!==D&&(U&&i.lineWidth(V),D=V)}function Ut(V,It,it){V?(j(i.POLYGON_OFFSET_FILL),(S!==It||C!==it)&&(i.polygonOffset(It,it),S=It,C=it)):at(i.POLYGON_OFFSET_FILL)}function mt(V){V?j(i.SCISSOR_TEST):at(i.SCISSOR_TEST)}function I(V){V===void 0&&(V=i.TEXTURE0+L-1),$!==V&&(i.activeTexture(V),$=V)}function E(V,It,it){it===void 0&&($===null?it=i.TEXTURE0+L-1:it=$);let ut=rt[it];ut===void 0&&(ut={type:void 0,texture:void 0},rt[it]=ut),(ut.type!==V||ut.texture!==It)&&($!==it&&(i.activeTexture(it),$=it),i.bindTexture(V,It||ot[V]),ut.type=V,ut.texture=It)}function X(){let V=rt[$];V!==void 0&&V.type!==void 0&&(i.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function ct(){try{i.compressedTexImage2D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function dt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Q(){try{i.texSubImage2D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Ct(){try{i.texSubImage3D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function k(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function W(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function st(){try{i.texStorage2D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function J(){try{i.texStorage3D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function pt(){try{i.texImage2D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Pt(){try{i.texImage3D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Ft(V){vt.equals(V)===!1&&(i.scissor(V.x,V.y,V.z,V.w),vt.copy(V))}function wt(V){H.equals(V)===!1&&(i.viewport(V.x,V.y,V.z,V.w),H.copy(V))}function Kt(V,It){let it=c.get(It);it===void 0&&(it=new WeakMap,c.set(It,it));let ut=it.get(V);ut===void 0&&(ut=i.getUniformBlockIndex(It,V.name),it.set(V,ut))}function Wt(V,It){let ut=c.get(It).get(V);l.get(It)!==ut&&(i.uniformBlockBinding(It,ut,V.__bindingPointIndex),l.set(It,ut))}function ie(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},$=null,rt={},f={},p=new WeakMap,u=[],g=null,v=!1,d=null,_=null,w=null,M=null,y=null,z=null,P=null,T=new Ht(0,0,0),A=0,x=!1,m=null,b=null,D=null,S=null,C=null,vt.set(0,0,i.canvas.width,i.canvas.height),H.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:j,disable:at,bindFramebuffer:Rt,drawBuffers:_t,useProgram:bt,setBlending:N,setMaterial:Mt,setFlipSided:lt,setCullFace:ft,setLineWidth:yt,setPolygonOffset:Ut,setScissorTest:mt,activeTexture:I,bindTexture:E,unbindTexture:X,compressedTexImage2D:ct,compressedTexImage3D:dt,texImage2D:pt,texImage3D:Pt,updateUBOMapping:Kt,uniformBlockBinding:Wt,texStorage2D:st,texStorage3D:J,texSubImage2D:Q,texSubImage3D:Ct,compressedTexSubImage2D:k,compressedTexSubImage3D:W,scissor:Ft,viewport:wt,reset:ie}}function Oh(i,t,e,n){let s=e_(n);switch(e){case eu:return i*t;case iu:return i*t;case su:return i*t*2;case rc:return i*t/s.components*s.byteLength;case oc:return i*t/s.components*s.byteLength;case ru:return i*t*2/s.components*s.byteLength;case ac:return i*t*2/s.components*s.byteLength;case nu:return i*t*3/s.components*s.byteLength;case En:return i*t*4/s.components*s.byteLength;case lc:return i*t*4/s.components*s.byteLength;case Zr:case $r:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Jr:case Kr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case qa:case Za:return Math.max(i,16)*Math.max(t,8)/4;case Xa:case Ya:return Math.max(i,8)*Math.max(t,8)/2;case $a:case Ja:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ka:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ja:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Qa:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case tl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case el:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case nl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case il:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case sl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case rl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case ol:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case al:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case ll:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case cl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case hl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case ul:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case jr:case fl:case dl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case ou:case pl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ml:case gl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function e_(i){switch(i){case Zn:case jh:return{byteLength:1,components:1};case tr:case Qh:case Un:return{byteLength:2,components:1};case ic:case sc:return{byteLength:2,components:4};case Pi:case nc:case In:return{byteLength:4,components:1};case tu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function n_(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new gt,h=new WeakMap,f,p=new WeakMap,u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,E){return u?new OffscreenCanvas(I,E):nr("canvas")}function v(I,E,X){let ct=1,dt=mt(I);if((dt.width>X||dt.height>X)&&(ct=X/Math.max(dt.width,dt.height)),ct<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let Q=Math.floor(ct*dt.width),Ct=Math.floor(ct*dt.height);f===void 0&&(f=g(Q,Ct));let k=E?g(Q,Ct):f;return k.width=Q,k.height=Ct,k.getContext("2d").drawImage(I,0,0,Q,Ct),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+dt.width+"x"+dt.height+") to ("+Q+"x"+Ct+")."),k}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+dt.width+"x"+dt.height+")."),I;return I}function d(I){return I.generateMipmaps}function _(I){i.generateMipmap(I)}function w(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(I,E,X,ct,dt=!1){if(I!==null){if(i[I]!==void 0)return i[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let Q=E;if(E===i.RED&&(X===i.FLOAT&&(Q=i.R32F),X===i.HALF_FLOAT&&(Q=i.R16F),X===i.UNSIGNED_BYTE&&(Q=i.R8)),E===i.RED_INTEGER&&(X===i.UNSIGNED_BYTE&&(Q=i.R8UI),X===i.UNSIGNED_SHORT&&(Q=i.R16UI),X===i.UNSIGNED_INT&&(Q=i.R32UI),X===i.BYTE&&(Q=i.R8I),X===i.SHORT&&(Q=i.R16I),X===i.INT&&(Q=i.R32I)),E===i.RG&&(X===i.FLOAT&&(Q=i.RG32F),X===i.HALF_FLOAT&&(Q=i.RG16F),X===i.UNSIGNED_BYTE&&(Q=i.RG8)),E===i.RG_INTEGER&&(X===i.UNSIGNED_BYTE&&(Q=i.RG8UI),X===i.UNSIGNED_SHORT&&(Q=i.RG16UI),X===i.UNSIGNED_INT&&(Q=i.RG32UI),X===i.BYTE&&(Q=i.RG8I),X===i.SHORT&&(Q=i.RG16I),X===i.INT&&(Q=i.RG32I)),E===i.RGB_INTEGER&&(X===i.UNSIGNED_BYTE&&(Q=i.RGB8UI),X===i.UNSIGNED_SHORT&&(Q=i.RGB16UI),X===i.UNSIGNED_INT&&(Q=i.RGB32UI),X===i.BYTE&&(Q=i.RGB8I),X===i.SHORT&&(Q=i.RGB16I),X===i.INT&&(Q=i.RGB32I)),E===i.RGBA_INTEGER&&(X===i.UNSIGNED_BYTE&&(Q=i.RGBA8UI),X===i.UNSIGNED_SHORT&&(Q=i.RGBA16UI),X===i.UNSIGNED_INT&&(Q=i.RGBA32UI),X===i.BYTE&&(Q=i.RGBA8I),X===i.SHORT&&(Q=i.RGBA16I),X===i.INT&&(Q=i.RGBA32I)),E===i.RGB&&X===i.UNSIGNED_INT_5_9_9_9_REV&&(Q=i.RGB9_E5),E===i.RGBA){let Ct=dt?Io:ee.getTransfer(ct);X===i.FLOAT&&(Q=i.RGBA32F),X===i.HALF_FLOAT&&(Q=i.RGBA16F),X===i.UNSIGNED_BYTE&&(Q=Ct===le?i.SRGB8_ALPHA8:i.RGBA8),X===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),X===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function y(I,E){let X;return I?E===null||E===Pi||E===xs?X=i.DEPTH24_STENCIL8:E===In?X=i.DEPTH32F_STENCIL8:E===tr&&(X=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Pi||E===xs?X=i.DEPTH_COMPONENT24:E===In?X=i.DEPTH_COMPONENT32F:E===tr&&(X=i.DEPTH_COMPONENT16),X}function z(I,E){return d(I)===!0||I.isFramebufferTexture&&I.minFilter!==rn&&I.minFilter!==je?Math.log2(Math.max(E.width,E.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?E.mipmaps.length:1}function P(I){let E=I.target;E.removeEventListener("dispose",P),A(E),E.isVideoTexture&&h.delete(E)}function T(I){let E=I.target;E.removeEventListener("dispose",T),m(E)}function A(I){let E=n.get(I);if(E.__webglInit===void 0)return;let X=I.source,ct=p.get(X);if(ct){let dt=ct[E.__cacheKey];dt.usedTimes--,dt.usedTimes===0&&x(I),Object.keys(ct).length===0&&p.delete(X)}n.remove(I)}function x(I){let E=n.get(I);i.deleteTexture(E.__webglTexture);let X=I.source,ct=p.get(X);delete ct[E.__cacheKey],o.memory.textures--}function m(I){let E=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let ct=0;ct<6;ct++){if(Array.isArray(E.__webglFramebuffer[ct]))for(let dt=0;dt<E.__webglFramebuffer[ct].length;dt++)i.deleteFramebuffer(E.__webglFramebuffer[ct][dt]);else i.deleteFramebuffer(E.__webglFramebuffer[ct]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[ct])}else{if(Array.isArray(E.__webglFramebuffer))for(let ct=0;ct<E.__webglFramebuffer.length;ct++)i.deleteFramebuffer(E.__webglFramebuffer[ct]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let ct=0;ct<E.__webglColorRenderbuffer.length;ct++)E.__webglColorRenderbuffer[ct]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[ct]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let X=I.textures;for(let ct=0,dt=X.length;ct<dt;ct++){let Q=n.get(X[ct]);Q.__webglTexture&&(i.deleteTexture(Q.__webglTexture),o.memory.textures--),n.remove(X[ct])}n.remove(I)}let b=0;function D(){b=0}function S(){let I=b;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),b+=1,I}function C(I){let E=[];return E.push(I.wrapS),E.push(I.wrapT),E.push(I.wrapR||0),E.push(I.magFilter),E.push(I.minFilter),E.push(I.anisotropy),E.push(I.internalFormat),E.push(I.format),E.push(I.type),E.push(I.generateMipmaps),E.push(I.premultiplyAlpha),E.push(I.flipY),E.push(I.unpackAlignment),E.push(I.colorSpace),E.join()}function L(I,E){let X=n.get(I);if(I.isVideoTexture&&yt(I),I.isRenderTargetTexture===!1&&I.version>0&&X.__version!==I.version){let ct=I.image;if(ct===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ct.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{H(X,I,E);return}}e.bindTexture(i.TEXTURE_2D,X.__webglTexture,i.TEXTURE0+E)}function U(I,E){let X=n.get(I);if(I.version>0&&X.__version!==I.version){H(X,I,E);return}e.bindTexture(i.TEXTURE_2D_ARRAY,X.__webglTexture,i.TEXTURE0+E)}function O(I,E){let X=n.get(I);if(I.version>0&&X.__version!==I.version){H(X,I,E);return}e.bindTexture(i.TEXTURE_3D,X.__webglTexture,i.TEXTURE0+E)}function F(I,E){let X=n.get(I);if(I.version>0&&X.__version!==I.version){nt(X,I,E);return}e.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture,i.TEXTURE0+E)}let $={[_s]:i.REPEAT,[Ci]:i.CLAMP_TO_EDGE,[Wa]:i.MIRRORED_REPEAT},rt={[rn]:i.NEAREST,[kf]:i.NEAREST_MIPMAP_NEAREST,[br]:i.NEAREST_MIPMAP_LINEAR,[je]:i.LINEAR,[ea]:i.LINEAR_MIPMAP_NEAREST,[Xn]:i.LINEAR_MIPMAP_LINEAR},ht={[Wf]:i.NEVER,[Jf]:i.ALWAYS,[Xf]:i.LESS,[lu]:i.LEQUAL,[qf]:i.EQUAL,[$f]:i.GEQUAL,[Yf]:i.GREATER,[Zf]:i.NOTEQUAL};function St(I,E){if(E.type===In&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===je||E.magFilter===ea||E.magFilter===br||E.magFilter===Xn||E.minFilter===je||E.minFilter===ea||E.minFilter===br||E.minFilter===Xn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,$[E.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,$[E.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,$[E.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,rt[E.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,rt[E.minFilter]),E.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,ht[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===rn||E.minFilter!==br&&E.minFilter!==Xn||E.type===In&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let X=t.get("EXT_texture_filter_anisotropic");i.texParameterf(I,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function vt(I,E){let X=!1;I.__webglInit===void 0&&(I.__webglInit=!0,E.addEventListener("dispose",P));let ct=E.source,dt=p.get(ct);dt===void 0&&(dt={},p.set(ct,dt));let Q=C(E);if(Q!==I.__cacheKey){dt[Q]===void 0&&(dt[Q]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,X=!0),dt[Q].usedTimes++;let Ct=dt[I.__cacheKey];Ct!==void 0&&(dt[I.__cacheKey].usedTimes--,Ct.usedTimes===0&&x(E)),I.__cacheKey=Q,I.__webglTexture=dt[Q].texture}return X}function H(I,E,X){let ct=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(ct=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(ct=i.TEXTURE_3D);let dt=vt(I,E),Q=E.source;e.bindTexture(ct,I.__webglTexture,i.TEXTURE0+X);let Ct=n.get(Q);if(Q.version!==Ct.__version||dt===!0){e.activeTexture(i.TEXTURE0+X);let k=ee.getPrimaries(ee.workingColorSpace),W=E.colorSpace===Ke?null:ee.getPrimaries(E.colorSpace),st=E.colorSpace===Ke||k===W?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,st);let J=v(E.image,!1,s.maxTextureSize);J=Ut(E,J);let pt=r.convert(E.format,E.colorSpace),Pt=r.convert(E.type),Ft=M(E.internalFormat,pt,Pt,E.colorSpace,E.isVideoTexture);St(ct,E);let wt,Kt=E.mipmaps,Wt=E.isVideoTexture!==!0,ie=Ct.__version===void 0||dt===!0,V=Q.dataReady,It=z(E,J);if(E.isDepthTexture)Ft=y(E.format===vs,E.type),ie&&(Wt?e.texStorage2D(i.TEXTURE_2D,1,Ft,J.width,J.height):e.texImage2D(i.TEXTURE_2D,0,Ft,J.width,J.height,0,pt,Pt,null));else if(E.isDataTexture)if(Kt.length>0){Wt&&ie&&e.texStorage2D(i.TEXTURE_2D,It,Ft,Kt[0].width,Kt[0].height);for(let it=0,ut=Kt.length;it<ut;it++)wt=Kt[it],Wt?V&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,wt.width,wt.height,pt,Pt,wt.data):e.texImage2D(i.TEXTURE_2D,it,Ft,wt.width,wt.height,0,pt,Pt,wt.data);E.generateMipmaps=!1}else Wt?(ie&&e.texStorage2D(i.TEXTURE_2D,It,Ft,J.width,J.height),V&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,J.width,J.height,pt,Pt,J.data)):e.texImage2D(i.TEXTURE_2D,0,Ft,J.width,J.height,0,pt,Pt,J.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){Wt&&ie&&e.texStorage3D(i.TEXTURE_2D_ARRAY,It,Ft,Kt[0].width,Kt[0].height,J.depth);for(let it=0,ut=Kt.length;it<ut;it++)if(wt=Kt[it],E.format!==En)if(pt!==null)if(Wt){if(V)if(E.layerUpdates.size>0){let Tt=Oh(wt.width,wt.height,E.format,E.type);for(let At of E.layerUpdates){let Vt=wt.data.subarray(At*Tt/wt.data.BYTES_PER_ELEMENT,(At+1)*Tt/wt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,At,wt.width,wt.height,1,pt,Vt)}E.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,0,wt.width,wt.height,J.depth,pt,wt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,it,Ft,wt.width,wt.height,J.depth,0,wt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Wt?V&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,0,wt.width,wt.height,J.depth,pt,Pt,wt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,it,Ft,wt.width,wt.height,J.depth,0,pt,Pt,wt.data)}else{Wt&&ie&&e.texStorage2D(i.TEXTURE_2D,It,Ft,Kt[0].width,Kt[0].height);for(let it=0,ut=Kt.length;it<ut;it++)wt=Kt[it],E.format!==En?pt!==null?Wt?V&&e.compressedTexSubImage2D(i.TEXTURE_2D,it,0,0,wt.width,wt.height,pt,wt.data):e.compressedTexImage2D(i.TEXTURE_2D,it,Ft,wt.width,wt.height,0,wt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Wt?V&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,wt.width,wt.height,pt,Pt,wt.data):e.texImage2D(i.TEXTURE_2D,it,Ft,wt.width,wt.height,0,pt,Pt,wt.data)}else if(E.isDataArrayTexture)if(Wt){if(ie&&e.texStorage3D(i.TEXTURE_2D_ARRAY,It,Ft,J.width,J.height,J.depth),V)if(E.layerUpdates.size>0){let it=Oh(J.width,J.height,E.format,E.type);for(let ut of E.layerUpdates){let Tt=J.data.subarray(ut*it/J.data.BYTES_PER_ELEMENT,(ut+1)*it/J.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ut,J.width,J.height,1,pt,Pt,Tt)}E.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,pt,Pt,J.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Ft,J.width,J.height,J.depth,0,pt,Pt,J.data);else if(E.isData3DTexture)Wt?(ie&&e.texStorage3D(i.TEXTURE_3D,It,Ft,J.width,J.height,J.depth),V&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,pt,Pt,J.data)):e.texImage3D(i.TEXTURE_3D,0,Ft,J.width,J.height,J.depth,0,pt,Pt,J.data);else if(E.isFramebufferTexture){if(ie)if(Wt)e.texStorage2D(i.TEXTURE_2D,It,Ft,J.width,J.height);else{let it=J.width,ut=J.height;for(let Tt=0;Tt<It;Tt++)e.texImage2D(i.TEXTURE_2D,Tt,Ft,it,ut,0,pt,Pt,null),it>>=1,ut>>=1}}else if(Kt.length>0){if(Wt&&ie){let it=mt(Kt[0]);e.texStorage2D(i.TEXTURE_2D,It,Ft,it.width,it.height)}for(let it=0,ut=Kt.length;it<ut;it++)wt=Kt[it],Wt?V&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,pt,Pt,wt):e.texImage2D(i.TEXTURE_2D,it,Ft,pt,Pt,wt);E.generateMipmaps=!1}else if(Wt){if(ie){let it=mt(J);e.texStorage2D(i.TEXTURE_2D,It,Ft,it.width,it.height)}V&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,pt,Pt,J)}else e.texImage2D(i.TEXTURE_2D,0,Ft,pt,Pt,J);d(E)&&_(ct),Ct.__version=Q.version,E.onUpdate&&E.onUpdate(E)}I.__version=E.version}function nt(I,E,X){if(E.image.length!==6)return;let ct=vt(I,E),dt=E.source;e.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+X);let Q=n.get(dt);if(dt.version!==Q.__version||ct===!0){e.activeTexture(i.TEXTURE0+X);let Ct=ee.getPrimaries(ee.workingColorSpace),k=E.colorSpace===Ke?null:ee.getPrimaries(E.colorSpace),W=E.colorSpace===Ke||Ct===k?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,W);let st=E.isCompressedTexture||E.image[0].isCompressedTexture,J=E.image[0]&&E.image[0].isDataTexture,pt=[];for(let ut=0;ut<6;ut++)!st&&!J?pt[ut]=v(E.image[ut],!0,s.maxCubemapSize):pt[ut]=J?E.image[ut].image:E.image[ut],pt[ut]=Ut(E,pt[ut]);let Pt=pt[0],Ft=r.convert(E.format,E.colorSpace),wt=r.convert(E.type),Kt=M(E.internalFormat,Ft,wt,E.colorSpace),Wt=E.isVideoTexture!==!0,ie=Q.__version===void 0||ct===!0,V=dt.dataReady,It=z(E,Pt);St(i.TEXTURE_CUBE_MAP,E);let it;if(st){Wt&&ie&&e.texStorage2D(i.TEXTURE_CUBE_MAP,It,Kt,Pt.width,Pt.height);for(let ut=0;ut<6;ut++){it=pt[ut].mipmaps;for(let Tt=0;Tt<it.length;Tt++){let At=it[Tt];E.format!==En?Ft!==null?Wt?V&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Tt,0,0,At.width,At.height,Ft,At.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Tt,Kt,At.width,At.height,0,At.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Wt?V&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Tt,0,0,At.width,At.height,Ft,wt,At.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Tt,Kt,At.width,At.height,0,Ft,wt,At.data)}}}else{if(it=E.mipmaps,Wt&&ie){it.length>0&&It++;let ut=mt(pt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,It,Kt,ut.width,ut.height)}for(let ut=0;ut<6;ut++)if(J){Wt?V&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,0,0,pt[ut].width,pt[ut].height,Ft,wt,pt[ut].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,Kt,pt[ut].width,pt[ut].height,0,Ft,wt,pt[ut].data);for(let Tt=0;Tt<it.length;Tt++){let Vt=it[Tt].image[ut].image;Wt?V&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Tt+1,0,0,Vt.width,Vt.height,Ft,wt,Vt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Tt+1,Kt,Vt.width,Vt.height,0,Ft,wt,Vt.data)}}else{Wt?V&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,0,0,Ft,wt,pt[ut]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,Kt,Ft,wt,pt[ut]);for(let Tt=0;Tt<it.length;Tt++){let At=it[Tt];Wt?V&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Tt+1,0,0,Ft,wt,At.image[ut]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Tt+1,Kt,Ft,wt,At.image[ut])}}}d(E)&&_(i.TEXTURE_CUBE_MAP),Q.__version=dt.version,E.onUpdate&&E.onUpdate(E)}I.__version=E.version}function ot(I,E,X,ct,dt,Q){let Ct=r.convert(X.format,X.colorSpace),k=r.convert(X.type),W=M(X.internalFormat,Ct,k,X.colorSpace),st=n.get(E),J=n.get(X);if(J.__renderTarget=E,!st.__hasExternalTextures){let pt=Math.max(1,E.width>>Q),Pt=Math.max(1,E.height>>Q);dt===i.TEXTURE_3D||dt===i.TEXTURE_2D_ARRAY?e.texImage3D(dt,Q,W,pt,Pt,E.depth,0,Ct,k,null):e.texImage2D(dt,Q,W,pt,Pt,0,Ct,k,null)}e.bindFramebuffer(i.FRAMEBUFFER,I),ft(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ct,dt,J.__webglTexture,0,lt(E)):(dt===i.TEXTURE_2D||dt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&dt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ct,dt,J.__webglTexture,Q),e.bindFramebuffer(i.FRAMEBUFFER,null)}function j(I,E,X){if(i.bindRenderbuffer(i.RENDERBUFFER,I),E.depthBuffer){let ct=E.depthTexture,dt=ct&&ct.isDepthTexture?ct.type:null,Q=y(E.stencilBuffer,dt),Ct=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,k=lt(E);ft(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,k,Q,E.width,E.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,k,Q,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,Q,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ct,i.RENDERBUFFER,I)}else{let ct=E.textures;for(let dt=0;dt<ct.length;dt++){let Q=ct[dt],Ct=r.convert(Q.format,Q.colorSpace),k=r.convert(Q.type),W=M(Q.internalFormat,Ct,k,Q.colorSpace),st=lt(E);X&&ft(E)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,st,W,E.width,E.height):ft(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,st,W,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,W,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function at(I,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,I),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ct=n.get(E.depthTexture);ct.__renderTarget=E,(!ct.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),L(E.depthTexture,0);let dt=ct.__webglTexture,Q=lt(E);if(E.depthTexture.format===us)ft(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,dt,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,dt,0);else if(E.depthTexture.format===vs)ft(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,dt,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,dt,0);else throw new Error("Unknown depthTexture format")}function Rt(I){let E=n.get(I),X=I.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==I.depthTexture){let ct=I.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),ct){let dt=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,ct.removeEventListener("dispose",dt)};ct.addEventListener("dispose",dt),E.__depthDisposeCallback=dt}E.__boundDepthTexture=ct}if(I.depthTexture&&!E.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");at(E.__webglFramebuffer,I)}else if(X){E.__webglDepthbuffer=[];for(let ct=0;ct<6;ct++)if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[ct]),E.__webglDepthbuffer[ct]===void 0)E.__webglDepthbuffer[ct]=i.createRenderbuffer(),j(E.__webglDepthbuffer[ct],I,!1);else{let dt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=E.__webglDepthbuffer[ct];i.bindRenderbuffer(i.RENDERBUFFER,Q),i.framebufferRenderbuffer(i.FRAMEBUFFER,dt,i.RENDERBUFFER,Q)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),j(E.__webglDepthbuffer,I,!1);else{let ct=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,dt=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,dt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ct,i.RENDERBUFFER,dt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function _t(I,E,X){let ct=n.get(I);E!==void 0&&ot(ct.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),X!==void 0&&Rt(I)}function bt(I){let E=I.texture,X=n.get(I),ct=n.get(E);I.addEventListener("dispose",T);let dt=I.textures,Q=I.isWebGLCubeRenderTarget===!0,Ct=dt.length>1;if(Ct||(ct.__webglTexture===void 0&&(ct.__webglTexture=i.createTexture()),ct.__version=E.version,o.memory.textures++),Q){X.__webglFramebuffer=[];for(let k=0;k<6;k++)if(E.mipmaps&&E.mipmaps.length>0){X.__webglFramebuffer[k]=[];for(let W=0;W<E.mipmaps.length;W++)X.__webglFramebuffer[k][W]=i.createFramebuffer()}else X.__webglFramebuffer[k]=i.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){X.__webglFramebuffer=[];for(let k=0;k<E.mipmaps.length;k++)X.__webglFramebuffer[k]=i.createFramebuffer()}else X.__webglFramebuffer=i.createFramebuffer();if(Ct)for(let k=0,W=dt.length;k<W;k++){let st=n.get(dt[k]);st.__webglTexture===void 0&&(st.__webglTexture=i.createTexture(),o.memory.textures++)}if(I.samples>0&&ft(I)===!1){X.__webglMultisampledFramebuffer=i.createFramebuffer(),X.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let k=0;k<dt.length;k++){let W=dt[k];X.__webglColorRenderbuffer[k]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,X.__webglColorRenderbuffer[k]);let st=r.convert(W.format,W.colorSpace),J=r.convert(W.type),pt=M(W.internalFormat,st,J,W.colorSpace,I.isXRRenderTarget===!0),Pt=lt(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,Pt,pt,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+k,i.RENDERBUFFER,X.__webglColorRenderbuffer[k])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(X.__webglDepthRenderbuffer=i.createRenderbuffer(),j(X.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Q){e.bindTexture(i.TEXTURE_CUBE_MAP,ct.__webglTexture),St(i.TEXTURE_CUBE_MAP,E);for(let k=0;k<6;k++)if(E.mipmaps&&E.mipmaps.length>0)for(let W=0;W<E.mipmaps.length;W++)ot(X.__webglFramebuffer[k][W],I,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+k,W);else ot(X.__webglFramebuffer[k],I,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+k,0);d(E)&&_(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ct){for(let k=0,W=dt.length;k<W;k++){let st=dt[k],J=n.get(st);e.bindTexture(i.TEXTURE_2D,J.__webglTexture),St(i.TEXTURE_2D,st),ot(X.__webglFramebuffer,I,st,i.COLOR_ATTACHMENT0+k,i.TEXTURE_2D,0),d(st)&&_(i.TEXTURE_2D)}e.unbindTexture()}else{let k=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(k=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(k,ct.__webglTexture),St(k,E),E.mipmaps&&E.mipmaps.length>0)for(let W=0;W<E.mipmaps.length;W++)ot(X.__webglFramebuffer[W],I,E,i.COLOR_ATTACHMENT0,k,W);else ot(X.__webglFramebuffer,I,E,i.COLOR_ATTACHMENT0,k,0);d(E)&&_(k),e.unbindTexture()}I.depthBuffer&&Rt(I)}function K(I){let E=I.textures;for(let X=0,ct=E.length;X<ct;X++){let dt=E[X];if(d(dt)){let Q=w(I),Ct=n.get(dt).__webglTexture;e.bindTexture(Q,Ct),_(Q),e.unbindTexture()}}}let xt=[],N=[];function Mt(I){if(I.samples>0){if(ft(I)===!1){let E=I.textures,X=I.width,ct=I.height,dt=i.COLOR_BUFFER_BIT,Q=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ct=n.get(I),k=E.length>1;if(k)for(let W=0;W<E.length;W++)e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+W,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+W,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer);for(let W=0;W<E.length;W++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(dt|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(dt|=i.STENCIL_BUFFER_BIT)),k){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ct.__webglColorRenderbuffer[W]);let st=n.get(E[W]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,st,0)}i.blitFramebuffer(0,0,X,ct,0,0,X,ct,dt,i.NEAREST),l===!0&&(xt.length=0,N.length=0,xt.push(i.COLOR_ATTACHMENT0+W),I.depthBuffer&&I.resolveDepthBuffer===!1&&(xt.push(Q),N.push(Q),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,N)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,xt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),k)for(let W=0;W<E.length;W++){e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+W,i.RENDERBUFFER,Ct.__webglColorRenderbuffer[W]);let st=n.get(E[W]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+W,i.TEXTURE_2D,st,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&l){let E=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function lt(I){return Math.min(s.maxSamples,I.samples)}function ft(I){let E=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function yt(I){let E=o.render.frame;h.get(I)!==E&&(h.set(I,E),I.update())}function Ut(I,E){let X=I.colorSpace,ct=I.format,dt=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||X!==As&&X!==Ke&&(ee.getTransfer(X)===le?(ct!==En||dt!==Zn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),E}function mt(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=S,this.resetTextureUnits=D,this.setTexture2D=L,this.setTexture2DArray=U,this.setTexture3D=O,this.setTextureCube=F,this.rebindTextures=_t,this.setupRenderTarget=bt,this.updateRenderTargetMipmap=K,this.updateMultisampleRenderTarget=Mt,this.setupDepthRenderbuffer=Rt,this.setupFrameBufferTexture=ot,this.useMultisampledRTT=ft}function i_(i,t){function e(n,s=Ke){let r,o=ee.getTransfer(s);if(n===Zn)return i.UNSIGNED_BYTE;if(n===ic)return i.UNSIGNED_SHORT_4_4_4_4;if(n===sc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===tu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===jh)return i.BYTE;if(n===Qh)return i.SHORT;if(n===tr)return i.UNSIGNED_SHORT;if(n===nc)return i.INT;if(n===Pi)return i.UNSIGNED_INT;if(n===In)return i.FLOAT;if(n===Un)return i.HALF_FLOAT;if(n===eu)return i.ALPHA;if(n===nu)return i.RGB;if(n===En)return i.RGBA;if(n===iu)return i.LUMINANCE;if(n===su)return i.LUMINANCE_ALPHA;if(n===us)return i.DEPTH_COMPONENT;if(n===vs)return i.DEPTH_STENCIL;if(n===rc)return i.RED;if(n===oc)return i.RED_INTEGER;if(n===ru)return i.RG;if(n===ac)return i.RG_INTEGER;if(n===lc)return i.RGBA_INTEGER;if(n===Zr||n===$r||n===Jr||n===Kr)if(o===le)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Zr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===$r)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Jr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Kr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Zr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===$r)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Jr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Kr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Xa||n===qa||n===Ya||n===Za)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Xa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===qa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ya)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Za)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===$a||n===Ja||n===Ka)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===$a||n===Ja)return o===le?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ka)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ja||n===Qa||n===tl||n===el||n===nl||n===il||n===sl||n===rl||n===ol||n===al||n===ll||n===cl||n===hl||n===ul)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ja)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Qa)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===tl)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===el)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===nl)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===il)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===sl)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===rl)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ol)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===al)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ll)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===cl)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===hl)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ul)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===jr||n===fl||n===dl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===jr)return o===le?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===fl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===dl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ou||n===pl||n===ml||n===gl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===jr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===pl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ml)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===gl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===xs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Cl=class extends Be{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Le=class extends De{constructor(){super(),this.isGroup=!0,this.type="Group"}},s_={type:"move"},Ks=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Le,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Le,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Le,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let v of t.hand.values()){let d=e.getJointPose(v,n),_=this._getHandJoint(c,v);d!==null&&(_.matrix.fromArray(d.transform.matrix),_.matrix.decompose(_.position,_.rotation,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=d.radius),_.visible=d!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],p=h.position.distanceTo(f.position),u=.02,g=.005;c.inputState.pinching&&p>u+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&p<=u-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(s_)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Le;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},r_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,o_=`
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

}`,Pl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new ze,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new dn({vertexShader:r_,fragmentShader:o_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new te(new an(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Il=class extends $n{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,p=null,u=null,g=null,v=new Pl,d=e.getContextAttributes(),_=null,w=null,M=[],y=[],z=new gt,P=null,T=new Be;T.viewport=new ve;let A=new Be;A.viewport=new ve;let x=[T,A],m=new Cl,b=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let nt=M[H];return nt===void 0&&(nt=new Ks,M[H]=nt),nt.getTargetRaySpace()},this.getControllerGrip=function(H){let nt=M[H];return nt===void 0&&(nt=new Ks,M[H]=nt),nt.getGripSpace()},this.getHand=function(H){let nt=M[H];return nt===void 0&&(nt=new Ks,M[H]=nt),nt.getHandSpace()};function S(H){let nt=y.indexOf(H.inputSource);if(nt===-1)return;let ot=M[nt];ot!==void 0&&(ot.update(H.inputSource,H.frame,c||o),ot.dispatchEvent({type:H.type,data:H.inputSource}))}function C(){s.removeEventListener("select",S),s.removeEventListener("selectstart",S),s.removeEventListener("selectend",S),s.removeEventListener("squeeze",S),s.removeEventListener("squeezestart",S),s.removeEventListener("squeezeend",S),s.removeEventListener("end",C),s.removeEventListener("inputsourceschange",L);for(let H=0;H<M.length;H++){let nt=y[H];nt!==null&&(y[H]=null,M[H].disconnect(nt))}b=null,D=null,v.reset(),t.setRenderTarget(_),u=null,p=null,f=null,s=null,w=null,vt.stop(),n.isPresenting=!1,t.setPixelRatio(P),t.setSize(z.width,z.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){r=H,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){a=H,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(H){c=H},this.getBaseLayer=function(){return p!==null?p:u},this.getBinding=function(){return f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(H){if(s=H,s!==null){if(_=t.getRenderTarget(),s.addEventListener("select",S),s.addEventListener("selectstart",S),s.addEventListener("selectend",S),s.addEventListener("squeeze",S),s.addEventListener("squeezestart",S),s.addEventListener("squeezeend",S),s.addEventListener("end",C),s.addEventListener("inputsourceschange",L),d.xrCompatible!==!0&&await e.makeXRCompatible(),P=t.getPixelRatio(),t.getSize(z),s.renderState.layers===void 0){let nt={antialias:d.antialias,alpha:!0,depth:d.depth,stencil:d.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,nt),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),w=new Jn(u.framebufferWidth,u.framebufferHeight,{format:En,type:Zn,colorSpace:t.outputColorSpace,stencilBuffer:d.stencil})}else{let nt=null,ot=null,j=null;d.depth&&(j=d.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,nt=d.stencil?vs:us,ot=d.stencil?xs:Pi);let at={colorFormat:e.RGBA8,depthFormat:j,scaleFactor:r};f=new XRWebGLBinding(s,e),p=f.createProjectionLayer(at),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),w=new Jn(p.textureWidth,p.textureHeight,{format:En,type:Zn,depthTexture:new co(p.textureWidth,p.textureHeight,ot,void 0,void 0,void 0,void 0,void 0,void 0,nt),stencilBuffer:d.stencil,colorSpace:t.outputColorSpace,samples:d.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),vt.setContext(s),vt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function L(H){for(let nt=0;nt<H.removed.length;nt++){let ot=H.removed[nt],j=y.indexOf(ot);j>=0&&(y[j]=null,M[j].disconnect(ot))}for(let nt=0;nt<H.added.length;nt++){let ot=H.added[nt],j=y.indexOf(ot);if(j===-1){for(let Rt=0;Rt<M.length;Rt++)if(Rt>=y.length){y.push(ot),j=Rt;break}else if(y[Rt]===null){y[Rt]=ot,j=Rt;break}if(j===-1)break}let at=M[j];at&&at.connect(ot)}}let U=new B,O=new B;function F(H,nt,ot){U.setFromMatrixPosition(nt.matrixWorld),O.setFromMatrixPosition(ot.matrixWorld);let j=U.distanceTo(O),at=nt.projectionMatrix.elements,Rt=ot.projectionMatrix.elements,_t=at[14]/(at[10]-1),bt=at[14]/(at[10]+1),K=(at[9]+1)/at[5],xt=(at[9]-1)/at[5],N=(at[8]-1)/at[0],Mt=(Rt[8]+1)/Rt[0],lt=_t*N,ft=_t*Mt,yt=j/(-N+Mt),Ut=yt*-N;if(nt.matrixWorld.decompose(H.position,H.quaternion,H.scale),H.translateX(Ut),H.translateZ(yt),H.matrixWorld.compose(H.position,H.quaternion,H.scale),H.matrixWorldInverse.copy(H.matrixWorld).invert(),at[10]===-1)H.projectionMatrix.copy(nt.projectionMatrix),H.projectionMatrixInverse.copy(nt.projectionMatrixInverse);else{let mt=_t+yt,I=bt+yt,E=lt-Ut,X=ft+(j-Ut),ct=K*bt/I*mt,dt=xt*bt/I*mt;H.projectionMatrix.makePerspective(E,X,ct,dt,mt,I),H.projectionMatrixInverse.copy(H.projectionMatrix).invert()}}function $(H,nt){nt===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(nt.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(s===null)return;let nt=H.near,ot=H.far;v.texture!==null&&(v.depthNear>0&&(nt=v.depthNear),v.depthFar>0&&(ot=v.depthFar)),m.near=A.near=T.near=nt,m.far=A.far=T.far=ot,(b!==m.near||D!==m.far)&&(s.updateRenderState({depthNear:m.near,depthFar:m.far}),b=m.near,D=m.far),T.layers.mask=H.layers.mask|2,A.layers.mask=H.layers.mask|4,m.layers.mask=T.layers.mask|A.layers.mask;let j=H.parent,at=m.cameras;$(m,j);for(let Rt=0;Rt<at.length;Rt++)$(at[Rt],j);at.length===2?F(m,T,A):m.projectionMatrix.copy(T.projectionMatrix),rt(H,m,j)};function rt(H,nt,ot){ot===null?H.matrix.copy(nt.matrixWorld):(H.matrix.copy(ot.matrixWorld),H.matrix.invert(),H.matrix.multiply(nt.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy(nt.projectionMatrix),H.projectionMatrixInverse.copy(nt.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=er*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)}this.getCamera=function(){return m},this.getFoveation=function(){if(!(p===null&&u===null))return l},this.setFoveation=function(H){l=H,p!==null&&(p.fixedFoveation=H),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=H)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(m)};let ht=null;function St(H,nt){if(h=nt.getViewerPose(c||o),g=nt,h!==null){let ot=h.views;u!==null&&(t.setRenderTargetFramebuffer(w,u.framebuffer),t.setRenderTarget(w));let j=!1;ot.length!==m.cameras.length&&(m.cameras.length=0,j=!0);for(let Rt=0;Rt<ot.length;Rt++){let _t=ot[Rt],bt=null;if(u!==null)bt=u.getViewport(_t);else{let xt=f.getViewSubImage(p,_t);bt=xt.viewport,Rt===0&&(t.setRenderTargetTextures(w,xt.colorTexture,p.ignoreDepthValues?void 0:xt.depthStencilTexture),t.setRenderTarget(w))}let K=x[Rt];K===void 0&&(K=new Be,K.layers.enable(Rt),K.viewport=new ve,x[Rt]=K),K.matrix.fromArray(_t.transform.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale),K.projectionMatrix.fromArray(_t.projectionMatrix),K.projectionMatrixInverse.copy(K.projectionMatrix).invert(),K.viewport.set(bt.x,bt.y,bt.width,bt.height),Rt===0&&(m.matrix.copy(K.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale)),j===!0&&m.cameras.push(K)}let at=s.enabledFeatures;if(at&&at.includes("depth-sensing")){let Rt=f.getDepthInformation(ot[0]);Rt&&Rt.isValid&&Rt.texture&&v.init(t,Rt,s.renderState)}}for(let ot=0;ot<M.length;ot++){let j=y[ot],at=M[ot];j!==null&&at!==void 0&&at.update(j,nt,c||o)}ht&&ht(H,nt),nt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:nt}),g=null}let vt=new du;vt.setAnimationLoop(St),this.setAnimationLoop=function(H){ht=H},this.dispose=function(){}}},Ei=new Ln,a_=new ce;function l_(i,t){function e(d,_){d.matrixAutoUpdate===!0&&d.updateMatrix(),_.value.copy(d.matrix)}function n(d,_){_.color.getRGB(d.fogColor.value,fu(i)),_.isFog?(d.fogNear.value=_.near,d.fogFar.value=_.far):_.isFogExp2&&(d.fogDensity.value=_.density)}function s(d,_,w,M,y){_.isMeshBasicMaterial||_.isMeshLambertMaterial?r(d,_):_.isMeshToonMaterial?(r(d,_),f(d,_)):_.isMeshPhongMaterial?(r(d,_),h(d,_)):_.isMeshStandardMaterial?(r(d,_),p(d,_),_.isMeshPhysicalMaterial&&u(d,_,y)):_.isMeshMatcapMaterial?(r(d,_),g(d,_)):_.isMeshDepthMaterial?r(d,_):_.isMeshDistanceMaterial?(r(d,_),v(d,_)):_.isMeshNormalMaterial?r(d,_):_.isLineBasicMaterial?(o(d,_),_.isLineDashedMaterial&&a(d,_)):_.isPointsMaterial?l(d,_,w,M):_.isSpriteMaterial?c(d,_):_.isShadowMaterial?(d.color.value.copy(_.color),d.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function r(d,_){d.opacity.value=_.opacity,_.color&&d.diffuse.value.copy(_.color),_.emissive&&d.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(d.map.value=_.map,e(_.map,d.mapTransform)),_.alphaMap&&(d.alphaMap.value=_.alphaMap,e(_.alphaMap,d.alphaMapTransform)),_.bumpMap&&(d.bumpMap.value=_.bumpMap,e(_.bumpMap,d.bumpMapTransform),d.bumpScale.value=_.bumpScale,_.side===Ve&&(d.bumpScale.value*=-1)),_.normalMap&&(d.normalMap.value=_.normalMap,e(_.normalMap,d.normalMapTransform),d.normalScale.value.copy(_.normalScale),_.side===Ve&&d.normalScale.value.negate()),_.displacementMap&&(d.displacementMap.value=_.displacementMap,e(_.displacementMap,d.displacementMapTransform),d.displacementScale.value=_.displacementScale,d.displacementBias.value=_.displacementBias),_.emissiveMap&&(d.emissiveMap.value=_.emissiveMap,e(_.emissiveMap,d.emissiveMapTransform)),_.specularMap&&(d.specularMap.value=_.specularMap,e(_.specularMap,d.specularMapTransform)),_.alphaTest>0&&(d.alphaTest.value=_.alphaTest);let w=t.get(_),M=w.envMap,y=w.envMapRotation;M&&(d.envMap.value=M,Ei.copy(y),Ei.x*=-1,Ei.y*=-1,Ei.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Ei.y*=-1,Ei.z*=-1),d.envMapRotation.value.setFromMatrix4(a_.makeRotationFromEuler(Ei)),d.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,d.reflectivity.value=_.reflectivity,d.ior.value=_.ior,d.refractionRatio.value=_.refractionRatio),_.lightMap&&(d.lightMap.value=_.lightMap,d.lightMapIntensity.value=_.lightMapIntensity,e(_.lightMap,d.lightMapTransform)),_.aoMap&&(d.aoMap.value=_.aoMap,d.aoMapIntensity.value=_.aoMapIntensity,e(_.aoMap,d.aoMapTransform))}function o(d,_){d.diffuse.value.copy(_.color),d.opacity.value=_.opacity,_.map&&(d.map.value=_.map,e(_.map,d.mapTransform))}function a(d,_){d.dashSize.value=_.dashSize,d.totalSize.value=_.dashSize+_.gapSize,d.scale.value=_.scale}function l(d,_,w,M){d.diffuse.value.copy(_.color),d.opacity.value=_.opacity,d.size.value=_.size*w,d.scale.value=M*.5,_.map&&(d.map.value=_.map,e(_.map,d.uvTransform)),_.alphaMap&&(d.alphaMap.value=_.alphaMap,e(_.alphaMap,d.alphaMapTransform)),_.alphaTest>0&&(d.alphaTest.value=_.alphaTest)}function c(d,_){d.diffuse.value.copy(_.color),d.opacity.value=_.opacity,d.rotation.value=_.rotation,_.map&&(d.map.value=_.map,e(_.map,d.mapTransform)),_.alphaMap&&(d.alphaMap.value=_.alphaMap,e(_.alphaMap,d.alphaMapTransform)),_.alphaTest>0&&(d.alphaTest.value=_.alphaTest)}function h(d,_){d.specular.value.copy(_.specular),d.shininess.value=Math.max(_.shininess,1e-4)}function f(d,_){_.gradientMap&&(d.gradientMap.value=_.gradientMap)}function p(d,_){d.metalness.value=_.metalness,_.metalnessMap&&(d.metalnessMap.value=_.metalnessMap,e(_.metalnessMap,d.metalnessMapTransform)),d.roughness.value=_.roughness,_.roughnessMap&&(d.roughnessMap.value=_.roughnessMap,e(_.roughnessMap,d.roughnessMapTransform)),_.envMap&&(d.envMapIntensity.value=_.envMapIntensity)}function u(d,_,w){d.ior.value=_.ior,_.sheen>0&&(d.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),d.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(d.sheenColorMap.value=_.sheenColorMap,e(_.sheenColorMap,d.sheenColorMapTransform)),_.sheenRoughnessMap&&(d.sheenRoughnessMap.value=_.sheenRoughnessMap,e(_.sheenRoughnessMap,d.sheenRoughnessMapTransform))),_.clearcoat>0&&(d.clearcoat.value=_.clearcoat,d.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(d.clearcoatMap.value=_.clearcoatMap,e(_.clearcoatMap,d.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,e(_.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(d.clearcoatNormalMap.value=_.clearcoatNormalMap,e(_.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===Ve&&d.clearcoatNormalScale.value.negate())),_.dispersion>0&&(d.dispersion.value=_.dispersion),_.iridescence>0&&(d.iridescence.value=_.iridescence,d.iridescenceIOR.value=_.iridescenceIOR,d.iridescenceThicknessMinimum.value=_.iridescenceThicknessRange[0],d.iridescenceThicknessMaximum.value=_.iridescenceThicknessRange[1],_.iridescenceMap&&(d.iridescenceMap.value=_.iridescenceMap,e(_.iridescenceMap,d.iridescenceMapTransform)),_.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=_.iridescenceThicknessMap,e(_.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),_.transmission>0&&(d.transmission.value=_.transmission,d.transmissionSamplerMap.value=w.texture,d.transmissionSamplerSize.value.set(w.width,w.height),_.transmissionMap&&(d.transmissionMap.value=_.transmissionMap,e(_.transmissionMap,d.transmissionMapTransform)),d.thickness.value=_.thickness,_.thicknessMap&&(d.thicknessMap.value=_.thicknessMap,e(_.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=_.attenuationDistance,d.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(d.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(d.anisotropyMap.value=_.anisotropyMap,e(_.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=_.specularIntensity,d.specularColor.value.copy(_.specularColor),_.specularColorMap&&(d.specularColorMap.value=_.specularColorMap,e(_.specularColorMap,d.specularColorMapTransform)),_.specularIntensityMap&&(d.specularIntensityMap.value=_.specularIntensityMap,e(_.specularIntensityMap,d.specularIntensityMapTransform))}function g(d,_){_.matcap&&(d.matcap.value=_.matcap)}function v(d,_){let w=t.get(_).light;d.referencePosition.value.setFromMatrixPosition(w.matrixWorld),d.nearDistance.value=w.shadow.camera.near,d.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function c_(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(w,M){let y=M.program;n.uniformBlockBinding(w,y)}function c(w,M){let y=s[w.id];y===void 0&&(g(w),y=h(w),s[w.id]=y,w.addEventListener("dispose",d));let z=M.program;n.updateUBOMapping(w,z);let P=t.render.frame;r[w.id]!==P&&(p(w),r[w.id]=P)}function h(w){let M=f();w.__bindingPointIndex=M;let y=i.createBuffer(),z=w.__size,P=w.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,z,P),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,y),y}function f(){for(let w=0;w<a;w++)if(o.indexOf(w)===-1)return o.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(w){let M=s[w.id],y=w.uniforms,z=w.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let P=0,T=y.length;P<T;P++){let A=Array.isArray(y[P])?y[P]:[y[P]];for(let x=0,m=A.length;x<m;x++){let b=A[x];if(u(b,P,x,z)===!0){let D=b.__offset,S=Array.isArray(b.value)?b.value:[b.value],C=0;for(let L=0;L<S.length;L++){let U=S[L],O=v(U);typeof U=="number"||typeof U=="boolean"?(b.__data[0]=U,i.bufferSubData(i.UNIFORM_BUFFER,D+C,b.__data)):U.isMatrix3?(b.__data[0]=U.elements[0],b.__data[1]=U.elements[1],b.__data[2]=U.elements[2],b.__data[3]=0,b.__data[4]=U.elements[3],b.__data[5]=U.elements[4],b.__data[6]=U.elements[5],b.__data[7]=0,b.__data[8]=U.elements[6],b.__data[9]=U.elements[7],b.__data[10]=U.elements[8],b.__data[11]=0):(U.toArray(b.__data,C),C+=O.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,D,b.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(w,M,y,z){let P=w.value,T=M+"_"+y;if(z[T]===void 0)return typeof P=="number"||typeof P=="boolean"?z[T]=P:z[T]=P.clone(),!0;{let A=z[T];if(typeof P=="number"||typeof P=="boolean"){if(A!==P)return z[T]=P,!0}else if(A.equals(P)===!1)return A.copy(P),!0}return!1}function g(w){let M=w.uniforms,y=0,z=16;for(let T=0,A=M.length;T<A;T++){let x=Array.isArray(M[T])?M[T]:[M[T]];for(let m=0,b=x.length;m<b;m++){let D=x[m],S=Array.isArray(D.value)?D.value:[D.value];for(let C=0,L=S.length;C<L;C++){let U=S[C],O=v(U),F=y%z,$=F%O.boundary,rt=F+$;y+=$,rt!==0&&z-rt<O.storage&&(y+=z-rt),D.__data=new Float32Array(O.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=y,y+=O.storage}}}let P=y%z;return P>0&&(y+=z-P),w.__size=y,w.__cache={},this}function v(w){let M={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(M.boundary=4,M.storage=4):w.isVector2?(M.boundary=8,M.storage=8):w.isVector3||w.isColor?(M.boundary=16,M.storage=12):w.isVector4?(M.boundary=16,M.storage=16):w.isMatrix3?(M.boundary=48,M.storage=48):w.isMatrix4?(M.boundary=64,M.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),M}function d(w){let M=w.target;M.removeEventListener("dispose",d);let y=o.indexOf(M.__bindingPointIndex);o.splice(y,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function _(){for(let w in s)i.deleteBuffer(s[w]);o=[],s={},r={}}return{bind:l,update:c,dispose:_}}var ho=class{constructor(t={}){let{canvas:e=dd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:p=!1}=t;this.isWebGLRenderer=!0;let u;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=n.getContextAttributes().alpha}else u=o;let g=new Uint32Array(4),v=new Int32Array(4),d=null,_=null,w=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Je,this.toneMapping=ci,this.toneMappingExposure=1;let y=this,z=!1,P=0,T=0,A=null,x=-1,m=null,b=new ve,D=new ve,S=null,C=new Ht(0),L=0,U=e.width,O=e.height,F=1,$=null,rt=null,ht=new ve(0,0,U,O),St=new ve(0,0,U,O),vt=!1,H=new sr,nt=!1,ot=!1,j=new ce,at=new ce,Rt=new B,_t=new ve,bt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},K=!1;function xt(){return A===null?F:1}let N=n;function Mt(R,q){return e.getContext(R,q)}try{let R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",ut,!1),e.addEventListener("webglcontextrestored",Tt,!1),e.addEventListener("webglcontextcreationerror",At,!1),N===null){let q="webgl2";if(N=Mt(q,R),N===null)throw Mt(q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let lt,ft,yt,Ut,mt,I,E,X,ct,dt,Q,Ct,k,W,st,J,pt,Pt,Ft,wt,Kt,Wt,ie,V;function It(){lt=new w0(N),lt.init(),Wt=new i_(N,lt),ft=new v0(N,lt,t,Wt),yt=new t_(N,lt),ft.reverseDepthBuffer&&p&&yt.buffers.depth.setReversed(!0),Ut=new R0(N),mt=new Hg,I=new n_(N,lt,yt,mt,ft,Wt,Ut),E=new M0(y),X=new E0(y),ct=new Nd(N),ie=new _0(N,ct),dt=new T0(N,ct,Ut,ie),Q=new P0(N,dt,ct,Ut),Ft=new C0(N,ft,I),J=new y0(mt),Ct=new kg(y,E,X,lt,ft,ie,J),k=new l_(y,mt),W=new Gg,st=new $g(lt),Pt=new g0(y,E,X,yt,Q,u,l),pt=new jg(y,Q,ft),V=new c_(N,Ut,ft,yt),wt=new x0(N,lt,Ut),Kt=new A0(N,lt,Ut),Ut.programs=Ct.programs,y.capabilities=ft,y.extensions=lt,y.properties=mt,y.renderLists=W,y.shadowMap=pt,y.state=yt,y.info=Ut}It();let it=new Il(y,N);this.xr=it,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let R=lt.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=lt.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return F},this.setPixelRatio=function(R){R!==void 0&&(F=R,this.setSize(U,O,!1))},this.getSize=function(R){return R.set(U,O)},this.setSize=function(R,q,tt=!0){if(it.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}U=R,O=q,e.width=Math.floor(R*F),e.height=Math.floor(q*F),tt===!0&&(e.style.width=R+"px",e.style.height=q+"px"),this.setViewport(0,0,R,q)},this.getDrawingBufferSize=function(R){return R.set(U*F,O*F).floor()},this.setDrawingBufferSize=function(R,q,tt){U=R,O=q,F=tt,e.width=Math.floor(R*tt),e.height=Math.floor(q*tt),this.setViewport(0,0,R,q)},this.getCurrentViewport=function(R){return R.copy(b)},this.getViewport=function(R){return R.copy(ht)},this.setViewport=function(R,q,tt,et){R.isVector4?ht.set(R.x,R.y,R.z,R.w):ht.set(R,q,tt,et),yt.viewport(b.copy(ht).multiplyScalar(F).round())},this.getScissor=function(R){return R.copy(St)},this.setScissor=function(R,q,tt,et){R.isVector4?St.set(R.x,R.y,R.z,R.w):St.set(R,q,tt,et),yt.scissor(D.copy(St).multiplyScalar(F).round())},this.getScissorTest=function(){return vt},this.setScissorTest=function(R){yt.setScissorTest(vt=R)},this.setOpaqueSort=function(R){$=R},this.setTransparentSort=function(R){rt=R},this.getClearColor=function(R){return R.copy(Pt.getClearColor())},this.setClearColor=function(){Pt.setClearColor.apply(Pt,arguments)},this.getClearAlpha=function(){return Pt.getClearAlpha()},this.setClearAlpha=function(){Pt.setClearAlpha.apply(Pt,arguments)},this.clear=function(R=!0,q=!0,tt=!0){let et=0;if(R){let Y=!1;if(A!==null){let Et=A.texture.format;Y=Et===lc||Et===ac||Et===oc}if(Y){let Et=A.texture.type,Dt=Et===Zn||Et===Pi||Et===tr||Et===xs||Et===ic||Et===sc,Ot=Pt.getClearColor(),Bt=Pt.getClearAlpha(),Xt=Ot.r,Zt=Ot.g,zt=Ot.b;Dt?(g[0]=Xt,g[1]=Zt,g[2]=zt,g[3]=Bt,N.clearBufferuiv(N.COLOR,0,g)):(v[0]=Xt,v[1]=Zt,v[2]=zt,v[3]=Bt,N.clearBufferiv(N.COLOR,0,v))}else et|=N.COLOR_BUFFER_BIT}q&&(et|=N.DEPTH_BUFFER_BIT),tt&&(et|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(et)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ut,!1),e.removeEventListener("webglcontextrestored",Tt,!1),e.removeEventListener("webglcontextcreationerror",At,!1),W.dispose(),st.dispose(),mt.dispose(),E.dispose(),X.dispose(),Q.dispose(),ie.dispose(),V.dispose(),Ct.dispose(),it.dispose(),it.removeEventListener("sessionstart",Pc),it.removeEventListener("sessionend",Ic),xi.stop()};function ut(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),z=!0}function Tt(){console.log("THREE.WebGLRenderer: Context Restored."),z=!1;let R=Ut.autoReset,q=pt.enabled,tt=pt.autoUpdate,et=pt.needsUpdate,Y=pt.type;It(),Ut.autoReset=R,pt.enabled=q,pt.autoUpdate=tt,pt.needsUpdate=et,pt.type=Y}function At(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function Vt(R){let q=R.target;q.removeEventListener("dispose",Vt),jt(q)}function jt(R){xe(R),mt.remove(R)}function xe(R){let q=mt.get(R).programs;q!==void 0&&(q.forEach(function(tt){Ct.releaseProgram(tt)}),R.isShaderMaterial&&Ct.releaseShaderCache(R))}this.renderBufferDirect=function(R,q,tt,et,Y,Et){q===null&&(q=bt);let Dt=Y.isMesh&&Y.matrixWorld.determinant()<0,Ot=hf(R,q,tt,et,Y);yt.setMaterial(et,Dt);let Bt=tt.index,Xt=1;if(et.wireframe===!0){if(Bt=dt.getWireframeAttribute(tt),Bt===void 0)return;Xt=2}let Zt=tt.drawRange,zt=tt.attributes.position,se=Zt.start*Xt,ue=(Zt.start+Zt.count)*Xt;Et!==null&&(se=Math.max(se,Et.start*Xt),ue=Math.min(ue,(Et.start+Et.count)*Xt)),Bt!==null?(se=Math.max(se,0),ue=Math.min(ue,Bt.count)):zt!=null&&(se=Math.max(se,0),ue=Math.min(ue,zt.count));let fe=ue-se;if(fe<0||fe===1/0)return;ie.setup(Y,et,Ot,tt,Bt);let $e,oe=wt;if(Bt!==null&&($e=ct.get(Bt),oe=Kt,oe.setIndex($e)),Y.isMesh)et.wireframe===!0?(yt.setLineWidth(et.wireframeLinewidth*xt()),oe.setMode(N.LINES)):oe.setMode(N.TRIANGLES);else if(Y.isLine){let kt=et.linewidth;kt===void 0&&(kt=1),yt.setLineWidth(kt*xt()),Y.isLineSegments?oe.setMode(N.LINES):Y.isLineLoop?oe.setMode(N.LINE_LOOP):oe.setMode(N.LINE_STRIP)}else Y.isPoints?oe.setMode(N.POINTS):Y.isSprite&&oe.setMode(N.TRIANGLES);if(Y.isBatchedMesh)if(Y._multiDrawInstances!==null)oe.renderMultiDrawInstances(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount,Y._multiDrawInstances);else if(lt.get("WEBGL_multi_draw"))oe.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let kt=Y._multiDrawStarts,On=Y._multiDrawCounts,ae=Y._multiDrawCount,yn=Bt?ct.get(Bt).bytesPerElement:1,Xi=mt.get(et).currentProgram.getUniforms();for(let en=0;en<ae;en++)Xi.setValue(N,"_gl_DrawID",en),oe.render(kt[en]/yn,On[en])}else if(Y.isInstancedMesh)oe.renderInstances(se,fe,Y.count);else if(tt.isInstancedBufferGeometry){let kt=tt._maxInstanceCount!==void 0?tt._maxInstanceCount:1/0,On=Math.min(tt.instanceCount,kt);oe.renderInstances(se,fe,On)}else oe.render(se,fe)};function Qt(R,q,tt){R.transparent===!0&&R.side===Wn&&R.forceSinglePass===!1?(R.side=Ve,R.needsUpdate=!0,Mr(R,q,tt),R.side=ui,R.needsUpdate=!0,Mr(R,q,tt),R.side=Wn):Mr(R,q,tt)}this.compile=function(R,q,tt=null){tt===null&&(tt=R),_=st.get(tt),_.init(q),M.push(_),tt.traverseVisible(function(Y){Y.isLight&&Y.layers.test(q.layers)&&(_.pushLight(Y),Y.castShadow&&_.pushShadow(Y))}),R!==tt&&R.traverseVisible(function(Y){Y.isLight&&Y.layers.test(q.layers)&&(_.pushLight(Y),Y.castShadow&&_.pushShadow(Y))}),_.setupLights();let et=new Set;return R.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let Et=Y.material;if(Et)if(Array.isArray(Et))for(let Dt=0;Dt<Et.length;Dt++){let Ot=Et[Dt];Qt(Ot,tt,Y),et.add(Ot)}else Qt(Et,tt,Y),et.add(Et)}),M.pop(),_=null,et},this.compileAsync=function(R,q,tt=null){let et=this.compile(R,q,tt);return new Promise(Y=>{function Et(){if(et.forEach(function(Dt){mt.get(Dt).currentProgram.isReady()&&et.delete(Dt)}),et.size===0){Y(R);return}setTimeout(Et,10)}lt.get("KHR_parallel_shader_compile")!==null?Et():setTimeout(Et,10)})};let Ge=null;function tn(R){Ge&&Ge(R)}function Pc(){xi.stop()}function Ic(){xi.start()}let xi=new du;xi.setAnimationLoop(tn),typeof self<"u"&&xi.setContext(self),this.setAnimationLoop=function(R){Ge=R,it.setAnimationLoop(R),R===null?xi.stop():xi.start()},it.addEventListener("sessionstart",Pc),it.addEventListener("sessionend",Ic),this.render=function(R,q){if(q!==void 0&&q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(z===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),it.enabled===!0&&it.isPresenting===!0&&(it.cameraAutoUpdate===!0&&it.updateCamera(q),q=it.getCamera()),R.isScene===!0&&R.onBeforeRender(y,R,q,A),_=st.get(R,M.length),_.init(q),M.push(_),at.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),H.setFromProjectionMatrix(at),ot=this.localClippingEnabled,nt=J.init(this.clippingPlanes,ot),d=W.get(R,w.length),d.init(),w.push(d),it.enabled===!0&&it.isPresenting===!0){let Et=y.xr.getDepthSensingMesh();Et!==null&&ta(Et,q,-1/0,y.sortObjects)}ta(R,q,0,y.sortObjects),d.finish(),y.sortObjects===!0&&d.sort($,rt),K=it.enabled===!1||it.isPresenting===!1||it.hasDepthSensing()===!1,K&&Pt.addToRenderList(d,R),this.info.render.frame++,nt===!0&&J.beginShadows();let tt=_.state.shadowsArray;pt.render(tt,R,q),nt===!0&&J.endShadows(),this.info.autoReset===!0&&this.info.reset();let et=d.opaque,Y=d.transmissive;if(_.setupLights(),q.isArrayCamera){let Et=q.cameras;if(Y.length>0)for(let Dt=0,Ot=Et.length;Dt<Ot;Dt++){let Bt=Et[Dt];Dc(et,Y,R,Bt)}K&&Pt.render(R);for(let Dt=0,Ot=Et.length;Dt<Ot;Dt++){let Bt=Et[Dt];Lc(d,R,Bt,Bt.viewport)}}else Y.length>0&&Dc(et,Y,R,q),K&&Pt.render(R),Lc(d,R,q);A!==null&&(I.updateMultisampleRenderTarget(A),I.updateRenderTargetMipmap(A)),R.isScene===!0&&R.onAfterRender(y,R,q),ie.resetDefaultState(),x=-1,m=null,M.pop(),M.length>0?(_=M[M.length-1],nt===!0&&J.setGlobalState(y.clippingPlanes,_.state.camera)):_=null,w.pop(),w.length>0?d=w[w.length-1]:d=null};function ta(R,q,tt,et){if(R.visible===!1)return;if(R.layers.test(q.layers)){if(R.isGroup)tt=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(q);else if(R.isLight)_.pushLight(R),R.castShadow&&_.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||H.intersectsSprite(R)){et&&_t.setFromMatrixPosition(R.matrixWorld).applyMatrix4(at);let Dt=Q.update(R),Ot=R.material;Ot.visible&&d.push(R,Dt,Ot,tt,_t.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||H.intersectsObject(R))){let Dt=Q.update(R),Ot=R.material;if(et&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),_t.copy(R.boundingSphere.center)):(Dt.boundingSphere===null&&Dt.computeBoundingSphere(),_t.copy(Dt.boundingSphere.center)),_t.applyMatrix4(R.matrixWorld).applyMatrix4(at)),Array.isArray(Ot)){let Bt=Dt.groups;for(let Xt=0,Zt=Bt.length;Xt<Zt;Xt++){let zt=Bt[Xt],se=Ot[zt.materialIndex];se&&se.visible&&d.push(R,Dt,se,tt,_t.z,zt)}}else Ot.visible&&d.push(R,Dt,Ot,tt,_t.z,null)}}let Et=R.children;for(let Dt=0,Ot=Et.length;Dt<Ot;Dt++)ta(Et[Dt],q,tt,et)}function Lc(R,q,tt,et){let Y=R.opaque,Et=R.transmissive,Dt=R.transparent;_.setupLightsView(tt),nt===!0&&J.setGlobalState(y.clippingPlanes,tt),et&&yt.viewport(b.copy(et)),Y.length>0&&yr(Y,q,tt),Et.length>0&&yr(Et,q,tt),Dt.length>0&&yr(Dt,q,tt),yt.buffers.depth.setTest(!0),yt.buffers.depth.setMask(!0),yt.buffers.color.setMask(!0),yt.setPolygonOffset(!1)}function Dc(R,q,tt,et){if((tt.isScene===!0?tt.overrideMaterial:null)!==null)return;_.state.transmissionRenderTarget[et.id]===void 0&&(_.state.transmissionRenderTarget[et.id]=new Jn(1,1,{generateMipmaps:!0,type:lt.has("EXT_color_buffer_half_float")||lt.has("EXT_color_buffer_float")?Un:Zn,minFilter:Xn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ee.workingColorSpace}));let Et=_.state.transmissionRenderTarget[et.id],Dt=et.viewport||b;Et.setSize(Dt.z,Dt.w);let Ot=y.getRenderTarget();y.setRenderTarget(Et),y.getClearColor(C),L=y.getClearAlpha(),L<1&&y.setClearColor(16777215,.5),y.clear(),K&&Pt.render(tt);let Bt=y.toneMapping;y.toneMapping=ci;let Xt=et.viewport;if(et.viewport!==void 0&&(et.viewport=void 0),_.setupLightsView(et),nt===!0&&J.setGlobalState(y.clippingPlanes,et),yr(R,tt,et),I.updateMultisampleRenderTarget(Et),I.updateRenderTargetMipmap(Et),lt.has("WEBGL_multisampled_render_to_texture")===!1){let Zt=!1;for(let zt=0,se=q.length;zt<se;zt++){let ue=q[zt],fe=ue.object,$e=ue.geometry,oe=ue.material,kt=ue.group;if(oe.side===Wn&&fe.layers.test(et.layers)){let On=oe.side;oe.side=Ve,oe.needsUpdate=!0,Uc(fe,tt,et,$e,oe,kt),oe.side=On,oe.needsUpdate=!0,Zt=!0}}Zt===!0&&(I.updateMultisampleRenderTarget(Et),I.updateRenderTargetMipmap(Et))}y.setRenderTarget(Ot),y.setClearColor(C,L),Xt!==void 0&&(et.viewport=Xt),y.toneMapping=Bt}function yr(R,q,tt){let et=q.isScene===!0?q.overrideMaterial:null;for(let Y=0,Et=R.length;Y<Et;Y++){let Dt=R[Y],Ot=Dt.object,Bt=Dt.geometry,Xt=et===null?Dt.material:et,Zt=Dt.group;Ot.layers.test(tt.layers)&&Uc(Ot,q,tt,Bt,Xt,Zt)}}function Uc(R,q,tt,et,Y,Et){R.onBeforeRender(y,q,tt,et,Y,Et),R.modelViewMatrix.multiplyMatrices(tt.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),Y.onBeforeRender(y,q,tt,et,R,Et),Y.transparent===!0&&Y.side===Wn&&Y.forceSinglePass===!1?(Y.side=Ve,Y.needsUpdate=!0,y.renderBufferDirect(tt,q,et,Y,R,Et),Y.side=ui,Y.needsUpdate=!0,y.renderBufferDirect(tt,q,et,Y,R,Et),Y.side=Wn):y.renderBufferDirect(tt,q,et,Y,R,Et),R.onAfterRender(y,q,tt,et,Y,Et)}function Mr(R,q,tt){q.isScene!==!0&&(q=bt);let et=mt.get(R),Y=_.state.lights,Et=_.state.shadowsArray,Dt=Y.state.version,Ot=Ct.getParameters(R,Y.state,Et,q,tt),Bt=Ct.getProgramCacheKey(Ot),Xt=et.programs;et.environment=R.isMeshStandardMaterial?q.environment:null,et.fog=q.fog,et.envMap=(R.isMeshStandardMaterial?X:E).get(R.envMap||et.environment),et.envMapRotation=et.environment!==null&&R.envMap===null?q.environmentRotation:R.envMapRotation,Xt===void 0&&(R.addEventListener("dispose",Vt),Xt=new Map,et.programs=Xt);let Zt=Xt.get(Bt);if(Zt!==void 0){if(et.currentProgram===Zt&&et.lightsStateVersion===Dt)return Fc(R,Ot),Zt}else Ot.uniforms=Ct.getUniforms(R),R.onBeforeCompile(Ot,y),Zt=Ct.acquireProgram(Ot,Bt),Xt.set(Bt,Zt),et.uniforms=Ot.uniforms;let zt=et.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(zt.clippingPlanes=J.uniform),Fc(R,Ot),et.needsLights=ff(R),et.lightsStateVersion=Dt,et.needsLights&&(zt.ambientLightColor.value=Y.state.ambient,zt.lightProbe.value=Y.state.probe,zt.directionalLights.value=Y.state.directional,zt.directionalLightShadows.value=Y.state.directionalShadow,zt.spotLights.value=Y.state.spot,zt.spotLightShadows.value=Y.state.spotShadow,zt.rectAreaLights.value=Y.state.rectArea,zt.ltc_1.value=Y.state.rectAreaLTC1,zt.ltc_2.value=Y.state.rectAreaLTC2,zt.pointLights.value=Y.state.point,zt.pointLightShadows.value=Y.state.pointShadow,zt.hemisphereLights.value=Y.state.hemi,zt.directionalShadowMap.value=Y.state.directionalShadowMap,zt.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,zt.spotShadowMap.value=Y.state.spotShadowMap,zt.spotLightMatrix.value=Y.state.spotLightMatrix,zt.spotLightMap.value=Y.state.spotLightMap,zt.pointShadowMap.value=Y.state.pointShadowMap,zt.pointShadowMatrix.value=Y.state.pointShadowMatrix),et.currentProgram=Zt,et.uniformsList=null,Zt}function Nc(R){if(R.uniformsList===null){let q=R.currentProgram.getUniforms();R.uniformsList=ds.seqWithValue(q.seq,R.uniforms)}return R.uniformsList}function Fc(R,q){let tt=mt.get(R);tt.outputColorSpace=q.outputColorSpace,tt.batching=q.batching,tt.batchingColor=q.batchingColor,tt.instancing=q.instancing,tt.instancingColor=q.instancingColor,tt.instancingMorph=q.instancingMorph,tt.skinning=q.skinning,tt.morphTargets=q.morphTargets,tt.morphNormals=q.morphNormals,tt.morphColors=q.morphColors,tt.morphTargetsCount=q.morphTargetsCount,tt.numClippingPlanes=q.numClippingPlanes,tt.numIntersection=q.numClipIntersection,tt.vertexAlphas=q.vertexAlphas,tt.vertexTangents=q.vertexTangents,tt.toneMapping=q.toneMapping}function hf(R,q,tt,et,Y){q.isScene!==!0&&(q=bt),I.resetTextureUnits();let Et=q.fog,Dt=et.isMeshStandardMaterial?q.environment:null,Ot=A===null?y.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:As,Bt=(et.isMeshStandardMaterial?X:E).get(et.envMap||Dt),Xt=et.vertexColors===!0&&!!tt.attributes.color&&tt.attributes.color.itemSize===4,Zt=!!tt.attributes.tangent&&(!!et.normalMap||et.anisotropy>0),zt=!!tt.morphAttributes.position,se=!!tt.morphAttributes.normal,ue=!!tt.morphAttributes.color,fe=ci;et.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(fe=y.toneMapping);let $e=tt.morphAttributes.position||tt.morphAttributes.normal||tt.morphAttributes.color,oe=$e!==void 0?$e.length:0,kt=mt.get(et),On=_.state.lights;if(nt===!0&&(ot===!0||R!==m)){let un=R===m&&et.id===x;J.setState(et,R,un)}let ae=!1;et.version===kt.__version?(kt.needsLights&&kt.lightsStateVersion!==On.state.version||kt.outputColorSpace!==Ot||Y.isBatchedMesh&&kt.batching===!1||!Y.isBatchedMesh&&kt.batching===!0||Y.isBatchedMesh&&kt.batchingColor===!0&&Y.colorTexture===null||Y.isBatchedMesh&&kt.batchingColor===!1&&Y.colorTexture!==null||Y.isInstancedMesh&&kt.instancing===!1||!Y.isInstancedMesh&&kt.instancing===!0||Y.isSkinnedMesh&&kt.skinning===!1||!Y.isSkinnedMesh&&kt.skinning===!0||Y.isInstancedMesh&&kt.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&kt.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&kt.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&kt.instancingMorph===!1&&Y.morphTexture!==null||kt.envMap!==Bt||et.fog===!0&&kt.fog!==Et||kt.numClippingPlanes!==void 0&&(kt.numClippingPlanes!==J.numPlanes||kt.numIntersection!==J.numIntersection)||kt.vertexAlphas!==Xt||kt.vertexTangents!==Zt||kt.morphTargets!==zt||kt.morphNormals!==se||kt.morphColors!==ue||kt.toneMapping!==fe||kt.morphTargetsCount!==oe)&&(ae=!0):(ae=!0,kt.__version=et.version);let yn=kt.currentProgram;ae===!0&&(yn=Mr(et,q,Y));let Xi=!1,en=!1,zs=!1,de=yn.getUniforms(),Cn=kt.uniforms;if(yt.useProgram(yn.program)&&(Xi=!0,en=!0,zs=!0),et.id!==x&&(x=et.id,en=!0),Xi||m!==R){yt.buffers.depth.getReversed()?(j.copy(R.projectionMatrix),md(j),gd(j),de.setValue(N,"projectionMatrix",j)):de.setValue(N,"projectionMatrix",R.projectionMatrix),de.setValue(N,"viewMatrix",R.matrixWorldInverse);let ti=de.map.cameraPosition;ti!==void 0&&ti.setValue(N,Rt.setFromMatrixPosition(R.matrixWorld)),ft.logarithmicDepthBuffer&&de.setValue(N,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(et.isMeshPhongMaterial||et.isMeshToonMaterial||et.isMeshLambertMaterial||et.isMeshBasicMaterial||et.isMeshStandardMaterial||et.isShaderMaterial)&&de.setValue(N,"isOrthographic",R.isOrthographicCamera===!0),m!==R&&(m=R,en=!0,zs=!0)}if(Y.isSkinnedMesh){de.setOptional(N,Y,"bindMatrix"),de.setOptional(N,Y,"bindMatrixInverse");let un=Y.skeleton;un&&(un.boneTexture===null&&un.computeBoneTexture(),de.setValue(N,"boneTexture",un.boneTexture,I))}Y.isBatchedMesh&&(de.setOptional(N,Y,"batchingTexture"),de.setValue(N,"batchingTexture",Y._matricesTexture,I),de.setOptional(N,Y,"batchingIdTexture"),de.setValue(N,"batchingIdTexture",Y._indirectTexture,I),de.setOptional(N,Y,"batchingColorTexture"),Y._colorsTexture!==null&&de.setValue(N,"batchingColorTexture",Y._colorsTexture,I));let ks=tt.morphAttributes;if((ks.position!==void 0||ks.normal!==void 0||ks.color!==void 0)&&Ft.update(Y,tt,yn),(en||kt.receiveShadow!==Y.receiveShadow)&&(kt.receiveShadow=Y.receiveShadow,de.setValue(N,"receiveShadow",Y.receiveShadow)),et.isMeshGouraudMaterial&&et.envMap!==null&&(Cn.envMap.value=Bt,Cn.flipEnvMap.value=Bt.isCubeTexture&&Bt.isRenderTargetTexture===!1?-1:1),et.isMeshStandardMaterial&&et.envMap===null&&q.environment!==null&&(Cn.envMapIntensity.value=q.environmentIntensity),en&&(de.setValue(N,"toneMappingExposure",y.toneMappingExposure),kt.needsLights&&uf(Cn,zs),Et&&et.fog===!0&&k.refreshFogUniforms(Cn,Et),k.refreshMaterialUniforms(Cn,et,F,O,_.state.transmissionRenderTarget[R.id]),ds.upload(N,Nc(kt),Cn,I)),et.isShaderMaterial&&et.uniformsNeedUpdate===!0&&(ds.upload(N,Nc(kt),Cn,I),et.uniformsNeedUpdate=!1),et.isSpriteMaterial&&de.setValue(N,"center",Y.center),de.setValue(N,"modelViewMatrix",Y.modelViewMatrix),de.setValue(N,"normalMatrix",Y.normalMatrix),de.setValue(N,"modelMatrix",Y.matrixWorld),et.isShaderMaterial||et.isRawShaderMaterial){let un=et.uniformsGroups;for(let ti=0,ei=un.length;ti<ei;ti++){let Oc=un[ti];V.update(Oc,yn),V.bind(Oc,yn)}}return yn}function uf(R,q){R.ambientLightColor.needsUpdate=q,R.lightProbe.needsUpdate=q,R.directionalLights.needsUpdate=q,R.directionalLightShadows.needsUpdate=q,R.pointLights.needsUpdate=q,R.pointLightShadows.needsUpdate=q,R.spotLights.needsUpdate=q,R.spotLightShadows.needsUpdate=q,R.rectAreaLights.needsUpdate=q,R.hemisphereLights.needsUpdate=q}function ff(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(R,q,tt){mt.get(R.texture).__webglTexture=q,mt.get(R.depthTexture).__webglTexture=tt;let et=mt.get(R);et.__hasExternalTextures=!0,et.__autoAllocateDepthBuffer=tt===void 0,et.__autoAllocateDepthBuffer||lt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),et.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(R,q){let tt=mt.get(R);tt.__webglFramebuffer=q,tt.__useDefaultFramebuffer=q===void 0},this.setRenderTarget=function(R,q=0,tt=0){A=R,P=q,T=tt;let et=!0,Y=null,Et=!1,Dt=!1;if(R){let Bt=mt.get(R);if(Bt.__useDefaultFramebuffer!==void 0)yt.bindFramebuffer(N.FRAMEBUFFER,null),et=!1;else if(Bt.__webglFramebuffer===void 0)I.setupRenderTarget(R);else if(Bt.__hasExternalTextures)I.rebindTextures(R,mt.get(R.texture).__webglTexture,mt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let zt=R.depthTexture;if(Bt.__boundDepthTexture!==zt){if(zt!==null&&mt.has(zt)&&(R.width!==zt.image.width||R.height!==zt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(R)}}let Xt=R.texture;(Xt.isData3DTexture||Xt.isDataArrayTexture||Xt.isCompressedArrayTexture)&&(Dt=!0);let Zt=mt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Zt[q])?Y=Zt[q][tt]:Y=Zt[q],Et=!0):R.samples>0&&I.useMultisampledRTT(R)===!1?Y=mt.get(R).__webglMultisampledFramebuffer:Array.isArray(Zt)?Y=Zt[tt]:Y=Zt,b.copy(R.viewport),D.copy(R.scissor),S=R.scissorTest}else b.copy(ht).multiplyScalar(F).floor(),D.copy(St).multiplyScalar(F).floor(),S=vt;if(yt.bindFramebuffer(N.FRAMEBUFFER,Y)&&et&&yt.drawBuffers(R,Y),yt.viewport(b),yt.scissor(D),yt.setScissorTest(S),Et){let Bt=mt.get(R.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+q,Bt.__webglTexture,tt)}else if(Dt){let Bt=mt.get(R.texture),Xt=q||0;N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,Bt.__webglTexture,tt||0,Xt)}x=-1},this.readRenderTargetPixels=function(R,q,tt,et,Y,Et,Dt){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ot=mt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Dt!==void 0&&(Ot=Ot[Dt]),Ot){yt.bindFramebuffer(N.FRAMEBUFFER,Ot);try{let Bt=R.texture,Xt=Bt.format,Zt=Bt.type;if(!ft.textureFormatReadable(Xt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ft.textureTypeReadable(Zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=R.width-et&&tt>=0&&tt<=R.height-Y&&N.readPixels(q,tt,et,Y,Wt.convert(Xt),Wt.convert(Zt),Et)}finally{let Bt=A!==null?mt.get(A).__webglFramebuffer:null;yt.bindFramebuffer(N.FRAMEBUFFER,Bt)}}},this.readRenderTargetPixelsAsync=async function(R,q,tt,et,Y,Et,Dt){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ot=mt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Dt!==void 0&&(Ot=Ot[Dt]),Ot){let Bt=R.texture,Xt=Bt.format,Zt=Bt.type;if(!ft.textureFormatReadable(Xt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ft.textureTypeReadable(Zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(q>=0&&q<=R.width-et&&tt>=0&&tt<=R.height-Y){yt.bindFramebuffer(N.FRAMEBUFFER,Ot);let zt=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,zt),N.bufferData(N.PIXEL_PACK_BUFFER,Et.byteLength,N.STREAM_READ),N.readPixels(q,tt,et,Y,Wt.convert(Xt),Wt.convert(Zt),0);let se=A!==null?mt.get(A).__webglFramebuffer:null;yt.bindFramebuffer(N.FRAMEBUFFER,se);let ue=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await pd(N,ue,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,zt),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,Et),N.deleteBuffer(zt),N.deleteSync(ue),Et}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(R,q=null,tt=0){R.isTexture!==!0&&(Ys("WebGLRenderer: copyFramebufferToTexture function signature has changed."),q=arguments[0]||null,R=arguments[1]);let et=Math.pow(2,-tt),Y=Math.floor(R.image.width*et),Et=Math.floor(R.image.height*et),Dt=q!==null?q.x:0,Ot=q!==null?q.y:0;I.setTexture2D(R,0),N.copyTexSubImage2D(N.TEXTURE_2D,tt,0,0,Dt,Ot,Y,Et),yt.unbindTexture()},this.copyTextureToTexture=function(R,q,tt=null,et=null,Y=0){R.isTexture!==!0&&(Ys("WebGLRenderer: copyTextureToTexture function signature has changed."),et=arguments[0]||null,R=arguments[1],q=arguments[2],Y=arguments[3]||0,tt=null);let Et,Dt,Ot,Bt,Xt,Zt,zt,se,ue,fe=R.isCompressedTexture?R.mipmaps[Y]:R.image;tt!==null?(Et=tt.max.x-tt.min.x,Dt=tt.max.y-tt.min.y,Ot=tt.isBox3?tt.max.z-tt.min.z:1,Bt=tt.min.x,Xt=tt.min.y,Zt=tt.isBox3?tt.min.z:0):(Et=fe.width,Dt=fe.height,Ot=fe.depth||1,Bt=0,Xt=0,Zt=0),et!==null?(zt=et.x,se=et.y,ue=et.z):(zt=0,se=0,ue=0);let $e=Wt.convert(q.format),oe=Wt.convert(q.type),kt;q.isData3DTexture?(I.setTexture3D(q,0),kt=N.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(I.setTexture2DArray(q,0),kt=N.TEXTURE_2D_ARRAY):(I.setTexture2D(q,0),kt=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,q.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,q.unpackAlignment);let On=N.getParameter(N.UNPACK_ROW_LENGTH),ae=N.getParameter(N.UNPACK_IMAGE_HEIGHT),yn=N.getParameter(N.UNPACK_SKIP_PIXELS),Xi=N.getParameter(N.UNPACK_SKIP_ROWS),en=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,fe.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,fe.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Bt),N.pixelStorei(N.UNPACK_SKIP_ROWS,Xt),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Zt);let zs=R.isDataArrayTexture||R.isData3DTexture,de=q.isDataArrayTexture||q.isData3DTexture;if(R.isRenderTargetTexture||R.isDepthTexture){let Cn=mt.get(R),ks=mt.get(q),un=mt.get(Cn.__renderTarget),ti=mt.get(ks.__renderTarget);yt.bindFramebuffer(N.READ_FRAMEBUFFER,un.__webglFramebuffer),yt.bindFramebuffer(N.DRAW_FRAMEBUFFER,ti.__webglFramebuffer);for(let ei=0;ei<Ot;ei++)zs&&N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,mt.get(R).__webglTexture,Y,Zt+ei),R.isDepthTexture?(de&&N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,mt.get(q).__webglTexture,Y,ue+ei),N.blitFramebuffer(Bt,Xt,Et,Dt,zt,se,Et,Dt,N.DEPTH_BUFFER_BIT,N.NEAREST)):de?N.copyTexSubImage3D(kt,Y,zt,se,ue+ei,Bt,Xt,Et,Dt):N.copyTexSubImage2D(kt,Y,zt,se,ue+ei,Bt,Xt,Et,Dt);yt.bindFramebuffer(N.READ_FRAMEBUFFER,null),yt.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else de?R.isDataTexture||R.isData3DTexture?N.texSubImage3D(kt,Y,zt,se,ue,Et,Dt,Ot,$e,oe,fe.data):q.isCompressedArrayTexture?N.compressedTexSubImage3D(kt,Y,zt,se,ue,Et,Dt,Ot,$e,fe.data):N.texSubImage3D(kt,Y,zt,se,ue,Et,Dt,Ot,$e,oe,fe):R.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,Y,zt,se,Et,Dt,$e,oe,fe.data):R.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,Y,zt,se,fe.width,fe.height,$e,fe.data):N.texSubImage2D(N.TEXTURE_2D,Y,zt,se,Et,Dt,$e,oe,fe);N.pixelStorei(N.UNPACK_ROW_LENGTH,On),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,ae),N.pixelStorei(N.UNPACK_SKIP_PIXELS,yn),N.pixelStorei(N.UNPACK_SKIP_ROWS,Xi),N.pixelStorei(N.UNPACK_SKIP_IMAGES,en),Y===0&&q.generateMipmaps&&N.generateMipmap(kt),yt.unbindTexture()},this.copyTextureToTexture3D=function(R,q,tt=null,et=null,Y=0){return R.isTexture!==!0&&(Ys("WebGLRenderer: copyTextureToTexture3D function signature has changed."),tt=arguments[0]||null,et=arguments[1]||null,R=arguments[2],q=arguments[3],Y=arguments[4]||0),Ys('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(R,q,tt,et,Y)},this.initRenderTarget=function(R){mt.get(R).__webglFramebuffer===void 0&&I.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?I.setTextureCube(R,0):R.isData3DTexture?I.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?I.setTexture2DArray(R,0):I.setTexture2D(R,0),yt.unbindTexture()},this.resetState=function(){P=0,T=0,A=null,yt.reset(),ie.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return qn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=ee._getDrawingBufferColorSpace(t),e.unpackColorSpace=ee._getUnpackColorSpace()}};var uo=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ht(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Tn=class extends De{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ln,this.environmentIntensity=1,this.environmentRotation=new Ln,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var rr=class extends ze{constructor(t=null,e=1,n=1,s,r,o,a,l,c=rn,h=rn,f,p){super(null,o,a,l,c,h,s,r,f,p),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var pi=class extends Me{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},os=new ce,Bh=new ce,Gr=[],zh=new Kn,h_=new ce,Xs=new te,qs=new Ii,mi=class extends te{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new pi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,h_)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Kn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,os),zh.copy(t.boundingBox).applyMatrix4(os),this.boundingBox.union(zh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ii),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,os),qs.copy(t.boundingSphere).applyMatrix4(os),this.boundingSphere.union(qs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Xs.geometry=this.geometry,Xs.material=this.material,Xs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),qs.copy(this.boundingSphere),qs.applyMatrix4(n),t.ray.intersectsSphere(qs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,os),Bh.multiplyMatrices(n,os),Xs.matrixWorld=Bh,Xs.raycast(t,Gr);for(let o=0,a=Gr.length;o<a;o++){let l=Gr[o];l.instanceId=r,l.object=this,e.push(l)}Gr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new pi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new rr(new Float32Array(s*this.count),s,this.count,rc,In));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var fo=class extends ze{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},pn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],p=n[s+1]-h,u=(o-h)/p;return(s+u)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new gt:new B);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new B,s=[],r=[],o=[],a=new B,l=new ce;for(let u=0;u<=t;u++){let g=u/t;s[u]=this.getTangentAt(g,new B)}r[0]=new B,o[0]=new B;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),p=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),p<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),o[u]=o[u-1].clone(),a.crossVectors(s[u-1],s[u]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Ie(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(l.makeRotationAxis(a,g))}o[u].crossVectors(s[u],r[u])}if(e===!0){let u=Math.acos(Ie(r[0].dot(r[t]),-1,1));u/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(u=-u);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],u*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},or=class extends pn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new gt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),p=l-this.aX,u=c-this.aY;l=p*h-u*f+this.aX,c=p*f+u*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Ll=class extends or{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function uc(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,f){let p=(o-r)/c-(a-r)/(c+h)+(a-o)/h,u=(a-o)/h-(l-o)/(h+f)+(l-a)/f;p*=h,u*=h,s(o,a,p,u)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Wr=new B,Ca=new uc,Pa=new uc,Ia=new uc,Dl=class extends pn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new B){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Wr.subVectors(s[0],s[1]).add(s[0]),c=Wr);let f=s[a%r],p=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Wr.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Wr),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(f),u),v=Math.pow(f.distanceToSquared(p),u),d=Math.pow(p.distanceToSquared(h),u);v<1e-4&&(v=1),g<1e-4&&(g=v),d<1e-4&&(d=v),Ca.initNonuniformCatmullRom(c.x,f.x,p.x,h.x,g,v,d),Pa.initNonuniformCatmullRom(c.y,f.y,p.y,h.y,g,v,d),Ia.initNonuniformCatmullRom(c.z,f.z,p.z,h.z,g,v,d)}else this.curveType==="catmullrom"&&(Ca.initCatmullRom(c.x,f.x,p.x,h.x,this.tension),Pa.initCatmullRom(c.y,f.y,p.y,h.y,this.tension),Ia.initCatmullRom(c.z,f.z,p.z,h.z,this.tension));return n.set(Ca.calc(l),Pa.calc(l),Ia.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new B().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function kh(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function u_(i,t){let e=1-i;return e*e*t}function f_(i,t){return 2*(1-i)*i*t}function d_(i,t){return i*i*t}function js(i,t,e,n){return u_(i,t)+f_(i,e)+d_(i,n)}function p_(i,t){let e=1-i;return e*e*e*t}function m_(i,t){let e=1-i;return 3*e*e*i*t}function g_(i,t){return 3*(1-i)*i*i*t}function __(i,t){return i*i*i*t}function Qs(i,t,e,n,s){return p_(i,t)+m_(i,e)+g_(i,n)+__(i,s)}var po=class extends pn{constructor(t=new gt,e=new gt,n=new gt,s=new gt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new gt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Qs(t,s.x,r.x,o.x,a.x),Qs(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ul=class extends pn{constructor(t=new B,e=new B,n=new B,s=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new B){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Qs(t,s.x,r.x,o.x,a.x),Qs(t,s.y,r.y,o.y,a.y),Qs(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},mo=class extends pn{constructor(t=new gt,e=new gt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new gt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new gt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Nl=class extends pn{constructor(t=new B,e=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new B){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new B){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},go=class extends pn{constructor(t=new gt,e=new gt,n=new gt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new gt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(js(t,s.x,r.x,o.x),js(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Fl=class extends pn{constructor(t=new B,e=new B,n=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new B){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(js(t,s.x,r.x,o.x),js(t,s.y,r.y,o.y),js(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},_o=class extends pn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new gt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(kh(a,l.x,c.x,h.x,f.x),kh(a,l.y,c.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new gt().fromArray(s))}return this}},Ol=Object.freeze({__proto__:null,ArcCurve:Ll,CatmullRomCurve3:Dl,CubicBezierCurve:po,CubicBezierCurve3:Ul,EllipseCurve:or,LineCurve:mo,LineCurve3:Nl,QuadraticBezierCurve:go,QuadraticBezierCurve3:Fl,SplineCurve:_o}),Bl=class extends pn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ol[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Ol[s.type]().fromJSON(s))}return this}},xo=class extends Bl{constructor(t){super(),this.type="Path",this.currentPoint=new gt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new mo(this.currentPoint.clone(),new gt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new go(this.currentPoint.clone(),new gt(t,e),new gt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new po(this.currentPoint.clone(),new gt(t,e),new gt(n,s),new gt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new _o(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new or(t,e,n,s,r,o,a,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}};var vo=class i extends ye{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new B,h=new gt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,p=3;f<=e;f++,p+=3){let u=n+f/e*s;c.x=t*Math.cos(u),c.y=t*Math.sin(u),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[p]/t+1)/2,h.y=(o[p+1]/t+1)/2,l.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new Jt(o,3)),this.setAttribute("normal",new Jt(a,3)),this.setAttribute("uv",new Jt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Ss=class i extends ye{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],p=[],u=[],g=0,v=[],d=n/2,_=0;w(),o===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new Jt(f,3)),this.setAttribute("normal",new Jt(p,3)),this.setAttribute("uv",new Jt(u,2));function w(){let y=new B,z=new B,P=0,T=(e-t)/n;for(let A=0;A<=r;A++){let x=[],m=A/r,b=m*(e-t)+t;for(let D=0;D<=s;D++){let S=D/s,C=S*l+a,L=Math.sin(C),U=Math.cos(C);z.x=b*L,z.y=-m*n+d,z.z=b*U,f.push(z.x,z.y,z.z),y.set(L,T,U).normalize(),p.push(y.x,y.y,y.z),u.push(S,1-m),x.push(g++)}v.push(x)}for(let A=0;A<s;A++)for(let x=0;x<r;x++){let m=v[x][A],b=v[x+1][A],D=v[x+1][A+1],S=v[x][A+1];(t>0||x!==0)&&(h.push(m,b,S),P+=3),(e>0||x!==r-1)&&(h.push(b,D,S),P+=3)}c.addGroup(_,P,0),_+=P}function M(y){let z=g,P=new gt,T=new B,A=0,x=y===!0?t:e,m=y===!0?1:-1;for(let D=1;D<=s;D++)f.push(0,d*m,0),p.push(0,m,0),u.push(.5,.5),g++;let b=g;for(let D=0;D<=s;D++){let C=D/s*l+a,L=Math.cos(C),U=Math.sin(C);T.x=x*U,T.y=d*m,T.z=x*L,f.push(T.x,T.y,T.z),p.push(0,m,0),P.x=L*.5+.5,P.y=U*.5*m+.5,u.push(P.x,P.y),g++}for(let D=0;D<s;D++){let S=z+D,C=b+D;y===!0?h.push(C,C+1,S):h.push(C+1,C,S),A+=3}c.addGroup(_,A,y===!0?1:2),_+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var zl=class i extends ye{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new Jt(r,3)),this.setAttribute("normal",new Jt(r.slice(),3)),this.setAttribute("uv",new Jt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(w){let M=new B,y=new B,z=new B;for(let P=0;P<e.length;P+=3)u(e[P+0],M),u(e[P+1],y),u(e[P+2],z),l(M,y,z,w)}function l(w,M,y,z){let P=z+1,T=[];for(let A=0;A<=P;A++){T[A]=[];let x=w.clone().lerp(y,A/P),m=M.clone().lerp(y,A/P),b=P-A;for(let D=0;D<=b;D++)D===0&&A===P?T[A][D]=x:T[A][D]=x.clone().lerp(m,D/b)}for(let A=0;A<P;A++)for(let x=0;x<2*(P-A)-1;x++){let m=Math.floor(x/2);x%2===0?(p(T[A][m+1]),p(T[A+1][m]),p(T[A][m])):(p(T[A][m+1]),p(T[A+1][m+1]),p(T[A+1][m]))}}function c(w){let M=new B;for(let y=0;y<r.length;y+=3)M.x=r[y+0],M.y=r[y+1],M.z=r[y+2],M.normalize().multiplyScalar(w),r[y+0]=M.x,r[y+1]=M.y,r[y+2]=M.z}function h(){let w=new B;for(let M=0;M<r.length;M+=3){w.x=r[M+0],w.y=r[M+1],w.z=r[M+2];let y=d(w)/2/Math.PI+.5,z=_(w)/Math.PI+.5;o.push(y,1-z)}g(),f()}function f(){for(let w=0;w<o.length;w+=6){let M=o[w+0],y=o[w+2],z=o[w+4],P=Math.max(M,y,z),T=Math.min(M,y,z);P>.9&&T<.1&&(M<.2&&(o[w+0]+=1),y<.2&&(o[w+2]+=1),z<.2&&(o[w+4]+=1))}}function p(w){r.push(w.x,w.y,w.z)}function u(w,M){let y=w*3;M.x=t[y+0],M.y=t[y+1],M.z=t[y+2]}function g(){let w=new B,M=new B,y=new B,z=new B,P=new gt,T=new gt,A=new gt;for(let x=0,m=0;x<r.length;x+=9,m+=6){w.set(r[x+0],r[x+1],r[x+2]),M.set(r[x+3],r[x+4],r[x+5]),y.set(r[x+6],r[x+7],r[x+8]),P.set(o[m+0],o[m+1]),T.set(o[m+2],o[m+3]),A.set(o[m+4],o[m+5]),z.copy(w).add(M).add(y).divideScalar(3);let b=d(z);v(P,m+0,w,b),v(T,m+2,M,b),v(A,m+4,y,b)}}function v(w,M,y,z){z<0&&w.x===1&&(o[M]=w.x-1),y.x===0&&y.z===0&&(o[M]=z/2/Math.PI+.5)}function d(w){return Math.atan2(w.z,-w.x)}function _(w){return Math.atan2(-w.y,Math.sqrt(w.x*w.x+w.z*w.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var mn=class extends xo{constructor(t){super(t),this.uuid=Bi(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new xo().fromJSON(s))}return this}},x_={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=xu(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c,h,f,p,u;if(n&&(r=S_(i,t,r,e)),i.length>80*e){a=c=i[0],l=h=i[1];for(let g=e;g<s;g+=e)f=i[g],p=i[g+1],f<a&&(a=f),p<l&&(l=p),f>c&&(c=f),p>h&&(h=p);u=Math.max(c-a,h-l),u=u!==0?32767/u:0}return ar(r,o,e,a,l,u,0),o}};function xu(i,t,e,n,s){let r,o;if(s===U_(i,t,e,n)>0)for(r=t;r<e;r+=n)o=Hh(r,i[r],i[r+1],o);else for(r=e-n;r>=t;r-=n)o=Hh(r,i[r],i[r+1],o);return o&&Do(o,o.next)&&(cr(o),o=o.next),o}function Di(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Do(e,e.next)||_e(e.prev,e,e.next)===0)){if(cr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function ar(i,t,e,n,s,r,o){if(!i)return;!o&&r&&R_(i,n,s,r);let a=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?y_(i,n,s,r):v_(i)){t.push(l.i/e|0),t.push(i.i/e|0),t.push(c.i/e|0),cr(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=M_(Di(i),t,e),ar(i,t,e,n,s,r,2)):o===2&&b_(i,t,e,n,s,r):ar(Di(i),t,e,n,s,r,1);break}}}function v_(i){let t=i.prev,e=i,n=i.next;if(_e(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=s<r?s<o?s:o:r<o?r:o,f=a<l?a<c?a:c:l<c?l:c,p=s>r?s>o?s:o:r>o?r:o,u=a>l?a>c?a:c:l>c?l:c,g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=p&&g.y>=f&&g.y<=u&&cs(s,a,r,l,o,c,g.x,g.y)&&_e(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function y_(i,t,e,n){let s=i.prev,r=i,o=i.next;if(_e(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,f=r.y,p=o.y,u=a<l?a<c?a:c:l<c?l:c,g=h<f?h<p?h:p:f<p?f:p,v=a>l?a>c?a:c:l>c?l:c,d=h>f?h>p?h:p:f>p?f:p,_=kl(u,g,t,e,n),w=kl(v,d,t,e,n),M=i.prevZ,y=i.nextZ;for(;M&&M.z>=_&&y&&y.z<=w;){if(M.x>=u&&M.x<=v&&M.y>=g&&M.y<=d&&M!==s&&M!==o&&cs(a,h,l,f,c,p,M.x,M.y)&&_e(M.prev,M,M.next)>=0||(M=M.prevZ,y.x>=u&&y.x<=v&&y.y>=g&&y.y<=d&&y!==s&&y!==o&&cs(a,h,l,f,c,p,y.x,y.y)&&_e(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;M&&M.z>=_;){if(M.x>=u&&M.x<=v&&M.y>=g&&M.y<=d&&M!==s&&M!==o&&cs(a,h,l,f,c,p,M.x,M.y)&&_e(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;y&&y.z<=w;){if(y.x>=u&&y.x<=v&&y.y>=g&&y.y<=d&&y!==s&&y!==o&&cs(a,h,l,f,c,p,y.x,y.y)&&_e(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function M_(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!Do(s,r)&&vu(s,n,n.next,r)&&lr(s,r)&&lr(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),cr(n),cr(n.next),n=i=r),n=n.next}while(n!==i);return Di(n)}function b_(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&I_(o,a)){let l=yu(o,a);o=Di(o,o.next),l=Di(l,l.next),ar(o,t,e,n,s,r,0),ar(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function S_(i,t,e,n){let s=[],r,o,a,l,c;for(r=0,o=t.length;r<o;r++)a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=xu(i,a,l,n,!1),c===c.next&&(c.steiner=!0),s.push(P_(c));for(s.sort(E_),r=0;r<s.length;r++)e=w_(s[r],e);return e}function E_(i,t){return i.x-t.x}function w_(i,t){let e=T_(i,t);if(!e)return t;let n=yu(e,i);return Di(n,n.next),Di(e,e.next)}function T_(i,t){let e=t,n=-1/0,s,r=i.x,o=i.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let p=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(p<=r&&p>n&&(n=p,s=e.x<e.next.x?e:e.next,p===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,l=s.x,c=s.y,h=1/0,f;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&cs(o<c?r:n,o,l,c,o<c?n:r,o,e.x,e.y)&&(f=Math.abs(o-e.y)/(r-e.x),lr(e,i)&&(f<h||f===h&&(e.x>s.x||e.x===s.x&&A_(s,e)))&&(s=e,h=f)),e=e.next;while(e!==a);return s}function A_(i,t){return _e(i.prev,i,t.prev)<0&&_e(t.next,i,i.next)<0}function R_(i,t,e,n){let s=i;do s.z===0&&(s.z=kl(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,C_(s)}function C_(i){let t,e,n,s,r,o,a,l,c=1;do{for(e=i,i=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<c&&(a++,n=n.nextZ,!!n);t++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,c*=2}while(o>1);return i}function kl(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function P_(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function cs(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function I_(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!L_(i,t)&&(lr(i,t)&&lr(t,i)&&D_(i,t)&&(_e(i.prev,i,t.prev)||_e(i,t.prev,t))||Do(i,t)&&_e(i.prev,i,i.next)>0&&_e(t.prev,t,t.next)>0)}function _e(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Do(i,t){return i.x===t.x&&i.y===t.y}function vu(i,t,e,n){let s=qr(_e(i,t,e)),r=qr(_e(i,t,n)),o=qr(_e(e,n,i)),a=qr(_e(e,n,t));return!!(s!==r&&o!==a||s===0&&Xr(i,e,t)||r===0&&Xr(i,n,t)||o===0&&Xr(e,i,n)||a===0&&Xr(e,t,n))}function Xr(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function qr(i){return i>0?1:i<0?-1:0}function L_(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&vu(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function lr(i,t){return _e(i.prev,i,i.next)<0?_e(i,t,i.next)>=0&&_e(i,i.prev,t)>=0:_e(i,t,i.prev)<0||_e(i,i.next,t)<0}function D_(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function yu(i,t){let e=new Hl(i.i,i.x,i.y),n=new Hl(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Hh(i,t,e,n){let s=new Hl(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function cr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Hl(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function U_(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var hi=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Vh(t),Gh(n,t);let o=t.length;e.forEach(Vh);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Gh(n,e[l]);let a=x_.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Vh(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Gh(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var jn=class i extends ye{constructor(t=new mn([new gt(.5,.5),new gt(-.5,.5),new gt(-.5,-.5),new gt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new Jt(s,3)),this.setAttribute("uv",new Jt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,p=e.bevelEnabled!==void 0?e.bevelEnabled:!0,u=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:u-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,d=e.bevelSegments!==void 0?e.bevelSegments:3,_=e.extrudePath,w=e.UVGenerator!==void 0?e.UVGenerator:N_,M,y=!1,z,P,T,A;_&&(M=_.getSpacedPoints(h),y=!0,p=!1,z=_.computeFrenetFrames(h,!1),P=new B,T=new B,A=new B),p||(d=0,u=0,g=0,v=0);let x=a.extractPoints(c),m=x.shape,b=x.holes;if(!hi.isClockWise(m)){m=m.reverse();for(let K=0,xt=b.length;K<xt;K++){let N=b[K];hi.isClockWise(N)&&(b[K]=N.reverse())}}let S=hi.triangulateShape(m,b),C=m;for(let K=0,xt=b.length;K<xt;K++){let N=b[K];m=m.concat(N)}function L(K,xt,N){return xt||console.error("THREE.ExtrudeGeometry: vec does not exist"),K.clone().addScaledVector(xt,N)}let U=m.length,O=S.length;function F(K,xt,N){let Mt,lt,ft,yt=K.x-xt.x,Ut=K.y-xt.y,mt=N.x-K.x,I=N.y-K.y,E=yt*yt+Ut*Ut,X=yt*I-Ut*mt;if(Math.abs(X)>Number.EPSILON){let ct=Math.sqrt(E),dt=Math.sqrt(mt*mt+I*I),Q=xt.x-Ut/ct,Ct=xt.y+yt/ct,k=N.x-I/dt,W=N.y+mt/dt,st=((k-Q)*I-(W-Ct)*mt)/(yt*I-Ut*mt);Mt=Q+yt*st-K.x,lt=Ct+Ut*st-K.y;let J=Mt*Mt+lt*lt;if(J<=2)return new gt(Mt,lt);ft=Math.sqrt(J/2)}else{let ct=!1;yt>Number.EPSILON?mt>Number.EPSILON&&(ct=!0):yt<-Number.EPSILON?mt<-Number.EPSILON&&(ct=!0):Math.sign(Ut)===Math.sign(I)&&(ct=!0),ct?(Mt=-Ut,lt=yt,ft=Math.sqrt(E)):(Mt=yt,lt=Ut,ft=Math.sqrt(E/2))}return new gt(Mt/ft,lt/ft)}let $=[];for(let K=0,xt=C.length,N=xt-1,Mt=K+1;K<xt;K++,N++,Mt++)N===xt&&(N=0),Mt===xt&&(Mt=0),$[K]=F(C[K],C[N],C[Mt]);let rt=[],ht,St=$.concat();for(let K=0,xt=b.length;K<xt;K++){let N=b[K];ht=[];for(let Mt=0,lt=N.length,ft=lt-1,yt=Mt+1;Mt<lt;Mt++,ft++,yt++)ft===lt&&(ft=0),yt===lt&&(yt=0),ht[Mt]=F(N[Mt],N[ft],N[yt]);rt.push(ht),St=St.concat(ht)}for(let K=0;K<d;K++){let xt=K/d,N=u*Math.cos(xt*Math.PI/2),Mt=g*Math.sin(xt*Math.PI/2)+v;for(let lt=0,ft=C.length;lt<ft;lt++){let yt=L(C[lt],$[lt],Mt);j(yt.x,yt.y,-N)}for(let lt=0,ft=b.length;lt<ft;lt++){let yt=b[lt];ht=rt[lt];for(let Ut=0,mt=yt.length;Ut<mt;Ut++){let I=L(yt[Ut],ht[Ut],Mt);j(I.x,I.y,-N)}}}let vt=g+v;for(let K=0;K<U;K++){let xt=p?L(m[K],St[K],vt):m[K];y?(T.copy(z.normals[0]).multiplyScalar(xt.x),P.copy(z.binormals[0]).multiplyScalar(xt.y),A.copy(M[0]).add(T).add(P),j(A.x,A.y,A.z)):j(xt.x,xt.y,0)}for(let K=1;K<=h;K++)for(let xt=0;xt<U;xt++){let N=p?L(m[xt],St[xt],vt):m[xt];y?(T.copy(z.normals[K]).multiplyScalar(N.x),P.copy(z.binormals[K]).multiplyScalar(N.y),A.copy(M[K]).add(T).add(P),j(A.x,A.y,A.z)):j(N.x,N.y,f/h*K)}for(let K=d-1;K>=0;K--){let xt=K/d,N=u*Math.cos(xt*Math.PI/2),Mt=g*Math.sin(xt*Math.PI/2)+v;for(let lt=0,ft=C.length;lt<ft;lt++){let yt=L(C[lt],$[lt],Mt);j(yt.x,yt.y,f+N)}for(let lt=0,ft=b.length;lt<ft;lt++){let yt=b[lt];ht=rt[lt];for(let Ut=0,mt=yt.length;Ut<mt;Ut++){let I=L(yt[Ut],ht[Ut],Mt);y?j(I.x,I.y+M[h-1].y,M[h-1].x+N):j(I.x,I.y,f+N)}}}H(),nt();function H(){let K=s.length/3;if(p){let xt=0,N=U*xt;for(let Mt=0;Mt<O;Mt++){let lt=S[Mt];at(lt[2]+N,lt[1]+N,lt[0]+N)}xt=h+d*2,N=U*xt;for(let Mt=0;Mt<O;Mt++){let lt=S[Mt];at(lt[0]+N,lt[1]+N,lt[2]+N)}}else{for(let xt=0;xt<O;xt++){let N=S[xt];at(N[2],N[1],N[0])}for(let xt=0;xt<O;xt++){let N=S[xt];at(N[0]+U*h,N[1]+U*h,N[2]+U*h)}}n.addGroup(K,s.length/3-K,0)}function nt(){let K=s.length/3,xt=0;ot(C,xt),xt+=C.length;for(let N=0,Mt=b.length;N<Mt;N++){let lt=b[N];ot(lt,xt),xt+=lt.length}n.addGroup(K,s.length/3-K,1)}function ot(K,xt){let N=K.length;for(;--N>=0;){let Mt=N,lt=N-1;lt<0&&(lt=K.length-1);for(let ft=0,yt=h+d*2;ft<yt;ft++){let Ut=U*ft,mt=U*(ft+1),I=xt+Mt+Ut,E=xt+lt+Ut,X=xt+lt+mt,ct=xt+Mt+mt;Rt(I,E,X,ct)}}}function j(K,xt,N){l.push(K),l.push(xt),l.push(N)}function at(K,xt,N){_t(K),_t(xt),_t(N);let Mt=s.length/3,lt=w.generateTopUV(n,s,Mt-3,Mt-2,Mt-1);bt(lt[0]),bt(lt[1]),bt(lt[2])}function Rt(K,xt,N,Mt){_t(K),_t(xt),_t(Mt),_t(xt),_t(N),_t(Mt);let lt=s.length/3,ft=w.generateSideWallUV(n,s,lt-6,lt-3,lt-2,lt-1);bt(ft[0]),bt(ft[1]),bt(ft[3]),bt(ft[1]),bt(ft[2]),bt(ft[3])}function _t(K){s.push(l[K*3+0]),s.push(l[K*3+1]),s.push(l[K*3+2])}function bt(K){r.push(K.x),r.push(K.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return F_(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Ol[s.type]().fromJSON(s)),new i(n,t.options)}},N_={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new gt(r,o),new gt(a,l),new gt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],f=t[n*3+2],p=t[s*3],u=t[s*3+1],g=t[s*3+2],v=t[r*3],d=t[r*3+1],_=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new gt(o,1-l),new gt(c,1-f),new gt(p,1-g),new gt(v,1-_)]:[new gt(a,1-l),new gt(h,1-f),new gt(u,1-g),new gt(d,1-_)]}};function F_(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Es=class i extends zl{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var yo=class i extends ye{constructor(t=new mn([new gt(0,.5),new gt(-.5,-.5),new gt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new Jt(s,3)),this.setAttribute("normal",new Jt(r,3)),this.setAttribute("uv",new Jt(o,2));function c(h){let f=s.length/3,p=h.extractPoints(e),u=p.shape,g=p.holes;hi.isClockWise(u)===!1&&(u=u.reverse());for(let d=0,_=g.length;d<_;d++){let w=g[d];hi.isClockWise(w)===!0&&(g[d]=w.reverse())}let v=hi.triangulateShape(u,g);for(let d=0,_=g.length;d<_;d++){let w=g[d];u=u.concat(w)}for(let d=0,_=u.length;d<_;d++){let w=u[d];s.push(w.x,w.y,0),r.push(0,0,1),o.push(w.x,w.y)}for(let d=0,_=v.length;d<_;d++){let w=v[d],M=w[0]+f,y=w[1]+f,z=w[2]+f;n.push(M,y,z),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return O_(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function O_(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var Mo=class i extends ye{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],f=new B,p=new B,u=[],g=[],v=[],d=[];for(let _=0;_<=n;_++){let w=[],M=_/n,y=0;_===0&&o===0?y=.5/e:_===n&&l===Math.PI&&(y=-.5/e);for(let z=0;z<=e;z++){let P=z/e;f.x=-t*Math.cos(s+P*r)*Math.sin(o+M*a),f.y=t*Math.cos(o+M*a),f.z=t*Math.sin(s+P*r)*Math.sin(o+M*a),g.push(f.x,f.y,f.z),p.copy(f).normalize(),v.push(p.x,p.y,p.z),d.push(P+y,1-M),w.push(c++)}h.push(w)}for(let _=0;_<n;_++)for(let w=0;w<e;w++){let M=h[_][w+1],y=h[_][w],z=h[_+1][w],P=h[_+1][w+1];(_!==0||o>0)&&u.push(M,y,P),(_!==n-1||l<Math.PI)&&u.push(y,z,P)}this.setIndex(u),this.setAttribute("position",new Jt(g,3)),this.setAttribute("normal",new Jt(v,3)),this.setAttribute("uv",new Jt(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var bo=class i extends ye{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new B,f=new B,p=new B;for(let u=0;u<=n;u++)for(let g=0;g<=s;g++){let v=g/s*r,d=u/n*Math.PI*2;f.x=(t+e*Math.cos(d))*Math.cos(v),f.y=(t+e*Math.cos(d))*Math.sin(v),f.z=e*Math.sin(d),a.push(f.x,f.y,f.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),p.subVectors(f,h).normalize(),l.push(p.x,p.y,p.z),c.push(g/s),c.push(u/n)}for(let u=1;u<=n;u++)for(let g=1;g<=s;g++){let v=(s+1)*u+g-1,d=(s+1)*(u-1)+g-1,_=(s+1)*(u-1)+g,w=(s+1)*u+g;o.push(v,d,w),o.push(d,_,w)}this.setIndex(o),this.setAttribute("position",new Jt(a,3)),this.setAttribute("normal",new Jt(l,3)),this.setAttribute("uv",new Jt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Dn=class extends Li{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Ht(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ht(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=au,this.normalScale=new gt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ln,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Yr(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function B_(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var ws=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];t:{e:{let o;n:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break e}o=e.length;break n}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break e}o=n,n=0;break n}break t}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Vl=class extends ws{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Hc,endingEnd:Hc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Vc:r=t,a=2*e-n;break;case Gc:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Vc:o=t,l=2*n-e;break;case Gc:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,p=this._weightPrev,u=this._weightNext,g=(n-e)/(s-e),v=g*g,d=v*g,_=-p*d+2*p*v-p*g,w=(1+p)*d+(-1.5-2*p)*v+(-.5+p)*g+1,M=(-1-u)*d+(1.5+u)*v+.5*g,y=u*d-u*v;for(let z=0;z!==a;++z)r[z]=_*o[h+z]+w*o[c+z]+M*o[l+z]+y*o[f+z];return r}},Gl=class extends ws{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),f=1-h;for(let p=0;p!==a;++p)r[p]=o[c+p]*f+o[l+p]*h;return r}},Wl=class extends ws{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},An=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Yr(e,this.TimeBufferType),this.values=Yr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Yr(t.times,Array),values:Yr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Wl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Gl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Vl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case to:e=this.InterpolantFactoryMethodDiscrete;break;case _l:e=this.InterpolantFactoryMethodLinear;break;case na:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return to;case this.InterpolantFactoryMethodLinear:return _l;case this.InterpolantFactoryMethodSmooth:return na}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&B_(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===na,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let f=a*n,p=f-n,u=f+n;for(let g=0;g!==n;++g){let v=e[f+g];if(v!==e[p+g]||v!==e[u+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let f=a*n,p=o*n;for(let u=0;u!==n;++u)e[p+u]=e[f+u]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};An.prototype.TimeBufferType=Float32Array;An.prototype.ValueBufferType=Float32Array;An.prototype.DefaultInterpolation=_l;var Ui=class extends An{constructor(t,e,n){super(t,e,n)}};Ui.prototype.ValueTypeName="bool";Ui.prototype.ValueBufferType=Array;Ui.prototype.DefaultInterpolation=to;Ui.prototype.InterpolantFactoryMethodLinear=void 0;Ui.prototype.InterpolantFactoryMethodSmooth=void 0;var Xl=class extends An{};Xl.prototype.ValueTypeName="color";var ql=class extends An{};ql.prototype.ValueTypeName="number";var Yl=class extends ws{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)on.slerpFlat(r,0,o,c-a,o,c,l);return r}},So=class extends An{InterpolantFactoryMethodLinear(t){return new Yl(this.times,this.values,this.getValueSize(),t)}};So.prototype.ValueTypeName="quaternion";So.prototype.InterpolantFactoryMethodSmooth=void 0;var Ni=class extends An{constructor(t,e,n){super(t,e,n)}};Ni.prototype.ValueTypeName="string";Ni.prototype.ValueBufferType=Array;Ni.prototype.DefaultInterpolation=to;Ni.prototype.InterpolantFactoryMethodLinear=void 0;Ni.prototype.InterpolantFactoryMethodSmooth=void 0;var Zl=class extends An{};Zl.prototype.ValueTypeName="vector";var Wh={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},$l=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,p=c.length;f<p;f+=2){let u=c[f],g=c[f+1];if(u.global&&(u.lastIndex=0),u.test(h))return g}return null}}},z_=new $l,hr=class{constructor(t){this.manager=t!==void 0?t:z_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};hr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Jl=class extends hr{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=Wh.get(t);if(o!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o;let a=nr("img");function l(){h(),Wh.add(t,this),e&&e(this),r.manager.itemEnd(t)}function c(f){h(),s&&s(f),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(t),a.src=t,a}};var Eo=class extends hr{constructor(t){super(t)}load(t,e,n,s){let r=new ze,o=new Jl(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},wo=class extends De{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ht(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},To=class extends wo{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(De.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ht(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},La=new ce,Xh=new B,qh=new B,Kl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new gt(512,512),this.map=null,this.mapPass=null,this.matrix=new ce,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new sr,this._frameExtents=new gt(1,1),this._viewportCount=1,this._viewports=[new ve(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Xh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Xh),qh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(qh),e.updateMatrixWorld(),La.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(La),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(La)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var jl=class extends Kl{constructor(){super(new lo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ur=class extends wo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(De.DEFAULT_UP),this.updateMatrix(),this.target=new De,this.shadow=new jl}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var fc="\\[\\]\\.:\\/",k_=new RegExp("["+fc+"]","g"),dc="[^"+fc+"]",H_="[^"+fc.replace("\\.","")+"]",V_=/((?:WC+[\/:])*)/.source.replace("WC",dc),G_=/(WCOD+)?/.source.replace("WCOD",H_),W_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",dc),X_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",dc),q_=new RegExp("^"+V_+G_+W_+X_+"$"),Y_=["material","materials","bones","map"],Ql=class{constructor(t,e,n){let s=n||me.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},me=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(k_,"")}static parseTrackName(t){let e=q_.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Y_.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};me.Composite=Ql;me.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};me.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};me.prototype.GetterByBindingType=[me.prototype._getValue_direct,me.prototype._getValue_array,me.prototype._getValue_arrayElement,me.prototype._getValue_toArray];me.prototype.SetterByBindingTypeAndVersioning=[[me.prototype._setValue_direct,me.prototype._setValue_direct_setNeedsUpdate,me.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[me.prototype._setValue_array,me.prototype._setValue_array_setNeedsUpdate,me.prototype._setValue_array_setMatrixWorldNeedsUpdate],[me.prototype._setValue_arrayElement,me.prototype._setValue_arrayElement_setNeedsUpdate,me.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[me.prototype._setValue_fromArray,me.prototype._setValue_fromArray_setNeedsUpdate,me.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Wx=new Float32Array(1);var Yh=new ce,Ao=class{constructor(t,e,n=0,s=1/0){this.ray=new ys(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new ir,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Yh.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Yh),this}intersectObject(t,e=!0,n=[]){return tc(t,this,n,e),n.sort(Zh),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)tc(t[s],this,n,e);return n.sort(Zh),n}};function Zh(i,t){return i.distance-t.distance}function tc(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)tc(r[o],t,e,!0)}}var fr=class{constructor(t=1,e=0,n=0){return this.radius=t,this.phi=e,this.theta=n,this}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Ie(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Ro=class extends $n{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var Mu={type:"change"},mc={type:"start"},Su={type:"end"},Uo=new ys,bu=new qe,Z_=Math.cos(70*cu.DEG2RAD),Ae=new B,Qe=2*Math.PI,he={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},pc=1e-6,No=class extends Ro{constructor(t,e=null){super(t,e),this.state=he.NONE,this.enabled=!0,this.target=new B,this.cursor=new B,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Fi.ROTATE,MIDDLE:Fi.DOLLY,RIGHT:Fi.PAN},this.touches={ONE:Oi.ROTATE,TWO:Oi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new B,this._lastQuaternion=new on,this._lastTargetPosition=new B,this._quat=new on().setFromUnitVectors(t.up,new B(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new fr,this._sphericalDelta=new fr,this._scale=1,this._panOffset=new B,this._rotateStart=new gt,this._rotateEnd=new gt,this._rotateDelta=new gt,this._panStart=new gt,this._panEnd=new gt,this._panDelta=new gt,this._dollyStart=new gt,this._dollyEnd=new gt,this._dollyDelta=new gt,this._dollyDirection=new B,this._mouse=new gt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=J_.bind(this),this._onPointerDown=$_.bind(this),this._onPointerUp=K_.bind(this),this._onContextMenu=sx.bind(this),this._onMouseWheel=tx.bind(this),this._onKeyDown=ex.bind(this),this._onTouchStart=nx.bind(this),this._onTouchMove=ix.bind(this),this._onMouseDown=j_.bind(this),this._onMouseMove=Q_.bind(this),this._interceptControlDown=rx.bind(this),this._interceptControlUp=ox.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Mu),this.update(),this.state=he.NONE}update(t=null){let e=this.object.position;Ae.copy(e).sub(this.target),Ae.applyQuaternion(this._quat),this._spherical.setFromVector3(Ae),this.autoRotate&&this.state===he.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Qe:n>Math.PI&&(n-=Qe),s<-Math.PI?s+=Qe:s>Math.PI&&(s-=Qe),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Ae.setFromSpherical(this._spherical),Ae.applyQuaternion(this._quatInverse),e.copy(this.target).add(Ae),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=Ae.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new B(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new B(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=Ae.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Uo.origin.copy(this.object.position),Uo.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Uo.direction))<Z_?this.object.lookAt(this.target):(bu.setFromNormalAndCoplanarPoint(this.object.up,this.target),Uo.intersectPlane(bu,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>pc||8*(1-this._lastQuaternion.dot(this.object.quaternion))>pc||this._lastTargetPosition.distanceToSquared(this.target)>pc?(this.dispatchEvent(Mu),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Qe/60*this.autoRotateSpeed*t:Qe/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Ae.setFromMatrixColumn(e,0),Ae.multiplyScalar(-t),this._panOffset.add(Ae)}_panUp(t,e){this.screenSpacePanning===!0?Ae.setFromMatrixColumn(e,1):(Ae.setFromMatrixColumn(e,0),Ae.crossVectors(this.object.up,Ae)),Ae.multiplyScalar(t),this._panOffset.add(Ae)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Ae.copy(s).sub(this.target);let r=Ae.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Qe*this._rotateDelta.x/e.clientHeight),this._rotateUp(Qe*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(Qe*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(-Qe*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(Qe*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(-Qe*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Qe*this._rotateDelta.x/e.clientHeight),this._rotateUp(Qe*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new gt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function $_(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function J_(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function K_(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Su),this.state=he.NONE;break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function j_(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Fi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=he.DOLLY;break;case Fi.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=he.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=he.ROTATE}break;case Fi.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=he.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=he.PAN}break;default:this.state=he.NONE}this.state!==he.NONE&&this.dispatchEvent(mc)}function Q_(i){switch(this.state){case he.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case he.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case he.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function tx(i){this.enabled===!1||this.enableZoom===!1||this.state!==he.NONE||(i.preventDefault(),this.dispatchEvent(mc),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Su))}function ex(i){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(i)}function nx(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Oi.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=he.TOUCH_ROTATE;break;case Oi.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=he.TOUCH_PAN;break;default:this.state=he.NONE}break;case 2:switch(this.touches.TWO){case Oi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=he.TOUCH_DOLLY_PAN;break;case Oi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=he.TOUCH_DOLLY_ROTATE;break;default:this.state=he.NONE}break;default:this.state=he.NONE}this.state!==he.NONE&&this.dispatchEvent(mc)}function ix(i){switch(this._trackPointer(i),this.state){case he.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case he.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case he.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case he.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=he.NONE}}function sx(i){this.enabled!==!1&&i.preventDefault()}function rx(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function ox(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var gn=i=>()=>{i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},re=(i,t,e)=>i+(t-i)*e,_n=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),Cs=i=>i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2,Eu=new ce,ax=new B,lx=new on,cx=new B,hx=new B(0,1,0),be=class{constructor(t,e,n={}){this.geo=t,this.mat=e,this.o=n,this.l=[]}add(t,e,n,s,r,o,a=0,l=null){this.l.push([t,e,n,s,r,o,a,l])}build(t){if(!this.l.length)return null;let e=new mi(this.geo,this.mat,this.l.length);return this.l.forEach((n,s)=>{Eu.compose(ax.set(n[0],n[1],n[2]),lx.setFromAxisAngle(hx,n[6]),cx.set(n[3],n[4],n[5])),e.setMatrixAt(s,Eu),n[7]&&e.setColorAt(s,n[7])}),e.castShadow=this.o.cast??!0,e.receiveShadow=this.o.recv??!0,e.frustumCulled=!1,t.add(e),e}};function Ue(i,t,e,n={}){let s=document.createElement("canvas");s.width=i,s.height=t,e(s.getContext("2d"),i,t);let r=new fo(s);return r.colorSpace=n.data?Ke:Je,r.wrapS=r.wrapT=_s,r.anisotropy=8,n.rep&&r.repeat.set(...n.rep),r}var wu=`float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*vn(p);p=p*2.03+7.1;a*=.5;}return s;}`,ux,fx=()=>{let t=new Uint8Array(1048576),e=new Float32Array(512*512),n=new Float32Array(512*512),s=o=>o-Math.floor(o),r=(o,a,l,c)=>{let h=512/o,f=new Float64Array(o*o),p=new Float64Array(h);for(let u=0;u<o;u++)for(let g=0;g<o;g++)f[u*o+g]=s(Math.sin(g*127.1+u*311.7+a*74.7)*43758.5453);for(let u=0;u<h;u++){let g=u/h;p[u]=g*g*(3-2*g)}for(let u=0;u<512;u++){let g=u/h|0,v=p[u%h],d=g*o,_=(g+1)%o*o;for(let w=0;w<o;w++){let M=(w+1)%o,y=f[d+w]*(1-v)+f[_+w]*v,z=f[d+M]*(1-v)+f[_+M]*v;for(let P=0;P<h;P++)c[u*512+w*h+P]+=l*(y+(z-y)*p[P])}}};for(let o=0,a=.5,l=16;o<5;o++,a/=2,l*=2)r(l,o,a,e);r(16,9,1,n);for(let o=0;o<512*512;o++)t[o*4]=e[o]*255,t[o*4+1]=n[o]*255,t[o*4+3]=255;return t},Fo=()=>ux??={value:(()=>{let t=fx(),e=new rr(t,512,512);return e.wrapS=e.wrapT=_s,e.minFilter=Xn,e.magFilter=je,e.generateMipmaps=!0,e.needsUpdate=!0,e})()},Oo=`uniform sampler2D uNz;float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){return texture2D(uNz,p*.0625).g;}float fbm(vec2 p){return texture2D(uNz,p*.0625).r;}
`;function ki(i,t=1,e=.16,n=0){return i.onBeforeCompile=s=>{s.uniforms.uNz=Fo(),s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWp;`).replace("#include <project_vertex>",`#include <project_vertex>
vec4 wq=vec4(transformed,1.);
#ifdef USE_INSTANCING
wq=instanceMatrix*wq;
#endif
vWp=(modelMatrix*wq).xyz;`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWp;
`+Oo).replace("#include <color_fragment>",`#include <color_fragment>
      {vec2 q=vec2(vWp.x*.8+vWp.z*.9,vWp.y)*${t.toFixed(2)};float n=fbm(q*1.3)*.6+fbm(q*vec2(6.,9.))*.4;diffuseColor.rgb*=1.+(n-.5)*${(e*2).toFixed(3)};
      float dv=fbm(vec2(q.x*2.2,q.y*.12));diffuseColor.rgb*=1.-${(e*.55).toFixed(3)}*smoothstep(.45,.8,dv);
      ${n?`float j=abs(fract(vWp.y/${n.toFixed(2)})-.5);diffuseColor.rgb*=1.-.2*smoothstep(.487,.497,j);`:""}}`)},i.customProgramCacheKey=()=>"g"+t+e+n,i}var pe=(i,t={})=>new Dn({color:i,roughness:.85,...t});var Tu=18,Ne=i=>i<3?(i-1)*4.2:8.4+(i-3)*3.3,dx=i=>i<3?4.2:3.3,Re=Ne(19),xn=13.8,vn=12.7,Ps=-10.7,Is=-.7,gi=[[Ps,-vn],[xn,-vn],[xn,vn],[-xn,vn],[-xn,Is],[Ps,Is]],Yt=(i,t)=>[i,t],px=[{o:[-xn,vn],d:[1,0],n:11,terra:[Yt(7,13),Yt(7,13),Yt(7,13),Yt(7,13),Yt(7,14),Yt(11,15),Yt(11,15),Yt(11,14),Yt(11,14),Yt(11,16),Yt(11,16)],box:[9,10,3,8],glass:[5,10],shop:1},{o:[xn,vn],d:[0,-1],n:10,terra:[Yt(11,16),Yt(11,16),Yt(11,14),Yt(11,14),Yt(8,14),Yt(7,13),Yt(7,13),Yt(7,15),Yt(7,15),Yt(7,15)],box:[0,1,3,8],glass:[5,10],shop:1},{o:[xn,-vn],d:[-1,0],n:10,terra:[Yt(7,15),Yt(7,15),Yt(7,13),Yt(7,13),Yt(7,14),Yt(7,14),Yt(7,14),Yt(7,12),Yt(7,12),Yt(7,16)],glass:[5,6]},{o:[Ps,-vn],d:[0,1],n:5,terra:[Yt(7,16),Yt(7,16),Yt(5,15),Yt(5,15),Yt(5,15)],glass:[5,6]},{o:[Ps,Is],d:[-1,0],n:1,terra:[Yt(5,15)],glass:[5,6]},{o:[-xn,Is],d:[0,1],n:6,terra:[Yt(7,15),Yt(7,15),Yt(7,14),Yt(7,14),Yt(7,13),Yt(7,13)],stone:[2,3,7,10],glass:[5,6],shop:1}],Bo=(i,t,e)=>{if(e<3)return i.shop?"shop":"stone";let n=i.terra[t];return i.box&&t>=i.box[0]&&t<=i.box[1]&&e>=i.box[2]&&e<=i.box[3]?"box":e>=n[0]&&e<=n[1]?i.stone&&t>=i.stone[0]&&t<=i.stone[1]&&e>=i.stone[2]&&e<=i.stone[3]?"stoneUp":"terra":e<n[0]&&e>=i.glass[0]?"glass":e<5?"stone":"white"},Au={terra:.6,box:.75,stone:.1,stoneUp:.45,white:0,shop:.1,glass:-.9},gc;function mx(){if(gc)return gc;let i=(r,o)=>Ue(256,256,(a,l)=>{a.fillStyle=r,a.fillRect(0,0,l,l),a.globalCompositeOperation=o?"destination-out":"source-over";let c=4,h=l/c;for(let f=0;f<c;f++)for(let p=0;p<c;p++){let u=(f+.5)*h,g=(p+.5)*h;a.beginPath();for(let v=0;v<16;v++){let d=v*Math.PI/8,_=v%2?h*.27:h*.41;a.lineTo(u+Math.cos(d)*_,g+Math.sin(d)*_)}a.closePath(),a.fill()}for(let f=0;f<=c;f++)for(let p=0;p<=c;p++)a.save(),a.translate(f*h,p*h),a.rotate(Math.PI/4),a.fillRect(-h*.09,-h*.09,h*.18,h*.18),a.restore();if(o){a.globalCompositeOperation="source-over",a.fillStyle=r;for(let f=0;f<c;f++)for(let p=0;p<c;p++)a.beginPath(),a.arc((f+.5)*h,(p+.5)*h,h*.12,0,7),a.fill()}}),t=gn(5),e=r=>Ue(128,256,(o,a,l)=>{let c=o.createLinearGradient(0,0,0,l);c.addColorStop(0,"#fff2d2"),c.addColorStop(.35,"#f9c987"),c.addColorStop(1,"#a8622c"),o.fillStyle=c,o.fillRect(0,0,a,l),o.fillStyle="rgba(120,66,30,.35)",o.fillRect(0,l*.78,a,l*.22),o.fillStyle="#fffbe9",o.beginPath(),o.ellipse(a*(.3+t()*.4),l*.14,17,8,0,0,7),o.fill();let h=[["#e9c9a0",.3],["#d9a877",.22],["#f0dcc0",.45],["#c98f62",.16]][r];for(let f of[0,1]){let p=a*h[1];o.fillStyle=h[0],o.fillRect(f?a-p:0,0,p,l),o.fillStyle="rgba(90,50,24,.22)";for(let u=4;u<p;u+=9)o.fillRect((f?a-p:0)+u,0,3,l)}o.fillStyle="rgba(70,38,20,.6)",r%2?o.fillRect(a*.2,l*.74,a*.6,l*.1):(o.fillRect(a*.25,l*.7,a*.5,l*.14),o.fillStyle="rgba(70,38,20,.35)",o.fillRect(a*.38,l*.3,a*.24,l*.16))}),n=["КОФЕ","ПЕКАРНЯ","АПТЕКА","ЦВЕТЫ","МАРКЕТ"].map(r=>Ue(512,96,(o,a,l)=>{o.fillStyle="#17100c",o.fillRect(0,0,a,l),o.fillStyle="#ffe3b8",o.font="600 58px Golos,sans-serif",o.textAlign="center",o.textBaseline="middle",o.fillText(r,a/2,l/2+3)})),s=Ue(256,256,(r,o,a)=>{let l=r.createLinearGradient(0,0,0,a);l.addColorStop(0,"#ffeac0"),l.addColorStop(.5,"#f3b871"),l.addColorStop(1,"#8a4c22"),r.fillStyle=l,r.fillRect(0,0,o,a),r.fillStyle="rgba(70,38,18,.55)";for(let c=0;c<3;c++){r.fillRect(24,96+c*34,86,5);for(let h=0;h<8;h++)r.fillRect(28+h*10,96+c*34-8-t()*13,7,20)}r.fillRect(146,170,90,60),r.fillStyle="#fffbe8";for(let c=0;c<5;c++)r.beginPath(),r.arc(28+c*50,42,8,0,7),r.fill(),r.fillRect(27+c*50,0,2,36)});return gc={lat:i("#5e3a26",!0),mesh:i("#3c5478",!0),rooms:[0,1,2,3].map(e),sign:n,shop:s}}var gx=["terra","white","stone","dark","frame"];function _x(i){if(i.userData.ao)return;i.userData.ao=1;let t=i.onBeforeCompile,e=i.customProgramCacheKey();i.onBeforeCompile=(n,s)=>{t.call(i,n,s),n.vertexShader=`attribute vec4 aoA,aoB;varying float vAO;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
{vec4 a=position.z>0.?aoA:aoB;vAO=position.y>0.?(position.x>0.?a.x:a.y):(position.x>0.?a.z:a.w);}`),n.fragmentShader=`varying float vAO;
`+n.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
diffuseColor.rgb*=.22+.78*vAO;`)},i.customProgramCacheKey=()=>"ao"+e}function Ru(i,t=11,e=null){let n=mx(),s=new Le,r=gn(11),o=gn(t),a=new wn(1,1,1),l=new an(1,1),c=[i],h=S=>(S.clippingPlanes=c,S),f={terra:h(ki(pe("#bd8c6e",{roughness:.88}),.8,.16)),white:h(ki(pe("#ebe5da",{roughness:.9}),.7,.08,3.3)),stone:h(ki(pe("#ddd6ca",{roughness:.88}),.7,.09,1.65)),dark:h(pe("#2c2a2c",{roughness:.5,metalness:.5})),frame:h(pe("#23262b",{roughness:.4,metalness:.6})),glass:h(new Dn({color:"#8ea3b8",roughness:.2,metalness:.9,envMapIntensity:1.2})),lat:h(pe("#ffffff",{map:n.lat,alphaTest:.5,side:2,roughness:.8})),mesh:h(pe("#ffffff",{map:n.mesh,alphaTest:.5,side:2,roughness:.5,metalness:.4})),green:h(ki(pe("#4b6a34"),3,.3)),led:h(new ge({color:"#ffc27a"}))},p=n.rooms.map(S=>h(new Dn({color:"#5a6873",roughness:.12,metalness:.75,emissive:"#fff",emissiveMap:S,envMapIntensity:1.3}))),u=h(new Dn({color:"#5a6873",roughness:.12,metalness:.6,emissive:"#fff",emissiveMap:n.shop})),g=n.sign.map(S=>(t!==11&&(S=S.clone(),S.repeat.x=-1,S.needsUpdate=!0),h(new ge({map:S})))),v=new Es(1,1);{let S=v.attributes.position,C=gn(3),L={};for(let U=0;U<S.count;U++){let O=[S.getX(U),S.getY(U),S.getZ(U)].map($=>$.toFixed(2)).join(),F=L[O]??=.78+C()*.42;S.setXYZ(U,S.getX(U)*F,S.getY(U)*F,S.getZ(U)*F)}{let U=v.attributes.normal,O=new B;for(let F=0;F<S.count;F++)O.fromBufferAttribute(S,F).normalize(),U.setXYZ(F,O.x,O.y,O.z)}}let d={};for(let S in f)d[S]=new be(S==="lat"||S==="mesh"?l:S==="green"?v:a,f[S],{cast:!/led|mesh/.test(S)});let _=p.map(S=>new be(l,S,{cast:!1,recv:!1})),w=new be(l,u,{cast:!1,recv:!1}),M=g.map(S=>new be(l,S,{cast:!1,recv:!1})),y=()=>{let S=.5+o()*.8;return new Ht(S,S*(.88+o()*.12),S*(.76+o()*.22))};px.forEach((S,C)=>{let[L,U]=S.o,[O,F]=S.d,$=-F,rt=O,ht=Math.atan2(-F,O),vt=(C===0?2*xn:C===1?2*vn:C===2?xn-Ps:C===3?Is+vn:C===4?Ps+xn:vn-Is)/S.n,H=(j,at,Rt,_t,bt,K,xt,N)=>j.add(L+O*at+$*_t,Rt,U+F*at+rt*_t,bt,K,xt,ht,N),nt=(j,at,Rt,_t,bt,K)=>H(d[j],at,Rt,(_t-1.3)/2,bt,K,_t+1.3),ot=(j,at,Rt,_t,bt,K)=>o()<K?H(_[o()*4|0],j,at,Rt,_t,bt,1,y()):H(d.glass,j,at,Rt-.03,_t,bt,.05);for(let j=0;j<S.n;j++){let at=(j+.5)*vt,Rt=j===0,_t=j===S.n-1;for(let bt=1;bt<=Tu;bt++){let K=Bo(S,j,bt),xt=bt<Tu?Bo(S,j,bt+1):"",N=bt>1?Bo(S,j,bt-1):"",Mt=Ne(bt),lt=dx(bt),ft=Au[K],yt=K==="terra"?"terra":K==="white"?"white":"stone",Ut=Rt?-Math.max(ft,0):0,mt=_t?Math.max(ft,0):0;if(K==="glass"){if(ot(at-vt/4,Mt+lt/2,ft,vt/2,lt,.62),ot(at+vt/4,Mt+lt/2,ft,vt/2,lt,.62),H(d.frame,at,Mt+lt/2,ft+.06,.07,lt,.14),H(d.frame,at-vt/2,Mt+lt/2,ft+.08,.1,lt,.2),H(d.frame,at,Mt+.14,ft+.07,vt,.3,.18),H(d.frame,at,Mt+lt*.72,ft+.05,vt,.06,.1),N!=="glass"&&bt>4&&(H(d.stone,at,Mt+.05,-.4,vt,.3,2.1),r()<.75)){let Q=.38+r()*.3;H(d.stone,at,Mt+.42,.25,.8,.5,.6),H(d.green,at,Mt+1.05,.25,Q,Q*.9,Q)}continue}if(K==="shop"){if(bt===1&&j%2===0){let k=Math.min(2,S.n-j)*vt,W=at-vt/2,st=W+k/2+.85/4,J=k-.85;nt("stone",W+.85/2-(Rt?.1:0),8.4/2,.45,.85,8.4),j+2>=S.n&&nt("stone",W+k-.85/2+.1,8.4/2,.45,.85,8.4),nt("stone",W+k/2,8.4-.4,.45,k,.8),H(w,st,1.95,-.35,J,3.9,1,y());for(let pt=0;pt<3;pt++)ot(W+.85+J*(pt+.5)/3-.2,6,-.35,J/3,3.2,.7),H(d.frame,W+.85-.2+J*pt/3,6,-.28,.07,3.2,.1),H(d.frame,W+.85-.2+J*pt/3,2,-.28,.07,4,.1);H(d.frame,st,3.1,-.28,J,.07,.1),H(d.dark,st,4.3,-.1,J,.8,.5),H(M[(j/2+C)%5],st,4.32,.17,2.9,.56,1),H(d.led,st,3.86,.1,J,.05,.05),H(d.stone,st,.12,.5,J,.24,1)}continue}let I=Math.min(1.42,vt*.56),E=(vt-I)/2,X=bt%2===0,ct=(K==="terra"||K==="box")&&(j*5+(bt+1>>1)*3+C*2)%4===1&&vt>1;nt(yt,at-vt/2+E/2+Ut/2,Mt+lt/2,ft,E-Ut,lt),nt(yt,at+vt/2-E/2+mt/2,Mt+lt/2,ft,E+mt,lt);let dt=K==="white"?.85:.62;if(nt(X&&K!=="white"?"dark":yt,at,Mt+dt/2-.12,X&&K!=="white"?ft-.3:ft,I,dt),ct)H(d.dark,at,Mt+lt/2,ft-.62,I,lt,.1),X||H(d.lat,at,Mt+lt,ft-.12,I,lt*2-.3,1);else{let Q=Mt+dt-.12,Ct=lt-dt+.12;ot(at,Q+Ct/2,ft-.42,I,Ct,K==="white"?.5:.46),H(d.frame,at+I*.14,Q+Ct/2,ft-.38,.06,Ct,.1),H(d.frame,at,Q+Ct*.7,ft-.38,I,.05,.09),H(d.frame,at-I/2+.03,Q+Ct/2,ft-.36,.06,Ct,.14),H(d.frame,at+I/2-.03,Q+Ct/2,ft-.36,.06,Ct,.14)}if(K==="white"&&!X&&bt>8){H(d.terra,at,Mt+.42,.28,I+.2,.5,.6);for(let Q=-1;Q<2;Q++)H(d.dark,at+Q*.45,Mt+.42,.59,.06,.38,.03);if(r()<.22){let Q=.3+r()*.2;H(d.green,at,Mt+.86,.3,Q*1.7,Q,Q)}}if(!X&&(K==="terra"||K==="box"||K==="stoneUp")&&H(d[yt],at+(Ut+mt)/2,Mt,ft/2+.05,vt+mt-Ut+(Rt||_t?.12:0),.26,ft+.32),xt!==K&&(K==="terra"||K==="box"||K==="stone")&&(H(d[yt],at+(Ut+mt)/2,Mt+lt+.18,(ft-1.3)/2+.08,vt+mt-Ut+.02,.56,ft+1.5),K==="box"||K==="terra"&&r()<.6)){let Q=.4+r()*.35;H(d.green,at+(r()-.5)*.8,Mt+lt+.8,ft-.2,Q*1.2,Q,Q)}if(N!==K&&K==="terra"&&H(d.terra,at+(Ut+mt)/2,Mt-.08,(ft-1.3)/2,vt+mt-Ut,.3,ft+1.36),ft>.3)for(let Q of[-1,1]){let Ct=j+Q;if(Ct<0||Ct>=S.n)continue;Au[Bo(S,Ct,bt)]<ft&&H(d[yt],at+Q*(vt/2-.09),Mt+lt/2,(ft-1.3)/2,.2,lt,ft+1.32)}}H(d.white,at,Re+.4,-.25,vt+(Rt||_t?.5:0),1,.5)}});let z=1.32,P=new mn(gi.map(([S,C])=>new gt(S+(S>0?-z:z),-(C+(C>5?-z:(C<-5,z)))))),T=new te(new jn(P,{depth:Re-.1,bevelEnabled:!1}),pe("#1a1c22",{roughness:.7}));T.rotation.x=-Math.PI/2,T.castShadow=!0,s.add(T),T.material.clippingPlanes=c;let A=new te(new yo(new mn(gi.map(([S,C])=>new gt(S,-C)))),h(pe("#8d877e")));A.rotation.x=-Math.PI/2,A.position.y=Re,A.receiveShadow=!0,s.add(A);let x=1.2,m=20,b=17.5,D=6;[[x,b/2,m,0],[x,-b/2,m,Math.PI],[x+m/2,0,b,Math.PI/2],[x-m/2,0,b,-Math.PI/2]].forEach(([S,C,L,U])=>{let O=Math.round(L/3);for(let F=0;F<O;F++){let $=(F+.5)/O*L-L/2;d.mesh.add(S+Math.cos(U)*$,Re+D/2+.3,C-Math.sin(U)*$,L/O,D,1,U)}for(let F=0;F<=O*2;F++){let $=F/O/2*L-L/2;d.frame.add(S+Math.cos(U)*$,Re+D/2+.3,C-Math.sin(U)*$,.09,D,.28,U)}for(let F of[.4,D/2,D])d.frame.add(S,Re+F+.3,C,L,.12,.3,U);d.led.add(S,Re+.55,C,L-.4,.08,.08,U)}),d.dark.add(x,Re+2.4,0,m-4,4.8,b-4),d.white.add(x-3,Re+5.2,1,5,1.2,5);{let S=0;s.userData.aoM=[];for(let C in d){let L=d[C].build(s);if(!gx.includes(C)||!L)continue;let U=L.count;L.geometry=a.clone(),s.userData.aoM.push(L),e&&(L.geometry.setAttribute("aoA",new pi(e.subarray(S,S+U*4),4,!0)),L.geometry.setAttribute("aoB",new pi(e.subarray(S+U*4,S+U*8),4,!0)),_x(f[C])),S+=U*8}}_.forEach(S=>S.build(s)),w.build(s),M.forEach(S=>S.build(s)),s.userData.glow=[...g,f.led],s.userData.lit=[...p,u];{let S=new Le,C=new ge({color:new Ht(1.25,.27,.05),transparent:!0,opacity:.85});gi.forEach((O,F)=>{let $=gi[(F+1)%6],rt=Math.hypot($[0]-O[0],$[1]-O[1]),ht=($[1]-O[1])/rt,St=-($[0]-O[0])/rt;for(let vt of[.12,3.18]){let H=new te(a,C);H.scale.set(rt+2,.16,.16),H.position.set((O[0]+$[0])/2+ht*.98,vt,(O[1]+$[1])/2+St*.98),H.rotation.y=Math.atan2(-($[1]-O[1]),$[0]-O[0]),S.add(H)}});let L=new ge({color:"#ff6a2b",transparent:!0,opacity:.34,depthWrite:!1,side:2});gi.forEach((O,F)=>{let $=gi[(F+1)%6],rt=Math.hypot($[0]-O[0],$[1]-O[1]),ht=new te(l,L);ht.scale.set(rt+1.9,3.1,1),ht.position.set((O[0]+$[0])/2+($[1]-O[1])/rt*.95,1.65,(O[1]+$[1])/2-($[0]-O[0])/rt*.95),ht.rotation.y=Math.atan2(-($[1]-O[1]),$[0]-O[0]),S.add(ht)}),S.visible=!1,s.userData.band=L,s.add(S),s.userData.ring=S;let U=new te(new wn(2*xn+1.4,Re-8.4,2*vn+1.4),new ge);U.position.y=(Re+8.4)/2,U.visible=!1,s.add(U),s.userData.pick=U,U.userData={y0:8.4,y1:Re}}return s}function Hi(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new ye,c=0;for(let h=0;h<i.length;++h){let f=i[h],p=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let u in f.attributes){if(!n.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+u+'" attribute exists among all geometries, or in none of them.'),null;r[u]===void 0&&(r[u]=[]),r[u].push(f.attributes[u]),p++}if(p!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let u in f.morphAttributes){if(!s.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[u]===void 0&&(o[u]=[]),o[u].push(f.morphAttributes[u])}if(t){let u;if(e)u=f.index.count;else if(f.attributes.position!==void 0)u=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,u,h),c+=u}}if(e){let h=0,f=[];for(let p=0;p<i.length;++p){let u=i[p].index;for(let g=0;g<u.count;++g)f.push(u.getX(g)+h);h+=i[p].attributes.position.count}l.setIndex(f)}for(let h in r){let f=Cu(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(let h in o){let f=o[h][0].length;if(f===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let p=0;p<f;++p){let u=[];for(let v=0;v<o[h].length;++v)u.push(o[h][v][p]);let g=Cu(u);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function Cu(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new Me(o,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let f=l/e;for(let p=0,u=h.count;p<u;p++)for(let g=0;g<e;g++){let v=h.getComponent(p,g);a.setComponent(p+f,g,v)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var dr=(i,t)=>{i=i.index?i.toNonIndexed():i;let e=new Ht(t),n=i.attributes.position.count,s=new Float32Array(n*3);for(let r=0;r<n;r++)e.toArray(s,r*3);return i.setAttribute("color",new Me(s,3)),i},ln=(i,t,e,n,s,r,o)=>dr(new wn(i,t,e).translate(n,s,r),o),xx=130;function _c(){let i={uK:{value:1},uSun:{value:new B(-.75,.1,-.6).normalize()},uT:{value:0}},t=new dn({uniforms:i,side:Ve,depthWrite:!1,fog:!1,vertexShader:"varying vec3 d;void main(){d=position;vec4 p=projectionMatrix*mat4(mat3(modelViewMatrix))*vec4(position,1.);gl_Position=p.xyww;}",fragmentShader:`varying vec3 d;uniform float uK,uT;uniform vec3 uSun;${wu}
  void main(){vec3 v=normalize(d);float h=max(v.y,0.),s=max(dot(normalize(vec3(v.x,v.y*.6,v.z)),uSun),0.);
   vec3 day=mix(vec3(.74,.86,.96),vec3(.13,.38,.72),pow(h,.6));day+=vec3(1.,.86,.66)*(pow(s,18.)*.35+pow(s,3.)*.08);
   vec3 ev=mix(vec3(.84,.50,.34),vec3(.33,.36,.48),smoothstep(0.,.12,h));ev=mix(ev,vec3(.052,.085,.18),smoothstep(.08,.55,h));ev+=vec3(1.,.48,.18)*pow(s,6.)*.5*(1.-smoothstep(0.,.4,h));ev=mix(ev,ev*vec3(.62,.72,1.),(1.-s)*.7);
   vec3 c=mix(day,ev,uK);vec2 p=v.xz/(h+.2);float cl=fbm(p*vec2(.8,1.9)+3.);cl=smoothstep(.52,.85,cl)*smoothstep(.02,.2,h);
   vec3 cc=mix(vec3(1.),mix(vec3(.26,.25,.36),vec3(1.,.56,.38),pow(s,1.5)),uK);c=mix(c,cc,cl*mix(.6,.5,uK));
   vec2 g=floor(v.xz/(h+.4)*260.);c+=step(.9978,h21(g))*smoothstep(.35,.75,h)*uK*(1.-cl)*.7;
   gl_FragColor=vec4(c,1.);
   #include <tonemapping_fragment>
   #include <colorspace_fragment>
  }`}),e=new te(new Mo(1,40,24),t);return e.frustumCulled=!1,e.renderOrder=-10,e.userData.u=i,e}function vx(){let i=gn(3);return Ue(256,256,(t,e)=>{t.clearRect(0,0,e,e);for(let n=0;n<210;n++){let s=i()*6.283,r=Math.sqrt(i())*108,o=e/2+Math.cos(s)*r,a=e/2+Math.sin(s)*r,l=7+i()*8,c=170+i()*85|0;t.save(),t.translate(o,a),t.rotate(i()*6.3),t.fillStyle=`rgb(${c},${c},${c})`,t.beginPath(),t.ellipse(0,0,l,l*.52,0,0,7),t.fill(),t.restore()}})}function zo(i,t,e,n,s){let r=gn(i),o=[],a=new Ht(s);for(let l=0;l<t;l++){let c=1-2*(l+.5)/t,h=l*2.39996,f=Math.sqrt(1-c*c),p=.55+.45*Math.cbrt(r()),u=new B(Math.cos(h)*f,c,Math.sin(h)*f),g=u.clone().multiply(new B(e,e*1.18,e)).multiplyScalar(p).add(new B(0,n,0)),v=new an(e*1.15,e*1.15);v.rotateZ(r()*6.3);let d=new De;d.position.copy(g),d.lookAt(g.clone().add(u).add(new B(r()-.5,r()-.5,r()-.5))),d.updateMatrix(),v.applyMatrix4(d.matrix);let _=v.attributes.normal,w=v.attributes.position,M=new Float32Array(12);for(let y=0;y<4;y++){let z=new B(w.getX(y),w.getY(y)-n,w.getZ(y)),P=.62+.38*Math.min(1,Math.max(0,(z.y/e+1.1)/2))*p*1.25;z.normalize(),_.setXYZ(y,z.x,z.y*.8+.35,z.z),M[y*3]=a.r*P,M[y*3+1]=a.g*P,M[y*3+2]=a.b*P}v.setAttribute("color",new Me(M,3)),o.push(v.toNonIndexed())}return Hi(o)}function Pu(i,t,e){let n=gn(77),s=gn(12),r=new Le;i.add(r);let o=[],a={t:{value:0}},l=new Le;r.add(l);let c=[-168,-72,72,168,264,-264],h=[-168,-68,58,168,264,-264],f={value:e},p=pe("#ffffff",{roughness:1});p.onBeforeCompile=k=>{k.uniforms.uNz=Fo(),k.uniforms.uAO=f,k.vertexShader=k.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW;`).replace("#include <project_vertex>",`#include <project_vertex>
vW=(modelMatrix*vec4(transformed,1.)).xyz;`),k.fragmentShader=k.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW;uniform sampler2D uAO;
`+Oo).replace("#include <color_fragment>",`#include <color_fragment>
    {vec2 p=vW.xz;float n=fbm(p*.35),f=fbm(p*3.);vec3 c=mix(vec3(.30,.35,.22),vec3(.40,.44,.29),n)*(.86+f*.28);float ed=1e3;float lane=0.;
     ${c.map(W=>`{float a=abs(p.x- ${W.toFixed(1)});if(a<ed)ed=a;lane=max(lane,smoothstep(.14,.08,a)*step(.5,fract(p.y/9.)));}`).join("")}
     ${h.map(W=>`{float a=abs(p.y- ${W.toFixed(1)});if(a<ed)ed=a;lane=max(lane,smoothstep(.14,.08,a)*step(.5,fract(p.x/9.)));}`).join("")}
     vec2 tl=abs(fract(p/1.2)-.5);float jt=smoothstep(.46,.49,max(tl.x,tl.y));float dk=1.-smoothstep(150.,420.,length(p));
     float side=smoothstep(10.2,10.,ed);c=mix(c,vec3(.62,.60,.56)*(.92+f*.14)*(1.-jt*.16*dk),side);c=mix(c,vec3(.27,.275,.285)*(.92+f*.16),smoothstep(6.6,6.5,ed));
     if(ed<6.5)c=mix(c,vec3(.85),lane*.7);if(ed>6.5&&ed<6.75)c=vec3(.7);
     float site=step(abs(p.x),60.)*step(abs(p.y+4.),50.);float el=length((p-vec2(0.,14.))*vec2(1.,1.25));float path=smoothstep(.3,.0,abs(el-20.)-2.2);path=max(path,smoothstep(.2,0.,abs(p.x)-3.2));path=max(path,smoothstep(.2,.0,abs(p.y-41.)-3.));path=max(path,smoothstep(.2,.0,length(p-vec2(0.,-26.))-12.));
     path=max(path,smoothstep(.2,0.,max(abs(abs(p.x)-27.)-23.,abs(p.y+4.)-24.)));
     vec2 q=mat2(.707,-.707,.707,.707)*p;vec2 tq=abs(fract(q/vec2(1.6,.8))-.5);float jq=smoothstep(.455,.49,max(tq.x,tq.y));float band=step(.86,fract((el-17.8)/4.4));
     c=mix(c,mix(vec3(.66,.61,.54),vec3(.50,.34,.25),band*step(abs(el-20.),2.2)*.6)*(.92+f*.16)*(1.-jq*.2*dk),site*clamp(path,0.,1.));
     vec2 a=p/${(xx*2).toFixed(1)}+.5;if(a.x>0.&&a.x<1.&&a.y>0.&&a.y<1.){float o=texture2D(uAO,a).r;vec2 e=smoothstep(vec2(0.),vec2(.06),a)*smoothstep(vec2(0.),vec2(.06),1.-a);c*=mix(1.,.18+.82*o,e.x*e.y);}
     diffuseColor.rgb=c;}`)};let u=new te(new an(6e3,6e3),p);u.rotation.x=-Math.PI/2,u.receiveShadow=!0,r.add(u);let g={value:1},v=pe("#ffffff",{roughness:.9});v.onBeforeCompile=k=>{k.uniforms.uN=g,k.vertexShader=k.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vD;varying vec2 vF;varying float vS;`).replace("#include <project_vertex>",`#include <project_vertex>
{vec3 sc=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz));vec3 q=position*sc;vF=vec2(abs(normal.x)>.5?q.z:q.x,q.y+sc.y*.5);vD=vec3(abs(normal.x)>.5?sc.z:sc.x,sc.y,abs(normal.y));vS=instanceMatrix[3].x*.13+instanceMatrix[3].z*.31+normal.x*3.+normal.z*7.;}`),k.fragmentShader=k.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vD;varying vec2 vF;varying float vS;uniform float uN;float wl;vec3 wc;float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}`).replace("#include <color_fragment>",`#include <color_fragment>
     wl=0.;if(vD.z<.5&&vD.y>3.){vec2 g=vec2(max(1.,floor(vD.x/3.2)),max(1.,floor(vD.y/3.2)));vec2 u=vec2(vF.x/vD.x+.5,vF.y/vD.y)*g;vec2 i=floor(u),f=fract(u);float r=h21(i+floor(vS*10.));vec2 fw=fwidth(u);float fd=1.-smoothstep(.25,.7,max(fw.x,fw.y));float ww=r>.7?.34:.2;
      vec2 e=smoothstep(fw,-fw,abs(f-vec2(.5,.53))-vec2(ww,.3));float win=e.x*e.y*fd;diffuseColor.rgb*=1.-win*mix(.34,.72,uN);diffuseColor.rgb*=1.-.1*fd*smoothstep(.07,.03,f.y);diffuseColor.rgb*=mix(.72,1.,smoothstep(0.,9.,vF.y));
      float r2=h21(i*1.7+floor(vS*7.));wl=(e.x*e.y*fd+(1.-fd)*.16)*step(.62,mix(1.,r2,fd))*(.45+.55*r);wc=mix(vec3(1.,.6,.3),vec3(1.,.86,.66),r);}`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance+=wc*wl*uN*.95;`)};let d=new wn(1,1,1),_=new be(d,v),w=new be(d,v,{cast:!1}),M=["#f2eee7","#ebe6dd","#f5f2ec","#e4dfd6","#efe8dd"].map(k=>new Ht(k)),y=new jn(new mn([[-3.9,0],[3.9,0],[0,2.3]].map(k=>new gt(...k))),{depth:9.4,bevelEnabled:!1}).translate(0,0,-4.7).rotateY(Math.PI/2).translate(0,3.3,0),z=new be(Hi([ln(9,3.4,7,0,1.7,0,"#efeae1"),dr(y,"#cbb9a8"),ln(1.2,1.1,.1,-2.2,1.8,3.5,"#a9a49c"),ln(1.2,1.1,.1,2.4,1.8,3.5,"#a9a49c"),ln(1,2.1,.1,0,1.1,3.5,"#8f7a68")].map(k=>(k.deleteAttribute("uv"),k))),pe("#ffffff",{vertexColors:!0})),P=new ge({color:"#ffcf96"}),T=new be(Hi([ln(1.1,1,.06,-2.2,1.8,3.56,"#fff"),ln(1.1,1,.06,2.4,1.8,3.56,"#fff")]),P,{cast:!1,recv:!1}),A=vx(),x=pe("#ffffff",{map:A,alphaTest:.42,vertexColors:!0,side:2,roughness:1});x.onBeforeCompile=k=>{k.uniforms.uT=a.t,k.vertexShader=`uniform float uT;
`+k.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
{float k=max(position.y-2.,0.)*.014;float ph=instanceMatrix[3].x*.3+instanceMatrix[3].z*.2;transformed.x+=sin(uT*1.1+ph+position.y)*k;transformed.z+=cos(uT*.9+ph)*k;}`),k.fragmentShader=k.fragmentShader.replace("#include <normal_fragment_begin>","vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;float faceDirection=1.;")};let m=t?20:30,b=[zo(4,m,2.1,5.1,"#8b9c66"),zo(19,m,1.9,5.6,"#77905f"),zo(31,m,1.9,4.7,"#e8bfb9")].map(k=>new be(k,x)),D=new be(new Ss(.09,.17,4.2,6).translate(0,2.1,0),pe("#6d5a4a")),S=new be(new Es(1,1),pe("#8d9b73",{roughness:1}),{cast:!1}),C=(k,W,st,J)=>{let pt=J*(.9+s()*.25),Pt=J*(.9+s()*.35),Ft=s()*6.3,wt=new Ht().setScalar(.85+s()*.3);if(Math.hypot(W,st-20)>(t?85:120)){s()<.7&&S.add(W,3.6*J,st,2.2*pt,2.5*Pt,2.2*pt,Ft,wt);return}b[k].add(W,0,st,pt,Pt,pt,Ft,wt),D.add(W,0,st,pt,Pt,pt,Ft)},L=[...c,430,-430].sort((k,W)=>k-W),U=[...h,430,-430].sort((k,W)=>k-W);for(let k=0;k<L.length-1;k++)for(let W=0;W<U.length-1;W++){let st=L[k]+13,J=L[k+1]-13,pt=U[W]+13,Pt=U[W+1]-13,Ft=(st+J)/2,wt=(pt+Pt)/2;if(Math.abs(Ft)<30&&Math.abs(wt)<30)continue;let Kt=Math.abs(Ft)<30&&wt>50,Wt=Math.hypot(Ft,wt)<170;if(Kt){if(wt<150)for(let it=0;it<(t?22:46);it++){let ut=st+s()*(J-st),Tt=pt+s()*(Pt-pt)*.6;Math.abs(ut)>16&&C(s()*2|0,ut,Tt,.6+s()*.4)}continue}let ie=Wt?n()<.5?"low":"mid":n()<.15?"low":"mid",V=ie==="low"?5:3,It=ie==="low"?4:3;for(let it=0;it<V;it++)for(let ut=0;ut<It;ut++){let Tt=st+(it+.5)*(J-st)/V,At=pt+(ut+.5)*(Pt-pt)/It;if(ie==="low"){if(n()<.85){let Vt=[0,Math.PI/2,Math.PI,-Math.PI/2][n()*4|0],jt=.95+n()*.3;z.add(Tt,0,At,jt,jt,jt,Vt),T.add(Tt,0,At,jt,jt,jt,Vt)}C(n()*2|0,Tt+7.5,At+4+n()*3,.6+n()*.4)}else if((it+ut)%2===0||n()<.35){let Vt=Math.hypot(Tt,At)>230,jt=Vt&&n()<.25?32+n()*24:12.8+(n()*6|0)*3.2,xe=14+n()*13,Qt=12+n()*8,Ge=M[n()*5|0],tn=Wt?_:w;tn.add(Tt,jt/2,At,xe,jt,Qt,0,Ge),tn.add(Tt+xe*.12,jt+1.2,At,xe*.3,2.4,Qt*.35,0,Ge),n()<.5&&tn.add(Tt-xe*.3,jt*.36,At+Qt*.3,xe*.5,jt*.72,Qt*.8,0,Ge)}else for(let Vt=0;Vt<3;Vt++)C(n()*2|0,Tt+(n()-.5)*16,At+(n()-.5)*14,.7+n()*.5)}}for(let k=0;k<(t?420:900);k++){let W=n()*6.283,st=450+Math.pow(n(),.7)*1150,J=n()<.12?35+n()*45:9+n()*20;w.add(Math.cos(W)*st,J/2,Math.sin(W)*st,14+n()*26,J,12+n()*18,Math.PI/2*(n()*2|0),M[n()*5|0])}for(let k of[-68,58])for(let W=-250;W<250;W+=11)for(let st of[-1,1])[-168,-72,72,168].some(J=>Math.abs(W-J)<10)||k===58&&Math.abs(W)<(st<0?7:15)||n()<(t?.55:.9)&&C(1,W+n()*1.2,k+st*8.6,.62+n()*.12);for(let k of[-72,72])for(let W=-160;W<160;W+=12)for(let st of[-1,1])![-68,58].some(J=>Math.abs(W-J)<10)&&n()<.85&&C(1,k+st*8.6,W,.62+n()*.12);for(let k of[-1,1])for(let W=0;W<(t?12:24);W++)C(n()*2|0,k*(52+n()*9),-50+n()*94,.7+n()*.4);for(let k=0;k<(t?10:20);k++)C(n()*2|0,-46+n()*92,-44-n()*10,.75+n()*.4);for(let k=0;k<9;k++){let W=k/9*6.283+.3,st=Math.cos(W)*26,J=14+Math.sin(W)*21;Math.abs(st)>7&&J>12&&C(2,st,J,.66+n()*.18)}let O=new be(zo(8,14,1,0,"#83955f"),x);for(let k=0;k<(t?110:260);k++){let W=n()*6.283,st=(k%2?16.4:23.7)+(n()-.5)*1.2,J=Math.cos(W)*st,pt=14+Math.sin(W)*st/1.25;if(Math.abs(J)<4.4||pt<20&&Math.abs(J)>14)continue;let Pt=.32+n()*.25;O.add(J,Pt*.6,pt,Pt,Pt*.8,Pt,n()*6,new Ht(k%5?"#ffffff":"#f0c3b0"))}for(let k of[-1,1])for(let W=0;W<20;W++)O.add(k*(7+W*2.4),.45,46.3,1.1,.7,.8,n()*6);let F=ki(pe("#b98a5c"),2.5,.2),$=new be(d,F),rt=new be(d,pe("#3a3837",{metalness:.4,roughness:.5}));for(let k=0;k<10;k++){let W=.35+k*.27,st=Math.cos(W)*15,J=14+Math.sin(W)*12.2;if(Math.abs(st)<4)continue;let pt=-W+Math.PI/2,Pt=Math.cos(pt),Ft=Math.sin(pt);for(let wt of[-.18,.02,.22])$.add(st+Ft*wt,.48,J+Pt*wt,1.9,.06,.16,pt);for(let wt of[-.75,.75])rt.add(st+Pt*wt,.24,J-Ft*wt,.07,.48,.5,pt)}for(let k of[-1,1]){let W=k*15,st=33;for(let J of[-3,3])for(let pt of[-2,2])$.add(W+J,1.5,st+pt,.18,3,.18);for(let J of[-2,2])$.add(W,3.05,st+J,7.2,.22,.14);for(let J=0;J<17;J++)$.add(W-3.3+J*.41,3.26,st,.07,.18,5);$.add(W,.45,st,3,.1,1.2);for(let J of[-1.2,1.2])rt.add(W+J,.22,st,.1,.44,.9);for(let J of[-1.2,1.2])$.add(W,.4,st+J,2.8,.1,.4)}{for(let W=0;W<72;W++){let st=W/72*6.283;$.add(Math.cos(st)*7.4,3.9,-26+Math.sin(st)*7.4,4.2,.22,.1,-st)}for(let W=0;W<12;W++){let st=W/12*6.283+.13;for(let J of[5.5,9.2])rt.add(Math.cos(st)*J,1.9,-26+Math.sin(st)*J,.11,3.8,.11,-st)}for(let W of[5.4,9.35]){let st=new te(new bo(W,.1,6,72),rt.mat);st.rotation.x=Math.PI/2,st.position.set(0,3.74,-26),st.castShadow=!0,l.add(st)}}let ht=Hi([dr(new Ss(.05,.08,6,7).translate(0,3,0),"#3a3a3c"),ln(1.5,.07,.1,.7,6,0,"#3a3a3c")].map(k=>(k.deleteAttribute("uv"),k))),St=new be(ht,pe("#ffffff",{vertexColors:!0,metalness:.4,roughness:.5})),vt=new ge({color:"#ffd9a0"}),H=new be(d,vt,{cast:!1,recv:!1}),nt=Ue(128,128,(k,W)=>{let st=k.createRadialGradient(64,64,0,64,64,64);st.addColorStop(0,"rgba(255,205,140,.75)"),st.addColorStop(.4,"rgba(255,180,105,.24)"),st.addColorStop(1,"rgba(255,160,90,0)"),k.fillStyle=st,k.fillRect(0,0,W,W)}),ot=new ge({map:nt,transparent:!0,depthWrite:!1,blending:Qr}),j=new an(1,1).rotateX(-Math.PI/2),at=new be(j,ot,{cast:!1,recv:!1}),Rt=(k,W,st,J=1)=>{St.add(k,0,W,J,J,J,st);let pt=k+Math.cos(st)*1.35*J,Pt=W-Math.sin(st)*1.35*J;H.add(pt,5.95*J,Pt,.6*J,.05,.16*J,st),at.add(pt,.07,Pt,17*J,1,17*J)};for(let k of[-68,58,168])for(let W=-250;W<=250;W+=25)Rt(W,k+7.2,Math.PI/2);for(let k of[-168,-72,72,168])for(let W=-240;W<=240;W+=27)Rt(k+7.2,W,Math.PI);for(let k=0;k<8;k++){let W=.25+k*.38,st=Math.cos(W)*23,J=14+Math.sin(W)*18.4;Math.abs(st)>4&&Rt(st,J,Math.PI-W,.62)}r.userData.BN=_,[w,_,z,T,...b,D,S,O,$,rt,St,H,at].forEach(k=>k.build(r));let _t=new mn;[[-2.2,.35],[-2.25,.8],[-1.7,.95],[-1.05,1.45],[.55,1.46],[1.2,.98],[2.1,.82],[2.22,.35]].forEach((k,W)=>W?_t.lineTo(...k):_t.moveTo(...k));let bt=dr(new jn(_t,{depth:1.6,bevelSize:.08,bevelThickness:.1,bevelSegments:2}).translate(0,0,-.8),"#ffffff"),K=[[-1.4,.75],[1.4,.75],[-1.4,-.75],[1.4,-.75]].map(([k,W])=>dr(new Ss(.34,.34,.26,14).rotateX(Math.PI/2).translate(k,.34,W*1.12),"#141416")),xt=Hi([bt,...K,ln(1.5,.36,1.74,-.25,1.2,0,"#11161e"),ln(1.95,.3,1.5,-.28,1.22,0,"#11161e")].map(k=>(k.deleteAttribute("uv"),k))),N=t?16:30,Mt=new mi(xt,pe("#ffffff",{vertexColors:!0,metalness:.55,roughness:.28}),N),lt=new mi(Hi([ln(.08,.16,.36,2.27,.72,.6,"#fff2d8"),ln(.08,.16,.36,2.27,.72,-.6,"#fff2d8"),ln(.08,.14,.4,-2.3,.8,.6,"#ff2a12"),ln(.08,.14,.4,-2.3,.8,-.6,"#ff2a12")]),new ge({vertexColors:!0}),N),ft=new mi(j,ot,N);Mt.frustumCulled=lt.frustumCulled=ft.frustumCulled=!1,r.add(Mt,lt,ft);let yt=["#f1efeb","#3a3d42","#b9b6b0","#7d858c","#dedbd5","#5c4a40"],Ut=[];for(let k=0;k<N;k++){Mt.setColorAt(k,new Ht(yt[n()*6|0]));let W=n()<.6;Ut.push({ax:W,r:W?[58,58,-68,168][n()*4|0]:[-72,72,168,-168][n()*4|0],s:n()<.5?1:-1,p:n()*600,v:7+n()*6})}let mt=new De;o.push(k=>{for(let W=0;W<N;W++){let st=Ut[W],J=((st.p+st.v*k*st.s)%600+600)%600-300,pt=st.r+st.s*(st.ax?1:-1)*3.1;mt.position.set(st.ax?J:pt,.02,st.ax?pt:J),mt.rotation.y=st.ax?st.s>0?0:Math.PI:st.s>0?-Math.PI/2:Math.PI/2,mt.scale.setScalar(1),mt.updateMatrix(),Mt.setMatrixAt(W,mt.matrix),lt.setMatrixAt(W,mt.matrix),mt.translateX(7),mt.position.y=.1,mt.scale.set(12,1,5),mt.updateMatrix(),ft.setMatrixAt(W,mt.matrix)}Mt.instanceMatrix.needsUpdate=lt.instanceMatrix.needsUpdate=ft.instanceMatrix.needsUpdate=!0});let I=t?260:520,E=26,X=new an(1,1,I,E),ct=X.attributes.position,dt=(k,W)=>{let st=Math.sin(k*127.1+W*311.7)*43758.5453;return st-Math.floor(st)},Q=(k,W)=>{let st=Math.floor(k),J=Math.floor(W),pt=k-st,Pt=W-J;return pt=pt*pt*(3-2*pt),Pt=Pt*Pt*(3-2*Pt),(dt(st,J)*(1-pt)+dt(st+1,J)*pt)*(1-Pt)+(dt(st,J+1)*(1-pt)+dt(st+1,J+1)*pt)*Pt};for(let k=0;k<=E;k++)for(let W=0;W<=I;W++){let st=W/I*6.28318,J=k/E,pt=1750+J*1500,Pt=Math.cos(st)*pt,Ft=Math.sin(st)*pt,wt=0,Kt=1,Wt=.0021;for(let V=0;V<6;V++)wt+=Kt*Math.pow(1-Math.abs(Q(Pt*Wt+50,Ft*Wt+90)*2-1),1.7),Kt*=.47,Wt*=2.1;let ie=Math.pow(Math.sin(Math.min(J*1.25,1)*Math.PI/2),1.4)*(.8+.35*Math.cos(st-1.2)*Math.cos(st-1.2));ct.setXYZ(k*(I+1)+W,Pt,wt*265*ie-30,Ft)}X.computeVertexNormals();let Ct=pe("#ffffff",{side:2,roughness:1,fog:!0});return Ct.onBeforeCompile=k=>{k.uniforms.uNz=Fo(),k.vertexShader=k.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vM;varying vec3 vN2;`).replace("#include <project_vertex>",`#include <project_vertex>
vM=transformed;vN2=normal;`),k.fragmentShader=k.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vM;varying vec3 vN2;
`+Oo).replace("#include <color_fragment>",`#include <color_fragment>
{float n=fbm(vM.xz*.02);vec3 rk=mix(vec3(.2,.23,.28),vec3(.3,.31,.34),n);rk=mix(vec3(.2,.25,.2),rk,smoothstep(60.,190.,vM.y+n*70.));float sn=smoothstep(215.,300.,vM.y+n*110.-60.)*smoothstep(.25,.6,abs(vN2.y)+n*.25);diffuseColor.rgb=mix(rk,vec3(.86,.89,.95),sn);}`)},r.add(new te(X,Ct)),a.set=k=>{g.value=k,P.color.set("#ffc98c").multiplyScalar(k>.02?.3+k*.9:.35),P.visible=k>.05,vt.color.set("#ffe0b0").multiplyScalar(.6+k*1.8),ot.opacity=k*.7,ot.visible=k>.02},{group:r,night:a,uAO:f,update:k=>{a.t.value=k,o.forEach(W=>W(k))}}}qt.tonemapping_pars_fragment=qt.tonemapping_pars_fragment.replace("vec3 CustomToneMapping( vec3 color ) { return color; }","vec3 CustomToneMapping(vec3 color){vec3 c=AgXToneMapping(color);c=pow(max(c,vec3(0.)),vec3(1.24))*1.13;float l=dot(c,vec3(.2126,.7152,.0722));return clamp(mix(vec3(l),c,1.06),0.,1.);}");var Qn=Math.min(innerWidth,innerHeight)<600||/Mobi|Android/i.test(navigator.userAgent),Z={mobile:Qn,time:0,T:{}},Iu=()=>new Promise(i=>setTimeout(i,0));async function Lu(i,t,e){let n=Z.r=new ho({canvas:i,antialias:!0,powerPreference:"high-performance"});n.setPixelRatio(Math.min(devicePixelRatio,Qn?1.5:1.25)),n.toneMapping=Ts,n.localClippingEnabled=!0,n.shadowMap.enabled=!0,n.shadowMap.type=ec,n.shadowMap.autoUpdate=!1;let s=Z.scene=new Tn;s.fog=new uo("#5a4256",240,3600),Z.sky=_c(),Z.skyS=new Tn,Z.skyS.add(Z.sky),Z.skyRT=new di(Qn?512:1024,{type:Un}),Z.skyC=new fi(.1,10,Z.skyRT),s.background=Z.skyRT.texture;let r=new Eo().load(t.ground,()=>{Z.dirty=1});r.colorSpace=Ke,r.flipY=!1,Z.city=Pu(s,Qn,r),await Iu();let o=Uint8Array.from(atob(t.tower),f=>f.charCodeAt(0));for(let[f,p,u]of[["a",1,11],["b",-1,29]]){let g=new qe(new B(0,-1,0),999),v=new Le,d=Ru(g,u,o);d.scale.x=p,v.add(d),v.position.set(27*p,0,-6),v.rotation.y=p*(Math.PI/4-.09),s.add(v),v.updateMatrixWorld(!0),Z.T[f]={k:f,x:p,g:v,t:d,clip:g,u:d.userData,cut:999,to:999},await Iu()}let a=Z.sun=new ur("#fff",2);a.castShadow=!0,a.shadow.mapSize.setScalar(Qn?1536:2048);let l=a.shadow.camera;l.left=l.bottom=-95,l.right=l.top=95,l.near=10,l.far=460,a.shadow.bias=-6e-4,a.shadow.normalBias=.35,a.shadow.radius=2,s.add(a,a.target),Z.fill=new ur("#8fa6ff",.4),Z.fill.position.set(-.35,.5,1),s.add(Z.fill),Z.hemi=new To("#fff","#444",1),s.add(Z.hemi);let c=Z.cam=new Be(32,1,1,9e3);c.position.set(4,17,172);let h=Z.orbit=new No(c,i);h.target.set(0,33,0),h.enableDamping=!0,h.dampingFactor=.06,h.enablePan=!1,h.rotateSpeed=.5,Z.pm=new bs(n),Z.shift={x:0,y:0,tx:0,ty:0},xc(e,!0)}function xc(i,t){Z.time=i;let e=Z.sky.userData.u;e.uK.value=i;let n=new B(re(.841,-.78,i),re(.5,.26,i),re(.197,.35,i)).normalize();e.uSun.value.set(re(.841,-.8,i),re(.5,.05,i),re(.197,-.55,i)).normalize(),Z.sun.position.copy(n).multiplyScalar(210),Z.sun.color.set("#fff0d8").lerp(new Ht("#ffb48a"),i),Z.sun.intensity=re(3.3,.75,i),Z.fill.intensity=re(.25,.35,i),Z.fill.color.set("#dfe9ff").lerp(new Ht("#8fa6ff"),i),Z.hemi.color.set("#d5e4f5").lerp(new Ht("#8ba0c8"),i),Z.hemi.groundColor.set("#b8ab98").lerp(new Ht("#4a4240"),i),Z.hemi.intensity=re(1.65,.7,i),Z.scene.fog.color.set("#cddbe4").lerp(new Ht("#4d566f"),i),Z.city.night.set(i);for(let s in Z.T){let r=Z.T[s].u;for(let o of r.glow)o.color.setScalar(re(.55,1.5,i));for(let o of r.lit)o.emissiveIntensity=re(.1,1.45,i)}if(Z.expo=re(.92,1.05,i),Z.r.shadowMap.needsUpdate=!0,Z.skyC.update(Z.r,Z.skyS),Z.dirty=1,t){let s=new Tn,r=_c();r.userData.u.uK.value=i,r.userData.u.uSun.value.copy(e.uSun.value),r.material.toneMapped=!1,s.add(r);let o=new te(new vo(50,24),new ge({color:i>.5?"#2a2a30":"#8f8a80"}));o.rotation.x=-Math.PI/2,o.position.y=-2,s.add(o);let a=Z.pm.fromScene(s,.01,.1,100);Z.env?.dispose(),Z.env=a,Z.scene.environment=a.texture,Z.scene.environmentIntensity=re(.5,.7,i)}}function ko(){let i=innerWidth,t=innerHeight;Z.r.setSize(i,t,!1),Z.w=i,Z.h=t,Z.cam.aspect=i/t,Z.dirty=1}function Ho(i){let t=Z.shift;t.x+=(t.tx-t.x)*.08,t.y+=(t.ty-t.y)*.08,i.setViewOffset(Z.w,Z.h,-t.x*Z.w,-t.y*Z.h,Z.w,Z.h),i.aspect=Z.w/Z.h,i.updateProjectionMatrix()}function vc(i,t,e=Z.expo,n=Ts){Z.r.toneMapping=n,Z.r.toneMappingExposure=e,Z.r.render(i,t)}var Rn=(i,t,e)=>n=>i+(n-t)*e,Du={1:[Rn(-9.7,52,.02578),Rn(-12.4,131,.026246719160104987)],2:[Rn(.98,1077,.01827),Rn(-7.05,129,.018656716417910446)],3:[Rn(.98,69,.01826),Rn(-.5,725,.018656716417910446)],4:[Rn(12.5,1808,.022573363431151242),i=>i<=664?2.35:i<730?3.436343115124153-(730-i)*.0166:6.1+(i-848)/44.3],5:[Rn(-1.78,500,.02),Rn(2.35,1273,.02028397565922921)],6:[Rn(-13.5,1172,.025),Rn(-.45,1257,.024691358024691357)],0:[i=>i,i=>i]},Ls=(i,t,e)=>[Du[i][0](t),Du[i][1](e)],pr=(i,t)=>{let[e,n]=Ls(i,t[0],t[1]),[s,r]=Ls(i,t[2],t[3]);return[e,n,s,r]},Uu={0:[["hall","Лифтовой холл","","stone",[[-1.2,-4.87,.72,2.07],[-6.05,.3,-1.2,2.07]],[-.2,1.3],[-.3,1.35,-4.5]]],1:[["living","Гостиная","32,18 м²","oak",[[52,131,273,325],[273,273,364,325]],[250,300],[95,1.1,165]],["kitchen","Кухня","19,40 м²","oak",[[279,131,496,267]],[478,250],[330,1.05,170]],["bed","Спальня","14,24 м²","oak",[[501,131,643,267]],[610,256],[530,.85,175]],["bed2","Мастер-спальня","24,97 м²","oak",[[763,131,861,325],[650,272,763,325],[861,131,946,178]],[775,310],[850,1,175]],["ward","Гардеробная","4,73 м²","oak",[[650,131,757,178]],[738,144],[655,1.2,168]],["loggia","Лоджия","3,46 м²","stone",[[867,186,946,325]],[880,300],[946,1.3,215]],["bath","Ванная","3,66 м²","tile",[[674,204,757,267]],[718,256],[690,.8,215]],["bath2","Ванная вторая","5,40 м²","tile",[[530,330,622,406]],[545,340],[605,.7,392]],["wc","Санузел","","tile",[[478,330,524,396]],[492,340],[508,.7,390]],["hall","Холл","15,67 м²","oak",[[374,272,642,325],[388,325,470,408]],[428,394],[440,1.35,270]]],2:[["living","Кухня-гостиная","20,69 м²","oak",[[1331,305,1708,470]],[1345,322],[1640,1,420]],["bed","Спальня","21,65 м²","oak",[[1331,129,1697,295]],[1372,272],[1530,.9,165]],["loggia","Лоджия","2,76 м²","stone",[[1703,129,1754,285]],[1722,190],[1754,1.35,160]],["ward","Гардеробная","2,70 м²","oak",[[1090,367,1164,470]],[1142,376],[1120,1.1,470]],["bath","Ванная","4,15 м²","tile",[[1173,367,1290,470]],[1200,378],[1270,.7,455]],["hall","Холл","10,46 м²","oak",[[1077,237,1322,358]],[1092,312],[1310,1.3,290]]],3:[["living","Кухня-гостиная","22,44 м²","oak",[[323,889,700,1067]],[338,905],[600,1,1010]],["bed","Спальня","11,66 м²","oak",[[415,725,628,882]],[428,762],[560,.8,850]],["loggia","Лоджия","3,50 м²","stone",[[633,725,700,882]],[650,745],[700,1.35,840]],["bath","Ванная","4,67 м²","tile",[[204,908,299,1050]],[284,918],[230,.7,1030]],["hall","Холл","17,44 м²","oak",[[69,725,204,856],[204,725,299,899],[299,725,407,880]],[85,790],[400,1.3,790]]],4:[["living","Кухня-гостиная","31,11 м²","oak",[[1508,848,1749,1072],[1749,951,1808,1072]],[1560,866],[1745,1,1040]],["bed","Мастер-спальня","13,68 м²","oak",[[1184,914,1352,1072]],[1338,928],[1200,.8,1030]],["bed2","Спальня","10,30 м²","oak",[[1359,914,1486,1072]],[1472,930],[1385,.8,1030]],["loggia","Лоджия","2,66 м²","stone",[[1754,848,1808,944]],[1768,930],[1808,1.35,862]],["bath","Ванная","4,68 м²","tile",[[1199,736,1298,824]],[1288,808],[1215,.7,750]],["wc","Душевая","3,12 м²","tile",[[1199,834,1298,905]],[1262,896],[1225,1,850]],["hall","Холл","16,83 м²","oak",[[1186,664,1385,729],[1303,729,1385,848],[1303,848,1493,908]],[1330,690],[1345,1.25,900]]],5:[["living","Гостиная","23,11 м² с кухней","oak",[[330,1475,500,1722]],[346,1490],[440,1.05,1690]],["kitchen","Кухня","23,11 м² с гостиной","oak",[[351,1365,480,1453],[351,1453,425,1475]],[362,1462],[430,1.15,1368]],["bed","Спальня","14,57 м²","oak",[[176,1475,322,1713]],[306,1488],[205,.9,1640]],["loggia","Лоджия","2,75 м²","stone",[[176,1720,322,1763]],[302,1742],[230,1.3,1775]],["bath","Ванная","4,62 м²","tile",[[351,1273,480,1358]],[364,1336],[455,.7,1290]],["hall","Холл","6,38 м²","oak",[[267,1273,344,1467]],[318,1288],[300,1.3,1467]]],6:[["living","Гостиная","16,71 м²","oak",[[1203,1358,1369,1524]],[1354,1376],[1225,1,1500]],["kitchen","Кухня","9,52 м²","oak",[[1203,1257,1368,1351]],[1326,1338],[1228,1.1,1275]],["bed","Спальня","24,08 м²","oak",[[1247,1532,1373,1768],[1172,1640,1247,1768]],[1190,1752],[1350,.8,1600]],["loggia","Лоджия","4,60 м²","stone",[[1172,1532,1242,1634]],[1228,1620],[1172,1.35,1560]],["bath","Ванная","4,11 м²","tile",[[1377,1407,1449,1497]],[1399,1416],[1425,.7,1490]],["hall","Холл","6,34 м²","oak",[[1377,1267,1449,1399]],[1434,1312],[1385,1.2,1390]]]},Vo=[[-5.9,-6.4,-3.35,0,"stair"],[-3.1,-4.6,-1.45,-2.75,"lift"],[-3.1,-2.5,-1.45,-.65,"lift"],[-9.5,-6.7,-6.2,-1.15,"tech"]],yx={1:[[279,180,300,238],[650,178,674,267]],2:[[1331,435,1405,470]],3:[[299,725,323,759],[597,889,679,922]],6:[[1314,1257,1368,1281]]},Nu={0:[[-.42,-5.2,.46,-4.8,1],[.7,-4.1,1,-3.17,1],[.7,.25,1,1.18,1],[-.66,2,.24,2.4,1],[-5.86,2,-4.98,2.4,1],[-6.6,.42,-6,1.32,1]],1:[[364,281,374,320],[423,267,453,272],[597,267,627,272],[642,281,650,316],[710,267,742,272],[861,288,867,322],[481,325,509,330],[562,325,591,330]],2:[[1322,243,1331,290],[1322,311,1331,356],[1122,358,1161,367],[1185,358,1227,367],[1697,133,1703,177]],3:[[407,737,415,785],[347,880,397,889],[244,899,284,908],[628,727,633,770]],4:[[1298,767,1303,804],[1241,905,1277,914],[1310,908,1350,914],[1446,908,1484,914],[1493,853,1508,898],[1749,905,1754,942]],5:[[344,1308,351,1350],[344,1412,351,1453],[275,1467,317,1475],[284,1713,319,1720]],6:[[1310,1351,1346,1358],[1383,1399,1417,1407],[1319,1524,1355,1532],[1242,1600,1247,1633]]},Fu={1:[[757,146,763,178]],6:[[1369,1360,1377,1398]]},Ou={1:[[160,110,224,131,.35,2.65],[286,110,348,131,.75,2.65],[409,110,471,131,.75,2.65],[536,110,613,131,.35,2.65],[679,110,750,131,.75,2.65],[822,110,900,131,.35,2.65],[30,150,52,210,.35,2.65],[30,240,52,302,.35,2.65],[946,196,970,315,.35,2.65],[861,188,867,284,.35,2.5]],2:[[1754,135,1785,268,.35,2.65],[1697,181,1703,285,.35,2.5],[1708,310,1725,465,.04,2.82]],3:[[700,729,715,878,.35,2.65],[628,774,633,878,.35,2.5],[700,894,715,1062,.04,2.82]],4:[[1808,853,1825,940,.35,2.65],[1749,852,1754,901,.35,2.5],[1808,956,1825,1066,.04,2.82],[1190,1072,1348,1085,.04,2.82],[1364,1072,1482,1085,.04,2.82],[1513,1072,1803,1085,.04,2.82]],5:[[186,1713,281,1720,.35,2.5],[190,1763,312,1790,.8,2.65],[346,1722,496,1735,.04,2.82]],6:[[1180,1276,1203,1346,.75,2.65],[1180,1395,1203,1495,.35,2.65],[1150,1545,1172,1622,.35,2.65],[1150,1665,1172,1745,.35,2.65],[1262,1768,1352,1792,.35,2.65],[1242,1535,1247,1597,.35,2.5]]},Bu=[[-10.1,-12.8,13.75,-3.86],[-10.1,-3.86,12.72,2],[-13.12,-.85,12.72,6.35],[-13.92,5.97,-4.98,12.72],[-4.98,5.97,-1.6,11.62],[-1.8,5.9,12.72,11.32]],Mx=i=>i.reduce((t,[e,n,s,r])=>t+(s-e)*(r-n),0);function zu(){let i=[],t=[],e=[];for(let M in Uu)for(let[y,z,P,T,A,x,m]of Uu[M]){let b=Ls(M,m[0],m[2]);i.push({id:i.length,f:+M,k:y,n:z,a:P,fl:T,rects:A.map(D=>pr(M,D)),at:Ls(M,...x),look:[b[0],m[1],b[1]]}),i.at(-1).m2=Mx(i.at(-1).rects)}for(let M in Nu)for(let y of Nu[M])t.push({t:"door",f:+M,ent:y[4],r:pr(M,y),lo:0,hi:2.12});for(let M in Fu)for(let y of Fu[M])t.push({t:"open",f:+M,r:pr(M,y),lo:0,hi:2.6});for(let M in Ou)for(let y of Ou[M])t.push({t:"win",f:+M,r:pr(M,y),lo:y[4],hi:y[5]});let n=Object.entries(yx).flatMap(([M,y])=>y.map(z=>pr(M,z))),s=new Set,r=new Set,o=[...i.flatMap(M=>M.rects),...t.map(M=>M.r),...n,...Bu,...Vo];for(let M of o)s.add(+M[0].toFixed(3)),s.add(+M[2].toFixed(3)),r.add(+M[1].toFixed(3)),r.add(+M[3].toFixed(3));let a=[-15,...[...s].sort((M,y)=>M-y),15],l=[-14,...[...r].sort((M,y)=>M-y),14],c=a.length-1,h=l.length-1,f=new Array(c*h),p={k:"out",lo:-1,hi:9},u={k:"sol",lo:0,hi:0},g=(M,y,z)=>y>M[0]&&y<M[2]&&z>M[1]&&z<M[3],v=i.map(M=>({k:"room",room:M,lo:0,hi:3})),d=Vo.map(M=>({k:"void",v:M[4],lo:0,hi:3})),_=t.map(M=>({k:M.t,op:M,lo:M.lo,hi:M.hi}));for(let M=0;M<h;M++)for(let y=0;y<c;y++){let z=(a[y]+a[y+1])/2,P=(l[M]+l[M+1])/2,T=p;Bu.some(A=>g(A,z,P))&&(T=u,i.forEach((A,x)=>{A.rects.some(m=>g(m,z,P))&&(T=v[x])}),T===u&&Vo.forEach((A,x)=>{g(A,z,P)&&(T=d[x])}),T.k==="room"&&n.some(A=>g(A,z,P))&&(T=u),T===u&&t.forEach((A,x)=>{g(A.r,z,P)&&(T=_[x])})),f[M*c+y]=T}let w=(M,y)=>{let z=0,P=M.length-1;for(;P-z>1;){let T=z+P>>1;M[T]<=y?z=T:P=T}return z};return{rooms:i,ops:t,X:a,Z:l,nx:c,nz:h,G:f,cell:(M,y)=>M<=a[0]||M>=a[c]||y<=l[0]||y>=l[h]?p:f[w(l,y)*c+w(a,M)]}}function ku(i){let t=[],{X:e,Z:n,nx:s,nz:r,G:o}=i,a=(u,g)=>u<0||g<0||u>=s||g>=r?null:o[g*s+u],l=u=>u.k==="room"?u.room.fl==="tile"?"tile":u.room.f===0?"plaster":"wall":u.k==="out"?"ext":u.k==="void"?"conc":(u.k==="win","wall"),c=(u,g)=>{let v=Math.max(u.lo,-.02),d=Math.min(u.hi,u.k==="out"?3+.02:3);if(d<=v)return[];if(g.hi<=g.lo)return[[v,d]];let _=[];return g.lo>v+.001&&_.push([v,Math.min(g.lo,d)]),g.hi<d-.001&&_.push([Math.max(g.hi,v),d]),_},h=(u,g,v)=>{let d=null;for(let _=0;_<=u;_++){let w=_<u?g(_):null,M=w&&w.a&&w.b&&w.a!==w.b?c(w.b,w.a):[],y=M.length?M.flat().join()+l(w.b)+(w.b.room?.id??w.b.k)+(w.b.op?.r??""):"";d&&d.key!==y&&(v(d),d=null),y&&!d?d={key:y,s:M,b:w.b,i0:_,i1:_+1}:d&&(d.i1=_+1)}};for(let u=1;u<s;u++)for(let g of[-1,1])h(r,v=>({b:a(g>0?u:u-1,v),a:a(g>0?u-1:u,v)}),v=>v.s.forEach(([d,_])=>{let w=n[v.i0],M=n[v.i1];t.push(g>0?{m:l(v.b),room:v.b.room,o:[e[u],d,M],u:[0,0,w-M],v:[0,_-d,0],n:[1,0,0]}:{m:l(v.b),room:v.b.room,o:[e[u],d,w],u:[0,0,M-w],v:[0,_-d,0],n:[-1,0,0]})}));for(let u=1;u<r;u++)for(let g of[-1,1])h(s,v=>({b:a(v,g>0?u:u-1),a:a(v,g>0?u-1:u)}),v=>v.s.forEach(([d,_])=>{let w=e[v.i0],M=e[v.i1];t.push(g>0?{m:l(v.b),room:v.b.room,o:[w,d,n[u]],u:[M-w,0,0],v:[0,_-d,0],n:[0,0,1]}:{m:l(v.b),room:v.b.room,o:[M,d,n[u]],u:[w-M,0,0],v:[0,_-d,0],n:[0,0,-1]})}));let f=(u,g,v,d)=>t.push({m:u,...d,o:[g[0],v,g[3]],u:[g[2]-g[0],0,0],v:[0,0,g[1]-g[3]],n:[0,1,0]}),p=(u,g,v,d)=>t.push({m:u,...d,o:[g[0],v,g[1]],u:[g[2]-g[0],0,0],v:[0,0,g[3]-g[1]],n:[0,-1,0]});for(let u of i.rooms)for(let g of u.rects)f(u.fl==="tile"?"floorT":u.fl==="stone"?"floorS":"oak",g,0,{room:u,floor:1}),p("ceil",g,3,{room:u,ceil:1});for(let u of i.ops){if(u.t!=="win"){let g=u.r;f(u.ent?"floorS":"oak",g,.001,{floor:1})}else f("sill",u.r,u.lo);p("wall",u.r,u.hi)}for(let u of Vo)f(u[4]==="lift"?"dark":"conc",u,0);return t}function Hu(i){let{X:t,Z:e,nx:n,nz:s,G:r}=i,o=new Uint8Array(n*s),a=[],l=(c,h)=>!o[h*n+c]&&r[h*n+c].k==="sol";for(let c=0;c<s;c++)for(let h=0;h<n;h++)if(l(h,c)){let f=h;for(;f+1<n&&l(f+1,c);)f++;let p=c;t:for(;p+1<s;){for(let u=h;u<=f;u++)if(!l(u,p+1))break t;p++}for(let u=c;u<=p;u++)for(let g=h;g<=f;g++)o[u*n+g]=1;a.push([t[h],e[c],t[f+1],e[p+1]])}return a}var bx=i=>()=>{i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296};function Vu(i){let t={},e=[],n=[],s=bx(5),r=[0,0,0,1],o=0,a=m=>t[m]??={p:[],n:[],uv:[],i:[],f:[]},l=(m,b,D,S=0)=>{let C=Ls(m,b,D);o=m,r=[C[0],C[1],Math.sin(S),Math.cos(S)]},c=Math.PI,h=Math.PI/2,f=-Math.PI/2,p=0,u=(m,b)=>[r[0]+m*r[3]+b*r[2],r[1]-m*r[2]+b*r[3]],g=(m,b,D,S)=>{let C=a(m),L=C.p.length/3;for(let[U,O]of b){let[F,$,rt]=S?S(U):U,ht=S?S(O,1):O,St=u(F,rt),vt=ht[0]*r[3]+ht[2]*r[2],H=-ht[0]*r[2]+ht[2]*r[3];C.p.push(St[0],$,St[1]),C.n.push(vt,ht[1],H);let nt=Math.abs(ht[0]),ot=Math.abs(ht[1]),j=Math.abs(ht[2]);ot>nt&&ot>j?C.uv.push(F,rt):nt>j?C.uv.push(rt,$):C.uv.push(F,$)}for(let U of D)C.i.push(L+U);C.f.push([C.i.length,o])},v=(m,b,D)=>{let S=[];for(let L=0;L<=D;L++)S.push(D?-m+b*L/D:-m);let C=Math.max(0,Math.ceil((m-b)*2/.6)-1);for(let L=1;L<=C;L++)S.push(-m+b+(m-b)*2*L/(C+1));for(let L=D;L>=0;L--)S.push(D?m-b*L/D:m);return S},d=(m,b,D,S,C,L,U,O=.02,F={})=>{let $=[C/2,L/2,U/2];O=O<.0075?0:Math.min(O,...$.map(_t=>_t*.98));let rt=O?F.s??1:0,ht=[],St=[],vt=$.map(_t=>v(_t,O,rt));for(let _t=0;_t<3;_t++)for(let bt of[-1,1]){if(F.noB&&_t===1&&bt<0)continue;let K=(_t+1)%3,xt=(_t+2)%3,N=vt[K],Mt=vt[xt],lt=ht.length;for(let yt of Mt)for(let Ut of N){let mt=[0,0,0];mt[_t]=bt*$[_t],mt[K]=Ut,mt[xt]=yt;let I=[0,0,0],E=0;for(let X=0;X<3;X++){let ct=Math.min(Math.max(mt[X],-$[X]+O),$[X]-O);I[X]=mt[X]-ct,E+=I[X]*I[X],mt[X]=ct}E=Math.sqrt(E),E<1e-6&&(I[0]=I[1]=I[2]=0,I[_t]=bt,E=1);for(let X=0;X<3;X++)I[X]/=E,mt[X]+=I[X]*O;ht.push([mt,I])}let ft=N.length;for(let yt=0;yt<Mt.length-1;yt++)for(let Ut=0;Ut<ft-1;Ut++){let mt=lt+yt*ft+Ut;bt>0?St.push(mt,mt+1,mt+ft+1,mt,mt+ft+1,mt+ft):St.push(mt,mt+ft+1,mt+1,mt,mt+ft,mt+ft+1)}}let H=Math.cos(F.rx||0),nt=Math.sin(F.rx||0),ot=Math.cos(F.rz||0),j=Math.sin(F.rz||0),at=Math.cos(F.ry||0),Rt=Math.sin(F.ry||0);g(m,ht,St,([_t,bt,K],xt)=>([bt,K]=[bt*H-K*nt,bt*nt+K*H],[_t,bt]=[_t*ot-bt*j,_t*j+bt*ot],[_t,K]=[_t*at+K*Rt,-_t*Rt+K*at],xt?[_t,bt,K]:[_t+b,bt+D,K+S]))},_=(m,b,D,S,C,L=18,U={})=>{let O=[],F=[],$=C.length;for(let ot=0;ot<$;ot++){let[j,at]=C[ot],Rt=C[Math.max(ot-1,0)],_t=C[Math.min(ot+1,$-1)],bt=_t[1]-Rt[1],K=-(_t[0]-Rt[0]),xt=Math.hypot(bt,K)||1;bt/=xt,K/=xt;for(let N=0;N<=L;N++){let Mt=N/L*Math.PI*2,lt=Math.cos(Mt),ft=Math.sin(Mt);O.push([[j*lt*(U.sx||1),at,j*ft*(U.sz||1)],[bt*lt,K,bt*ft]])}}for(let ot=0;ot<$-1;ot++)for(let j=0;j<L;j++){let at=ot*(L+1)+j;F.push(at,at+L+1,at+1,at+1,at+L+1,at+L+2)}let rt=U.rx||0,ht=Math.cos(rt),St=Math.sin(rt),vt=U.rz||0,H=Math.cos(vt),nt=Math.sin(vt);g(m,O,F,([ot,j,at],Rt)=>([j,at]=[j*ht-at*St,j*St+at*ht],[ot,j]=[ot*H-j*nt,ot*nt+j*H],Rt?[ot,j,at]:[ot+b,j+D,at+S]))},w=(m,b,D,S,C,L,U,O=14,F)=>{let $=Math.min(.006,C*.3,L*.3+.001);_(m,b,D,S,[[0,-U/2],[L-$,-U/2],[L,-U/2+$],[C,U/2-$],[C-$,U/2],[0,U/2]].map(([rt,ht])=>[Math.max(rt,0),ht]),O,F)},M=(m,b,D,S,C,L,U=8,O=8)=>{let F=[],$=[];for(let St=0;St<=O;St++)for(let vt=0;vt<=U;vt++)F.push([[b-C/2+C*vt/U,D,S-L/2+L*St/O],[0,1,0]]);for(let St=0;St<O;St++)for(let vt=0;vt<U;vt++){let H=St*(U+1)+vt;$.push(H,H+U+1,H+1,H+1,H+U+1,H+U+2)}let rt=a(m),ht=rt.uv.length/2;g(m,F,$);for(let St=0;St<=O;St++)for(let vt=0;vt<=U;vt++)rt.uv[(ht+St*(U+1)+vt)*2]=vt/U,rt.uv[(ht+St*(U+1)+vt)*2+1]=1-St/O},y=(m,b,D,S)=>{let C=u(m,b),L=u(D,S);e.push([Math.min(C[0],L[0]),Math.min(C[1],L[1]),Math.max(C[0],L[0]),Math.max(C[1],L[1])])},z=(m,b,D,S,C=.1,L=0)=>{let U=u(m,D);n.push([U[0],b,U[1],S,C,L])},P=(m,b,D,S,C=.016)=>{for(let L of[-1,1])for(let U of[-1,1])w(m,L*b/2,S/2,U*D/2,C*1.3,C,S,8)},T={sofa(m=2.4,b="linen",D="brick",S="olive"){d(b,0,.25,.96/2,m,.26,.96,.06,{s:2}),d(b,0,.5,.12,m-.02,.52,.24,.09,{s:2});for(let O of[-1,1])d(b,O*(m/2-.1),.42,.96/2,.2,.36,.96,.08,{s:2});let L=m>2?3:2,U=(m-.42)/L;for(let O=0;O<L;O++){let F=-m/2+.21+U*(O+.5);d(b,F,.45,.58,U-.012,.17,.7,.06,{s:2}),d(b,F,.68,.31,U-.03,.42,.18,.08,{s:2,rx:-.2})}d(D,-m/2+.42,.68,.46,.44,.42,.13,.06,{s:2,rx:-.35,rz:.1}),d(S,m/2-.44,.66,.47,.4,.38,.13,.06,{s:2,rx:-.35,rz:-.14}),d("white",m/2-.72,.65,.5,.34,.32,.12,.05,{s:2,rx:-.4}),P("black",m-.2,.96-.2,.12);for(let O of[-1,1])w("black",O*(m/2-.1),.06,.96/2,.02,.016,.12,8);y(-m/2,0,m/2,.96)},arm(m="olive"){d(m,0,.36,.02,.6,.16,.62,.07,{s:2}),d(m,0,.62,-.3,.7,.52,.14,.07,{s:2,rx:-.18});for(let b of[-1,1])d(m,b*.34,.45,0,.09,.36,.62,.045,{s:2});for(let b of[-1,1])for(let D of[-1,1])w("walnut",b*.28,.14,D*.24,.02,.013,.28,8);y(-.36,-.36,.36,.36)},ctable(){_("stone",0,0,0,[[0,.34],[.44,.34],[.46,.355],[.46,.365],[.44,.38],[0,.38]],40),_("stone",0,0,0,[[.26,0],[.24,.02],[.1,.16],[.09,.34]],24),w("walnut",.5,.24,.34,.25,.25,.03,28),w("walnut",.5,.12,.34,.035,.14,.23,14),d("brick",-.1,.395,.02,.28,.03,.2,.006,{ry:.3}),d("white",-.09,.42,.02,.24,.022,.17,.005,{ry:.12}),T.vase(.16,.38,-.12,.7),y(-.46,-.46,.72,.56)},vase(m,b,D,S=1){_("white",m,b,D,[[0,0],[.055*S,0],[.085*S,.07*S],[.07*S,.17*S],[.03*S,.22*S],[.035*S,.25*S]],16);for(let C=0;C<7;C++){let L=C*.9,U=(.28+s()*.2)*S;_("leaf",m,b+.22*S,D,[[.003,0],[.004,U]],4,{rx:.25*Math.cos(L),rz:.25*Math.sin(L)})}for(let C=0;C<9;C++){let L=C*2.4,U=.09*S*(.4+s()),O=(.4+s()*.24)*S;A(m+Math.cos(L)*U,b+O,D+Math.sin(L)*U,.09*S,L,.5)}},dining(m=6,b=0){let D=m>4?1.8:1.4,S=.9;if(b){let L=r;r=[L[0],L[1],L[2]*0+L[3],-L[2]+0*L[3]],r[2]=L[3],r[3]=-L[2]}d("walnut",0,.735,0,D,.035,S,.016);for(let L of[-1,1])d("black",L*(D/2-.28),.36,0,.05,.7,.05,.01),d("black",L*(D/2-.28),.015,0,.07,.03,.66,.01),d("black",L*(D/2-.28),.705,0,.06,.02,.66,.008);let C=m>4?3:2;for(let L=0;L<C;L++)for(let U of[-1,1])T.chair((L-(C-1)/2)*(m>4?.56:.62),U*(S/2+.1),U>0?Math.PI:0);w("white",0,.765,0,.17,.12,.02,24),T.vase(0,.77,0,1);for(let L=0;L<C;L++)for(let U of[-1,1]){let O=(L-(C-1)/2)*(m>4?.56:.62);w("white",O,.759,U*.27,.125,.1,.01,20)}for(let L of[-1,1])T.pend(L*(m>4?.42:.3),1.72,0);y(-D/2-.05,-S/2-.32,D/2+.05,S/2+.32)},chair(m,b,D){let S={ry:D},C=Math.cos(D),L=Math.sin(D),U=(F,$)=>[m+F*C+$*L,b-F*L+$*C],O=U(0,0);d("brick",O[0],.455,O[1],.45,.06,.43,.028,S),O=U(0,-.2),d("brick",O[0],.73,O[1],.43,.3,.045,.02,{ry:D,rx:-.14*1});for(let F of[-.18,.18])for(let $ of[-.17,.17])O=U(F,$),w("black",O[0],.215,O[1],.011,.008,.43,6);for(let F of[-.17,.17])O=U(F,-.19),w("black",O[0],.55,O[1],.009,.009,.3,6)},pend(m,b,D,S=.13){w("black",m,(3+b+S)/2,D,.004,.004,3-b-S,5),_("brass",m,b,D,[[S,0],[S*.98,S*.35],[S*.75,S*.72],[S*.3,S*.95],[.01,S]],22),_("glow",m,b,D,[[0,.012],[S*.9,.012]],16),z(m,b-.02,D,5,.1)},bed(m=1.7,b="brick",D="walnut",S=2.1){d(D,0,.62,.035,m+1.3,.98,.05,.012);for(let C=0;C<5;C++)d("sand",(C-2)*(m/5),.86,.09,m/5-.012,.54,.08,.035,{s:2});d("walnut",0,.17,S/2+.08,m+.06,.16,S,.02),d("white",0,.38,S/2+.08,m,.26,S-.04,.08,{s:2}),d("linen",0,.5,S/2+.28,m+.05,.1,S-.55,.045,{s:2}),d(b,0,.53,S-.28,m+.08,.07,.52,.03,{s:2});for(let C of[-1,1])d("white",C*m*.24,.6,.36,m*.43,.16,.44,.075,{s:2,rx:-.55}),d(C>0?"olive":b,C*m*.2,.63,.54,.4,.13,.36,.055,{s:2,rx:-.75});y(-m/2-.05,0,m/2+.05,S+.12);for(let C of[-1,1]){let L=C*(m/2+.33);d("walnut",L,.3,.24,.46,.3,.38,.012),d("black",L,.3,.434,.3,.008,.008,.003),w("brass",L,.58,.2,.008,.008,.26,6),w("brass",L,.455,.2,.06,.065,.012,14),_("shade",L,.7,.2,[[.13,0],[.085,.17]],18),z(L,.78,.2,2.6,.06),y(L-.23,0,L+.23,.43)}},wardrobe(m=2.4,b=.55,D="cab",S=2.5){let C=Math.max(2,Math.round(m/.55)),L=m/C;d("black",0,.04,b/2-.02,m,.08,b-.06,.004);for(let U=0;U<C;U++){let O=-m/2+L*(U+.5);d(D,O,.08+(S-.08)/2,b/2,L-.005,S-.08,b,.005),d("brass",O+(U%2?-1:1)*(L/2-.045),1.1,b+.012,.012,.36,.016,.004)}y(-m/2,0,m/2,b)},kitchen(m=3,b={}){let S=b.tall??1,C=m-(S?.62:0),L=-m/2+(S&&!b.right?.62:0),U=Math.round(C/.6),O=C/U;d("black",L+C/2,.05,.62/2-.05,C,.1,.62-.1,.004);for(let rt=0;rt<U;rt++){let ht=L+O*(rt+.5);d("cab",ht,.48,.62/2,O-.005,.76,.62,.005),d("black",ht,.845,.62-.012,O-.02,.018,.03,.003)}if(d("stone",L+C/2,.88,.62/2+.01,C,.035,.62+.02,.006),d("stone",L+C/2,1.17,.012,C,.55,.024,.004),!b.low){for(let rt=0;rt<U;rt++)d("walnut",L+O*(rt+.5),1.86,.18,O-.005,.8,.36,.005);d("glow",L+C/2,1.452,.2,C-.06,.008,.02,.003),z(L+C/2,1.42,.26,2.4,.2)}let F=L+O*.9,$=L+C-O*.9;d("black",F,.9,.62/2,.52,.012,.4,.005),w("brass",F,1.05,.12,.011,.011,.3,8),d("brass",F,1.2,.2,.02,.02,.18,.008),d("black",$,.902,.62/2,.56,.01,.46,.004);for(let rt of[-.13,.13])for(let ht of[-.11,.11])_("steel",$+rt,.908,.62/2+ht,[[.06,0],[.075,.003],[.08,0]],16);if(S){let rt=b.right?m/2-.31:-m/2+.31;d("walnut",rt,1.13,.62/2,.61,2.26,.62,.006),d("black",rt,1.2,.62+.004,.54,.56,.012,.006),d("steel",rt,1.42,.62+.025,.42,.014,.02,.005)}d("walnut",L+C*.5,.99,.1,.3,.2,.02,.01,{rx:-.16}),w("white",L+C*.5+.24,.955,.2,.05,.045,.11,14),T.vase(L+C*.5-.28,.897,.2,.6),y(-m/2,0,m/2,.62+.03)},basin(m=.8){d("walnut",0,.6,.24,m,.34,.46,.012),d("stone",0,.785,.24,m+.02,.03,.48,.006),_("ceram",0,.8,.26,[[0,.02],[.12,.02],[.19,.1],[.2,.11],[.205,.1],[.16,0]],24),w("brass",0,.9,.07,.012,.012,.2,8),d("brass",0,.995,.13,.018,.016,.13,.006),d("mirror",0,1.5,.018,m-.04,.9,.02,.008),d("glow",0,1.965,.03,m-.04,.014,.02,.004),z(0,1.95,.12,2.2,.15),y(-m/2,0,m/2,.48)},wc(){d("ceram",0,.92,.08,.44,.3,.16,.012),_("ceram",0,0,.36,[[0,.1],[.12,.1],[.15,.2],[.19,.38],[.2,.41],[.19,.42],[0,.42]],24,{sz:1.32}),d("ceram",0,.3,.14,.3,.24,.26,.04),d("brass",0,1,.165,.2,.11,.012,.004),y(-.2,0,.2,.62)},tub(m=1.65,b=.74){d("ceram",0,.29,b/2,m,.58,b,.05,{s:2}),d("grey",0,.572,b/2,m-.12,.03,b-.12,.03,{s:2}),w("brass",m/2-.2,.75,.06,.013,.013,.34,8),d("brass",m/2-.2,.9,.13,.02,.02,.16,.008),d("linen",-m/2+.3,.6,b-.02,.34,.36,.035,.014),y(-m/2,0,m/2,b)},shower(m=.95,b=1.1){d("grey",0,.02,b/2,m,.04,b,.01),w("brass",0,1.6,.05,.011,.011,1.1,8),w("brass",0,2.12,.24,.12,.12,.015,20),d("brass",0,2.15,.14,.02,.02,.2,.008),y(-m/2,0,m/2,b)},rug(m,b,D="rug"){M(D,0,.012,0,m,b,Math.ceil(m/.18),Math.ceil(b/.18))},plant(m=1.4,b=1){_("white",0,0,0,[[0,0],[.15*b,0],[.2*b,.36*b],[.19*b,.38*b],[.17*b,.34*b],[0,.34*b]],20);let D=54;for(let S=0;S<4;S++){let C=S*1.7;_("walnut",0,.3*b,0,[[.009,0],[.004,m*.66]],5,{rx:.13*Math.cos(C),rz:.13*Math.sin(C)})}for(let S=0;S<D;S++){let C=S*2.399,L=S/D,U=(.12+.26*Math.sin(L*2.6+.4))*b,O=.45*b+m*(.18+L*.72);A(Math.cos(C)*U,O,Math.sin(C)*U,(.17+s()*.12)*b,C,.1+L*.8*s()+.1)}y(-.2*b,-.2*b,.2*b,.2*b)},flamp(){w("black",0,.012,0,.14,.14,.024,20),w("brass",0,.8,0,.01,.01,1.56,6),_("shade",0,1.5,0,[[.2,0],[.15,.26]],22),z(0,1.62,0,7,.1),y(-.14,-.14,.14,.14)},tv(m=1.9,b=1){d("walnut",0,.3,.21,m,.32,.4,.012);for(let D=1;D<3;D++)d("black",-m/2+m*D/3,.3,.412,.006,.28,.006,.002);b&&d("black",0,1.35,.035,1.45,.82,.03,.008),d("white",-m*.36,.49,.2,.22,.03,.16,.005),T.vase(m*.38,.46,.2,.8),y(-m/2,0,m/2,.42)},slats(m,b=2.7){for(let D=0,S=Math.round(m/.075);D<S;D++)d("walnut",-m/2+(D+.5)*m/S,b/2,.016,.042,b,.03,.006)},pic(m,b,D=0,S=1.6){d("black",0,S,.014,m+.05,b+.05,.026,.005);let C=a("art"),L=C.uv.length/2;g("art",[[[-m/2,S-b/2,.03],[0,0,1]],[[m/2,S-b/2,.03],[0,0,1]],[[m/2,S+b/2,.03],[0,0,1]],[[-m/2,S+b/2,.03],[0,0,1]]],[0,1,2,0,2,3]),[[0,0],[1,0],[1,1],[0,1]].forEach(([U,O],F)=>{C.uv[(L+F)*2]=(D%4+U)/4,C.uv[(L+F)*2+1]=O})},mirror(){_("brass",0,1.55,.012,[[.43,-.01],[.43,.012],[.4,.014]],36,{rx:Math.PI/2}),_("mirror",0,1.55,.02,[[.41,0],[0,0]],36,{rx:Math.PI/2})},bench(m=1.1){d("walnut",0,.4,.2,m,.05,.38,.012),d("sand",0,.455,.2,m-.04,.07,.35,.028,{s:2});for(let b of[-1,1])d("black",b*(m/2-.08),.19,.2,.03,.38,.34,.006);y(-m/2,0,m/2,.4)},down(){_("glow",0,3-.004,0,[[.05,0],[0,0]],14),_("white",0,3-.012,0,[[.075,.012],[.07,0],[.05,.004]],16),z(0,3-.03,0,6,.09)},lift(){d("steel",0,1.08,.015,1.12,2.2,.03,.006);for(let m of[-1,1])d("steelL",m*.255,1.05,.036,.5,2.1,.02,.004);d("black",.72,1.15,.012,.1,.2,.02,.008),d("glow",0,2.32,.02,.34,.05,.02,.004)},door(){d("walnut",0,1.05,.02,.96,2.12,.05,.006),d("brass",.36,1.02,.055,.13,.022,.03,.008)},curtain(m){let b=Math.round(m*40),D=[],S=[],C=3-.06;for(let L=0;L<=6;L++)for(let U=0;U<=b;U++){let O=U/b*m,F=L/6*C,$=.035*(1.2-L/6*.5),rt=O*48;D.push([[O-m/2,F+.02,Math.sin(rt)*$+.07],[-Math.cos(rt)*.75,0,.66]])}for(let L=0;L<6;L++)for(let U=0;U<b;U++){let O=L*(b+1)+U;S.push(O,O+1,O+b+2,O,O+b+2,O+b+1)}g("curt",D,S)},stairs(){}};function A(m,b,D,S,C,L){let U=Math.cos(C),O=Math.sin(C),F=Math.cos(L),$=Math.sin(L),rt=[],ht=[],St=[[.03,0],[.3,.26],[.4,.52],[.27,.8],[.02,1]];for(let[vt,H]of St)for(let nt of[-1,0,1]){let ot=nt*vt*S*.8,j=H*S,at=Math.abs(nt)*vt*S*.22-H*H*S*.35;rt.push([[m+U*(j*F)-O*ot,b+j*$+at,D+O*(j*F)+U*ot],[-U*$*.8-O*nt*-.25,F,-O*$*.8+U*nt*-.25]])}for(let vt=0;vt<4;vt++)for(let H=0;H<2;H++){let nt=vt*3+H;ht.push(nt,nt+1,nt+4,nt,nt+4,nt+3)}g("leaf",rt,ht)}let x=(m,b,D,S,C,...L)=>{l(b,D,S,C),T[m](...L)};x("rug",1,176,248,h,3,2.7),x("sofa",1,118,248,h,2.6),x("ctable",1,178,248,h),x("arm",1,220,226,f-.15),x("arm",1,220,270,f+.15),x("tv",1,273,205,f,2.1),x("pic",1,195,325,c,1.5,.95,0),x("plant",1,66,312,0,1.6,1.1),x("flamp",1,118,185,0),x("kitchen",1,345,267,c,3.35),x("dining",1,445,196,0,6),x("pic",1,496,225,f,.8,1.05,1),x("bed",1,501,214,h,1.6,"olive"),x("wardrobe",1,643,205,f,2.6,.5),x("rug",1,560,214,h,2.3,1.9,"rug2"),x("bed",1,763,232,h,1.6,"brick","walnut",1.85),x("rug",1,815,232,h,2.4,2.1),x("wardrobe",1,690,178,c,2,.5,"walnut"),x("plant",1,930,150,0,1.3,.9),x("pic",1,700,325,c,1.1,.75,2),x("wardrobe",1,388,368,h,1.9,.42),x("wardrobe",1,470,368,f,1.9,.42),x("mirror",1,560,272,p),x("pic",1,520,325,c,.6,.8,3),x("tub",1,674,235,h,1.55,.7),x("basin",1,757,232,f,1),x("wc",1,722,204,p),x("tub",1,575,406,c,1.6,.72),x("basin",1,622,345,f,.6),x("wc",1,622,372,f),x("wc",1,500,396,c),x("basin",1,524,356,f,.45),x("arm",1,905,225,h,"sand"),x("plant",1,932,308,0,1,.75),x("bed",2,1494,129,p,1.7,"brick"),x("rug",2,1494,200,0,2.7,2.2),x("wardrobe",2,1331,180,h,1.8,.55),x("tv",2,1494,295,c,1.8),x("plant",2,1682,275,0,1.3,.9),x("kitchen",2,1487,470,c,2.95),x("dining",2,1455,372,0,6),x("sofa",2,1623,308,p,2),x("rug",2,1625,385,0,2.4,2.4),x("ctable",2,1620,392,0),x("arm",2,1602,445,c+.12),x("arm",2,1660,440,c-.2),x("flamp",2,1694,322,0),x("pic",2,1470,305,p,1.4,.9,1),x("wardrobe",2,1165,237,p,2.8,.45),x("mirror",2,1260,358,c),x("wardrobe",2,1090,420,h,1.75,.5,"walnut"),x("basin",2,1194,470,c,.65),x("wc",2,1228,470,c),x("tub",2,1290,418,f,1.75,.72),x("arm",2,1731,262,h,"sand"),x("wardrobe",3,150,725,p,2.9,.45),x("bench",3,150,856,c,1.3),x("pic",3,235,725,p,.8,1.05,3),x("mirror",3,204,880,h),x("bed",3,529,882,c,1.6,"olive"),x("rug",3,529,815,0,2.5,1.9,"rug2"),x("wardrobe",3,415,834,h,1.6,.5),x("pic",3,520,725,p,1.1,.75,2),x("kitchen",3,507,889,p,3.26,{right:1}),x("dining",3,612,1e3,0,6),x("sofa",3,325,1008,h,2),x("rug",3,398,1008,h,2.6,2.6),x("ctable",3,402,1008,h),x("arm",3,462,980,f-.2),x("arm",3,462,1036,f+.2),x("plant",3,686,1052,0,1.5),x("pic",3,440,1067,c,1.5,.95,0),x("flamp",3,336,937,0),x("basin",3,204,930,h,.65),x("wc",3,204,972,h),x("tub",3,252,1050,c,1.7,.74),x("arm",3,668,805,h,"sand"),x("plant",3,690,868,0,1,.75),x("kitchen",4,1508,980,h,3.1,{right:1}),x("dining",4,1600,984,0,6,1),x("sofa",4,1806,1010,f,2.2),x("rug",4,1712,1006,h,3,2.8),x("ctable",4,1716,1010,f),x("arm",4,1668,982,h+.15),x("arm",4,1668,1034,h-.15),x("plant",4,1730,866,0,1.6,1.1),x("pic",4,1640,848,p,1.6,1,0),x("flamp",4,1796,962,0),x("bench",4,1690,848,p,1),x("bed",4,1184,1002,h,1.6,"brick"),x("rug",4,1240,1002,h,2.4,2),x("wardrobe",4,1352,1005,f,2.4,.5),x("bed",4,1359,1002,h,1.5,"olive"),x("wardrobe",4,1398,914,p,1.6,.5),x("rug",4,1412,1002,h,2.2,1.9,"rug2"),x("wardrobe",4,1385,755,f,3.8,.45),x("mirror",4,1186,697,h),x("bench",4,1275,729,c,1),x("pic",4,1400,908,c,.8,1.05,3),x("tub",4,1199,780,h,1.6,.72),x("wc",4,1262,736,p),x("basin",4,1268,824,c,.6),x("shower",4,1199,870,h,1.45,.9),x("wc",4,1262,834,p),x("basin",4,1298,880,f,.45),x("plant",4,1794,930,0,1,.75),x("arm",4,1784,882,h-.4,"sand"),x("kitchen",5,415,1365,p,2.55),x("dining",5,428,1530,0,4),x("sofa",5,331,1625,h,2),x("rug",5,408,1625,h,2.6,2.4),x("ctable",5,408,1628,h),x("arm",5,462,1598,f-.15),x("arm",5,462,1650,f+.15),x("plant",5,484,1704,0,1.5),x("pic",5,500,1560,f,1.2,.8,0),x("flamp",5,342,1555,0),x("bed",5,176,1595,h,1.6,"brick"),x("rug",5,235,1595,h,2.3,2.1),x("wardrobe",5,222,1475,p,1.7,.5),x("pic",5,322,1600,f,.8,1.05,1),x("wardrobe",5,267,1345,h,2.3,.42),x("mirror",5,344,1385,f),x("basin",5,374,1273,p,.75),x("wc",5,415,1273,p),x("tub",5,480,1316,f,1.65,.72),x("arm",5,210,1741,h,"sand"),x("plant",5,186,1756,0,.9,.7),x("kitchen",6,1258,1257,p,2.7),x("dining",6,1242,1318,0,4),x("sofa",6,1262,1359,p,2),x("rug",6,1262,1440,0,2.6,2.5),x("ctable",6,1258,1432,0),x("arm",6,1236,1482,c+.12),x("arm",6,1284,1482,c-.12),x("plant",6,1214,1512,0,1.4),x("tv",6,1369,1455,f,1.7),x("flamp",6,1212,1370,0),x("bed",6,1373,1612,f,1.7,"olive"),x("rug",6,1315,1612,h,2.4,2.3),x("wardrobe",6,1373,1722,f,2,.55),x("arm",6,1212,1700,f,"sand"),x("flamp",6,1184,1655,0),x("pic",6,1300,1532,p,.8,1.05,2),x("plant",6,1258,1755,0,1.4),x("wardrobe",6,1413,1267,p,1.75,.42),x("tub",6,1413,1497,c,1.7,.72),x("wc",6,1449,1456,f),x("basin",6,1449,1428,f,.55),x("arm",6,1200,1560,f,"sand"),x("plant",6,1230,1548,0,1,.7),l(0,-1.2,-3.67,h),T.lift(),l(0,-1.2,-1.57,h),T.lift(),l(0,-3.6,.3,0),T.door(),l(0,-1.6,.3,0),T.bench(0),e.pop(),x("bench",0,.72,-1.3,f,1.4),x("pic",0,.72,-1.3,f,1.3,.8,1,1.7),x("plant",0,-1.55,.62,0,1.4),x("slats",0,.72,-1.4,f,2.4,2.7);for(let m of i.rooms)if(m.k!=="loggia")for(let[b,D,S,C]of m.rects){let L=S-b,U=C-D,O=m.f===0?1.7:2.1,F=Math.max(1,Math.round(L/O)),$=Math.max(1,Math.round(U/O));if(!(L<.5||U<.5))for(let rt=0;rt<F;rt++)for(let ht=0;ht<$;ht++){let St=b+L*(rt+.5)/F,vt=D+U*(ht+.5)/$;i.cell(St,vt).k==="room"&&(o=m.f,r=[St,vt,0,1],T.down())}}for(let m of i.ops){let[b,D,S,C]=m.r,L=(b+S)/2,U=(D+C)/2,O=S-b,F=C-D,$=0,rt=i.cell(L+O/2+.06,U),ht=i.cell(L,U+F/2+.06);if((rt.k!=="sol"&&(ht.k==="sol"||ht.k==="win")||i.cell(L-O/2-.06,U).k!=="sol"&&O<F)&&($=h,[O,F]=[F,O]),o=m.f,r=[L,U,Math.sin($),Math.cos($)],m.t!=="win"){let ot=m.ent?"walnut":m.t==="open"?"wallP":"white";for(let j of[-1,1])d(ot,j*(O/2-.015),m.hi/2,0,.05,m.hi,F+.03,.006);d(ot,0,m.hi-.012,0,O+.02,.05,F+.03,.006);continue}let St=m.hi-m.lo,vt=(m.lo+m.hi)/2,H=Math.max(1,Math.round(O/1.15)),nt=0;for(let ot of[-1,1])d("frame",ot*(O/2-.03),vt,nt,.06,St,.07,.006);for(let ot of[m.lo+.03,m.hi-.03])d("frame",0,ot,nt,O,.06,.07,.006);for(let ot=1;ot<H;ot++)d("frame",-O/2+O*ot/H,vt,nt,.05,St,.07,.006);{let ot="glass",j=[[-O/2,m.lo],[O/2,m.lo],[O/2,m.hi],[-O/2,m.hi]].map(([at,Rt])=>[[at,Rt,nt],[0,0,1]]);g(ot,j,[0,1,2,0,2,3])}for(let ot of[-1,1]){let j=u(0,ot*(F/2+.1)),at=i.cell(j[0],j[1]);if(at.k==="room"&&/living|bed|kitchen/.test(at.room.k)&&at.room.k!=="kitchen"){let Rt=Math.min(.42,O*.24);for(let _t of[-1,1]){let bt=u(_t*(O/2-Rt/2+(m.lo>.1?.16:0)),ot*(F/2+.05));if(i.cell(bt[0],bt[1]).k!=="room")continue;let K=r;r=[bt[0],bt[1],ot*K[2],ot*K[3]],T.curtain(Rt),r=K}if(m.lo>.1){let _t=r,bt=u(0,ot*(F/2+.03));r=[bt[0],bt[1],ot*_t[2],ot*_t[3]],d("white",0,m.lo-.012,.02,O+.1,.03,.16,.006),r=_t}}}}return{parts:t,blocks:e,lamps:n}}var Gu={wall:["#ece7de",.92],plaster:["#d8cfc3",.9],tile:["#d9d4cb",.35],ext:["#b08468",.9],conc:["#b9b4ac",.95],dark:["#2c2b2b",.9],oak:["#c3a27c",.42],floorT:["#b5ada2",.3],floorS:["#cbc3b7",.35],ceil:["#f7f5f1",.95],sill:["#ebe5db",.4],rug:["#ddd3c4",1],rug2:["#c9c4b6",1],linen:["#d6cbbb",.95],brick:["#a4573a",.9],olive:["#6f7559",.92],white:["#f1eee8",.55],black:["#232323",.45,.3],stone:["#e4ddd2",.18],walnut:["#7c5236",.45],leaf:["#5b7a45",.55],art:["#c9a88c",.7],brass:["#b98d52",.3,.9],shade:["#fff3df",.9],cab:["#dad4c9",.5],glow:["#ffffff",1],steel:["#a9a9a7",.32,.85],steelL:["#c4c3c0",.28,.85],sand:["#c4ad90",.95],mirror:["#dfe4e6",.03,1],ceram:["#f7f6f3",.12],grey:["#d3d2ce",.5],wallP:["#ece7de",.9],frame:["#2b2a2a",.4,.4],glass:["#ffffff",.05],curt:["#eee6da",.95],slab:["#d5cdc1",.9]};var Wu=[5,3];function Xu(i){let t=c=>c.floor?38:c.ceil?11:c.m==="ext"?6:c.m==="conc"||c.m==="dark"?4:22,e=c=>Math.hypot(...c),n=i.map((c,h)=>{let f=t(c);return{i:h,w:Math.max(2,Math.min(2044,Math.ceil(e(c.u)*f))),h:Math.max(2,Math.ceil(e(c.v)*f))}});for(let c of n)c.r=c.h>c.w;for(let c of n)c.r&&([c.w,c.h]=[c.h,c.w]);n.sort((c,h)=>h.h-c.h||h.w-c.w||c.i-h.i);let s=0,r=0,o=0,a=[],l=[];for(let c of n){let h=c.w+4,f=c.h+4,p=l.find(u=>u.h>=f&&u.x+h<=2048&&u.h<=f*1.35+4);p||(p={y:o,x:0,h:f},o+=f,l.push(p)),a[c.i]={x:p.x+2,y:p.y+2,w:c.w,h:c.h,r:c.r},p.x+=h}return{C:a,H:Math.ceil(o/16)*16}}var Ex=null,Go=()=>Ex??=(()=>{let i=zu();return i.fur=Vu(i),i})();function wx(){let i=gn(9),t={},e=(o,a,l,c,h,f,p)=>{o.save(),o.translate(a,l),o.rotate(f),o.beginPath(),o.rect(0,0,c,h),o.clip();let u=p[i()*p.length|0];o.fillStyle=u,o.fillRect(0,0,c,h);for(let g=0;g<22;g++){let v=i()*h,d=.04+i()*.1;o.strokeStyle=i()<.6?`rgba(92,58,30,${d})`:`rgba(255,232,200,${d})`,o.lineWidth=.5+i()*1.8,o.beginPath(),o.moveTo(0,v),o.bezierCurveTo(c*.3,v+i()*10-5,c*.6,v+i()*10-5,c,v+i()*6-3),o.stroke()}o.strokeStyle="rgba(60,36,18,.5)",o.lineWidth=1.6,o.strokeRect(0,0,c,h),o.restore()};t.oak=Ue(1024,1024,(o,a)=>{let l=a/8*Math.SQRT1_2*Math.SQRT2,c=a/8,h=c*4,f=["#cfae86","#c6a379","#d6b892","#bf9b70","#cba981"];o.fillStyle="#c6a379",o.fillRect(0,0,a,a);for(let p=-10;p<18;p++)for(let u=-3;u<4;u++){let g=p*c+u*0,v=p*c+u*h*2;for(let d of[-a,0,a])for(let _ of[-a,0,a]);e(o,g,v,h,c,0,f),e(o,g+c*0,v+c,c,h,0,f)}}),t.oak.repeat.set(1/1.12,1/1.12),t.oak.rotation=Math.PI/4,t.walnut=Ue(512,512,(o,a)=>{o.fillStyle="#fff",o.fillRect(0,0,a,a);for(let l=0;l<260;l++){let c=i()*a,h=.03+i()*.14;o.strokeStyle=i()<.7?`rgba(70,34,14,${h})`:`rgba(255,240,220,${h*1.5})`,o.lineWidth=.6+i()*3,o.beginPath(),o.moveTo(c,0),o.bezierCurveTo(c+i()*24-12,a*.3,c+i()*24-12,a*.7,c,a),o.stroke()}}),t.walnut.repeat.set(1.4,.5),t.cloth=Ue(256,256,(o,a)=>{o.fillStyle="#fff",o.fillRect(0,0,a,a);for(let l=0;l<a;l+=4)for(let c=0;c<a;c+=4){let h=i()*.13+((c/4+l/4)%2?.07:0);o.fillStyle=`rgba(60,48,36,${h})`,o.fillRect(c,l,4,4)}}),t.cloth.repeat.set(5,5),t.stone=Ue(512,512,(o,a)=>{o.fillStyle="#fff",o.fillRect(0,0,a,a);for(let l=0;l<26;l++){o.strokeStyle=`rgba(${110+i()*40|0},${92+i()*30|0},74,${.05+i()*.2})`,o.lineWidth=.5+i()*2.4;let c=i()*a,h=i()*a;o.beginPath(),o.moveTo(c,h);for(let f=0;f<8;f++)c+=i()*90-25,h+=i()*90-20,o.lineTo(c,h);o.stroke()}}),t.stone.repeat.set(.8,.8);let n=(o,a)=>(l,c)=>{l.fillStyle="#fff",l.fillRect(0,0,c,c);for(let h=0;h<o;h++){l.fillStyle=a[i()*a.length|0],l.globalAlpha=.25+i()*.4,l.beginPath();let f=i()*c,p=i()*c,u=1+i()*4;for(let g=0;g<5;g++)l.lineTo(f+Math.cos(g*1.25)*u*(.6+i()),p+Math.sin(g*1.25)*u*(.6+i()));l.fill()}l.globalAlpha=1,l.strokeStyle="rgba(90,78,66,.55)",l.lineWidth=2.5,l.strokeRect(0,0,c,c)};t.terr=Ue(512,512,n(900,["#8d7f70","#b58a6c","#f4efe6","#6f675e"])),t.terr.repeat.set(1/.9,1/.9),t.tile=Ue(512,512,(o,a)=>{t.stone.image&&o.drawImage(t.stone.image,0,0),o.strokeStyle="rgba(120,110,98,.6)",o.lineWidth=2,o.strokeRect(0,0,a,a/2),o.strokeRect(0,a/2,a,a/2)}),t.tile.repeat.set(1/1.2,1/1.2);let s=(o,a,l,c)=>{o.save(),o.translate(a,l),o.scale(c,c),o.lineCap="round";for(let h of[-1,1])for(let f of[-1,1])o.beginPath(),o.moveTo(0,0),o.bezierCurveTo(h*10,f*46,h*62,f*50,h*58,f*18),o.bezierCurveTo(h*56,f*2,h*34,f*4,h*36,f*20),o.stroke();o.restore()},r=(o,a,l)=>{for(let c=0;c<16e3;c++)o.fillStyle=`rgba(${i()<.5?"70,52,38":"255,250,240"},.06)`,o.fillRect(i()*a,i()*l,2,4)};return t.rug=Ue(512,512,(o,a,l)=>{o.fillStyle="#e6dccd",o.fillRect(0,0,a,l),o.strokeStyle="#b9876a",o.lineWidth=5,o.strokeRect(24,24,a-48,l-48),o.lineWidth=5.5,o.globalAlpha=.55;for(let c=0;c<3;c++)for(let h=0;h<3;h++)s(o,a*(.24+h*.26),l*(.24+c*.26),.95);o.globalAlpha=1,r(o,a,l)}),t.rug2=Ue(512,512,(o,a,l)=>{o.fillStyle="#d3cdbd",o.fillRect(0,0,a,l),o.strokeStyle="rgba(110,116,90,.5)",o.lineWidth=3;for(let c=-a;c<a*2;c+=64)o.beginPath(),o.moveTo(c,0),o.lineTo(c+a,l),o.moveTo(c+a,0),o.lineTo(c,l),o.stroke();r(o,a,l)}),t.art=Ue(1024,256,(o,a)=>{let c=(h,f,p)=>{o.save(),o.beginPath(),o.rect(h,0,256,256),o.clip(),o.fillStyle=f[0],o.fillRect(h,0,256,256),p&&(o.fillStyle=f[1],o.beginPath(),o.arc(h+256*p[0],256*p[1],256*p[2],0,7),o.fill());for(let u=2;u<f.length;u++){o.fillStyle=f[u],o.beginPath(),o.moveTo(h,256);let g=256*(.42+(u-2)*.15),v=i()*6;for(let d=0;d<=256;d+=4)o.lineTo(h+d,g+Math.sin(d*.02+v)*20+Math.sin(d*.051+v*2)*8);o.lineTo(h+256,256),o.fill()}o.restore()};c(0,["#efe6d6","#c4633d","#cdb79b","#a98a6c","#6b5a49","#38322d"],[.66,.33,.12]),c(256,["#dfe2dc","#f4efe2","#a9b3a3","#7b8a78","#4d5d50","#2d3a33"],[.3,.28,.09]),o.fillStyle="#ece5d8",o.fillRect(512,0,512,256),o.fillStyle="#a4573a",o.beginPath(),o.arc(600,120,62,Math.PI,0),o.lineTo(662,200),o.lineTo(538,200),o.fill(),o.fillStyle="#6f7559",o.beginPath(),o.arc(690,150,48,0,7),o.fill(),o.fillStyle="#2d2a28",o.fillRect(528,200,224,7),o.strokeStyle="#2d2a28",o.lineWidth=5,s(o,896,128,1.5)}),t}var Tx=`vec3 geometryPosition=-vViewPosition;vec3 geometryNormal=normal;vec3 geometryViewDir=normalize(vViewPosition);vec3 geometryClearcoatNormal=vec3(0.);
 vec3 iblIrradiance=vec3(0.);vec3 clearcoatRadiance=vec3(0.);vec3 radiance=vec3(0.);
 #ifdef ATLAS
 vec3 bk;{vec3 a=texture2D(uDay,vL).rgb,b=texture2D(uEve,vL).rgb;bk=mix(a*a*uR.x,b*b*uR.y,uK);}
 #else
 vec3 bk=vB;
 #endif
 vec3 irradiance=bk*PI;`;function qu(i){let t=Go(),e=ku(t),n=Xu(e),s=wx(),r=new Le,o={uDay:{value:null},uEve:{value:null},uK:{value:0},uR:{value:new gt(...Wu)}},a=new qe(new B(0,-1,0),1e4),l={oak:s.oak,floorS:s.terr,floorT:s.terr,tile:s.tile,stone:s.stone,sill:s.stone,walnut:s.walnut,linen:s.cloth,brick:s.cloth,olive:s.cloth,sand:s.cloth,curt:s.cloth,rug:s.rug,rug2:s.rug2,art:s.art},c={},h={rug:1,rug2:1,art:1,oak:1},f=(P,T)=>c[P+T]??=(()=>{let A=Gu[P];if(P==="glass")return new ge({color:"#dfeaf0",transparent:!0,opacity:.05,depthWrite:!1,side:2,clippingPlanes:[a]});if(P==="glow")return new ge({color:"#fff",clippingPlanes:[a]});let x=new Dn({color:h[P]?"#ffffff":A[0],roughness:A[1],metalness:A[2]||0,map:l[P]||null,side:/leaf|curt|shade|mirror/.test(P)?2:0,clippingPlanes:[a],fog:!1});return P==="tile"&&x.color.set("#ece8e0"),x.defines={...x.defines},T&&(x.defines.ATLAS=""),x.onBeforeCompile=m=>{Object.assign(m.uniforms,o),m.vertexShader=m.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vO;
#ifdef ATLAS
attribute vec2 luv;varying vec2 vL;
#else
attribute vec3 bd,be;varying vec3 vB;uniform float uK;uniform vec2 uR;
#endif`).replace("#include <begin_vertex>",`#include <begin_vertex>
vO=position;
#ifdef ATLAS
vL=luv;
#else
vB=mix(bd*bd*uR.x,be*be*uR.y,uK);
#endif`),m.fragmentShader=m.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vO;uniform float uK;uniform vec2 uR;
#ifdef ATLAS
uniform sampler2D uDay,uEve;varying vec2 vL;
#else
varying vec3 vB;
#endif`).replace("#include <lights_fragment_begin>",Tx).replace("#include <lights_fragment_maps>",`#ifdef USE_ENVMAP
radiance+=getIBLRadiance(geometryViewDir,geometryNormal,material.roughness)*min(dot(bk,vec3(.6))+.15,1.2);
#endif`),(P==="wall"||P==="plaster")&&(m.fragmentShader=m.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.rgb*=1.-.55*smoothstep(.006,.0,abs(vO.y-.085));if(vO.y<.082)diffuseColor.rgb=vec3(.9,.88,.84);`)),P==="shade"&&(m.fragmentShader=m.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight+=vec3(1.5,1.,.6)*uK*.9;
#include <opaque_fragment>`))},x.customProgramCacheKey=()=>"i"+T+(P==="wall"||P==="plaster"?1:P==="shade"?2:0),x})(),p={};e.forEach((P,T)=>(p[P.ceil?"ceil":P.m]??=[]).push(T));let u=[],g=n.H;for(let P in p){let T=[],A=[],x=[],m=[],b=[];for(let C of p[P]){let L=e[C],U=n.C[C],O=T.length/3;for(let[F,$]of[[0,0],[1,0],[1,1],[0,1]]){for(let nt=0;nt<3;nt++)T.push(L.o[nt]+L.u[nt]*F+L.v[nt]*$);A.push(...L.n);let rt=T.at(-3),ht=T.at(-2),St=T.at(-1);x.push(...L.n[1]?[rt,St]:L.n[0]?[St,ht]:[rt,ht]);let[vt,H]=U.r?[$,F]:[F,$];m.push((U.x+.5+vt*(U.w-1))/2048,(U.y+.5+H*(U.h-1))/g)}b.push(O,O+1,O+2,O,O+2,O+3)}let D=new ye;D.setAttribute("position",new Jt(T,3)),D.setAttribute("normal",new Jt(A,3)),D.setAttribute("uv",new Jt(x,2)),D.setAttribute("luv",new Jt(m,2)),D.setIndex(b);let S=new te(D,f(P,1));r.add(S),P==="ceil"&&u.push(S)}let v=[],d=0;for(let P in t.fur.parts){let T=t.fur.parts[P],A=T.p.length/3,x=new ye;x.setAttribute("position",new Jt(T.p,3)),x.setAttribute("normal",new Jt(T.n,3)),x.setAttribute("uv",new Jt(T.uv,2)),x.setAttribute("bd",new Me(new Uint8Array(A*3),3,!0)),x.setAttribute("be",new Me(new Uint8Array(A*3),3,!0)),x.setIndex(T.i);let m=new te(x,f(P,0));m.renderOrder=P==="glass"?5:0,r.add(m),v.push([m,d,A]),d+=A}{let P=[],T=[];for(let[x,m,b,D]of Hu(t)){let S=P.length/3;P.push(x,2.06,D,b,2.06,D,b,2.06,m,x,2.06,m),T.push(S,S+1,S+2,S,S+2,S+3)}let A=new ye;A.setAttribute("position",new Jt(P,3)),A.setIndex(T),r.cap=new te(A,new ge({color:"#2e2b2a"})),r.add(r.cap)}let _=P=>new Promise((T,A)=>{let x=new Image;x.onload=()=>T(x),x.onerror=()=>A(new Error("Не загрузился файл света")),x.src=P}),w={},M=P=>w[P]??=Promise.all([_(i[P+"T"]),_(i[P+"V"])]).then(([T,A])=>{let x=new ze(T);x.flipY=!1,x.colorSpace=Ke,x.generateMipmaps=!1,x.minFilter=x.magFilter=je,x.needsUpdate=!0,o[P==="day"?"uDay":"uEve"].value=x,o.uDay.value||(o.uDay.value=x),o.uEve.value||(o.uEve.value=x);let m=document.createElement("canvas");m.width=A.width,m.height=A.height;let b=m.getContext("2d",{willReadFrequently:!0});b.drawImage(A,0,0);let D=b.getImageData(0,0,A.width,A.height).data;for(let[S,C,L]of v){let U=S.geometry.attributes[P==="day"?"bd":"be"],O=U.array;for(let F=0;F<L;F++){let $=(C+F)*4;O[F*3]=D[$],O[F*3+1]=D[$+1],O[F*3+2]=D[$+2]}U.needsUpdate=!0}}),y=0;return{group:r,P:t,load:M,U:o,mats:c,mode(P,T=0){for(let A of u)A.visible=!P;r.cap.visible=P,a.constant=P?T+2.06-.002:1e4},env(P,T=1){for(let A in c)c[A].envMap=P,c[A].envMapIntensity=T},evening(P){o.uK.value=P;for(let T in c)T.startsWith("glow")&&c[T].color.setRGB(1+P*1.6,1+P*1.1,1+P*.55)},mirror(P){P!=y&&(y=P,r.traverse(T=>{if(!T.isMesh)return;for(let x of["position","normal"]){let m=T.geometry.attributes[x];if(m){for(let b=0;b<m.array.length;b+=3)m.array[b]*=-1;m.needsUpdate=!0}}let A=T.geometry.index;for(let x=0;x<A.array.length;x+=3){let m=A.array[x];A.array[x]=A.array[x+1],A.array[x+1]=m}A.needsUpdate=!0,T.geometry.computeBoundingSphere()}))}}}var Ds=.12,yc=-14.4,Mc=-13.4,Ee=236,Us=218,_i=.16;function Yu(i){let t=i.P,e=new Tn,n=new Le,s=new Be(66,1,.04,60),r={x:0,z:0,yaw:0,pitch:0};e.add(n),n.add(s);let o=1,a=(T,A)=>{let x=t.cell(T,A).k;return x==="room"||x==="door"||x==="open"},l=(T,A)=>{for(let[x,m]of[[0,0],[_i,0],[-_i,0],[0,_i],[0,-_i]])if(!a(T+x,A+m))return!1;return!t.fur.blocks.some(x=>T>x[0]-_i&&T<x[2]+_i&&A>x[1]-_i&&A<x[3]+_i)},c=new Uint8Array(Ee*Us);for(let T=0;T<Us;T++)for(let A=0;A<Ee;A++)c[T*Ee+A]=l(yc+A*Ds,Mc+T*Ds)?1:0;let h=(T,A)=>{let x=Math.round((T-yc)/Ds),m=Math.round((A-Mc)/Ds);for(let b=0;b<16;b++){let D=null,S=1e9;for(let C=-b;C<=b;C++)for(let L=-b;L<=b;L++){if(Math.max(Math.abs(L),Math.abs(C))!==b)continue;let U=x+L,O=m+C;if(U>=0&&O>=0&&U<Ee&&O<Us&&c[O*Ee+U]){let F=L*L+C*C;F<S&&(S=F,D=O*Ee+U)}}if(D!==null)return D}return-1},f=(T,A)=>{let x=Math.hypot(A[0]-T[0],A[1]-T[1]),m=Math.ceil(x/.06);for(let b=0;b<=m;b++)if(!l(re(T[0],A[0],b/m),re(T[1],A[1],b/m)))return!1;return!0};function p(T,A,x,m){let b=h(T,A),D=h(x,m);if(b<0||D<0)return null;let S=new Float32Array(Ee*Us).fill(1e9),C=new Int32Array(Ee*Us).fill(-1),L=D%Ee,U=D/Ee|0,O=H=>Math.hypot(H%Ee-L,(H/Ee|0)-U),F=[[O(b),b]];S[b]=0;let $=H=>{F.push(H);let nt=F.length-1;for(;nt;){let ot=nt-1>>1;if(F[ot][0]<=F[nt][0])break;[F[ot],F[nt]]=[F[nt],F[ot]],nt=ot}},rt=()=>{let H=F[0],nt=F.pop();if(F.length){F[0]=nt;let ot=0;for(;;){let j=2*ot+1;if(j>=F.length||(j+1<F.length&&F[j+1][0]<F[j][0]&&j++,F[ot][0]<=F[j][0]))break;[F[j],F[ot]]=[F[ot],F[j]],ot=j}}return H};for(;F.length;){let[,H]=rt();if(H===D)break;let nt=H%Ee,ot=H/Ee|0;for(let j=-1;j<2;j++)for(let at=-1;at<2;at++){if(!at&&!j)continue;let Rt=nt+at,_t=ot+j,bt=_t*Ee+Rt;if(Rt<0||_t<0||Rt>=Ee||_t>=Us||!c[bt]||at&&j&&(!c[ot*Ee+Rt]||!c[_t*Ee+nt]))continue;let K=S[H]+(at&&j?1.414:1);K<S[bt]&&(S[bt]=K,C[bt]=H,$([K+O(bt),bt]))}}if(C[D]<0&&D!==b)return null;let ht=[];for(let H=D;H>=0;H=C[H])ht.push([yc+H%Ee*Ds,Mc+(H/Ee|0)*Ds]);ht.reverse();let St=[[T,A]],vt=0;for(;vt<ht.length-1;){let H=ht.length-1;for(;H>vt+1&&!f(ht[vt],ht[H]);)H--;St.push(ht[H]),vt=H}return St}let u=null;function g(T,A,x){u??=new di(Qn?768:1280,{type:Un,generateMipmaps:!1});let m=Z.T[T],b=t.rooms.filter(C=>C.f===(x||4)),D=b.find(C=>C.k==="living"||C.k==="hall").rects[0],S=new fi(1,8e3,u);S.position.copy(m.g.localToWorld(new B((D[0]+D[2])/2*m.x,Ne(A)+1.6,(D[1]+D[3])/2))),m.g.visible=!1,Z.scene.add(S),S.updateMatrixWorld(!0),S.update(Z.r,Z.scene),Z.scene.remove(S),m.g.visible=!0,e.background=u.texture,e.backgroundIntensity=re(1,.75,Z.time),Z.dirty=1}let v=new Map,d=new di(128,{type:Un}),_=new fi(.05,60,d);function w(T){let A=T.id+"|"+Math.round(Z.time)+"|"+o,x=v.get(A);if(!x){i.env(null);let m=T.rects[0];if(_.position.set((m[0]+m[2])/2*o,1.5,(m[1]+m[3])/2),n.add(_),n.updateMatrixWorld(!0),_.update(Z.r,e),n.remove(_),x=Z.pm.fromCubemap(d.texture),v.set(A,x),v.size>14){let b=v.keys().next().value;v.get(b).dispose(),v.delete(b)}}i.env(x.texture,.85),Z.dirty=1}let M=null,y=(T,A,x)=>[Math.atan2(-(x[0]*o-T),-(x[2]-A)),Math.atan2(x[1]-1.58,Math.hypot(x[0]*o-T,x[2]-A))],z=(T,A,x)=>T+(((A-T)%(2*Math.PI)+3*Math.PI)%(2*Math.PI)-Math.PI)*x,P={scene:e,cam:s,C:r,P:t,shoot:g,reflect:w,get busy(){return!!M},stop(){M=null},enter(T){o=Z.T[T].x,n.rotation.y=Z.T[T].g.rotation.y,i.mirror(o<0),n.add(i.group),i.group.position.set(0,0,0),i.group.visible=!0,i.mode(!1)},place(T){r.x=T.at[0]*o,r.z=T.at[1],[r.yaw,r.pitch]=y(r.x,r.z,T.look),M=null,Z.dirty=1},room(){return t.cell(r.x*o,r.z).room||P.last||t.rooms[0]},walkTo(T,A,x){let m=p(r.x*o,r.z,T*o,A);if(!m)return!1;let b=m.map(([C,L])=>[C*o,L]),D=[0];for(let C=1;C<b.length;C++)D.push(D[C-1]+Math.hypot(b[C][0]-b[C-1][0],b[C][1]-b[C-1][1]));let S=D.at(-1);return S<.05&&!x?!1:(M={pts:b,d:D,L:Math.max(S,.01),s:performance.now(),ms:_n(S*430,500,7e3),end:x?y(...b.at(-1),x):null},!0)},toRoom(T){P.walkTo(T.at[0]*o,T.at[1],T.look)},nudge(T,A){M=null;let x=(m,b)=>l(m*o,b);(x(r.x+T,r.z)||!x(r.x,r.z))&&(r.x+=T),(x(r.x,r.z+A)||!x(r.x,r.z))&&(r.z+=A)},turn(T,A){M&&(M.free=1),r.yaw+=T,r.pitch=_n(r.pitch+A,-1.1,1)},step(T){if(!M)return!1;let A=M,x=_n((T-A.s)/A.ms),m=Cs(x)*A.L,b=D=>{let S=1;for(;S<A.d.length-1&&A.d[S]<D;)S++;let C=A.d.length<2?0:_n((D-A.d[S-1])/(A.d[S]-A.d[S-1]||1));return A.d.length<2?A.pts[0]:[re(A.pts[S-1][0],A.pts[S][0],C),re(A.pts[S-1][1],A.pts[S][1],C)]};if([r.x,r.z]=b(m),!A.free){let D=b(Math.min(m+1.1,A.L)),S=Math.hypot(D[0]-r.x,D[1]-r.z)>.25,C=A.L-m;if(A.end&&C<1.3){let L=_n(1-C/1.3);r.yaw=z(r.yaw,A.end[0],.03+L*.12),r.pitch=re(r.pitch,A.end[1],.03+L*.12)}else S&&(r.yaw=z(r.yaw,Math.atan2(-(D[0]-r.x),-(D[1]-r.z)),.075),r.pitch=re(r.pitch,-.04,.06))}if(x>=1){if(A.end&&!A.free&&Math.abs(z(0,A.end[0]-r.yaw,1))>.01)return r.yaw=z(r.yaw,A.end[0],.12),r.pitch=re(r.pitch,A.end[1],.12),!0;M=null}return!0},apply(T=0){s.position.set(r.x,1.58+T,r.z),s.rotation.set(r.pitch,r.yaw,0,"YXZ")},floorHit(T){let A=T.ray.origin.clone(),x=T.ray.direction.clone();if(n.worldToLocal(A),x.transformDirection(n.matrixWorld.clone().invert()),x.y>-.03)return null;let m=-A.y/x.y,b=A.x+x.x*m,D=A.z+x.z*m;return m<16?[b,D]:null},mir:()=>o};return P}var Wo={301:[3,117.5],302:[2,66.8],303:[2,66.9],304:[3,99.7],305:[2,55.4],306:[2,65.8],401:[3,115.8],402:[2,65.3],403:[2,65.4],404:[3,97.5],405:[2,54.5],406:[2,64.3],501:[3,136.5],502:[2,70],503:[2,64.8],504:[3,98.8],505:[2,58.7],506:[2,77.3],601:[3,105.7],602:[2,59.8],603:[2,64.8],604:[3,94.6],605:[2,48.8],606:[2,59.7],701:[3,123.6],702:[2,62.4],703:[2,64.8],704:[3,94.6],705:[2,51.4],706:[2,65.4],801:[3,123.6],802:[2,62.4],803:[2,64.8],804:[3,94.6],805:[2,51.4],806:[2,65.4],901:[3,123.7],902:[2,62.4],903:[2,69.2],904:[3,102.3],905:[2,51.4],906:[2,65.4],1001:[3,123.7],1002:[2,62.4],1003:[2,59.7],1004:[3,82.4],1005:[2,51.4],1006:[2,65.4],1101:[3,123.7],1102:[2,65.3],1103:[2,65.2],1104:[3,98.3],1105:[2,54.5],1106:[2,70.6],1201:[3,123.7],1202:[2,65.3],1203:[2,65.2],1204:[3,98.3],1205:[2,54.5],1206:[2,70.6],1301:[3,122.5],1302:[2,65.2],1303:[2,64.7],1304:[3,97.8],1305:[2,54],1306:[2,70.2],1401:[3,111.9],1402:[2,58.4],1403:[2,64.6],1404:[3,94.9],1405:[2,47.4],1406:[2,61.5],1501:[3,112.6],1502:[2,58.4],1503:[2,66.1],1504:[3,96.9],1505:[2,47.4],1506:[2,60.9],1601:[3,110],1602:[2,58.4],1603:[2,58.2],1604:[3,88.9],1605:[2,47.4],1606:[2,58.7],1701:[3,114],1702:[2,58.4],1703:[2,58.2],1704:[3,93.9],1705:[2,47.4],1706:[2,58.7],1801:[3,99.1],1802:[2,58.4],1803:[2,58.2],1804:[3,78.5],1805:[2,47.4],1806:[2,56.1]};var Nt=i=>document.querySelector(i),hn=i=>[...document.querySelectorAll(i)],Fs=matchMedia("(prefers-reduced-motion:reduce)").matches,tf=window.ASSETS,G={mode:"home",block:"a",floor:10,apt:0,rooms:0,max:140,time:0},Gt=null,ne=null,Ce=null,Ns=null,cn=null,_r=10,Bs=0,Gi=null,Oe={},Ax=Array.from({length:16},(i,t)=>18-t),Fn=()=>innerWidth>=900,Nn=()=>Z.T[G.block],xr=(i,t)=>`${i}0${t}`,$o=(i,t)=>Wo[xr(i,t)],ef=(i,t)=>{let e=$o(i,t);return e&&(!G.rooms||e[0]===G.rooms)&&e[1]<=G.max},Jo=i=>String(i).replace(".",",")+" м²",Rx=i=>[1,2,3,4,5,6].filter(t=>ef(i,t)).length,Cx=(i,t,e,n)=>i%10===1&&i%100!==11?t:i%10>1&&i%10<5&&(i%100<10||i%100>20)?e:n,nf={a:"блок А",b:"блок Б"},Ko=(i=G.apt)=>G.block==="a"?`Квартира ${xr(G.floor,i)}`:`Квартира ${i}`,gr=i=>G.block==="a"?xr(G.floor,i):`Кв. ${i}`,Sc=i=>{let t=Nt("#toast");t.textContent=i,t.classList.add("on"),clearTimeout(Sc.t),Sc.t=setTimeout(()=>t.classList.remove("on"),3400)},Os=i=>i.mode==="home"?"":i.mode==="yard"?"dvor":i.mode==="list"?"kvartiry":[i.block,i.floor,...i.apt||i.mode==="tour"?[i.apt||0]:[],...i.mode==="tour"?["vnutri"]:[]].join("-"),sf=i=>{if(i=i.replace(/^#/,""),!i)return{mode:"home"};if(i==="dvor")return{mode:"yard"};if(i==="kvartiry")return{mode:"list"};let[t,e,n,s]=i.split("-");return!/^[ab]$/.test(t)||!(+e>=3&&+e<=18)?{mode:"home"}:{mode:s?"tour":"floor",block:t,floor:+e,apt:+n>=1&&+n<=6?+n:0}},Ec=0,rf=(i,t)=>{try{let e=location.href.split("#")[0]+(Os(i)?"#"+Os(i):"");t?history.replaceState({d:Ec,prev:history.state?.prev},"",e):history.pushState({d:++Ec,prev:Os(G)},"",e)}catch{}};function Fe(i,t={}){if(i={...G,...i},Bs&&!t.force)return;!(Os(i)===Os(G))&&!t.pop&&rf(i,t.rep||i.mode===G.mode&&i.mode!=="home"),af(i)}var Px=()=>G.mode==="tour"?{mode:"floor"}:G.mode==="floor"&&G.apt?{apt:0}:{mode:"home",apt:0},Ix=()=>G.mode==="tour"?G.block==="a"?`${G.floor} этаж, все квартиры`:`${G.floor} этаж`:G.mode==="floor"&&G.apt?"Все квартиры этажа":"К дому",Qo=()=>Fn()?[new B(8,19,172),new B(0,34,0),32]:[new B(6,20,226),new B(0,30,0),46],wc=i=>{let t=Z.T[i].x;return Fn()?[new B(t*48,26,118),new B(t*27,31,-6),32]:[new B(t*48,26,150),new B(t*27,30,-6),42]},Lx=()=>[new B(-7,3.2,43),new B(1,Fn()?13:15,-12),Fn()?50:66];function Yo([i,t,e],n=1700){Fs&&(n=1),Ce={p0:Z.cam.position.clone(),t0:Z.orbit.target.clone(),p1:i,t1:t,f0:Z.cam.fov,f1:e,s:performance.now(),ms:n},Z.orbit.enabled=!1}function of(i){let t=Nn(),e=Ne(G.floor)+.6,n=new B(27*t.x,e,-6),s=Fn()?1:2.05,r=i?new B(-13*t.x,38,31).multiplyScalar(s):Z.cam.position.clone().sub(Z.orbit.target);return[n.clone().add(r),n,32]}function vr(){let i=Fn(),t=G.mode;Z.shift.tx=!i||t==="tour"?0:t==="floor"||t==="list"?.13:.1;let e=Nt(t==="list"?"#list":t==="floor"?"#floor":t==="yard"?"#yn":"#hero");Z.shift.ty=i||t==="tour"?0:-(e.offsetHeight+54+(t==="home"?66:0)-(t==="home"?92:104))/2/innerHeight}function Zu(i,t){let e=Z.T[i];e.to!==t&&(e.a=Math.min(e.cut,Re+9),e.to=t,e.s=performance.now())}function af(i){let t={...G};Object.assign(G,i);let e=t.mode!=="floor"||t.block!==G.block,n=G.mode;if(n==="tour"||t.mode==="tour"&&n!=="tour"){let s=t.mode!=="tour"||t.floor!==G.floor||t.block!==G.block;if(n==="tour"&&!s){if(t.apt===G.apt){Ze();return}if(ne.room().f===0){lf(),Ze();return}return Ju(`${Ko()}, ${G.floor} этаж`,()=>{ne.shoot(G.block,G.floor,G.apt),ne.place(Wi(G.apt).find(r=>r.k==="living")),Gi=null,Ze()})}return Ju(n==="tour"?`${Ko(G.apt||4)}, ${G.floor} этаж`:"",async()=>{await jo(),n==="tour"?Ux(t):(t.mode==="tour"&&Nx(),Tc()),Ze()})}Tc(!e),Ze()}function Tc(i){let t=G.mode;document.body.dataset.mode=t,vr();for(let e in Z.T)(t!=="floor"||e!==G.block)&&Zu(e,999);if(t==="floor"){let e=Nn(),n=()=>{Dx(),Zu(G.block,Ne(G.floor)+.02)};Gt?n():jo().then(()=>{G.mode==="floor"&&(n(),Ze())},()=>{}),Yo(of(!i),i?650:1800)}else t==="yard"?Yo(Lx(),2200):Yo(G.focus?wc(G.focus):Qo(),1800);Z.dirty=1}var $u=null,jo=()=>$u??=(async()=>{document.body.classList.add("busy"),await new Promise(n=>setTimeout(n,20)),Gt=qu(tf),Gt.evening(G.time),await Gt.load(G.time>.5?"eve":"day"),ne=Yu(Gt);let i=new mn(gi.map(([n,s])=>new gt(n+Math.sign(n)*.75,-(s+(s>5?.75:-.75))))),t=new te(new jn(i,{depth:.34,bevelEnabled:!1}),pe("#ddd6ca"));t.rotation.x=-Math.PI/2,t.position.y=-.36,t.receiveShadow=!0,Gt.slab=t,Gt.hl={};for(let n=1;n<=6;n++){let s=[],r=[];for(let l of Gt.P.rooms)if(l.f===n)for(let[c,h,f,p]of l.rects){let u=s.length/3;s.push(c,.03,p,f,.03,p,f,.03,h,c,.03,h),r.push(u,u+1,u+2,u,u+2,u+3)}let o=new ye;o.setAttribute("position",new Jt(s,3)),o.setIndex(r);let a=new te(o,new ge({color:"#e8622f",transparent:!0,opacity:.42,depthWrite:!1,side:2}));a.renderOrder=3,a.visible=!1,Gt.hl[n]=a}document.body.classList.remove("busy"),Z.dirty=1,Gt.env(Z.env.texture,.5);let e=new Tn;return e.add(Gt.group),e.background=Z.skyRT.texture,Z.r.toneMapping=Co,await Z.r.compileAsync(e,Z.cam),setTimeout(()=>Gt.load(G.time>.5?"day":"eve"),2500),Gt})().catch(i=>{throw console.error(i),$u=null,document.body.classList.remove("busy"),Sc("Не удалось загрузить квартиры. Проверьте интернет и попробуйте ещё раз."),i});function Dx(){let i=Nn();Gt.mirror(i.x<0),i.g.add(Gt.group,Gt.slab);for(let t in Gt.hl)Gt.hl[t].scale.x=i.x,i.g.add(Gt.hl[t]),Gt.hl[t].position.y=Ne(G.floor);Gt.slab.scale.x=i.x,Gt.slab.position.y=Ne(G.floor)-.36,Gt.group.position.set(0,Ne(G.floor)+.02,0),Gt.group.visible=!0,Gt.env(Z.env.texture,.5),Gt.mode(!0,Ne(G.floor)+.02),Z.dirty=1}function Wi(i){return Go().rooms.filter(t=>t.f===i)}function Ux(i){document.body.dataset.mode="tour",vr(),Z.shift.x=Z.shift.y=0,ne.enter(G.block),G.apt||(G.apt=4),ne.shoot(G.block,G.floor,G.apt);let t=Wi(G.apt).find(e=>e.k==="living");ne.place(t),Gi=null,Nt("#hint").classList.add("on"),setTimeout(()=>Nt("#hint").classList.remove("on"),6500)}function lf(){let i=Wi(G.apt).find(t=>t.k==="living");ne.toRoom(i)}function Nx(){for(let i in Z.T){let t=Z.T[i];t.cut=G.mode==="floor"&&i===G.block?Ne(G.floor)+6:999,t.to=null}if(Z.cam.fov=32,Ce=null,Z.cam.rotation.set(0,0,0),G.mode==="floor"){let[i,t]=of(!0);Z.orbit.target.copy(t),Z.cam.position.copy(i).add(new B(0,9,6))}else{let[i,t]=Qo();Z.cam.position.copy(i),Z.orbit.target.copy(t)}}function Ju(i,t){Bs=1,Nt("#fade").textContent=i,Nt("#fade").classList.add("on"),setTimeout(async()=>{try{await t()}catch(e){console.error(e),G.mode="home",Tc(),Ze()}requestAnimationFrame(()=>requestAnimationFrame(()=>{Nt("#fade").classList.remove("on"),Bs=0}))},Fs?20:340)}var Fx=i=>{let t=Wi(i),e=Nn().x,n=t.flatMap(c=>c.rects.flatMap(h=>[h[0]*e,h[2]*e])),s=t.flatMap(c=>c.rects.flatMap(h=>[h[1],h[3]])),r=Math.min(...n)-.5,o=Math.min(...s)-.5,a=Math.max(...n)-r+.5,l=Math.max(...s)-o+.5;return`<svg viewBox="${r} ${o} ${a} ${l}" role="group" aria-label="План квартиры">${t.map(c=>`<g data-room="${c.id}" tabindex="0" role="button" aria-label="${c.n}">${c.rects.map(h=>`<rect x="${Math.min(h[0]*e,h[2]*e)-.05}" y="${h[1]-.05}" width="${h[2]-h[0]+.1}" height="${h[3]-h[1]+.1}"/>`).join("")}</g>`).join("")}<g class="me"><path d="M0 0L-.9 -1.7H.9z"/><circle r=".3"/></g></svg>`},Ku="";function Ze(){let i=G.mode,t=G.block==="a";document.body.dataset.mode=i,document.body.dataset.block=G.block,document.body.dataset.time=G.time>.5?"eve":"day",document.body.classList.toggle("picked",!!G.apt&&i==="floor"),Nt("#back").hidden=i==="home",Nt("#backt").textContent=Ix(),hn("#menu [data-go]").forEach(n=>n.setAttribute("aria-current",n.dataset.go==={floor:"list",list:"list",tour:"tour",yard:"yard",home:"home"}[i])),hn(".blocks button").forEach(n=>n.setAttribute("aria-pressed",n.dataset.b===G.block)),hn("#time button").forEach(n=>n.setAttribute("aria-pressed",+n.dataset.t===G.time)),Nt("#rail .fl").innerHTML=Ax.map(n=>`<button data-f="${n}" ${i==="floor"&&n===G.floor?'aria-current="true"':""} class="${t&&!Rx(n)?"none":""}" aria-label="${n} этаж">${n}</button>`).join(""),Zo(_r,1);let e=Nt("#rail [aria-current]")||Nt("#rail .mk");if(e&&!Fn()){let n=e.parentElement;n.scrollLeft=e.offsetLeft-n.clientWidth/2+24}if(hn(".up").forEach(n=>n.disabled=G.floor>=18),hn(".dn").forEach(n=>n.disabled=G.floor<=3),hn(".fnum").forEach(n=>n.textContent=G.floor+" этаж"),i==="floor"&&(Nt("#fsub").textContent=t?"Блок А":"Блок Б. Планировки показаны по аналогии с блоком А.",Nt("#flats").innerHTML=[1,2,3,4,5,6].map(n=>{let s=$o(G.floor,n);return`<button data-k="${n}" ${n===G.apt?'aria-current="true"':""}><b>${gr(n)}</b><span>${s[0]} комн.</span><span>${t?Jo(s[1]):""}</span></button>`}).join(""),Nt("#card").hidden=!G.apt,G.apt)){let n=$o(G.floor,G.apt);Nt("#cn").textContent=Ko(),Nt("#cd").textContent=t?`${n[0]} комнаты, ${Jo(n[1])}`:`${n[0]} комнаты, площадь уточняйте у застройщика`,Nt("#crooms").innerHTML=G.floor===10&&t?Wi(G.apt).filter(s=>s.a).map(s=>`<li><span>${s.n}</span><span>${s.a}</span></li>`).join(""):"",Nt("#src").hidden=!t,Nt("#src").href=`https://amanatcity.kg/flats/aman-kvartira-${xr(G.floor,G.apt)}/`,Nt("#card").scrollTop=0}if(Nt("#labels").innerHTML=i==="floor"?[1,2,3,4,5,6].map(n=>`<button data-k="${n}" class="${n===G.apt?"on":""}" tabindex="-1" style="opacity:0;pointer-events:none">${gr(n)}</button>`).join(""):i==="tour"?[1,2,3,4,5,6].map(n=>`<button data-k="${n}" tabindex="-1" style="opacity:0;pointer-events:none">${gr(n)}</button>`).join(""):"",i==="list"&&Ox(),!Fn()&&i!=="tour"&&vr(),i==="tour"){Nt("#tflats").innerHTML=[1,2,3,4,5,6].map(s=>`<button data-k="${s}" ${s===G.apt?'aria-current="true"':""}>${gr(s)}</button>`).join("");let n=G.apt+G.block;Ku!==n&&(Ku=n,Nt("#plan").innerHTML=Fx(G.apt),Nt("#trooms").innerHTML=Wi(G.apt).map(s=>`<button data-room="${s.id}">${s.n}</button>`).join(""),Gi=null),Nt("#tnote").hidden=t&&G.floor===10,Nt("#tnote").textContent=t?"Внутри показана планировка 10 этажа.":"Планировка по аналогии с блоком А."}if(Gt)for(let n in Gt.hl)Gt.hl[n].visible=i==="floor"&&+n===G.apt;Z.dirty=1}function Ox(){let i=Object.keys(Wo).map(t=>[+t.slice(0,-2),+t.at(-1),...Wo[t]]).filter(([t,e])=>ef(t,e)).sort((t,e)=>e[0]-t[0]||t[1]-e[1]);Nt("#lh").textContent=i.length?`${i.length} ${Cx(i.length,"квартира","квартиры","квартир")}`:"Ничего не нашлось",Nt("#lempty").hidden=!!i.length,Nt("#maxv").textContent=G.max+" м²",hn("#rooms button").forEach(t=>t.setAttribute("aria-pressed",+t.dataset.r===G.rooms)),Nt("#ls").innerHTML=i.map(([t,e,n,s])=>`<button data-f="${t}" data-k="${e}"><b>${xr(t,e)}</b><span>${t} этаж</span><span>${n} комн.</span><span>${Jo(s)}</span></button>`).join("")}function Zo(i,t){i===_r&&!t||(_r=i,Nt("#tip").innerHTML=`<b>${i} этаж</b><i>Открыть</i>`,hn("#rail .fl button").forEach(e=>e.classList.toggle("mk",G.mode!=="floor"&&+e.dataset.f===i)),Z.dirty=1)}var Xo=i=>{i=_n(i,3,18),(i!==G.floor||G.mode!=="floor"&&G.mode!=="tour")&&Fe({mode:G.mode==="tour"?"tour":"floor",floor:i,apt:G.mode==="floor"||G.mode==="tour"?G.apt:0})},Bx=i=>{i!==G.time&&(Ns={a:G.time,b:i,s:performance.now()},G.time=i,Gt&&Gt.load(i?"eve":"day").then(()=>Z.dirty=1),Ze())};function zx(){let i=(u,g)=>Nt(u).addEventListener("click",g),t=(u,g,v)=>i(u,d=>{let _=d.target.closest(g);_&&v(_,d)});i("#back",()=>{if(Bs)return;let u={...G,...Px()},g=!1;try{g=history.state?.prev===Os(u)}catch{}g&&u.mode!==G.mode?history.back():Fe(u,{rep:!0})}),i("#logo",()=>{G.focus=null,Fe({mode:"home",apt:0})}),t("#menu","[data-go]",u=>{let g=u.dataset.go;G.focus=null,g==="tour"?G.mode!=="tour"&&Fe({mode:"tour",apt:G.apt||4}):Fe({mode:g,apt:0})}),i("#hwalk",()=>Fe({mode:"tour",block:G.block,floor:_r,apt:4})),i("#hpick",()=>Fe({mode:"list"})),hn(".blocks").forEach(u=>u.addEventListener("click",g=>{let v=g.target.closest("button");if(!v)return;let d=v.dataset.b;G.mode==="floor"||G.mode==="tour"?d!==G.block&&Fe({block:d}):(G.block=d,G.focus=d,G.mode!=="home"?Fe({mode:"home"}):(Yo(wc(d),1700),Ze()))})),t("#rail .fl","button",u=>Xo(+u.dataset.f)),Nt("#rail .fl").addEventListener("pointerover",u=>{let g=u.target.closest("button");g&&G.mode==="home"&&Zo(+g.dataset.f)}),hn(".up").forEach(u=>u.addEventListener("click",()=>Xo(G.floor+1))),hn(".dn").forEach(u=>u.addEventListener("click",()=>Xo(G.floor-1))),t("#flats","button",u=>Fe({apt:+u.dataset.k===G.apt?0:+u.dataset.k})),t("#labels","button",u=>Fe({apt:+u.dataset.k})),t("#tflats","button",u=>{let g=+u.dataset.k;g===G.apt?lf():Fe({apt:g})}),t("#rooms","button",u=>{G.rooms=+u.dataset.r,Ze()}),Nt("#max").addEventListener("input",u=>{G.max=+u.target.value,Ze()}),t("#ls","button",u=>Fe({mode:"floor",block:"a",floor:+u.dataset.f,apt:+u.dataset.k})),i("#reset",()=>{G.rooms=0,G.max=140,Nt("#max").value=140,Ze()}),i("#enter",()=>Fe({mode:"tour"}));for(let u of["#plan","#trooms"])t(u,"[data-room]",g=>ne.toRoom(Gt.P.rooms[+g.dataset.room]));Nt("#plan").addEventListener("keydown",u=>{let g=u.target.closest("[data-room]");g&&/Enter| /.test(u.key)&&ne.toRoom(Gt.P.rooms[+g.dataset.room])}),i("#lift",()=>{ne.toRoom(Gt.P.rooms[0])}),t("#time","button",u=>Bx(+u.dataset.t)),hn(".ask").forEach(u=>u.addEventListener("click",()=>{let g=$o(G.floor,G.apt);Nt("#msg").value=`Здравствуйте! Интересует ЖК Aman, ${nf[G.block]}, ${G.floor} этаж, ${Ko().toLowerCase()}, ${g[0]} комн.${G.block==="a"?", "+Jo(g[1]):""}. Подскажите, пожалуйста, цену и когда можно посмотреть.`,Nt("#dlg").showModal()})),i("#copy",async()=>{try{await navigator.clipboard.writeText(Nt("#msg").value)}catch{Nt("#msg").select(),document.execCommand("copy")}Nt("#copy").textContent="Скопировано",setTimeout(()=>Nt("#copy").textContent="Скопировать текст",1800)}),i("#dx",()=>Nt("#dlg").close()),addEventListener("popstate",u=>{Ec=u.state?.d??0;let g={apt:0,...sf(location.hash)};Nt("#dlg").open&&Nt("#dlg").close(),af({...G,...g})});let e=Nt("#c"),n=new Ao,s=new gt,r=(u,g)=>(s.set(u.clientX/innerWidth*2-1,1-u.clientY/innerHeight*2),n.setFromCamera(s,g),n),o=u=>{r(u,Z.cam);let g=null;for(let v in Z.T){let d=Z.T[v],_=G.mode==="floor"&&v===G.block?Ne(G.floor):Re,w=d.u.pick;if(_>8.5){w.scale.y=(_-8.4)/(Re-8.4),w.position.y=(_+8.4)/2,w.updateMatrixWorld(!0);let M=n.intersectObject(w,!1)[0];M&&(!g||M.distance<g.d)&&(g={d:M.distance,b:v,f:_n(Math.floor((M.point.y-8.4)/3.3-1e-4)+3,3,18),top:M.point.y>_-.02})}}if(G.mode==="floor"){let v=Nn(),d=Ne(G.floor)+1,_=n.ray,w=(d-_.origin.y)/_.direction.y;if(w>0){let M=v.g.worldToLocal(_.origin.clone().addScaledVector(_.direction,w)),y=Gt&&Go().cell(M.x*v.x,M.z);if(y&&y.k!=="out"&&(!g||g.b===G.block||w<g.d))return{apt:y.room?.f||y.op?.f||0,plan:1}}if(g?.b===G.block&&g.top)return null}return g};window.__pick=o,e.addEventListener("pointerdown",u=>{cn={x:u.clientX,y:u.clientY,x0:u.clientX,y0:u.clientY,m:0},G.mode==="tour"&&e.setPointerCapture(u.pointerId)}),e.addEventListener("pointermove",u=>{if(cn){let g=u.clientX-cn.x,v=u.clientY-cn.y;if(cn.x=u.clientX,cn.y=u.clientY,cn.m=Math.max(cn.m,Math.hypot(u.clientX-cn.x0,u.clientY-cn.y0)),cn.m>5&&G.mode==="tour"){let d=u.pointerType==="touch"?.0056:.0036;ne.turn(g*d,v*d)}}else if(u.pointerType==="mouse"){if(G.mode==="tour"){e.style.cursor="grab";return}let g=G.mode==="yard"?null:o(u);e.style.cursor=g&&(g.f||g.apt)?"pointer":"grab",g?.f&&(G.mode==="home"||G.mode==="list")&&(g.b!==G.block&&(G.block=g.b,Ze()),Zo(g.f))}});let a=u=>{let g=cn;if(cn=null,!g||g.m>(u.pointerType==="touch"?16:7)||u.type!=="pointerup")return;if(G.mode==="tour"){r(u,ne.cam);let d=ne.floorHit(n);if(d){let _=d[0]*ne.mir();ne.walkTo(_,d[1])&&l(u)}return}if(G.mode==="yard")return;let v=o(u);v&&(v.apt?Fe({apt:v.apt}):v.f&&(Zo(v.f),Fe({mode:"floor",block:v.b,floor:v.f,apt:0})))},l=u=>{let g=Nt("#dot");g.style.left=u.clientX+"px",g.style.top=u.clientY+"px",g.classList.remove("on"),g.offsetWidth,g.classList.add("on")};e.addEventListener("touchend",u=>u.preventDefault(),{passive:!1}),e.addEventListener("pointerup",a),e.addEventListener("pointercancel",a),addEventListener("keydown",u=>{if(!(Nt("#dlg").open||/TEXTAREA/.test(u.target.tagName)||u.target.type==="range")){if(u.key==="Escape"&&G.mode!=="home"){Nt("#back").click();return}if(G.mode==="floor"&&(u.key==="ArrowUp"||u.key==="ArrowDown")){u.preventDefault(),Xo(G.floor+(u.key==="ArrowUp"?1:-1));return}Oe[u.code]=1,G.mode==="tour"&&/^Arrow/.test(u.code)&&u.preventDefault()}}),addEventListener("keyup",u=>{Oe[u.code]=0}),addEventListener("blur",()=>{for(let u in Oe)Oe[u]=0});let c=Nt("#joy"),h=Nt("#joy i"),f=u=>{let g=c.getBoundingClientRect(),v=(u.clientX-g.left-g.width/2)/(g.width/2),d=(u.clientY-g.top-g.height/2)/(g.height/2),_=Math.hypot(v,d);_>1&&(v/=_,d/=_),Oe.jx=v,Oe.jy=-d,h.style.transform=`translate(${v*26}px,${d*26}px)`},p=()=>{Oe.jx=Oe.jy=0,h.style.transform=""};c.addEventListener("pointerdown",u=>{c.setPointerCapture(u.pointerId),f(u)}),c.addEventListener("pointermove",u=>{u.buttons&&f(u)}),c.addEventListener("pointerup",p),c.addEventListener("pointercancel",p),addEventListener("resize",()=>{if(ko(),vr(),G.mode==="home"&&!Ce){let[u,g,v]=G.focus?wc(G.focus):Qo();Z.cam.position.copy(u),Z.orbit.target.copy(g),Z.cam.fov=v}})}var Ac=0,bc=0,ju=0,qo=0,Rc=0,Qu="",Ye=new B,Cc=i=>[(Ye.x+1)/2*innerWidth,(1-Ye.y)/2*innerHeight];function cf(i){requestAnimationFrame(cf);let t=Math.min((i-Ac)/1e3,.1);if(Ac=i,document.hidden)return;if(!Ce&&!Bs&&t<.099&&Rc<3&&(bc+=t,++ju===30&&(bc/30>.0205&&Z.r.getPixelRatio()>.7&&(Z.r.setPixelRatio(Z.r.getPixelRatio()*.85),ko()),ju=bc=0)),Ns){let s=_n((i-Ns.s)/(Fs?1:1e3)),r=re(Ns.a,Ns.b,Cs(s));xc(r,s>=1),Gt&&Gt.evening(r),s>=1&&(Ns=null,G.mode==="tour"&&(ne.shoot(G.block,G.floor,G.apt),Gi=null))}if(G.mode==="tour"&&ne&&document.body.dataset.mode==="tour"&&Gt.group.parent!==Z.T[G.block].g){kx(i,t);return}if(Z.city.update(i/1e3),Ce){let s=_n((i-Ce.s)/Ce.ms),r=Cs(s);Z.cam.position.lerpVectors(Ce.p0,Ce.p1,r),Z.orbit.target.lerpVectors(Ce.t0,Ce.t1,r),Z.cam.fov=re(Ce.f0,Ce.f1,r),Z.cam.lookAt(Z.orbit.target),s>=1&&(Ce=null,Z.orbit.enabled=!0)}else{let s=Z.orbit,r=G.mode;s.minDistance=r==="floor"?22:r==="yard"?14:60,s.maxDistance=r==="floor"?Fn()?90:130:r==="yard"?75:290,s.minPolarAngle=r==="floor"?.1:r==="yard"?1.1:.5,s.maxPolarAngle=r==="floor"?1.15:r==="yard"?1.72:1.62,s.update(),Z.cam.position.y<2.2&&(Z.cam.position.y=2.2)}for(let s in Z.T){let r=Z.T[s];if(r.to===null&&(r.a=r.cut,r.to=G.mode==="floor"&&s===G.block?Ne(G.floor)+.02:999,r.s=i),r.cut!==r.to){let o=_n((i-r.s)/(Fs?1:r.to>200?1100:1300));r.cut=o>=1?r.to:re(Math.min(r.a,Re+9),Math.min(r.to,Re+9),Cs(o)),r.to>200&&r.cut>Re+8.9&&(r.cut=r.to=999)}r.clip.constant=r.cut}if(Gt&&Gt.group.parent){let s=G.mode==="floor"||Nn().cut<200&&Gt.group.parent===Nn().g;G.mode!=="floor"&&Z.T.a.cut>200&&Z.T.b.cut>200?Gt.group.visible=Gt.slab.visible=!1:s&&(Gt.group.visible=Gt.slab.visible=!0)}let e=G.mode==="home"||G.mode==="list";for(let s in Z.T)Z.T[s].u.ring.visible=e&&s===G.block;if(e){let s=Nn(),r=s.u.ring;r.position.y=re(r.position.y,Ne(_r),.25),s.u.band.opacity=Fs?.36:.32+.1*Math.sin(i/420);let o=9,a=0,l=0;for(let[h,f]of[[-14.8,-.7],[-14.8,13.7],[14.8,13.7],[14.8,-13.7],[-11.7,-13.7]])Ye.set(h,r.position.y+1.6,f),s.t.localToWorld(Ye).project(Z.cam),Ye.x<o&&(o=Ye.x,a=Ye.y,l=Ye.z);Ye.set(o,a,l);let c=Cc();Nt("#tip").style.transform=`translate(${c[0].toFixed(1)}px,${c[1].toFixed(1)}px) translate(calc(-100% - 10px),-50%)`,Nt("#tip").classList.toggle("on",G.mode==="home"&&!Ce&&l<1&&c[0]>90)}else Nt("#tip").classList.remove("on");if(G.mode==="floor"&&Gt){let s=Nt("#labels").children,r=Nn(),o=!Ce||i-Ce.s>Ce.ms*.7;for(let a=0;a<s.length;a++){let l=Wi(a+1).find(h=>h.k==="living").rects[0];Ye.set((l[0]+l[2])/2*r.x,Ne(G.floor)+1.2,(l[1]+l[3])/2),r.g.localToWorld(Ye).project(Z.cam);let c=Cc();s[a].style.transform=`translate(${c[0].toFixed(1)}px,${c[1].toFixed(1)}px) translate(-50%,-50%)`,s[a].style.opacity=o?1:0,s[a].style.pointerEvents=o?"auto":"none"}}Ho(Z.cam);let n=G.mode==="floor"&&Nn().cut<Ne(G.floor)+8;vc(Z.scene,Z.cam,Z.expo*(n?re(1.18,1,Z.time):1))}function kx(i,t){let e=(Oe.KeyW||Oe.ArrowUp?1:0)-(Oe.KeyS||Oe.ArrowDown?1:0)+(Oe.jy||0),n=(Oe.KeyD?1:0)-(Oe.KeyA?1:0)+(Oe.jx||0),s=(Oe.ArrowLeft?1:0)-(Oe.ArrowRight?1:0),r=ne.C;r.yaw+=s*t*1.7;let o=Math.min(1,Math.hypot(e,n));if(o>.08){let u=2.3*t*o/Math.hypot(e,n),g=r.yaw;ne.nudge((-Math.sin(g)*e+Math.cos(g)*n)*u,(-Math.cos(g)*e-Math.sin(g)*n)*u)}let a=ne.step(i)||o>.08;qo=re(qo,a&&!Fs?1:0,.1),ne.apply(Math.sin(i/118)*.012*qo),ne.cam.fov=Fn()?66:80;let l=ne.room();if(l!==Gi){Gi=l,ne.last=l,ne.reflect(l),l.f&&l.f!==G.apt&&(G.apt=l.f,rf(G,1),Ze(),Gi=l),Nt("#rn").textContent=l.n,Nt("#ra").textContent=l.f===0?`${G.floor} этаж, ${nf[G.block]}`:G.block==="a"&&G.floor===10&&l.a?l.a:gr(l.f),hn("#trooms [data-room],#plan [data-room]").forEach(v=>v.classList.toggle("on",+v.dataset.room===l.id));let g=Nt("#trooms .on");g&&(g.parentElement.scrollLeft=g.offsetLeft-60),Nt("#lift").classList.toggle("on",l.f===0)}let c=Nt("#plan .me");c&&c.setAttribute("transform",`translate(${r.x.toFixed(2)} ${r.z.toFixed(2)}) rotate(${(-r.yaw*57.2958).toFixed(1)})`);let h=[r.x,r.z,r.yaw,r.pitch,qo,Z.w,Z.h,Z.r.getPixelRatio()].map(u=>u.toFixed(3)).join();if(h===Qu&&!Z.dirty){Rc++;return}Qu=h,Z.dirty=0,Rc=0,Ho(ne.cam),vc(ne.scene,ne.cam,re(1.75,1.5,Z.time),Co);let f=Nt("#labels").children,p=Gt.P.ops.filter(u=>u.ent);for(let u=0;u<f.length;u++){let g=p.find(d=>Hx(d)===u+1),v=l.f===0&&g;if(v){Ye.set((g.r[0]+g.r[2])/2*ne.mir(),2.3,(g.r[1]+g.r[3])/2),ne.cam.parent.localToWorld(Ye).project(ne.cam),v=Ye.z<1&&Math.abs(Ye.x)<.95;let d=Cc();f[u].style.transform=`translate(${d[0].toFixed(1)}px,${d[1].toFixed(1)}px) translate(-50%,-50%)`}f[u].style.opacity=v?1:0,f[u].style.pointerEvents=v?"auto":"none"}}var Hx=i=>i.flat??=(()=>{let t=(i.r[0]+i.r[2])/2,e=(i.r[1]+i.r[3])/2;for(let n=.2;n<.9;n+=.1)for(let[s,r]of[[n,0],[-n,0],[0,n],[0,-n]]){let o=Gt.P.cell(t+s,e+r);if(o.room?.f)return o.room.f}return 0})();async function Vx(){let i=Z.r,t=Object.values(Z.T).map(r=>r.t),e=async(r,o)=>{let a=new Tn,l=new te(new an(.01,.01),new ge({clippingPlanes:r}));l.frustumCulled=!1,a.add(l),i.render(a,Z.cam),await i.compileAsync(o,Z.cam,Z.scene)};i.debug.checkShaderErrors=!1,i.toneMapping=Ts;let n=t.map(r=>r.parent);t.forEach(r=>r.removeFromParent()),await e(null,Z.scene),t.forEach((r,o)=>n[o].add(r));for(let r of t)await e([Z.T.a.clip],r);window.__warm=i.info.programs.length}async function Gx(){let i=sf(location.hash);G.time=0;try{await Lu(Nt("#c"),tf,0)}catch(s){console.error(s),Nt("#load").textContent="Не удалось запустить 3D. Откройте страницу в свежем Chrome или Safari.";return}ko();let[t,e,n]=Qo();Z.cam.position.copy(t),Z.orbit.target.copy(e),Z.cam.fov=n,Z.orbit.update(),zx(),vr(),Z.shift.x=Z.shift.tx,Z.shift.y=Z.shift.ty,Ze(),Ho(Z.cam),await Vx(),requestAnimationFrame(s=>{Ac=s,cf(s),document.body.classList.add("live"),window.ready=!0;try{history.replaceState({d:0},"",location.href)}catch{}i.mode!=="home"&&Fe(i,{pop:1}),window.__want&&window.__want.click();let r=()=>{if(Ce||Bs)return setTimeout(r,800);jo().catch(()=>{})};setTimeout(r,Qn?1800:1200)}),window.__t={S:G,W:Z,nav:Fe,interior:jo,get I(){return Gt},get K(){return ne}}}Promise.race([document.fonts.load("600 58px Golos","КОФЕ"),new Promise(i=>setTimeout(i,900))]).finally(Gx);})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
