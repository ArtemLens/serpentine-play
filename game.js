globalThis.rideResources={"version":"0.5.2","defaultPlace":"dolomites","maps":{"forbs":"./assets/forbs.png?v=a9d25f20","pasture":"./assets/pasture.jpg?v=c97120ad","cirrus":"./assets/cirrus.png?v=a4cc7bd6","spruce":"./assets/spruce.jpg?v=bce085ea","needles":"./assets/needles.png?v=d7e9cbc8","treeline":"./assets/treeline.png?v=47eecdf","limestone":"./assets/limestone.png?v=62b24bae","massif":"./assets/massif.png?v=ea64cfc3","western":"./assets/western.png?v=6ffb9381","asphalt":"./assets/asphalt.jpg?v=a96dd6a0","aero":"./assets/aero.jpg?v=1e7ad257","clean":"./assets/clean.jpg?v=27c66ef7","roadN":"./assets/roadN.jpg?v=25dc3464","stone":"./assets/stone.jpg?v=d3d6d42e","stoneN":"./assets/stoneN.jpg?v=dc31b138","soil":"./assets/soil.jpg?v=cb697932"},"sounds":{"rolling":"./assets/rolling.mp3?v=7bbc7e6","carve":"./assets/carve.mp3?v=6cd5544e","air":"./assets/air.mp3?v=f06fbe63","shirt":"./assets/shirt.mp3?v=72ec2340","skid":"./assets/skid.mp3?v=12a0c259","contact":"./assets/contact.mp3?v=10d0f0c8","alpine":"./assets/alpine.mp3?v=b623238b"},"covers":{"dolomites":"./assets/dolomites.jpg?v=f2c277e4"},"board":"./assets/board.glb?v=b5e486d5","rider":"./assets/rider.glb?v=b7a81c9c","bytes":{"./assets/forbs.png":1954105,"./assets/pasture.jpg":1195394,"./assets/cirrus.png":4221597,"./assets/spruce.jpg":1269746,"./assets/needles.png":2286361,"./assets/treeline.png":3110155,"./assets/limestone.png":3784658,"./assets/massif.png":2687787,"./assets/western.png":2388671,"./assets/asphalt.jpg":731707,"./assets/aero.jpg":635143,"./assets/clean.jpg":697630,"./assets/roadN.jpg":776360,"./assets/stone.jpg":927082,"./assets/stoneN.jpg":1146788,"./assets/soil.jpg":826834,"./assets/board.glb":7228676,"./assets/rider.glb":24852776}};
(()=>{/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var $m=0,Id=1,Jm=2;var ks=1,Qm=2,Vo=3,Fi=0,zn=1,Mt=2,nr=0,As=1,Ld=2,Dd=3,Nd=4,e0=5;var es=100,t0=101,n0=102,i0=103,r0=104,s0=200,o0=201,a0=202,l0=203,Mc=204,Sc=205,c0=206,u0=207,h0=208,d0=209,f0=210,p0=211,m0=212,g0=213,x0=214,wc=0,Tc=1,Ac=2,Es=3,Ec=4,Cc=5,Rc=6,Pc=7,Fd=0,y0=1,v0=2,zi=0,kd=1,Ud=2,Od=3,Bd=4,zd=5,Vd=6,ol=7,bd="attached",_0="detached",Gd=300,ss=301,Us=302,$c=303,Jc=304,al=306,ai=1e3,qn=1001,Ao=1002,an=1003,Qc=1004;var Os=1005;var $t=1006,Go=1007;var hi=1008;var Ln=1009,Hd=1010,Wd=1011,Ho=1012,eu=1013,di=1014,fi=1015,Mi=1016,tu=1017,nu=1018,Wo=1020,Xd=35902,Kd=35899,qd=1021,Yd=1022,pi=1023,$i=1026,os=1027,Xo=1028,iu=1029,as=1030,ru=1031;var su=1033,ll=33776,cl=33777,ul=33778,hl=33779,ou=35840,au=35841,lu=35842,cu=35843,uu=36196,hu=37492,du=37496,fu=37488,pu=37489,dl=37490,mu=37491,gu=37808,xu=37809,yu=37810,vu=37811,_u=37812,bu=37813,Mu=37814,Su=37815,wu=37816,Tu=37817,Au=37818,Eu=37819,Cu=37820,Ru=37821,Pu=36492,Iu=36494,Lu=36495,Du=36283,Nu=36284,fl=36285,Fu=36286,b0=2200,M0=2201,S0=2202,Cs=2300,Rs=2301,bc=2302,Md=2303,Ss=2400,ws=2401,ka=2402,ku=2500,w0=2501,Zd=0,pl=1,Ko=2,T0=3200,ml=3201;var Uu=0,A0=1,Si="",Bt="srgb",On="srgb-linear",Ua="linear",Et="srgb";var Ms=7680;var Sd=519,E0=512,C0=513,R0=514,Ou=515,P0=516,I0=517,Bu=518,L0=519,Ic=35044,Bs=35048;var jd="300 es",Di=2e3,Eo=2001;function O2(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function B2(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Co(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function D0(){let n=Co("canvas");return n.style.display="block",n}var mm={},Ro=null;function Oa(...n){let e="THREE."+n.shift();Ro?Ro("log",e,...n):console.log(e,...n)}function N0(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Je(...n){n=N0(n);let e="THREE."+n.shift();if(Ro)Ro("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function ot(...n){n=N0(n);let e="THREE."+n.shift();if(Ro)Ro("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Ts(...n){let e=n.join(" ");e in mm||(mm[e]=!0,Je(...n))}function F0(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}var k0={[wc]:Tc,[Ac]:Rc,[Ec]:Pc,[Es]:Cc,[Tc]:wc,[Rc]:Ac,[Pc]:Ec,[Cc]:Es},ki=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},Cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],gm=1234567,Na=Math.PI/180,Ps=180/Math.PI;function Ni(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Cn[n&255]+Cn[n>>8&255]+Cn[n>>16&255]+Cn[n>>24&255]+"-"+Cn[e&255]+Cn[e>>8&255]+"-"+Cn[e>>16&15|64]+Cn[e>>24&255]+"-"+Cn[t&63|128]+Cn[t>>8&255]+"-"+Cn[t>>16&255]+Cn[t>>24&255]+Cn[i&255]+Cn[i>>8&255]+Cn[i>>16&255]+Cn[i>>24&255]).toLowerCase()}function _t(n,e,t){return Math.max(e,Math.min(t,n))}function $d(n,e){return(n%e+e)%e}function z2(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function V2(n,e,t){return n!==e?(t-n)/(e-n):0}function Fa(n,e,t){return(1-t)*n+t*e}function G2(n,e,t,i){return Fa(n,e,1-Math.exp(-t*i))}function H2(n,e=1){return e-Math.abs($d(n,e*2)-e)}function W2(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function X2(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function K2(n,e){return n+Math.floor(Math.random()*(e-n+1))}function q2(n,e){return n+Math.random()*(e-n)}function Y2(n){return n*(.5-Math.random())}function Z2(n){n!==void 0&&(gm=n);let e=gm+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function j2(n){return n*Na}function $2(n){return n*Ps}function J2(n){return(n&n-1)===0&&n!==0}function Q2(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function ey(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function ty(n,e,t,i,r){let s=Math.cos,o=Math.sin,a=s(t/2),l=o(t/2),c=s((e+i)/2),u=o((e+i)/2),h=s((e-i)/2),d=o((e-i)/2),f=s((i-e)/2),p=o((i-e)/2);switch(r){case"XYX":n.set(a*u,l*h,l*d,a*c);break;case"YZY":n.set(l*d,a*u,l*h,a*c);break;case"ZXZ":n.set(l*h,l*d,a*u,a*c);break;case"XZX":n.set(a*u,l*p,l*f,a*c);break;case"YXY":n.set(l*f,a*u,l*p,a*c);break;case"ZYZ":n.set(l*p,l*f,a*u,a*c);break;default:Je("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Li(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function Rt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var Vn={DEG2RAD:Na,RAD2DEG:Ps,generateUUID:Ni,clamp:_t,euclideanModulo:$d,mapLinear:z2,inverseLerp:V2,lerp:Fa,damp:G2,pingpong:H2,smoothstep:W2,smootherstep:X2,randInt:K2,randFloat:q2,randFloatSpread:Y2,seededRandom:Z2,degToRad:j2,radToDeg:$2,isPowerOfTwo:J2,ceilPowerOfTwo:Q2,floorPowerOfTwo:ey,setQuaternionFromProperEuler:ty,normalize:Rt,denormalize:Li},nf=class nf{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=_t(this.x,e.x,t.x),this.y=_t(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=_t(this.x,e,t),this.y=_t(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(_t(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(_t(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};nf.prototype.isVector2=!0;var lt=nf,Pt=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let l=i[r+0],c=i[r+1],u=i[r+2],h=i[r+3],d=s[o+0],f=s[o+1],p=s[o+2],x=s[o+3];if(h!==x||l!==d||c!==f||u!==p){let m=l*d+c*f+u*p+h*x;m<0&&(d=-d,f=-f,p=-p,x=-x,m=-m);let g=1-a;if(m<.9995){let w=Math.acos(m),b=Math.sin(w);g=Math.sin(g*w)/b,a=Math.sin(a*w)/b,l=l*g+d*a,c=c*g+f*a,u=u*g+p*a,h=h*g+x*a}else{l=l*g+d*a,c=c*g+f*a,u=u*g+p*a,h=h*g+x*a;let w=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=w,c*=w,u*=w,h*=w}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,r,s,o){let a=i[r],l=i[r+1],c=i[r+2],u=i[r+3],h=s[o],d=s[o+1],f=s[o+2],p=s[o+3];return e[t]=a*p+u*h+l*f-c*d,e[t+1]=l*p+u*d+c*h-a*f,e[t+2]=c*p+u*f+a*d-l*h,e[t+3]=u*p-a*h-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(r/2),h=a(s/2),d=l(i/2),f=l(r/2),p=l(s/2);switch(o){case"XYZ":this._x=d*u*h+c*f*p,this._y=c*f*h-d*u*p,this._z=c*u*p+d*f*h,this._w=c*u*h-d*f*p;break;case"YXZ":this._x=d*u*h+c*f*p,this._y=c*f*h-d*u*p,this._z=c*u*p-d*f*h,this._w=c*u*h+d*f*p;break;case"ZXY":this._x=d*u*h-c*f*p,this._y=c*f*h+d*u*p,this._z=c*u*p+d*f*h,this._w=c*u*h-d*f*p;break;case"ZYX":this._x=d*u*h-c*f*p,this._y=c*f*h+d*u*p,this._z=c*u*p-d*f*h,this._w=c*u*h+d*f*p;break;case"YZX":this._x=d*u*h+c*f*p,this._y=c*f*h+d*u*p,this._z=c*u*p-d*f*h,this._w=c*u*h-d*f*p;break;case"XZY":this._x=d*u*h-c*f*p,this._y=c*f*h-d*u*p,this._z=c*u*p+d*f*h,this._w=c*u*h+d*f*p;break;default:Je("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],h=t[10],d=i+a+h;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-l)*f,this._y=(s-c)*f,this._z=(o-r)*f}else if(i>a&&i>h){let f=2*Math.sqrt(1+i-a-h);this._w=(u-l)/f,this._x=.25*f,this._y=(r+o)/f,this._z=(s+c)/f}else if(a>h){let f=2*Math.sqrt(1+a-i-h);this._w=(s-c)/f,this._x=(r+o)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+h-i-a);this._w=(o-r)/f,this._x=(s+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(_t(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+o*a+r*c-s*l,this._y=r*u+o*l+s*a-i*c,this._z=s*u+o*c+i*l-r*a,this._w=o*u-i*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,r=-r,s=-s,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},rf=class rf{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(xm.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(xm.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*i),u=2*(a*t-s*r),h=2*(s*i-o*t);return this.x=t+l*c+o*h-a*u,this.y=i+l*u+a*c-s*h,this.z=r+l*h+s*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=_t(this.x,e.x,t.x),this.y=_t(this.y,e.y,t.y),this.z=_t(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=_t(this.x,e,t),this.y=_t(this.y,e,t),this.z=_t(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(_t(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Zh.copy(this).projectOnVector(e),this.sub(Zh)}reflect(e){return this.sub(Zh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(_t(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};rf.prototype.isVector3=!0;var z=rf,Zh=new z,xm=new Pt,sf=class sf{constructor(e,t,i,r,s,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c)}set(e,t,i,r,s,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],h=i[7],d=i[2],f=i[5],p=i[8],x=r[0],m=r[3],g=r[6],w=r[1],b=r[4],v=r[7],T=r[2],M=r[5],S=r[8];return s[0]=o*x+a*w+l*T,s[3]=o*m+a*b+l*M,s[6]=o*g+a*v+l*S,s[1]=c*x+u*w+h*T,s[4]=c*m+u*b+h*M,s[7]=c*g+u*v+h*S,s[2]=d*x+f*w+p*T,s[5]=d*m+f*b+p*M,s[8]=d*g+f*v+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-i*s*u+i*a*l+r*s*c-r*o*l}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*o-a*c,d=a*l-u*s,f=c*s-o*l,p=t*h+i*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return e[0]=h*x,e[1]=(r*c-u*i)*x,e[2]=(a*i-r*o)*x,e[3]=d*x,e[4]=(u*t-r*l)*x,e[5]=(r*s-a*t)*x,e[6]=f*x,e[7]=(i*l-c*t)*x,e[8]=(o*t-i*s)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return Ts("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(jh.makeScale(e,t)),this}rotate(e){return Ts("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(jh.makeRotation(-e)),this}translate(e,t){return Ts("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(jh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};sf.prototype.isMatrix3=!0;var ht=sf,jh=new ht,ym=new ht().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),vm=new ht().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ny(){let n={enabled:!0,workingColorSpace:On,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Et&&(r.r=Mr(r.r),r.g=Mr(r.g),r.b=Mr(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Et&&(r.r=To(r.r),r.g=To(r.g),r.b=To(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Si?Ua:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return Ts("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return Ts("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[On]:{primaries:e,whitePoint:i,transfer:Ua,toXYZ:ym,fromXYZ:vm,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Bt},outputColorSpaceConfig:{drawingBufferColorSpace:Bt}},[Bt]:{primaries:e,whitePoint:i,transfer:Et,toXYZ:ym,fromXYZ:vm,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Bt}}}),n}var xt=ny();function Mr(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function To(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var uo,Lc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{uo===void 0&&(uo=Co("canvas")),uo.width=e.width,uo.height=e.height;let r=uo.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=uo}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Co("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Mr(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Mr(t[i]/255)*255):t[i]=Mr(t[i]);return{data:t,width:e.width,height:e.height}}else return Je("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},iy=0,Po=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:iy++}),this.uuid=Ni(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push($h(r[o].image)):s.push($h(r[o]))}else s=$h(r);i.url=s}return t||(e.images[this.uuid]=i),i}};function $h(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Lc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Je("Texture: Unable to serialize Texture."),{})}var ry=0,Jh=new z,hn=class n extends ki{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=qn,r=qn,s=$t,o=hi,a=pi,l=Ln,c=n.DEFAULT_ANISOTROPY,u=Si){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ry++}),this.uuid=Ni(),this.name="",this.source=new Po(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new lt(0,0),this.repeat=new lt(1,1),this.center=new lt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ht,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Jh).x}get height(){return this.source.getSize(Jh).y}get depth(){return this.source.getSize(Jh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Je(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){Je(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Gd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ai:e.x=e.x-Math.floor(e.x);break;case qn:e.x=e.x<0?0:1;break;case Ao:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ai:e.y=e.y-Math.floor(e.y);break;case qn:e.y=e.y<0?0:1;break;case Ao:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};hn.DEFAULT_IMAGE=null;hn.DEFAULT_MAPPING=Gd;hn.DEFAULT_ANISOTROPY=1;var of=class of{constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s,l=e.elements,c=l[0],u=l[4],h=l[8],d=l[1],f=l[5],p=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+x)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(c+1)/2,v=(f+1)/2,T=(g+1)/2,M=(u+d)/4,S=(h+x)/4,y=(p+m)/4;return b>v&&b>T?b<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(b),r=M/i,s=S/i):v>T?v<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(v),i=M/r,s=y/r):T<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(T),i=S/s,r=y/s),this.set(i,r,s,t),this}let w=Math.sqrt((m-p)*(m-p)+(h-x)*(h-x)+(d-u)*(d-u));return Math.abs(w)<.001&&(w=1),this.x=(m-p)/w,this.y=(h-x)/w,this.z=(d-u)/w,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=_t(this.x,e.x,t.x),this.y=_t(this.y,e.y,t.y),this.z=_t(this.z,e.z,t.z),this.w=_t(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=_t(this.x,e,t),this.y=_t(this.y,e,t),this.z=_t(this.z,e,t),this.w=_t(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(_t(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};of.prototype.isVector4=!0;var bt=of,Dc=class extends ki{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:$t,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new bt(0,0,e,t),this.scissorTest=!1,this.viewport=new bt(0,0,e,t),this.textures=[];let r={width:e,height:t,depth:i.depth},s=new hn(r),o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:$t,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Po(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Pn=class extends Dc{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Ba=class extends hn{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=an,this.minFilter=an,this.wrapR=qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Nc=class extends hn{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=an,this.minFilter=an,this.wrapR=qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var jc=class jc{constructor(e,t,i,r,s,o,a,l,c,u,h,d,f,p,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c,u,h,d,f,p,x,m)}set(e,t,i,r,s,o,a,l,c,u,h,d,f,p,x,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=i,g[12]=r,g[1]=s,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=u,g[10]=h,g[14]=d,g[3]=f,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new jc().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,r=1/ho.setFromMatrixColumn(e,0).length(),s=1/ho.setFromMatrixColumn(e,1).length(),o=1/ho.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){let d=o*u,f=o*h,p=a*u,x=a*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=f+p*c,t[5]=d-x*c,t[9]=-a*l,t[2]=x-d*c,t[6]=p+f*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*u,f=l*h,p=c*u,x=c*h;t[0]=d+x*a,t[4]=p*a-f,t[8]=o*c,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=f*a-p,t[6]=x+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*u,f=l*h,p=c*u,x=c*h;t[0]=d-x*a,t[4]=-o*h,t[8]=p+f*a,t[1]=f+p*a,t[5]=o*u,t[9]=x-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*u,f=o*h,p=a*u,x=a*h;t[0]=l*u,t[4]=p*c-f,t[8]=d*c+x,t[1]=l*h,t[5]=x*c+d,t[9]=f*c-p,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,f=o*c,p=a*l,x=a*c;t[0]=l*u,t[4]=x-d*h,t[8]=p*h+f,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=f*h+p,t[10]=d-x*h}else if(e.order==="XZY"){let d=o*l,f=o*c,p=a*l,x=a*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=d*h+x,t[5]=o*u,t[9]=f*h-p,t[2]=p*h-f,t[6]=a*u,t[10]=x*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(sy,e,oy)}lookAt(e,t,i){let r=this.elements;return si.subVectors(e,t),si.lengthSq()===0&&(si.z=1),si.normalize(),qr.crossVectors(i,si),qr.lengthSq()===0&&(Math.abs(i.z)===1?si.x+=1e-4:si.z+=1e-4,si.normalize(),qr.crossVectors(i,si)),qr.normalize(),Zl.crossVectors(si,qr),r[0]=qr.x,r[4]=Zl.x,r[8]=si.x,r[1]=qr.y,r[5]=Zl.y,r[9]=si.y,r[2]=qr.z,r[6]=Zl.z,r[10]=si.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],h=i[5],d=i[9],f=i[13],p=i[2],x=i[6],m=i[10],g=i[14],w=i[3],b=i[7],v=i[11],T=i[15],M=r[0],S=r[4],y=r[8],_=r[12],C=r[1],A=r[5],E=r[9],P=r[13],N=r[2],I=r[6],k=r[10],U=r[14],V=r[3],W=r[7],G=r[11],O=r[15];return s[0]=o*M+a*C+l*N+c*V,s[4]=o*S+a*A+l*I+c*W,s[8]=o*y+a*E+l*k+c*G,s[12]=o*_+a*P+l*U+c*O,s[1]=u*M+h*C+d*N+f*V,s[5]=u*S+h*A+d*I+f*W,s[9]=u*y+h*E+d*k+f*G,s[13]=u*_+h*P+d*U+f*O,s[2]=p*M+x*C+m*N+g*V,s[6]=p*S+x*A+m*I+g*W,s[10]=p*y+x*E+m*k+g*G,s[14]=p*_+x*P+m*U+g*O,s[3]=w*M+b*C+v*N+T*V,s[7]=w*S+b*A+v*I+T*W,s[11]=w*y+b*E+v*k+T*G,s[15]=w*_+b*P+v*U+T*O,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],d=e[10],f=e[14],p=e[3],x=e[7],m=e[11],g=e[15],w=l*f-c*d,b=a*f-c*h,v=a*d-l*h,T=o*f-c*u,M=o*d-l*u,S=o*h-a*u;return t*(x*w-m*b+g*v)-i*(p*w-m*T+g*M)+r*(p*b-x*T+g*S)-s*(p*v-x*M+m*S)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[1],o=e[5],a=e[9],l=e[2],c=e[6],u=e[10];return t*(o*u-a*c)-i*(s*u-a*l)+r*(s*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],d=e[10],f=e[11],p=e[12],x=e[13],m=e[14],g=e[15],w=t*a-i*o,b=t*l-r*o,v=t*c-s*o,T=i*l-r*a,M=i*c-s*a,S=r*c-s*l,y=u*x-h*p,_=u*m-d*p,C=u*g-f*p,A=h*m-d*x,E=h*g-f*x,P=d*g-f*m,N=w*P-b*E+v*A+T*C-M*_+S*y;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/N;return e[0]=(a*P-l*E+c*A)*I,e[1]=(r*E-i*P-s*A)*I,e[2]=(x*S-m*M+g*T)*I,e[3]=(d*M-h*S-f*T)*I,e[4]=(l*C-o*P-c*_)*I,e[5]=(t*P-r*C+s*_)*I,e[6]=(m*v-p*S-g*b)*I,e[7]=(u*S-d*v+f*b)*I,e[8]=(o*E-a*C+c*y)*I,e[9]=(i*C-t*E-s*y)*I,e[10]=(p*M-x*v+g*w)*I,e[11]=(h*v-u*M-f*w)*I,e[12]=(a*_-o*A-l*y)*I,e[13]=(t*A-i*_+r*y)*I,e[14]=(x*b-p*T-m*w)*I,e[15]=(u*T-h*b+d*w)*I,this}scale(e){let t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,l=e.z,c=s*o,u=s*a;return this.set(c*o+i,c*a-r*l,c*l+r*a,0,c*a+r*l,u*a+i,u*l-r*o,0,c*l-r*a,u*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,u=o+o,h=a+a,d=s*c,f=s*u,p=s*h,x=o*u,m=o*h,g=a*h,w=l*c,b=l*u,v=l*h,T=i.x,M=i.y,S=i.z;return r[0]=(1-(x+g))*T,r[1]=(f+v)*T,r[2]=(p-b)*T,r[3]=0,r[4]=(f-v)*M,r[5]=(1-(d+g))*M,r[6]=(m+w)*M,r[7]=0,r[8]=(p+b)*S,r[9]=(m-w)*S,r[10]=(1-(d+x))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let s=this.determinantAffine();if(s===0)return i.set(1,1,1),t.identity(),this;let o=ho.set(r[0],r[1],r[2]).length(),a=ho.set(r[4],r[5],r[6]).length(),l=ho.set(r[8],r[9],r[10]).length();s<0&&(o=-o),Ri.copy(this);let c=1/o,u=1/a,h=1/l;return Ri.elements[0]*=c,Ri.elements[1]*=c,Ri.elements[2]*=c,Ri.elements[4]*=u,Ri.elements[5]*=u,Ri.elements[6]*=u,Ri.elements[8]*=h,Ri.elements[9]*=h,Ri.elements[10]*=h,t.setFromRotationMatrix(Ri),i.x=o,i.y=a,i.z=l,this}makePerspective(e,t,i,r,s,o,a=Di,l=!1){let c=this.elements,u=2*s/(t-e),h=2*s/(i-r),d=(t+e)/(t-e),f=(i+r)/(i-r),p,x;if(l)p=s/(o-s),x=o*s/(o-s);else if(a===Di)p=-(o+s)/(o-s),x=-2*o*s/(o-s);else if(a===Eo)p=-o/(o-s),x=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=Di,l=!1){let c=this.elements,u=2/(t-e),h=2/(i-r),d=-(t+e)/(t-e),f=-(i+r)/(i-r),p,x;if(l)p=1/(o-s),x=o/(o-s);else if(a===Di)p=-2/(o-s),x=-(o+s)/(o-s);else if(a===Eo)p=-1/(o-s),x=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=h,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};jc.prototype.isMatrix4=!0;var tt=jc,ho=new z,Ri=new tt,sy=new z(0,0,0),oy=new z(1,1,1),qr=new z,Zl=new z,si=new z,_m=new tt,bm=new Pt,Sr=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],u=r[9],h=r[2],d=r[6],f=r[10];switch(t){case"XYZ":this._y=Math.asin(_t(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-_t(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(_t(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-_t(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(_t(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-_t(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,f),this._y=0);break;default:Je("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return _m.makeRotationFromQuaternion(e),this.setFromRotationMatrix(_m,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return bm.setFromEuler(this),this.setFromQuaternion(bm,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Sr.DEFAULT_ORDER="XYZ";var za=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},ay=0,Mm=new z,fo=new Pt,gr=new tt,jl=new z,Aa=new z,ly=new z,cy=new Pt,Sm=new z(1,0,0),wm=new z(0,1,0),Tm=new z(0,0,1),Am={type:"added"},uy={type:"removed"},po={type:"childadded",child:null},Qh={type:"childremoved",child:null},Xt=class n extends ki{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ay++}),this.uuid=Ni(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new z,t=new Sr,i=new Pt,r=new z(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new tt},normalMatrix:{value:new ht}}),this.matrix=new tt,this.matrixWorld=new tt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new za,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return fo.setFromAxisAngle(e,t),this.quaternion.multiply(fo),this}rotateOnWorldAxis(e,t){return fo.setFromAxisAngle(e,t),this.quaternion.premultiply(fo),this}rotateX(e){return this.rotateOnAxis(Sm,e)}rotateY(e){return this.rotateOnAxis(wm,e)}rotateZ(e){return this.rotateOnAxis(Tm,e)}translateOnAxis(e,t){return Mm.copy(e).applyQuaternion(this.quaternion),this.position.add(Mm.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Sm,e)}translateY(e){return this.translateOnAxis(wm,e)}translateZ(e){return this.translateOnAxis(Tm,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(gr.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?jl.copy(e):jl.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),Aa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?gr.lookAt(Aa,jl,this.up):gr.lookAt(jl,Aa,this.up),this.quaternion.setFromRotationMatrix(gr),r&&(gr.extractRotation(r.matrixWorld),fo.setFromRotationMatrix(gr),this.quaternion.premultiply(fo.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ot("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Am),po.child=e,this.dispatchEvent(po),po.child=null):ot("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(uy),Qh.child=e,this.dispatchEvent(Qh),Qh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),gr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),gr.multiply(e.parent.matrixWorld)),e.applyMatrix4(gr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Am),po.child=e,this.dispatchEvent(po),po.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Aa,e,ly),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Aa,cy,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*i-s[8]*r,s[13]+=i-s[1]*t-s[5]*i-s[9]*r,s[14]+=r-s[2]*t-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),this.static!==!1&&(r.static=this.static),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];s(e.shapes,h)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),d=o(e.skeletons),f=o(e.animations),p=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),p.length>0&&(i.nodes=p)}return i.object=r,i;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}};Xt.DEFAULT_UP=new z(0,1,0);Xt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Xt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var kt=class extends Xt{constructor(){super(),this.isGroup=!0,this.type="Group"}},hy={type:"move"},Io=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new kt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new kt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new kt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,i),g=this._getHandJoint(c,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(hy)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new kt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},U0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Yr={h:0,s:0,l:0},$l={h:0,s:0,l:0};function ed(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var He=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Bt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,xt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=xt.workingColorSpace){return this.r=e,this.g=t,this.b=i,xt.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=xt.workingColorSpace){if(e=$d(e,1),t=_t(t,0,1),i=_t(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=ed(o,s,e+1/3),this.g=ed(o,s,e),this.b=ed(o,s,e-1/3)}return xt.colorSpaceToWorking(this,r),this}setStyle(e,t=Bt){function i(s){s!==void 0&&parseFloat(s)<1&&Je("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:Je("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);Je("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Bt){let i=U0[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Je("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Mr(e.r),this.g=Mr(e.g),this.b=Mr(e.b),this}copyLinearToSRGB(e){return this.r=To(e.r),this.g=To(e.g),this.b=To(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Bt){return xt.workingToColorSpace(Rn.copy(this),e),Math.round(_t(Rn.r*255,0,255))*65536+Math.round(_t(Rn.g*255,0,255))*256+Math.round(_t(Rn.b*255,0,255))}getHexString(e=Bt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=xt.workingColorSpace){xt.workingToColorSpace(Rn.copy(this),t);let i=Rn.r,r=Rn.g,s=Rn.b,o=Math.max(i,r,s),a=Math.min(i,r,s),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case i:l=(r-s)/h+(r<s?6:0);break;case r:l=(s-i)/h+2;break;case s:l=(i-r)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=xt.workingColorSpace){return xt.workingToColorSpace(Rn.copy(this),t),e.r=Rn.r,e.g=Rn.g,e.b=Rn.b,e}getStyle(e=Bt){xt.workingToColorSpace(Rn.copy(this),e);let t=Rn.r,i=Rn.g,r=Rn.b;return e!==Bt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Yr),this.setHSL(Yr.h+e,Yr.s+t,Yr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Yr),e.getHSL($l);let i=Fa(Yr.h,$l.h,t),r=Fa(Yr.s,$l.s,t),s=Fa(Yr.l,$l.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Rn=new He;He.NAMES=U0;var Va=class n{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new He(e),this.density=t}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Ui=class extends Xt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Sr,this.environmentIntensity=1,this.environmentRotation=new Sr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Pi=new z,xr=new z,td=new z,yr=new z,mo=new z,go=new z,Em=new z,nd=new z,id=new z,rd=new z,sd=new bt,od=new bt,ad=new bt,Qr=class n{constructor(e=new z,t=new z,i=new z){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Pi.subVectors(e,t),r.cross(Pi);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){Pi.subVectors(r,t),xr.subVectors(i,t),td.subVectors(e,t);let o=Pi.dot(Pi),a=Pi.dot(xr),l=Pi.dot(td),c=xr.dot(xr),u=xr.dot(td),h=o*c-a*a;if(h===0)return s.set(0,0,0),null;let d=1/h,f=(c*l-a*u)*d,p=(o*u-a*l)*d;return s.set(1-f-p,p,f)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,yr)===null?!1:yr.x>=0&&yr.y>=0&&yr.x+yr.y<=1}static getInterpolation(e,t,i,r,s,o,a,l){return this.getBarycoord(e,t,i,r,yr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,yr.x),l.addScaledVector(o,yr.y),l.addScaledVector(a,yr.z),l)}static getInterpolatedAttribute(e,t,i,r,s,o){return sd.setScalar(0),od.setScalar(0),ad.setScalar(0),sd.fromBufferAttribute(e,t),od.fromBufferAttribute(e,i),ad.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(sd,s.x),o.addScaledVector(od,s.y),o.addScaledVector(ad,s.z),o}static isFrontFacing(e,t,i,r){return Pi.subVectors(i,t),xr.subVectors(e,t),Pi.cross(xr).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Pi.subVectors(this.c,this.b),xr.subVectors(this.a,this.b),Pi.cross(xr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,s=this.c,o,a;mo.subVectors(r,i),go.subVectors(s,i),nd.subVectors(e,i);let l=mo.dot(nd),c=go.dot(nd);if(l<=0&&c<=0)return t.copy(i);id.subVectors(e,r);let u=mo.dot(id),h=go.dot(id);if(u>=0&&h<=u)return t.copy(r);let d=l*h-u*c;if(d<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(i).addScaledVector(mo,o);rd.subVectors(e,s);let f=mo.dot(rd),p=go.dot(rd);if(p>=0&&f<=p)return t.copy(s);let x=f*c-l*p;if(x<=0&&c>=0&&p<=0)return a=c/(c-p),t.copy(i).addScaledVector(go,a);let m=u*p-f*h;if(m<=0&&h-u>=0&&f-p>=0)return Em.subVectors(s,r),a=(h-u)/(h-u+(f-p)),t.copy(r).addScaledVector(Em,a);let g=1/(m+x+d);return o=x*g,a=d*g,t.copy(i).addScaledVector(mo,o).addScaledVector(go,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},li=class{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Ii.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Ii.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Ii.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Ii):Ii.fromBufferAttribute(s,o),Ii.applyMatrix4(e.matrixWorld),this.expandByPoint(Ii);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Jl.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Jl.copy(i.boundingBox)),Jl.applyMatrix4(e.matrixWorld),this.union(Jl)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ii),Ii.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ea),Ql.subVectors(this.max,Ea),xo.subVectors(e.a,Ea),yo.subVectors(e.b,Ea),vo.subVectors(e.c,Ea),Zr.subVectors(yo,xo),jr.subVectors(vo,yo),ys.subVectors(xo,vo);let t=[0,-Zr.z,Zr.y,0,-jr.z,jr.y,0,-ys.z,ys.y,Zr.z,0,-Zr.x,jr.z,0,-jr.x,ys.z,0,-ys.x,-Zr.y,Zr.x,0,-jr.y,jr.x,0,-ys.y,ys.x,0];return!ld(t,xo,yo,vo,Ql)||(t=[1,0,0,0,1,0,0,0,1],!ld(t,xo,yo,vo,Ql))?!1:(ec.crossVectors(Zr,jr),t=[ec.x,ec.y,ec.z],ld(t,xo,yo,vo,Ql))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ii).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ii).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(vr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),vr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),vr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),vr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),vr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),vr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),vr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),vr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(vr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},vr=[new z,new z,new z,new z,new z,new z,new z,new z],Ii=new z,Jl=new li,xo=new z,yo=new z,vo=new z,Zr=new z,jr=new z,ys=new z,Ea=new z,Ql=new z,ec=new z,vs=new z;function ld(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){vs.fromArray(n,s);let a=r.x*Math.abs(vs.x)+r.y*Math.abs(vs.y)+r.z*Math.abs(vs.z),l=e.dot(vs),c=t.dot(vs),u=i.dot(vs);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var un=new z,tc=new lt,dy=0,at=class extends ki{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:dy++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Ic,this.updateRanges=[],this.gpuType=fi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)tc.fromBufferAttribute(this,t),tc.applyMatrix3(e),this.setXY(t,tc.x,tc.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)un.fromBufferAttribute(this,t),un.applyMatrix3(e),this.setXYZ(t,un.x,un.y,un.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)un.fromBufferAttribute(this,t),un.applyMatrix4(e),this.setXYZ(t,un.x,un.y,un.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)un.fromBufferAttribute(this,t),un.applyNormalMatrix(e),this.setXYZ(t,un.x,un.y,un.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)un.fromBufferAttribute(this,t),un.transformDirection(e),this.setXYZ(t,un.x,un.y,un.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Li(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Rt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Li(t,this.array)),t}setX(e,t){return this.normalized&&(t=Rt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Li(t,this.array)),t}setY(e,t){return this.normalized&&(t=Rt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Li(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Rt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Li(t,this.array)),t}setW(e,t){return this.normalized&&(t=Rt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Rt(t,this.array),i=Rt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=Rt(t,this.array),i=Rt(i,this.array),r=Rt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=Rt(t,this.array),i=Rt(i,this.array),r=Rt(r,this.array),s=Rt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ic&&(e.usage=this.usage),e}dispose(){this.dispatchEvent({type:"dispose"})}};var Ga=class extends at{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Ha=class extends at{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Ht=class extends at{constructor(e,t,i){super(new Float32Array(e),t,i)}},fy=new li,Ca=new z,cd=new z,Yn=class{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):fy.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ca.subVectors(e,this.center);let t=Ca.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Ca,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(cd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ca.copy(e.center).add(cd)),this.expandByPoint(Ca.copy(e.center).sub(cd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},py=0,bi=new tt,ud=new Xt,_o=new z,oi=new li,Ra=new li,xn=new z,St=class n extends ki{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:py++}),this.uuid=Ni(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(O2(e)?Ha:Ga)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new ht().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return bi.makeRotationFromQuaternion(e),this.applyMatrix4(bi),this}rotateX(e){return bi.makeRotationX(e),this.applyMatrix4(bi),this}rotateY(e){return bi.makeRotationY(e),this.applyMatrix4(bi),this}rotateZ(e){return bi.makeRotationZ(e),this.applyMatrix4(bi),this}translate(e,t,i){return bi.makeTranslation(e,t,i),this.applyMatrix4(bi),this}scale(e,t,i){return bi.makeScale(e,t,i),this.applyMatrix4(bi),this}lookAt(e){return ud.lookAt(e),ud.updateMatrix(),this.applyMatrix4(ud.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(_o).negate(),this.translate(_o.x,_o.y,_o.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ht(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&Je("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new li);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ot("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let s=t[i];oi.setFromBufferAttribute(s),this.morphTargetsRelative?(xn.addVectors(this.boundingBox.min,oi.min),this.boundingBox.expandByPoint(xn),xn.addVectors(this.boundingBox.max,oi.max),this.boundingBox.expandByPoint(xn)):(this.boundingBox.expandByPoint(oi.min),this.boundingBox.expandByPoint(oi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ot('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Yn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ot("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(e){let i=this.boundingSphere.center;if(oi.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];Ra.setFromBufferAttribute(a),this.morphTargetsRelative?(xn.addVectors(oi.min,Ra.min),oi.expandByPoint(xn),xn.addVectors(oi.max,Ra.max),oi.expandByPoint(xn)):(oi.expandByPoint(Ra.min),oi.expandByPoint(Ra.max))}oi.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)xn.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(xn));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)xn.fromBufferAttribute(a,c),l&&(_o.fromBufferAttribute(e,c),xn.add(_o)),r=Math.max(r,i.distanceToSquared(xn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&ot('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ot("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,r=t.normal,s=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new at(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[];for(let y=0;y<i.count;y++)a[y]=new z,l[y]=new z;let c=new z,u=new z,h=new z,d=new lt,f=new lt,p=new lt,x=new z,m=new z;function g(y,_,C){c.fromBufferAttribute(i,y),u.fromBufferAttribute(i,_),h.fromBufferAttribute(i,C),d.fromBufferAttribute(s,y),f.fromBufferAttribute(s,_),p.fromBufferAttribute(s,C),u.sub(c),h.sub(c),f.sub(d),p.sub(d);let A=1/(f.x*p.y-p.x*f.y);isFinite(A)&&(x.copy(u).multiplyScalar(p.y).addScaledVector(h,-f.y).multiplyScalar(A),m.copy(h).multiplyScalar(f.x).addScaledVector(u,-p.x).multiplyScalar(A),a[y].add(x),a[_].add(x),a[C].add(x),l[y].add(m),l[_].add(m),l[C].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let y=0,_=w.length;y<_;++y){let C=w[y],A=C.start,E=C.count;for(let P=A,N=A+E;P<N;P+=3)g(e.getX(P+0),e.getX(P+1),e.getX(P+2))}let b=new z,v=new z,T=new z,M=new z;function S(y){T.fromBufferAttribute(r,y),M.copy(T);let _=a[y];b.copy(_),b.sub(T.multiplyScalar(T.dot(_))).normalize(),v.crossVectors(M,_);let A=v.dot(l[y])<0?-1:1;o.setXYZW(y,b.x,b.y,b.z,A)}for(let y=0,_=w.length;y<_;++y){let C=w[y],A=C.start,E=C.count;for(let P=A,N=A+E;P<N;P+=3)S(e.getX(P+0)),S(e.getX(P+1)),S(e.getX(P+2))}this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new at(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let r=new z,s=new z,o=new z,a=new z,l=new z,c=new z,u=new z,h=new z;if(e)for(let d=0,f=e.count;d<f;d+=3){let p=e.getX(d+0),x=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,p),s.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),a.fromBufferAttribute(i,p),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,m),a.add(u),l.add(u),c.add(u),i.setXYZ(p,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)r.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)xn.fromBufferAttribute(e,t),xn.normalize(),e.setXYZ(t,xn.x,xn.y,xn.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,h=a.normalized,d=new c.constructor(l.length*u),f=0,p=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*u;for(let g=0;g<u;g++)d[p++]=c[f++]}return new at(d,u,h)}if(this.index===null)return Je("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let a in r){let l=r[a],c=e(l,i);t.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let u=0,h=c.length;u<h;u++){let d=c[u],f=e(d,i);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){let f=c[h];u.push(f.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let r=e.attributes;for(let c in r){let u=r[c];this.setAttribute(c,u.clone(t))}let s=e.morphAttributes;for(let c in s){let u=[],h=s[c];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Lo=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Ic,this.updateRanges=[],this.version=0,this.uuid=Ni()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ni()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ni()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Un=new z,Do=class n{constructor(e,t,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Un.fromBufferAttribute(this,t),Un.applyMatrix4(e),this.setXYZ(t,Un.x,Un.y,Un.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Un.fromBufferAttribute(this,t),Un.applyNormalMatrix(e),this.setXYZ(t,Un.x,Un.y,Un.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Un.fromBufferAttribute(this,t),Un.transformDirection(e),this.setXYZ(t,Un.x,Un.y,Un.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=Li(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Rt(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=Rt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Rt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Rt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Rt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Li(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Li(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Li(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Li(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Rt(t,this.array),i=Rt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Rt(t,this.array),i=Rt(i,this.array),r=Rt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Rt(t,this.array),i=Rt(i,this.array),r=Rt(r,this.array),s=Rt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){Oa("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new at(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Oa("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},my=0,Bn=class extends ki{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:my++}),this.uuid=Ni(),this.name="",this.type="Material",this.blending=As,this.side=Fi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Mc,this.blendDst=Sc,this.blendEquation=es,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new He(0,0,0),this.blendAlpha=0,this.depthFunc=Es,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Sd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ms,this.stencilZFail=Ms,this.stencilZPass=Ms,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Je(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){Je(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==As&&(i.blending=this.blending),this.side!==Fi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Mc&&(i.blendSrc=this.blendSrc),this.blendDst!==Sc&&(i.blendDst=this.blendDst),this.blendEquation!==es&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Es&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Sd&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ms&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ms&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ms&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.allowOverride===!1&&(i.allowOverride=!1),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new He().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new lt().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new lt().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var _r=new z,hd=new z,nc=new z,$r=new z,dd=new z,ic=new z,fd=new z,Is=class{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,_r)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=_r.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(_r.copy(this.origin).addScaledVector(this.direction,t),_r.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){hd.copy(e).add(t).multiplyScalar(.5),nc.copy(t).sub(e).normalize(),$r.copy(this.origin).sub(hd);let s=e.distanceTo(t)*.5,o=-this.direction.dot(nc),a=$r.dot(this.direction),l=-$r.dot(nc),c=$r.lengthSq(),u=Math.abs(1-o*o),h,d,f,p;if(u>0)if(h=o*l-a,d=o*a-l,p=s*u,h>=0)if(d>=-p)if(d<=p){let x=1/u;h*=x,d*=x,f=h*(h+o*d+2*a)+d*(o*h+d+2*l)+c}else d=s,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d=-s,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d<=-p?(h=Math.max(0,-(-o*s+a)),d=h>0?-s:Math.min(Math.max(-s,-l),s),f=-h*h+d*(d+2*l)+c):d<=p?(h=0,d=Math.min(Math.max(-s,-l),s),f=d*(d+2*l)+c):(h=Math.max(0,-(o*s+a)),d=h>0?s:Math.min(Math.max(-s,-l),s),f=-h*h+d*(d+2*l)+c);else d=o>0?-s:s,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(hd).addScaledVector(nc,d),f}intersectSphere(e,t){_r.subVectors(e.center,this.origin);let i=_r.dot(this.direction),r=_r.dot(_r)-i*i,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),u>=0?(s=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(s=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),h>=0?(a=(e.min.z-d.z)*h,l=(e.max.z-d.z)*h):(a=(e.max.z-d.z)*h,l=(e.min.z-d.z)*h),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,_r)!==null}intersectTriangle(e,t,i,r,s){dd.subVectors(t,e),ic.subVectors(i,e),fd.crossVectors(dd,ic);let o=this.direction.dot(fd),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;$r.subVectors(this.origin,e);let l=a*this.direction.dot(ic.crossVectors($r,ic));if(l<0)return null;let c=a*this.direction.dot(dd.cross($r));if(c<0||l+c>o)return null;let u=-a*$r.dot(fd);return u<0?null:this.at(u/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ci=class extends Bn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new He(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sr,this.combine=Fd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Cm=new tt,_s=new Is,rc=new Yn,Rm=new z,sc=new z,oc=new z,ac=new z,pd=new z,lc=new z,Pm=new z,cc=new z,ct=class extends Xt{constructor(e=new St,t=new ci){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){lc.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let u=a[l],h=s[l];u!==0&&(pd.fromBufferAttribute(h,e),o?lc.addScaledVector(pd,u):lc.addScaledVector(pd.sub(t),u))}t.add(lc)}return t}raycast(e,t){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),rc.copy(i.boundingSphere),rc.applyMatrix4(s),_s.copy(e.ray).recast(e.near),!(rc.containsPoint(_s.origin)===!1&&(_s.intersectSphere(rc,Rm)===null||_s.origin.distanceToSquared(Rm)>(e.far-e.near)**2))&&(Cm.copy(s).invert(),_s.copy(e.ray).applyMatrix4(Cm),!(i.boundingBox!==null&&_s.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,_s)))}_computeIntersections(e,t,i){let r,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,d=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=d.length;p<x;p++){let m=d[p],g=o[m.materialIndex],w=Math.max(m.start,f.start),b=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let v=w,T=b;v<T;v+=3){let M=a.getX(v),S=a.getX(v+1),y=a.getX(v+2);r=uc(this,g,e,i,c,u,h,M,S,y),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let p=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let m=p,g=x;m<g;m+=3){let w=a.getX(m),b=a.getX(m+1),v=a.getX(m+2);r=uc(this,o,e,i,c,u,h,w,b,v),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,x=d.length;p<x;p++){let m=d[p],g=o[m.materialIndex],w=Math.max(m.start,f.start),b=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let v=w,T=b;v<T;v+=3){let M=v,S=v+1,y=v+2;r=uc(this,g,e,i,c,u,h,M,S,y),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let p=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=p,g=x;m<g;m+=3){let w=m,b=m+1,v=m+2;r=uc(this,o,e,i,c,u,h,w,b,v),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}};function gy(n,e,t,i,r,s,o,a){let l;if(e.side===zn?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,e.side===Fi,a),l===null)return null;cc.copy(a),cc.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(cc);return c<t.near||c>t.far?null:{distance:c,point:cc.clone(),object:n}}function uc(n,e,t,i,r,s,o,a,l,c){n.getVertexPosition(a,sc),n.getVertexPosition(l,oc),n.getVertexPosition(c,ac);let u=gy(n,e,t,i,sc,oc,ac,Pm);if(u){let h=new z;Qr.getBarycoord(Pm,sc,oc,ac,h),r&&(u.uv=Qr.getInterpolatedAttribute(r,a,l,c,h,new lt)),s&&(u.uv1=Qr.getInterpolatedAttribute(s,a,l,c,h,new lt)),o&&(u.normal=Qr.getInterpolatedAttribute(o,a,l,c,h,new z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new z,materialIndex:0};Qr.getNormal(sc,oc,ac,d.normal),u.face=d,u.barycoord=h}return u}var Pa=new bt,Im=new bt,Lm=new bt,xy=new bt,Dm=new tt,hc=new z,md=new Yn,Nm=new tt,gd=new Is,Wa=class extends ct{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=bd,this.bindMatrix=new tt,this.bindMatrixInverse=new tt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new li),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,hc),this.boundingBox.expandByPoint(hc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Yn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,hc),this.boundingSphere.expandByPoint(hc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let i=this.material,r=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),md.copy(this.boundingSphere),md.applyMatrix4(r),e.ray.intersectsSphere(md)!==!1&&(Nm.copy(r).invert(),gd.copy(e.ray).applyMatrix4(Nm),!(this.boundingBox!==null&&gd.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,gd)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new bt,t=this.geometry.attributes.skinWeight;for(let i=0,r=t.count;i<r;i++){e.fromBufferAttribute(t,i);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===bd?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===_0?this.bindMatrixInverse.copy(this.bindMatrix).invert():Je("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,r=this.geometry;Im.fromBufferAttribute(r.attributes.skinIndex,e),Lm.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(Pa.copy(t),t.set(0,0,0,0)):(Pa.set(...t,1),t.set(0,0,0)),Pa.applyMatrix4(this.bindMatrix);for(let s=0;s<4;s++){let o=Lm.getComponent(s);if(o!==0){let a=Im.getComponent(s);Dm.multiplyMatrices(i.bones[a].matrixWorld,i.boneInverses[a]),t.addScaledVector(xy.copy(Pa).applyMatrix4(Dm),o)}}return t.isVector4&&(t.w=Pa.w),t.applyMatrix4(this.bindMatrixInverse)}},No=class extends Xt{constructor(){super(),this.isBone=!0,this.type="Bone"}},ts=class extends hn{constructor(e=null,t=1,i=1,r,s,o,a,l,c=an,u=an,h,d){super(null,o,a,l,c,u,r,s,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Fm=new tt,yy=new tt,Xa=class n{constructor(e=[],t=[]){this.uuid=Ni(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Je("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,r=this.bones.length;i<r;i++)this.boneInverses.push(new tt)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new tt;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,r=this.boneTexture;for(let s=0,o=e.length;s<o;s++){let a=e[s]?e[s].matrixWorld:yy;Fm.multiplyMatrices(a,t[s]),Fm.toArray(i,s*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new ts(t,e,e,pi,fi);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let r=this.bones[t];if(r.name===e)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,r=e.bones.length;i<r;i++){let s=e.bones[i],o=t[s];o===void 0&&(Je("Skeleton: No bone found with UUID:",s),o=new No),this.bones.push(o),this.boneInverses.push(new tt().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let r=0,s=t.length;r<s;r++){let o=t[r];e.bones.push(o.uuid);let a=i[r];e.boneInverses.push(a.toArray())}return e}},Oi=class extends at{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},bo=new tt,km=new tt,dc=[],Um=new li,vy=new tt,Ia=new ct,La=new Yn,Fo=class extends ct{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Oi(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,vy)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new li),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,bo),Um.copy(e.boundingBox).applyMatrix4(bo),this.boundingBox.union(Um)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Yn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,bo),La.copy(e.boundingSphere).applyMatrix4(bo),this.boundingSphere.union(La)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=e*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(e,t){let i=this.matrixWorld,r=this.count;if(Ia.geometry=this.geometry,Ia.material=this.material,Ia.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),La.copy(this.boundingSphere),La.applyMatrix4(i),e.ray.intersectsSphere(La)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,bo),km.multiplyMatrices(i,bo),Ia.matrixWorld=km,Ia.raycast(e,dc);for(let o=0,a=dc.length;o<a;o++){let l=dc[o];l.instanceId=s,l.object=this,t.push(l)}dc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Oi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new ts(new Float32Array(r*this.count),r,this.count,Xo,fi));let s=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=r*e;return s[l]=a,s.set(i,l+1),this}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},xd=new z,_y=new z,by=new ht,Zi=class{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=xd.subVectors(i,t).cross(_y.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let r=e.delta(xd),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(r,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||by.getNormalMatrix(e),r=this.coplanarPoint(xd).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},bs=new Yn,My=new lt(.5,.5),fc=new z,ko=class{constructor(e=new Zi,t=new Zi,i=new Zi,r=new Zi,s=new Zi,o=new Zi){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Di,i=!1){let r=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],c=s[3],u=s[4],h=s[5],d=s[6],f=s[7],p=s[8],x=s[9],m=s[10],g=s[11],w=s[12],b=s[13],v=s[14],T=s[15];if(r[0].setComponents(c-o,f-u,g-p,T-w).normalize(),r[1].setComponents(c+o,f+u,g+p,T+w).normalize(),r[2].setComponents(c+a,f+h,g+x,T+b).normalize(),r[3].setComponents(c-a,f-h,g-x,T-b).normalize(),i)r[4].setComponents(l,d,m,v).normalize(),r[5].setComponents(c-l,f-d,g-m,T-v).normalize();else if(r[4].setComponents(c-l,f-d,g-m,T-v).normalize(),t===Di)r[5].setComponents(c+l,f+d,g+m,T+v).normalize();else if(t===Eo)r[5].setComponents(l,d,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),bs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),bs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(bs)}intersectsSprite(e){bs.center.set(0,0,0);let t=My.distanceTo(e.center);return bs.radius=.7071067811865476+t,bs.applyMatrix4(e.matrixWorld),this.intersectsSphere(bs)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(fc.x=r.normal.x>0?e.max.x:e.min.x,fc.y=r.normal.y>0?e.max.y:e.min.y,fc.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(fc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Uo=class extends Bn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new He(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Fc=new z,kc=new z,Om=new tt,Da=new Is,pc=new Yn,yd=new z,Bm=new z,Ls=class extends Xt{constructor(e=new St,t=new Uo){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let r=1,s=t.count;r<s;r++)Fc.fromBufferAttribute(t,r-1),kc.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=Fc.distanceTo(kc);e.setAttribute("lineDistance",new Ht(i,1))}else Je("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),pc.copy(i.boundingSphere),pc.applyMatrix4(r),pc.radius+=s,e.ray.intersectsSphere(pc)===!1)return;Om.copy(r).invert(),Da.copy(e.ray).applyMatrix4(Om);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=i.index,d=i.attributes.position;if(u!==null){let f=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let x=f,m=p-1;x<m;x+=c){let g=u.getX(x),w=u.getX(x+1),b=mc(this,e,Da,l,g,w,x);b&&t.push(b)}if(this.isLineLoop){let x=u.getX(p-1),m=u.getX(f),g=mc(this,e,Da,l,x,m,p-1);g&&t.push(g)}}else{let f=Math.max(0,o.start),p=Math.min(d.count,o.start+o.count);for(let x=f,m=p-1;x<m;x+=c){let g=mc(this,e,Da,l,x,x+1,x);g&&t.push(g)}if(this.isLineLoop){let x=mc(this,e,Da,l,p-1,f,p-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function mc(n,e,t,i,r,s,o){let a=n.geometry.attributes.position;if(Fc.fromBufferAttribute(a,r),kc.fromBufferAttribute(a,s),t.distanceSqToSegment(Fc,kc,yd,Bm)>i)return;yd.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(yd);if(!(c<e.near||c>e.far))return{distance:c,point:Bm.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var zm=new z,Vm=new z,Ka=class extends Ls{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let r=0,s=t.count;r<s;r+=2)zm.fromBufferAttribute(t,r),Vm.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+zm.distanceTo(Vm);e.setAttribute("lineDistance",new Ht(i,1))}else Je("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},qa=class extends Ls{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Oo=class extends Bn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new He(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Gm=new tt,wd=new Is,gc=new Yn,xc=new z,Ya=class extends Xt{constructor(e=new St,t=new Oo){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),gc.copy(i.boundingSphere),gc.applyMatrix4(r),gc.radius+=s,e.ray.intersectsSphere(gc)===!1)return;Gm.copy(r).invert(),wd.copy(e.ray).applyMatrix4(Gm);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,h=i.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let p=d,x=f;p<x;p++){let m=c.getX(p);xc.fromBufferAttribute(h,m),Hm(xc,m,l,r,e,t,this)}}else{let d=Math.max(0,o.start),f=Math.min(h.count,o.start+o.count);for(let p=d,x=f;p<x;p++)xc.fromBufferAttribute(h,p),Hm(xc,p,l,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Hm(n,e,t,i,r,s,o){let a=wd.distanceSqToPoint(n);if(a<t){let l=new z;wd.closestPointToPoint(n,l),l.applyMatrix4(i);let c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Za=class extends hn{constructor(e=[],t=ss,i,r,s,o,a,l,c,u){super(e,t,i,r,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},wr=class extends hn{constructor(e,t,i,r,s,o,a,l,c){super(e,t,i,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Bi=class extends hn{constructor(e,t,i=di,r,s,o,a=an,l=an,c,u=$i,h=1){if(u!==$i&&u!==os)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:h};super(d,r,s,o,a,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Po(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Uc=class extends Bi{constructor(e,t=di,i=ss,r,s,o=an,a=an,l,c=$i){let u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,i,r,s,o,a,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ja=class extends hn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Bo=class n extends St{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],u=[],h=[],d=0,f=0;p("z","y","x",-1,-1,i,t,e,o,s,0),p("z","y","x",1,-1,i,t,-e,o,s,1),p("x","z","y",1,1,e,i,t,r,o,2),p("x","z","y",1,-1,e,i,-t,r,o,3),p("x","y","z",1,-1,e,t,i,r,s,4),p("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new Ht(c,3)),this.setAttribute("normal",new Ht(u,3)),this.setAttribute("uv",new Ht(h,2));function p(x,m,g,w,b,v,T,M,S,y,_){let C=v/S,A=T/y,E=v/2,P=T/2,N=M/2,I=S+1,k=y+1,U=0,V=0,W=new z;for(let G=0;G<k;G++){let O=G*A-P;for(let Z=0;Z<I;Z++){let _e=Z*C-E;W[x]=_e*w,W[m]=O*b,W[g]=N,c.push(W.x,W.y,W.z),W[x]=0,W[m]=0,W[g]=M>0?1:-1,u.push(W.x,W.y,W.z),h.push(Z/S),h.push(1-G/y),U+=1}}for(let G=0;G<y;G++)for(let O=0;O<S;O++){let Z=d+O+I*G,_e=d+O+I*(G+1),ye=d+(O+1)+I*(G+1),fe=d+(O+1)+I*G;l.push(Z,_e,fe),l.push(_e,ye,fe),V+=6}a.addGroup(f,V,_),f+=V,d+=U}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var In=class n extends St{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(i),l=Math.floor(r),c=a+1,u=l+1,h=e/a,d=t/l,f=[],p=[],x=[],m=[];for(let g=0;g<u;g++){let w=g*d-o;for(let b=0;b<c;b++){let v=b*h-s;p.push(v,-w,0),x.push(0,0,1),m.push(b/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let w=0;w<a;w++){let b=w+c*g,v=w+c*(g+1),T=w+1+c*(g+1),M=w+1+c*g;f.push(b,v,M),f.push(v,T,M)}this.setIndex(f),this.setAttribute("position",new Ht(p,3)),this.setAttribute("normal",new Ht(x,3)),this.setAttribute("uv",new Ht(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var $a=class extends Bn{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new He(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};function zs(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];if(Wm(r))r.isRenderTargetTexture?(Je("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone();else if(Array.isArray(r))if(Wm(r[0])){let s=[];for(let o=0,a=r.length;o<a;o++)s[o]=r[o].clone();e[t][i]=s}else e[t][i]=r.slice();else e[t][i]=r}}return e}function Dn(n){let e={};for(let t=0;t<n.length;t++){let i=zs(n[t]);for(let r in i)e[r]=i[r]}return e}function Wm(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Sy(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Jd(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:xt.workingColorSpace}var O0={clone:zs,merge:Dn},wy=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ty=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Kt=class extends Bn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=wy,this.fragmentShader=Ty,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=zs(e.uniforms),this.uniformsGroups=Sy(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new He().setHex(r.value);break;case"v2":this.uniforms[i].value=new lt().fromArray(r.value);break;case"v3":this.uniforms[i].value=new z().fromArray(r.value);break;case"v4":this.uniforms[i].value=new bt().fromArray(r.value);break;case"m3":this.uniforms[i].value=new ht().fromArray(r.value);break;case"m4":this.uniforms[i].value=new tt().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Oc=class extends Kt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},zt=class extends Bn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new He(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new He(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Uu,this.normalScale=new lt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Zn=class extends zt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new lt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return _t(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new He(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new He(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new He(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var ns=class extends Bn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=T0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Bc=class extends Bn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function yc(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Ay(n){function e(r,s){return n[r]-n[s]}let t=n.length,i=new Array(t);for(let r=0;r!==t;++r)i[r]=r;return i.sort(e),i}function Xm(n,e,t){let i=n.length,r=new n.constructor(i);for(let s=0,o=0;o!==i;++s){let a=t[s]*e;for(let l=0;l!==e;++l)r[o++]=n[a+l]}return r}function Ey(n,e,t,i){let r=1,s=n[0];for(;s!==void 0&&s[i]===void 0;)s=n[r++];if(s===void 0)return;let o=s[i];if(o!==void 0)if(Array.isArray(o))do o=s[i],o!==void 0&&(e.push(s.time),t.push(...o)),s=n[r++];while(s!==void 0);else if(o.toArray!==void 0)do o=s[i],o!==void 0&&(e.push(s.time),o.toArray(t,t.length)),s=n[r++];while(s!==void 0);else do o=s[i],o!==void 0&&(e.push(s.time),t.push(o)),s=n[r++];while(s!==void 0)}var Ji=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],s=t[i-1];e:{t:{let o;n:{i:if(!(e<r)){for(let a=i+2;;){if(r===void 0){if(e<s)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(s=r,r=t[++i],e<r)break t}o=t.length;break n}if(!(e>=s)){let a=t[1];e<a&&(i=2,s=a);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=s,s=t[--i-1],e>=s)break t}o=i,i=0;break n}break e}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=i[s+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},zc=class extends Ji{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ss,endingEnd:Ss}}intervalChanged_(e,t,i){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],l=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case ws:s=e,a=2*t-i;break;case ka:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case ws:o=e,l=2*i-t;break;case ka:o=1,l=i+r[1]-r[0];break;default:o=e-1,l=t}let c=(i-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(i-t)/(r-t),x=p*p,m=x*p,g=-d*m+2*d*x-d*p,w=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*p+1,b=(-1-f)*m+(1.5+f)*x+.5*p,v=f*m-f*x;for(let T=0;T!==a;++T)s[T]=g*o[u+T]+w*o[c+T]+b*o[l+T]+v*o[h+T];return s}},Ja=class extends Ji{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(i-t)/(r-t),h=1-u;for(let d=0;d!==a;++d)s[d]=o[c+d]*h+o[l+d]*u;return s}},Vc=class extends Ji{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Gc=class extends Ji{interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this.inTangents,h=this.outTangents;if(!u||!h){let p=(i-t)/(r-t),x=1-p;for(let m=0;m!==a;++m)s[m]=o[c+m]*x+o[l+m]*p;return s}let d=a*2,f=e-1;for(let p=0;p!==a;++p){let x=o[c+p],m=o[l+p],g=f*d+p*2,w=h[g],b=h[g+1],v=e*d+p*2,T=u[v],M=u[v+1],S=(i-t)/(r-t),y,_,C,A,E;for(let P=0;P<8;P++){y=S*S,_=y*S,C=1-S,A=C*C,E=A*C;let I=E*t+3*A*S*w+3*C*y*T+_*r-i;if(Math.abs(I)<1e-10)break;let k=3*A*(w-t)+6*C*S*(T-w)+3*y*(r-T);if(Math.abs(k)<1e-10)break;S=S-I/k,S=Math.max(0,Math.min(1,S))}s[p]=E*x+3*A*S*b+3*C*y*M+_*m}return s}},jn=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=yc(t,this.TimeBufferType),this.values=yc(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:yc(e.times,Array),values:yc(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Vc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ja(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new zc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Gc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Cs:t=this.InterpolantFactoryMethodDiscrete;break;case Rs:t=this.InterpolantFactoryMethodLinear;break;case bc:t=this.InterpolantFactoryMethodSmooth;break;case Md:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Je("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Cs;case this.InterpolantFactoryMethodLinear:return Rs;case this.InterpolantFactoryMethodSmooth:return bc;case this.InterpolantFactoryMethodBezier:return Md}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){let i=this.times,r=i.length,s=0,o=r-1;for(;s!==r&&i[s]<e;)++s;for(;o!==-1&&i[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ot("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(ot("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){ot("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){ot("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(r!==void 0&&B2(r))for(let a=0,l=r.length;a!==l;++a){let c=r[a];if(isNaN(c)){ot("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===bc,s=e.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(r)l=!0;else{let h=a*i,d=h-i,f=h+i;for(let p=0;p!==i;++p){let x=t[h+p];if(x!==t[d+p]||x!==t[f+p]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let h=a*i,d=o*i;for(let f=0;f!==i;++f)t[d+f]=t[h+f]}++o}}if(s>0){e[o]=e[s];for(let a=s*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};jn.prototype.ValueTypeName="";jn.prototype.TimeBufferType=Float32Array;jn.prototype.ValueBufferType=Float32Array;jn.prototype.DefaultInterpolation=Rs;var Tr=class extends jn{constructor(e,t,i){super(e,t,i)}};Tr.prototype.ValueTypeName="bool";Tr.prototype.ValueBufferType=Array;Tr.prototype.DefaultInterpolation=Cs;Tr.prototype.InterpolantFactoryMethodLinear=void 0;Tr.prototype.InterpolantFactoryMethodSmooth=void 0;var Qa=class extends jn{constructor(e,t,i,r){super(e,t,i,r)}};Qa.prototype.ValueTypeName="color";var Ar=class extends jn{constructor(e,t,i,r){super(e,t,i,r)}};Ar.prototype.ValueTypeName="number";var Hc=class extends Ji{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(r-t),c=e*a;for(let u=c+a;c!==u;c+=4)Pt.slerpFlat(s,0,o,c-a,o,c,l);return s}},Qi=class extends jn{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new Hc(this.times,this.values,this.getValueSize(),e)}};Qi.prototype.ValueTypeName="quaternion";Qi.prototype.InterpolantFactoryMethodSmooth=void 0;var Er=class extends jn{constructor(e,t,i){super(e,t,i)}};Er.prototype.ValueTypeName="string";Er.prototype.ValueBufferType=Array;Er.prototype.DefaultInterpolation=Cs;Er.prototype.InterpolantFactoryMethodLinear=void 0;Er.prototype.InterpolantFactoryMethodSmooth=void 0;var Cr=class extends jn{constructor(e,t,i,r){super(e,t,i,r)}};Cr.prototype.ValueTypeName="vector";var is=class{constructor(e="",t=-1,i=[],r=ku){this.name=e,this.tracks=i,this.duration=t,this.blendMode=r,this.uuid=Ni(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],i=e.tracks,r=1/(e.fps||1);for(let o=0,a=i.length;o!==a;++o)t.push(Ry(i[o]).scale(r));let s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s.userData=JSON.parse(e.userData||"{}"),s}static toJSON(e){let t=[],i=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let s=0,o=i.length;s!==o;++s)t.push(jn.toJSON(i[s]));return r}static CreateFromMorphTargetSequence(e,t,i,r){let s=t.length,o=[];for(let a=0;a<s;a++){let l=[],c=[];l.push((a+s-1)%s,a,(a+1)%s),c.push(0,1,0);let u=Ay(l);l=Xm(l,1,u),c=Xm(c,1,u),!r&&l[0]===0&&(l.push(s),c.push(c[0])),o.push(new Ar(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/i))}return new this(e,-1,o)}static findByName(e,t){let i=e;if(!Array.isArray(e)){let r=e;i=r.geometry&&r.geometry.animations||r.animations}for(let r=0;r<i.length;r++)if(i[r].name===t)return i[r];return null}static CreateClipsFromMorphTargetSequences(e,t,i){let r={},s=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],u=c.name.match(s);if(u&&u.length>1){let h=u[1],d=r[h];d||(r[h]=d=[]),d.push(c)}}let o=[];for(let a in r)o.push(this.CreateFromMorphTargetSequence(a,r[a],t,i));return o}resetDuration(){let e=this.tracks,t=0;for(let i=0,r=e.length;i!==r;++i){let s=this.tracks[i];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let i=0;i<this.tracks.length;i++)e.push(this.tracks[i].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Cy(n){switch(n.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Ar;case"vector":case"vector2":case"vector3":case"vector4":return Cr;case"color":return Qa;case"quaternion":return Qi;case"bool":case"boolean":return Tr;case"string":return Er}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+n)}function Ry(n){if(n.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Cy(n.type);if(n.times===void 0){let t=[],i=[];Ey(n.keys,t,i,"value"),n.times=t,n.values=i}return e.parse!==void 0?e.parse(n):new e(n.name,n.times,n.values,n.interpolation)}var ji={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(Km(n)||(this.files[n]=e))},get:function(n){if(this.enabled!==!1&&!Km(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function Km(n){try{let e=n.slice(n.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Wc=class{constructor(e,t,i){let r=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(u){a++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){let f=c[h],p=c[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},B0=new Wc,er=class{constructor(e){this.manager=e!==void 0?e:B0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};er.DEFAULT_MATERIAL_NAME="__DEFAULT";var br={},Td=class extends Error{constructor(e,t){super(e),this.response=t}},rs=class extends er{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,i,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=ji.get(`file:${e}`);if(s!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0);return}if(br[e]!==void 0){br[e].push({onLoad:t,onProgress:i,onError:r});return}br[e]=[],br[e].push({onLoad:t,onProgress:i,onError:r});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Je("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let u=br[e],h=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,p=f!==0,x=0,m=new ReadableStream({start(g){w();function w(){h.read().then(({done:b,value:v})=>{if(b)g.close();else{x+=v.byteLength;let T=new ProgressEvent("progress",{lengthComputable:p,loaded:x,total:f});for(let M=0,S=u.length;M<S;M++){let y=u[M];y.onProgress&&y.onProgress(T)}g.enqueue(v),w()}},b=>{g.error(b)})}}});return new Response(m)}else throw new Td(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return c.json();default:if(a==="")return c.text();{let h=/charset="?([^;"\s]*)"?/i.exec(a),d=h&&h[1]?h[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(p=>f.decode(p))}}}).then(c=>{ji.add(`file:${e}`,c);let u=br[e];delete br[e];for(let h=0,d=u.length;h<d;h++){let f=u[h];f.onLoad&&f.onLoad(c)}}).catch(c=>{let u=br[e];if(u===void 0)throw this.manager.itemError(e),c;delete br[e];for(let h=0,d=u.length;h<d;h++){let f=u[h];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Mo=new WeakMap,Xc=class extends er{constructor(e){super(e)}load(e,t,i,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=ji.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0);else{let h=Mo.get(o);h===void 0&&(h=[],Mo.set(o,h)),h.push({onLoad:t,onError:r})}return o}let a=Co("img");function l(){u(),t&&t(this);let h=Mo.get(this)||[];for(let d=0;d<h.length;d++){let f=h[d];f.onLoad&&f.onLoad(this)}Mo.delete(this),s.manager.itemEnd(e)}function c(h){u(),r&&r(h),ji.remove(`image:${e}`);let d=Mo.get(this)||[];for(let f=0;f<d.length;f++){let p=d[f];p.onError&&p.onError(h)}Mo.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),ji.add(`image:${e}`,a),s.manager.itemStart(e),a.src=e,a}};var Ds=class extends er{constructor(e){super(e)}load(e,t,i,r){let s=new hn,o=new Xc(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){s.image=a,s.needsUpdate=!0,t!==void 0&&t(s)},i,r),s}},Ns=class extends Xt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new He(e),this.intensity=t}dispose(){this.dispatchEvent({type:"dispose"})}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Fs=class extends Ns{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Xt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new He(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},vd=new tt,qm=new z,Ym=new z,el=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new lt(512,512),this.mapType=Ln,this.map=null,this.mapPass=null,this.matrix=new tt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ko,this._frameExtents=new lt(1,1),this._viewportCount=1,this._viewports=[new bt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;qm.setFromMatrixPosition(e.matrixWorld),t.position.copy(qm),Ym.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ym),t.updateMatrixWorld(),vd.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(vd,t.coordinateSystem,t.reversedDepth),t.coordinateSystem===Eo||t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(vd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},vc=new z,_c=new Pt,Yi=new z,tl=class extends Xt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new tt,this.projectionMatrix=new tt,this.projectionMatrixInverse=new tt,this.coordinateSystem=Di,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(vc,_c,Yi),Yi.x===1&&Yi.y===1&&Yi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(vc,_c,Yi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(vc,_c,Yi),Yi.x===1&&Yi.y===1&&Yi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(vc,_c,Yi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Jr=new z,Zm=new lt,jm=new lt,qt=class extends tl{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ps*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Na*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ps*2*Math.atan(Math.tan(Na*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Jr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Jr.x,Jr.y).multiplyScalar(-e/Jr.z),Jr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Jr.x,Jr.y).multiplyScalar(-e/Jr.z)}getViewSize(e,t){return this.getViewBounds(e,Zm,jm),t.subVectors(jm,Zm)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Na*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*i/c,r*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ad=class extends el{constructor(){super(new qt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,i=Ps*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,s=e.distance||t.far;(i!==t.fov||r!==t.aspect||s!==t.far)&&(t.fov=i,t.aspect=r,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},nl=class extends Ns{constructor(e,t,i=0,r=Math.PI/3,s=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Xt.DEFAULT_UP),this.updateMatrix(),this.target=new Xt,this.distance=i,this.angle=r,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new Ad}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Ed=class extends el{constructor(){super(new qt(90,1,.5,500)),this.isPointLightShadow=!0}},il=class extends Ns{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new Ed}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},tr=class extends tl{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,o=i+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Cd=class extends el{constructor(){super(new tr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ui=class extends Ns{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Xt.DEFAULT_UP),this.updateMatrix(),this.target=new Xt,this.shadow=new Cd}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Rr=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},rl=class extends St{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var _d=new WeakMap,sl=class extends er{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Je("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Je("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,i,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=ji.get(`image-bitmap:${e}`);if(o!==void 0){if(s.manager.itemStart(e),o.then){o.then(c=>{_d.has(o)===!0?(r&&r(_d.get(o)),s.manager.itemError(e),s.manager.itemEnd(e)):(t&&t(c),s.manager.itemEnd(e))});return}setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0);return}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(c){ji.add(`image-bitmap:${e}`,c),t&&t(c),s.manager.itemEnd(e)}).catch(function(c){r&&r(c),_d.set(l,c),ji.remove(`image-bitmap:${e}`),s.manager.itemError(e),s.manager.itemEnd(e)});ji.add(`image-bitmap:${e}`,l),s.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var So=-90,wo=1,Kc=class extends Xt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new qt(So,wo,e,t);r.layers=this.layers,this.add(r);let s=new qt(So,wo,e,t);s.layers=this.layers,this.add(s);let o=new qt(So,wo,e,t);o.layers=this.layers,this.add(o);let a=new qt(So,wo,e,t);a.layers=this.layers,this.add(a);let l=new qt(So,wo,e,t);l.layers=this.layers,this.add(l);let c=new qt(So,wo,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,l]=t;for(let c of t)this.remove(c);if(e===Di)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Eo)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,1,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,d,f),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},qc=class extends qt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Yc=class{constructor(e,t,i){this.binding=e,this.valueSize=i;let r,s,o;switch(t){case"quaternion":r=this._slerp,s=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(i*6),this._workIndex=5;break;case"string":case"bool":r=this._select,s=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(i*5);break;default:r=this._lerp,s=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(i*5)}this._mixBufferRegion=r,this._mixBufferRegionAdditive=s,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let i=this.buffer,r=this.valueSize,s=e*r+r,o=this.cumulativeWeight;if(o===0){for(let a=0;a!==r;++a)i[s+a]=i[a];o=t}else{o+=t;let a=t/o;this._mixBufferRegion(i,s,0,a,r)}this.cumulativeWeight=o}accumulateAdditive(e){let t=this.buffer,i=this.valueSize,r=i*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,r,0,e,i),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,i=this.buffer,r=e*t+t,s=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,s<1){let l=t*this._origIndex;this._mixBufferRegion(i,r,l,1-s,t)}o>0&&this._mixBufferRegionAdditive(i,r,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(i[l]!==i[l+t]){a.setValue(i,r);break}}saveOriginalState(){let e=this.binding,t=this.buffer,i=this.valueSize,r=i*this._origIndex;e.getValue(t,r);for(let s=i,o=r;s!==o;++s)t[s]=t[r+s%i];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let i=e;i<t;i++)this.buffer[i]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let i=0;i<this.valueSize;i++)this.buffer[t+i]=this.buffer[e+i]}_select(e,t,i,r,s){if(r>=.5)for(let o=0;o!==s;++o)e[t+o]=e[i+o]}_slerp(e,t,i,r){Pt.slerpFlat(e,t,e,t,e,i,r)}_slerpAdditive(e,t,i,r,s){let o=this._workIndex*s;Pt.multiplyQuaternionsFlat(e,o,e,t,e,i),Pt.slerpFlat(e,t,e,t,e,o,r)}_lerp(e,t,i,r,s){let o=1-r;for(let a=0;a!==s;++a){let l=t+a;e[l]=e[l]*o+e[i+a]*r}}_lerpAdditive(e,t,i,r,s){for(let o=0;o!==s;++o){let a=t+o;e[a]=e[a]+e[i+o]*r}}},Qd="\\[\\]\\.:\\/",Py=new RegExp("["+Qd+"]","g"),ef="[^"+Qd+"]",Iy="[^"+Qd.replace("\\.","")+"]",Ly=/((?:WC+[\/:])*)/.source.replace("WC",ef),Dy=/(WCOD+)?/.source.replace("WCOD",Iy),Ny=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ef),Fy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ef),ky=new RegExp("^"+Ly+Dy+Ny+Fy+"$"),Uy=["material","materials","bones","map"],Rd=class{constructor(e,t,i){let r=i||Ft.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Ft=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Py,"")}static parseTrackName(e){let t=ky.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);Uy.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Je("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){ot("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ot("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ot("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ot("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ot("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){ot("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){ot("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[r];if(o===void 0){let c=t.nodeName;ot("PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){ot("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ot("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ft.Composite=Rd;Ft.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ft.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ft.prototype.GetterByBindingType=[Ft.prototype._getValue_direct,Ft.prototype._getValue_array,Ft.prototype._getValue_arrayElement,Ft.prototype._getValue_toArray];Ft.prototype.SetterByBindingTypeAndVersioning=[[Ft.prototype._setValue_direct,Ft.prototype._setValue_direct_setNeedsUpdate,Ft.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ft.prototype._setValue_array,Ft.prototype._setValue_array_setNeedsUpdate,Ft.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ft.prototype._setValue_arrayElement,Ft.prototype._setValue_arrayElement_setNeedsUpdate,Ft.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ft.prototype._setValue_fromArray,Ft.prototype._setValue_fromArray_setNeedsUpdate,Ft.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Zc=class{constructor(e,t,i=null,r=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=i,this.blendMode=r;let s=t.tracks,o=s.length,a=new Array(o),l={endingStart:Ss,endingEnd:Ss};for(let c=0;c!==o;++c){let u=s[c].createInterpolant(null);a[c]=u,u.settings=l}this._interpolantSettings=l,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=M0,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,i=!1){if(e.fadeOut(t),this.fadeIn(t),i===!0){let r=this._clip.duration,s=e._clip.duration,o=s/r,a=r/s;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,o,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,i=!1){return e.crossFadeFrom(this,t,i)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,i){let r=this._mixer,s=r.time,o=this.timeScale,a=this._timeScaleInterpolant;a===null&&(a=r._lendControlInterpolant(),this._timeScaleInterpolant=a);let l=a.parameterPositions,c=a.sampleValues;return l[0]=s,l[1]=s+i,c[0]=e/o,c[1]=t/o,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,i,r){if(!this.enabled){this._updateWeight(e);return}let s=this._startTime;if(s!==null){let l=(e-s)*i;l<0||i===0?t=0:(this._startTime=null,t=i*l)}t*=this._updateTimeScale(e);let o=this._updateTime(t),a=this._updateWeight(e);if(a>0){let l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case w0:for(let u=0,h=l.length;u!==h;++u)l[u].evaluate(o),c[u].accumulateAdditive(a);break;case ku:default:for(let u=0,h=l.length;u!==h;++u)l[u].evaluate(o),c[u].accumulate(r,a)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let i=this._weightInterpolant;if(i!==null){let r=i.evaluate(e)[0];t*=r,e>i.parameterPositions[1]&&(this.stopFading(),r===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let i=this._timeScaleInterpolant;if(i!==null){let r=i.evaluate(e)[0];t*=r,e>i.parameterPositions[1]&&(t===0?this.paused=!0:(this._restoreTimeScale!==null&&(t=this._restoreTimeScale),this.timeScale=t),this.stopWarping())}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,i=this.loop,r=this.time+e,s=this._loopCount,o=i===S0;if(e===0)return s===-1?r:o&&(s&1)===1?t-r:r;if(i===b0){s===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(r>=t)r=t;else if(r<0)r=0;else{this.time=r;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=r,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(s===-1&&(e>=0?(s=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),r>=t||r<0){let a=Math.floor(r/t);r-=t*a,s+=Math.abs(a);let l=this.repetitions-s;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,r=e>0?t:0,this.time=r,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){let c=e<0;this._setEndings(c,!c,o)}else this._setEndings(!1,!1,o);this._loopCount=s,this.time=r,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this._loopCount=s,this.time=r;if(o&&(s&1)===1)return t-r}return r}_setEndings(e,t,i){let r=this._interpolantSettings;i?(r.endingStart=ws,r.endingEnd=ws):(e?r.endingStart=this.zeroSlopeAtStart?ws:Ss:r.endingStart=ka,t?r.endingEnd=this.zeroSlopeAtEnd?ws:Ss:r.endingEnd=ka)}_scheduleFading(e,t,i){let r=this._mixer,s=r.time,o=this._weightInterpolant;o===null&&(o=r._lendControlInterpolant(),this._weightInterpolant=o);let a=o.parameterPositions,l=o.sampleValues;return a[0]=s,l[0]=t,a[1]=s+e,l[1]=i,this}},Oy=new Float32Array(1),zo=class extends ki{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(e,t){let i=e._localRoot||this._root,r=e._clip.tracks,s=r.length,o=e._propertyBindings,a=e._interpolants,l=i.uuid,c=this._bindingsByRootAndName,u=c[l];u===void 0&&(u={},c[l]=u);for(let h=0;h!==s;++h){let d=r[h],f=d.name,p=u[f];if(p!==void 0)++p.referenceCount,o[h]=p;else{if(p=o[h],p!==void 0){p._cacheIndex===null&&(++p.referenceCount,this._addInactiveBinding(p,l,f));continue}let x=t&&t._propertyBindings[h].binding.parsedPath;p=new Yc(Ft.create(i,f,x),d.ValueTypeName,d.getValueSize()),++p.referenceCount,this._addInactiveBinding(p,l,f),o[h]=p}a[h].resultBuffer=p.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let i=(e._localRoot||this._root).uuid,r=e._clip.uuid,s=this._actionsByClip[r];this._bindAction(e,s&&s.knownActions[0]),this._addInactiveAction(e,r,i)}let t=e._propertyBindings;for(let i=0,r=t.length;i!==r;++i){let s=t[i];s.useCount++===0&&(this._lendBinding(s),s.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let i=0,r=t.length;i!==r;++i){let s=t[i];--s.useCount===0&&(s.restoreOriginalState(),this._takeBackBinding(s))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,i){let r=this._actions,s=this._actionsByClip,o=s[t];if(o===void 0)o={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,s[t]=o;else{let a=o.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=r.length,r.push(e),o.actionByRoot[i]=e}_removeInactiveAction(e){let t=this._actions,i=t[t.length-1],r=e._cacheIndex;i._cacheIndex=r,t[r]=i,t.pop(),e._cacheIndex=null;let s=e._clip.uuid,o=this._actionsByClip,a=o[s],l=a.knownActions,c=l[l.length-1],u=e._byClipCacheIndex;c._byClipCacheIndex=u,l[u]=c,l.pop(),e._byClipCacheIndex=null;let h=a.actionByRoot,d=(e._localRoot||this._root).uuid;delete h[d],l.length===0&&delete o[s],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let i=0,r=t.length;i!==r;++i){let s=t[i];--s.referenceCount===0&&this._removeInactiveBinding(s)}}_lendAction(e){let t=this._actions,i=e._cacheIndex,r=this._nActiveActions++,s=t[r];e._cacheIndex=r,t[r]=e,s._cacheIndex=i,t[i]=s}_takeBackAction(e){let t=this._actions,i=e._cacheIndex,r=--this._nActiveActions,s=t[r];e._cacheIndex=r,t[r]=e,s._cacheIndex=i,t[i]=s}_addInactiveBinding(e,t,i){let r=this._bindingsByRootAndName,s=this._bindings,o=r[t];o===void 0&&(o={},r[t]=o),o[i]=e,e._cacheIndex=s.length,s.push(e)}_removeInactiveBinding(e){let t=this._bindings,i=e.binding,r=i.rootNode.uuid,s=i.path,o=this._bindingsByRootAndName,a=o[r],l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),delete a[s],Object.keys(a).length===0&&delete o[r]}_lendBinding(e){let t=this._bindings,i=e._cacheIndex,r=this._nActiveBindings++,s=t[r];e._cacheIndex=r,t[r]=e,s._cacheIndex=i,t[i]=s}_takeBackBinding(e){let t=this._bindings,i=e._cacheIndex,r=--this._nActiveBindings,s=t[r];e._cacheIndex=r,t[r]=e,s._cacheIndex=i,t[i]=s}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,i=e[t];return i===void 0&&(i=new Ja(new Float32Array(2),new Float32Array(2),1,Oy),i.__cacheIndex=t,e[t]=i),i}_takeBackControlInterpolant(e){let t=this._controlInterpolants,i=e.__cacheIndex,r=--this._nActiveControlInterpolants,s=t[r];e.__cacheIndex=r,t[r]=e,s.__cacheIndex=i,t[i]=s}clipAction(e,t,i){let r=t||this._root,s=r.uuid,o=typeof e=="string"?is.findByName(r,e):e,a=o!==null?o.uuid:e,l=this._actionsByClip[a],c=null;if(i===void 0&&(o!==null?i=o.blendMode:i=ku),l!==void 0){let h=l.actionByRoot[s];if(h!==void 0&&h.blendMode===i)return h;c=l.knownActions[0],o===null&&(o=c._clip)}if(o===null)return null;let u=new Zc(this,o,t,i);return this._bindAction(u,c),this._addInactiveAction(u,a,s),u}existingAction(e,t){let i=t||this._root,r=i.uuid,s=typeof e=="string"?is.findByName(i,e):e,o=s?s.uuid:e,a=this._actionsByClip[o];return a!==void 0&&a.actionByRoot[r]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let i=t-1;i>=0;--i)e[i].stop();return this}update(e){e*=this.timeScale;let t=this._actions,i=this._nActiveActions,r=this.time+=e,s=Math.sign(e),o=this._accuIndex^=1;for(let c=0;c!==i;++c)t[c]._update(r,e,s,o);let a=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)a[c].apply(o);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,i=e.uuid,r=this._actionsByClip,s=r[i];if(s!==void 0){let o=s.knownActions;for(let a=0,l=o.length;a!==l;++a){let c=o[a];this._deactivateAction(c);let u=c._cacheIndex,h=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,h._cacheIndex=u,t[u]=h,t.pop(),this._removeInactiveBindingsForAction(c)}delete r[i]}}uncacheRoot(e){let t=e.uuid,i=this._actionsByClip;for(let o in i){let a=i[o].actionByRoot,l=a[t];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}let r=this._bindingsByRootAndName,s=r[t];if(s!==void 0)for(let o in s){let a=s[o];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(e,t){let i=this.existingAction(e,t);i!==null&&(this._deactivateAction(i),this._removeInactiveAction(i))}};var af=class af{constructor(e,t,i,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,r){let s=this.elements;return s[0]=e,s[2]=t,s[1]=i,s[3]=r,this}};af.prototype.isMatrix2=!0;var Pd=af;function tf(n,e,t,i){let r=By(i);switch(t){case qd:return n*e;case Xo:return n*e/r.components*r.byteLength;case iu:return n*e/r.components*r.byteLength;case as:return n*e*2/r.components*r.byteLength;case ru:return n*e*2/r.components*r.byteLength;case Yd:return n*e*3/r.components*r.byteLength;case pi:return n*e*4/r.components*r.byteLength;case su:return n*e*4/r.components*r.byteLength;case ll:case cl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ul:case hl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case au:case cu:return Math.max(n,16)*Math.max(e,8)/4;case ou:case lu:return Math.max(n,8)*Math.max(e,8)/2;case uu:case hu:case fu:case pu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case du:case dl:case mu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case gu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case xu:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case yu:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case vu:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case _u:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case bu:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Mu:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Su:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case wu:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Tu:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Au:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Eu:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Cu:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Ru:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Pu:case Iu:case Lu:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Du:case Nu:return Math.ceil(n/4)*Math.ceil(e/4)*8;case fl:case Fu:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function By(n){switch(n){case Ln:case Hd:return{byteLength:1,components:1};case Ho:case Wd:case Mi:return{byteLength:2,components:1};case tu:case nu:return{byteLength:2,components:4};case di:case eu:case fi:return{byteLength:4,components:1};case Xd:case Kd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"185"}}));typeof window<"u"&&(window.__THREE__?Je("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="185");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function l1(){let n=null,e=!1,t=null,i=null;function r(s,o){t(s,o),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function Hy(n){let e=new WeakMap;function t(a,l){let c=a.array,u=a.usage,h=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,u),a.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,l,c){let u=l.array,h=l.updateRanges;if(n.bindBuffer(c,a),h.length===0)n.bufferSubData(c,0,u);else{h.sort((f,p)=>f.start-p.start);let d=0;for(let f=1;f<h.length;f++){let p=h[d],x=h[f];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++d,h[d]=x)}h.length=d+1;for(let f=0,p=h.length;f<p;f++){let x=h[f];n.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var Wy=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Xy=`#ifdef USE_ALPHAHASH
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
#endif`,Ky=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,qy=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Yy=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Zy=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,jy=`#ifdef USE_AOMAP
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
#endif`,$y=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Jy=`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Qy=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ev=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,tv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,nv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iv=`#ifdef USE_IRIDESCENCE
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
#endif`,rv=`#ifdef USE_BUMPMAP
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
#endif`,sv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ov=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,av=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,lv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,cv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,uv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,hv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,dv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,fv=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,pv=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,mv=`vec3 transformedNormal = objectNormal;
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
#endif`,gv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,xv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,yv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,vv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,_v="gl_FragColor = linearToOutputTexel( gl_FragColor );",bv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Mv=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Sv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,wv=`#ifdef USE_ENVMAP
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
#endif`,Tv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Av=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Ev=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Cv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Rv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Pv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Iv=`#ifdef USE_GRADIENTMAP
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
}`,Lv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Dv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Nv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Fv=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#endif
#include <lightprobes_pars_fragment>`,kv=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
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
#endif`,Uv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ov=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Bv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,zv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Vv=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,Gv=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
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
		vec3 iridescenceFresnelDielectric;
		vec3 iridescenceFresnelMetallic;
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
		return 0.5 / max( gv + gl, EPSILON );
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
	vec3 f0 = material.specularColorBlended;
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = texture2D( dfgLUT, vec2( material.roughness, dotNV ) ).rg;
	vec2 dfgL = texture2D( dfgLUT, vec2( material.roughness, dotNL ) ).rg;
	vec3 FssEss_V = material.specularColorBlended * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColorBlended * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColorBlended + ( 1.0 - material.specularColorBlended ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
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
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnelDielectric, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceFresnelMetallic, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Hv=`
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
		material.iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( material.iridescenceFresnelDielectric, material.iridescenceFresnelMetallic, material.metalness );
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Wv=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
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
#endif`,Xv=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Kv=`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,qv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Yv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,$v=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Jv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Qv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,e3=`#if defined( USE_POINTS_UV )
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
#endif`,t3=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,n3=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,i3=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,r3=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,s3=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,o3=`#ifdef USE_MORPHTARGETS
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
#endif`,a3=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,l3=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,c3=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,u3=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,h3=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,d3=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,f3=`#ifdef USE_NORMALMAP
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
#endif`,p3=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,m3=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,g3=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,x3=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,y3=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,v3=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,_3=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,b3=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,M3=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,S3=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,w3=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,T3=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,A3=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,E3=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,C3=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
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
#endif`,R3=`float getShadowMask() {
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,P3=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,I3=`#ifdef USE_SKINNING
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
#endif`,L3=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,D3=`#ifdef USE_SKINNING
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
#endif`,N3=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,F3=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,k3=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,U3=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,O3=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,B3=`#ifdef USE_TRANSMISSION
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
#endif`,z3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,V3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,G3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,H3=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,W3=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,X3=`uniform sampler2D t2D;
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
}`,K3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,q3=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Y3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Z3=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,j3=`#include <common>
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
}`,$3=`#if DEPTH_PACKING == 3200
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,J3=`#define DISTANCE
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
}`,Q3=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,e_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,t_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,n_=`uniform float scale;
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
}`,i_=`uniform vec3 diffuse;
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
}`,r_=`#include <common>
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
}`,s_=`uniform vec3 diffuse;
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
}`,o_=`#define LAMBERT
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
}`,a_=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,l_=`#define MATCAP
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
}`,c_=`#define MATCAP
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
}`,u_=`#define NORMAL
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
}`,h_=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,d_=`#define PHONG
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
}`,f_=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,p_=`#define STANDARD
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
}`,m_=`#define STANDARD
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,g_=`#define TOON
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
}`,x_=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,y_=`uniform float size;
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
}`,v_=`uniform vec3 diffuse;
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
}`,__=`#include <common>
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
}`,b_=`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,M_=`uniform float rotation;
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
}`,S_=`uniform vec3 diffuse;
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
}`,mt={alphahash_fragment:Wy,alphahash_pars_fragment:Xy,alphamap_fragment:Ky,alphamap_pars_fragment:qy,alphatest_fragment:Yy,alphatest_pars_fragment:Zy,aomap_fragment:jy,aomap_pars_fragment:$y,batching_pars_vertex:Jy,batching_vertex:Qy,begin_vertex:ev,beginnormal_vertex:tv,bsdfs:nv,iridescence_fragment:iv,bumpmap_pars_fragment:rv,clipping_planes_fragment:sv,clipping_planes_pars_fragment:ov,clipping_planes_pars_vertex:av,clipping_planes_vertex:lv,color_fragment:cv,color_pars_fragment:uv,color_pars_vertex:hv,color_vertex:dv,common:fv,cube_uv_reflection_fragment:pv,defaultnormal_vertex:mv,displacementmap_pars_vertex:gv,displacementmap_vertex:xv,emissivemap_fragment:yv,emissivemap_pars_fragment:vv,colorspace_fragment:_v,colorspace_pars_fragment:bv,envmap_fragment:Mv,envmap_common_pars_fragment:Sv,envmap_pars_fragment:wv,envmap_pars_vertex:Tv,envmap_physical_pars_fragment:kv,envmap_vertex:Av,fog_vertex:Ev,fog_pars_vertex:Cv,fog_fragment:Rv,fog_pars_fragment:Pv,gradientmap_pars_fragment:Iv,lightmap_pars_fragment:Lv,lights_lambert_fragment:Dv,lights_lambert_pars_fragment:Nv,lights_pars_begin:Fv,lights_toon_fragment:Uv,lights_toon_pars_fragment:Ov,lights_phong_fragment:Bv,lights_phong_pars_fragment:zv,lights_physical_fragment:Vv,lights_physical_pars_fragment:Gv,lights_fragment_begin:Hv,lights_fragment_maps:Wv,lights_fragment_end:Xv,lightprobes_pars_fragment:Kv,logdepthbuf_fragment:qv,logdepthbuf_pars_fragment:Yv,logdepthbuf_pars_vertex:Zv,logdepthbuf_vertex:jv,map_fragment:$v,map_pars_fragment:Jv,map_particle_fragment:Qv,map_particle_pars_fragment:e3,metalnessmap_fragment:t3,metalnessmap_pars_fragment:n3,morphinstance_vertex:i3,morphcolor_vertex:r3,morphnormal_vertex:s3,morphtarget_pars_vertex:o3,morphtarget_vertex:a3,normal_fragment_begin:l3,normal_fragment_maps:c3,normal_pars_fragment:u3,normal_pars_vertex:h3,normal_vertex:d3,normalmap_pars_fragment:f3,clearcoat_normal_fragment_begin:p3,clearcoat_normal_fragment_maps:m3,clearcoat_pars_fragment:g3,iridescence_pars_fragment:x3,opaque_fragment:y3,packing:v3,premultiplied_alpha_fragment:_3,project_vertex:b3,dithering_fragment:M3,dithering_pars_fragment:S3,roughnessmap_fragment:w3,roughnessmap_pars_fragment:T3,shadowmap_pars_fragment:A3,shadowmap_pars_vertex:E3,shadowmap_vertex:C3,shadowmask_pars_fragment:R3,skinbase_vertex:P3,skinning_pars_vertex:I3,skinning_vertex:L3,skinnormal_vertex:D3,specularmap_fragment:N3,specularmap_pars_fragment:F3,tonemapping_fragment:k3,tonemapping_pars_fragment:U3,transmission_fragment:O3,transmission_pars_fragment:B3,uv_pars_fragment:z3,uv_pars_vertex:V3,uv_vertex:G3,worldpos_vertex:H3,background_vert:W3,background_frag:X3,backgroundCube_vert:K3,backgroundCube_frag:q3,cube_vert:Y3,cube_frag:Z3,depth_vert:j3,depth_frag:$3,distance_vert:J3,distance_frag:Q3,equirect_vert:e_,equirect_frag:t_,linedashed_vert:n_,linedashed_frag:i_,meshbasic_vert:r_,meshbasic_frag:s_,meshlambert_vert:o_,meshlambert_frag:a_,meshmatcap_vert:l_,meshmatcap_frag:c_,meshnormal_vert:u_,meshnormal_frag:h_,meshphong_vert:d_,meshphong_frag:f_,meshphysical_vert:p_,meshphysical_frag:m_,meshtoon_vert:g_,meshtoon_frag:x_,points_vert:y_,points_frag:v_,shadow_vert:__,shadow_frag:b_,sprite_vert:M_,sprite_frag:S_},ke={common:{diffuse:{value:new He(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ht},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ht}},envmap:{envMap:{value:null},envMapRotation:{value:new ht},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ht}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ht}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ht},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ht},normalScale:{value:new lt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ht},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ht}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ht}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ht}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new He(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new z},probesMax:{value:new z},probesResolution:{value:new z}},points:{diffuse:{value:new He(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0},uvTransform:{value:new ht}},sprite:{diffuse:{value:new He(16777215)},opacity:{value:1},center:{value:new lt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ht},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0}}},rr={basic:{uniforms:Dn([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.fog]),vertexShader:mt.meshbasic_vert,fragmentShader:mt.meshbasic_frag},lambert:{uniforms:Dn([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,ke.lights,{emissive:{value:new He(0)},envMapIntensity:{value:1}}]),vertexShader:mt.meshlambert_vert,fragmentShader:mt.meshlambert_frag},phong:{uniforms:Dn([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,ke.lights,{emissive:{value:new He(0)},specular:{value:new He(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:mt.meshphong_vert,fragmentShader:mt.meshphong_frag},standard:{uniforms:Dn([ke.common,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.roughnessmap,ke.metalnessmap,ke.fog,ke.lights,{emissive:{value:new He(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:mt.meshphysical_vert,fragmentShader:mt.meshphysical_frag},toon:{uniforms:Dn([ke.common,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.gradientmap,ke.fog,ke.lights,{emissive:{value:new He(0)}}]),vertexShader:mt.meshtoon_vert,fragmentShader:mt.meshtoon_frag},matcap:{uniforms:Dn([ke.common,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,{matcap:{value:null}}]),vertexShader:mt.meshmatcap_vert,fragmentShader:mt.meshmatcap_frag},points:{uniforms:Dn([ke.points,ke.fog]),vertexShader:mt.points_vert,fragmentShader:mt.points_frag},dashed:{uniforms:Dn([ke.common,ke.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:mt.linedashed_vert,fragmentShader:mt.linedashed_frag},depth:{uniforms:Dn([ke.common,ke.displacementmap]),vertexShader:mt.depth_vert,fragmentShader:mt.depth_frag},normal:{uniforms:Dn([ke.common,ke.bumpmap,ke.normalmap,ke.displacementmap,{opacity:{value:1}}]),vertexShader:mt.meshnormal_vert,fragmentShader:mt.meshnormal_frag},sprite:{uniforms:Dn([ke.sprite,ke.fog]),vertexShader:mt.sprite_vert,fragmentShader:mt.sprite_frag},background:{uniforms:{uvTransform:{value:new ht},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:mt.background_vert,fragmentShader:mt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ht}},vertexShader:mt.backgroundCube_vert,fragmentShader:mt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:mt.cube_vert,fragmentShader:mt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:mt.equirect_vert,fragmentShader:mt.equirect_frag},distance:{uniforms:Dn([ke.common,ke.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:mt.distance_vert,fragmentShader:mt.distance_frag},shadow:{uniforms:Dn([ke.lights,ke.fog,{color:{value:new He(0)},opacity:{value:1}}]),vertexShader:mt.shadow_vert,fragmentShader:mt.shadow_frag}};rr.physical={uniforms:Dn([rr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ht},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ht},clearcoatNormalScale:{value:new lt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ht},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ht},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ht},sheen:{value:0},sheenColor:{value:new He(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ht},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ht},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ht},transmissionSamplerSize:{value:new lt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ht},attenuationDistance:{value:0},attenuationColor:{value:new He(0)},specularColor:{value:new He(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ht},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ht},anisotropyVector:{value:new lt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ht}}]),vertexShader:mt.meshphysical_vert,fragmentShader:mt.meshphysical_frag};var zu={r:0,b:0,g:0},w_=new tt,c1=new ht;c1.set(-1,0,0,0,1,0,0,0,1);function T_(n,e,t,i,r,s){let o=new He(0),a=r===!0?0:1,l,c,u=null,h=0,d=null;function f(w){let b=w.isScene===!0?w.background:null;if(b&&b.isTexture){let v=w.backgroundBlurriness>0;b=e.get(b,v)}return b}function p(w){let b=!1,v=f(w);v===null?m(o,a):v&&v.isColor&&(m(v,1),b=!0);let T=n.xr.getEnvironmentBlendMode();T==="additive"?t.buffers.color.setClear(0,0,0,1,s):T==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(n.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function x(w,b){let v=f(b);v&&(v.isCubeTexture||v.mapping===al)?(c===void 0&&(c=new ct(new Bo(1,1,1),new Kt({name:"BackgroundCubeMaterial",uniforms:zs(rr.backgroundCube.uniforms),vertexShader:rr.backgroundCube.vertexShader,fragmentShader:rr.backgroundCube.fragmentShader,side:zn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,M,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(w_.makeRotationFromEuler(b.backgroundRotation)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(c1),c.material.toneMapped=xt.getTransfer(v.colorSpace)!==Et,(u!==v||h!==v.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,u=v,h=v.version,d=n.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new ct(new In(2,2),new Kt({name:"BackgroundMaterial",uniforms:zs(rr.background.uniforms),vertexShader:rr.background.vertexShader,fragmentShader:rr.background.fragmentShader,side:Fi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=xt.getTransfer(v.colorSpace)!==Et,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||h!==v.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,u=v,h=v.version,d=n.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function m(w,b){w.getRGB(zu,Jd(n)),t.buffers.color.setClear(zu.r,zu.g,zu.b,b,s)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(w,b=1){o.set(w),a=b,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(w){a=w,m(o,a)},render:p,addToRenderList:x,dispose:g}}function A_(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=d(null),s=r,o=!1;function a(A,E,P,N,I){let k=!1,U=h(A,N,P,E);s!==U&&(s=U,c(s.object)),k=f(A,N,P,I),k&&p(A,N,P,I),I!==null&&e.update(I,n.ELEMENT_ARRAY_BUFFER),(k||o)&&(o=!1,v(A,E,P,N),I!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(I).buffer))}function l(){return n.createVertexArray()}function c(A){return n.bindVertexArray(A)}function u(A){return n.deleteVertexArray(A)}function h(A,E,P,N){let I=N.wireframe===!0,k=i[E.id];k===void 0&&(k={},i[E.id]=k);let U=A.isInstancedMesh===!0?A.id:0,V=k[U];V===void 0&&(V={},k[U]=V);let W=V[P.id];W===void 0&&(W={},V[P.id]=W);let G=W[I];return G===void 0&&(G=d(l()),W[I]=G),G}function d(A){let E=[],P=[],N=[];for(let I=0;I<t;I++)E[I]=0,P[I]=0,N[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:P,attributeDivisors:N,object:A,attributes:{},index:null}}function f(A,E,P,N){let I=s.attributes,k=E.attributes,U=0,V=P.getAttributes();for(let W in V)if(V[W].location>=0){let O=I[W],Z=k[W];if(Z===void 0&&(W==="instanceMatrix"&&A.instanceMatrix&&(Z=A.instanceMatrix),W==="instanceColor"&&A.instanceColor&&(Z=A.instanceColor)),O===void 0||O.attribute!==Z||Z&&O.data!==Z.data)return!0;U++}return s.attributesNum!==U||s.index!==N}function p(A,E,P,N){let I={},k=E.attributes,U=0,V=P.getAttributes();for(let W in V)if(V[W].location>=0){let O=k[W];O===void 0&&(W==="instanceMatrix"&&A.instanceMatrix&&(O=A.instanceMatrix),W==="instanceColor"&&A.instanceColor&&(O=A.instanceColor));let Z={};Z.attribute=O,O&&O.data&&(Z.data=O.data),I[W]=Z,U++}s.attributes=I,s.attributesNum=U,s.index=N}function x(){let A=s.newAttributes;for(let E=0,P=A.length;E<P;E++)A[E]=0}function m(A){g(A,0)}function g(A,E){let P=s.newAttributes,N=s.enabledAttributes,I=s.attributeDivisors;P[A]=1,N[A]===0&&(n.enableVertexAttribArray(A),N[A]=1),I[A]!==E&&(n.vertexAttribDivisor(A,E),I[A]=E)}function w(){let A=s.newAttributes,E=s.enabledAttributes;for(let P=0,N=E.length;P<N;P++)E[P]!==A[P]&&(n.disableVertexAttribArray(P),E[P]=0)}function b(A,E,P,N,I,k,U){U===!0?n.vertexAttribIPointer(A,E,P,I,k):n.vertexAttribPointer(A,E,P,N,I,k)}function v(A,E,P,N){x();let I=N.attributes,k=P.getAttributes(),U=E.defaultAttributeValues;for(let V in k){let W=k[V];if(W.location>=0){let G=I[V];if(G===void 0&&(V==="instanceMatrix"&&A.instanceMatrix&&(G=A.instanceMatrix),V==="instanceColor"&&A.instanceColor&&(G=A.instanceColor)),G!==void 0){let O=G.normalized,Z=G.itemSize,_e=e.get(G);if(_e===void 0)continue;let ye=_e.buffer,fe=_e.type,j=_e.bytesPerElement,ne=fe===n.INT||fe===n.UNSIGNED_INT||G.gpuType===eu;if(G.isInterleavedBufferAttribute){let Q=G.data,be=Q.stride,he=G.offset;if(Q.isInstancedInterleavedBuffer){for(let ve=0;ve<W.locationSize;ve++)g(W.location+ve,Q.meshPerAttribute);A.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let ve=0;ve<W.locationSize;ve++)m(W.location+ve);n.bindBuffer(n.ARRAY_BUFFER,ye);for(let ve=0;ve<W.locationSize;ve++)b(W.location+ve,Z/W.locationSize,fe,O,be*j,(he+Z/W.locationSize*ve)*j,ne)}else{if(G.isInstancedBufferAttribute){for(let Q=0;Q<W.locationSize;Q++)g(W.location+Q,G.meshPerAttribute);A.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let Q=0;Q<W.locationSize;Q++)m(W.location+Q);n.bindBuffer(n.ARRAY_BUFFER,ye);for(let Q=0;Q<W.locationSize;Q++)b(W.location+Q,Z/W.locationSize,fe,O,Z*j,Z/W.locationSize*Q*j,ne)}}else if(U!==void 0){let O=U[V];if(O!==void 0)switch(O.length){case 2:n.vertexAttrib2fv(W.location,O);break;case 3:n.vertexAttrib3fv(W.location,O);break;case 4:n.vertexAttrib4fv(W.location,O);break;default:n.vertexAttrib1fv(W.location,O)}}}}w()}function T(){_();for(let A in i){let E=i[A];for(let P in E){let N=E[P];for(let I in N){let k=N[I];for(let U in k)u(k[U].object),delete k[U];delete N[I]}}delete i[A]}}function M(A){if(i[A.id]===void 0)return;let E=i[A.id];for(let P in E){let N=E[P];for(let I in N){let k=N[I];for(let U in k)u(k[U].object),delete k[U];delete N[I]}}delete i[A.id]}function S(A){for(let E in i){let P=i[E];for(let N in P){let I=P[N];if(I[A.id]===void 0)continue;let k=I[A.id];for(let U in k)u(k[U].object),delete k[U];delete I[A.id]}}}function y(A){for(let E in i){let P=i[E],N=A.isInstancedMesh===!0?A.id:0,I=P[N];if(I!==void 0){for(let k in I){let U=I[k];for(let V in U)u(U[V].object),delete U[V];delete I[k]}delete P[N],Object.keys(P).length===0&&delete i[E]}}}function _(){C(),o=!0,s!==r&&(s=r,c(s.object))}function C(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:_,resetDefaultState:C,dispose:T,releaseStatesOfGeometry:M,releaseStatesOfObject:y,releaseStatesOfProgram:S,initAttributes:x,enableAttribute:m,disableUnusedAttributes:w}}function E_(n,e,t){let i;function r(l){i=l}function s(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function o(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),t.update(c,i,u))}function a(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let d=0;for(let f=0;f<u;f++)d+=c[f];t.update(d,i,1)}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function C_(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let S=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(S){return!(S!==pi&&i.convert(S)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(S){let y=S===Mi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(S!==Ln&&i.convert(S)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&S!==fi&&!y)}function l(S){if(S==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(Je("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&d===!1&&Je("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),w=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=n.getParameter(n.MAX_SAMPLES),M=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:w,maxVaryings:b,maxFragmentUniforms:v,maxSamples:T,samples:M}}function R_(n){let e=this,t=null,i=0,r=!1,s=!1,o=new Zi,a=new ht,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let f=h.length!==0||d||i!==0||r;return r=d,i=h.length,f},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,f){let p=h.clippingPlanes,x=h.clipIntersection,m=h.clipShadows,g=n.get(h);if(!r||p===null||p.length===0||s&&!m)s?u(null):c();else{let w=s?0:i,b=w*4,v=g.clippingState||null;l.value=v,v=u(p,d,b,f);for(let T=0;T!==b;++T)v[T]=t[T];g.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,d,f,p){let x=h!==null?h.length:0,m=null;if(x!==0){if(m=l.value,p!==!0||m===null){let g=f+x*4,w=d.matrixWorldInverse;a.getNormalMatrix(w),(m===null||m.length<g)&&(m=new Float32Array(g));for(let b=0,v=f;b!==x;++b,v+=4)o.copy(h[b]).applyMatrix4(w,a),o.normal.toArray(m,v),m[v+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}var ls=4,z0=[.125,.215,.35,.446,.526,.582],Vs=20,P_=256,gl=new tr,V0=new He,lf=null,cf=0,uf=0,hf=!1,I_=new z,Gu=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,i=.1,r=100,s={}){let{size:o=256,position:a=I_}=s;lf=this._renderer.getRenderTarget(),cf=this._renderer.getActiveCubeFace(),uf=this._renderer.getActiveMipmapLevel(),hf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,r,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=W0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=H0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(lf,cf,uf),this._renderer.xr.enabled=hf,e.scissorTest=!1,qo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ss||e.mapping===Us?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),lf=this._renderer.getRenderTarget(),cf=this._renderer.getActiveCubeFace(),uf=this._renderer.getActiveMipmapLevel(),hf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:$t,minFilter:$t,generateMipmaps:!1,type:Mi,format:pi,colorSpace:On,depthBuffer:!1},r=G0(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=G0(e,t,i);let{_lodMax:s}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=L_(s)),this._blurMaterial=N_(s,e,t),this._ggxMaterial=D_(s,e,t)}return r}_compileMaterial(e){let t=new ct(new St,e);this._renderer.compile(t,gl)}_sceneToCubeUV(e,t,i,r,s){let l=new qt(90,1,t,i),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,f=h.toneMapping;h.getClearColor(V0),h.toneMapping=zi,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(r),h.clearDepth(),h.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new ct(new Bo,new ci({name:"PMREM.Background",side:zn,depthWrite:!1,depthTest:!1})));let x=this._backgroundBox,m=x.material,g=!1,w=e.background;w?w.isColor&&(m.color.copy(w),e.background=null,g=!0):(m.color.copy(V0),g=!0);for(let b=0;b<6;b++){let v=b%3;v===0?(l.up.set(0,c[b],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+u[b],s.y,s.z)):v===1?(l.up.set(0,0,c[b]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+u[b],s.z)):(l.up.set(0,c[b],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+u[b]));let T=this._cubeSize;qo(r,v*T,b>2?T:0,T,T),h.setRenderTarget(r),g&&h.render(x,l),h.render(e,l)}h.toneMapping=f,h.autoClear=d,e.background=w}_textureToCubeUV(e,t){let i=this._renderer,r=e.mapping===ss||e.mapping===Us;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=W0()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=H0());let s=r?this._cubemapMaterial:this._equirectMaterial,o=this._lodMeshes[0];o.material=s;let a=s.uniforms;a.envMap.value=e;let l=this._cubeSize;qo(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,gl)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let r=this._lodMeshes.length;for(let s=1;s<r;s++)this._applyGGXFilter(e,s-1,s);t.autoClear=i}_applyGGXFilter(e,t,i){let r=this._renderer,s=this._pingPongRenderTarget,o=this._ggxMaterial,a=this._lodMeshes[i];a.material=o;let l=o.uniforms,c=i/(this._lodMeshes.length-1),u=t/(this._lodMeshes.length-1),h=Math.sqrt(c*c-u*u),d=0+c*1.25,f=h*d,{_lodMax:p}=this,x=this._sizeLods[i],m=3*x*(i>p-ls?i-p+ls:0),g=4*(this._cubeSize-x);l.envMap.value=e.texture,l.roughness.value=f,l.mipInt.value=p-t,qo(s,m,g,3*x,2*x),r.setRenderTarget(s),r.render(a,gl),l.envMap.value=s.texture,l.roughness.value=0,l.mipInt.value=p-i,qo(e,m,g,3*x,2*x),r.setRenderTarget(e),r.render(a,gl)}_blur(e,t,i,r,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,r,"latitudinal",s),this._halfBlur(o,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&ot("blur direction must be either latitudinal or longitudinal!");let u=3,h=this._lodMeshes[r];h.material=c;let d=c.uniforms,f=this._sizeLods[i]-1,p=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*Vs-1),x=s/p,m=isFinite(s)?1+Math.floor(u*x):Vs;m>Vs&&Je(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Vs}`);let g=[],w=0;for(let S=0;S<Vs;++S){let y=S/x,_=Math.exp(-y*y/2);g.push(_),S===0?w+=_:S<m&&(w+=2*_)}for(let S=0;S<g.length;S++)g[S]=g[S]/w;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=g,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:b}=this;d.dTheta.value=p,d.mipInt.value=b-i;let v=this._sizeLods[r],T=3*v*(r>b-ls?r-b+ls:0),M=4*(this._cubeSize-v);qo(t,T,M,3*v,2*v),l.setRenderTarget(t),l.render(h,gl)}};function L_(n){let e=[],t=[],i=[],r=n,s=n-ls+1+z0.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);e.push(a);let l=1/a;o>n-ls?l=z0[o-n+ls-1]:o===0&&(l=0),t.push(l);let c=1/(a-2),u=-c,h=1+c,d=[u,u,h,u,h,h,u,u,h,h,u,h],f=6,p=6,x=3,m=2,g=1,w=new Float32Array(x*p*f),b=new Float32Array(m*p*f),v=new Float32Array(g*p*f);for(let M=0;M<f;M++){let S=M%3*2/3-1,y=M>2?0:-1,_=[S,y,0,S+2/3,y,0,S+2/3,y+1,0,S,y,0,S+2/3,y+1,0,S,y+1,0];w.set(_,x*p*M),b.set(d,m*p*M);let C=[M,M,M,M,M,M];v.set(C,g*p*M)}let T=new St;T.setAttribute("position",new at(w,x)),T.setAttribute("uv",new at(b,m)),T.setAttribute("faceIndex",new at(v,g)),i.push(new ct(T,null)),r>ls&&r--}return{lodMeshes:i,sizeLods:e,sigmas:t}}function G0(n,e,t){let i=new Pn(n,e,t);return i.texture.mapping=al,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function qo(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function D_(n,e,t){return new Kt({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:P_,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Xu(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:nr,depthTest:!1,depthWrite:!1})}function N_(n,e,t){let i=new Float32Array(Vs),r=new z(0,1,0);return new Kt({name:"SphericalGaussianBlur",defines:{n:Vs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Xu(),fragmentShader:`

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
		`,blending:nr,depthTest:!1,depthWrite:!1})}function H0(){return new Kt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Xu(),fragmentShader:`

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
		`,blending:nr,depthTest:!1,depthWrite:!1})}function W0(){return new Kt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Xu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:nr,depthTest:!1,depthWrite:!1})}function Xu(){return`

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
	`}var Hu=class extends Pn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Za(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Bo(5,5,5),s=new Kt({name:"CubemapFromEquirect",uniforms:zs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:zn,blending:nr});s.uniforms.tEquirect.value=t;let o=new ct(r,s),a=t.minFilter;return t.minFilter===hi&&(t.minFilter=$t),new Kc(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}};function F_(n){let e=new WeakMap,t=new WeakMap,i=null;function r(d,f=!1){return d==null?null:f?o(d):s(d)}function s(d){if(d&&d.isTexture){let f=d.mapping;if(f===$c||f===Jc)if(e.has(d)){let p=e.get(d).texture;return a(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let x=new Hu(p.height);return x.fromEquirectangularTexture(n,d),e.set(d,x),d.addEventListener("dispose",c),a(x.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture){let f=d.mapping,p=f===$c||f===Jc,x=f===ss||f===Us;if(p||x){let m=t.get(d),g=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return i===null&&(i=new Gu(n)),m=p?i.fromEquirectangular(d,m):i.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),m.texture;if(m!==void 0)return m.texture;{let w=d.image;return p&&w&&w.height>0||x&&w&&l(w)?(i===null&&(i=new Gu(n)),m=p?i.fromEquirectangular(d):i.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),d.addEventListener("dispose",u),m.texture):null}}}return d}function a(d,f){return f===$c?d.mapping=ss:f===Jc&&(d.mapping=Us),d}function l(d){let f=0,p=6;for(let x=0;x<p;x++)d[x]!==void 0&&f++;return f===p}function c(d){let f=d.target;f.removeEventListener("dispose",c);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function u(d){let f=d.target;f.removeEventListener("dispose",u);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function h(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:h}}function k_(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r=n.getExtension(i);return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&Ts("WebGLRenderer: "+i+" extension not supported."),r}}}function U_(n,e,t,i){let r={},s=new WeakMap;function o(h){let d=h.target;d.index!==null&&e.remove(d.index);for(let p in d.attributes)e.remove(d.attributes[p]);d.removeEventListener("dispose",o),delete r[d.id];let f=s.get(d);f&&(e.remove(f),s.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(h,d){return r[d.id]===!0||(d.addEventListener("dispose",o),r[d.id]=!0,t.memory.geometries++),d}function l(h){let d=h.attributes;for(let f in d)e.update(d[f],n.ARRAY_BUFFER)}function c(h){let d=[],f=h.index,p=h.attributes.position,x=0;if(p===void 0)return;if(f!==null){let w=f.array;x=f.version;for(let b=0,v=w.length;b<v;b+=3){let T=w[b+0],M=w[b+1],S=w[b+2];d.push(T,M,M,S,S,T)}}else{let w=p.array;x=p.version;for(let b=0,v=w.length/3-1;b<v;b+=3){let T=b+0,M=b+1,S=b+2;d.push(T,M,M,S,S,T)}}let m=new(p.count>=65535?Ha:Ga)(d,1);m.version=x;let g=s.get(h);g&&e.remove(g),s.set(h,m)}function u(h){let d=s.get(h);if(d){let f=h.index;f!==null&&d.version<f.version&&c(h)}else c(h);return s.get(h)}return{get:a,update:l,getWireframeAttribute:u}}function O_(n,e,t){let i;function r(h){i=h}let s,o;function a(h){s=h.type,o=h.bytesPerElement}function l(h,d){n.drawElements(i,d,s,h*o),t.update(d,i,1)}function c(h,d,f){f!==0&&(n.drawElementsInstanced(i,d,s,h*o,f),t.update(d,i,f))}function u(h,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,s,h,0,f);let x=0;for(let m=0;m<f;m++)x+=d[m];t.update(x,i,1)}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function B_(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:ot("WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function z_(n,e,t){let i=new WeakMap,r=new bt;function s(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,d=i.get(a);if(d===void 0||d.count!==h){let _=function(){S.dispose(),i.delete(a),a.removeEventListener("dispose",_)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],w=a.morphAttributes.color||[],b=0;f===!0&&(b=1),p===!0&&(b=2),x===!0&&(b=3);let v=a.attributes.position.count*b,T=1;v>e.maxTextureSize&&(T=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let M=new Float32Array(v*T*4*h),S=new Ba(M,v,T,h);S.type=fi,S.needsUpdate=!0;let y=b*4;for(let C=0;C<h;C++){let A=m[C],E=g[C],P=w[C],N=v*T*4*C;for(let I=0;I<A.count;I++){let k=I*y;f===!0&&(r.fromBufferAttribute(A,I),M[N+k+0]=r.x,M[N+k+1]=r.y,M[N+k+2]=r.z,M[N+k+3]=0),p===!0&&(r.fromBufferAttribute(E,I),M[N+k+4]=r.x,M[N+k+5]=r.y,M[N+k+6]=r.z,M[N+k+7]=0),x===!0&&(r.fromBufferAttribute(P,I),M[N+k+8]=r.x,M[N+k+9]=r.y,M[N+k+10]=r.z,M[N+k+11]=P.itemSize===4?r.w:1)}}d={count:h,texture:S,size:new lt(v,T)},i.set(a,d),a.addEventListener("dispose",_)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let p=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",p),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:s}}function V_(n,e,t,i,r){let s=new WeakMap;function o(c){let u=r.render.frame,h=c.geometry,d=e.get(c,h);if(s.get(d)!==u&&(e.update(d),s.set(d,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==u&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,u))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==u&&(f.update(),s.set(f,u))}return d}function a(){s=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}var G_={[kd]:"LINEAR_TONE_MAPPING",[Ud]:"REINHARD_TONE_MAPPING",[Od]:"CINEON_TONE_MAPPING",[Bd]:"ACES_FILMIC_TONE_MAPPING",[Vd]:"AGX_TONE_MAPPING",[ol]:"NEUTRAL_TONE_MAPPING",[zd]:"CUSTOM_TONE_MAPPING"};function H_(n,e,t,i,r,s){let o=new Pn(e,t,{type:n,depthBuffer:r,stencilBuffer:s,samples:i?4:0,depthTexture:r?new Bi(e,t):void 0}),a=new Pn(e,t,{type:Mi,depthBuffer:!1,stencilBuffer:!1}),l=new St;l.setAttribute("position",new Ht([-1,3,0,-1,-1,0,3,-1,0],3)),l.setAttribute("uv",new Ht([0,2,0,0,2,0],2));let c=new Oc({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),u=new ct(l,c),h=new tr(-1,1,1,-1,0,1),d=null,f=null,p=!1,x,m=null,g=[],w=!1;this.setSize=function(b,v){o.setSize(b,v),a.setSize(b,v);for(let T=0;T<g.length;T++){let M=g[T];M.setSize&&M.setSize(b,v)}},this.setEffects=function(b){g=b,w=g.length>0&&g[0].isRenderPass===!0;let v=o.width,T=o.height;for(let M=0;M<g.length;M++){let S=g[M];S.setSize&&S.setSize(v,T)}},this.begin=function(b,v){if(p||b.toneMapping===zi&&g.length===0)return!1;if(m=v,v!==null){let T=v.width,M=v.height;(o.width!==T||o.height!==M)&&this.setSize(T,M)}return w===!1&&b.setRenderTarget(o),x=b.toneMapping,b.toneMapping=zi,!0},this.hasRenderPass=function(){return w},this.end=function(b,v){b.toneMapping=x,p=!0;let T=o,M=a;for(let S=0;S<g.length;S++){let y=g[S];if(y.enabled!==!1&&(y.render(b,M,T,v),y.needsSwap!==!1)){let _=T;T=M,M=_}}if(d!==b.outputColorSpace||f!==b.toneMapping){d=b.outputColorSpace,f=b.toneMapping,c.defines={},xt.getTransfer(d)===Et&&(c.defines.SRGB_TRANSFER="");let S=G_[f];S&&(c.defines[S]=""),c.needsUpdate=!0}c.uniforms.tDiffuse.value=T.texture,b.setRenderTarget(m),b.render(u,h),m=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.depthTexture&&o.depthTexture.dispose(),o.dispose(),a.dispose(),l.dispose(),c.dispose()}}var u1=new hn,pf=new Bi(1,1),h1=new Ba,d1=new Nc,f1=new Za,X0=[],K0=[],q0=new Float32Array(16),Y0=new Float32Array(9),Z0=new Float32Array(4);function Zo(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,s=X0[r];if(s===void 0&&(s=new Float32Array(r),X0[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function pn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function mn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Ku(n,e){let t=K0[e];t===void 0&&(t=new Int32Array(e),K0[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function W_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function X_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pn(t,e))return;n.uniform2fv(this.addr,e),mn(t,e)}}function K_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(pn(t,e))return;n.uniform3fv(this.addr,e),mn(t,e)}}function q_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pn(t,e))return;n.uniform4fv(this.addr,e),mn(t,e)}}function Y_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(pn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),mn(t,e)}else{if(pn(t,i))return;Z0.set(i),n.uniformMatrix2fv(this.addr,!1,Z0),mn(t,i)}}function Z_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(pn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),mn(t,e)}else{if(pn(t,i))return;Y0.set(i),n.uniformMatrix3fv(this.addr,!1,Y0),mn(t,i)}}function j_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(pn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),mn(t,e)}else{if(pn(t,i))return;q0.set(i),n.uniformMatrix4fv(this.addr,!1,q0),mn(t,i)}}function $_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function J_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pn(t,e))return;n.uniform2iv(this.addr,e),mn(t,e)}}function Q_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(pn(t,e))return;n.uniform3iv(this.addr,e),mn(t,e)}}function eb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pn(t,e))return;n.uniform4iv(this.addr,e),mn(t,e)}}function tb(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function nb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pn(t,e))return;n.uniform2uiv(this.addr,e),mn(t,e)}}function ib(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(pn(t,e))return;n.uniform3uiv(this.addr,e),mn(t,e)}}function rb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pn(t,e))return;n.uniform4uiv(this.addr,e),mn(t,e)}}function sb(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(pf.compareFunction=t.isReversedDepthBuffer()?Bu:Ou,s=pf):s=u1,t.setTexture2D(e||s,r)}function ob(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||d1,r)}function ab(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||f1,r)}function lb(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||h1,r)}function cb(n){switch(n){case 5126:return W_;case 35664:return X_;case 35665:return K_;case 35666:return q_;case 35674:return Y_;case 35675:return Z_;case 35676:return j_;case 5124:case 35670:return $_;case 35667:case 35671:return J_;case 35668:case 35672:return Q_;case 35669:case 35673:return eb;case 5125:return tb;case 36294:return nb;case 36295:return ib;case 36296:return rb;case 35678:case 36198:case 36298:case 36306:case 35682:return sb;case 35679:case 36299:case 36307:return ob;case 35680:case 36300:case 36308:case 36293:return ab;case 36289:case 36303:case 36311:case 36292:return lb}}function ub(n,e){n.uniform1fv(this.addr,e)}function hb(n,e){let t=Zo(e,this.size,2);n.uniform2fv(this.addr,t)}function db(n,e){let t=Zo(e,this.size,3);n.uniform3fv(this.addr,t)}function fb(n,e){let t=Zo(e,this.size,4);n.uniform4fv(this.addr,t)}function pb(n,e){let t=Zo(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function mb(n,e){let t=Zo(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function gb(n,e){let t=Zo(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function xb(n,e){n.uniform1iv(this.addr,e)}function yb(n,e){n.uniform2iv(this.addr,e)}function vb(n,e){n.uniform3iv(this.addr,e)}function _b(n,e){n.uniform4iv(this.addr,e)}function bb(n,e){n.uniform1uiv(this.addr,e)}function Mb(n,e){n.uniform2uiv(this.addr,e)}function Sb(n,e){n.uniform3uiv(this.addr,e)}function wb(n,e){n.uniform4uiv(this.addr,e)}function Tb(n,e,t){let i=this.cache,r=e.length,s=Ku(t,r);pn(i,s)||(n.uniform1iv(this.addr,s),mn(i,s));let o;this.type===n.SAMPLER_2D_SHADOW?o=pf:o=u1;for(let a=0;a!==r;++a)t.setTexture2D(e[a]||o,s[a])}function Ab(n,e,t){let i=this.cache,r=e.length,s=Ku(t,r);pn(i,s)||(n.uniform1iv(this.addr,s),mn(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||d1,s[o])}function Eb(n,e,t){let i=this.cache,r=e.length,s=Ku(t,r);pn(i,s)||(n.uniform1iv(this.addr,s),mn(i,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||f1,s[o])}function Cb(n,e,t){let i=this.cache,r=e.length,s=Ku(t,r);pn(i,s)||(n.uniform1iv(this.addr,s),mn(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||h1,s[o])}function Rb(n){switch(n){case 5126:return ub;case 35664:return hb;case 35665:return db;case 35666:return fb;case 35674:return pb;case 35675:return mb;case 35676:return gb;case 5124:case 35670:return xb;case 35667:case 35671:return yb;case 35668:case 35672:return vb;case 35669:case 35673:return _b;case 5125:return bb;case 36294:return Mb;case 36295:return Sb;case 36296:return wb;case 35678:case 36198:case 36298:case 36306:case 35682:return Tb;case 35679:case 36299:case 36307:return Ab;case 35680:case 36300:case 36308:case 36293:return Eb;case 36289:case 36303:case 36311:case 36292:return Cb}}var mf=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=cb(t.type)}},gf=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Rb(t.type)}},xf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],i)}}},df=/(\w+)(\])?(\[|\.)?/g;function j0(n,e){n.seq.push(e),n.map[e.id]=e}function Pb(n,e,t){let i=n.name,r=i.length;for(df.lastIndex=0;;){let s=df.exec(i),o=df.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){j0(t,c===void 0?new mf(a,n,e):new gf(a,n,e));break}else{let h=t.map[a];h===void 0&&(h=new xf(a),j0(t,h)),t=h}}}var Yo=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);Pb(a,l,this)}let r=[],s=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,i,r){let s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&i.push(o)}return i}};function $0(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var Ib=37297,Lb=0;function Db(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var J0=new ht;function Nb(n){xt._getMatrix(J0,xt.workingColorSpace,n);let e=`mat3( ${J0.elements.map(t=>t.toFixed(4))} )`;switch(xt.getTransfer(n)){case Ua:return[e,"LinearTransferOETF"];case Et:return[e,"sRGBTransferOETF"];default:return Je("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Q0(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+Db(n.getShaderSource(e),a)}else return s}function Fb(n,e){let t=Nb(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}var kb={[kd]:"Linear",[Ud]:"Reinhard",[Od]:"Cineon",[Bd]:"ACESFilmic",[Vd]:"AgX",[ol]:"Neutral",[zd]:"Custom"};function Ub(n,e){let t=kb[e];return t===void 0?(Je("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Vu=new z;function Ob(){xt.getLuminanceCoefficients(Vu);let n=Vu.x.toFixed(4),e=Vu.y.toFixed(4),t=Vu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Bb(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(yl).join(`
`)}function zb(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Vb(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(e,r),o=s.name,a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function yl(n){return n!==""}function e1(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function t1(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Gb=/^[ \t]*#include +<([\w\d./]+)>/gm;function yf(n){return n.replace(Gb,Wb)}var Hb=new Map;function Wb(n,e){let t=mt[e];if(t===void 0){let i=Hb.get(e);if(i!==void 0)t=mt[i],Je('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return yf(t)}var Xb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function n1(n){return n.replace(Xb,Kb)}function Kb(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function i1(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var qb={[ks]:"SHADOWMAP_TYPE_PCF",[Vo]:"SHADOWMAP_TYPE_VSM"};function Yb(n){return qb[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Zb={[ss]:"ENVMAP_TYPE_CUBE",[Us]:"ENVMAP_TYPE_CUBE",[al]:"ENVMAP_TYPE_CUBE_UV"};function jb(n){return n.envMap===!1?"ENVMAP_TYPE_CUBE":Zb[n.envMapMode]||"ENVMAP_TYPE_CUBE"}var $b={[Us]:"ENVMAP_MODE_REFRACTION"};function Jb(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":$b[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Qb={[Fd]:"ENVMAP_BLENDING_MULTIPLY",[y0]:"ENVMAP_BLENDING_MIX",[v0]:"ENVMAP_BLENDING_ADD"};function eM(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Qb[n.combine]||"ENVMAP_BLENDING_NONE"}function tM(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function nM(n,e,t,i){let r=n.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,l=Yb(t),c=jb(t),u=Jb(t),h=eM(t),d=tM(t),f=Bb(t),p=zb(s),x=r.createProgram(),m,g,w=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(yl).join(`
`),m.length>0&&(m+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(yl).join(`
`),g.length>0&&(g+=`
`)):(m=[i1(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(yl).join(`
`),g=[i1(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==zi?"#define TONE_MAPPING":"",t.toneMapping!==zi?mt.tonemapping_pars_fragment:"",t.toneMapping!==zi?Ub("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",mt.colorspace_pars_fragment,Fb("linearToOutputTexel",t.outputColorSpace),Ob(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(yl).join(`
`)),o=yf(o),o=e1(o,t),o=t1(o,t),a=yf(a),a=e1(a,t),a=t1(a,t),o=n1(o),a=n1(a),t.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,g=["#define varying in",t.glslVersion===jd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===jd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let b=w+m+o,v=w+g+a,T=$0(r,r.VERTEX_SHADER,b),M=$0(r,r.FRAGMENT_SHADER,v);r.attachShader(x,T),r.attachShader(x,M),t.index0AttributeName!==void 0?r.bindAttribLocation(x,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function S(A){if(n.debug.checkShaderErrors){let E=r.getProgramInfoLog(x)||"",P=r.getShaderInfoLog(T)||"",N=r.getShaderInfoLog(M)||"",I=E.trim(),k=P.trim(),U=N.trim(),V=!0,W=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(V=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,x,T,M);else{let G=Q0(r,T,"vertex"),O=Q0(r,M,"fragment");ot("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+I+`
`+G+`
`+O)}else I!==""?Je("WebGLProgram: Program Info Log:",I):(k===""||U==="")&&(W=!1);W&&(A.diagnostics={runnable:V,programLog:I,vertexShader:{log:k,prefix:m},fragmentShader:{log:U,prefix:g}})}r.deleteShader(T),r.deleteShader(M),y=new Yo(r,x),_=Vb(r,x)}let y;this.getUniforms=function(){return y===void 0&&S(this),y};let _;this.getAttributes=function(){return _===void 0&&S(this),_};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=r.getProgramParameter(x,Ib)),C},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Lb++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=T,this.fragmentShader=M,this}var iM=0,vf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new _f(e),t.set(e,i)),i}},_f=class{constructor(e){this.id=iM++,this.code=e,this.usedTimes=0}};function rM(n){return n===as||n===dl||n===fl}function sM(n,e,t,i,r,s){let o=new za,a=new vf,l=new Set,c=[],u=new Map,h=i.logarithmicDepthBuffer,d=i.precision,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(y){return l.add(y),y===0?"uv":`uv${y}`}function x(y,_,C,A,E,P){let N=A.fog,I=E.geometry,k=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?A.environment:null,U=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,V=e.get(y.envMap||k,U),W=V&&V.mapping===al?V.image.height:null,G=f[y.type];y.precision!==null&&(d=i.getMaxPrecision(y.precision),d!==y.precision&&Je("WebGLProgram.getParameters:",y.precision,"not supported, using",d,"instead."));let O=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,Z=O!==void 0?O.length:0,_e=0;I.morphAttributes.position!==void 0&&(_e=1),I.morphAttributes.normal!==void 0&&(_e=2),I.morphAttributes.color!==void 0&&(_e=3);let ye,fe,j,ne;if(G){let Ne=rr[G];ye=Ne.vertexShader,fe=Ne.fragmentShader}else{ye=y.vertexShader,fe=y.fragmentShader;let Ne=a.getVertexShaderStage(y),ut=a.getFragmentShaderStage(y);a.update(y,Ne,ut),j=Ne.id,ne=ut.id}let Q=n.getRenderTarget(),be=n.state.buffers.depth.getReversed(),he=E.isInstancedMesh===!0,ve=E.isBatchedMesh===!0,Ae=!!y.map,Se=!!y.matcap,Fe=!!V,Be=!!y.aoMap,Ke=!!y.lightMap,rt=!!y.bumpMap&&y.wireframe===!1,De=!!y.normalMap,Ie=!!y.displacementMap,We=!!y.emissiveMap,Ze=!!y.metalnessMap,nt=!!y.roughnessMap,X=y.anisotropy>0,st=y.clearcoat>0,Ye=y.dispersion>0,D=y.iridescence>0,R=y.sheen>0,q=y.transmission>0,ee=X&&!!y.anisotropyMap,B=st&&!!y.clearcoatMap,ie=st&&!!y.clearcoatNormalMap,re=st&&!!y.clearcoatRoughnessMap,K=D&&!!y.iridescenceMap,Y=D&&!!y.iridescenceThicknessMap,ue=R&&!!y.sheenColorMap,de=R&&!!y.sheenRoughnessMap,pe=!!y.specularMap,te=!!y.specularColorMap,me=!!y.specularIntensityMap,we=q&&!!y.transmissionMap,Le=q&&!!y.thicknessMap,H=!!y.gradientMap,xe=!!y.alphaMap,se=y.alphaTest>0,Te=!!y.alphaHash,Ee=!!y.extensions,le=zi;y.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(le=n.toneMapping);let Re={shaderID:G,shaderType:y.type,shaderName:y.name,vertexShader:ye,fragmentShader:fe,defines:y.defines,customVertexShaderID:j,customFragmentShaderID:ne,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:d,batching:ve,batchingColor:ve&&E._colorsTexture!==null,instancing:he,instancingColor:he&&E.instanceColor!==null,instancingMorph:he&&E.morphTexture!==null,outputColorSpace:Q===null?n.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:xt.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:Ae,matcap:Se,envMap:Fe,envMapMode:Fe&&V.mapping,envMapCubeUVHeight:W,aoMap:Be,lightMap:Ke,bumpMap:rt,normalMap:De,displacementMap:Ie,emissiveMap:We,normalMapObjectSpace:De&&y.normalMapType===A0,normalMapTangentSpace:De&&y.normalMapType===Uu,packedNormalMap:De&&y.normalMapType===Uu&&rM(y.normalMap.format),metalnessMap:Ze,roughnessMap:nt,anisotropy:X,anisotropyMap:ee,clearcoat:st,clearcoatMap:B,clearcoatNormalMap:ie,clearcoatRoughnessMap:re,dispersion:Ye,iridescence:D,iridescenceMap:K,iridescenceThicknessMap:Y,sheen:R,sheenColorMap:ue,sheenRoughnessMap:de,specularMap:pe,specularColorMap:te,specularIntensityMap:me,transmission:q,transmissionMap:we,thicknessMap:Le,gradientMap:H,opaque:y.transparent===!1&&y.blending===As&&y.alphaToCoverage===!1,alphaMap:xe,alphaTest:se,alphaHash:Te,combine:y.combine,mapUv:Ae&&p(y.map.channel),aoMapUv:Be&&p(y.aoMap.channel),lightMapUv:Ke&&p(y.lightMap.channel),bumpMapUv:rt&&p(y.bumpMap.channel),normalMapUv:De&&p(y.normalMap.channel),displacementMapUv:Ie&&p(y.displacementMap.channel),emissiveMapUv:We&&p(y.emissiveMap.channel),metalnessMapUv:Ze&&p(y.metalnessMap.channel),roughnessMapUv:nt&&p(y.roughnessMap.channel),anisotropyMapUv:ee&&p(y.anisotropyMap.channel),clearcoatMapUv:B&&p(y.clearcoatMap.channel),clearcoatNormalMapUv:ie&&p(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:re&&p(y.clearcoatRoughnessMap.channel),iridescenceMapUv:K&&p(y.iridescenceMap.channel),iridescenceThicknessMapUv:Y&&p(y.iridescenceThicknessMap.channel),sheenColorMapUv:ue&&p(y.sheenColorMap.channel),sheenRoughnessMapUv:de&&p(y.sheenRoughnessMap.channel),specularMapUv:pe&&p(y.specularMap.channel),specularColorMapUv:te&&p(y.specularColorMap.channel),specularIntensityMapUv:me&&p(y.specularIntensityMap.channel),transmissionMapUv:we&&p(y.transmissionMap.channel),thicknessMapUv:Le&&p(y.thicknessMap.channel),alphaMapUv:xe&&p(y.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(De||X),vertexNormals:!!I.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:E.isPoints===!0&&!!I.attributes.uv&&(Ae||xe),fog:!!N,useFog:y.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||I.attributes.normal===void 0&&De===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:be,skinning:E.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:Z,morphTextureStride:_e,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numLightProbeGrids:P.length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:le,decodeVideoTexture:Ae&&y.map.isVideoTexture===!0&&xt.getTransfer(y.map.colorSpace)===Et,decodeVideoTextureEmissive:We&&y.emissiveMap.isVideoTexture===!0&&xt.getTransfer(y.emissiveMap.colorSpace)===Et,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Mt,flipSided:y.side===zn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Ee&&y.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ee&&y.extensions.multiDraw===!0||ve)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Re.vertexUv1s=l.has(1),Re.vertexUv2s=l.has(2),Re.vertexUv3s=l.has(3),l.clear(),Re}function m(y){let _=[];if(y.shaderID?_.push(y.shaderID):(_.push(y.customVertexShaderID),_.push(y.customFragmentShaderID)),y.defines!==void 0)for(let C in y.defines)_.push(C),_.push(y.defines[C]);return y.isRawShaderMaterial===!1&&(g(_,y),w(_,y),_.push(n.outputColorSpace)),_.push(y.customProgramCacheKey),_.join()}function g(y,_){y.push(_.precision),y.push(_.outputColorSpace),y.push(_.envMapMode),y.push(_.envMapCubeUVHeight),y.push(_.mapUv),y.push(_.alphaMapUv),y.push(_.lightMapUv),y.push(_.aoMapUv),y.push(_.bumpMapUv),y.push(_.normalMapUv),y.push(_.displacementMapUv),y.push(_.emissiveMapUv),y.push(_.metalnessMapUv),y.push(_.roughnessMapUv),y.push(_.anisotropyMapUv),y.push(_.clearcoatMapUv),y.push(_.clearcoatNormalMapUv),y.push(_.clearcoatRoughnessMapUv),y.push(_.iridescenceMapUv),y.push(_.iridescenceThicknessMapUv),y.push(_.sheenColorMapUv),y.push(_.sheenRoughnessMapUv),y.push(_.specularMapUv),y.push(_.specularColorMapUv),y.push(_.specularIntensityMapUv),y.push(_.transmissionMapUv),y.push(_.thicknessMapUv),y.push(_.combine),y.push(_.fogExp2),y.push(_.sizeAttenuation),y.push(_.morphTargetsCount),y.push(_.morphAttributeCount),y.push(_.numDirLights),y.push(_.numPointLights),y.push(_.numSpotLights),y.push(_.numSpotLightMaps),y.push(_.numHemiLights),y.push(_.numRectAreaLights),y.push(_.numDirLightShadows),y.push(_.numPointLightShadows),y.push(_.numSpotLightShadows),y.push(_.numSpotLightShadowsWithMaps),y.push(_.numLightProbes),y.push(_.shadowMapType),y.push(_.toneMapping),y.push(_.numClippingPlanes),y.push(_.numClipIntersection),y.push(_.depthPacking)}function w(y,_){o.disableAll(),_.instancing&&o.enable(0),_.instancingColor&&o.enable(1),_.instancingMorph&&o.enable(2),_.matcap&&o.enable(3),_.envMap&&o.enable(4),_.normalMapObjectSpace&&o.enable(5),_.normalMapTangentSpace&&o.enable(6),_.clearcoat&&o.enable(7),_.iridescence&&o.enable(8),_.alphaTest&&o.enable(9),_.vertexColors&&o.enable(10),_.vertexAlphas&&o.enable(11),_.vertexUv1s&&o.enable(12),_.vertexUv2s&&o.enable(13),_.vertexUv3s&&o.enable(14),_.vertexTangents&&o.enable(15),_.anisotropy&&o.enable(16),_.alphaHash&&o.enable(17),_.batching&&o.enable(18),_.dispersion&&o.enable(19),_.batchingColor&&o.enable(20),_.gradientMap&&o.enable(21),_.packedNormalMap&&o.enable(22),_.vertexNormals&&o.enable(23),y.push(o.mask),o.disableAll(),_.fog&&o.enable(0),_.useFog&&o.enable(1),_.flatShading&&o.enable(2),_.logarithmicDepthBuffer&&o.enable(3),_.reversedDepthBuffer&&o.enable(4),_.skinning&&o.enable(5),_.morphTargets&&o.enable(6),_.morphNormals&&o.enable(7),_.morphColors&&o.enable(8),_.premultipliedAlpha&&o.enable(9),_.shadowMapEnabled&&o.enable(10),_.doubleSided&&o.enable(11),_.flipSided&&o.enable(12),_.useDepthPacking&&o.enable(13),_.dithering&&o.enable(14),_.transmission&&o.enable(15),_.sheen&&o.enable(16),_.opaque&&o.enable(17),_.pointsUvs&&o.enable(18),_.decodeVideoTexture&&o.enable(19),_.decodeVideoTextureEmissive&&o.enable(20),_.alphaToCoverage&&o.enable(21),_.numLightProbeGrids>0&&o.enable(22),_.hasPositionAttribute&&o.enable(23),y.push(o.mask)}function b(y){let _=f[y.type],C;if(_){let A=rr[_];C=O0.clone(A.uniforms)}else C=y.uniforms;return C}function v(y,_){let C=u.get(_);return C!==void 0?++C.usedTimes:(C=new nM(n,_,y,r),c.push(C),u.set(_,C)),C}function T(y){if(--y.usedTimes===0){let _=c.indexOf(y);c[_]=c[c.length-1],c.pop(),u.delete(y.cacheKey),y.destroy()}}function M(y){a.remove(y)}function S(){a.dispose()}return{getParameters:x,getProgramCacheKey:m,getUniforms:b,acquireProgram:v,releaseProgram:T,releaseShaderCache:M,programs:c,dispose:S}}function oM(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,l){n.get(o)[a]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function aM(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function r1(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function s1(){let n=[],e=0,t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function a(d,f,p,x,m,g){let w=n[e];return w===void 0?(w={id:d.id,object:d,geometry:f,material:p,materialVariant:o(d),groupOrder:x,renderOrder:d.renderOrder,z:m,group:g},n[e]=w):(w.id=d.id,w.object=d,w.geometry=f,w.material=p,w.materialVariant=o(d),w.groupOrder=x,w.renderOrder=d.renderOrder,w.z=m,w.group=g),e++,w}function l(d,f,p,x,m,g){let w=a(d,f,p,x,m,g);p.transmission>0?i.push(w):p.transparent===!0?r.push(w):t.push(w)}function c(d,f,p,x,m,g){let w=a(d,f,p,x,m,g);p.transmission>0?i.unshift(w):p.transparent===!0?r.unshift(w):t.unshift(w)}function u(d,f,p){t.length>1&&t.sort(d||aM),i.length>1&&i.sort(f||r1),r.length>1&&r.sort(f||r1),p&&(t.reverse(),i.reverse(),r.reverse())}function h(){for(let d=e,f=n.length;d<f;d++){let p=n[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:l,unshift:c,finish:h,sort:u}}function lM(){let n=new WeakMap;function e(i,r){let s=n.get(i),o;return s===void 0?(o=new s1,n.set(i,[o])):r>=s.length?(o=new s1,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function cM(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new z,color:new He};break;case"SpotLight":t={position:new z,direction:new z,color:new He,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new z,color:new He,distance:0,decay:0};break;case"HemisphereLight":t={direction:new z,skyColor:new He,groundColor:new He};break;case"RectAreaLight":t={color:new He,position:new z,halfWidth:new z,halfHeight:new z};break}return n[e.id]=t,t}}}function uM(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var hM=0;function dM(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function fM(n){let e=new cM,t=uM(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new z);let r=new z,s=new tt,o=new tt;function a(c){let u=0,h=0,d=0;for(let _=0;_<9;_++)i.probe[_].set(0,0,0);let f=0,p=0,x=0,m=0,g=0,w=0,b=0,v=0,T=0,M=0,S=0;c.sort(dM);for(let _=0,C=c.length;_<C;_++){let A=c[_],E=A.color,P=A.intensity,N=A.distance,I=null;if(A.shadow&&A.shadow.map&&(A.shadow.map.texture.format===as?I=A.shadow.map.texture:I=A.shadow.map.depthTexture||A.shadow.map.texture),A.isAmbientLight)u+=E.r*P,h+=E.g*P,d+=E.b*P;else if(A.isLightProbe){for(let k=0;k<9;k++)i.probe[k].addScaledVector(A.sh.coefficients[k],P);S++}else if(A.isDirectionalLight){let k=e.get(A);if(k.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let U=A.shadow,V=t.get(A);V.shadowIntensity=U.intensity,V.shadowBias=U.bias,V.shadowNormalBias=U.normalBias,V.shadowRadius=U.radius,V.shadowMapSize=U.mapSize,i.directionalShadow[f]=V,i.directionalShadowMap[f]=I,i.directionalShadowMatrix[f]=A.shadow.matrix,w++}i.directional[f]=k,f++}else if(A.isSpotLight){let k=e.get(A);k.position.setFromMatrixPosition(A.matrixWorld),k.color.copy(E).multiplyScalar(P),k.distance=N,k.coneCos=Math.cos(A.angle),k.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),k.decay=A.decay,i.spot[x]=k;let U=A.shadow;if(A.map&&(i.spotLightMap[T]=A.map,T++,U.updateMatrices(A),A.castShadow&&M++),i.spotLightMatrix[x]=U.matrix,A.castShadow){let V=t.get(A);V.shadowIntensity=U.intensity,V.shadowBias=U.bias,V.shadowNormalBias=U.normalBias,V.shadowRadius=U.radius,V.shadowMapSize=U.mapSize,i.spotShadow[x]=V,i.spotShadowMap[x]=I,v++}x++}else if(A.isRectAreaLight){let k=e.get(A);k.color.copy(E).multiplyScalar(P),k.halfWidth.set(A.width*.5,0,0),k.halfHeight.set(0,A.height*.5,0),i.rectArea[m]=k,m++}else if(A.isPointLight){let k=e.get(A);if(k.color.copy(A.color).multiplyScalar(A.intensity),k.distance=A.distance,k.decay=A.decay,A.castShadow){let U=A.shadow,V=t.get(A);V.shadowIntensity=U.intensity,V.shadowBias=U.bias,V.shadowNormalBias=U.normalBias,V.shadowRadius=U.radius,V.shadowMapSize=U.mapSize,V.shadowCameraNear=U.camera.near,V.shadowCameraFar=U.camera.far,i.pointShadow[p]=V,i.pointShadowMap[p]=I,i.pointShadowMatrix[p]=A.shadow.matrix,b++}i.point[p]=k,p++}else if(A.isHemisphereLight){let k=e.get(A);k.skyColor.copy(A.color).multiplyScalar(P),k.groundColor.copy(A.groundColor).multiplyScalar(P),i.hemi[g]=k,g++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ke.LTC_FLOAT_1,i.rectAreaLTC2=ke.LTC_FLOAT_2):(i.rectAreaLTC1=ke.LTC_HALF_1,i.rectAreaLTC2=ke.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=d;let y=i.hash;(y.directionalLength!==f||y.pointLength!==p||y.spotLength!==x||y.rectAreaLength!==m||y.hemiLength!==g||y.numDirectionalShadows!==w||y.numPointShadows!==b||y.numSpotShadows!==v||y.numSpotMaps!==T||y.numLightProbes!==S)&&(i.directional.length=f,i.spot.length=x,i.rectArea.length=m,i.point.length=p,i.hemi.length=g,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.pointShadow.length=b,i.pointShadowMap.length=b,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=w,i.pointShadowMatrix.length=b,i.spotLightMatrix.length=v+T-M,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=M,i.numLightProbes=S,y.directionalLength=f,y.pointLength=p,y.spotLength=x,y.rectAreaLength=m,y.hemiLength=g,y.numDirectionalShadows=w,y.numPointShadows=b,y.numSpotShadows=v,y.numSpotMaps=T,y.numLightProbes=S,i.version=hM++)}function l(c,u){let h=0,d=0,f=0,p=0,x=0,m=u.matrixWorldInverse;for(let g=0,w=c.length;g<w;g++){let b=c[g];if(b.isDirectionalLight){let v=i.directional[h];v.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(m),h++}else if(b.isSpotLight){let v=i.spot[f];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(m),f++}else if(b.isRectAreaLight){let v=i.rectArea[p];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(m),o.identity(),s.copy(b.matrixWorld),s.premultiply(m),o.extractRotation(s),v.halfWidth.set(b.width*.5,0,0),v.halfHeight.set(0,b.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),p++}else if(b.isPointLight){let v=i.point[d];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(m),d++}else if(b.isHemisphereLight){let v=i.hemi[x];v.direction.setFromMatrixPosition(b.matrixWorld),v.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:i}}function o1(n){let e=new fM(n),t=[],i=[],r=[];function s(d){h.camera=d,t.length=0,i.length=0,r.length=0}function o(d){t.push(d)}function a(d){i.push(d)}function l(d){r.push(d)}function c(){e.setup(t)}function u(d){e.setupView(t,d)}let h={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:h,setupLights:c,setupLightsView:u,pushLight:o,pushShadow:a,pushLightProbeGrid:l}}function pM(n){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new o1(n),e.set(r,[a])):s>=o.length?(a=new o1(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var mM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,gM=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,xM=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],yM=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],a1=new tt,xl=new z,ff=new z;function vM(n,e,t){let i=new ko,r=new lt,s=new lt,o=new bt,a=new ns,l=new Bc,c={},u=t.maxTextureSize,h={[Fi]:zn,[zn]:Fi,[Mt]:Mt},d=new Kt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new lt},radius:{value:4}},vertexShader:mM,fragmentShader:gM}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new St;p.setAttribute("position",new at(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ct(p,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ks;let g=this.type;this.render=function(M,S,y){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;this.type===Qm&&(Je("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=ks);let _=n.getRenderTarget(),C=n.getActiveCubeFace(),A=n.getActiveMipmapLevel(),E=n.state;E.setBlending(nr),E.buffers.depth.getReversed()===!0?E.buffers.color.setClear(0,0,0,0):E.buffers.color.setClear(1,1,1,1),E.buffers.depth.setTest(!0),E.setScissorTest(!1);let P=g!==this.type;P&&S.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(I=>I.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,I=M.length;N<I;N++){let k=M[N],U=k.shadow;if(U===void 0){Je("WebGLShadowMap:",k,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;r.copy(U.mapSize);let V=U.getFrameExtents();r.multiply(V),s.copy(U.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/V.x),r.x=s.x*V.x,U.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/V.y),r.y=s.y*V.y,U.mapSize.y=s.y));let W=n.state.buffers.depth.getReversed();if(U.camera._reversedDepth=W,U.map===null||P===!0){if(U.map!==null&&(U.map.depthTexture!==null&&(U.map.depthTexture.dispose(),U.map.depthTexture=null),U.map.dispose()),this.type===Vo){if(k.isPointLight){Je("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}U.map=new Pn(r.x,r.y,{format:as,type:Mi,minFilter:$t,magFilter:$t,generateMipmaps:!1}),U.map.texture.name=k.name+".shadowMap",U.map.depthTexture=new Bi(r.x,r.y,fi),U.map.depthTexture.name=k.name+".shadowMapDepth",U.map.depthTexture.format=$i,U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=an,U.map.depthTexture.magFilter=an}else k.isPointLight?(U.map=new Hu(r.x),U.map.depthTexture=new Uc(r.x,di)):(U.map=new Pn(r.x,r.y),U.map.depthTexture=new Bi(r.x,r.y,di)),U.map.depthTexture.name=k.name+".shadowMap",U.map.depthTexture.format=$i,this.type===ks?(U.map.depthTexture.compareFunction=W?Bu:Ou,U.map.depthTexture.minFilter=$t,U.map.depthTexture.magFilter=$t):(U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=an,U.map.depthTexture.magFilter=an);U.camera.updateProjectionMatrix()}let G=U.map.isWebGLCubeRenderTarget?6:1;for(let O=0;O<G;O++){if(U.map.isWebGLCubeRenderTarget)n.setRenderTarget(U.map,O),n.clear();else{O===0&&(n.setRenderTarget(U.map),n.clear());let Z=U.getViewport(O);o.set(s.x*Z.x,s.y*Z.y,s.x*Z.z,s.y*Z.w),E.viewport(o)}if(k.isPointLight){let Z=U.camera,_e=U.matrix,ye=k.distance||Z.far;ye!==Z.far&&(Z.far=ye,Z.updateProjectionMatrix()),xl.setFromMatrixPosition(k.matrixWorld),Z.position.copy(xl),ff.copy(Z.position),ff.add(xM[O]),Z.up.copy(yM[O]),Z.lookAt(ff),Z.updateMatrixWorld(),_e.makeTranslation(-xl.x,-xl.y,-xl.z),a1.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),U._frustum.setFromProjectionMatrix(a1,Z.coordinateSystem,Z.reversedDepth)}else U.updateMatrices(k);i=U.getFrustum(),v(S,y,U.camera,k,this.type)}U.isPointLightShadow!==!0&&this.type===Vo&&w(U,y),U.needsUpdate=!1}g=this.type,m.needsUpdate=!1,n.setRenderTarget(_,C,A)};function w(M,S){let y=e.update(x);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,f.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new Pn(r.x,r.y,{format:as,type:Mi})),d.uniforms.shadow_pass.value=M.map.depthTexture,d.uniforms.resolution.value=M.mapSize,d.uniforms.radius.value=M.radius,n.setRenderTarget(M.mapPass),n.clear(),n.renderBufferDirect(S,null,y,d,x,null),f.uniforms.shadow_pass.value=M.mapPass.texture,f.uniforms.resolution.value=M.mapSize,f.uniforms.radius.value=M.radius,n.setRenderTarget(M.map),n.clear(),n.renderBufferDirect(S,null,y,f,x,null)}function b(M,S,y,_){let C=null,A=y.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(A!==void 0)C=A;else if(C=y.isPointLight===!0?l:a,n.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0||S.alphaToCoverage===!0){let E=C.uuid,P=S.uuid,N=c[E];N===void 0&&(N={},c[E]=N);let I=N[P];I===void 0&&(I=C.clone(),N[P]=I,S.addEventListener("dispose",T)),C=I}if(C.visible=S.visible,C.wireframe=S.wireframe,_===Vo?C.side=S.shadowSide!==null?S.shadowSide:S.side:C.side=S.shadowSide!==null?S.shadowSide:h[S.side],C.alphaMap=S.alphaMap,C.alphaTest=S.alphaToCoverage===!0?.5:S.alphaTest,C.map=S.map,C.clipShadows=S.clipShadows,C.clippingPlanes=S.clippingPlanes,C.clipIntersection=S.clipIntersection,C.displacementMap=S.displacementMap,C.displacementScale=S.displacementScale,C.displacementBias=S.displacementBias,C.wireframeLinewidth=S.wireframeLinewidth,C.linewidth=S.linewidth,y.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let E=n.properties.get(C);E.light=y}return C}function v(M,S,y,_,C){if(M.visible===!1)return;if(M.layers.test(S.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&C===Vo)&&(!M.frustumCulled||i.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,M.matrixWorld);let P=e.update(M),N=M.material;if(Array.isArray(N)){let I=P.groups;for(let k=0,U=I.length;k<U;k++){let V=I[k],W=N[V.materialIndex];if(W&&W.visible){let G=b(M,W,_,C);M.onBeforeShadow(n,M,S,y,P,G,V),n.renderBufferDirect(y,null,P,G,M,V),M.onAfterShadow(n,M,S,y,P,G,V)}}}else if(N.visible){let I=b(M,N,_,C);M.onBeforeShadow(n,M,S,y,P,I,null),n.renderBufferDirect(y,null,P,I,M,null),M.onAfterShadow(n,M,S,y,P,I,null)}}let E=M.children;for(let P=0,N=E.length;P<N;P++)v(E[P],S,y,_,C)}function T(M){M.target.removeEventListener("dispose",T);for(let y in c){let _=c[y],C=M.target.uuid;C in _&&(_[C].dispose(),delete _[C])}}}function _M(n,e){function t(){let H=!1,xe=new bt,se=null,Te=new bt(0,0,0,0);return{setMask:function(Ee){se!==Ee&&!H&&(n.colorMask(Ee,Ee,Ee,Ee),se=Ee)},setLocked:function(Ee){H=Ee},setClear:function(Ee,le,Re,Ne,ut){ut===!0&&(Ee*=Ne,le*=Ne,Re*=Ne),xe.set(Ee,le,Re,Ne),Te.equals(xe)===!1&&(n.clearColor(Ee,le,Re,Ne),Te.copy(xe))},reset:function(){H=!1,se=null,Te.set(-1,0,0,0)}}}function i(){let H=!1,xe=!1,se=null,Te=null,Ee=null;return{setReversed:function(le){if(xe!==le){let Re=e.get("EXT_clip_control");le?Re.clipControlEXT(Re.LOWER_LEFT_EXT,Re.ZERO_TO_ONE_EXT):Re.clipControlEXT(Re.LOWER_LEFT_EXT,Re.NEGATIVE_ONE_TO_ONE_EXT),xe=le;let Ne=Ee;Ee=null,this.setClear(Ne)}},getReversed:function(){return xe},setTest:function(le){le?Q(n.DEPTH_TEST):be(n.DEPTH_TEST)},setMask:function(le){se!==le&&!H&&(n.depthMask(le),se=le)},setFunc:function(le){if(xe&&(le=k0[le]),Te!==le){switch(le){case wc:n.depthFunc(n.NEVER);break;case Tc:n.depthFunc(n.ALWAYS);break;case Ac:n.depthFunc(n.LESS);break;case Es:n.depthFunc(n.LEQUAL);break;case Ec:n.depthFunc(n.EQUAL);break;case Cc:n.depthFunc(n.GEQUAL);break;case Rc:n.depthFunc(n.GREATER);break;case Pc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Te=le}},setLocked:function(le){H=le},setClear:function(le){Ee!==le&&(Ee=le,xe&&(le=1-le),n.clearDepth(le))},reset:function(){H=!1,se=null,Te=null,Ee=null,xe=!1}}}function r(){let H=!1,xe=null,se=null,Te=null,Ee=null,le=null,Re=null,Ne=null,ut=null;return{setTest:function(it){H||(it?Q(n.STENCIL_TEST):be(n.STENCIL_TEST))},setMask:function(it){xe!==it&&!H&&(n.stencilMask(it),xe=it)},setFunc:function(it,Vt,Zt){(se!==it||Te!==Vt||Ee!==Zt)&&(n.stencilFunc(it,Vt,Zt),se=it,Te=Vt,Ee=Zt)},setOp:function(it,Vt,Zt){(le!==it||Re!==Vt||Ne!==Zt)&&(n.stencilOp(it,Vt,Zt),le=it,Re=Vt,Ne=Zt)},setLocked:function(it){H=it},setClear:function(it){ut!==it&&(n.clearStencil(it),ut=it)},reset:function(){H=!1,xe=null,se=null,Te=null,Ee=null,le=null,Re=null,Ne=null,ut=null}}}let s=new t,o=new i,a=new r,l=new WeakMap,c=new WeakMap,u={},h={},d={},f=new WeakMap,p=[],x=null,m=!1,g=null,w=null,b=null,v=null,T=null,M=null,S=null,y=new He(0,0,0),_=0,C=!1,A=null,E=null,P=null,N=null,I=null,k=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,V=0,W=n.getParameter(n.VERSION);W.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(W)[1]),U=V>=1):W.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),U=V>=2);let G=null,O={},Z=n.getParameter(n.SCISSOR_BOX),_e=n.getParameter(n.VIEWPORT),ye=new bt().fromArray(Z),fe=new bt().fromArray(_e);function j(H,xe,se,Te){let Ee=new Uint8Array(4),le=n.createTexture();n.bindTexture(H,le),n.texParameteri(H,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(H,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Re=0;Re<se;Re++)H===n.TEXTURE_3D||H===n.TEXTURE_2D_ARRAY?n.texImage3D(xe,0,n.RGBA,1,1,Te,0,n.RGBA,n.UNSIGNED_BYTE,Ee):n.texImage2D(xe+Re,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ee);return le}let ne={};ne[n.TEXTURE_2D]=j(n.TEXTURE_2D,n.TEXTURE_2D,1),ne[n.TEXTURE_CUBE_MAP]=j(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ne[n.TEXTURE_2D_ARRAY]=j(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ne[n.TEXTURE_3D]=j(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Q(n.DEPTH_TEST),o.setFunc(Es),rt(!1),De(Id),Q(n.CULL_FACE),Be(nr);function Q(H){u[H]!==!0&&(n.enable(H),u[H]=!0)}function be(H){u[H]!==!1&&(n.disable(H),u[H]=!1)}function he(H,xe){return d[H]!==xe?(n.bindFramebuffer(H,xe),d[H]=xe,H===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=xe),H===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=xe),!0):!1}function ve(H,xe){let se=p,Te=!1;if(H){se=f.get(xe),se===void 0&&(se=[],f.set(xe,se));let Ee=H.textures;if(se.length!==Ee.length||se[0]!==n.COLOR_ATTACHMENT0){for(let le=0,Re=Ee.length;le<Re;le++)se[le]=n.COLOR_ATTACHMENT0+le;se.length=Ee.length,Te=!0}}else se[0]!==n.BACK&&(se[0]=n.BACK,Te=!0);Te&&n.drawBuffers(se)}function Ae(H){return x!==H?(n.useProgram(H),x=H,!0):!1}let Se={[es]:n.FUNC_ADD,[t0]:n.FUNC_SUBTRACT,[n0]:n.FUNC_REVERSE_SUBTRACT};Se[i0]=n.MIN,Se[r0]=n.MAX;let Fe={[s0]:n.ZERO,[o0]:n.ONE,[a0]:n.SRC_COLOR,[Mc]:n.SRC_ALPHA,[f0]:n.SRC_ALPHA_SATURATE,[h0]:n.DST_COLOR,[c0]:n.DST_ALPHA,[l0]:n.ONE_MINUS_SRC_COLOR,[Sc]:n.ONE_MINUS_SRC_ALPHA,[d0]:n.ONE_MINUS_DST_COLOR,[u0]:n.ONE_MINUS_DST_ALPHA,[p0]:n.CONSTANT_COLOR,[m0]:n.ONE_MINUS_CONSTANT_COLOR,[g0]:n.CONSTANT_ALPHA,[x0]:n.ONE_MINUS_CONSTANT_ALPHA};function Be(H,xe,se,Te,Ee,le,Re,Ne,ut,it){if(H===nr){m===!0&&(be(n.BLEND),m=!1);return}if(m===!1&&(Q(n.BLEND),m=!0),H!==e0){if(H!==g||it!==C){if((w!==es||T!==es)&&(n.blendEquation(n.FUNC_ADD),w=es,T=es),it)switch(H){case As:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ld:n.blendFunc(n.ONE,n.ONE);break;case Dd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Nd:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:ot("WebGLState: Invalid blending: ",H);break}else switch(H){case As:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ld:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Dd:ot("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Nd:ot("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ot("WebGLState: Invalid blending: ",H);break}b=null,v=null,M=null,S=null,y.set(0,0,0),_=0,g=H,C=it}return}Ee=Ee||xe,le=le||se,Re=Re||Te,(xe!==w||Ee!==T)&&(n.blendEquationSeparate(Se[xe],Se[Ee]),w=xe,T=Ee),(se!==b||Te!==v||le!==M||Re!==S)&&(n.blendFuncSeparate(Fe[se],Fe[Te],Fe[le],Fe[Re]),b=se,v=Te,M=le,S=Re),(Ne.equals(y)===!1||ut!==_)&&(n.blendColor(Ne.r,Ne.g,Ne.b,ut),y.copy(Ne),_=ut),g=H,C=!1}function Ke(H,xe){H.side===Mt?be(n.CULL_FACE):Q(n.CULL_FACE);let se=H.side===zn;xe&&(se=!se),rt(se),H.blending===As&&H.transparent===!1?Be(nr):Be(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),o.setFunc(H.depthFunc),o.setTest(H.depthTest),o.setMask(H.depthWrite),s.setMask(H.colorWrite);let Te=H.stencilWrite;a.setTest(Te),Te&&(a.setMask(H.stencilWriteMask),a.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),a.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),We(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?Q(n.SAMPLE_ALPHA_TO_COVERAGE):be(n.SAMPLE_ALPHA_TO_COVERAGE)}function rt(H){A!==H&&(H?n.frontFace(n.CW):n.frontFace(n.CCW),A=H)}function De(H){H!==$m?(Q(n.CULL_FACE),H!==E&&(H===Id?n.cullFace(n.BACK):H===Jm?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):be(n.CULL_FACE),E=H}function Ie(H){H!==P&&(U&&n.lineWidth(H),P=H)}function We(H,xe,se){H?(Q(n.POLYGON_OFFSET_FILL),(N!==xe||I!==se)&&(N=xe,I=se,o.getReversed()&&(xe=-xe),n.polygonOffset(xe,se))):be(n.POLYGON_OFFSET_FILL)}function Ze(H){H?Q(n.SCISSOR_TEST):be(n.SCISSOR_TEST)}function nt(H){H===void 0&&(H=n.TEXTURE0+k-1),G!==H&&(n.activeTexture(H),G=H)}function X(H,xe,se){se===void 0&&(G===null?se=n.TEXTURE0+k-1:se=G);let Te=O[se];Te===void 0&&(Te={type:void 0,texture:void 0},O[se]=Te),(Te.type!==H||Te.texture!==xe)&&(G!==se&&(n.activeTexture(se),G=se),n.bindTexture(H,xe||ne[H]),Te.type=H,Te.texture=xe)}function st(){let H=O[G];H!==void 0&&H.type!==void 0&&(n.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function Ye(){try{n.compressedTexImage2D(...arguments)}catch(H){ot("WebGLState:",H)}}function D(){try{n.compressedTexImage3D(...arguments)}catch(H){ot("WebGLState:",H)}}function R(){try{n.texSubImage2D(...arguments)}catch(H){ot("WebGLState:",H)}}function q(){try{n.texSubImage3D(...arguments)}catch(H){ot("WebGLState:",H)}}function ee(){try{n.compressedTexSubImage2D(...arguments)}catch(H){ot("WebGLState:",H)}}function B(){try{n.compressedTexSubImage3D(...arguments)}catch(H){ot("WebGLState:",H)}}function ie(){try{n.texStorage2D(...arguments)}catch(H){ot("WebGLState:",H)}}function re(){try{n.texStorage3D(...arguments)}catch(H){ot("WebGLState:",H)}}function K(){try{n.texImage2D(...arguments)}catch(H){ot("WebGLState:",H)}}function Y(){try{n.texImage3D(...arguments)}catch(H){ot("WebGLState:",H)}}function ue(H){return h[H]!==void 0?h[H]:n.getParameter(H)}function de(H,xe){h[H]!==xe&&(n.pixelStorei(H,xe),h[H]=xe)}function pe(H){ye.equals(H)===!1&&(n.scissor(H.x,H.y,H.z,H.w),ye.copy(H))}function te(H){fe.equals(H)===!1&&(n.viewport(H.x,H.y,H.z,H.w),fe.copy(H))}function me(H,xe){let se=c.get(xe);se===void 0&&(se=new WeakMap,c.set(xe,se));let Te=se.get(H);Te===void 0&&(Te=n.getUniformBlockIndex(xe,H.name),se.set(H,Te))}function we(H,xe){let Te=c.get(xe).get(H);l.get(xe)!==Te&&(n.uniformBlockBinding(xe,Te,H.__bindingPointIndex),l.set(xe,Te))}function Le(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},h={},G=null,O={},d={},f=new WeakMap,p=[],x=null,m=!1,g=null,w=null,b=null,v=null,T=null,M=null,S=null,y=new He(0,0,0),_=0,C=!1,A=null,E=null,P=null,N=null,I=null,ye.set(0,0,n.canvas.width,n.canvas.height),fe.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:Q,disable:be,bindFramebuffer:he,drawBuffers:ve,useProgram:Ae,setBlending:Be,setMaterial:Ke,setFlipSided:rt,setCullFace:De,setLineWidth:Ie,setPolygonOffset:We,setScissorTest:Ze,activeTexture:nt,bindTexture:X,unbindTexture:st,compressedTexImage2D:Ye,compressedTexImage3D:D,texImage2D:K,texImage3D:Y,pixelStorei:de,getParameter:ue,updateUBOMapping:me,uniformBlockBinding:we,texStorage2D:ie,texStorage3D:re,texSubImage2D:R,texSubImage3D:q,compressedTexSubImage2D:ee,compressedTexSubImage3D:B,scissor:pe,viewport:te,reset:Le}}function bM(n,e,t,i,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new lt,u=new WeakMap,h=new Set,d,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(D,R){return p?new OffscreenCanvas(D,R):Co("canvas")}function m(D,R,q){let ee=1,B=Ye(D);if((B.width>q||B.height>q)&&(ee=q/Math.max(B.width,B.height)),ee<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let ie=Math.floor(ee*B.width),re=Math.floor(ee*B.height);d===void 0&&(d=x(ie,re));let K=R?x(ie,re):d;return K.width=ie,K.height=re,K.getContext("2d").drawImage(D,0,0,ie,re),Je("WebGLRenderer: Texture has been resized from ("+B.width+"x"+B.height+") to ("+ie+"x"+re+")."),K}else return"data"in D&&Je("WebGLRenderer: Image in DataTexture is too big ("+B.width+"x"+B.height+")."),D;return D}function g(D){return D.generateMipmaps}function w(D){n.generateMipmap(D)}function b(D){return D.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?n.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function v(D,R,q,ee,B,ie=!1){if(D!==null){if(n[D]!==void 0)return n[D];Je("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let re;ee&&(re=e.get("EXT_texture_norm16"),re||Je("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=R;if(R===n.RED&&(q===n.FLOAT&&(K=n.R32F),q===n.HALF_FLOAT&&(K=n.R16F),q===n.UNSIGNED_BYTE&&(K=n.R8),q===n.UNSIGNED_SHORT&&re&&(K=re.R16_EXT),q===n.SHORT&&re&&(K=re.R16_SNORM_EXT)),R===n.RED_INTEGER&&(q===n.UNSIGNED_BYTE&&(K=n.R8UI),q===n.UNSIGNED_SHORT&&(K=n.R16UI),q===n.UNSIGNED_INT&&(K=n.R32UI),q===n.BYTE&&(K=n.R8I),q===n.SHORT&&(K=n.R16I),q===n.INT&&(K=n.R32I)),R===n.RG&&(q===n.FLOAT&&(K=n.RG32F),q===n.HALF_FLOAT&&(K=n.RG16F),q===n.UNSIGNED_BYTE&&(K=n.RG8),q===n.UNSIGNED_SHORT&&re&&(K=re.RG16_EXT),q===n.SHORT&&re&&(K=re.RG16_SNORM_EXT)),R===n.RG_INTEGER&&(q===n.UNSIGNED_BYTE&&(K=n.RG8UI),q===n.UNSIGNED_SHORT&&(K=n.RG16UI),q===n.UNSIGNED_INT&&(K=n.RG32UI),q===n.BYTE&&(K=n.RG8I),q===n.SHORT&&(K=n.RG16I),q===n.INT&&(K=n.RG32I)),R===n.RGB_INTEGER&&(q===n.UNSIGNED_BYTE&&(K=n.RGB8UI),q===n.UNSIGNED_SHORT&&(K=n.RGB16UI),q===n.UNSIGNED_INT&&(K=n.RGB32UI),q===n.BYTE&&(K=n.RGB8I),q===n.SHORT&&(K=n.RGB16I),q===n.INT&&(K=n.RGB32I)),R===n.RGBA_INTEGER&&(q===n.UNSIGNED_BYTE&&(K=n.RGBA8UI),q===n.UNSIGNED_SHORT&&(K=n.RGBA16UI),q===n.UNSIGNED_INT&&(K=n.RGBA32UI),q===n.BYTE&&(K=n.RGBA8I),q===n.SHORT&&(K=n.RGBA16I),q===n.INT&&(K=n.RGBA32I)),R===n.RGB&&(q===n.UNSIGNED_SHORT&&re&&(K=re.RGB16_EXT),q===n.SHORT&&re&&(K=re.RGB16_SNORM_EXT),q===n.UNSIGNED_INT_5_9_9_9_REV&&(K=n.RGB9_E5),q===n.UNSIGNED_INT_10F_11F_11F_REV&&(K=n.R11F_G11F_B10F)),R===n.RGBA){let Y=ie?Ua:xt.getTransfer(B);q===n.FLOAT&&(K=n.RGBA32F),q===n.HALF_FLOAT&&(K=n.RGBA16F),q===n.UNSIGNED_BYTE&&(K=Y===Et?n.SRGB8_ALPHA8:n.RGBA8),q===n.UNSIGNED_SHORT&&re&&(K=re.RGBA16_EXT),q===n.SHORT&&re&&(K=re.RGBA16_SNORM_EXT),q===n.UNSIGNED_SHORT_4_4_4_4&&(K=n.RGBA4),q===n.UNSIGNED_SHORT_5_5_5_1&&(K=n.RGB5_A1)}return(K===n.R16F||K===n.R32F||K===n.RG16F||K===n.RG32F||K===n.RGBA16F||K===n.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function T(D,R){let q;return D?R===null||R===di||R===Wo?q=n.DEPTH24_STENCIL8:R===fi?q=n.DEPTH32F_STENCIL8:R===Ho&&(q=n.DEPTH24_STENCIL8,Je("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===di||R===Wo?q=n.DEPTH_COMPONENT24:R===fi?q=n.DEPTH_COMPONENT32F:R===Ho&&(q=n.DEPTH_COMPONENT16),q}function M(D,R){return g(D)===!0||D.isFramebufferTexture&&D.minFilter!==an&&D.minFilter!==$t?Math.log2(Math.max(R.width,R.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?R.mipmaps.length:1}function S(D){let R=D.target;R.removeEventListener("dispose",S),_(R),R.isVideoTexture&&u.delete(R),R.isHTMLTexture&&h.delete(R)}function y(D){let R=D.target;R.removeEventListener("dispose",y),A(R)}function _(D){let R=i.get(D);if(R.__webglInit===void 0)return;let q=D.source,ee=f.get(q);if(ee){let B=ee[R.__cacheKey];B.usedTimes--,B.usedTimes===0&&C(D),Object.keys(ee).length===0&&f.delete(q)}i.remove(D)}function C(D){let R=i.get(D);n.deleteTexture(R.__webglTexture);let q=D.source,ee=f.get(q);delete ee[R.__cacheKey],o.memory.textures--}function A(D){let R=i.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),i.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(R.__webglFramebuffer[ee]))for(let B=0;B<R.__webglFramebuffer[ee].length;B++)n.deleteFramebuffer(R.__webglFramebuffer[ee][B]);else n.deleteFramebuffer(R.__webglFramebuffer[ee]);R.__webglDepthbuffer&&n.deleteRenderbuffer(R.__webglDepthbuffer[ee])}else{if(Array.isArray(R.__webglFramebuffer))for(let ee=0;ee<R.__webglFramebuffer.length;ee++)n.deleteFramebuffer(R.__webglFramebuffer[ee]);else n.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&n.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&n.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let ee=0;ee<R.__webglColorRenderbuffer.length;ee++)R.__webglColorRenderbuffer[ee]&&n.deleteRenderbuffer(R.__webglColorRenderbuffer[ee]);R.__webglDepthRenderbuffer&&n.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let q=D.textures;for(let ee=0,B=q.length;ee<B;ee++){let ie=i.get(q[ee]);ie.__webglTexture&&(n.deleteTexture(ie.__webglTexture),o.memory.textures--),i.remove(q[ee])}i.remove(D)}let E=0;function P(){E=0}function N(){return E}function I(D){E=D}function k(){let D=E;return D>=r.maxTextures&&Je("WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+r.maxTextures),E+=1,D}function U(D){let R=[];return R.push(D.wrapS),R.push(D.wrapT),R.push(D.wrapR||0),R.push(D.magFilter),R.push(D.minFilter),R.push(D.anisotropy),R.push(D.internalFormat),R.push(D.format),R.push(D.type),R.push(D.generateMipmaps),R.push(D.premultiplyAlpha),R.push(D.flipY),R.push(D.unpackAlignment),R.push(D.colorSpace),R.join()}function V(D,R){let q=i.get(D);if(D.isVideoTexture&&X(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&q.__version!==D.version){let ee=D.image;if(ee===null)Je("WebGLRenderer: Texture marked for update but no image data found.");else if(ee.complete===!1)Je("WebGLRenderer: Texture marked for update but image is incomplete");else{be(q,D,R);return}}else D.isExternalTexture&&(q.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,q.__webglTexture,n.TEXTURE0+R)}function W(D,R){let q=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&q.__version!==D.version){be(q,D,R);return}else D.isExternalTexture&&(q.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,q.__webglTexture,n.TEXTURE0+R)}function G(D,R){let q=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&q.__version!==D.version){be(q,D,R);return}t.bindTexture(n.TEXTURE_3D,q.__webglTexture,n.TEXTURE0+R)}function O(D,R){let q=i.get(D);if(D.isCubeDepthTexture!==!0&&D.version>0&&q.__version!==D.version){he(q,D,R);return}t.bindTexture(n.TEXTURE_CUBE_MAP,q.__webglTexture,n.TEXTURE0+R)}let Z={[ai]:n.REPEAT,[qn]:n.CLAMP_TO_EDGE,[Ao]:n.MIRRORED_REPEAT},_e={[an]:n.NEAREST,[Qc]:n.NEAREST_MIPMAP_NEAREST,[Os]:n.NEAREST_MIPMAP_LINEAR,[$t]:n.LINEAR,[Go]:n.LINEAR_MIPMAP_NEAREST,[hi]:n.LINEAR_MIPMAP_LINEAR},ye={[E0]:n.NEVER,[L0]:n.ALWAYS,[C0]:n.LESS,[Ou]:n.LEQUAL,[R0]:n.EQUAL,[Bu]:n.GEQUAL,[P0]:n.GREATER,[I0]:n.NOTEQUAL};function fe(D,R){if(R.type===fi&&e.has("OES_texture_float_linear")===!1&&(R.magFilter===$t||R.magFilter===Go||R.magFilter===Os||R.magFilter===hi||R.minFilter===$t||R.minFilter===Go||R.minFilter===Os||R.minFilter===hi)&&Je("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(D,n.TEXTURE_WRAP_S,Z[R.wrapS]),n.texParameteri(D,n.TEXTURE_WRAP_T,Z[R.wrapT]),(D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY)&&n.texParameteri(D,n.TEXTURE_WRAP_R,Z[R.wrapR]),n.texParameteri(D,n.TEXTURE_MAG_FILTER,_e[R.magFilter]),n.texParameteri(D,n.TEXTURE_MIN_FILTER,_e[R.minFilter]),R.compareFunction&&(n.texParameteri(D,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(D,n.TEXTURE_COMPARE_FUNC,ye[R.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===an||R.minFilter!==Os&&R.minFilter!==hi||R.type===fi&&e.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||i.get(R).__currentAnisotropy){let q=e.get("EXT_texture_filter_anisotropic");n.texParameterf(D,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,r.getMaxAnisotropy())),i.get(R).__currentAnisotropy=R.anisotropy}}}function j(D,R){let q=!1;D.__webglInit===void 0&&(D.__webglInit=!0,R.addEventListener("dispose",S));let ee=R.source,B=f.get(ee);B===void 0&&(B={},f.set(ee,B));let ie=U(R);if(ie!==D.__cacheKey){B[ie]===void 0&&(B[ie]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,q=!0),B[ie].usedTimes++;let re=B[D.__cacheKey];re!==void 0&&(B[D.__cacheKey].usedTimes--,re.usedTimes===0&&C(R)),D.__cacheKey=ie,D.__webglTexture=B[ie].texture}return q}function ne(D,R,q){return Math.floor(Math.floor(D/q)/R)}function Q(D,R,q,ee){let ie=D.updateRanges;if(ie.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,R.width,R.height,q,ee,R.data);else{ie.sort((de,pe)=>de.start-pe.start);let re=0;for(let de=1;de<ie.length;de++){let pe=ie[re],te=ie[de],me=pe.start+pe.count,we=ne(te.start,R.width,4),Le=ne(pe.start,R.width,4);te.start<=me+1&&we===Le&&ne(te.start+te.count-1,R.width,4)===we?pe.count=Math.max(pe.count,te.start+te.count-pe.start):(++re,ie[re]=te)}ie.length=re+1;let K=t.getParameter(n.UNPACK_ROW_LENGTH),Y=t.getParameter(n.UNPACK_SKIP_PIXELS),ue=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,R.width);for(let de=0,pe=ie.length;de<pe;de++){let te=ie[de],me=Math.floor(te.start/4),we=Math.ceil(te.count/4),Le=me%R.width,H=Math.floor(me/R.width),xe=we,se=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,Le),t.pixelStorei(n.UNPACK_SKIP_ROWS,H),t.texSubImage2D(n.TEXTURE_2D,0,Le,H,xe,se,q,ee,R.data)}D.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,K),t.pixelStorei(n.UNPACK_SKIP_PIXELS,Y),t.pixelStorei(n.UNPACK_SKIP_ROWS,ue)}}function be(D,R,q){let ee=n.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(ee=n.TEXTURE_2D_ARRAY),R.isData3DTexture&&(ee=n.TEXTURE_3D);let B=j(D,R),ie=R.source;t.bindTexture(ee,D.__webglTexture,n.TEXTURE0+q);let re=i.get(ie);if(ie.version!==re.__version||B===!0){if(t.activeTexture(n.TEXTURE0+q),(typeof ImageBitmap<"u"&&R.image instanceof ImageBitmap)===!1){let se=xt.getPrimaries(xt.workingColorSpace),Te=R.colorSpace===Si?null:xt.getPrimaries(R.colorSpace),Ee=R.colorSpace===Si||se===Te?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,R.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ee)}t.pixelStorei(n.UNPACK_ALIGNMENT,R.unpackAlignment);let Y=m(R.image,!1,r.maxTextureSize);Y=st(R,Y);let ue=s.convert(R.format,R.colorSpace),de=s.convert(R.type),pe=v(R.internalFormat,ue,de,R.normalized,R.colorSpace,R.isVideoTexture);fe(ee,R);let te,me=R.mipmaps,we=R.isVideoTexture!==!0,Le=re.__version===void 0||B===!0,H=ie.dataReady,xe=M(R,Y);if(R.isDepthTexture)pe=T(R.format===os,R.type),Le&&(we?t.texStorage2D(n.TEXTURE_2D,1,pe,Y.width,Y.height):t.texImage2D(n.TEXTURE_2D,0,pe,Y.width,Y.height,0,ue,de,null));else if(R.isDataTexture)if(me.length>0){we&&Le&&t.texStorage2D(n.TEXTURE_2D,xe,pe,me[0].width,me[0].height);for(let se=0,Te=me.length;se<Te;se++)te=me[se],we?H&&t.texSubImage2D(n.TEXTURE_2D,se,0,0,te.width,te.height,ue,de,te.data):t.texImage2D(n.TEXTURE_2D,se,pe,te.width,te.height,0,ue,de,te.data);R.generateMipmaps=!1}else we?(Le&&t.texStorage2D(n.TEXTURE_2D,xe,pe,Y.width,Y.height),H&&Q(R,Y,ue,de)):t.texImage2D(n.TEXTURE_2D,0,pe,Y.width,Y.height,0,ue,de,Y.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){we&&Le&&t.texStorage3D(n.TEXTURE_2D_ARRAY,xe,pe,me[0].width,me[0].height,Y.depth);for(let se=0,Te=me.length;se<Te;se++)if(te=me[se],R.format!==pi)if(ue!==null)if(we){if(H)if(R.layerUpdates.size>0){let Ee=tf(te.width,te.height,R.format,R.type);for(let le of R.layerUpdates){let Re=te.data.subarray(le*Ee/te.data.BYTES_PER_ELEMENT,(le+1)*Ee/te.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,se,0,0,le,te.width,te.height,1,ue,Re)}R.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,se,0,0,0,te.width,te.height,Y.depth,ue,te.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,se,pe,te.width,te.height,Y.depth,0,te.data,0,0);else Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else we?H&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,se,0,0,0,te.width,te.height,Y.depth,ue,de,te.data):t.texImage3D(n.TEXTURE_2D_ARRAY,se,pe,te.width,te.height,Y.depth,0,ue,de,te.data)}else{we&&Le&&t.texStorage2D(n.TEXTURE_2D,xe,pe,me[0].width,me[0].height);for(let se=0,Te=me.length;se<Te;se++)te=me[se],R.format!==pi?ue!==null?we?H&&t.compressedTexSubImage2D(n.TEXTURE_2D,se,0,0,te.width,te.height,ue,te.data):t.compressedTexImage2D(n.TEXTURE_2D,se,pe,te.width,te.height,0,te.data):Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):we?H&&t.texSubImage2D(n.TEXTURE_2D,se,0,0,te.width,te.height,ue,de,te.data):t.texImage2D(n.TEXTURE_2D,se,pe,te.width,te.height,0,ue,de,te.data)}else if(R.isDataArrayTexture)if(we){if(Le&&t.texStorage3D(n.TEXTURE_2D_ARRAY,xe,pe,Y.width,Y.height,Y.depth),H)if(R.layerUpdates.size>0){let se=tf(Y.width,Y.height,R.format,R.type);for(let Te of R.layerUpdates){let Ee=Y.data.subarray(Te*se/Y.data.BYTES_PER_ELEMENT,(Te+1)*se/Y.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Te,Y.width,Y.height,1,ue,de,Ee)}R.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Y.width,Y.height,Y.depth,ue,de,Y.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,pe,Y.width,Y.height,Y.depth,0,ue,de,Y.data);else if(R.isData3DTexture)we?(Le&&t.texStorage3D(n.TEXTURE_3D,xe,pe,Y.width,Y.height,Y.depth),H&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Y.width,Y.height,Y.depth,ue,de,Y.data)):t.texImage3D(n.TEXTURE_3D,0,pe,Y.width,Y.height,Y.depth,0,ue,de,Y.data);else if(R.isFramebufferTexture){if(Le)if(we)t.texStorage2D(n.TEXTURE_2D,xe,pe,Y.width,Y.height);else{let se=Y.width,Te=Y.height;for(let Ee=0;Ee<xe;Ee++)t.texImage2D(n.TEXTURE_2D,Ee,pe,se,Te,0,ue,de,null),se>>=1,Te>>=1}}else if(R.isHTMLTexture){if("texElementImage2D"in n){let se=n.canvas;if(se.hasAttribute("layoutsubtree")||se.setAttribute("layoutsubtree","true"),Y.parentNode!==se){se.appendChild(Y),h.add(R),se.onpaint=Te=>{let Ee=Te.changedElements;for(let le of h)Ee.includes(le.image)&&(le.needsUpdate=!0)},se.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,Y);else{let Ee=n.RGBA,le=n.RGBA,Re=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Ee,le,Re,Y)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(me.length>0){if(we&&Le){let se=Ye(me[0]);t.texStorage2D(n.TEXTURE_2D,xe,pe,se.width,se.height)}for(let se=0,Te=me.length;se<Te;se++)te=me[se],we?H&&t.texSubImage2D(n.TEXTURE_2D,se,0,0,ue,de,te):t.texImage2D(n.TEXTURE_2D,se,pe,ue,de,te);R.generateMipmaps=!1}else if(we){if(Le){let se=Ye(Y);t.texStorage2D(n.TEXTURE_2D,xe,pe,se.width,se.height)}H&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ue,de,Y)}else t.texImage2D(n.TEXTURE_2D,0,pe,ue,de,Y);g(R)&&w(ee),re.__version=ie.version,R.onUpdate&&R.onUpdate(R)}D.__version=R.version}function he(D,R,q){if(R.image.length!==6)return;let ee=j(D,R),B=R.source;t.bindTexture(n.TEXTURE_CUBE_MAP,D.__webglTexture,n.TEXTURE0+q);let ie=i.get(B);if(B.version!==ie.__version||ee===!0){t.activeTexture(n.TEXTURE0+q);let re=xt.getPrimaries(xt.workingColorSpace),K=R.colorSpace===Si?null:xt.getPrimaries(R.colorSpace),Y=R.colorSpace===Si||re===K?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,R.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,R.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Y);let ue=R.isCompressedTexture||R.image[0].isCompressedTexture,de=R.image[0]&&R.image[0].isDataTexture,pe=[];for(let le=0;le<6;le++)!ue&&!de?pe[le]=m(R.image[le],!0,r.maxCubemapSize):pe[le]=de?R.image[le].image:R.image[le],pe[le]=st(R,pe[le]);let te=pe[0],me=s.convert(R.format,R.colorSpace),we=s.convert(R.type),Le=v(R.internalFormat,me,we,R.normalized,R.colorSpace),H=R.isVideoTexture!==!0,xe=ie.__version===void 0||ee===!0,se=B.dataReady,Te=M(R,te);fe(n.TEXTURE_CUBE_MAP,R);let Ee;if(ue){H&&xe&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Te,Le,te.width,te.height);for(let le=0;le<6;le++){Ee=pe[le].mipmaps;for(let Re=0;Re<Ee.length;Re++){let Ne=Ee[Re];R.format!==pi?me!==null?H?se&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,Re,0,0,Ne.width,Ne.height,me,Ne.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,Re,Le,Ne.width,Ne.height,0,Ne.data):Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):H?se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,Re,0,0,Ne.width,Ne.height,me,we,Ne.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,Re,Le,Ne.width,Ne.height,0,me,we,Ne.data)}}}else{if(Ee=R.mipmaps,H&&xe){Ee.length>0&&Te++;let le=Ye(pe[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Te,Le,le.width,le.height)}for(let le=0;le<6;le++)if(de){H?se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,0,0,pe[le].width,pe[le].height,me,we,pe[le].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,Le,pe[le].width,pe[le].height,0,me,we,pe[le].data);for(let Re=0;Re<Ee.length;Re++){let ut=Ee[Re].image[le].image;H?se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,Re+1,0,0,ut.width,ut.height,me,we,ut.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,Re+1,Le,ut.width,ut.height,0,me,we,ut.data)}}else{H?se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,0,0,me,we,pe[le]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,Le,me,we,pe[le]);for(let Re=0;Re<Ee.length;Re++){let Ne=Ee[Re];H?se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,Re+1,0,0,me,we,Ne.image[le]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,Re+1,Le,me,we,Ne.image[le])}}}g(R)&&w(n.TEXTURE_CUBE_MAP),ie.__version=B.version,R.onUpdate&&R.onUpdate(R)}D.__version=R.version}function ve(D,R,q,ee,B,ie){let re=s.convert(q.format,q.colorSpace),K=s.convert(q.type),Y=v(q.internalFormat,re,K,q.normalized,q.colorSpace),ue=i.get(R),de=i.get(q);if(de.__renderTarget=R,!ue.__hasExternalTextures){let pe=Math.max(1,R.width>>ie),te=Math.max(1,R.height>>ie);B===n.TEXTURE_3D||B===n.TEXTURE_2D_ARRAY?t.texImage3D(B,ie,Y,pe,te,R.depth,0,re,K,null):t.texImage2D(B,ie,Y,pe,te,0,re,K,null)}t.bindFramebuffer(n.FRAMEBUFFER,D),nt(R)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ee,B,de.__webglTexture,0,Ze(R)):(B===n.TEXTURE_2D||B>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&B<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ee,B,de.__webglTexture,ie),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ae(D,R,q){if(n.bindRenderbuffer(n.RENDERBUFFER,D),R.depthBuffer){let ee=R.depthTexture,B=ee&&ee.isDepthTexture?ee.type:null,ie=T(R.stencilBuffer,B),re=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;nt(R)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ze(R),ie,R.width,R.height):q?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ze(R),ie,R.width,R.height):n.renderbufferStorage(n.RENDERBUFFER,ie,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,re,n.RENDERBUFFER,D)}else{let ee=R.textures;for(let B=0;B<ee.length;B++){let ie=ee[B],re=s.convert(ie.format,ie.colorSpace),K=s.convert(ie.type),Y=v(ie.internalFormat,re,K,ie.normalized,ie.colorSpace);nt(R)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ze(R),Y,R.width,R.height):q?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ze(R),Y,R.width,R.height):n.renderbufferStorage(n.RENDERBUFFER,Y,R.width,R.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Se(D,R,q){let ee=R.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,D),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let B=i.get(R.depthTexture);if(B.__renderTarget=R,(!B.__webglTexture||R.depthTexture.image.width!==R.width||R.depthTexture.image.height!==R.height)&&(R.depthTexture.image.width=R.width,R.depthTexture.image.height=R.height,R.depthTexture.needsUpdate=!0),ee){if(B.__webglInit===void 0&&(B.__webglInit=!0,R.depthTexture.addEventListener("dispose",S)),B.__webglTexture===void 0){B.__webglTexture=n.createTexture(),t.bindTexture(n.TEXTURE_CUBE_MAP,B.__webglTexture),fe(n.TEXTURE_CUBE_MAP,R.depthTexture);let ue=s.convert(R.depthTexture.format),de=s.convert(R.depthTexture.type),pe;R.depthTexture.format===$i?pe=n.DEPTH_COMPONENT24:R.depthTexture.format===os&&(pe=n.DEPTH24_STENCIL8);for(let te=0;te<6;te++)n.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,pe,R.width,R.height,0,ue,de,null)}}else V(R.depthTexture,0);let ie=B.__webglTexture,re=Ze(R),K=ee?n.TEXTURE_CUBE_MAP_POSITIVE_X+q:n.TEXTURE_2D,Y=R.depthTexture.format===os?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(R.depthTexture.format===$i)nt(R)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Y,K,ie,0,re):n.framebufferTexture2D(n.FRAMEBUFFER,Y,K,ie,0);else if(R.depthTexture.format===os)nt(R)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Y,K,ie,0,re):n.framebufferTexture2D(n.FRAMEBUFFER,Y,K,ie,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Fe(D){let R=i.get(D),q=D.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==D.depthTexture){let ee=D.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),ee){let B=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,ee.removeEventListener("dispose",B)};ee.addEventListener("dispose",B),R.__depthDisposeCallback=B}R.__boundDepthTexture=ee}if(D.depthTexture&&!R.__autoAllocateDepthBuffer)if(q)for(let ee=0;ee<6;ee++)Se(R.__webglFramebuffer[ee],D,ee);else{let ee=D.texture.mipmaps;ee&&ee.length>0?Se(R.__webglFramebuffer[0],D,0):Se(R.__webglFramebuffer,D,0)}else if(q){R.__webglDepthbuffer=[];for(let ee=0;ee<6;ee++)if(t.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer[ee]),R.__webglDepthbuffer[ee]===void 0)R.__webglDepthbuffer[ee]=n.createRenderbuffer(),Ae(R.__webglDepthbuffer[ee],D,!1);else{let B=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ie=R.__webglDepthbuffer[ee];n.bindRenderbuffer(n.RENDERBUFFER,ie),n.framebufferRenderbuffer(n.FRAMEBUFFER,B,n.RENDERBUFFER,ie)}}else{let ee=D.texture.mipmaps;if(ee&&ee.length>0?t.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=n.createRenderbuffer(),Ae(R.__webglDepthbuffer,D,!1);else{let B=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ie=R.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ie),n.framebufferRenderbuffer(n.FRAMEBUFFER,B,n.RENDERBUFFER,ie)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Be(D,R,q){let ee=i.get(D);R!==void 0&&ve(ee.__webglFramebuffer,D,D.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),q!==void 0&&Fe(D)}function Ke(D){let R=D.texture,q=i.get(D),ee=i.get(R);D.addEventListener("dispose",y);let B=D.textures,ie=D.isWebGLCubeRenderTarget===!0,re=B.length>1;if(re||(ee.__webglTexture===void 0&&(ee.__webglTexture=n.createTexture()),ee.__version=R.version,o.memory.textures++),ie){q.__webglFramebuffer=[];for(let K=0;K<6;K++)if(R.mipmaps&&R.mipmaps.length>0){q.__webglFramebuffer[K]=[];for(let Y=0;Y<R.mipmaps.length;Y++)q.__webglFramebuffer[K][Y]=n.createFramebuffer()}else q.__webglFramebuffer[K]=n.createFramebuffer()}else{if(R.mipmaps&&R.mipmaps.length>0){q.__webglFramebuffer=[];for(let K=0;K<R.mipmaps.length;K++)q.__webglFramebuffer[K]=n.createFramebuffer()}else q.__webglFramebuffer=n.createFramebuffer();if(re)for(let K=0,Y=B.length;K<Y;K++){let ue=i.get(B[K]);ue.__webglTexture===void 0&&(ue.__webglTexture=n.createTexture(),o.memory.textures++)}if(D.samples>0&&nt(D)===!1){q.__webglMultisampledFramebuffer=n.createFramebuffer(),q.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let K=0;K<B.length;K++){let Y=B[K];q.__webglColorRenderbuffer[K]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,q.__webglColorRenderbuffer[K]);let ue=s.convert(Y.format,Y.colorSpace),de=s.convert(Y.type),pe=v(Y.internalFormat,ue,de,Y.normalized,Y.colorSpace,D.isXRRenderTarget===!0),te=Ze(D);n.renderbufferStorageMultisample(n.RENDERBUFFER,te,pe,D.width,D.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+K,n.RENDERBUFFER,q.__webglColorRenderbuffer[K])}n.bindRenderbuffer(n.RENDERBUFFER,null),D.depthBuffer&&(q.__webglDepthRenderbuffer=n.createRenderbuffer(),Ae(q.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ie){t.bindTexture(n.TEXTURE_CUBE_MAP,ee.__webglTexture),fe(n.TEXTURE_CUBE_MAP,R);for(let K=0;K<6;K++)if(R.mipmaps&&R.mipmaps.length>0)for(let Y=0;Y<R.mipmaps.length;Y++)ve(q.__webglFramebuffer[K][Y],D,R,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+K,Y);else ve(q.__webglFramebuffer[K],D,R,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);g(R)&&w(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(re){for(let K=0,Y=B.length;K<Y;K++){let ue=B[K],de=i.get(ue),pe=n.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(pe=D.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(pe,de.__webglTexture),fe(pe,ue),ve(q.__webglFramebuffer,D,ue,n.COLOR_ATTACHMENT0+K,pe,0),g(ue)&&w(pe)}t.unbindTexture()}else{let K=n.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(K=D.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(K,ee.__webglTexture),fe(K,R),R.mipmaps&&R.mipmaps.length>0)for(let Y=0;Y<R.mipmaps.length;Y++)ve(q.__webglFramebuffer[Y],D,R,n.COLOR_ATTACHMENT0,K,Y);else ve(q.__webglFramebuffer,D,R,n.COLOR_ATTACHMENT0,K,0);g(R)&&w(K),t.unbindTexture()}D.depthBuffer&&Fe(D)}function rt(D){let R=D.textures;for(let q=0,ee=R.length;q<ee;q++){let B=R[q];if(g(B)){let ie=b(D),re=i.get(B).__webglTexture;t.bindTexture(ie,re),w(ie),t.unbindTexture()}}}let De=[],Ie=[];function We(D){if(D.samples>0){if(nt(D)===!1){let R=D.textures,q=D.width,ee=D.height,B=n.COLOR_BUFFER_BIT,ie=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,re=i.get(D),K=R.length>1;if(K)for(let ue=0;ue<R.length;ue++)t.bindFramebuffer(n.FRAMEBUFFER,re.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,re.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,re.__webglMultisampledFramebuffer);let Y=D.texture.mipmaps;Y&&Y.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,re.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,re.__webglFramebuffer);for(let ue=0;ue<R.length;ue++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(B|=n.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(B|=n.STENCIL_BUFFER_BIT)),K){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,re.__webglColorRenderbuffer[ue]);let de=i.get(R[ue]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,de,0)}n.blitFramebuffer(0,0,q,ee,0,0,q,ee,B,n.NEAREST),l===!0&&(De.length=0,Ie.length=0,De.push(n.COLOR_ATTACHMENT0+ue),D.depthBuffer&&D.resolveDepthBuffer===!1&&(De.push(ie),Ie.push(ie),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Ie)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,De))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),K)for(let ue=0;ue<R.length;ue++){t.bindFramebuffer(n.FRAMEBUFFER,re.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.RENDERBUFFER,re.__webglColorRenderbuffer[ue]);let de=i.get(R[ue]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,re.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.TEXTURE_2D,de,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,re.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&l){let R=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[R])}}}function Ze(D){return Math.min(r.maxSamples,D.samples)}function nt(D){let R=i.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function X(D){let R=o.render.frame;u.get(D)!==R&&(u.set(D,R),D.update())}function st(D,R){let q=D.colorSpace,ee=D.format,B=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||q!==On&&q!==Si&&(xt.getTransfer(q)===Et?(ee!==pi||B!==Ln)&&Je("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ot("WebGLTextures: Unsupported texture color space:",q)),R}function Ye(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=k,this.resetTextureUnits=P,this.getTextureUnits=N,this.setTextureUnits=I,this.setTexture2D=V,this.setTexture2DArray=W,this.setTexture3D=G,this.setTextureCube=O,this.rebindTextures=Be,this.setupRenderTarget=Ke,this.updateRenderTargetMipmap=rt,this.updateMultisampleRenderTarget=We,this.setupDepthRenderbuffer=Fe,this.setupFrameBufferTexture=ve,this.useMultisampledRTT=nt,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function MM(n,e){function t(i,r=Si){let s,o=xt.getTransfer(r);if(i===Ln)return n.UNSIGNED_BYTE;if(i===tu)return n.UNSIGNED_SHORT_4_4_4_4;if(i===nu)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Xd)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Kd)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Hd)return n.BYTE;if(i===Wd)return n.SHORT;if(i===Ho)return n.UNSIGNED_SHORT;if(i===eu)return n.INT;if(i===di)return n.UNSIGNED_INT;if(i===fi)return n.FLOAT;if(i===Mi)return n.HALF_FLOAT;if(i===qd)return n.ALPHA;if(i===Yd)return n.RGB;if(i===pi)return n.RGBA;if(i===$i)return n.DEPTH_COMPONENT;if(i===os)return n.DEPTH_STENCIL;if(i===Xo)return n.RED;if(i===iu)return n.RED_INTEGER;if(i===as)return n.RG;if(i===ru)return n.RG_INTEGER;if(i===su)return n.RGBA_INTEGER;if(i===ll||i===cl||i===ul||i===hl)if(o===Et)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===ll)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===cl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ul)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===hl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===ll)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===cl)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ul)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===hl)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ou||i===au||i===lu||i===cu)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===ou)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===au)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===lu)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===cu)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===uu||i===hu||i===du||i===fu||i===pu||i===dl||i===mu)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===uu||i===hu)return o===Et?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===du)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===fu)return s.COMPRESSED_R11_EAC;if(i===pu)return s.COMPRESSED_SIGNED_R11_EAC;if(i===dl)return s.COMPRESSED_RG11_EAC;if(i===mu)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===gu||i===xu||i===yu||i===vu||i===_u||i===bu||i===Mu||i===Su||i===wu||i===Tu||i===Au||i===Eu||i===Cu||i===Ru)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===gu)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===xu)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===yu)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===vu)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===_u)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===bu)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Mu)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Su)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===wu)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Tu)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Au)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Eu)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Cu)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ru)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Pu||i===Iu||i===Lu)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Pu)return o===Et?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Iu)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Lu)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Du||i===Nu||i===fl||i===Fu)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Du)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Nu)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===fl)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Fu)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Wo?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var SM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,wM=`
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

}`,bf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new ja(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Kt({vertexShader:SM,fragmentShader:wM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ct(new In(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Mf=class extends ki{constructor(e,t){super();let i=this,r=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,d=null,f=null,p=null,x=typeof XRWebGLBinding<"u",m=new bf,g={},w=t.getContextAttributes(),b=null,v=null,T=[],M=[],S=new lt,y=null,_=new qt;_.viewport=new bt;let C=new qt;C.viewport=new bt;let A=[_,C],E=new qc,P=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let ne=T[j];return ne===void 0&&(ne=new Io,T[j]=ne),ne.getTargetRaySpace()},this.getControllerGrip=function(j){let ne=T[j];return ne===void 0&&(ne=new Io,T[j]=ne),ne.getGripSpace()},this.getHand=function(j){let ne=T[j];return ne===void 0&&(ne=new Io,T[j]=ne),ne.getHandSpace()};function I(j){let ne=M.indexOf(j.inputSource);if(ne===-1)return;let Q=T[ne];Q!==void 0&&(Q.update(j.inputSource,j.frame,c||o),Q.dispatchEvent({type:j.type,data:j.inputSource}))}function k(){r.removeEventListener("select",I),r.removeEventListener("selectstart",I),r.removeEventListener("selectend",I),r.removeEventListener("squeeze",I),r.removeEventListener("squeezestart",I),r.removeEventListener("squeezeend",I),r.removeEventListener("end",k),r.removeEventListener("inputsourceschange",U);for(let j=0;j<T.length;j++){let ne=M[j];ne!==null&&(M[j]=null,T[j].disconnect(ne))}P=null,N=null,m.reset();for(let j in g)delete g[j];e.setRenderTarget(b),f=null,d=null,h=null,r=null,v=null,fe.stop(),i.isPresenting=!1,e.setPixelRatio(y),e.setSize(S.width,S.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){s=j,i.isPresenting===!0&&Je("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){a=j,i.isPresenting===!0&&Je("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(r,t)),h},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(j){if(r=j,r!==null){if(b=e.getRenderTarget(),r.addEventListener("select",I),r.addEventListener("selectstart",I),r.addEventListener("selectend",I),r.addEventListener("squeeze",I),r.addEventListener("squeezestart",I),r.addEventListener("squeezeend",I),r.addEventListener("end",k),r.addEventListener("inputsourceschange",U),w.xrCompatible!==!0&&await t.makeXRCompatible(),y=e.getPixelRatio(),e.getSize(S),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Q=null,be=null,he=null;w.depth&&(he=w.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Q=w.stencil?os:$i,be=w.stencil?Wo:di);let ve={colorFormat:t.RGBA8,depthFormat:he,scaleFactor:s};h=this.getBinding(),d=h.createProjectionLayer(ve),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),v=new Pn(d.textureWidth,d.textureHeight,{format:pi,type:Ln,depthTexture:new Bi(d.textureWidth,d.textureHeight,be,void 0,void 0,void 0,void 0,void 0,void 0,Q),stencilBuffer:w.stencil,colorSpace:e.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let Q={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(r,t,Q),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new Pn(f.framebufferWidth,f.framebufferHeight,{format:pi,type:Ln,colorSpace:e.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),fe.setContext(r),fe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function U(j){for(let ne=0;ne<j.removed.length;ne++){let Q=j.removed[ne],be=M.indexOf(Q);be>=0&&(M[be]=null,T[be].disconnect(Q))}for(let ne=0;ne<j.added.length;ne++){let Q=j.added[ne],be=M.indexOf(Q);if(be===-1){for(let ve=0;ve<T.length;ve++)if(ve>=M.length){M.push(Q),be=ve;break}else if(M[ve]===null){M[ve]=Q,be=ve;break}if(be===-1)break}let he=T[be];he&&he.connect(Q)}}let V=new z,W=new z;function G(j,ne,Q){V.setFromMatrixPosition(ne.matrixWorld),W.setFromMatrixPosition(Q.matrixWorld);let be=V.distanceTo(W),he=ne.projectionMatrix.elements,ve=Q.projectionMatrix.elements,Ae=he[14]/(he[10]-1),Se=he[14]/(he[10]+1),Fe=(he[9]+1)/he[5],Be=(he[9]-1)/he[5],Ke=(he[8]-1)/he[0],rt=(ve[8]+1)/ve[0],De=Ae*Ke,Ie=Ae*rt,We=be/(-Ke+rt),Ze=We*-Ke;if(ne.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(Ze),j.translateZ(We),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),he[10]===-1)j.projectionMatrix.copy(ne.projectionMatrix),j.projectionMatrixInverse.copy(ne.projectionMatrixInverse);else{let nt=Ae+We,X=Se+We,st=De-Ze,Ye=Ie+(be-Ze),D=Fe*Se/X*nt,R=Be*Se/X*nt;j.projectionMatrix.makePerspective(st,Ye,D,R,nt,X),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function O(j,ne){ne===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(ne.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(r===null)return;let ne=j.near,Q=j.far;m.texture!==null&&(m.depthNear>0&&(ne=m.depthNear),m.depthFar>0&&(Q=m.depthFar)),E.near=C.near=_.near=ne,E.far=C.far=_.far=Q,(P!==E.near||N!==E.far)&&(r.updateRenderState({depthNear:E.near,depthFar:E.far}),P=E.near,N=E.far),E.layers.mask=j.layers.mask|6,_.layers.mask=E.layers.mask&-5,C.layers.mask=E.layers.mask&-3;let be=j.parent,he=E.cameras;O(E,be);for(let ve=0;ve<he.length;ve++)O(he[ve],be);he.length===2?G(E,_,C):E.projectionMatrix.copy(_.projectionMatrix),Z(j,E,be)};function Z(j,ne,Q){Q===null?j.matrix.copy(ne.matrixWorld):(j.matrix.copy(Q.matrixWorld),j.matrix.invert(),j.matrix.multiply(ne.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(ne.projectionMatrix),j.projectionMatrixInverse.copy(ne.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=Ps*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return E},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(j){l=j,d!==null&&(d.fixedFoveation=j),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=j)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(E)},this.getCameraTexture=function(j){return g[j]};let _e=null;function ye(j,ne){if(u=ne.getViewerPose(c||o),p=ne,u!==null){let Q=u.views;f!==null&&(e.setRenderTargetFramebuffer(v,f.framebuffer),e.setRenderTarget(v));let be=!1;Q.length!==E.cameras.length&&(E.cameras.length=0,be=!0);for(let Se=0;Se<Q.length;Se++){let Fe=Q[Se],Be=null;if(f!==null)Be=f.getViewport(Fe);else{let rt=h.getViewSubImage(d,Fe);Be=rt.viewport,Se===0&&(e.setRenderTargetTextures(v,rt.colorTexture,rt.depthStencilTexture),e.setRenderTarget(v))}let Ke=A[Se];Ke===void 0&&(Ke=new qt,Ke.layers.enable(Se),Ke.viewport=new bt,A[Se]=Ke),Ke.matrix.fromArray(Fe.transform.matrix),Ke.matrix.decompose(Ke.position,Ke.quaternion,Ke.scale),Ke.projectionMatrix.fromArray(Fe.projectionMatrix),Ke.projectionMatrixInverse.copy(Ke.projectionMatrix).invert(),Ke.viewport.set(Be.x,Be.y,Be.width,Be.height),Se===0&&(E.matrix.copy(Ke.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale)),be===!0&&E.cameras.push(Ke)}let he=r.enabledFeatures;if(he&&he.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){h=i.getBinding();let Se=h.getDepthInformation(Q[0]);Se&&Se.isValid&&Se.texture&&m.init(Se,r.renderState)}if(he&&he.includes("camera-access")&&x){e.state.unbindTexture(),h=i.getBinding();for(let Se=0;Se<Q.length;Se++){let Fe=Q[Se].camera;if(Fe){let Be=g[Fe];Be||(Be=new ja,g[Fe]=Be);let Ke=h.getCameraImage(Fe);Be.sourceTexture=Ke}}}}for(let Q=0;Q<T.length;Q++){let be=M[Q],he=T[Q];be!==null&&he!==void 0&&he.update(be,ne,c||o)}_e&&_e(j,ne),ne.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ne}),p=null}let fe=new l1;fe.setAnimationLoop(ye),this.setAnimationLoop=function(j){_e=j},this.dispose=function(){}}},TM=new tt,p1=new ht;p1.set(-1,0,0,0,1,0,0,0,1);function AM(n,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,Jd(n)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function r(m,g,w,b,v){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?s(m,g):g.isMeshLambertMaterial?(s(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(s(m,g),h(m,g)):g.isMeshPhongMaterial?(s(m,g),u(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(s(m,g),d(m,g),g.isMeshPhysicalMaterial&&f(m,g,v)):g.isMeshMatcapMaterial?(s(m,g),p(m,g)):g.isMeshDepthMaterial?s(m,g):g.isMeshDistanceMaterial?(s(m,g),x(m,g)):g.isMeshNormalMaterial?s(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,w,b):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function s(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===zn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===zn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let w=e.get(g),b=w.envMap,v=w.envMapRotation;b&&(m.envMap.value=b,m.envMapRotation.value.setFromMatrix4(TM.makeRotationFromEuler(v)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(p1),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,w,b){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*w,m.scale.value=b*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function h(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,w){m.ior.value=g.ior,g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===zn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=w.texture,m.transmissionSamplerSize.value.set(w.width,w.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let w=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(w.matrixWorld),m.nearDistance.value=w.shadow.camera.near,m.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function EM(n,e,t,i){let r={},s={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,T){let M=T.program;i.uniformBlockBinding(v,M)}function c(v,T){let M=r[v.id];M===void 0&&(m(v),M=u(v),r[v.id]=M,v.addEventListener("dispose",w));let S=T.program;i.updateUBOMapping(v,S);let y=e.render.frame;s[v.id]!==y&&(d(v),s[v.id]=y)}function u(v){let T=h();v.__bindingPointIndex=T;let M=n.createBuffer(),S=v.__size,y=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,S,y),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,T,M),M}function h(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return ot("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(v){let T=r[v.id],M=v.uniforms,S=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,T);for(let y=0,_=M.length;y<_;y++){let C=M[y];if(Array.isArray(C))for(let A=0,E=C.length;A<E;A++)f(C[A],y,A,S);else f(C,y,0,S)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(v,T,M,S){if(x(v,T,M,S)===!0){let y=v.__offset,_=v.value;if(Array.isArray(_)){let C=0;for(let A=0;A<_.length;A++){let E=_[A],P=g(E);p(E,v.__data,C),typeof E!="number"&&typeof E!="boolean"&&!E.isMatrix3&&!ArrayBuffer.isView(E)&&(C+=P.storage/Float32Array.BYTES_PER_ELEMENT)}}else p(_,v.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,y,v.__data)}}function p(v,T,M){typeof v=="number"||typeof v=="boolean"?T[0]=v:v.isMatrix3?(T[0]=v.elements[0],T[1]=v.elements[1],T[2]=v.elements[2],T[3]=0,T[4]=v.elements[3],T[5]=v.elements[4],T[6]=v.elements[5],T[7]=0,T[8]=v.elements[6],T[9]=v.elements[7],T[10]=v.elements[8],T[11]=0):ArrayBuffer.isView(v)?T.set(new v.constructor(v.buffer,v.byteOffset,T.length)):v.toArray(T,M)}function x(v,T,M,S){let y=v.value,_=T+"_"+M;if(S[_]===void 0)return typeof y=="number"||typeof y=="boolean"?S[_]=y:ArrayBuffer.isView(y)?S[_]=y.slice():S[_]=y.clone(),!0;{let C=S[_];if(typeof y=="number"||typeof y=="boolean"){if(C!==y)return S[_]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(C.equals(y)===!1)return C.copy(y),!0}}return!1}function m(v){let T=v.uniforms,M=0,S=16;for(let _=0,C=T.length;_<C;_++){let A=Array.isArray(T[_])?T[_]:[T[_]];for(let E=0,P=A.length;E<P;E++){let N=A[E],I=Array.isArray(N.value)?N.value:[N.value];for(let k=0,U=I.length;k<U;k++){let V=I[k],W=g(V),G=M%S,O=G%W.boundary,Z=G+O;M+=O,Z!==0&&S-Z<W.storage&&(M+=S-Z),N.__data=new Float32Array(W.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=M,M+=W.storage}}}let y=M%S;return y>0&&(M+=S-y),v.__size=M,v.__cache={},this}function g(v){let T={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(T.boundary=4,T.storage=4):v.isVector2?(T.boundary=8,T.storage=8):v.isVector3||v.isColor?(T.boundary=16,T.storage=12):v.isVector4?(T.boundary=16,T.storage=16):v.isMatrix3?(T.boundary=48,T.storage=48):v.isMatrix4?(T.boundary=64,T.storage=64):v.isTexture?Je("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(T.boundary=16,T.storage=v.byteLength):Je("WebGLRenderer: Unsupported uniform value type.",v),T}function w(v){let T=v.target;T.removeEventListener("dispose",w);let M=o.indexOf(T.__bindingPointIndex);o.splice(M,1),n.deleteBuffer(r[T.id]),delete r[T.id],delete s[T.id]}function b(){for(let v in r)n.deleteBuffer(r[v]);o=[],r={},s={}}return{bind:l,update:c,dispose:b}}var CM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ir=null;function RM(){return ir===null&&(ir=new ts(CM,16,16,as,Mi),ir.name="DFG_LUT",ir.minFilter=$t,ir.magFilter=$t,ir.wrapS=qn,ir.wrapT=qn,ir.generateMipmaps=!1,ir.needsUpdate=!0),ir}var Wu=class{constructor(e={}){let{canvas:t=D0(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Ln}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;let x=f,m=new Set([su,ru,iu]),g=new Set([Ln,di,Ho,Wo,tu,nu]),w=new Uint32Array(4),b=new Int32Array(4),v=new z,T=null,M=null,S=[],y=[],_=null;this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=zi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,A=!1,E=null,P=null,N=null,I=null;this._outputColorSpace=Bt;let k=0,U=0,V=null,W=-1,G=null,O=new bt,Z=new bt,_e=null,ye=new He(0),fe=0,j=t.width,ne=t.height,Q=1,be=null,he=null,ve=new bt(0,0,j,ne),Ae=new bt(0,0,j,ne),Se=!1,Fe=new ko,Be=!1,Ke=!1,rt=new tt,De=new z,Ie=new bt,We={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ze=!1;function nt(){return V===null?Q:1}let X=i;function st(L,$){return t.getContext(L,$)}try{let L={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"185"}`),t.addEventListener("webglcontextlost",ut,!1),t.addEventListener("webglcontextrestored",it,!1),t.addEventListener("webglcontextcreationerror",Vt,!1),X===null){let $="webgl2";if(X=st($,L),X===null)throw st($)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}}catch(L){throw ot("WebGLRenderer: "+L.message),L}let Ye,D,R,q,ee,B,ie,re,K,Y,ue,de,pe,te,me,we,Le,H,xe,se,Te,Ee,le;function Re(){Ye=new k_(X),Ye.init(),Te=new MM(X,Ye),D=new C_(X,Ye,e,Te),R=new _M(X,Ye),D.reversedDepthBuffer&&d&&R.buffers.depth.setReversed(!0),P=X.createFramebuffer(),N=X.createFramebuffer(),I=X.createFramebuffer(),q=new B_(X),ee=new oM,B=new bM(X,Ye,R,ee,D,Te,q),ie=new F_(C),re=new Hy(X),Ee=new A_(X,re),K=new U_(X,re,q,Ee),Y=new V_(X,K,re,Ee,q),H=new z_(X,D,B),me=new R_(ee),ue=new sM(C,ie,Ye,D,Ee,me),de=new AM(C,ee),pe=new lM,te=new pM(Ye),Le=new T_(C,ie,R,Y,p,l),we=new vM(C,Y,D),le=new EM(X,q,D,R),xe=new E_(X,Ye,q),se=new O_(X,Ye,q),q.programs=ue.programs,C.capabilities=D,C.extensions=Ye,C.properties=ee,C.renderLists=pe,C.shadowMap=we,C.state=R,C.info=q}Re(),x!==Ln&&(_=new H_(x,t.width,t.height,a,r,s));let Ne=new Mf(C,X);this.xr=Ne,this.getContext=function(){return X},this.getContextAttributes=function(){return X.getContextAttributes()},this.forceContextLoss=function(){let L=Ye.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){let L=Ye.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return Q},this.setPixelRatio=function(L){L!==void 0&&(Q=L,this.setSize(j,ne,!1))},this.getSize=function(L){return L.set(j,ne)},this.setSize=function(L,$,ce=!0){if(Ne.isPresenting){Je("WebGLRenderer: Can't change size while VR device is presenting.");return}j=L,ne=$,t.width=Math.floor(L*Q),t.height=Math.floor($*Q),ce===!0&&(t.style.width=L+"px",t.style.height=$+"px"),_!==null&&_.setSize(t.width,t.height),this.setViewport(0,0,L,$)},this.getDrawingBufferSize=function(L){return L.set(j*Q,ne*Q).floor()},this.setDrawingBufferSize=function(L,$,ce){j=L,ne=$,Q=ce,t.width=Math.floor(L*ce),t.height=Math.floor($*ce),this.setViewport(0,0,L,$)},this.setEffects=function(L){if(x===Ln){ot("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(L){for(let $=0;$<L.length;$++)if(L[$].isOutputPass===!0){Je("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}_.setEffects(L||[])},this.getCurrentViewport=function(L){return L.copy(O)},this.getViewport=function(L){return L.copy(ve)},this.setViewport=function(L,$,ce,oe){L.isVector4?ve.set(L.x,L.y,L.z,L.w):ve.set(L,$,ce,oe),R.viewport(O.copy(ve).multiplyScalar(Q).round())},this.getScissor=function(L){return L.copy(Ae)},this.setScissor=function(L,$,ce,oe){L.isVector4?Ae.set(L.x,L.y,L.z,L.w):Ae.set(L,$,ce,oe),R.scissor(Z.copy(Ae).multiplyScalar(Q).round())},this.getScissorTest=function(){return Se},this.setScissorTest=function(L){R.setScissorTest(Se=L)},this.setOpaqueSort=function(L){be=L},this.setTransparentSort=function(L){he=L},this.getClearColor=function(L){return L.copy(Le.getClearColor())},this.setClearColor=function(){Le.setClearColor(...arguments)},this.getClearAlpha=function(){return Le.getClearAlpha()},this.setClearAlpha=function(){Le.setClearAlpha(...arguments)},this.clear=function(L=!0,$=!0,ce=!0){let oe=0;if(L){let ae=!1;if(V!==null){let Oe=V.texture.format;ae=m.has(Oe)}if(ae){let Oe=V.texture.type,Ge=g.has(Oe),Ue=Le.getClearColor(),$e=Le.getClearAlpha(),Qe=Ue.r,pt=Ue.g,gt=Ue.b;Ge?(w[0]=Qe,w[1]=pt,w[2]=gt,w[3]=$e,X.clearBufferuiv(X.COLOR,0,w)):(b[0]=Qe,b[1]=pt,b[2]=gt,b[3]=$e,X.clearBufferiv(X.COLOR,0,b))}else oe|=X.COLOR_BUFFER_BIT}$&&(oe|=X.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ce&&(oe|=X.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),oe!==0&&X.clear(oe)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(L){L.setRenderer(this),E=L},this.dispose=function(){t.removeEventListener("webglcontextlost",ut,!1),t.removeEventListener("webglcontextrestored",it,!1),t.removeEventListener("webglcontextcreationerror",Vt,!1),Le.dispose(),pe.dispose(),te.dispose(),ee.dispose(),ie.dispose(),Y.dispose(),Ee.dispose(),le.dispose(),ue.dispose(),Ne.dispose(),Ne.removeEventListener("sessionstart",Tn),Ne.removeEventListener("sessionend",kn),An.stop()};function ut(L){L.preventDefault(),Oa("WebGLRenderer: Context Lost."),A=!0}function it(){Oa("WebGLRenderer: Context Restored."),A=!1;let L=q.autoReset,$=we.enabled,ce=we.autoUpdate,oe=we.needsUpdate,ae=we.type;Re(),q.autoReset=L,we.enabled=$,we.autoUpdate=ce,we.needsUpdate=oe,we.type=ae}function Vt(L){ot("WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function Zt(L){let $=L.target;$.removeEventListener("dispose",Zt),Dt($)}function Dt(L){jt(L),ee.remove(L)}function jt(L){let $=ee.get(L).programs;$!==void 0&&($.forEach(function(ce){ue.releaseProgram(ce)}),L.isShaderMaterial&&ue.releaseShaderCache(L))}this.renderBufferDirect=function(L,$,ce,oe,ae,Oe){$===null&&($=We);let Ge=ae.isMesh&&ae.matrixWorld.determinantAffine()<0,Ue=F2(L,$,ce,oe,ae);R.setMaterial(oe,Ge);let $e=ce.index,Qe=1;if(oe.wireframe===!0){if($e=K.getWireframeAttribute(ce),$e===void 0)return;Qe=2}let pt=ce.drawRange,gt=ce.attributes.position,et=pt.start*Qe,Nt=(pt.start+pt.count)*Qe;Oe!==null&&(et=Math.max(et,Oe.start*Qe),Nt=Math.min(Nt,(Oe.start+Oe.count)*Qe)),$e!==null?(et=Math.max(et,0),Nt=Math.min(Nt,$e.count)):gt!=null&&(et=Math.max(et,0),Nt=Math.min(Nt,gt.count));let sn=Nt-et;if(sn<0||sn===1/0)return;Ee.setup(ae,oe,Ue,ce,$e);let en,Ut=xe;if($e!==null&&(en=re.get($e),Ut=se,Ut.setIndex(en)),ae.isMesh)oe.wireframe===!0?(R.setLineWidth(oe.wireframeLinewidth*nt()),Ut.setMode(X.LINES)):Ut.setMode(X.TRIANGLES);else if(ae.isLine){let En=oe.linewidth;En===void 0&&(En=1),R.setLineWidth(En*nt()),ae.isLineSegments?Ut.setMode(X.LINES):ae.isLineLoop?Ut.setMode(X.LINE_LOOP):Ut.setMode(X.LINE_STRIP)}else ae.isPoints?Ut.setMode(X.POINTS):ae.isSprite&&Ut.setMode(X.TRIANGLES);if(ae.isBatchedMesh)if(Ye.get("WEBGL_multi_draw"))Ut.renderMultiDraw(ae._multiDrawStarts,ae._multiDrawCounts,ae._multiDrawCount);else{let En=ae._multiDrawStarts,Ve=ae._multiDrawCounts,ri=ae._multiDrawCount,Tt=$e?re.get($e).bytesPerElement:1,_i=ee.get(oe).currentProgram.getUniforms();for(let qi=0;qi<ri;qi++)_i.setValue(X,"_gl_DrawID",qi),Ut.render(En[qi]/Tt,Ve[qi])}else if(ae.isInstancedMesh)Ut.renderInstances(et,sn,ae.count);else if(ce.isInstancedBufferGeometry){let En=ce._maxInstanceCount!==void 0?ce._maxInstanceCount:1/0,Ve=Math.min(ce.instanceCount,En);Ut.renderInstances(et,sn,Ve)}else Ut.render(et,sn)};function wn(L,$,ce){L.transparent===!0&&L.side===Mt&&L.forceSinglePass===!1?(L.side=zn,L.needsUpdate=!0,xs(L,$,ce),L.side=Fi,L.needsUpdate=!0,xs(L,$,ce),L.side=Mt):xs(L,$,ce)}this.compile=function(L,$,ce=null){ce===null&&(ce=L),M=te.get(ce),M.init($),y.push(M),ce.traverseVisible(function(ae){ae.isLight&&ae.layers.test($.layers)&&(M.pushLight(ae),ae.castShadow&&M.pushShadow(ae))}),L!==ce&&L.traverseVisible(function(ae){ae.isLight&&ae.layers.test($.layers)&&(M.pushLight(ae),ae.castShadow&&M.pushShadow(ae))}),M.setupLights();let oe=new Set;return L.traverse(function(ae){if(!(ae.isMesh||ae.isPoints||ae.isLine||ae.isSprite))return;let Oe=ae.material;if(Oe)if(Array.isArray(Oe))for(let Ge=0;Ge<Oe.length;Ge++){let Ue=Oe[Ge];wn(Ue,ce,ae),oe.add(Ue)}else wn(Oe,ce,ae),oe.add(Oe)}),M=y.pop(),oe},this.compileAsync=function(L,$,ce=null){let oe=this.compile(L,$,ce);return new Promise(ae=>{function Oe(){if(oe.forEach(function(Ge){ee.get(Ge).currentProgram.isReady()&&oe.delete(Ge)}),oe.size===0){ae(L);return}setTimeout(Oe,10)}Ye.get("KHR_parallel_shader_compile")!==null?Oe():setTimeout(Oe,10)})};let _n=null;function rn(L){_n&&_n(L)}function Tn(){An.stop()}function kn(){An.start()}let An=new l1;An.setAnimationLoop(rn),typeof self<"u"&&An.setContext(self),this.setAnimationLoop=function(L){_n=L,Ne.setAnimationLoop(L),L===null?An.stop():An.start()},Ne.addEventListener("sessionstart",Tn),Ne.addEventListener("sessionend",kn),this.render=function(L,$){if($!==void 0&&$.isCamera!==!0){ot("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;E!==null&&E.renderStart(L,$);let ce=Ne.enabled===!0&&Ne.isPresenting===!0,oe=_!==null&&(V===null||ce)&&_.begin(C,V);if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),Ne.enabled===!0&&Ne.isPresenting===!0&&(_===null||_.isCompositing()===!1)&&(Ne.cameraAutoUpdate===!0&&Ne.updateCamera($),$=Ne.getCamera()),L.isScene===!0&&L.onBeforeRender(C,L,$,V),M=te.get(L,y.length),M.init($),M.state.textureUnits=B.getTextureUnits(),y.push(M),rt.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),Fe.setFromProjectionMatrix(rt,Di,$.reversedDepth),Ke=this.localClippingEnabled,Be=me.init(this.clippingPlanes,Ke),T=pe.get(L,S.length),T.init(),S.push(T),Ne.enabled===!0&&Ne.isPresenting===!0){let Ge=C.xr.getDepthSensingMesh();Ge!==null&&vi(Ge,$,-1/0,C.sortObjects)}vi(L,$,0,C.sortObjects),T.finish(),C.sortObjects===!0&&T.sort(be,he,$.reversedDepth),Ze=Ne.enabled===!1||Ne.isPresenting===!1||Ne.hasDepthSensing()===!1,Ze&&Le.addToRenderList(T,L),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),Be===!0&&me.beginShadows();let ae=M.state.shadowsArray;if(we.render(ae,L,$),Be===!0&&me.endShadows(),(oe&&_.hasRenderPass())===!1){let Ge=T.opaque,Ue=T.transmissive;if(M.setupLights(),$.isArrayCamera){let $e=$.cameras;if(Ue.length>0)for(let Qe=0,pt=$e.length;Qe<pt;Qe++){let gt=$e[Qe];Ci(Ge,Ue,L,gt)}Ze&&Le.render(L);for(let Qe=0,pt=$e.length;Qe<pt;Qe++){let gt=$e[Qe];Hr(T,L,gt,gt.viewport)}}else Ue.length>0&&Ci(Ge,Ue,L,$),Ze&&Le.render(L),Hr(T,L,$)}V!==null&&U===0&&(B.updateMultisampleRenderTarget(V),B.updateRenderTargetMipmap(V)),oe&&_.end(C),L.isScene===!0&&L.onAfterRender(C,L,$),Ee.resetDefaultState(),W=-1,G=null,y.pop(),y.length>0?(M=y[y.length-1],B.setTextureUnits(M.state.textureUnits),Be===!0&&me.setGlobalState(C.clippingPlanes,M.state.camera)):M=null,S.pop(),S.length>0?T=S[S.length-1]:T=null,E!==null&&E.renderEnd()};function vi(L,$,ce,oe){if(L.visible===!1)return;if(L.layers.test($.layers)){if(L.isGroup)ce=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update($);else if(L.isLightProbeGrid)M.pushLightProbeGrid(L);else if(L.isLight)M.pushLight(L),L.castShadow&&M.pushShadow(L);else if(L.isSprite){if(!L.frustumCulled||Fe.intersectsSprite(L)){oe&&Ie.setFromMatrixPosition(L.matrixWorld).applyMatrix4(rt);let Ge=Y.update(L),Ue=L.material;Ue.visible&&T.push(L,Ge,Ue,ce,Ie.z,null)}}else if((L.isMesh||L.isLine||L.isPoints)&&(!L.frustumCulled||Fe.intersectsObject(L))){let Ge=Y.update(L),Ue=L.material;if(oe&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),Ie.copy(L.boundingSphere.center)):(Ge.boundingSphere===null&&Ge.computeBoundingSphere(),Ie.copy(Ge.boundingSphere.center)),Ie.applyMatrix4(L.matrixWorld).applyMatrix4(rt)),Array.isArray(Ue)){let $e=Ge.groups;for(let Qe=0,pt=$e.length;Qe<pt;Qe++){let gt=$e[Qe],et=Ue[gt.materialIndex];et&&et.visible&&T.push(L,Ge,et,ce,Ie.z,gt)}}else Ue.visible&&T.push(L,Ge,Ue,ce,Ie.z,null)}}let Oe=L.children;for(let Ge=0,Ue=Oe.length;Ge<Ue;Ge++)vi(Oe[Ge],$,ce,oe)}function Hr(L,$,ce,oe){let{opaque:ae,transmissive:Oe,transparent:Ge}=L;M.setupLightsView(ce),Be===!0&&me.setGlobalState(C.clippingPlanes,ce),oe&&R.viewport(O.copy(oe)),ae.length>0&&oo(ae,$,ce),Oe.length>0&&oo(Oe,$,ce),Ge.length>0&&oo(Ge,$,ce),R.buffers.depth.setTest(!0),R.buffers.depth.setMask(!0),R.buffers.color.setMask(!0),R.setPolygonOffset(!1)}function Ci(L,$,ce,oe){if((ce.isScene===!0?ce.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[oe.id]===void 0){let et=Ye.has("EXT_color_buffer_half_float")||Ye.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[oe.id]=new Pn(1,1,{generateMipmaps:!0,type:et?Mi:Ln,minFilter:hi,samples:Math.max(4,D.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:xt.workingColorSpace})}let Oe=M.state.transmissionRenderTarget[oe.id],Ge=oe.viewport||O;Oe.setSize(Ge.z*C.transmissionResolutionScale,Ge.w*C.transmissionResolutionScale);let Ue=C.getRenderTarget(),$e=C.getActiveCubeFace(),Qe=C.getActiveMipmapLevel();C.setRenderTarget(Oe),C.getClearColor(ye),fe=C.getClearAlpha(),fe<1&&C.setClearColor(16777215,.5),C.clear(),Ze&&Le.render(ce);let pt=C.toneMapping;C.toneMapping=zi;let gt=oe.viewport;if(oe.viewport!==void 0&&(oe.viewport=void 0),M.setupLightsView(oe),Be===!0&&me.setGlobalState(C.clippingPlanes,oe),oo(L,ce,oe),B.updateMultisampleRenderTarget(Oe),B.updateRenderTargetMipmap(Oe),Ye.has("WEBGL_multisampled_render_to_texture")===!1){let et=!1;for(let Nt=0,sn=$.length;Nt<sn;Nt++){let en=$[Nt],{object:Ut,geometry:En,material:Ve,group:ri}=en;if(Ve.side===Mt&&Ut.layers.test(oe.layers)){let Tt=Ve.side;Ve.side=zn,Ve.needsUpdate=!0,ao(Ut,ce,oe,En,Ve,ri),Ve.side=Tt,Ve.needsUpdate=!0,et=!0}}et===!0&&(B.updateMultisampleRenderTarget(Oe),B.updateRenderTargetMipmap(Oe))}C.setRenderTarget(Ue,$e,Qe),C.setClearColor(ye,fe),gt!==void 0&&(oe.viewport=gt),C.toneMapping=pt}function oo(L,$,ce){let oe=$.isScene===!0?$.overrideMaterial:null;for(let ae=0,Oe=L.length;ae<Oe;ae++){let Ge=L[ae],{object:Ue,geometry:$e,group:Qe}=Ge,pt=Ge.material;pt.allowOverride===!0&&oe!==null&&(pt=oe),Ue.layers.test(ce.layers)&&ao(Ue,$,ce,$e,pt,Qe)}}function ao(L,$,ce,oe,ae,Oe){L.onBeforeRender(C,$,ce,oe,ae,Oe),L.modelViewMatrix.multiplyMatrices(ce.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),ae.onBeforeRender(C,$,ce,oe,L,Oe),ae.transparent===!0&&ae.side===Mt&&ae.forceSinglePass===!1?(ae.side=zn,ae.needsUpdate=!0,C.renderBufferDirect(ce,$,oe,ae,L,Oe),ae.side=Fi,ae.needsUpdate=!0,C.renderBufferDirect(ce,$,oe,ae,L,Oe),ae.side=Mt):C.renderBufferDirect(ce,$,oe,ae,L,Oe),L.onAfterRender(C,$,ce,oe,ae,Oe)}function xs(L,$,ce){$.isScene!==!0&&($=We);let oe=ee.get(L),ae=M.state.lights,Oe=M.state.shadowsArray,Ge=ae.state.version,Ue=ue.getParameters(L,ae.state,Oe,$,ce,M.state.lightProbeGridArray),$e=ue.getProgramCacheKey(Ue),Qe=oe.programs;oe.environment=L.isMeshStandardMaterial||L.isMeshLambertMaterial||L.isMeshPhongMaterial?$.environment:null,oe.fog=$.fog;let pt=L.isMeshStandardMaterial||L.isMeshLambertMaterial&&!L.envMap||L.isMeshPhongMaterial&&!L.envMap;oe.envMap=ie.get(L.envMap||oe.environment,pt),oe.envMapRotation=oe.environment!==null&&L.envMap===null?$.environmentRotation:L.envMapRotation,Qe===void 0&&(L.addEventListener("dispose",Zt),Qe=new Map,oe.programs=Qe);let gt=Qe.get($e);if(gt!==void 0){if(oe.currentProgram===gt&&oe.lightsStateVersion===Ge)return Yl(L,Ue),gt}else Ue.uniforms=ue.getUniforms(L),E!==null&&L.isNodeMaterial&&E.build(L,ce,Ue),L.onBeforeCompile(Ue,C),gt=ue.acquireProgram(Ue,$e),Qe.set($e,gt),oe.uniforms=Ue.uniforms;let et=oe.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(et.clippingPlanes=me.uniform),Yl(L,Ue),oe.needsLights=U2(L),oe.lightsStateVersion=Ge,oe.needsLights&&(et.ambientLightColor.value=ae.state.ambient,et.lightProbe.value=ae.state.probe,et.directionalLights.value=ae.state.directional,et.directionalLightShadows.value=ae.state.directionalShadow,et.spotLights.value=ae.state.spot,et.spotLightShadows.value=ae.state.spotShadow,et.rectAreaLights.value=ae.state.rectArea,et.ltc_1.value=ae.state.rectAreaLTC1,et.ltc_2.value=ae.state.rectAreaLTC2,et.pointLights.value=ae.state.point,et.pointLightShadows.value=ae.state.pointShadow,et.hemisphereLights.value=ae.state.hemi,et.directionalShadowMatrix.value=ae.state.directionalShadowMatrix,et.spotLightMatrix.value=ae.state.spotLightMatrix,et.spotLightMap.value=ae.state.spotLightMap,et.pointShadowMatrix.value=ae.state.pointShadowMatrix),oe.lightProbeGrid=M.state.lightProbeGridArray.length>0,oe.currentProgram=gt,oe.uniformsList=null,gt}function Ta(L){if(L.uniformsList===null){let $=L.currentProgram.getUniforms();L.uniformsList=Yo.seqWithValue($.seq,L.uniforms)}return L.uniformsList}function Yl(L,$){let ce=ee.get(L);ce.outputColorSpace=$.outputColorSpace,ce.batching=$.batching,ce.batchingColor=$.batchingColor,ce.instancing=$.instancing,ce.instancingColor=$.instancingColor,ce.instancingMorph=$.instancingMorph,ce.skinning=$.skinning,ce.morphTargets=$.morphTargets,ce.morphNormals=$.morphNormals,ce.morphColors=$.morphColors,ce.morphTargetsCount=$.morphTargetsCount,ce.numClippingPlanes=$.numClippingPlanes,ce.numIntersection=$.numClipIntersection,ce.vertexAlphas=$.vertexAlphas,ce.vertexTangents=$.vertexTangents,ce.toneMapping=$.toneMapping}function Yh(L,$){if(L.length===0)return null;if(L.length===1)return L[0].texture!==null?L[0]:null;v.setFromMatrixPosition($.matrixWorld);for(let ce=0,oe=L.length;ce<oe;ce++){let ae=L[ce];if(ae.texture!==null&&ae.boundingBox.containsPoint(v))return ae}return null}function F2(L,$,ce,oe,ae){$.isScene!==!0&&($=We),B.resetTextureUnits();let Oe=$.fog,Ge=oe.isMeshStandardMaterial||oe.isMeshLambertMaterial||oe.isMeshPhongMaterial?$.environment:null,Ue=V===null?C.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:xt.workingColorSpace,$e=oe.isMeshStandardMaterial||oe.isMeshLambertMaterial&&!oe.envMap||oe.isMeshPhongMaterial&&!oe.envMap,Qe=ie.get(oe.envMap||Ge,$e),pt=oe.vertexColors===!0&&!!ce.attributes.color&&ce.attributes.color.itemSize===4,gt=!!ce.attributes.tangent&&(!!oe.normalMap||oe.anisotropy>0),et=!!ce.morphAttributes.position,Nt=!!ce.morphAttributes.normal,sn=!!ce.morphAttributes.color,en=zi;oe.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(en=C.toneMapping);let Ut=ce.morphAttributes.position||ce.morphAttributes.normal||ce.morphAttributes.color,En=Ut!==void 0?Ut.length:0,Ve=ee.get(oe),ri=M.state.lights;if(Be===!0&&(Ke===!0||L!==G)){let Gt=L===G&&oe.id===W;me.setState(oe,L,Gt)}let Tt=!1;oe.version===Ve.__version?(Ve.needsLights&&Ve.lightsStateVersion!==ri.state.version||Ve.outputColorSpace!==Ue||ae.isBatchedMesh&&Ve.batching===!1||!ae.isBatchedMesh&&Ve.batching===!0||ae.isBatchedMesh&&Ve.batchingColor===!0&&ae.colorTexture===null||ae.isBatchedMesh&&Ve.batchingColor===!1&&ae.colorTexture!==null||ae.isInstancedMesh&&Ve.instancing===!1||!ae.isInstancedMesh&&Ve.instancing===!0||ae.isSkinnedMesh&&Ve.skinning===!1||!ae.isSkinnedMesh&&Ve.skinning===!0||ae.isInstancedMesh&&Ve.instancingColor===!0&&ae.instanceColor===null||ae.isInstancedMesh&&Ve.instancingColor===!1&&ae.instanceColor!==null||ae.isInstancedMesh&&Ve.instancingMorph===!0&&ae.morphTexture===null||ae.isInstancedMesh&&Ve.instancingMorph===!1&&ae.morphTexture!==null||Ve.envMap!==Qe||oe.fog===!0&&Ve.fog!==Oe||Ve.numClippingPlanes!==void 0&&(Ve.numClippingPlanes!==me.numPlanes||Ve.numIntersection!==me.numIntersection)||Ve.vertexAlphas!==pt||Ve.vertexTangents!==gt||Ve.morphTargets!==et||Ve.morphNormals!==Nt||Ve.morphColors!==sn||Ve.toneMapping!==en||Ve.morphTargetsCount!==En||!!Ve.lightProbeGrid!=M.state.lightProbeGridArray.length>0)&&(Tt=!0):(Tt=!0,Ve.__version=oe.version);let _i=Ve.currentProgram;Tt===!0&&(_i=xs(oe,$,ae),E&&oe.isNodeMaterial&&E.onUpdateProgram(oe,_i,Ve));let qi=!1,Wr=!1,lo=!1,Ot=_i.getUniforms(),on=Ve.uniforms;if(R.useProgram(_i.program)&&(qi=!0,Wr=!0,lo=!0),oe.id!==W&&(W=oe.id,Wr=!0),Ve.needsLights){let Gt=Yh(M.state.lightProbeGridArray,ae);Ve.lightProbeGrid!==Gt&&(Ve.lightProbeGrid=Gt,Wr=!0)}if(qi||G!==L){R.buffers.depth.getReversed()&&L.reversedDepth!==!0&&(L._reversedDepth=!0,L.updateProjectionMatrix()),Ot.setValue(X,"projectionMatrix",L.projectionMatrix),Ot.setValue(X,"viewMatrix",L.matrixWorldInverse);let Kr=Ot.map.cameraPosition;Kr!==void 0&&Kr.setValue(X,De.setFromMatrixPosition(L.matrixWorld)),D.logarithmicDepthBuffer&&Ot.setValue(X,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(oe.isMeshPhongMaterial||oe.isMeshToonMaterial||oe.isMeshLambertMaterial||oe.isMeshBasicMaterial||oe.isMeshStandardMaterial||oe.isShaderMaterial)&&Ot.setValue(X,"isOrthographic",L.isOrthographicCamera===!0),G!==L&&(G=L,Wr=!0,lo=!0)}if(Ve.needsLights&&(ri.state.directionalShadowMap.length>0&&Ot.setValue(X,"directionalShadowMap",ri.state.directionalShadowMap,B),ri.state.spotShadowMap.length>0&&Ot.setValue(X,"spotShadowMap",ri.state.spotShadowMap,B),ri.state.pointShadowMap.length>0&&Ot.setValue(X,"pointShadowMap",ri.state.pointShadowMap,B)),ae.isSkinnedMesh){Ot.setOptional(X,ae,"bindMatrix"),Ot.setOptional(X,ae,"bindMatrixInverse");let Gt=ae.skeleton;Gt&&(Gt.boneTexture===null&&Gt.computeBoneTexture(),Ot.setValue(X,"boneTexture",Gt.boneTexture,B))}ae.isBatchedMesh&&(Ot.setOptional(X,ae,"batchingTexture"),Ot.setValue(X,"batchingTexture",ae._matricesTexture,B),Ot.setOptional(X,ae,"batchingIdTexture"),Ot.setValue(X,"batchingIdTexture",ae._indirectTexture,B),Ot.setOptional(X,ae,"batchingColorTexture"),ae._colorsTexture!==null&&Ot.setValue(X,"batchingColorTexture",ae._colorsTexture,B));let Xr=ce.morphAttributes;if((Xr.position!==void 0||Xr.normal!==void 0||Xr.color!==void 0)&&H.update(ae,ce,_i),(Wr||Ve.receiveShadow!==ae.receiveShadow)&&(Ve.receiveShadow=ae.receiveShadow,Ot.setValue(X,"receiveShadow",ae.receiveShadow)),(oe.isMeshStandardMaterial||oe.isMeshLambertMaterial||oe.isMeshPhongMaterial)&&oe.envMap===null&&$.environment!==null&&(on.envMapIntensity.value=$.environmentIntensity),on.dfgLUT!==void 0&&(on.dfgLUT.value=RM()),Wr){if(Ot.setValue(X,"toneMappingExposure",C.toneMappingExposure),Ve.needsLights&&k2(on,lo),Oe&&oe.fog===!0&&de.refreshFogUniforms(on,Oe),de.refreshMaterialUniforms(on,oe,Q,ne,M.state.transmissionRenderTarget[L.id]),Ve.needsLights&&Ve.lightProbeGrid){let Gt=Ve.lightProbeGrid;on.probesSH.value=Gt.texture,on.probesMin.value.copy(Gt.boundingBox.min),on.probesMax.value.copy(Gt.boundingBox.max),on.probesResolution.value.copy(Gt.resolution)}Yo.upload(X,Ta(Ve),on,B)}if(oe.isShaderMaterial&&oe.uniformsNeedUpdate===!0&&(Yo.upload(X,Ta(Ve),on,B),oe.uniformsNeedUpdate=!1),oe.isSpriteMaterial&&Ot.setValue(X,"center",ae.center),Ot.setValue(X,"modelViewMatrix",ae.modelViewMatrix),Ot.setValue(X,"normalMatrix",ae.normalMatrix),Ot.setValue(X,"modelMatrix",ae.matrixWorld),oe.uniformsGroups!==void 0){let Gt=oe.uniformsGroups;for(let Kr=0,co=Gt.length;Kr<co;Kr++){let pm=Gt[Kr];le.update(pm,_i),le.bind(pm,_i)}}return _i}function k2(L,$){L.ambientLightColor.needsUpdate=$,L.lightProbe.needsUpdate=$,L.directionalLights.needsUpdate=$,L.directionalLightShadows.needsUpdate=$,L.pointLights.needsUpdate=$,L.pointLightShadows.needsUpdate=$,L.spotLights.needsUpdate=$,L.spotLightShadows.needsUpdate=$,L.rectAreaLights.needsUpdate=$,L.hemisphereLights.needsUpdate=$}function U2(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return V},this.setRenderTargetTextures=function(L,$,ce){let oe=ee.get(L);oe.__autoAllocateDepthBuffer=L.resolveDepthBuffer===!1,oe.__autoAllocateDepthBuffer===!1&&(oe.__useRenderToTexture=!1),ee.get(L.texture).__webglTexture=$,ee.get(L.depthTexture).__webglTexture=oe.__autoAllocateDepthBuffer?void 0:ce,oe.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(L,$){let ce=ee.get(L);ce.__webglFramebuffer=$,ce.__useDefaultFramebuffer=$===void 0},this.setRenderTarget=function(L,$=0,ce=0){V=L,k=$,U=ce;let oe=null,ae=!1,Oe=!1;if(L){let Ue=ee.get(L);if(Ue.__useDefaultFramebuffer!==void 0){R.bindFramebuffer(X.FRAMEBUFFER,Ue.__webglFramebuffer),O.copy(L.viewport),Z.copy(L.scissor),_e=L.scissorTest,R.viewport(O),R.scissor(Z),R.setScissorTest(_e),W=-1;return}else if(Ue.__webglFramebuffer===void 0)B.setupRenderTarget(L);else if(Ue.__hasExternalTextures)B.rebindTextures(L,ee.get(L.texture).__webglTexture,ee.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){let pt=L.depthTexture;if(Ue.__boundDepthTexture!==pt){if(pt!==null&&ee.has(pt)&&(L.width!==pt.image.width||L.height!==pt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");B.setupDepthRenderbuffer(L)}}let $e=L.texture;($e.isData3DTexture||$e.isDataArrayTexture||$e.isCompressedArrayTexture)&&(Oe=!0);let Qe=ee.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(Qe[$])?oe=Qe[$][ce]:oe=Qe[$],ae=!0):L.samples>0&&B.useMultisampledRTT(L)===!1?oe=ee.get(L).__webglMultisampledFramebuffer:Array.isArray(Qe)?oe=Qe[ce]:oe=Qe,O.copy(L.viewport),Z.copy(L.scissor),_e=L.scissorTest}else O.copy(ve).multiplyScalar(Q).floor(),Z.copy(Ae).multiplyScalar(Q).floor(),_e=Se;if(ce!==0&&(oe=P),R.bindFramebuffer(X.FRAMEBUFFER,oe)&&R.drawBuffers(L,oe),R.viewport(O),R.scissor(Z),R.setScissorTest(_e),ae){let Ue=ee.get(L.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_CUBE_MAP_POSITIVE_X+$,Ue.__webglTexture,ce)}else if(Oe){let Ue=$;for(let $e=0;$e<L.textures.length;$e++){let Qe=ee.get(L.textures[$e]);X.framebufferTextureLayer(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0+$e,Qe.__webglTexture,ce,Ue)}}else if(L!==null&&ce!==0){let Ue=ee.get(L.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,Ue.__webglTexture,ce)}W=-1},this.readRenderTargetPixels=function(L,$,ce,oe,ae,Oe,Ge,Ue=0){if(!(L&&L.isWebGLRenderTarget)){ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let $e=ee.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Ge!==void 0&&($e=$e[Ge]),$e){R.bindFramebuffer(X.FRAMEBUFFER,$e);try{let Qe=L.textures[Ue],pt=Qe.format,gt=Qe.type;if(L.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+Ue),!D.textureFormatReadable(pt)){ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!D.textureTypeReadable(gt)){ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}$>=0&&$<=L.width-oe&&ce>=0&&ce<=L.height-ae&&X.readPixels($,ce,oe,ae,Te.convert(pt),Te.convert(gt),Oe)}finally{let Qe=V!==null?ee.get(V).__webglFramebuffer:null;R.bindFramebuffer(X.FRAMEBUFFER,Qe)}}},this.readRenderTargetPixelsAsync=async function(L,$,ce,oe,ae,Oe,Ge,Ue=0){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let $e=ee.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Ge!==void 0&&($e=$e[Ge]),$e)if($>=0&&$<=L.width-oe&&ce>=0&&ce<=L.height-ae){R.bindFramebuffer(X.FRAMEBUFFER,$e);let Qe=L.textures[Ue],pt=Qe.format,gt=Qe.type;if(L.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+Ue),!D.textureFormatReadable(pt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!D.textureTypeReadable(gt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let et=X.createBuffer();X.bindBuffer(X.PIXEL_PACK_BUFFER,et),X.bufferData(X.PIXEL_PACK_BUFFER,Oe.byteLength,X.STREAM_READ),X.readPixels($,ce,oe,ae,Te.convert(pt),Te.convert(gt),0);let Nt=V!==null?ee.get(V).__webglFramebuffer:null;R.bindFramebuffer(X.FRAMEBUFFER,Nt);let sn=X.fenceSync(X.SYNC_GPU_COMMANDS_COMPLETE,0);return X.flush(),await F0(X,sn,4),X.bindBuffer(X.PIXEL_PACK_BUFFER,et),X.getBufferSubData(X.PIXEL_PACK_BUFFER,0,Oe),X.deleteBuffer(et),X.deleteSync(sn),Oe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(L,$=null,ce=0){let oe=Math.pow(2,-ce),ae=Math.floor(L.image.width*oe),Oe=Math.floor(L.image.height*oe),Ge=$!==null?$.x:0,Ue=$!==null?$.y:0;B.setTexture2D(L,0),X.copyTexSubImage2D(X.TEXTURE_2D,ce,0,0,Ge,Ue,ae,Oe),R.unbindTexture()},this.copyTextureToTexture=function(L,$,ce=null,oe=null,ae=0,Oe=0){let Ge,Ue,$e,Qe,pt,gt,et,Nt,sn,en=L.isCompressedTexture?L.mipmaps[Oe]:L.image;if(ce!==null)Ge=ce.max.x-ce.min.x,Ue=ce.max.y-ce.min.y,$e=ce.isBox3?ce.max.z-ce.min.z:1,Qe=ce.min.x,pt=ce.min.y,gt=ce.isBox3?ce.min.z:0;else{let on=Math.pow(2,-ae);Ge=Math.floor(en.width*on),Ue=Math.floor(en.height*on),L.isDataArrayTexture?$e=en.depth:L.isData3DTexture?$e=Math.floor(en.depth*on):$e=1,Qe=0,pt=0,gt=0}oe!==null?(et=oe.x,Nt=oe.y,sn=oe.z):(et=0,Nt=0,sn=0);let Ut=Te.convert($.format),En=Te.convert($.type),Ve;$.isData3DTexture?(B.setTexture3D($,0),Ve=X.TEXTURE_3D):$.isDataArrayTexture||$.isCompressedArrayTexture?(B.setTexture2DArray($,0),Ve=X.TEXTURE_2D_ARRAY):(B.setTexture2D($,0),Ve=X.TEXTURE_2D),R.activeTexture(X.TEXTURE0),R.pixelStorei(X.UNPACK_FLIP_Y_WEBGL,$.flipY),R.pixelStorei(X.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),R.pixelStorei(X.UNPACK_ALIGNMENT,$.unpackAlignment);let ri=R.getParameter(X.UNPACK_ROW_LENGTH),Tt=R.getParameter(X.UNPACK_IMAGE_HEIGHT),_i=R.getParameter(X.UNPACK_SKIP_PIXELS),qi=R.getParameter(X.UNPACK_SKIP_ROWS),Wr=R.getParameter(X.UNPACK_SKIP_IMAGES);R.pixelStorei(X.UNPACK_ROW_LENGTH,en.width),R.pixelStorei(X.UNPACK_IMAGE_HEIGHT,en.height),R.pixelStorei(X.UNPACK_SKIP_PIXELS,Qe),R.pixelStorei(X.UNPACK_SKIP_ROWS,pt),R.pixelStorei(X.UNPACK_SKIP_IMAGES,gt);let lo=L.isDataArrayTexture||L.isData3DTexture,Ot=$.isDataArrayTexture||$.isData3DTexture;if(L.isDepthTexture){let on=ee.get(L),Xr=ee.get($),Gt=ee.get(on.__renderTarget),Kr=ee.get(Xr.__renderTarget);R.bindFramebuffer(X.READ_FRAMEBUFFER,Gt.__webglFramebuffer),R.bindFramebuffer(X.DRAW_FRAMEBUFFER,Kr.__webglFramebuffer);for(let co=0;co<$e;co++)lo&&(X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,ee.get(L).__webglTexture,ae,gt+co),X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,ee.get($).__webglTexture,Oe,sn+co)),X.blitFramebuffer(Qe,pt,Ge,Ue,et,Nt,Ge,Ue,X.DEPTH_BUFFER_BIT,X.NEAREST);R.bindFramebuffer(X.READ_FRAMEBUFFER,null),R.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else if(ae!==0||L.isRenderTargetTexture||ee.has(L)){let on=ee.get(L),Xr=ee.get($);R.bindFramebuffer(X.READ_FRAMEBUFFER,N),R.bindFramebuffer(X.DRAW_FRAMEBUFFER,I);for(let Gt=0;Gt<$e;Gt++)lo?X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,on.__webglTexture,ae,gt+Gt):X.framebufferTexture2D(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,on.__webglTexture,ae),Ot?X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Xr.__webglTexture,Oe,sn+Gt):X.framebufferTexture2D(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,Xr.__webglTexture,Oe),ae!==0?X.blitFramebuffer(Qe,pt,Ge,Ue,et,Nt,Ge,Ue,X.COLOR_BUFFER_BIT,X.NEAREST):Ot?X.copyTexSubImage3D(Ve,Oe,et,Nt,sn+Gt,Qe,pt,Ge,Ue):X.copyTexSubImage2D(Ve,Oe,et,Nt,Qe,pt,Ge,Ue);R.bindFramebuffer(X.READ_FRAMEBUFFER,null),R.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else Ot?L.isDataTexture||L.isData3DTexture?X.texSubImage3D(Ve,Oe,et,Nt,sn,Ge,Ue,$e,Ut,En,en.data):$.isCompressedArrayTexture?X.compressedTexSubImage3D(Ve,Oe,et,Nt,sn,Ge,Ue,$e,Ut,en.data):X.texSubImage3D(Ve,Oe,et,Nt,sn,Ge,Ue,$e,Ut,En,en):L.isDataTexture?X.texSubImage2D(X.TEXTURE_2D,Oe,et,Nt,Ge,Ue,Ut,En,en.data):L.isCompressedTexture?X.compressedTexSubImage2D(X.TEXTURE_2D,Oe,et,Nt,en.width,en.height,Ut,en.data):X.texSubImage2D(X.TEXTURE_2D,Oe,et,Nt,Ge,Ue,Ut,En,en);R.pixelStorei(X.UNPACK_ROW_LENGTH,ri),R.pixelStorei(X.UNPACK_IMAGE_HEIGHT,Tt),R.pixelStorei(X.UNPACK_SKIP_PIXELS,_i),R.pixelStorei(X.UNPACK_SKIP_ROWS,qi),R.pixelStorei(X.UNPACK_SKIP_IMAGES,Wr),Oe===0&&$.generateMipmaps&&X.generateMipmap(Ve),R.unbindTexture()},this.initRenderTarget=function(L){ee.get(L).__webglFramebuffer===void 0&&B.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?B.setTextureCube(L,0):L.isData3DTexture?B.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?B.setTexture2DArray(L,0):B.setTexture2D(L,0),R.unbindTexture()},this.resetState=function(){k=0,U=0,V=null,R.reset(),Ee.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Di}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=xt._getDrawingBufferColorSpace(e),t.unpackColorSpace=xt._getUnpackColorSpace()}};var m1=[[-51,-13],[-18,-9],[0,-7],[19,-5],[97,36],[126,37],[336,-31],[365,-32],[467,37],[500,40],[624,-59],[658,-61],[817,-6],[823,-6],[900,-30],[905,-30],[1016,2.5],[1024,2.5],[1076,-12],[1081,-12],[1149,10],[1192,10],[1312,-52],[1345,-53],[1462,57],[1493,57],[1597,-58],[1624,-57],[1728,35],[1763,36],[1909,-35],[1920,-35],[2007,-5],[2017,-5],[2110,-36],[2120,-36],[2209,-8],[2217,-8],[2315,-34],[2325,-34],[2437,-7],[2453,-6],[2632,-55],[2673,-52],[2799,57],[2828,60],[2960,-49],[2992,-51],[3156,36],[3204,39],[3305,-56],[3326,-58],[3419,56],[3467,57],[3615,-22],[3622,-22],[3731,15],[3749,15],[3837,-12],[3851,-12],[3959,18.75],[3969,18.75],[4081,-10],[4094,-10],[4184,13],[4240,13],[4345,-32],[4480,17],[4650,24]],g1=[[-51,12],[0,32.4],[76,31.7],[143,23.4],[210,14.3],[279,8.4],[402,7.8],[457,12.4],[502,10.3],[571,7.6],[621,15.9],[703,24.2],[811,20.8],[923,11.9],[1020,9.3],[1133,7.8],[1228,5.3],[1291,7.1],[1378,6.1],[1456,6.6],[1525,6.8],[1596,8.4],[1673,8.4],[1766,15.2],[1870,20.3],[1965,20.6],[2061,15.2],[2169,12.4],[2275,12.45],[2411,11.5],[2494,9.1],[2613,7.5],[2740,6.1],[2904,7.2],[2964,14.9],[3044,12.4],[3165,5.7],[3300,4.7],[3381,5.85],[3457,13.3],[3540,16.4],[3642,21.8],[3758,19.1],[3894,12.45],[3998,11],[4116,16.5],[4200,20.9],[4330,4.8],[4650,2.1]];var mi=Math.PI,sr=Math.sin,Hs=Math.cos,J=Vn.clamp,Pe=Vn.lerp;function F(n,e,t){return t=J((t-n)/(e-n),0,1),t*t*(3-2*t)}var PM=307165;function x1(n){PM=n}function It(n,e){let t=(Math.imul(n,374761393)^Math.imul(e,668265263))>>>0,i=()=>(t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296);return{rng:i,rand:(r,s)=>Pe(r,s,i())}}function qu(n,e){let t=Math.imul(n,73856093)^Math.imul(e,19349663);return t=Math.imul(t^t>>>13,1274126177),((t^t>>>16)>>>0)/4294967296}function qe(n,e){let t=Math.floor(n),i=Math.floor(e),r=F(0,1,n-t),s=F(0,1,e-i);return 2*Pe(Pe(qu(t,i),qu(t+1,i),r),Pe(qu(t,i+1),qu(t+1,i+1),r),s)-1}function Pr(n,e){return .54*qe(n,e)+.26*qe(2.07*n+10,2.1*e)+.13*qe(4.31*n,4.23*e)+.07*qe(8.7*n,8.52*e)}var ft=4200,Vi=1.6,ju=16,fn=3.64,_l=Object.freeze(Array.from({length:ft/600},(n,e)=>(e+1)*600)),y1=m1;function IM(n){let t=J(n,0,1),i=Math.min(t,1-t),r=i/.184,s=i<.184?.184*r*r*r*(1-.5*r):i-.5*.184;return t<.5?s/(1-.184):1-s/(1-.184)}function v1(n,e){let t=0,i=n.length-1;for(;i-t>1;){let l=t+i>>1;e<=n[l][0]?i=l:t=l}let[r,s]=n[t],[o,a]=n[i];return Pe(s,a,n===y1?IM((e-r)/(o-r)):F(r,o,e))}function vl(n){return v1(y1,n)*mi/180}var LM=g1,Zu=(n,e,t,i,r)=>F(e,t,n)-F(i,r,n);function DM(n){return 0}function or(n){return .01*v1(LM,n)+.004*sr(n*.037+.25)+.003*Hs(n*.077)+.0015*sr(n*.173)+DM(n)}var jo=[],Gs=.25,Tf=-38,NM=ft+480,Yu=new z;for(let n=Tf;n<=NM;n+=Gs){let e=vl(n),t=(vl(n+1)-vl(n-1))*.5,i=1.35+3.2*(Zu(n,596,671,1166,1191)+F(3480,3610,n));jo.push({s:n,x:Yu.x,y:Yu.y,z:Yu.z,a:e,k:t,b:-J(t*i,-.056,.056),co:Hs(e),si:sr(e)}),Yu.addScaledVector(new z(sr(vl(n+Gs/2)),-or(n+Gs/2),-Hs(vl(n+Gs/2))),Gs)}var Sf=jo[-Tf/Gs],wf=[Sf.x,Sf.y,Sf.z];for(let n of jo)n.x-=wf[0],n.y-=wf[1],n.z-=wf[2];function Ce(n){let e=J((n-Tf)/Gs,0,jo.length-1.00001),t=e|0,i=jo[t],r=jo[t+1],s=e-t;if(s===0)return i;let o=Pe(i.a,r.a,s);return{s:n,x:Pe(i.x,r.x,s),y:Pe(i.y,r.y,s),z:Pe(i.z,r.z,s),a:o,k:Pe(i.k,r.k,s),b:Pe(i.b,r.b,s),co:Hs(o),si:sr(o)}}var WE=Math.floor(Ce(ft).y)-37;function gi(n,e){return n.y+n.b*e-.0026*e*e+.0045*sr(.91*n.s+.5*e)+.0022*sr(1.7*n.s-1.11*e)}function yt(n,e){return new z(n.x+n.co*e,gi(n,e),n.z+n.si*e)}var _1=null;function b1(n){_1=n}function gn(n,e){return _1(n,e)}function $u(n){let e=new z(n.si,-or(n.s),-n.co).normalize(),i=new z(n.co,n.b,n.si).normalize().clone().cross(e).normalize();return{along:e,normal:i,right:e.clone().cross(i).normalize()}}function Af(n,e){return 6.3*(.92+.135*Math.sin(.014*n.s+n.time*.22)+.081*Math.sin(.055*n.s-n.time*.74))*Math.cos(e-.32)}function M1(n,e,t,i){let r=Math.cos(n.angle),s=Math.sin(n.angle),o=n.u*r-n.v*s,a=n.u*s+n.v*r,l=Af(n,t),c=o-l,u=Math.hypot(c,a),h=n.balance&&!n.race?F(17.4,24.4,e):0,d=n.dragArea+.184*h;return .5*1.204/i*(n.dragArea*e*o-d*c*u)}var{abs:Ws,sin:bn,cos:Ir,exp:Gn,sign:T1,hypot:Pf,sqrt:Cf,max:Gi,min:Ef,atan2:Rf}=Math,S1=(n,e,t,i,r)=>J(n+(e?r/t:-r/i),0,1),A1=.3,FM=.18,kM=.32;function E1(){return{steerIntent:0,air:0,open:0,hand:0,reach:0,puck:0,handSide:-1,release:0,fall:null,loadPulse:0,peakSlip:0,regrip:0,bodyRoll:0,bodyRollRate:0,sway:0,dragArea:A1,stream:0,inflation:0,inflateRate:0,leftFill:0,rightFill:0,flutter:0,flutterRate:0,flowAngle:0,gesture:0,checkArmed:!1,tailSide:0,sideRate:0,tailLift:0,liftRate:0,tailFold:0,foldRate:0,tailTrail:0,trailRate:0,slideHold:0,slideAngle:0,brakeDown:!1,brush:0,brushWait:0,slideQueue:0,planting:!1,walkingBrake:!1}}function UM(n,e,t){let i=!!e.brake;!i||!e.check?n.walkingBrake=!1:n.speed<5.6&&(n.walkingBrake=!0),n.walkingBrake&&(n.slideQueue=0,e={...e,check:!1});let r=!!e.check&&n.speed>=5.6;r||!i&&(e.hand||e.air)||n.push?n.brush=n.brushWait=0:i&&!n.brakeDown&&(n.brush=(1-n.shoe)/2.9+.067,n.brushWait=.46),n.brakeDown=i,r&&n.shoe>=.18&&!n.held&&(n.slideQueue=.29);let s=n.slideQueue>0;s&&(n.slideQueue=n.shoe<.18||i&&!r?0:Math.max(0,n.slideQueue-t));let o=!r&&(i||n.brush>0);return o===i&&!s?e:{...e,brake:o,check:!!e.check||s}}function C1(n,e,t){e=UM(n,e,t);let i=!!e.hand&&!e.brake&&n.speed>1.3,r=n.held&&!!e.check,s=r||n.slideHold>.18||n.checkArmed&&e.check&&n.hand>0,o=s?n.side:T1(e.steer||Ce(n.s+3.7).k||n.lean||-1),a=n.hand===0?o:n.handSide,l=!s&&!!e.steer&&e.steer!==a;n.release=Gi(0,n.release-t),n.hand||(n.handSide=a);let c=i&&!l&&n.shoe<.19&&n.l*a<2.77&&n.open<.25;n.planting=c;let u=!!e.air&&!e.brake&&!e.check&&!n.release&&!i&&n.shoe<.19&&n.hand<.2;n.open=S1(n.open,u,.642,.46,t),n.air=F(0,1,n.open),n.hand=S1(n.hand,c,.43,.365,t),n.reach=F(.01,.89,n.hand),n.puck=F(.905,1,n.hand),n.gesture=n.handSide*n.reach,e.check&&i&&!n.held&&(n.checkArmed=!0),(!i||n.l*a>2.77)&&(n.checkArmed=!1);let h=n.checkArmed&&n.puck>.4;h&&(n.checkArmed=!1,n.release=.365),!i&&e.check&&!n.held&&!e.brake&&(n.release=.315);let d=e.brake&&(n.speed<5.6||n.shoe>.05),f=n.shoe<.18&&!d&&(r||!i&&!!e.check||h||n.release>0||!!e.check&&n.puck>.35),p=!!e.check&&f,x=n.slideHold<.18&&(!n.slideHold&&n.check<.08||Ws(n.slideAngle)<.14),m=!!e.brake&&x&&n.hand<.37&&n.air<.46;n.brush>0&&(m&&!f?n.brush=Gi(0,n.brush-t):(n.brushWait-=t)<=0&&(n.brush=0));let g=e.tuck&&!f&&!e.brake&&!i&&!u&&n.shoe<.18&&n.hand<.16&&n.air<.12?1:0;n.tuck=Pe(n.tuck,g,1-Gn(-(g?4.7:6.5)*t));let w=Pe(A1,FM,n.tuck);return n.dragArea=Pe(Pe(w,kM,n.reach),.668+.059*n.inflation,n.air)+.032*n.shoe,{steer:e.steer||0,check:f,sustain:p,brake:m,tuck:g}}function OM(n,e){let t=Af(n,n.heading-n.angle),i=n.u-t*Ir(n.angle),r=n.v+t*bn(n.angle),s=J(Pf(i,r)/32,0,1.3),o=s*s,a=J(n.turn,-2,2),l=1-.39*n.tuck,c=(n.leftFill-n.rightFill)*.026,u=bn(n.stream*1.524-1.6*n.flowAngle)+.47*bn(n.stream*2.82+.37),h=J(-r/18,-1,1)*o,d=n.fall?0:F(.6,6,n.speed),f=d*J(.068*h+.011*a-.0025*n.ay+c,-.101,.101),p=d*(o*.0126*u+.025*n.inflation-.0016*n.ax),x=d*(.019*s*bn(n.stream*1.921+.64)+.014*h+.32*n.tailSide+67e-5*n.ay-.11*n.tailLift),m=d*J(.012*i/30+.009*s*u-.077*Ws(h)-.033*n.reach-.024*n.check-.0022*Gi(0,-n.ax),-.115,.045);n.sideRate+=e*(114*(f-n.tailSide)-11.8*n.sideRate),n.liftRate+=e*(207*(l*p-n.tailLift)-12.3*n.liftRate),n.foldRate+=e*(514*(x-n.tailFold)-13.6*n.foldRate),n.trailRate+=e*(162*(m-n.tailTrail)-16.1*n.trailRate),n.tailSide=J(n.tailSide+e*n.sideRate,-.108,.108),n.tailLift=J(n.tailLift+e*n.liftRate,-.049,.064),n.tailFold=J(n.tailFold+e*n.foldRate,-.057,.057),n.tailTrail=J(n.tailTrail+e*n.trailRate,-.124,.054)}function If(n,e){let t=J(.54*n.ay/9.81+.46*n.lean,-.65,.65);n.bodyRollRate+=(222*(t-n.bodyRoll)-24.1*n.bodyRollRate)*e,n.bodyRoll+=n.bodyRollRate*e;let i=J(n.speed/12.4,0,1.66),r=n.fall?0:Rf(n.v,Gi(2,n.u));n.sway+=(r-n.sway)*(1-Gn(-19*e));let s=n.peakSlip;n.peakSlip=Gi(Ws(r),s*Gn(-3.17*e));let o=F(.019,.106,n.peakSlip-Ws(r))*F(.043,.106,s)*(n.fall?0:1);n.regrip+=(o-n.regrip)*(1-Gn(-(o>n.regrip?25:11)*e));let a=1+.09*bn(.84*n.distance+1.3*n.time)+.055*bn(n.time*6.4-.31*n.distance),l=i*a*(1+.19*n.air-.3*n.tuck);n.flutterRate+=(155*(l-n.flutter)-16.5*n.flutterRate)*e,n.flutter=J(n.flutter+e*n.flutterRate,0,1.95),n.flowAngle+=e*8.6*(J(r+.103*n.bodyRollRate,-.65,.65)-n.flowAngle);let c=n.speed*n.speed/88.36,u=(.095+.905*n.air)*(1-.84*n.tuck)*(1-.71*n.reach)*(n.fall?0:1),h=1.27*(1-Gn(-1.41*c*u))*a,d=J(h,0,1.21),f=n.inflation<d?241:144;n.inflateRate+=(f*(d-n.inflation)-17*n.inflateRate)*e,n.inflation=J(n.inflation+n.inflateRate*e,0,1.24);let p=J(.19*n.bodyRoll+n.flowAngle*.54,-.205,.205),x=n.stream;n.leftFill+=e*10.4*(n.inflation*(1-p+.126*bn(x*1.54)+.089*bn(x*2.67+.78))-n.leftFill),n.rightFill+=e*12.7*(n.inflation*(1+p+.106*bn(x*1.37+1.36)+.077*bn(x*2.92-.46))-n.rightFill),OM(n,e),n.stream+=e*(2.45+5.66*i+.58*a),n.loadPulse=Pe(n.loadPulse,J(n.ax/4.5,-.88,.75),1-Gn(-11*e))}function w1(n,e,t,i,r,s){let o=Ce(n.s),a=Ir(o.a),l=bn(o.a),c=or(n.s),u=t/Cf(1+c*c+o.b*o.b),h=n.x+e*u*(c*l-(o.b-.0052*n.l)*a),d=n.z+e*u*(-c*a-(o.b-.0052*n.l)*l),f=Gi(0,1-i*e/Gi(.001,Pf(h,d)));h*=f,d*=f;let p=h*l-d*a,x=h*a+d*l,m=n.l+e*x;Ws(m)>r&&m*x>0&&(x=-x*s,p*=1-.15*e,h=p*l+x*a,d=-p*a+x*l),n.s+=e*p/(Gi(.65,1-o.k*n.l)*Cf(1+c*c)),n.l=J(n.l+e*x,-Gi(r,Ws(n.l)),Gi(r,Ws(n.l))),n.x=h,n.z=d}function R1(n,e){if(n.fall)return;n.slideHold=0,n.slideAngle=0,n.held=!1,n.checkArmed=!1,n.release=0;let t=T1(n.l)||1,i=Ce(n.s),r=n.u*Ir(n.angle)-n.v*bn(n.angle),s=Gi(1,r),o=i.a-t*.115,a=.295+.447*n.air+.173*n.tuck-.109*n.reach,l=J(Cf(2*a/9.80665),.23,.46),c=bn(o)*s,u=-Ir(o)*s;n.fall={time:0,side:t,impact:e,touch:l,startS:n.s,startL:n.l,s:n.s,l:n.l,x:c-t*.94*i.co,z:u-t*.94*i.si,angle:n.angle,heading:n.heading,roll:n.roll,velocity:n.speed,orientation:o,board:{s:n.s,l:n.l,heading:n.heading,spin:-t*Ef(5.2,.95+e*.76),roll:n.roll,x:c*.92-t*Ef(4.5,e*.92)*i.co,z:u*.92-t*Ef(4.5,e*.92)*i.si}}}function P1(n,e,t,i){let r=n.fall,s=r.board;n.check*=Gn(-12*e),r.time+=e;let o=F(r.touch-.055,r.touch+.18,r.time),a=n.speed;w1(r,e,t,o*t*.535+.0021*a*a,3.01,.018),s.spin*=Gn(-e*1.94),s.heading+=e*s.spin,s.roll=r.roll*Gn(-r.time*12)*Ir(r.time*23);let l=s.x*Ir(s.heading)+s.z*bn(s.heading),c=J(12*l,-5.7,5.7);s.x-=Ir(s.heading)*e*c,s.z-=bn(s.heading)*e*c,w1(s,e,t,.186,3.74,.22);let u=s.x*bn(s.heading)-s.z*Ir(s.heading);for(let h=0;h<4;h++)n.wheels[h]+=u*e/i;if(n.deflect=n.deflect.map(h=>h*Gn(-13*e)),n.s=r.s,n.l=r.l,n.speed=Pf(r.x,r.z),n.speed>1.2){let h=Rf(r.x,-r.z),d=Rf(bn(h-r.orientation),Ir(h-r.orientation));r.orientation+=J(d*3.1,-.82,.82)*e}return n.heading=Pe(r.heading,r.orientation-r.side*.077,F(.008,.53,r.time)),n.angle=n.heading-Ce(n.s).a,n.roll=r.roll*(1-F(0,.22,r.time)),n.turn*=Gn(-e*12),n.ay*=Gn(-e*8),n.ax=Pe(n.ax,(n.speed-a)/e,1-Gn(-11*e)),n.u=n.speed,n.v=0,n.slip*=Gn(-e*8),n.impact*=Gn(-e*5.1),n.step++,n.time+=e,n.distance+=e*n.speed,n.phase+=e*(.41+.034*n.speed),If(n,e),n.edge=r.time>1.28&&n.speed<.23||r.time>8,n}var{abs:BM,hypot:zM,sqrt:VM,tan:GM,max:Lf,min:HM}=Math;function $o(n){return F(.04,.82,n.handSide*n.steerIntent)*(.32*F(.015,.43,n.hand)+.41*n.reach+.27*n.puck)}function Ju(n){let e=F(.035,.68,n.check)*F(.025,.73,n.side*n.steerIntent),t=$o(n);return HM(1.34,.83*e+.76*t)}function L1(n){let e=n.hand;if(!n.planting||!e||e>=.94||n.slideHold>.05)return 0;let t=F(.01,.21,e)*(1-F(.38,.94,e)),i=F(.02,.85,n.steerIntent*n.handSide),r=n.balance&&!n.race?1-F(.015,.035,-n.handSide*n.slipAngles[1]):1;return n.handSide*i*t*r*F(3,13,n.speed)*(n.checkArmed?.193:.105)}function I1(n,e,t,i,r,s,o){let a=zM(e,t);if(a<.5||s<=0)return;let l=e/a,c=t/a,u=l*n.x+c*n.y,h=l*n.y-c*n.x,d=o*i,f=VM(Lf(0,d*d-u*u)),x=(J(r*i,-f,f)-h)*s;n.x-=c*x,n.y+=l*x}function D1(n,e,t,i,r,s,o,a,l,c){let u=F(.04,.68,n.check),h=F(4e-4,.007,n.slideHold),d=F(.035,.29,BM(n.slideAngle)),f=F(.06,.73,n.steerIntent*n.side),p=$o(n),x=Lf(h,u*Lf(d,f))*F(.75,2.45,n.speed);if(x===0)return;let g=GM(n.lean)*Pe(n.balance&&!n.sport?.92:.73,.985+.054*p,f),w=(1-.11*c)*(n.race?1:1.04),b=(.972+.132*p)*w*(1-.14*a),v=(.732+.116*p)*w*(1-.14*l);I1(e,n.u,n.v+s*n.turn,i,g,x,b),I1(t,n.u,n.v-o*n.turn,r,g,x,v)}var bl="serpentine/0.5/dolomites/31b/";var Sl=[{name:"Баланс",description:"Спокойный спуск. Доска следует изгибу дороги, вы выбираете линию и скорость."},{name:"Спорт",description:"Держите ← или → в повороте. Райдер поможет подобрать наклон и выровнять доску."},{name:"Вручную",description:"Наклон полностью в ваших руках. Для выхода из дуги нужен контрповорот."},{name:"Гонка",description:"Дозируйте наклон короткими нажатиями ← и →. Сбрасывайте скорость до входа в поворот."}],$n=3,Ml=_l;function Lr(n,e=!1){let t=Math.round(100*n),i=String(t%100).padStart(2,"0");return Math.floor(t/6e3)+":"+String(Math.floor(t/100)%60).padStart(2,"0")+","+(e?i:i[0])}var Df=[];for(let n=Math.ceil(Vi);n<=ft;n++){let e=Ce(n).k;if(Math.abs(e)<.0044)continue;let t=Math.sign(e),i=Df.at(-1);(!i||i.sign!==t||n-i.end>24)&&(i={sign:t,start:n,end:n,peak:0},Df.push(i)),i.end=n,i.peak=Math.max(i.peak,Math.abs(e))}function Qu(n,e){let t=Df.find(i=>i.end-Math.min(7,e*.26)>n&&i.peak>.00465);return!t||t.start-n>Math.max(28,e*2.85)?null:{sign:t.sign,meters:Math.max(0,Math.round((t.start-n)/5)*5),tight:t.peak>.021}}function N1(n){let e=Sl.map((h,d)=>{try{let f=JSON.parse(n?.getItem(bl+d)||"null");if(Array.isArray(f)&&f.length===Ml.length&&f.every((p,x)=>Number.isFinite(p)&&p>(f[x-1]||0)&&p<86400))return f}catch{}return null}),t=!1,i=$n,r=[],s=null,o=null,a=h=>e[h]?.at(-1);function l(h,d=!0){i=h,t=d,r=[],s=null,o=e[h]}function c(){t=!1,s=null}function u(h){if((h.fall||h.contacts)&&c(),!t||h.s<Ml[r.length]||r.length===Ml.length)return;let d=r.length,f=o?.[d],p=f==null?null:h.time-f;if(r.push(h.time),s={pos:d,station:Ml[d],at:h.time,diff:p,record:h.done&&(f==null||p<0)},s.record){e[i]=r.slice();try{n?.setItem(bl+i,JSON.stringify(r))}catch{}}}return{best:a,reset:l,unrank:c,tick:u,clean:()=>t,last:()=>s,splits:()=>r.map((h,d)=>({time:h-(r[d-1]||0),position:Ml[d],delta:o?h-(r[d-1]||0)-o[d]+(o[d-1]||0):null}))}}var{abs:Xs,sign:th,exp:Nf,sqrt:ih,min:nh,max:Hn,atan:WM,tan:XM}=Math,Ff=[];for(let n=1;n<=ft;n++){let e=Ce(n).k;if(Xs(e)<.005)continue;let t=Ff.at(-1);(!t||t.sign!==th(e)||n-t.end>24)&&(t={start:n,end:n,sign:th(e),peak:0},Ff.push(t)),t.end=n,t.peak=Hn(t.peak,Xs(e))}var Tl=Ff.filter(n=>n.peak>.007);for(let n of Tl)n.speed=ih(Pe(6.4,5.58,F(.009,.02,n.peak))/n.peak),n.entry=n.start+.08*(n.end-n.start),n.exit=n.start+.64*(n.end-n.start);var F1=new Uint8Array(ft+1);for(let n=0,e=0;n<=ft;n++){for(;Tl[e]&&Tl[e].exit<n;)e++;F1[n]=e}var wl=4,kf=[];for(let n=0;n<=ft+320;n+=wl){let e=or(n),t=ih(1+e*e),i=9.80665/t;kf.push({scale:t,rolling:i*(.0105-e),shoe:i*(.944*.39+.0105*.61-e),wind:6.3*.92*Math.cos(Ce(n).a-.32)})}var k1=n=>kf[J(Math.round(n/wl),0,kf.length-1)],eh=(n,e,t)=>.5*1.204/78*t*(e-n.wind)*Xs(e-n.wind),U1=(n,e)=>n.shoe+eh(n,e,.367);function KM(n,e,t){if(n.release>0)return n.release+(n.slideHold>.01?.235:.2);if(!n.slideHold&&n.check<=.08)return 0;let i=n.slideHold>.18?Math.log(n.slideHold/.18)/13:0,r=e>.14?Math.log(e/.14)/8+.13*J(1+t/(8*e),0,1.5):0;return n.slideHold?Hn(i,r):nh(r,Math.log(n.check/.08)/8.1)}function qM(n){let e=n.speed,t=k1(n.s),i=(n.u*n.ax+n.v*n.ay)/Hn(.1,e),r=-t.rolling-eh(t,e,n.dragArea),s=n.brake>.1||n.time<.2?r:J(i,r-1.6,r+.5),o=Hn(0,(.89-n.shoe)/2.9),a=Hn(0,e+o*s);if(n.open||n.hand||n.release||n.slideHold||n.check>.025){let d=Xs(n.slideAngle),f=n.turn*th(n.slideAngle),p=KM(n,d,f);o+=Hn(p,(n.hand-.37)*.365,(n.open-.473)*.46);let x=eh(t,e,.35)*.46*n.open**3*(1-.5*n.open),m=n.release>0?.2:J(.5*(d+.14)+.06*Hn(0,f),.18,.65),g=-t.rolling-eh(t,e,.348);a=Hn(0,e+o*g-p*4.8*m-x)}let l=.5*o*(e+a)/t.scale,c=U1(t,e),h=F(.22,.51,n.footLoadTime??0)*(1-F(.1,.25,n.wash))*J(-i-c,-.24,.24);return{start:a,wait:l,decel:c,correction:h}}function YM(n,e,t){let i=t.start*t.start,r=e*e,s=0;for(;i>r&&s<320;){let o=k1(n.s+t.wait+s+.5*wl),a=Hn(.8,U1(o,ih(i))+t.correction)*o.scale,l=nh(wl,(i-r)/(2*a));if(s+=l,l<wl)break;i-=2*l*a}return s}function O1(n){let e=qM(n),t=3.5+.25*n.speed,i=38,r=null,s=null,o=0;for(let a=F1[J(n.s|0,0,ft)];a<Tl.length;a++){let l=Tl[a],c=l.entry-n.s;if(c>Hn(90,6.3*n.speed))break;let u=YM(n,l.speed,e),h=u>.01?(e.start*e.start-l.speed*l.speed)/(2*u):e.decel,d=Hn(0,c-t-e.wait),f=Hn(l.speed,ih(l.speed*l.speed+2*h*d)-(e.start-n.speed));f>=i||(i=f,r=l.speed,o=l.sign,s=n.speed>l.speed?Hn(0,d-u):null)}n.brakeRequest&&s!=null&&n.brakeIn===0&&n.cornerSpeed===r&&(s=0),n.recommendation=i,n.cornerSpeed=r,n.cornerSign=o,n.brakeIn=s}function B1(n,e,t,i){let r=Math.floor(n.cornerSpeed*3.6),s=n.cornerSign&&n.cornerSign!==e?.sign,o=n.cornerSign<0?"←":"→";return t?(i?"S до ":"↓  До ")+r+(s?" · затем "+o:" км/ч"):(s?"Далее "+o+" · ":"Вход  ·  ")+r+" км/ч"}function z1(n,e){let t=n.speed*.45;if(!e?.meters||e.meters>t+2.5)return"";let i=Qu(n.s+t-2.5,n.speed);return i?.meters===0&&i.sign===e.sign?e.sign<0?"A":"D":""}function V1(n,e){n.race=!!e,n.raceLever=e?n.steerIntent:0,n.railTime=0,n.relaxed=2,n.footLoadTime=0,n.grip=0,n.wash=0,n.brakeIn=null,n.cornerSpeed=null,n.cornerSign=0,e&&O1(n)}function G1(n,e,t,i,r,s,o){n.footLoadTime=n.brake>.99?n.footLoadTime+o:0,O1(n);let a=e*n.raceLever<0?21:e?13:18;n.raceLever=Pe(n.raceLever,e,1-Nf(-a*o));let l=F(21,32,t),c=Ju(n),u=nh(9.85-.72*l+1.84*c,.65+(.036+.017*c)*t*t),h=Pe(n.raceLever,e,.28)*u;n.relaxed=e?0:nh(2,n.relaxed+o);let d=Pe(1,.45,F(.9,1.42,n.relaxed)),f=Pe(n.ay,r*XM(n.lean),.22),p=F(.35,2.1,e*i),x=6.55+3.75*p+1.91*c,m=(2.55+.37*l+(e?1.45*p:1.65))*(1-.135*c),g=J(m*(i+(.08+.11*l)*f),-x,x)*d;return J(WM((h-g)/r),-s,s)}function H1(n,e,t,i){let r=Hn(e.used,t.used),s=Hn(Xs(e.slip),Xs(t.slip)),o=.014*$o(n)*(1-n.check),a=F(.03+o,.055+o,s)*F(4,9,n.speed);n.grip=Pe(n.grip,r,1-Nf(-(r>n.grip?19:8)*i)),n.wash=Pe(n.wash,a,1-Nf(-(a>n.wash?14:4.7)*i))}function W1(n,e){return .14*F(.034,.082,Xs(e))*(1-F(.02,.58,n.lean*th(e)))}var{sign:Ks,abs:oh,sqrt:ZM,sin:K1,cos:jM,atan2:$M,atan:JM,exp:q1,min:sh,max:Dr}=Math,rh=(n,e,t)=>(1-q1(-e*t))*n,Al=2.53;function QM(){let i=new Float32Array(ft+2),r=new Float64Array(i.length+13);for(let o=0;o<r.length;o++)r[o]=sh(900,7.3/Dr(.005,oh(Ce(o).k)));let s=900;for(let o=i.length-1;o>=0;o--){s=sh(r[o+13],s+2*1.8);let a=s;for(let l=0;l<13;l++)a=sh(a,r[o+l]);i[o]=ZM(a)}return i}var X1=QM();function Y1(n,e,t=!1,i=!1){n.balance=e,n.sport=e&&t,V1(n,n.sport&&i),n.carveInput=n.sport?n.steerIntent:0,n.line=J(n.l,-Al,Al),n.lineV=0}function Z1(n,e,t,i){let r=J(e.steer,-1,1);n.steerIntent+=rh(r-n.steerIntent,15.8,i);let s=n.speed,o=Math.max(2.2,s),a=n.angle+$M(n.v,Math.max(1e-5,n.u)),l=o*K1(a);n.brakeRequest=e.brake&&!e.check?1:0;let c=n.brakeRequest>.022?1:0;n.shoe=J(n.shoe+(c?i*2.9:-i*3.47),0,1),n.pedal+=rh(n.brakeRequest-n.pedal,n.brakeRequest>n.pedal?13:18,i),n.brake=n.pedal*F(.78,1,n.shoe);let u=.81-.038*n.tuck-.069*n.brake;if(n.race)return G1(n,r,o,l,t,u,i);let h=J(n.s|0,0,ft);if(n.recommendation=Pe(X1[h],X1[h+1],n.s%1),!n.balance)return(.28*r+.72*n.steerIntent)*u;let d=Ce(n.s+J(.175*o,.8,3.8)),f=d.k*o*o/Dr(.76,1-d.k*n.l),p=r*J(.295*o,1.05,2.78),x=n.line*Ks(r),m=n.sport?0:F(.6,5.4,-f*Ks(r))*F(9,16,o)*F(0,1.32,x),g=Al-.76*m-x;p*=1-.52*m;let w=Ju(n);p*=F(0,1.15,g)*(1+.247*w-.125*n.check),n.lineV+=rh(p-n.lineV,r?34:25,i),n.line=J(n.line+(n.lineV+1.18*(n.l-n.line))*i,-Al,Al);let b=Ks(n.l)*l,v=F(2.37,3.46,oh(n.l)+Dr(0,b)*.32),T=l+.064*(n.ay-f),M=1.9*(n.line-n.l)+3.65*(.91*n.lineV-T),S=Ks(n.l)*v*(2.5+Dr(0,b)*1.25),y=f*.83+M-S*.56;if(n.sport){n.carveInput+=rh(r-n.carveInput,r?18:1.6,i);let _=F(0,.69,Ks(f)*n.carveInput),C=Ce(n.s-J(.3*o,.8,6.8)).k*Ks(f),A=(1-_)*F(.0055,.016,sh(C,oh(d.k)))*F(4.5,12,o);y=Pe(y,.05*(f+M)-.12*S,A)}return J(JM(y/t),-u,u)}function j1(n,e){let t=Ks(n.l),i=oh(n.l),r=t>0?3.783:3.85;if(n.margin=F(3.21,r,i),n.impact*=q1(-e*5.1),n.recovery=Math.max(0,n.recovery-e),n.race&&n.railTime>0&&(n.railTime=Dr(0,n.railTime+e*(i>r-.04?1:-2.3))),i<r)return;let s=jM(n.angle),o=K1(n.angle),a=n.u*s-n.v*o,l=(n.u*o+n.v*s)*t;if(n.l=r*t,l<=0)return;let c=l*1.105,u=Dr(0,a-.48*c-e*3.15),h=t*(l-c);if(n.u=Dr(0,u*s+h*o),n.v=h*s-u*o,n.impact=Dr(n.impact,l),n.turn=J(n.turn-t*c*1.94,-2.36,2.36),n.recovery<.08&&(n.contacts++,n.recovery=.72),n.race&&(n.railTime||(n.railTime=e),n.railTime>.47))return Dr(1.2,l);let d=n.sport?1-F(.24,.91,t*n.steerIntent):1;if(l>(n.race?2.85:n.balance?Pe(2.42,3.55,d):2.42))return l;n.balance&&!n.race&&(n.line=t*1.1,n.lineV=-.3*t)}var Jo=-.22,$1=.34,Of=.202,eS=.23,Bf=-.4,J1=n=>-.11*Math.sin(n)+.16*(1-Math.cos(n)),Uf=$1-Jo+J1(Bf);function Vf(){return{phase:"ready",t:0,planted:!0,z:Jo,lift:0,toe:0,blend:1,stroke:0,next:!1}}function Q1(n,e,t){if(!n.push){if(e.hand||e.check||e.air||e.brake||n.speed>4.18){n.wantKick=0;return}e.tuck&&n.speed<3.72?n.wantKick=.55:n.wantKick=Math.max(0,n.wantKick-t),!(!n.wantKick||n.shoe||n.brush||n.check>.025||n.hand>.02||n.open>.03||n.slideHold>.01||n.regrip>.19||n.held||n.slideQueue||n.margin>.25||Math.abs(n.roll)>.16||Math.abs(n.slideAngle)>.19)&&(n.push={...Vf(),phase:"prep",planted:!1,z:Of,lift:.105,blend:0,followUp:!0,age:0},n.wantKick=0)}}function zf(n){n.phase="drive",n.t=0,n.planted=!0,n.stroke++,n.next=!1,n.z=Jo,n.lift=0,n.toe=0}function eg(n,e,t,i){n.phase==="ready"&&zf(n);let r=F(0,6,t),s=Pe(1,i?.15+.53*r:.045+.055*r,n.blend);return n.phase==="prep"&&e.brake&&(n.cancel=!0),{steer:(e.steer||0)*s,tuck:e.tuck&&!e.brake&&n.phase!=="prep"&&n.blend<.14}}function tg(n,e,t){return n.planted?.688*(n.stroke===1?F(0,.055,n.followUp?n.age:t):F(0,.16,n.t))*(1-F(.68,1,n.t))*(1-.28*F(3,6.8,e)):0}function ng(n,e,t){let i=n.push;if(n.fall){n.push=null;return}if(i.phase==="prep"){let c=i.t=J(i.t+t*(i.cancel?-1.35:1)/.38,0,1),u=Math.sin(Math.PI*c)**2;i.z=Pe(Of,Jo,F(.05,.96,c))-.38*n.speed*(1-c)*c**12,i.toe=.085*u,i.lift=.105*(1-F(.34,.95,c))+.095*u,i.blend=F(.03,.81,c),c===1?zf(i):!c&&i.cancel&&(n.push=null);return}if(i.planted){i.followUp&&(i.age+=t);let l=Math.max(0,n.u-eS*n.turn);if(i.t+=t*l/Uf,i.toe=Bf*F(.53,1,i.t),i.z=Jo+i.t*Uf-J1(i.toe),i.t<1)return;t=(i.t-1)*Uf/Math.max(.01,l),i.phase="return",i.t=0,i.planted=!1,i.next=!!e&&n.speed<5.68&&i.stroke<6}let r=i.next?i.stroke===1?.32:.29:.4;i.t=J(i.t+t/r,0,1);let s=i.t,o=Math.sin(Math.PI*s)**2,a=r*n.speed*(s*(1-s)**12-(i.next?(1-s)*s**12:0));i.z=Pe($1,i.next?Jo:Of,F(0,1,s))+a,i.toe=Bf*(1-F(.02,.55,s))+(i.next?.13*o:0),i.lift=i.next?.16*o:.105*F(.06,.68,s)+.1*o,i.next||(i.blend=1-F(.24,.95,s)),s===1&&(i.next?zf(i):n.push=null)}var Gf=Object.freeze({spring:52,progressive:445,damper:1.46,rollInertia:.02,yawInertia:5.8,front:.672,rear:.328,carve:0,traction:1,engage:.205,loaded:.375,rise:20,release:13,returnDamping:1.55,follow:0}),tS=Object.freeze({...Gf,spring:43,progressive:505,damper:1.095,rollInertia:.0168,yawInertia:5.72,front:.69,rear:.31,carve:.126}),nS=Object.freeze({...Gf,spring:49,progressive:466,damper:1.41,rollInertia:.0214,yawInertia:5.91,front:.56,rear:.44,traction:.953,engage:.164,loaded:.336,rise:17,release:10.1,returnDamping:1.73,follow:.72});function El(n){return n===1?tS:n===2?nS:Gf}var{abs:og,atan:Wf,cos:iS,sin:rS,tan:sS,exp:oS,max:ig}=Math;function ag(){return{roll:[0,0],rate:[0,0],torque:[0,0],compression:[0,0],vertical:[0,0],loads:[.265,.265,.235,.235],pitch:0,drop:0,twist:0,heave:0}}function lg(n){return{roll:[...n.roll],rate:[...n.rate],torque:[...n.torque],compression:[...n.compression],loads:[...n.loads],pitch:n.pitch,drop:n.drop,twist:n.twist,heave:n.heave}}var ah=.222,Hf=13.45,lh=(n,e)=>(e.spring+e.progressive*n*n)*n;function rg(n,e,t,i,r){let s=n.roll[e],o=n.rate[e],a=t-lh(s,r)-(r.damper+6*s*s)*o,l=o+i*a/r.rollInertia;n.roll[e]=J(s+l*i,-ah,ah),n.rate[e]=og(n.roll[e])===ah?0:l}function sg(n,e,t,i,r){let s=gi(Ce(n),e),o=gi(Ce(n+t),e+i)+gi(Ce(n-t),e-i)-2*s;return J(r*o,-.7,.7)}function Xf(n,e,t,i,r,s,o,a){let l=n.roll[e]/ah,c=t*(1+.14*r),u=J(.01*(t*(1+.45*r)-i)+85e-5*l*l,-.00188,.00449);n.vertical[e]+=o*(4900*(u-n.compression[e])-104*n.vertical[e]),n.compression[e]=J(n.compression[e]+o*n.vertical[e],-.002,.00475);let h=J(lh(n.roll[e],a)/(.196*s*9.80665),-.43*c,.43*c);n.loads[2*e]=.5*c-h,n.loads[2*e+1]=.5*c+h}function cg(n,e){n.twist=n.roll[0]-n.roll[1],n.drop=.5*(n.compression[0]+n.compression[1]),n.heave=.5*(n.vertical[0]+n.vertical[1]),n.pitch=Wf((n.compression[1]-n.compression[0])/e)}function ug(n,e,t,i,r,s,o=El(n.setup)){let a=n.trucks,l=iS(n.angle),c=rS(n.angle),u=ig(.1,n.speed),h=.48*(l*n.u-c*n.v)/u,d=.48*(c*n.u+l*n.v)/u,f=n.speed*n.speed/(.48*.48*e),p=sg(n.s+.5*i*l,n.l+.5*i*c,h,d,f),x=sg(n.s-.5*i*l,n.l-.5*i*c,h,d,f),m=sS(n.lean),g=Pe(m,.55*n.side+.24*n.steerIntent,.72*n.slideHold),w=Hf*g*(.81+.19*t),b=w*.61*(n.pressure-.53)+.113*n.leanRate+2.65*(n.steerIntent-m)*F(1.8,6,u);a.torque[0]=w+b+.8*p,a.torque[1]=w-b+.65*x;let v=100*a.twist+.96*(a.rate[0]-a.rate[1]);rg(a,0,a.torque[0]-v,s,o),rg(a,1,a.torque[1]+v,s,o),n.roll=.5*(a.roll[0]+a.roll[1]),n.rollRate=.5*(a.rate[0]+a.rate[1]);let T=t*(1+.062*n.regrip);Xf(a,0,T*n.pressure,.53,p,r,s,o),Xf(a,1,T*(1-n.pressure),.47,x,r,s,o),cg(a,i);let M=lh(a.roll[0],o),S=lh(a.roll[1],o),y=.5*(M+S)/Hf,_=.11*(M-S)/Hf,C=o.carve&&o.carve*(1-F(14,32,u))*(1-F(.72,1.01,og(y))),A=i*e/ig(13,n.speed*n.speed)*(1+C);n.deflect[0]=Wf(J(A*o.front*(y+_),-.222,.222)),n.deflect[1]=-Wf(J(A*o.rear*(y-_),-.108,.108))}function hg(n,e,t){let i=n.trucks,r=n.fall.board,s=oS(-19*t),o=El(n.setup);for(let a=0;a<2;a++){let l=r.roll+(a?-.5:.5)*i.twist*s;i.rate[a]=(l-i.roll[a])/t,i.roll[a]=l,i.torque[a]=0,Xf(i,a,.018,.5,0,78,t,o)}cg(i,e)}var{sin:qs,cos:Ys,atan2:qf,tan:E5,exp:mg,abs:Nr,hypot:Cl,sqrt:dg,tanh:Yf,sign:aS}=Math,ta=240,ea=1/ta,ch=.65,Kf=.036,fg=9.80665,uh=78,lS=.196,cS=1.065,uS=.0128,gg={left:["ArrowLeft","KeyA"],right:["ArrowRight","KeyD"],tuck:["ArrowUp","KeyW"],air:["ShiftLeft","ShiftRight"],hand:["KeyF"],brake:["ArrowDown","KeyS"],check:["Space"],assist:["KeyB"],camera:["KeyC"],pause:["Escape","KeyP"],restart:["KeyR"],info:["KeyH"],audio:["KeyM"],grade:["KeyL"],replay:["KeyV"]},hS=Object.fromEntries(Object.entries(gg).flatMap(([n,e])=>e.map(t=>[t,n])));function xg(n,e){let t=new Set;function i(r){let s=hS[r.code];if(!(!s||r.type==="keydown"&&(r.metaKey||r.altKey||r.ctrlKey))&&(r.preventDefault(),!r.repeat))if(r.type==="keydown"){if(t.has(r.code))return;t.add(r.code),e(s)}else t.delete(r.code)}return n.addEventListener("keydown",i),n.addEventListener("keyup",i),n.addEventListener("blur",()=>t.clear()),()=>hh(t)}function hh(n){let e=t=>gg[t].some(i=>n.has(i));return{steer:Number(e("right"))-Number(e("left")),tuck:+e("tuck"),air:+e("air"),hand:+e("hand"),brake:+e("brake"),check:+e("check")}}function na(n=!0){let e=Vi;return{...E1(),s:e,balance:n,sport:!1,carveInput:0,push:null,l:1.11,line:1.11,lineV:0,brake:0,shoe:0,pedal:0,margin:0,impact:0,recovery:0,contacts:0,u:ju,v:0,turn:0,angle:0,roll:0,rollRate:0,lean:0,leanRate:0,setup:0,race:!1,raceLever:0,grip:0,wash:0,brakeIn:null,cornerSpeed:null,trucks:ag(),wantKick:0,wet:!1,moisture:0,ax:0,ay:0,distance:0,slip:0,wheels:[0,0,0,0],time:0,step:0,pressure:.53,tuck:0,check:0,kick:1,settle:1,held:!1,side:-1,deflect:[0,0],edge:!1,done:!1,heading:Ce(e).a,load:[.53,.47],slipAngles:[0,0],speed:ju,peak:ju,phase:0}}function dh(n=!0){return{...na(n),u:0,speed:0,peak:0,pressure:.66,load:[.66,.34],push:Vf()}}function Qo(n,e,t,i){return Pe(n,e,1-mg(-t*i))}function dS(n,e,t,i,r,s){let o=e+"Rate",a=n[e]-t;n[o]+=(-a*i*i-2*r*i*n[o])*s,n[e]+=n[o]*s}function pg(n,e,t,i,r,s,o,a,l){let c=Ys(t),u=qs(t),h=n*c+e*u,d=-n*u+e*c,f=qf(d,Math.max(1.55,h)),p=o?F(.028,.12,Nr(f)):F(.035,.22,Nr(f)),x=(o||cS)*(1-.14*a)*(1-.285*p)*(1-.53*r)*(1-s*.11)*l,m=-i*(o?.0105:uS)*Yf(h*1.6),g=Yf(34*(1-.54*r)*f/x),w=-i*x*g;return{x:c*m-u*w,y:u*m+c*w,slip:f,across:d,along:h,used:Nr(g)}}function yg(n,e,t=ea){if(n.edge||n.done)return n;if(n.fall)return P1(n,t,fg,Kf),hg(n,ch,t),n;Q1(n,e,t);let i=n.push;if(i?.phase==="ready"&&!e.tuck)return n;let r=i&&e.tuck&&!e.brake&&!e.hand&&!e.air&&!e.check,s=Ce(n.s),o=or(n.s),a=Ys(n.angle),l=qs(n.angle),c=fg/dg(1+o*o+s.b*s.b),u=c*o,h=-c*(s.b-.0052*n.l),d=u*a+h*l,f=h*a-u*l,p=Cl(n.u,n.v);i&&(e=eg(i,e,p,n.balance));let x=i?tg(i,p,n.time+.5*t):0;e=C1(n,e,t),n.race&&(n.dragArea+=Pe(.035,-.05,n.tuck)*(1-n.air)*(1-n.reach)),i&&(n.dragArea+=.13*i.blend),e.check&&!n.held&&(n.side=n.puck>.2?n.handSide:aS(e.steer||Ce(n.s+3).k||n.turn||-1),n.kick=0),!e.check&&n.held&&(n.settle=0),n.settle+=t,n.held=!!e.check;let m=El(n.setup),g=e.sustain?F(m.engage,m.loaded,n.kick)*F(2.6,6,p):0;n.slideHold=Qo(n.slideHold,g,g>n.slideHold?m.rise:m.release,t),!g&&n.slideHold<15e-5&&(n.slideHold=0);let w=e.check&&n.kick<.5&&p>3?1:g;n.check=Qo(n.check,w,e.check?8:8.1,t),n.kick+=t;let b=Z1(n,e,c,t);dS(n,"lean",b,38,.91,t);let v=J(.53+.092*n.tuck+.154*n.check+.068*n.puck+.034*n.air+.172*n.shoe-.039*n.ax/c+(i?.blend||0)*.13,.4,.765);n.pressure=Qo(n.pressure,v,9,t);let T=F(3.22,3.8,Nr(n.l)),M=ch*(1-n.pressure),S=ch*n.pressure,y=.39*n.brake,_=$o(n),C=(.105-.057*_)*n.puck,A=1-y-C-x;ug(n,c,A,ch,uh,t,m);let[E,P]=n.deflect,N=n.trucks.loads,I=c*(N[0]+N[1]),k=c*(N[2]+N[3]),U=n.race?(.86+.159*_*(1-n.check))*(1-.09*n.wash*(1-.67*_)):0,V=0,W=0;n.moisture=n.pressure*V+(1-n.pressure)*W;let G=pg(n.u,n.v+M*n.turn,E,I,.21*n.check,T,U,V,m.traction),O=pg(n.u,n.v-S*n.turn,P,k,.68*n.check,T,U,W,m.traction);(n.check>.03||n.slideHold>0)&&D1(n,G,O,I,k,M,S,V,W,T),n.race&&H1(n,G,O,t),n.load=[n.pressure,1-n.pressure],n.slipAngles=[G.slip,O.slip];let Z=.5*1.204*n.dragArea/uh,_e=m.yawInertia/uh,ye=M*G.y-S*O.y,fe=qf(-n.v,Math.max(1.8,n.u)),j=n.side*(n.u*l+n.v*a),ne=n.side*n.l+.26*j+.076*Math.max(j,0)**2,Q=n.check>1e-5?Ce(n.s+p*.28).k*p*p:0,be=F(10,23,p),he=F(3,8,Nr(Q))*F(12,17,p),ve=Pe(1,.84,be)*Pe(1,.58,he),Ae=1-F(1.51,3.54,ne),Fe=(n.race?ve:n.balance?ve*Ae:1)*(n.kick>.345?mg((.345-n.kick)*9):1)*n.check*n.side*(.355+.14*n.puck)*F(3,7,p),Be=n.steerIntent*n.side,Ke=n.planting?0:m.follow*n.slideHold*(n.reach-n.puck),rt=.83+.185*(n.puck+Ke)+Be*(Be>0?.19:.43),De=Pe(Fe,n.side*rt,n.slideHold),Ie=F(15e-5,.001,n.slideHold),We=Math.max(Ie,n.race?W1(n,fe):0,F(.006,.22,n.check)*F(2,5,p),.88*F(.05,.21,Nr(fe))),Ze=(n.u*(G.y+O.y+f)-n.v*(G.x+O.x+d))/Math.max(5,p*p),nt=n.turn-Pe(n.ay/Math.max(5,p),Ze,Ie),X=Pe(.98,e.sustain?1.26:m.returnDamping,Ie),st=J((De-fe)*10.21-nt*X,-2.26,2.26)*We,Ye=(ye+st+L1(n)-.063*n.turn)/_e,D=.944*y,R=D>0&&p<.55?D*(1-F(.1,.55,p)):0,q=(D-R+.246*C)*c*Yf(p*2.08)/Math.max(.35,p),ee=G.x+O.x+d-(Z*p+q)*n.u-T*1.45*F(.8,5,p),B=G.y+O.y+f-(Z*p+q)*n.v;x&&(ee+=.91*x*c);let ie=M1(n,p,s.a,uh);ee+=ie*a,B-=ie*l;let re=t*(n.turn+.5*t*Ye);n.turn=J(n.turn+t*Ye,-3.4,3.4);let K=n.u+ee*t,Y=n.v+B*t;if(R>0){let xe=Cl(K,Y),se=R*c*t,Te=xe>se?1-se/xe:0;K*=Te,Y*=Te,ee=(K-n.u)/t,B=(Y-n.v)/t}n.u=Math.max(0,K*Ys(re)+Y*qs(re)),n.v=Y*Ys(re)-K*qs(re);let ue=Ys(n.angle+re),de=qs(n.angle+re),pe=n.u*ue-n.v*de,te=t*pe/(Math.max(.63,1-s.k*n.l)*dg(1+o*o));n.l+=t*(n.u*de+n.v*ue),n.s+=te,n.heading+=re,n.angle=n.heading-Ce(n.s).a;let me=j1(n,t);n.done=!me&&n.s>=ft;let we=Ie*F(.026,.29,Nr(fe)),Le=Pe(ee,ee*Ys(fe)-B*qs(fe),we),H=Pe(B,B*Ys(fe)+ee*qs(fe),we);n.ax=Qo(n.ax,Le,9,t),n.ay=Qo(n.ay,H,11,t),n.slip=Qo(n.slip,Math.max(Nr(G.across),Nr(O.across)),22,t),n.speed=Cl(n.u,n.v),n.peak=Math.max(n.peak,n.speed),n.distance+=t*n.speed,n.step++,n.time=n.step*ea,n.slideAngle=n.speed>.15?qf(-n.v,n.u):0,me&&R1(n,me),i&&ng(n,r,t),If(n,t),n.phase+=t*(.41+.034*n.speed+.048*n.slip);for(let xe=0;xe<4;xe++)n.wheels[xe]+=(xe<2?G.along:O.along)*t/Kf+(xe%2?-.5:.5)*lS*re/Kf;return n}function vg(n){return{t:n.time,s:n.s,l:n.l,heading:n.heading,v:n.speed,peak:n.peak,travel:n.distance,slip:n.slip,push:n.push?{...n.push}:null,setup:n.setup,slideHold:n.slideHold,slideAngle:n.slideAngle,trucks:lg(n.trucks),rollRate:n.rollRate,moisture:n.moisture,race:n.race,recommendation:n.recommendation,grip:n.grip,wash:n.wash,cornerSpeed:n.cornerSpeed,brakeIn:n.brakeIn,roll:n.roll,lean:n.lean,spin:n.turn,air:n.air,fill:n.inflation,reach:n.reach,handSide:n.handSide,puck:n.puck,fall:n.fall?.time||0,touch:n.fall?.touch||0,hit:n.impact,separation:n.fall?Cl(n.s-n.fall.board.s,n.l-n.fall.board.l):0,deckSpeed:n.fall?Cl(n.fall.board.x,n.fall.board.z):n.speed,dragArea:n.dragArea,brake:n.brake,shoe:n.shoe,contacts:n.contacts,balance:n.balance,sport:n.sport,margin:n.margin,tuck:n.tuck,check:n.check,edge:n.edge,done:n.done}}function _g(){let n=[];return{clear(){n.length=0},save(e){e.step%(ta/2)||e.s<35||e.fall||e.edge||e.done||e.recovery||e.speed<4||e.hand>.01||e.check>.01||e.shoe>.05||e.air>.15||e.slip>.8||Math.abs(e.l)>2.57||e.push||e.brush||e.slideQueue||e.held||e.checkArmed||e.release>0||e.slideHold>.01||e.regrip>.17||Math.abs(e.angle+Math.atan2(e.v,e.u))>.108||(n.push(structuredClone(e)),n.length>36&&n.shift())},before(e){let t=e.fall?.startS??e.s,i=Math.max(43,Math.min(89,3.8*(e.fall?.velocity??e.speed)));for(let r=n.length-1;r>=0;r--){let s=n[r];if(s.s<t-i&&e.time-s.time>2.65)return s}return null},rewind(e){let t=this.before(e);return t?(n.length=n.indexOf(t)+1,structuredClone(t)):null}}}var fS=[{start:2692,release:2785,end:2809,side:1,key:"D",name:"Правая дуга"},{start:2847,release:2946,end:2970,side:-1,key:"A",name:"Левая дуга"}];function bg(n=!1){return Ag({...fS[Number(n)],speed:80})}function Mg(){return Ag({start:2118,side:1,key:"D",name:"Скоростная связка",speed:115,fast:!0,gates:[2209,2317,2430],end:2460})}function Sg(n,e){let[t,i,r]=n.gates;return e<t?"D":e<i?"A":e<r?"D":""}function wg(n,e){return e.setup===2&&e.hand>0&&!n.slide&&!e.checkArmed&&!e.held&&e.time<.5?"Добавьте пробел":e.s>=n.release-4?"Отпустите "+n.key:e.held&&e.time>(n.glove?.91:.82)?"Отпустите пробел":e.puck>.4&&!e.held&&e.time>(n.slide?1.7:3.05)?"Отпустите F":"Держите "+n.key}function Tg(n){let{s:e,speed:t,l:i}=n,r=t*3.6;if(!n.race||e>=466||n.fall||n.push||n.contacts)return null;if(e<90)return r<55.5&&e<45?"На 56 км/ч  ·  D →":r<69.5&&e<68?"Держите D →":"Отпустите D";if(e<113)return null;let s=r<88?154:r<94?151-J(3*i,-3,3):136-J(5.5*(i+.27),-6,5);if(e<s)return"Готовьтесь  ·  ← A";let o=n.brakeIn!=null&&n.brakeIn<.5&&t>n.cornerSpeed+.28,a=376+J(3.2*(i-.6),-4,6);if(e<a){if(e>=270&&(o||n.brakeRequest&&r>66)){if(n.brakeRequest)return"Держите S  ·  затем D";let l="S до "+Math.floor(n.cornerSpeed*3.6)+" км/ч";return e<328?"Отпустите A  ·  "+l:l}return e<274+36*J((r-95)/12,0,1)?"Держите ← A":e<328?"Отпустите A":r>77?null:"Готовьтесь  ·  D →"}return o&&(r>81||e>=425&&n.cornerSpeed*3.6<70)?null:e<J(444-6.5*i,426,450)?n.brakeRequest?"Отпустите S  ·  D →":"Держите D →":"Отпустите D"}function Ag(n){let e={...n,armed:!0,first:null,measure:null,previous:null,glove:!1,slide:!1,turns:0};return e.startingState=()=>{let t=na(),i=Ce(n.start).a;return t.s=n.start,t.heading=i,t.l=t.line=0,t.speed=t.u=t.peak=n.speed/3.6,t.tuck=1,e.measure&&(e.previous=e.measure),e.armed=!0,e.first=null,e.measure=null,e.glove=e.slide=!1,e.turns=0,e.rapid=0,t},e.tick=t=>{if(t.puck>.4&&(e.glove=!0),t.check>.28&&(e.slide=!0),Math.abs(t.steerIntent)>.1&&(e.turns|=t.steerIntent>0?1:2),(t.fall||t.contacts)&&e.first===null&&(e.first=t.s),n.fast){if(!t.fall&&t.speed*3.6>=100&&e.rapid++,t.s>=n.end&&!t.fall){let i=t.time.toFixed(2).replace(".",",")+" с  ·  Выше 100 км/ч "+(e.rapid/ta).toFixed(1).replace(".",",")+" с";e.measure={text:(e.first!=null?"Касание  ·  ":"")+i,speed:t.speed*3.6}}}else if(t.step===Math.round(1.1*ta)&&!t.fall){let i=t.heading+Math.atan2(t.v,t.u),r=n.side*(i-Ce(n.start).a)*180/Math.PI,o=([["","D","A","A/D"][e.turns],e.glove&&"F",e.slide&&"пробел"].filter(Boolean).join(" + ")||"Прямо")+"  ·  "+r.toFixed(1).replace(".",",")+"°  ·  "+(t.speed*3.6).toFixed(1).replace(".",",")+" км/ч";e.measure={angle:r,speed:t.speed*3.6,text:o}}!t.fall&&(t.s>=n.end||t.time>=22)&&(t.done=!0)},e}var Eg=[[0,[],0],[8,["KeyW"],0],[48,["ArrowRight","Space"],0],[96,["Space"],0],[104,["ArrowRight","KeyW"],0],[132,["KeyW"],0],[168,["KeyW"],1],[176,["ShiftLeft"],1],[220,["KeyW"],1],[244,["ArrowLeft","KeyW"],1],[264,["ArrowLeft","KeyF"],1],[308,["ArrowLeft","KeyW"],1],[356,["ArrowLeft","KeyW"],2],[416,["KeyW"],2],[452,["KeyS"],2],[492,["KeyW"],0],[524,["ArrowRight","KeyW"],0],[548,["ArrowRight","KeyF"],0],[608,["ArrowRight","KeyW"],0],[656,["KeyW"],0],[708,["KeyW"],1],[728,["ArrowLeft","KeyW"],1],[760,["ArrowLeft","KeyF"],1],[812,["ArrowLeft","KeyW"],1],[880,["KeyW"],1],[892,["ShiftLeft"],1],[944,["KeyW"],1],[980,["ArrowRight","KeyW"],2],[1032,["ArrowRight","KeyF"],2],[1088,["ArrowRight","KeyW"],2],[1124,["KeyW"],2],[1140,["KeyW"],0],[1152,["ArrowLeft","KeyW"],0],[1176,["KeyW"],0],[1260,["KeyW"],3],[1424,["KeyW"],1],[1436,["ArrowRight","KeyW"],1],[1468,["KeyW"],1],[1596,["ArrowLeft","KeyF"],1],[1608,["ArrowLeft","KeyF","Space"],1],[1632,["KeyF","Space"],1],[1668,["KeyF"],1],[1696,["ArrowLeft","KeyW"],1],[1716,["ArrowLeft","KeyW"],2],[1828,["KeyW"],2],[1916,["KeyW"],0],[1940,["ArrowRight","KeyW"],0],[2032,["ArrowRight","KeyF"],0],[2060,["ShiftLeft"],0],[2112,["ArrowRight","KeyW"],0],[2124,["KeyW"],1],[2156,["KeyS"],1],[2184,["KeyW"],1],[2216,["ArrowLeft","KeyW"],1],[2232,["ArrowLeft"],1],[2260,["ArrowLeft","KeyF"],1],[2332,["ArrowLeft"],1],[2356,["ArrowLeft"],0],[2376,["ArrowLeft","KeyW"],0],[2388,["KeyW"],0],[2468,["ArrowRight","KeyW"],0],[2480,["ArrowRight","KeyF"],0],[2532,["ArrowRight","KeyW"],0],[2616,["KeyW"],0],[2652,["ShiftLeft"],0],[2696,["KeyW"],0],[2712,["ArrowLeft","KeyW"],0],[2732,["ArrowLeft","KeyW"],2],[2736,["ArrowLeft","KeyF"],2],[2788,["ArrowLeft","KeyW"],2],[2864,["KeyW"],2],[2916,["ArrowRight","KeyW"],2],[2928,["ArrowRight","KeyW"],1],[2988,["KeyW"],1],[3036,["ArrowLeft","KeyW"],1],[3108,["KeyW"],0],[3160,["ArrowRight","KeyW"],0],[3192,["KeyW"],0],[3264,["ArrowLeft","KeyW"],0],[3296,["KeyW"],0],[3316,["KeyW"],1],[3400,["ArrowRight","KeyW"],1],[3436,["KeyW"],1],[3472,["KeyW"],2],[3544,["ArrowLeft","KeyW"],2],[3580,["KeyW"],2],[3720,["KeyW"],0],[3812,["ArrowRight","KeyF"],0],[3828,["ArrowRight","KeyF","Space"],0],[3864,["KeyF","Space"],0],[3880,["ArrowLeft","KeyF","Space"],0],[3888,["KeyF"],0],[3928,["ArrowRight","KeyW"],0],[4060,["ArrowRight","KeyW"],1],[4096,["KeyW"],1],[4200,["ArrowLeft","KeyW"],1],[4224,["ArrowLeft","KeyF"],1],[4288,["ArrowLeft","KeyF"],2],[4312,["ArrowLeft","KeyW"],2],[4408,["KeyW"],2],[4432,["KeyW"],1],[4504,["ArrowRight","KeyW"],1],[4580,["ArrowRight","KeyF"],1],[4624,["ArrowRight","KeyF"],0],[4628,["ArrowRight","KeyW"],0],[4688,["KeyW"],0],[4736,["KeyW"],1],[4744,["ArrowRight","KeyW"],1],[4748,["KeyW"],1],[4788,["ArrowLeft","Space"],1],[4832,["Space"],1],[4844,["KeyW"],1],[4904,["ArrowLeft","KeyW"],1],[4916,["ArrowLeft","KeyW"],2],[4972,["KeyW"],2],[5040,["ArrowRight","KeyW"],2],[5072,["ArrowRight","KeyW"],0],[5224,["KeyW"],0],[5272,["KeyW"],1],[5324,["ArrowLeft","KeyW"],1],[5356,["KeyW"],1],[5380,["ArrowLeft","KeyW"],1],[5412,["ArrowLeft","KeyW"],0],[5460,["KeyW"],0],[5640,["KeyW"],3],[5812,["ArrowRight","KeyW"],0],[5868,["KeyW"],0],[5936,["KeyW"],2],[5964,["ArrowLeft","KeyW"],2],[5988,["KeyS"],2],[6024,["KeyW"],2],[6032,["KeyW"],0]];var Cg=[[0,["KeyW"],0],[1080,["KeyD","KeyW"],0],[1440,["KeyW"],0],[2040,["KeyW"],1],[2160,["KeyA","KeyW"],1],[3e3,["KeyA","KeyW"],2],[3600,["KeyS"],2],[3840,["KeyW"],0],[4140,["KeyD","KeyW","KeyF","Space"],0],[4500,["KeyD","KeyW","KeyF"],0],[4620,["KeyD","KeyW"],0],[4980,["KeyW"],0],[5160,["KeyD","KeyW"],1],[5220,["KeyD","KeyS"],1],[5280,["KeyS"],1],[5460,["KeyW"],1],[5580,["KeyA","KeyW"],1],[5940,["KeyA","KeyS"],1],[6060,["KeyA","KeyW"],1],[6780,["KeyW"],1],[6960,["KeyW"],2],[7440,["KeyD","KeyW"],2],[7920,["KeyW"],2],[7980,["KeyD","KeyW"],2],[8580,["KeyW"],2],[8700,["KeyW"],3],[8760,["KeyA","KeyW"],3],[9360,["KeyW"],3],[9420,["KeyD","KeyW"],3],[9960,["KeyD","KeyW"],0],[10200,["KeyW"],0],[10260,["KeyA","KeyW"],0],[10560,["KeyW"],0],[10680,["KeyD","KeyW"],0],[11040,["KeyW"],1],[11460,["KeyA","KeyW","Space"],1],[11820,["KeyA","KeyW"],1],[12240,["KeyA","KeyW"],2],[12360,["KeyW"],2],[12480,["KeyS"],2],[12960,["KeyW"],2],[13020,["KeyD","KeyW"],2],[13380,["KeyD","KeyW"],0],[14220,["KeyW"],0],[14580,["KeyS"],0],[14820,["KeyW"],0],[14880,["KeyA","KeyW"],0],[15540,["KeyA","KeyW"],1],[16080,["KeyW"],1],[16680,["KeyD","KeyW"],1],[17400,["KeyD","KeyS"],1],[17460,["KeyD","KeyW"],1],[17580,["KeyD","KeyW"],2],[17760,["KeyW"],2],[18420,["KeyA","KeyW"],2],[19080,["KeyA","KeyW"],0],[19560,["KeyW"],0],[19800,["KeyD","KeyW"],0],[20460,["KeyW"],0],[20580,["KeyA","KeyW"],1],[20700,["KeyA","KeyS"],1],[20820,["KeyA","KeyW"],1],[21300,["KeyW"],1],[21360,["KeyD","KeyW"],1],[22020,["KeyW"],3],[22080,["KeyA","KeyW"],3],[22680,["KeyW"],3],[22920,["KeyD","KeyW"],3],[23400,["KeyD","KeyW"],2],[23580,["KeyW"],2],[23880,["KeyA","KeyW"],2],[24660,["KeyA","KeyW"],0],[24780,["KeyA","KeyS"],0],[25080,["KeyS"],0],[25260,["KeyW"],0],[25680,["KeyD","KeyW","Space"],0],[26040,["KeyD","KeyW"],0],[26880,["KeyW"],0],[27060,["KeyW"],1],[27720,["KeyA","KeyW","KeyF","Space"],1],[28080,["KeyW","KeyF"],1],[28200,["KeyA","KeyW"],1],[28440,["KeyW"],1],[28620,["KeyA","KeyW"],1],[29040,["KeyW"],1],[29400,["KeyW"],2],[29940,["KeyD","KeyW"],2],[30360,["KeyW"],2],[30540,["KeyD","KeyW"],2],[30900,["KeyW"],2],[30960,["KeyW"],0],[31080,["KeyD","KeyW"],0],[31380,["KeyW"],0],[31680,["KeyD","KeyS"],0],[31800,["KeyS"],0],[32040,["KeyW"],0],[32100,["KeyA","KeyW"],0],[32160,["KeyA","KeyW","KeyF"],0],[32460,["KeyA","KeyW"],0],[32880,["KeyA","KeyW"],1],[33180,["KeyW"],1],[33420,["KeyS"],1],[33600,["KeyW"],1],[33660,["KeyD","KeyW"],1],[34800,["KeyW"],1],[35280,["KeyW"],0],[35760,["KeyA","KeyW"],0],[36180,["KeyW"],0],[36300,["KeyA","KeyW"],0],[37020,["KeyW"],0],[37260,["KeyD","KeyW"],0],[37440,["KeyD","KeyW"],2],[38040,["KeyW"],2],[38280,["KeyA","KeyW"],2],[38940,["KeyW"],3],[39060,["KeyD","KeyW"],3],[39840,["KeyW"],3],[39900,["KeyA","KeyW"],3],[40140,["KeyA","KeyW"],0],[40620,["KeyW"],0],[40740,["KeyD","KeyW"],0],[41220,["KeyW"],0]];var pS=Eg.map(([n,e,t])=>({at:n*8,keys:hh(new Set(e)),view:t})),Rg=Cg.map(([n,e,t])=>({at:n,keys:hh(new Set(e)),view:t}));function Pg(n=!1){let e=!!(n&&Rg),t=e?Rg:pS,i=0;return{autoCamera:!0,fast:e,get input(){return t[i].keys},sample(r){for(t[i].at>r&&(i=0);t[i+1]&&t[i+1].at<=r;)i++;return t[i]}}}var dt=(n,e=0,t=1)=>Math.min(t,Math.max(e,n)),mS=(n,e,t)=>n+(e-n)*t;function gS(n){let e=dt(n.v/26.6),t=dt(n.v/11,.1,2.45),i=dt((n.v-25)/9),r=dt(Math.abs(n.lean)/.57),s=dt((n.slip-.36)/3.48),o=dt(n.tuck),a=dt(n.air||0),l=dt(n.fill??a,0,1.22),c=dt(n.puck||0),u=dt(n.brake||0),h=n.fall||0,d=dt((h-.17)/.23),f=n.s||0,p=n.l||0,x=.95+.074*Math.sin(f*.37)+.067*Math.sin(f*.84+(n.t||0)*2.1),m=dt((1.26*e**1.66*(1-.16*o)+.51*a*(.2+.8*e)+.072*r)*x,0,1.52),g=.94+.055*Math.sin(.82*f)+.06*Math.sin(2.07*f+3.4*p)+.19*dt((Math.abs(p)-3.18)/.5),w=dt(1-.47*u-.12*c-.71*d),b=dt((n.margin||0)*.86),v=dt(((n.grip||0)-.62)/.38)*dt(n.v/10)*(1-d),T=dt(n.wash||0)*(1-d),M=dt(n.slideHold||0)*(1-d),S=Math.abs(n.slideAngle||0),y=dt(Math.sin(S)*n.v/17),_=M*dt(y*1.6)*dt(n.v/6),C=1-M*(1-Math.max(.25,Math.cos(S))),A=n.trucks,E=A?dt(A.loads[1]+A.loads[3]-A.loads[0]-A.loads[2],-.29,.29):0,P=dt(Math.abs(E)*3.9)*dt(n.v/8)*(1-d),N=dt(Math.abs(n.rollRate||0)*.62)*dt(n.v/8)*(1-d),I=A?dt(A.drop*112+A.heave*1.35,-.11,.125)*(1-d):0,k=d*dt(n.v/5),U=h?dt((n.deckSpeed??n.v)/11)/(1+.21*(n.separation||0)):0;return{roll:(.32+.74*e+.048*i)*g*(1+I)*(1-.19*s)*(1-.56*_)*w*dt(n.v/2.5)*(1-d)+.49*U*d,pitch:dt(.56+.437*mS((t+.32*i)*C,dt((n.deckSpeed??n.v)/11,.1,2.45),d)-.046*P,.65,1.8),curve:(.056+.39*r**1.35+.34*v+.097*P+.081*N)*(.44+.51*e)*w*dt(n.v/2.5),air:(.21+.84*m)*(1-.38*d),down:o,windPan:dt(-.23*n.lean+.075*Math.sin((n.t||0)*3.11)+.04*p,-.37,.37),windTone:1800+m*7600-540*o+2100*i,windRate:.83+.27*(.21+.84*m)*(1-.38*d)+.132*i,cloth:(.19+e*.66+r*.17+.098*a+.18*l)*(1-o*.62)*(1-.51*d),stream:dt(.38*a+.62*l-.056,0,1.05)*dt(n.v/9.3)*(1-d),pad:(c*.76+.36*b)*(1-d)*dt(n.v/8),sole:dt(u*(1-d)+.73*k)*dt(n.v/3),hand:c*(1-d),sliding:d,grit:Math.max(s,.105*v**2+.57*T)*(1-.21*c-.71*d)*(1-.385*_),scrubGain:_*(.49+.51*y)*g*(1-.22*c),scrubPitch:.86+.42*y+.13*(g-.96),scrubRate:_*(.22*y+.16*(g-.96)-.17),scrub:T,tone:5900+8100*e-3e3*o,pan:dt(n.pan+.48*E,-.85,.85),dist:dt(2.91/n.dist,.72,1.13)}}function xS(n,e,t,i,r){let s=e.sampleRate,o=Math.floor(t*s),a=Math.min(Math.floor(i*s),e.length),l=Math.floor(r*s),c=a-o-l;if(c<2*l)throw Error("Insufficient loop material");let u=n.createBuffer(e.numberOfChannels,c,s);for(let h=0;h<e.numberOfChannels;h++){let d=e.getChannelData(h),f=u.getChannelData(h);f.set(d.subarray(o+l,a));for(let p=0;p<l;p++){let x=.5*Math.PI*p/l;f[c-l+p]=d[a-l+p]*Math.cos(x)+d[o+p]*Math.sin(x)}}return u}async function yS(n,e){let t={};for(let[i,r]of Object.entries(e)){let s=await fetch(r);if(!s.ok)throw Error("Sound load: "+i);t[i]=await n.decodeAudioData(await s.arrayBuffer())}return t}function Wt(n,e,t,i=.05){n.setTargetAtTime(e,t,i)}function vS(n,e,t){let i=n.createGain(),r=n.createGain(),s=n.createDynamicsCompressor(),o=n.createStereoPanner(),a=n.createBiquadFilter();a.type="lowpass",a.Q.value=.47,a.frequency.value=8700;let l=n.createBiquadFilter();l.type="highpass",l.frequency.value=51,l.Q.value=.52,s.threshold.value=-7,s.knee.value=6,s.ratio.value=5,s.attack.value=.002,s.release.value=.15,i.gain.value=0,i.gain.setValueAtTime(0,t),r.connect(a).connect(o).connect(i),i.connect(l).connect(s).connect(n.destination);let c={};function u(A,E,P,N,I=r,k=A){let U=xS(n,e[k],E,P,N),V=n.createBufferSource(),W=n.createGain();V.buffer=U,V.loop=!0,V.loopStart=0,V.loopEnd=U.duration,V.connect(W).connect(I),W.gain.value=0,V.start(t),c[A]={source:V,gain:W.gain,rate:V.playbackRate}}u("rolling",.45,14.4,.74),u("carve",.6,11.9,.61);let h=n.createBiquadFilter(),d=n.createStereoPanner();h.type="lowpass",h.frequency.value=3500,h.Q.value=.47,h.connect(d).connect(i),u("air",.45,20.8,1.15,h),e.alpine&&u("alpine",.12,17.92,1.61,i),u("shirt",.37,18.6,.68,o),u("skid",.098,.574,.068);let f=n.createBiquadFilter();f.type="highpass",f.frequency.value=740,f.Q.value=.74,f.connect(r),u("scrape",3.31,13.2,.61,f,"rolling");let p=n.createStereoPanner(),x=n.createBiquadFilter();x.type="highpass",x.frequency.value=1630,x.Q.value=.49;let m=n.createBiquadFilter();m.type="lowpass",m.frequency.value=1270,m.Q.value=.58,m.connect(r),x.connect(p).connect(i),u("sole",1.53,7.83,.56,m,"carve"),u("puck",3.3,10.15,.62,x,"rolling"),e.contact&&u("flags",2.08,7.95,.43,o,"contact");let g=!1,w=0,b=0,v=-1,T=-1,M=null;function S(A,E,P,N,I,k,U){if(!e.contact)return;let V=n.createBufferSource(),W=n.createGain(),G=n.createBiquadFilter();V.buffer=e.contact,V.playbackRate.value=N,G.type="lowpass",G.frequency.value=U,G.Q.value=.52,W.gain.setValueAtTime(I,P),W.gain.setTargetAtTime(0,P+E*.58/N,.032),V.connect(G).connect(W).connect(k),V.start(P,A,E),V.onended=()=>{V.disconnect(),G.disconnect(),W.disconnect()}}function y(A,E){let P=gS(A);A.t<v&&(g=!1,w=0,b=0,T=-1,M=null);let N=A.push;N?.phase==="drive"&&(N.stroke>1||N.followUp)&&N.stroke!==M?.stroke&&S(.002,.106,E,.74+.026*N.stroke,.42,r,1280),M?.planted&&N?.phase==="return"&&S(.986,.118,E,.85+.028*N.stroke,.25,r,1970),M?.phase==="return"&&!N&&!A.fall&&S(.001,.098,E,1.04,.34,r,1730),M=N;let I=A.handSide||0,k=A.fall||0,U=A.hit||0;Wt(p.pan,dt(.29*I+.31*P.pan,-.76,.76),E,.024);let V=P.hand>.15&&!k;V&&!g&&S(0,.13,E,.88+.075*I,.62,p,3940),T=A.s+.325,U>1.17&&b<.7&&S(.408,.73,E,.65,dt(U/5)*.49,r,1420);let G=A.touch||.26;if(k>=G&&w<G&&(S(.398,1.084,E,.69,.66,r,634),S(0,.113,E+.059,.72,.44,r,1910)),g=V,v=A.t,w=k,b=U,c.flags&&(Wt(c.flags.gain,.93*P.stream,E,.134),Wt(c.flags.rate,.79+.33*P.air,E,.146)),c.alpine){let O=1-dt(A.v/19),Z=.76+.12*Math.sin(A.s*.035)+.12*Math.cos(.0093*A.s);Wt(c.alpine.gain,Z*(.064+.225*O*O),E,.3)}Wt(c.puck.gain,1.74*P.pad,E,.043),Wt(c.puck.rate,1.13+.39*P.pitch,E,.055),Wt(c.sole.gain,1.27*P.sole,E,.047),Wt(c.sole.rate,.48+.27*P.pitch,E,.079),Wt(c.rolling.gain,1.68*P.roll,E,.068),Wt(c.rolling.rate,P.pitch,E,.08),Wt(c.carve.gain,.68*P.curve,E,.06),Wt(c.carve.rate,P.pitch*1.065,E,.12),Wt(d.pan,P.windPan,E,.12),Wt(h.frequency,P.windTone,E,.095),Wt(c.air.gain,2.43*P.air,E,.089),Wt(c.air.rate,P.windRate,E,.13),Wt(c.shirt.gain,.32*P.cloth,E,.093),Wt(c.shirt.rate,.82+.26*P.air,E,.11),Wt(c.skid.gain,7.6*P.grit,E,P.grit<.09?.072:.022),Wt(c.skid.rate,.82+.24*P.grit+.082*P.scrub+P.scrubRate,E,.035),Wt(c.scrape.gain,1.8*P.scrubGain,E,.048),Wt(c.scrape.rate,P.scrubPitch,E,.06),Wt(a.frequency,P.tone,E,.067),Wt(o.pan,P.pan*.53,E,.043),Wt(r.gain,P.dist,E,.064)}function _(A,E=n.currentTime){Wt(i.gain,A?1.05:0,Math.max(E,t),A?.037:.021)}function C(A=n.currentTime){_(!1,A);for(let{source:E}of Object.values(c))E.stop(A+.12)}return{adjust:y,output:_,stop:C}}function Ig(n){let e,t,i,r=!1,s=!0,o,a;function l(){!n||!window.AudioContext||(e||(e=new AudioContext({latencyHint:"interactive"})),e.resume().catch(()=>{}),t||(t=yS(e,n).then(d=>{i=vS(e,d,e.currentTime+.02),u(r),a&&r&&s&&i.adjust(a,e.currentTime+.02),a=null}).catch(d=>console.warn(d.message))))}function c(){return s=!s,s&&l(),u(r),s}function u(d){if(r=d,clearTimeout(o),!e)return;let f=r&&s;f&&e.state==="suspended"&&e.resume().catch(()=>{}),i?.output(f),f||(o=setTimeout(()=>{(!r||!s)&&e.suspend().catch(()=>{})},160))}function h(d){i&&r&&s?i.adjust(d,e.currentTime):!i&&r&&s&&(a=d)}return{unlock:l,toggle:c,set:u,update:h}}var Rl=[{name:"Авто",hz:60,pixels:2073600,shadow:2048},{name:"Экономный",hz:30,pixels:921600,shadow:1024},{name:"Высокий",hz:60,pixels:3686400,shadow:2048}];function Lg(){let n=0,e=0,t=0,i=0,r=0,s=0,o=0,a=1,l=()=>Rl[n];function c(){e=t=i=r=s=o=0}function u(p){n=p%Rl.length,a=1,c()}function h(p,x,m){let g=Math.sqrt(l().pixels/(p*x));return Math.min(m,g)*a}function d(p){let x=1e3/l().hz;return p<e-.55?!1:(e=e===0||p-e>x?p+x:e+x,!0)}function f(p,x,m,g){if(n!==0)return!1;let w=p-t;if(t&&w<125&&(i+=w,r++),t=p,i<1200)return!1;let b=r*1e3/i,v=Math.min(1,Math.max(.63,Math.sqrt(1152*648/Math.min(x*m*g*g,l().pixels))));s=b<47?s+1:0,o=b>57.5?o+1:0,r=i=0;let T=s>=2?Math.max(v,a-.125):o>=6?Math.min(1,a+.0625):a;return T===a?!1:(a=T,s=o=0,!0)}return{settings:l,select:u,ratio:h,frame:d,adapt:f,reset:c,next:()=>u(n+1)}}function Dg(n){let e=[],r=new St,s=new at(new Float32Array(720),3).setUsage(Bs),o=new at(new Float32Array(480),2).setUsage(Bs),a=[];for(let p=8;p<240;p+=2)a.push(p-8,p-7,p,p-7,p+1,p);r.setIndex(a),r.setAttribute("position",s),r.setAttribute("uv",o);let l=new Kt({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,side:Mt,forceSinglePass:!0,vertexShader:`
    varying vec2 amount;
    varying vec2 ground;
    void main(){
       amount=uv;
       ground=position.xz;
       gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
    }
   `,fragmentShader:`
    varying vec2 amount;
    varying vec2 ground;
    // Break the deposit into rough patches fixed to the asphalt.
    float grain(vec2 p){
       vec3 n=fract(p.xyx*vec3(.1031,.1030,.0973));
       n+=dot(n,n.yzx+33.33);
       return fract((n.x+n.y)*n.z);
    }
    void main(){
       vec2 p=ground*vec2(13.71,12.37);
       vec2 k=floor(p),f=smoothstep(vec2(.0),vec2(1.),fract(p));
       float grit=mix(mix(grain(k),grain(k+vec2(1,0)),f.x),
                      mix(grain(k+vec2(0,1)),grain(k+vec2(1)),f.x),f.y);
       float dust=grain(floor(ground*83.));
       dust=mix(dust,.5,smoothstep(.011,.026,length(fwidth(ground))));
       float mass=amount.y*(1.-smoothstep(.28,.61+.43*grit,abs(amount.x)));
       gl_FragColor=vec4(.57,.53,.46,mass*(.029+.074*grit+.035*dust));
    }
   `}),c=new ct(r,l);c.name="Следы уретана",c.frustumCulled=!1,c.visible=!1,n.add(c);let u=!1;function h(){e.length=0,c.visible=!1,u=!1}function d(p){let x=e.at(-1);if(x&&(p.s<x.s||p.s-x.s>1.8)&&h(),p.fall||p.edge){h();return}if(p.slip<.62&&!e.length||x&&e.length&&p.s-x.s<.135)return;let m=Math.cos(p.angle),g=Math.sin(p.angle),w=[];for(let b of[0,1]){let v=b?.325:-.325,T=1-b,M=F(.9,6.2,Math.abs(Math.sin(p.slipAngles[T])*p.speed)),S=p.angle+p.deflect[1-b]+p.slipAngles[1-b];for(let y of[-.098,.098]){let _=p.trucks.loads[2*T+ +(y>0)],C=M*Math.min(1.22,Math.sqrt(Math.max(0,_)*4))*(1-.83*p.moisture),A=.018+.006*F(.05,.41,_),E=A*Math.sin(S),P=A*Math.cos(S);for(let N of[-1,1]){let I=Ce(p.s+v*m-y*g-N*E),k=yt(I,p.l+v*g+y*m+N*P);w.push([k.x,k.y+.0014,k.z,N,C])}}}for(e.push({s:p.s,line:w});e.length>30||p.s-e[0].s>5.4;)e.shift();if(!e.some(b=>b.line.some(v=>v[4]>.001))){h();return}u=!0}function f(p){if(d(p),!u)return;u=!1;let x=0;for(let m of e)for(let[g,w,b,v,T]of m.line)s.setXYZ(x,g,w,b),o.setXY(x,v,T),x++;s.needsUpdate=o.needsUpdate=!0,r.setDrawRange(0,24*(e.length-1)),c.visible=e.length>1}return{reset:h,sample:d,update:f}}var Zf=10,fh=ft/Zf,Ng=bl+"race/pace",Fg=[{name:"Бронза",time:222},{name:"Серебро",time:198},{name:"Золото",time:180}];function Pl(n){return[...Fg].reverse().find(e=>n<=e.time)}function _S(n){return Fg.find(e=>!n||n>e.time)||{name:"Рекорд",time:n}}var jf=(n,e=2)=>(n<0?"−":"+")+Math.abs(n).toFixed(e).replace(".",",")+" с";function kg(n){let e=!1,t,i,r,s=null,o=null,a=null,l=null;try{let f=JSON.parse(n?.getItem(Ng)||"null");Array.isArray(f)&&f.length===fh+1&&f[0]===0&&f.every((p,x)=>Number.isFinite(p)&&p>=0&&p<86400&&(!x||p>f[x-1]))&&(s=f)}catch{}function c(f,p,x){e=p&&f===$n,r=e&&s&&Math.abs(s.at(-1)-x)<.005?s:null,i=[0],t={s:Vi,time:0},l=a=o=null}function u(f,p){if(!f.race)return;if(f.fall&&!l){let m=Math.round(f.fall.velocity*3.6),g=Math.round(3.6*Math.min(f.cornerSpeed||50,f.recommendation||50)),w=f.fall.side*(f.steerIntent||0)>.54,b=m>g+3?"Перед дугой сбросьте до "+g+" км/ч":w?"Отпустите поворот раньше и выровняйте доску":f.check>.19?"Начните слайд раньше, пока есть запас ширины":"Заходите шире и начинайте поворот раньше";l={at:Math.round(f.fall.startS),velocity:m,help:b}}if(!e)return;if(!p){e=!1,a=f.fall?"Падение":"Касание края";return}let x=i.length*Zf;if(f.s>=x&&x<=ft&&i.push(f.done?f.time:Pe(t.time,f.time,J((x-t.s)/Math.max(1e-6,f.s-t.s),0,1))),t.s=f.s,t.time=f.time,f.done&&(o=Pl(f.time)?.name,i.length===fh+1&&(!r||f.time<r.at(-1)))){s=i;try{n?.setItem(Ng,JSON.stringify(i.map(m=>+m.toFixed(5))))}catch{}}}function h(f){if(!r||!e||f.s<20)return null;let p=J(f.s/Zf,0,fh),x=Math.min(fh-1,Math.floor(p));return f.time-Pe(r[x],r[x+1],p-x)}function d(f){let p=_S(f);return p.name+"  ·  "+Lr(p.time,!0)}return{reset:c,tick:u,gap:h,pursuit:d,reason:()=>l,award:()=>o,loss:()=>a}}var ph=["Перевал","Киноварь","Ледник"],bS={"Graphite jersey":[16180156,2305610],"Rib knit":[13876892,1518403],"Jersey stitch":[15256994,6991278],"Indigo thread":[6563358,1452614],"Cotton stitch":[15971952,12183780],"Smoked horn":[5449502,2177609],"Denim seam":[8873034,4883850],"Woven black webbing":[4072478,132e4],"Moulded rubber":[2957083,1055277],"Glove leather":[4530975,1452349],"Black hook and loop":[2301473,1719116],"Rubber pads":[7879206,1467751],"Gunmetal trim":[11952690,6736832],"Graphite seams":[10712663,3707543],"Canvas binding":[7816496,2314331],Topstitching:[16762218,12117334],"White UHMWPE":[13595456,11392862],Wool:[3549990,1715270],"Black canvas":[3744029,1781576],"Charcoal suede":[10239528,4285814],"Heel rubber":[13454113,2669742],"Shoe welts":[11826757,9689292],"Worn ivory rubber":[14798764,13951449],Foxing:[6694945,1477015],"Dark gum tread":[7751204,1385529],"Flat cotton laces":[14403230,9821907],"Contrast stitching":[15054215,8774355]},MS=`
uniform int riderOutfit;
float clothEdge(float d){
  float w=max(.00035,.64*fwidth(d));
  return smoothstep(-w,w,d);
}
float clothStripe(float d,float radius){
  float w=max(.00035,.64*fwidth(d));
  return (1.-smoothstep(radius-w,radius+w,abs(d)))*min(1.,radius/w);
}
`,SS=`
if(riderOutfit!=0){
  vec3 p=vShellRest;
  float u=abs(p.x);
  float arm=smoothstep(.183,.232,u)*smoothstep(1.047,1.202,p.y);
  float sleeve=.615*u-.715*(p.y-1.42)-.22*(p.z+.05);
  float saddle=p.y-1.355-1.276*min(u*u,.029);
  vec3 ink;
  if(riderOutfit==1){
    vec3 ecru=vec3(.82,.715,.49);
    vec3 clay=vec3(.675,.047,.016);
    vec3 oxblood=vec3(.202,.012,.009);
    vec3 honey=vec3(.92,.304,.041);
    ink=mix(clay,oxblood,clothEdge(saddle));
    ink=mix(ink,ecru,.89*clothStripe(saddle+.006,.0025));
    ink=mix(ink,oxblood,clothEdge(.900-p.y));
    // Screen print, with the original red showing through the ridge cuts.
    vec2 q=vec2(p.x,p.y-1.192);
    float printArea=smoothstep(.018,.056,p.z);
    float sun=length(q-vec2(.014,.008));
    float badge=clothEdge(.076-sun);
    float sky=max(.029-.77*abs(q.x+.026),.019-.74*abs(q.x-.052));
    float line=q.y-sky;
    float tail=clothEdge(.105-abs(q.x));
    float field=clothEdge(q.y+.050)*tail;
    float ridge=clothStripe(line,.0055)*tail;
    vec3 scene=mix(honey,ecru,smoothstep(.010,.09,q.y));
    scene=mix(oxblood,scene,clothEdge(line));
    scene=mix(scene,clay,clothStripe(q.y-.038,.0023)+clothStripe(q.y-.052,.0023));
    ink=mix(ink,scene,printArea*badge);
    ink=mix(ink,ecru,printArea*ridge*field);
    ink=mix(ink,honey,printArea*clothStripe(q.y+.032+.152*abs(q.x),.0025)*field);
    // Sleeve tape stays perpendicular to the extended upper arm.
    vec3 cuff=mix(clay,oxblood,clothEdge(sleeve-.336));
    cuff=mix(cuff,ecru,clothStripe(sleeve-.241,.023));
    cuff=mix(cuff,honey,clothStripe(sleeve-.278,.006));
    ink=mix(ink,cuff,arm);
  }else{
    // Early alpine racing shell. A broad asymmetric wedge wraps the
    // torso, with a second diagonal on the sleeves and a narrow lime welt.
    vec3 snow=vec3(.705,.817,.845);
    vec3 pool=vec3(.009,.504,.458);
    vec3 sea=vec3(.007,.236,.261);
    vec3 night=vec3(.010,.028,.083);
    vec3 citrus=vec3(.586,.877,.083);
    float slash=p.y-1.137-.654*p.x+.072*p.z;
    ink=mix(night,sea,clothEdge(slash+.088));
    ink=mix(ink,pool,clothEdge(slash+.012));
    ink=mix(ink,snow,clothEdge(slash-.124));
    ink=mix(ink,citrus,clothStripe(slash-.103,.0052));
    ink=mix(ink,night,clothStripe(slash-.139,.0044));
    float bib=p.y-1.388+.255*u-.112*p.x;
    ink=mix(ink,night,clothEdge(bib)*.97);
    ink=mix(ink,pool,.91*clothStripe(bib-.012,.0055));
    float angle=sleeve+.48*p.z-.116*p.x;
    vec3 racer=mix(night,pool,clothEdge(angle-.161));
    racer=mix(racer,snow,clothEdge(angle-.241));
    racer=mix(racer,night,clothEdge(sleeve-.380));
    racer=mix(racer,citrus,clothStripe(angle-.213,.0083));
    ink=mix(ink,racer,arm);
  }
  diffuseColor.rgb=ink;
}
`,wS=`
if(riderOutfit!=0){
  vec3 p=vShellRest;
  if(riderOutfit==1){
    // Bone-white shell, a divided racing band and an enamel sun at the nape.
    float band=p.x+.039-.12*p.z;
    vec3 ivory=vec3(.851,.748,.546);
    vec3 oxide=vec3(.681,.050,.014);
    vec3 lacquer=mix(ivory,oxide,clothStripe(band,.017));
    lacquer=mix(lacquer,vec3(.197,.021,.009),clothStripe(band-.026,.004));
    lacquer=mix(lacquer,ivory,clothStripe(band+.006,.0023));
    vec2 disc=p.xy-vec2(.042,1.695);
    float ridge=max(.006-.81*abs(disc.x+.009),.003-.65*abs(disc.x-.012));
    vec3 enamel=mix(vec3(.263,.027,.014),oxide,clothEdge(disc.y-ridge));
    enamel=mix(enamel,ivory,clothStripe(disc.y-ridge,.0021));
    float stamp=clothEdge(.029-length(disc))*smoothstep(.021,.051,p.z);
    diffuseColor.rgb=mix(lacquer,enamel,stamp);
  }else{
    // Teal crown and two sweeping speed lines, continuing over
    // the rear vents. The lower rubber lip and adjuster stay unpainted.
    float plane=p.y-1.696-.418*p.x+.256*p.z;
    vec3 paint=mix(vec3(.006,.013,.043),vec3(.012,.417,.368),clothEdge(plane));
    paint=mix(paint,vec3(.768,.881,.835),clothStripe(plane-.021,.0095));
    paint=mix(paint,vec3(.645,.909,.101),clothStripe(plane+.007,.0043));
    paint=mix(paint,vec3(.010,.026,.067),clothStripe(p.x-.046,.007));
    diffuseColor.rgb=paint;
  }
}
`,TS=`
if(riderOutfit!=0){
  vec3 p=vShellRest;
  float grey=dot(diffuseColor.rgb,vec3(.23,.58,.19));
  if(riderOutfit==1){
    diffuseColor.rgb=grey*vec3(.71,.64,.59)+vec3(.0009,.0006,.0004);
  }else{
    float outside=abs(p.x)-(.204-.129*p.y);
    float leg=clothEdge(.781-p.y)*clothEdge(p.y-.171);
    float pad=abs(p.y-.506+.118*p.z)-.101;
    vec3 fabric=vec3(.71,1.075,1.291)*grey;
    fabric=mix(fabric,.42*fabric+vec3(.003,.007,.013),clothEdge(-pad)*leg);
    fabric=mix(fabric,vec3(.012,.103,.106)+grey*.25,clothEdge(outside-.05)*leg);
    fabric=mix(fabric,vec3(.063,.393,.327),clothStripe(outside-.044,.0026)*leg);
    diffuseColor.rgb=fabric;
  }
}
`,AS=new Map([["Pacific navy plaid",["map_fragment",SS]],["Charcoal denim",["map_fragment",TS]],["Matte pine shell",["color_fragment",wS]]]);function ES(n,e,t,i){let r=n.onBeforeCompile,s=n.customProgramCacheKey()+"-outfits-"+n.name,o="#include <"+t+">",a=t==="color_fragment"?i+`
`+o:o+`
`+i;n.customProgramCacheKey=()=>s,n.onBeforeCompile=function(l,c){r.call(this,l,c),l.uniforms.riderOutfit=e,l.fragmentShader=MS+l.fragmentShader.replace(o,a)},n.needsUpdate=!0}var $f=new WeakMap;function Ug(n){if($f.has(n))return $f.get(n);let e={value:0},t=new Set,i=[];n.traverse(s=>{if(!s.isMesh)return;let o=s.material;if(!o||t.has(o))return;t.add(o);let a=AS.get(o.name);a&&ES(o,e,...a);let l=bS[o.name];if(l){let c=o.color.clone();i.push([o.color,[c,...l.map(u=>c.clone().setHex(u))]])}});let r=s=>{let o=s===1||s===2?s:0;if(o!==e.value){e.value=o;for(let[a,l]of i)a.copy(l[o])}};return $f.set(n,r),r}var{sqrt:Og,abs:Wn,max:ar,sin:Yt}=Math,Bg=new z(1,0,0),Ll=new z(0,1,0),zg=new z(0,0,1),mh=new Pt,cs=(n,e)=>new Pt().setFromAxisAngle(n,e),Jt=(n,e=0,t=0)=>cs(zg,t).multiply(cs(Ll,e)).multiply(cs(Bg,n)),ln=n=>n.getWorldPosition(new z),js=n=>n.getWorldQuaternion(new Pt),Vg=(n,e)=>js(n).invert().multiply(e);function Il(n,e){let t=n.clone().normalize(),i=t.clone().cross(e).normalize();return new Pt().setFromRotationMatrix(new tt().makeBasis(t,i.clone().cross(t),i))}function Zs(n,e,t=1){n.quaternion.slerp(Vg(n.parent,e),t),n.updateMatrixWorld(!0)}function ia(n,e,t,i,r,s){let o=ln(n),a=e.position.length(),l=t.position.length(),c=i.clone().sub(o),u=J(c.length(),Wn(a-l)+1e-5,a+l-1e-4),h=c.normalize(),d=J((u*u+a*a-l*l)/(2*u),-a,a),f=r.clone().addScaledVector(h,-r.dot(h)).normalize(),p=o.clone().addScaledVector(h,d).addScaledVector(f,Og(ar(0,a*a-d*d))),x=e.quaternion.clone(),m=(w,b,v)=>{let T=ln(w),M=ln(b).sub(T).normalize(),S=v.clone().sub(T).normalize();Zs(w,new Pt().setFromUnitVectors(M,S).multiply(js(w)))},g=n.quaternion.clone();m(n,e,p),m(e,t,i),s<1&&(n.quaternion.slerp(g,1-s),e.quaternion.slerp(x,1-s),n.updateMatrixWorld(!0))}function Fr(n,e){let t=n.s,i=n.l;for(let l=0;l<4;l++){let c=Ce(t),u=yt(c,i),h=e.x-u.x,d=e.z-u.z;t+=(h*c.si-d*c.co)/ar(.6,1-c.k*i),i+=h*c.co+d*c.si}let r=Ce(t),s=yt(r,i),o=yt(Ce(t+.044),i).sub(yt(Ce(t-.044),i)),a=yt(r,i+.044).sub(yt(r,i-.044));return{point:s,normal:a.cross(o).normalize(),l:i,s:t}}function Gg(n,e,t,i){let r={};n.traverse(u=>{u.isBone&&(r[u.name]=u)});let s=[-1,1].map(u=>{let h=u<0?"l":"r",d=C=>r[C+"_"+h],f=d("upperarm"),p=d("lowerarm"),x=d("hand"),m=d("index_01").position,g=d("pinky_01").position,w=m.clone().lerp(g,.5),b=m.clone().sub(g).cross(w).multiplyScalar(-u).normalize(),v=Il(w,b).invert(),T=w.length()*.51,M=d("thumb_01"),S=d("thumb_02"),y=S.position.clone().add(d("thumb_03").position).normalize().cross(b).normalize(),_=[];for(let C of["index","middle","ring","pinky"])for(let A of["01","02","03"])_.push(d(C+"_"+A));return{i:h,n:u,collar:d("clavicle"),shoulder:f,elbow:p,hand:x,handFrame:v,radius:T,fingers:_,thumbAxis:y,thumb:M,distal:S,palm:w.normalize(),length:p.position.length()+x.position.length()}}),o=[];n.traverse(u=>{u.morphTargetInfluences?.length&&o.push({node:u,original:u.morphTargetInfluences.slice(),release:u.userData.sewn==="flannel"?.87:u.userData.sewn==="tee"?.29:0})});function a(){for(let{node:u,original:h}of o)for(let d=0;d<h.length;d++)u.morphTargetInfluences[d]=h[d]}function l(u){let h=(1-.99*F(.08,.98,u.air))*(1-.64*F(0,.54,u.fall?.time||0))*(1-.86*(u.push?.blend??0));for(let{node:d,original:f,release:p}of o)for(let x=0;x<f.length;x++)f[x]=d.morphTargetInfluences[x],d.morphTargetInfluences[x]*=h*(1-u.reach*p)}function c(u,h){let{lateral:d,look:f,release:p,pace:x,steer:m,change:g,slip:w,entry:b,regrip:v,shoe:T,load:M,wash:S,feet:y}=h,_=u.air,C=u.handSide,A=u.reach,E=u.fall;l(u);let P=js(t),N=js(e),I=B=>B.applyQuaternion(P),k=(B,ie,re)=>Zs(r[B],P.clone().multiply(ie),re),U=(B,ie)=>{r.pelvis.position.lerp(B,ie),r.pelvis.updateMatrixWorld(!0)},V=u.time,W=J(d,-.56,.56),G=J(u.flutter,0,1.3),O=-.74*W,Z=u.stream,_e=.009*Yt(V*4.4+.68),ye=C>0,fe=E?.time||0,j=E?F(.003,E.touch+.055,fe):0,ne=E?F(.003,E.touch+.061,fe):0,Q=E?F(E.touch+.04,E.touch+.52,fe):0,be=E?Math.exp(-(((fe-E.touch-.1)/.087)**2)):0,{hold:he,yaw:ve,across:Ae,pressure:Se,compact:Fe,breath:Be,riding:Ke}=h,rt=.104*y.catchUp+.048*y.front,De=he?Ce(u.s+J(.63*u.speed,5,21)).a-u.heading:0,Ie=J(.58*De-.42*u.slideAngle,-1.114,1.114),We=Pe(J(f+rt+h.gaze,-.78,.78),Ie,he),Ze=(B,ie)=>{for(let[re,K,Y,ue]of B)k(re,Jt(K,Y,ue),ie)},nt=-.143+.086*p+.012*Yt(2.07*V)*(1-y.active)-.031*(b+v)-.018*y.heave-.026*y.bias+.025*y.force+.055*Fe-.009*Be;if(k("neck_01",Jt(-.81+.34*p-.026*y.bias+.052*Fe,-.62*We-.076*p+.064*Fe,O*.52+.52*y.roll-.043*y.catchUp+.063*Fe),.76),k("head",Jt(nt-.78*y.pitch,-We,O*.29+.026*g+.83*y.roll-.037*y.catchUp+.038*Fe),1),Fe){let B=Fe*(.216-.096*Wn(y.lead));for(let{n:ie,i:re}of s){let K=r["clavicle_"+re],Y=Jt(0,-B,.021*Fe-.028*ie*Be),ue=Vg(t,js(K));Zs(K,P.clone().multiply(Y).multiply(ue))}}if(he){let B=-Ae*(.342+.089*Se)-.052*W,ie=.57*ve,re=.016*g*Ae-.041*v+.008*u.loadPulse;U(new z(Ae*(.171+.059*Se)-.025+.021*W,.356-.014*Ae-.018*Se+re,-.032*Ae-.031*Se),he),Ze([["pelvis",-.045,-.895+.099*Ae,B*.39],["spine_01",-.212,-.618+.39*ie,B*.64],["spine_02",-.464,-.376+.76*ie,B*.86],["spine_03",-.659-.037*Se,-.182+ie,B],["neck_01",-.457,-.08-.59*We,B*.54],["head",-.103-.019*Se,-We,B*.25]],he);for(let{n:K,i:Y}of s){let ue=K*Ae;k("clavicle_"+Y,Jt(-.576,-.188+ie,B-.078*K*ue),he);let de=.074*G*Yt(Z*2.7+K);for(let pe of["front","back"]){let te=pe==="back",me="flannel_"+pe+"_"+Y;k(me+"1",Jt(te?-.928:-.624,-.326+.84*ie,B*.79+.067*K),he),k(me+"2",Jt((te?-1.31:-1.087)+de,-.17+.54*ie+.26*u.flowAngle,B*.61+.076*K),he)}}}he&&i(h);let X=u.push?.blend??0,st=1-u.tuck*(1-X),Ye=ar(st+.27*st*(1-st),he);if(Ye>0){let B=Ll.clone().applyQuaternion(N),ie=J(1.38*d+.12*m,-1,1),re=.47*u.check+.51*w+.33*v;for(let K of s){let{n:Y,collar:ue,shoulder:de,elbow:pe,hand:te}=K,me=Y<0,we=Y*ie,Le=Ke*Ye*(1-Ye),H=Ye-.27*Y*Le,xe=(.024*Yt(3.21*V+1.84*Y)+.013*Yt(5.17*V-.68*Y))*(1-y.active)-.059*Y*y.lead-.037*Y*y.split+.024*y.heave-.017*y.bias,se=(me?.262:.347)-.047*we+.082*re+.068*T+.031*Wn(g)+.073*S+.028*Wn(y.catchUp)-.037*Y*y.catchUp+Ke*(me?-.021:.041)+.12*Le,Te=(me?-.306:-.253)-.131*we+.196*re+.135*T+.075*Y*g+xe+.091*S-we*(.052*M+.097*S)+.036*Y*Ke-.128*Y*Le,Ee=(me?-.129:.084)+.108*we+.083*g*Y+.041*x+.044*Y*m-.22*u.sway+.087*Y*S+Y*(.07*y.lead+.042*y.spring+.058*Ke+.122*Le),le=H*(1-X)*(1-_)*(1-A)*(1-he);if(le>0){let Dt=-.27*Ee+.068*we+.034*T-.04*Y*y.catchUp,jt=.254*(Te+.28)+.041*(re+T)+.027*Y*y.catchUp;ue.quaternion.premultiply(Jt(0,Y*le*Dt,Y*le*jt)),ue.updateMatrixWorld(!0)}let Re=new z(Y*se-.048*g,Te,Ee).clampLength(.32,K.length-.027);if(he){let Dt=.5+.5*Y*Ae,jt=new z(Y*(.428-.061*Dt+.034*Se),.049-.201*Dt+.045*Se+.46*xe-.052*v,-.163+.206*Dt+.033*Y*g).clampLength(.32,K.length-.021);jt.applyAxisAngle(Ll,.53*ve),Re.lerp(jt,he)}let Ne=ln(de).add(I(Re)),ut=B.dot(Ne.clone().sub(e.position));ut<.24&&Ne.addScaledVector(B,.24-ut);let it=I(new z(Y*.52,-.122-.16*re,.95));ia(de,pe,te,Ne,it,H);let Vt=.019*Yt(3.21*V+1.84*Y-.49)*(1-y.active)+.056*Y*y.spring,Zt=(me?.045:-.31)+.071*we+.06*re+.091*S+Vt+.118*he*Y*Ae;te.quaternion.slerp(Jt(Zt-.17*Le,(me?.22:.07)-.085*Y*S,-Y*.24+.085*g+.097*we*M),H);for(let Dt of K.fingers)Dt.quaternion.slerp(mh,Ye*(.13+.25*re+.22*S+.16*he));te.updateMatrixWorld(!0)}}let D=(1-Ye)*(1-A)*(1-_)*(1-X);if(D>0&&!E){let B=Fe*(1-.63*S),ie=J(.5*y.lead+1.04*W,-1,1),re=ar(0,-ie),K=P.clone().multiply(Jt(0,-.116-.31*ie+.27*re,.073-.64*W+.28*y.roll-.039*y.catchUp)),Y=Bg.clone().applyQuaternion(K),ue=Ll.clone().applyQuaternion(K),de=zg.clone().applyQuaternion(K),pe=ln(r.pelvis).addScaledVector(Y,.012-.006*y.spring-.045*ar(0,ie)).addScaledVector(ue,.008+.021*y.force+.009*y.heave+.008*Be).addScaledVector(de,.197+.009*re-.006*y.force+.006*y.bias-.013*Wn(y.catchUp));for(let{n:te,shoulder:me,elbow:we,hand:Le,fingers:H,handFrame:xe,thumb:se,distal:Te,thumbAxis:Ee,palm:le}of s){let Re=.5-.5*te*h.edge,Ne=Yt(2.07*V+.53*te)*(1-y.active)+.55*y.heave-.24*y.bias-.41*te*y.split,ut=S*(.54+.46*Re),it=te*(.036*Ne+.064*M+.11*ut)+.063*y.lead;if(ut>.001||y.active){let Dt=ar(0,te*y.catchUp),jt=I(new z(te*(.074*ut+.032*Wn(y.lead)+.056*Dt)-.015*y.lead-.013*y.spring,(.043+.065*Re)*ut-.018*y.force+.011*y.heave-.022*te*y.lead,-.019*ut+.019*y.bias+.016*te*y.catchUp)),wn=ln(we).sub(ln(me)).add(I(new z(.017*te*y.bias+.063*y.lead+.036*te*Wn(y.lead)+.06*te*Dt+.094*te*ut,-.058*te*y.lead-.03*te*y.catchUp+.025*y.heave+.026*ut,.024*te*y.split-.024*y.bias))),_n=ln(Le).add(jt);if(B){let rn=pe.clone().addScaledVector(Y,te*(.097+.009*Wn(y.catchUp)+.079*ut)).addScaledVector(ue,-.009*te+.023*ut);_n.lerp(rn,B);let Tn=ar(0,-te*y.lead);wn.addScaledVector(ue,(.012-.018*te+.068*Tn)*B).addScaledVector(Y,(.196+.082*Tn+.036*re*(te<0))*te*B)}if(ia(me,we,Le,_n,wn,D),B){let rn=Y.clone().multiplyScalar(-te).addScaledVector(de,.106).addScaledVector(ue,-.092),Tn=ln(Le).sub(ln(we)).normalize();rn.lerp(Tn,.18+.14*(1-F(.31,.77,rn.dot(Tn))));let kn=de.clone().negate().addScaledVector(ue,.31+.047*te+.078*y.split);Zs(Le,Il(rn,kn).multiply(xe),D*B)}}Le.quaternion.multiply(Jt((.023*Ne+.037*y.heave)*D,(-.053*ut+.046*y.catchUp)*D,it*D));let Vt=D*B*(1-ut)*(.92+.048*Ne+.08*M),Zt=D*J(.023+.022*Ne+.24*ut,0,.34);for(let Dt=0;Dt<H.length;Dt++){let jt=(Dt%3===0?.37:Dt%3===1?.71:.58)+.044*Math.floor(Dt/3);H[Dt].quaternion.slerp(mh,Zt-Vt*jt)}se.quaternion.multiply(cs(le,-.165*te*Vt)),Te.quaternion.multiply(cs(Ee,.216*Vt)),Le.updateMatrixWorld(!0)}}if(u.push?.blend>0){let{phase:B,t:ie,z:re,blend:K,stroke:Y}=u.push,ue=B==="ready"||B==="prep"?1:Y===1&&B==="drive"?1-F(.02,.71,ie):0,de=u.idleTime||0,pe=ue*Yt(1.87*de),te=ue*(.69*Yt(1.15*de)+.31*Yt(2.24*de)),me=F(1.7,5.25,u.speed),we=.51*me+(B==="drive"?Yt(Math.PI*ie)*(1-.81*me):0),Le=B==="return"?Yt(Math.PI*ie)*(1-.46*me):0,H=Pe(F(-.22,.34,re),.46,.434*me),xe=2*H-1,se=(B==="drive"?1:B==="return"?-1:0)*Yt(Math.PI*ie),Te=m*(1+.59*(1-F(0,5,u.speed))),Ee=.82*u.roll-.23*W-.155*Te,le=.25+.248*we+.12*H+.064*Le-.016*pe,Re=-.025+.206*xe+.014*te-.098*Te;U(new z(.074-.085*H-.035*we-.054*Le-.75*Yt(u.roll)+.013*te+.048*Te,.797-.079*we-.047*H+.016*Le+.004*Yt(2.07*V)+.004*pe,-.084-.065*we-.019*H-.016*Le),K),Ze([["pelvis",-.045,-.148-.155*xe,Ee*.55],["spine_01",-.32*le,-.105+.029*xe,Ee*.65],["spine_02",-.73*le,-.059+.125*xe,Ee*.83],["spine_03",-le,Re,Ee+.055*xe],["neck_01",-.71*le,-.45*We+.025*xe,Ee*.62],["head",-.081-.042*we-.009*pe,-We+.043*te,Ee*.23-.012*te]],K);for(let Ne of s){let{i:ut,n:it,shoulder:Vt,elbow:Zt,hand:Dt}=Ne,jt=it*xe*(1-.65*ue),wn=.124*jt+.067*it*se,_n=.048*jt+.029*we-.043*ue+.025*it*Te;k("clavicle_"+ut,Jt(-le*.79,Re+it*wn,Ee+it*(.075+_n)),K);for(let kn of["front","back"]){let An=kn==="back",vi="flannel_"+kn+"_"+ut;k(vi+"1",Jt(-le*.82-(An?.093:.013),.66*Re+.045*it,Ee+.041*it),K),k(vi+"2",Jt(-le*.44-(An?.15:.04)-.27*G-.16*we,.32*Re+.081*it,Ee*.56+.054*it),K)}let rn=new z(it*(.141+.081*we+.049*Le-(.011-.016*it)*ue),-.411+.067*Wn(jt)+.069*we-.119*ue+.006*pe-.061*it*Te+.024*jt*(1-ue),-.065-.245*jt+.054*it*we-.013*it*te).clampLength(.32,Ne.length-.027+(.017+.005*it)*ue),Tn=ln(Vt).add(I(rn));ia(Vt,Zt,Dt,Tn,I(new z(it*(.385-.075*ue+.061*jt),-.23,.88)),K),Dt.quaternion.slerp(Jt(-.082+.099*jt+.026*pe,.048,-.125*it+.048*te),K),Dt.updateMatrixWorld(!0)}}if(!_&&!A&&!E)return;function R(B){B.start=ln(B.hand),B.before=js(B.hand);let ie=ln(B.shoulder),re=ln(B.elbow).sub(ie);B.startShoulder=ie;let K=B.start.clone().sub(ie).normalize();B.startPole=re.addScaledVector(K,-re.dot(K)).normalize()}for(let B of s)R(B);if(_){let B=.29*W+.14*We;U(new z(-.026+.31*W,.817-.106*W*W+.007*Yt(3.2*V)-.011*G-.024*Wn(g),.015-.031*u.loadPulse),_),Ze([["pelvis",-.022,-.81,O*.41],["spine_01",-.073,-.58,O*.82],["spine_02",-.16,-.33,O],["spine_03",-.137+_e,-.12-B,O],["neck_01",-.167,-.09-We*.43,O*.56],["head",-.058+_e*.35,-We,O*.21]],_);for(let{n:ie,i:re}of s){k("clavicle_"+re,Jt(-.07,-.09-B,O+.19*ie),_);for(let K of["front","back"]){let Y=K==="back",ue="flannel_"+K+"_"+re,de=re==="l"?u.leftFill:u.rightFill,pe=G*(.076*Yt(2.84*Z+ie)+.045*Yt(Z*5.12-1.6*ie));k(ue+"1",Jt(-.12-(Y?.172:.092)*G-.085*de,-.26+ie*.19+.16*u.flowAngle,O*.75+ie*(.045+.08*de)),_),k(ue+"2",Jt(-.11-(Y?.56:.41)*G+pe-(Y?.234:.27)*de,-.21+ie*.24+.38*u.flowAngle,O*.53+ie*(.11+.13*de+pe)),_)}}}if(A){let B=ye?1:0,ie=.014*u.check+.01*Wn(u.lean)+.031*v+.017*b,re=he*(.028+.034*B+.013*Se-.013*v),K=J(4.7*(u.pressure-.55),0,1);U(new z(C*(.231-.056*B+.056*Wn(W)+.023*he),.229+.023*B-ie+re,.053-.071*B-.018*u.check-.039*K),A);let Y=Yt(Math.PI*A);r.pelvis.position.z+=(ye?.086:.028)*Y,r.pelvis.position.y+=.032*Y,r.pelvis.updateMatrixWorld(!0);let ue=J(Math.atan2(u.v,ar(2,u.u)),-.34,.34),de=Pe(-.43*ue-.16*u.sway,.491*ve-.104*Ie,he),pe=-C*(.68+.046*Wn(W)+.043*he),te=(ye?-.071:.059)*(.42+.58*K)-.038*B*(1-F(.18,.7,Wn(ve)));Ze([["pelvis",-.06,-.93+.18*B,-C*.182],["spine_01",-.37,-.46-.18*B+.23*de,pe*.54],["spine_02",-.712+.6*te,-.18-.26*B+.65*de,pe*.89],["spine_03",-1.046-.037*B+te,-.015-.314*B+.9*de,pe],["neck_01",-.68,-.08-.21*B-.51*We+.37*de,pe*.69],["head",-.142,-.065*B-.91*We,pe*.28]],A);for(let{n:me,i:we}of s){let Le=me===C;k("clavicle_"+we,Jt(-.82,-.19-(Le?.04*B:0)+de,pe-(Le?.15:.04)*C),A);for(let H of["front","back"]){let xe=H==="back",se="flannel_"+H+"_"+we,Te=G*.08*Yt(Z*3.1+me);k(se+"1",Jt(xe?-1.07:-.75,-.24-.13*B+.64*de,pe*.7+.065*me),A),k(se+"2",Jt((xe?-1.395:-1.22)+Te,-.14+.31*u.flowAngle+.38*de,pe*.44+.091*me),A)}}}if(A&&i(h),E){let B=-E.side,ie=Pe(-1.08,-1.439,Q)-.047*be;U(new z(B*(.122+.045*Q),.121-.042*Q-.024*be,.082+.04*Q),j),Ze([["pelvis",ie*.83,-.23,-B*.24],["spine_01",ie*.88,-.08,-B*.17],["spine_02",ie*.95,.014,B*.07],["spine_03",ie,.065*B,B*.133],["neck_01",ie+.18,.15*B,B*.24],["head",ie+.52,.35*B,B*.19]],j);for(let{i:re,n:K}of s){k("clavicle_"+re,Jt(ie,.093*K,.06*K),j);for(let Y of["front","back"])for(let ue of[1,2])k("flannel_"+Y+"_"+re+ue,Jt(ie-.07,-.076,.084*K),j)}}function q(B,ie,re,K=.68){Zs(B.hand,ie.multiply(B.handFrame),re);for(let Y of B.fingers)Y.quaternion.slerp(mh,K*re);B.hand.updateMatrixWorld(!0)}function ee(B,ie,re){let{n:K,shoulder:Y,elbow:ue,hand:de,radius:pe,length:te}=B,me=ln(Y),we=.109*(1-F(.17,.695,Wn(ve))),Le=re?new z(K*(.32-.053*Q),0,-.218-.038*K*E.side):new z(K*(K<0?.224:.214),0,K<0?-.035:-.116-we),H=me.clone().add(Le.applyQuaternion(N)),xe,se,Te,Ee=he*Se,le=new z(K*(re?.48:.84-.28*Ee),0,re?-.81:-.52-.31*Ee).applyQuaternion(N);for(let _n=0;_n<3;_n++){let rn=Fr(u,H);se=rn.normal,xe=le.clone().addScaledVector(se,-se.dot(le)).normalize(),Te=rn.point.clone().addScaledVector(se,.04755).addScaledVector(xe,-pe);let Tn=Te.clone().sub(me),kn=Tn.dot(se);if(!_n&&!E&&!re&&u.hand>.79){let Ci=.026-te-kn;if(Ci>0){let oo=Ci<.022?Ci*Ci/.044:Ci-.011,ao=me.clone().sub(ln(B.collar)),xs=ao.length(),Ta=ao.dot(se),Yl=Math.asin(J(Ta/xs,-1,1))-Math.asin(J((Ta-oo)/xs,-1,1)),Yh=se.clone().cross(ao).normalize();Zs(B.collar,cs(Yh,Math.min(.34,Yl)).multiply(js(B.collar)),F(.79,.98,u.hand)),H.sub(me),me.copy(ln(Y)),H.add(me);continue}}let An=Tn.addScaledVector(se,-kn),vi=An.length(),Hr=Og(ar(0,(te-.008)**2-kn*kn));if(vi<Hr+1e-5)break;H.addScaledVector(An,(Hr-vi)/ar(vi,1e-4))}let Re=re?ie:F(.035,.895,u.hand),Ne=F(.01,re?.78:.694,Re),ut=new z(K*(re?.53:.47),-.04,.82).applyQuaternion(N),it=me.clone().sub(B.startShoulder),Vt=B.start.clone().addScaledVector(it,re?1:.81).lerp(Te,Re),Zt=Yt(Math.PI*Re),Dt=re?0:.092*F(.015,.23,Re)*(1-F(.39,.75,Re));Vt.addScaledVector(se,(.057+Dt)*Zt),Vt.addScaledVector(new z(K*.105,0,-.061).applyQuaternion(N),Zt);let jt=B.startPole.clone().lerp(ut,F(0,.68,Re));jt.addScaledVector(new z(K*.21,-.08,.12).applyQuaternion(N),Zt),ia(Y,ue,de,Vt,jt.normalize(),1);let wn=Il(xe,se).multiply(B.handFrame);Zs(de,B.before.clone().slerp(wn,Ne));for(let _n of B.fingers)_n.quaternion.slerp(mh,Ne);B.thumb.quaternion.slerp(cs(B.thumbAxis,.422),Ne),B.distal.quaternion.slerp(cs(B.thumbAxis,.132),Ne),B.thumb.updateMatrixWorld(!0)}for(let B of s){let{n:ie,shoulder:re,elbow:K,hand:Y}=B;if(_){let ue=.032*Yt(V*3.14+ie)+.009*Yt(Z+ie),de=.089*G+.047*ie+.058*ie*g,pe=new z(ie*(.479+ue*.21),-.068+ie*(.29*O+.062*g)+ue,de),te=ln(re).add(I(pe.clampLength(0,B.length-.012)));ia(re,K,Y,te,I(new z(.12*ie,-.63,.67)),_),q(B,Il(I(new z(ie,.049+ue,.081)),I(new z(0,.29,1))),_,.73)}if(A)if(_&&R(B),ie===C)ee(B,F(.052,.98,A),!1);else{let ue=ye?new z(-.33,-.286,.033):new z(.382,-.16,-.155);if(ue.y+=.028*Yt(3.6*V)+.132*u.check+.053*w-.047*v,ue.z+=.15*u.sway+.067*ie*g,he){let te=ye?.027+.128*Se:-.121+.059*Se,me=new z(.466*ie,te-.079*v,-.096+.049*Se);ue.lerp(me.applyAxisAngle(Ll,.76*ve),he)}ue.clampLength(0,B.length-.025);let de=ln(re).add(I(ue));ia(re,K,Y,de,I(new z(ie,-.37,.69)),A);let pe=ln(Y).sub(ln(K)).normalize().add(I(new z(ie*.109,-.256,-.064)));q(B,Il(pe,I(new z(0,1,.21))),F(.16,.96,A),.39)}ne&&((A||_)&&R(B),ee(B,ne,!0))}}return{restore:a,update:c}}var xi=z,us=Pt,yh=tt,Jf=new xi(1,0,0),xh=new xi(0,1,0),Qf=new xi(0,0,1),oa=.325,Hg=.196,Jn=.036,sa=.096,vh=.034*36/Math.hypot(36,33),ep=vh*33/36,{abs:aa,sin:gh,cos:ra,atan2:CS,asin:RS}=Math,Dl=n=>-Math.sign(n)*.5*F(0,.271,aa(n)),la=n=>1-F(.008,.268,aa(n));function Xg(n,e){let t=-Dl(e)*n.twist,i=la(e)*n.flex,r=(la(e+5e-4)-la(e-5e-4))*n.flex*1e3,s=new xi(0,sa,e),o=new us().setFromAxisAngle(Jf,Math.atan(r)).multiply(new us().setFromAxisAngle(Qf,t)),a=s.clone().sub(s.applyQuaternion(o));return a.y-=i,new yh().makeRotationFromQuaternion(o).setPosition(a)}function PS(n){let e=n.find(l=>l.material.name.startsWith("Coarse")).geometry.attributes.position,t=n.find(l=>l.material.name.startsWith("Pine green")).geometry,i=n.find(l=>l.material.name.startsWith("Clear-coated maple")).geometry,r=t.attributes.position,s=i.attributes.position,o=s.count/10;function a(l,c,u){let h=aa(aa(l.getZ(c))-oa),d=.0067*F(.045,.071,aa(l.getX(c)))*(1-F(.037,.081,h));return Math.max(0,u-.013+d-l.getY(c))}for(let l=0;l<r.count;l++)r.setY(l,r.getY(l)+a(r,l,e.getY(l)));for(let l=0;l<o;l++){let c=a(s,l,s.getY(l+9*o)+68e-5);for(let u=l;u<5*o;u+=o)s.setY(u,s.getY(u)+c)}for(let l of[t,i])l.attributes.position.needsUpdate=!0,l.computeVertexNormals()}function tp(n){let e=n.attributes.position,t=new Float32Array(e.count*3),i=new Float32Array(e.count*3),r=new Float32Array(e.count*3),s=n.attributes.normal,o=new Float32Array(e.count*3),a=new Float32Array(e.count*3);for(let l=0;l<e.count;l++){let c=e.getX(l),u=e.getY(l)-sa,h=e.getZ(l),d=-Dl(h);t[3*l+1]=-.002*la(h),i[3*l]=-.05*u*d,i[3*l+1]=.05*c*d,r[3*l]=-.00125*c*d*d,r[3*l+1]=-.00125*u*d*d;let f=s.getX(l),p=s.getY(l),x=1e3*(Dl(h-5e-4)-Dl(h+5e-4));o[3*l+2]=2*(la(h+5e-4)-la(h-5e-4))*p,a[3*l]=-.05*p*d,a[3*l+1]=.05*f*d,a[3*l+2]=.05*x*(f*u-p*c)}n.morphAttributes.position=[t,i,r].map(l=>new at(l,3)),n.morphAttributes.normal=[o,a,new Float32Array(e.count*3)].map(l=>new at(l,3)),n.morphTargetsRelative=!0}function IS(n){let e=n.getObjectByName("Deck").children;PS(e);for(let t of e)tp(t.geometry),t.updateMorphTargets();return t=>{let i=t.twist/.05;for(let r of e){let s=r.morphTargetInfluences;s[0]=t.flex/.002,s[1]=i,s[2]=i*i}}}function LS(n){let e=n.children.find(p=>p.material?.name.startsWith("Black powdercoat")),t=e.geometry.attributes.position,i=e.geometry.index.array,r=i.length;function s(p){let x=p-1;for(;r>0;){let m=i[r-3],g=i[r-2],w=i[r-1];if(Math.max(m,g,w)<x)break;x=Math.min(x,m,g,w),r-=3}return x}let o=s(t.count),a=s(o),l=new Float32Array(o-a);for(let p=a;p<o;p++){let x=(t.getY(p)*vh+t.getZ(p)*ep)/.034;l[p-a]=F(.012,.032,x)}e.geometry=e.geometry.clone();let c=e.geometry.attributes.position.setUsage(Bs),u=new us,h=new xi,d=new xi,f=new xi(0,vh,ep);return(p,x)=>{u.copy(n.quaternion).invert(),h.copy(x).applyQuaternion(u),d.copy(f).applyMatrix4(p).sub(f),d.y-=Jn,d.negate().applyQuaternion(u);for(let m=a;m<t.count;m++){let g=m<o?d:h,w=m<o?l[m-a]:1;c.setXYZ(m,t.getX(m)+g.x*w,t.getY(m)+g.y*w,t.getZ(m)+g.z*w)}c.clearUpdateRanges(),c.addUpdateRange(a*3,3*(t.count-a)),c.needsUpdate=!0}}function DS(n,e){let t=LS(e),i=n.children.find(d=>d.material?.name.startsWith("High-rebound")),r=i.geometry.attributes.position;i.geometry=i.geometry.clone();let s=i.geometry.attributes.position.setUsage(Bs),o=new Float32Array(s.count),a=-1/Math.hypot(1,.66),l=.66*a,c=new xi(0,a,l),u=new xi(0,.0758-Jn,.006).addScaledVector(c,.032),h=new xi;for(let d=0;d<s.count;d++){let f=r.getX(d),p=r.getY(d)-.0758,x=r.getZ(d)-.006,m=a*p+l*x,g=Math.hypot(f,p*l-x*a),w=J((m-.0118)/.0161,0,1)*J((.05005-m)/.0139,0,1);o[d]=w*(.27+.73*F(.00465,.0119,g))}return d=>{h.copy(u).applyMatrix4(d).sub(u),h.y-=Jn;let f=J(c.dot(h),-.00475,.002);h.negate().addScaledVector(c,f),t(d,h);let p=d.elements,x=p[12]+h.x,m=p[13]+h.y-Jn,g=p[14]+h.z;for(let w=0;w<s.count;w++){let b=o[w];if(!b)continue;let v=r.getX(w),T=r.getY(w)-Jn,M=r.getZ(w);s.setXYZ(w,v+b*((p[0]-1)*v+p[4]*T+p[8]*M+x),T+Jn+b*(p[1]*v+(p[5]-1)*T+p[9]*M+m),M+b*(p[2]*v+p[6]*T+(p[10]-1)*M+g))}s.needsUpdate=!0}}function NS(n){let e={value:1};function t(r,s,o){let a=r.onBeforeCompile;r.customProgramCacheKey=()=>s,r.onBeforeCompile=(l,c)=>{a.call(r,l,c),l.uniforms.deckInk=e;let u=`varying vec3 printCoord;
`;l.vertexShader=u+l.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 printCoord=position;`),l.fragmentShader=u+`uniform float deckInk;
`+l.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
`+o)}}let i=new Set;return n.traverse(r=>{let s=r.material;if(!s||i.has(s))return;i.add(s);let o=s.name;o.startsWith("Coarse downhill")?t(s,"maple-grip",`{
       float cut=printCoord.z-.385+.186*printCoord.x-.63*printCoord.x*printCoord.x;
       float px=max(.0004,.66*fwidth(cut));
       float band=1.-smoothstep(.0078-px,.0078+px,abs(cut));
       float pin=1.-smoothstep(.0029-px,.0029+px,abs(cut-.0155));
       float grit=clamp(.65+2.55*diffuseColor.g,.58,1.13);
       diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.76,.221,.044)*grit,band);
       diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.87,.75,.49)*grit,pin);
     }`):o.startsWith("Road-worn polyurethane")?t(s,"urethane-wall",`{
       float r=length(printCoord.yz);
       float px=max(.0005,.65*fwidth(r));
       float wall=smoothstep(.021,.026,printCoord.x);
       float ring=wall*(1.-smoothstep(.0041-px,.0041+px,abs(r-.026)));
       float lip=wall*(1.-smoothstep(.0012-px,.0012+px,abs(r-.0295)));
       float stamp=smoothstep(.016,.022,printCoord.y)*deckInk;
       vec3 dye=mix(vec3(.021,.132,.124),vec3(.91,.34,.075),max(stamp,lip));
       diffuseColor.rgb=mix(diffuseColor.rgb,dye,ring);
     }`):o.startsWith("Clear-coated maple")?(s.color.setRGB(1.39,1.16,.94),s.emissive.setRGB(.022,.008,.0018)):o.startsWith("High-rebound")?(s.color.setRGB(.68,.154,.021),s.roughness=.42):o.startsWith("Black powdercoat")?(s.color.setRGB(.075,.106,.114),s.metalness=.29):/^(Ground bearing|Satin 304|Blackened steel)/.test(o)&&(s.metalness=.47,s.roughness=.28)}),e}function FS(n,e,t){let i=n.fall.board,r=Ce(i.s),s=yt(r,i.l+.1).sub(yt(r,i.l-.1)).normalize(),o=yt(Ce(i.s+oa),i.l).sub(yt(Ce(i.s-oa),i.l)).normalize(),a=s.clone().cross(o).normalize(),l=new us().setFromRotationMatrix(new yh().makeBasis(o.clone().cross(a),a,o.negate()));l.multiply(new us().setFromAxisAngle(xh,-(i.heading-r.a))),e.quaternion.copy(t.quaternion).invert().multiply(l),e.position.copy(t.worldToLocal(yt(r,i.l)))}function Wg(n,e,t,i){n.rotation.set(t,0,-e,"XYZ"),n.position.set(0,-Jn,0).applyQuaternion(n.quaternion),n.position.y+=Jn-i,n.updateMatrix()}function Kg({group:n,platform:e,vehicle:t,tilt:i,board:r,shadow:s}){let o={roll:0,drop:0,pitch:0,twist:0,flex:0},a=IS(r),l=NS(r),c=["Front_L","Front_R","Rear_L","Rear_R"].map(b=>{let v=r.getObjectByName("Wheel_"+b);return{wheel:v,rest:v.quaternion.clone(),sign:v.userData.rollingSign}}),u=["Front","Rear"].map((b,v)=>{let T=r.getObjectByName("Hanger_"+b),M=T.parent;return{hanger:T,truck:M,bush:DS(M,T),rest:M.quaternion.clone(),z:v?oa:-oa,x:0,y:Jn,camber:0}}),h=new xi,d=new xi,f=new xi,p=new us,x=new us,m=new yh,g=new yh,w=new us().setFromAxisAngle(Jf,-Math.PI*.5);return b=>{b.fall?FS(b,t,n):(t.position.set(0,0,0),t.quaternion.identity()),t.updateWorldMatrix(!0,!1),d.copy(xh).transformDirection(t.matrixWorld);let v=b.fall?.board??b,T=b.fall?Math.exp(-14*b.fall.time):1,M=b.trucks;for(let _=0;_<2;_++){let C=u[_],A=b.deflect[_],E=ra(A),P=gh(A),N=_?-1:1,I=.5*N*(M?.twist??0),k=Jn+vh-sa;C.x=k*gh(I)*ra(v.roll)+(sa-Jn+k*ra(I))*gh(v.roll)+N*ep*P;let U=0;for(let V=0;V<2;V++){let W=(V-.5)*Hg;h.set(C.x+W*E,0,C.z+W*P).applyMatrix4(t.matrixWorld);let G=Fr(v,h),O=(Jn+G.normal.dot(G.point.sub(h)))/G.normal.dot(d);V?(C.y=(U+O)*.5,C.camber=RS(J((O-U)/Hg,-.28,.28))):U=O;let Z=s.children[(_?2:4)+V];Z&&(Z.position.set(C.x+W*E,O-Jn+.0021,C.z+W*P),Z.quaternion.setFromAxisAngle(xh,-A).multiply(w))}}let S=ra(b.deflect[0])*u[0].camber,y=ra(b.deflect[1])*u[1].camber;o.roll=v.roll-.5*(S+y),o.pitch=(M?.pitch??0)+CS(u[0].y-u[1].y,2*oa),o.drop=(M?.drop??0)+Jn-.5*(u[0].y+u[1].y),o.twist=(M?.twist??0)-S+y,o.flex=T*(1-(b.push?.blend??0))*J(.0011+.32*(M?.drop??0)+49e-5*aa(b.ay)/9.81,0,.002),Wg(i,o.roll,o.pitch,o.drop),b.fall?Wg(e,b.roll,0,0):(e.position.copy(i.position),e.quaternion.copy(i.quaternion)),a(o),l.value=1-F(1.6,6.2,b.speed);for(let _=0;_<2;_++){let{truck:C,hanger:A,rest:E,x:P,y:N,camber:I,z:k}=u[_],U=-Dl(k)*o.twist;C.position.set(sa*gh(U),sa*(1-ra(U)),k),C.quaternion.setFromAxisAngle(Qf,U).multiply(E),C.updateMatrix(),p.setFromAxisAngle(xh,-b.deflect[_]).multiply(x.setFromAxisAngle(Qf,I)).multiply(E),m.makeRotationFromQuaternion(p).setPosition(f.set(P,N,k)),g.multiplyMatrices(i.matrix,C.matrix).invert().multiply(m),A.position.setFromMatrixPosition(g),A.quaternion.setFromRotationMatrix(g),u[_].bush(g)}for(let _=0;_<4;_++){let{wheel:C,rest:A,sign:E}=c[_];C.quaternion.copy(A).multiply(x.setFromAxisAngle(Jf,E*b.wheels[_]))}return o}}var bh=["Альпин","Карв","Фрирайд"],Fl=["Контур","Закат","Хребет","Полночь"],Mh=["Слоновая кость","Манго","Мята","Графит"],_h=[[120,445,445],[115,475,525],[131,420,420]],{abs:Nl,hypot:np,max:ip}=Math;function kS(n){let e=n===2,t=e?[[40,-418.35],[8,61,-418.35,72,-412,72,-397],[10,72,-384,51,-368,50,-349],[8,49,-340,49,-327,50,-318],[18,53,-286,109,-291,121,-257],[10,126,-243,129.35,-231,129.35,-210],[22,129.35,-157,127,-105,127,0]]:[[12,-473.35],[18,46,-473.35,62,-451,74,-404],[28,83,-365,85,-329,94.8,-287],[34,108,-230,113.35,-135,113.35,-69],[30,113.35,48,111,170,98.5,245],[22,90.16,295,74,348,64,391],[20,50,453,23,523.35,7.5,523.35]],i=[t[0]];for(let[r,s,o,a,l,c,u]of t.slice(1)){let[h,d]=i.at(-1);for(let f=1;f<=r;f++){let p=f/r,x=1-p;i.push([h*x*x*x+3*s*x*x*p+3*a*x*p*p+c*p*p*p,d*x*x*x+3*o*x*x*p+3*l*x*p*p+u*p*p*p])}}if(e)for(let r=i.length-2;r>=0;r--)i.push([i[r][0],-i[r][1]]);return i}function US(n){let e=new St;e.setIndex(n.index.clone());for(let t of Object.keys(n.attributes))e.setAttribute(t,n.attributes[t].clone());return e}function OS(n,e){let[t,i,r,s]=e.map(US),[o,a,l]=_h[n],c=t.attributes.position,u=i.attributes.position,h=[],d=kS(n);for(let g=0;g<d.length;g++){let[w,b]=d[g],v=Nl(b),T=ip(0,(v-378)/((b<0?a:l)-378)),M=97+5*F(38,262,v)+(n===2?7.2:b<0?5.4:10.1)*T**1.8,S=10+21*F(205,267,v),y=8.6+1.6*F(192,293,v);for(let _=0;_<55;_++){let C=g*55+_,A=w*(_-27)/27,E=M+y*(ip(0,Nl(A)-S)/(120-S))**1.92,P=v-325,N=6.7*ip(F(45,71,Nl(A))*(1-F(37,81,Nl(P))),F(78.3,98.6,Nl(A)-.0071*(P-2)**2));c.setXYZ(C,A*.001,E*.001,b*.001),u.setXYZ(C,A*.001,(E-13+N)*.001,b*.001),t.attributes.uv.setXY(C,A/115,b/115),i.attributes.uv.setXY(C,.5-A/(2*o),(b+a)/(a+l))}}for(let g=0;g<54;g++)h.push(g);for(let g=0;g<152;g++)h.push(g*55+54);for(let g=0;g<54;g++)h.push(c.count-1-g);for(let g=152;g>0;g--)h.push(g*55);let f=h.length,p=[[0,0],[.66,.13],[1.2,.46],[1.56,1.06],[1.65,1.65],[1.65,-2.25],[1.56,-1.63],[1.2,-1.06],[.66,-.77],[.17,-.68],[.17,-.68],[.18,-.17],[0,0]],x=0;for(let g=0;g<=f;g++){let w=h[g%f],b=h[(g+f-1)%f],v=h[(g+1)%f],T=c.getX(w),M=c.getZ(w),S=c.getY(w),y=T-c.getX(b),_=M-c.getZ(b),C=np(y,_),A=c.getX(v)-T,E=c.getZ(v)-M,P=np(A,E),N=y/C+A/P,I=_/C+E/P,k=.001/np(N,I);g&&(x+=C);for(let U=0;U<p.length;U++){let[V,W]=p[U],G=U<10?r.attributes:s.attributes,O=V*k,Z=(U<5?u.getY(w):S)+W*.001,_e=U%10*(f+1)+g;G.position.setXYZ(_e,T+I*O,Z,M-N*O),G.uv&&G.uv.setXY(_e,x/.4,1-Vn.clamp((Z-S+.013)/.0123,.001,.999))}}let m=[t,i,r,s];for(let g of m)g.computeVertexNormals(),tp(g),g.computeBoundingSphere();return m}var rp=[];function BS(n){if(rp[n])return rp[n];let e=document.createElement("canvas");e.width=384,e.height=1536;let t=e.getContext("2d");t.scale(e.width/240,e.height/890);let i=(...c)=>{let u=t.createLinearGradient(0,0,0,890);c.forEach((h,d)=>u.addColorStop(d/(c.length-1),h)),t.fillStyle=u,t.fillRect(0,0,240,890)};function r(c,u,h,d,f=0){t.beginPath(),t.arc(c,u,h,0,Math.PI*2),f?(t.lineWidth=f,t.strokeStyle=d,t.stroke()):(t.fillStyle=d,t.fill())}function s(c,...u){t.fillStyle=c,t.beginPath(),t.moveTo(u[0],u[1]);for(let h=2;h<u.length;h+=2)t.lineTo(u[h],u[h+1]);t.closePath(),t.fill()}let o=381,a=()=>(o=Math.imul(o,1664525)+1013904223>>>0)/4294967296;if(n===1){i("#9b2435","#ed4723","#ff9742","#f64526","#742343","#481931"),r(123,328,95,"#ffd978",1.3),r(123,328,85,"#ffe184"),t.fillStyle="#ff7536";for(let c=0;c<6;c++)t.fillRect(24,316+c*12,194,1.3+c*1.35);s("#db422b",0,313,36,322,74,352,99,357,123,378,205,381,240,362,240,406,0,406),s("#992438",240,322,218,343,211,361,186,369,151,391,125,393,109,410,240,410);for(let c=0;c<58;c++){let u=415+a()*167,h=8+a()*71;t.fillStyle=c%3?"#ffc256":"#ff903b",t.fillRect(121-h/2+(a()-.5)*53,u,h,.9+a()*2.2)}s("#6a1e35",0,355,21,363,30,391,61,406,78,433,120,452,91,460,0,468),s("#381934",240,482,187,505,162,537,112,546,80,572,54,578,0,650,0,890,240,890),s("#fb6032",-2,704,242,604,242,637,-2,737),s("#ffe39a",-2,746,242,646,242,652,-2,752)}else if(n===2)i("#103847","#157576","#6ecabd","#bddfd5","#376276","#153541"),r(67,312,57,"#ffb451"),r(67,312,68,"#ffe0a4",1.05),s("#4e9994",0,355,32,325,63,374,91,349,151,405,201,346,240,314,240,550,0,550),s("#1a4657",0,419,28,374,45,398,80,319,87,336,104,278,111,279,138,238,156,314,171,306,206,397,240,359,240,521,0,547),s("#ffdfaa",35,416,80,319,87,336,104,278,111,279,138,238,122,309,99,354,105,327,76,377,86,347),s("#fff4d5",138,238,147,314,136,302,121,377,130,301,111,330),s("#b5ede1",145,339,171,306,193,363,169,332,147,393,158,353,136,394),s("#96d5cf",0,437,28,374,32,411,21,408,8,443),s("#287b7d",0,469,69,424,89,450,143,396,158,421,210,368,240,395,240,534,0,602),s("#143541",0,435,86,493,103,467,145,485,199,431,240,409,240,596,0,660),s("#f9ad55",0,558,169,484,139,513,240,466,240,486,78,565,108,535,0,588),s("#d1f6da",0,599,82,565,59,587,240,500,240,506,46,599,67,577,0,605);else{i("#080e22","#161439","#372566","#171737","#111330","#060b1e");for(let c=0;c<105;c++)r(a()*240,163+a()*337,a()*.91+.18,"#c9eeff");for(let c=0;c<7;c++)r(148,369,88+9*c,c===3?"#7edfed":"#876dc5",c===3?1.4:.63);r(148,369,59,"#d7f0ff"),r(168,350,55,"#25204b");for(let[c,u,h]of[[85,239,8],[66,398,6],[212,302,5],[42,348,9],[148,557,8]])s("#92f5ed",c-h,u,c-.19*h,u-.25*h,c,u-h*1.7,c+.19*h,u-.25*h,c+h,u,c+.19*h,u+.25*h,c,u+h*1.7,c-.19*h,u+.25*h);for(let c=0;c<2;c++){let u=c?"#09112c":"#594b95";for(let h=-4;h<254;h+=5+a()*8){let d=500+80*c+44*Math.sin(h*.019-1),f=37+a()*86;for(let p=0;p<4;p++){let x=f*(.042+p*.024);s(u,h,d-f+p*.17*f,h+x,d-f*(.6-p*.2),h-x,d-f*(.6-p*.2))}s(u,h-13,d-2,h+13,d-2,h+13,680,h-13,680)}}for(let c=0;c<3;c++)r(153,393,238+10*c,c===0?"#84f5ed":"#9774ef",c===0?7:2)}for(let c=0;c<650;c++)t.fillStyle=c%3?"rgba(26,11,8,.052)":"rgba(255,235,193,.061)",t.fillRect(a()*240,a()*890,.4+a()*.45,2+a()*58);let l=new wr(e);return l.colorSpace=Bt,l.flipY=!1,l.anisotropy=4,l.name=Fl[n],rp[n]=l}function zS(n){let e={value:new z(0,445,445)},t=n.onBeforeCompile,i=n.customProgramCacheKey();return n.customProgramCacheKey=()=>i+"-tape",n.onBeforeCompile=(r,s)=>{t.call(n,r,s),r.uniforms.deckDesign=e,r.fragmentShader=`
      uniform vec3 deckDesign;
      float inkStroke(float d,float w,float aa){return 1.-smoothstep(w-aa,w+aa,abs(d));}
    `+r.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 vec3 rawGrip=diffuseColor.rgb;`).replace("#include <alphamap_fragment>",`
        #include <alphamap_fragment>
        if(deckDesign.x>.5){
          vec2 pos=vMapUv*115.;
          float px=max(.32,.68*max(fwidth(pos.x),fwidth(pos.y)));
          float endcap=pos.y-deckDesign.z+27.;
          float noseCap=pos.y+deckDesign.y-32.;
          float a,b;
          vec3 mainInk,detailInk;
          if(deckDesign.x<1.5){
            mainInk=vec3(.94,.091,.022); detailInk=vec3(1.,.57,.108);
            float sun=length(vec2(pos.x,endcap));
            float arc=pos.y+.43*pos.x;
            a=max(inkStroke(arc-12.,18.,px),inkStroke(endcap-.28*pos.x,8.,px));
            a=max(a,inkStroke(sun,19.,px)*(1.-inkStroke(endcap+5.,2.,px)));
            b=max(inkStroke(arc+16.,4.,px),inkStroke(endcap-.28*pos.x+15.,2.8,px));
            b=max(b,inkStroke(noseCap+.41*pos.x,9.,px));
          }else if(deckDesign.x<2.5){
            mainInk=vec3(.027,.535,.462); detailInk=vec3(.93,.86,.625);
            float peak=abs(pos.x)*.42;
            float crest=pos.y-peak;
            a=max(inkStroke(crest+37.,12.,px),inkStroke(endcap+13.-peak,6.8,px));
            a=max(a,inkStroke(noseCap-peak+11.,6.,px));
            b=max(inkStroke(crest+12.,4.,px),inkStroke(endcap-.5-peak,3.8,px));
            b=max(b,inkStroke(crest-2.,2.2,px));
          }else{
            mainInk=vec3(.264,.085,.68); detailInk=vec3(.10,.82,.863);
            float planet=length(vec2(pos.x,endcap));
            float trail=pos.x-37.+.0017*pos.y*pos.y;
            a=max(inkStroke(trail,11.,px),inkStroke(planet-18.,6.,px));
            b=max(inkStroke(trail+18.,3.,px),inkStroke(planet,7.,px));
            b=max(b,inkStroke(noseCap+.22*pos.x,5.,px));
          }
          float mineral=clamp(.53+4.4*rawGrip.g,.59,1.14);
          diffuseColor.rgb=mix(mix(rawGrip,mainInk*mineral,a),detailInk*mineral,b);
        }
      `)},e.value}var VS=[],GS=[null,[1.22,.354,.028],[.082,1.06,.754],[.044,.059,.081]],HS=[null,[1.44,.655,.514],[.445,.934,.984],[.402,.389,.892]],sp=new WeakMap;function qg(n){if(sp.has(n))return sp.get(n);let e=n.getObjectByName("Deck").children,t=e.map(p=>p.geometry),[i,r,s]=e.map(p=>p.material),o=r.map,a=s.color.clone(),l=zS(i),c=new Map;n.traverse(({material:p})=>{p?.name.startsWith("Road-worn polyurethane")&&c.set(p,p.color.clone())});let u=0,h=0,d=0;function f(p=0,x=0,m=0){if(p=_h[+p]?+p:0,x=Fl[+x]?+x:0,m=Mh[+m]?+m:0,u!==p){let g=p?VS[p]??=OS(p,t):t;e.forEach((w,b)=>{w.geometry=g[b]}),u=p}if(l.set(x,_h[p][1],_h[p][2]),h!==x&&(o&&(r.map=x?BS(x):o),x?s.color.fromArray(HS[x]):s.color.copy(a),h=x),d!==m){for(let[g,w]of c)m?g.color.fromArray(GS[m]):g.color.copy(w);d=m}}return sp.set(n,f),f}var Yg="serpentine/gear/1",Zg=()=>({outfit:0,kind:0,paint:0,wheel:0}),WS=["89 × 24 см","100 × 23 см","84 × 26,2 см"],XS=["Устойчива на скоростных дугах. Жёсткие втулки помогают держать линию за 100 км/ч.","Мягкие подвески и удлинённый хвост. Быстрее меняет кант в связках, на скорости отклик становится спокойнее.","Симметричная дека с вырезами. Легче сорвать колёса в слайд, доска плавнее выходит из заноса."],jg={outfit:ph,kind:bh,paint:Fl,wheel:Mh},KS=["linear-gradient(135deg,#203653 0 42%,#c4b397 42% 52%,#355163 52% 74%,#22886c 74%)","linear-gradient(135deg,#963027 0 40%,#f34c18 40% 69%,#ffe4b2 69%)","linear-gradient(135deg,#234d7b 0 40%,#e6f4ea 40% 59%,#16c0aa 59% 79%,#152f52 79%)"],qS=["#ebddbd","#ff902a","#36deb6","#3c4957"],YS=["M11 3 Q3 3 3 12 Q3 21 11 21 L86 21 Q97 20 97 12 Q97 4 86 3Z","M20 5 Q6 7 1 12 Q6 17 20 19 Q46 25 78 21 Q96 19 99 12 Q96 5 78 3 Q46-1 20 5","M2 5 15 5 21 1 79 1 85 5 98 5 98 19 85 19 79 23 21 23 15 19 2 19Z"],ZS=['<rect width="100" height="40" fill="#163d36"/><path d="M-5 5Q17 2 52 6T116 7 M-8 9Q32 17 44 12T110 14M-5 22Q27 14 56 24T115 20M-5 31Q35 33 49 29T109 36" stroke="#bfad79" opacity=".8" fill="none"/><path d="M-5 27Q17 21 35 25T105 31M-5 15Q29 19 47 17T117 21" stroke="#baca98" fill="none"/><path d="M75 41 92-1" stroke="#ffe8b1" stroke-width="7"/>','<rect width="100" height="40" fill="#cc3c1d"/><circle cx="64" cy="21" r="15" fill="#ffbf52"/><path d="M0 29 24 11 34 27 50 20 78 34 100 19V41H0Z" fill="#721d25"/><path d="M0 35 43 29 71 38 100 24V41H0Z" fill="#242e43"/>','<rect width="100" height="40" fill="#126c73"/><path d="M0 32 28 8 39 15 55 3 81 20 87 13 100 32V40H0Z" fill="#f3e5b7"/><path d="M0 39 28 15 33 30 55 9 65 34 86 18 100 36V40H0Z" fill="#162d3d"/><path d="M0 23 19 31 52 27 91 38 100 36V40H0Z" fill="#30c4a4"/>','<rect width="100" height="40" fill="#251f47"/><path fill="#7751bc" d="M0 5 36 22 62 12 86 15 100 9V40H0Z"/><circle cx="47" cy="17" r="12" fill="#e1ffed"/><circle cx="53" cy="11" r="12" fill="#412e70"/><path fill="#180e38" d="M0 12 15 33 21 20 34 36 45 30 55 38 60 26 70 35 81 20 88 31 94 18 100 22V42H0Z"/><path fill="#fff" d="M80 24l2 5 4 2-4 1-2 5-1-5-5-1 5-2ZM15 6h2v2h-2Z"/>'];function jS(n,e){return n==="outfit"?'<i style="background:'+KS[e]+'" aria-hidden="true"></i>'+ph[e]:n==="wheel"?'<i style="--rubber:'+qS[e]+'" aria-hidden="true"></i>':n==="paint"?'<svg viewBox="0 0 100 40" preserveAspectRatio="xMidYMid slice" aria-hidden="true">'+ZS[e]+"</svg>":'<svg viewBox="0 0 100 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" aria-hidden="true"><path d="'+YS[e]+'"/><path d="M16 9v6m4-6v6m60-6v6m4-6v6" stroke-width="1.2"/></svg>'+bh[e]}function $S(n){let e=Zg();try{let t=JSON.parse(n?.getItem(Yg)||"null");for(let[i,r]of Object.entries(jg)){let s=t?.[i];Number.isInteger(s)&&s>=0&&s<r.length&&(e[i]=s)}}catch{}return e}function JS(){let n=new Ui,e=new qt(28,1,.04,23),t=new ui(16770758,4.87);t.position.set(-2.2,3.8,-3.3),t.castShadow=!0,t.shadow.mapSize.set(1024,1024),Object.assign(t.shadow.camera,{left:-1.55,right:1.55,top:2.48,bottom:-1.23,near:.12,far:10}),t.shadow.camera.updateProjectionMatrix(),t.shadow.normalBias=.0025,t.shadow.bias=-15e-5;let i=new ui(10932218,.97);i.position.set(3.1,1.6,-1.7);let r=new ui(16767916,3.94);r.position.set(2,2,2.8);let s=new Fs(15003903,12040625,1.87),o=new ct(new In(14,14),new $a({opacity:.32,depthWrite:!1}));o.rotation.x=-Math.PI*.5,o.position.y=-.002,o.receiveShadow=!0;let a=new ct(new In(2,2),new Kt({depthWrite:!1,depthTest:!1,vertexShader:`varying vec2 st;
    void main(){st=uv; gl_Position=vec4(position.xy,1.,1.);}`,fragmentShader:`varying vec2 st;
    void main(){
       vec2 q=st-vec2(.51,.48);
       float soft=exp(-3.21*dot(q,q));
       float sheen=exp(-11.*abs(st.y-.15));
       vec3 c=mix(vec3(.032,.055,.063),vec3(.112,.176,.198),soft);
       c*=.93+.126*st.x+.043*st.y;
       c+=vec3(.028,.028,.023)*sheen;
       gl_FragColor=vec4(c,1.);
       #include <tonemapping_fragment>
       #include <colorspace_fragment>
    }`}));a.frustumCulled=!1,a.renderOrder=-500;let l=new kt,c=new kt,u=new kt;l.add(c),c.add(u),n.add(t,i,r,s,o,a,l);let h=dh();function d(f,p,x,m,g,w){let{clientWidth:b,clientHeight:v}=x;if(b<2||v<2)return;let T=Math.min(1.95,1392/Math.max(b,v));(f.domElement.width!==Math.floor(b*T)||f.domElement.height!==Math.floor(v*T))&&f.setDrawingBufferSize(b,v,T);let{group:M,board:S}=p,y=m?S:M,_=y.parent,C=_.children.indexOf(y),A=y.position.clone(),E=y.quaternion.clone(),P=f.toneMappingExposure;try{m?(u.add(S),l.rotation.set(Math.PI*.5+w,0,-.55,"ZXY"),c.rotation.z=g,u.position.set(0,-.066,0)):(n.add(M),M.position.set(0,0,0),M.quaternion.setFromAxisAngle(new z(0,1,0),g)),t.castShadow=o.visible=!m;let N=v<330?.62:v<485?.677:.731,I=m?0:.824;e.aspect=b/v,e.updateProjectionMatrix();let U=.5*(m?Math.max(.886/N,.785/(.915*e.aspect)):Math.max(1.862/N,.91/(.91*e.aspect)))/Math.tan(e.fov*Math.PI/360);e.position.set(0,I+(m?0:.31+w),-U),e.lookAt(0,I,0),f.setRenderTarget(null),f.toneMappingExposure=m?.898:.814,f.render(n,e)}finally{f.toneMappingExposure=P,_.add(y),C>=0&&C!==_.children.length-1&&_.children.splice(C,0,_.children.pop()),y.position.copy(A),y.quaternion.copy(E),y.updateMatrixWorld(!0)}}return{draw:d,prepare(f){f.place(h),f.group.updateMatrixWorld(!0)}}}function $g(n,{enter:e,leave:t,restriction:i}){let r=G=>document.getElementById(G),s=r("gear"),o=r("turntable"),a=r("gearLoad"),l=r("openGear"),c=r("gearSave"),u=r("gearFootnote"),h=$S(n),d={...h},f=!1,p=null,x=null,m=null,g=0,w=-100,b=0,v=0,T=0,M=!1,S=[[.46,-1.47,Math.PI+.3],[.315,Math.PI+.167,1.37]],y=[["Спереди","Сбоку","Со спины"],["Рисунок","Шкурка","Профиль"]],_=[];function C(G,O=h,Z=O.kind){G.setOutfit(O.outfit),G.setDeck(Z,O.paint,O.wheel)}function A(){for(let[O,Z,_e]of _)_e.setAttribute("aria-pressed",String(Z===d[O]));r("gearSize").textContent=WS[d.kind],r("rideFeel").textContent=XS[d.kind],r("deckLabel").textContent=Fl[d.paint],r("wheelLabel").textContent=Mh[d.wheel],r("outfitView").setAttribute("aria-pressed",String(!f)),r("shapeView").setAttribute("aria-pressed",String(f));let G=i(d.kind);u.hidden=!G,u.textContent=G}function E(G){if(g=0,!x||!s.open)return;if(G-w<33){P();return}w=G;let{actor:O,renderer:Z}=x;C(O,d),p.draw(Z,O,o,f,b,v),a.hidden=!0}function P(){!g&&x&&(g=requestAnimationFrame(E))}function N(G){T=G,v=0,G>=0&&(b=S[+f][G]),Array.from(r("turnControls").children).forEach((O,Z)=>O.setAttribute("aria-pressed",String(Z===G))),P()}function I(G,O=!1){if(f!==G||O){f=G;let Z=r("turnControls");Z.replaceChildren(),y[+f].forEach((_e,ye)=>{let fe=document.createElement("button");fe.textContent=_e,fe.addEventListener("click",()=>N(ye)),Z.appendChild(fe)}),N(0)}A(),P()}for(let[G,O]of Object.entries(jg)){let Z=s.querySelector('[data-part="'+G+'"]');O.forEach((_e,ye)=>{let fe=document.createElement("button");fe.setAttribute("aria-label",_e),fe.title=_e,fe.innerHTML=jS(G,ye),fe.addEventListener("click",()=>{d[G]=ye,I(G!=="outfit"),G==="wheel"&&T===1&&N(2),G==="paint"&&T===2&&N(0)}),_.push([G,ye,fe]),Z.appendChild(fe)})}r("outfitView").addEventListener("click",()=>I(!1)),r("shapeView").addEventListener("click",()=>I(!0)),r("gearDefault").addEventListener("click",()=>{d=Zg(),I(f,!0)});function k(G=!1){if(!s.open)return;if(G){h={...d};try{n?.setItem(Yg,JSON.stringify(h))}catch{}}cancelAnimationFrame(g),g=0,m=null;let O=x;x=null,O&&O.viewport.appendChild(O.renderer.domElement),s.close(),l.blur(),O&&t(G)}async function U(){if(M||s.open)return;M=!0,d={...h},c.disabled=!0,a.hidden=!1,a.style.setProperty("--progress","2%"),a.textContent="Готовим экипировку…";let G=r("launch"),O=new MutationObserver(()=>{if(!s.open||x)return;let Z=G.textContent,_e=G.style.getPropertyValue("--download");_e&&a.style.setProperty("--progress",_e),G.disabled&&(a.textContent=Z)});O.observe(G,{childList:!0}),s.showModal(),I(!1,!0),r("parts").scrollTop=0,o.focus({preventScroll:!0});try{let Z=await e();if(!Z){k();return}if(!s.open){t(!1);return}p??=JS(),p.prepare(Z.actor),o.appendChild(Z.renderer.domElement),x=Z,w=-100,c.disabled=!1,P()}finally{O.disconnect(),M=!1}}function V(G){if(!s.open)return!1;if(G.stopImmediatePropagation(),G.code==="Escape"||G.code==="KeyE"&&!G.repeat)G.preventDefault(),k(!1);else if(["ArrowRight","ArrowLeft","KeyA","KeyD"].includes(G.code)){G.preventDefault();let O=G.code==="ArrowRight"||G.code==="KeyD"?1:-1;N(-1),b+=O*.21}else G.code==="Enter"&&G.target===o&&(G.preventDefault(),c.disabled||k(!0));return!0}return o.addEventListener("pointerdown",G=>{!x||G.button!==0||!G.isPrimary||(m={id:G.pointerId,x:G.clientX,y:G.clientY,a:b,b:v},o.setPointerCapture(G.pointerId))}),o.addEventListener("pointermove",G=>{m?.id===G.pointerId&&(N(-1),b=m.a+(G.clientX-m.x)*.012*(f?1:-1),v=Vn.clamp(m.b+(G.clientY-m.y)*(f?.005:.008),f?-.68:-.55,f?.719:1.55))}),o.addEventListener("lostpointercapture",()=>{m=null}),l.addEventListener("click",U),c.addEventListener("click",()=>k(!0)),r("gearClose").addEventListener("click",()=>k(!1)),s.addEventListener("cancel",G=>{G.preventDefault(),k(!1)}),s.addEventListener("click",G=>{if(G.target!==s)return;let O=s.getBoundingClientRect();(G.clientX<O.left||G.clientX>O.right||G.clientY<O.top||G.clientY>O.bottom)&&k(!1)}),new ResizeObserver(()=>P()).observe(o),{start:U,key:V,equip:C,close:()=>k(!1),active:()=>!!x,open:()=>s.open,setup:()=>h.kind,refresh:P,description:()=>ph[h.outfit]+" · "+bh[h.kind]}}var{abs:lr,min:hC,max:QS,sin:ca}=Math,ew={Grey_jersey_tee:"tee",Jersey_hem_and_neckline:"tee",Coverstitch:"tee",Open_flannel_body:"flannel",Flannel_seams_and_turned_edges:"flannel",Tan_cotton_topstitch:"flannel",Yoke_collar_placket_and_rolls:"flannel",Horn_buttons:"flannel",Alpine_back_yoke:"flannel",Washed_jeans:"denim",Denim_topstitch:"denim",Denim_cuffs:"denim",Ankle_socks:"sock"},Me=(n,e,t)=>F(n,e,t);function tw(n,e,t,i){let r=lr(e),s=Math.sign(e),o=Me(.198,.293,r)*Me(1.09,1.207,t),a=Me(1.276,1.505,t)*(1-Me(.164,.338,r)),l=Me(.352,.469,r),c=Me(.745,.91,t),u=Me(-.056,.058,i),h=1-Me(.882,1.215,t),d=1-u,f=0,p=0,x=0;if(n==="flannel"){let m=.0062+.0136*h+.0029*d;f=Pe(m,.0101-.0069*l,o)*(1-.946*a),p=.51*u+.25*o+.28*h,x=(.27+h*.51)*(1-o)}else if(n==="tee")f=(.0028+.0067*h)*(.45+.55*u)*(1-.89*o)*(1-.975*a),p=.38*u,x=.31*h;else if(n==="denim"){let m=1-Me(.037,.155,lr(t-.51)),g=1-Me(.217,.386,t);f=(.0026+.0011*g)*(1-.91*c)*(1-.78*m*(.6+.4*d))*Me(.091,.147,t),p=.18*u,x=.04+.13*g}else f=48e-5,x=.03;return[f,p,x,o*s]}function nw(n,e,t,i){if(n==="tee")return[0,.0115*(Me(.09,.131,-e)*Me(1.217,1.252,t)*(1-Me(1.281,1.335,t))*Me(.056,.097,-i)),0,0];if(n!=="flannel")return[0,0,0,0];let r=lr(e),s=Math.sign(e),o=Me(-.1,.072,i),a=(1-o)*Me(.052,.15,-i),l=Me(.195,.256,r),c=l*(1-Me(.254,.353,r))*.15,u=J((1.443-t)/.58,0,1),h=Me(.13,1,u),d=Me(.58,1,u),f=ca(Math.PI*u*.86),p=1-l,x=Me(.012,.172,r),m=.6*f+.4*h,g=(.077*x+.104*a)*m+.014*d,w=s*(p*g+.014*c),b=p*(.052*h+.023*d+.027*o*f)-c*.012,v=p*(o*(.164*f-.011*h)+(.024+.059*a)*h)+.027*c;return[w,b,v,p*d]}function iw(n,e,t,i){if(n!=="flannel")return[0,0,0,0];let r=lr(e),s=Math.sign(e),o=1-Me(.202,.28,r),a=1-Me(-.09,.074,i),l=o*a*(1-Me(1.13,1.31,t)),c=o*Me(.135,.212,r)*(1-Me(1.195,1.336,t))*Me(1.104,1.184,t),u=Me(.021,.101,r),h=s*(.053*l*u+.039*c),d=l*(s<0?.035:.013),f=s*Me(.135,.205,r)*(1-Me(.26,.35,r))*Me(1.072,1.21,t)*(1-Me(1.34,1.42,t));return[h,d,f,l]}function rw(n,e,t,i){let r=lr(e),s=Math.sign(e);if(n==="denim")return[0,0,-.038*(Me(.07,.13,e)*Me(.922,1.008,t)*(1-Me(.068,.13,i))),0];if(n==="tee"){let p=Me(.094,.158,r)*Me(.859,.949,t)*(1-Me(1.12,1.27,t)),x=Me(.028,.071,i)*Me(.085,.12,e)*(1-Me(.158,.208,e))*Me(1.19,1.25,t)*(1-Me(1.36,1.43,t)),m=Me(.119,.153,e)*Me(.922,1.008,t)*(1-Me(1.23,1.29,t))*Me(.01,.07,-i),g=Me(.037,.082,-e)*(1-Me(.158,.194,-e))*Me(.827,.888,t)*(1-Me(.925,1.01,t))*Me(.027,.079,i),w=1-Me(1.067,1.123,t),b=Me(.064,.091,e)*(1-Me(.124,.163,e))*(1-Me(.906,.983,t))*Me(.093,.14,-i),v=Me(.115,.165,-e)*Me(1.058,1.115,t)*(1-Me(1.218,1.282,t))*(1-Me(.045,.109,lr(i))),T=Me(.114,.155,e)*Me(1.043,1.091,t)*(1-Me(1.134,1.181,t))*(1-Me(.035,.081,lr(i))),M=Me(.114,.162,e)*(1-Me(1.014,1.121,t))*Me(.066,.113,-i),S=Me(.103,.146,e)*Me(.024,.068,i)*Me(1.18,1.26,t)*(1-Me(1.428,1.499,t));return[0,0,.027*(Me(.066,.099,-e)*(1-Me(.922,1.087,t))*Me(.053,.102,i))-(.028+.009*Me(.03,.13,e))*s*p-.016*x-.008*S-.009*w*M-(.018+.008*Me(1.115,1.18,t)+.008*w)*m+(.016+.007*w)*g-.021*b+.012*v-.004*T,0]}if(n!=="flannel")return[0,0,0,0];let o=Me(.023,.055,-e)*(1-Me(.102,.161,-e))*Me(1.28,1.335,t)*(1-Me(1.386,1.457,t)),a=Me(.025,.107,-i)*Me(1.092,1.222,t)*(1-Me(1.435,1.515,t))*(1-Me(.151,.236,r))*(1+.31*o),l=Me(.031,.094,r)*(1-Me(.209,.252,r))*(1-Me(1.064,1.224,t))*Me(.009,.094,-i),c=Me(.15,.215,r)*(1-Me(.405,.491,r))*Me(1.06,1.128,t)*(1-Me(1.262,1.339,t)),u=Me(.241,.289,e)*(1-Me(.352,.407,e))*(1-Me(1.186,1.248,t))*(1-Me(.005,.074,i)),h=Me(.14,.2,r)*(1-Me(.238,.29,r))*Me(1.12,1.207,t)*(1-Me(1.31,1.39,t)),d=Me(.317,.382,-e)*(1-Me(.437,.474,-e))*Me(1.116,1.173,t)*(1-Me(1.247,1.306,t))*Me(.052,.109,-i),f=(s<0?1:-.62)*Me(.013,.068,r)*Me(.024,.101,-i)*(1-Me(1.065,1.23,t));return[(s<0?-.042:.032)*l,a,-.014*d+s*((.031+.013*u)*c+.026*h),f]}function op(n){let e=n.idleTime||0,t=n.push&&e?1-F(.05,.46,n.time):0,i=t*(.175+.064*ca(1.23*e)+.043*ca(2.31*e+.45));return{stream:n.stream+t*(.58*ca(.71*e)+.24*ca(1.03*e)),flow:n.flutter+i,yaw:n.flowAngle+t*(.108+.035*ca(1.04*e))}}function ap(n){let e=n.slideHold??0;return e+(1-e)*F(.001,.031,e)*F(.1,1.23,lr(n.slideAngle??0))}var sw=`
 attribute vec4 windCut;
 attribute vec4 sail;
 attribute vec4 sidePanel;
 attribute vec4 lining;
 uniform vec4 pressure;
 uniform vec4 windWave;
 uniform vec4 windLoad;
 uniform vec4 fitLoad;
 uniform vec4 looseHem;
 vec3 fabricDelta(vec3 p){
   float t=windWave.x;
   float flow=windWave.y, yaw=windWave.z;
   float seam=p.x*16.1+p.y*21.3-p.z*29.8;
   float a=sin(seam+t*2.85+p.x*yaw*4.);
   float b=sin(p.x*38.1-p.y*29.4-p.z*46.5+t*4.27+seam*.32);
   float c=sin(p.x*25.8+p.y*54.2-p.z*13.9+t*6.11+1.6);
   float lift=windCut.z*(1.-.52*windLoad.x);
   float pull=windCut.x*flow*(1.-.32*windLoad.z);
   float wave=.60*a+.29*b+.16*c;
   float sleeve=windCut.w;
   float bias=windLoad.y+sleeve*.3;
   vec3 drift=vec3(.32*b+.17*c+.28*yaw+.27*bias+.2*wave*sleeve,
               (.28+lift)*wave+.15*b-.094*c+.16*windLoad.w,
               .59*windCut.y+.44*wave-.29*b+.32*abs(sleeve)*a);
   float lr=smoothstep(-.095,.095,p.x);
   float liftSide=mix(pressure.y,pressure.z,lr);
   float area=mix(pressure.x,liftSide,.28+.61*sail.w);
   float roll=sin(1.94*t-p.y*13.4+p.x*9.71)+.37*sin(3.12*t+p.x*22.);
   vec3 filled=sail.xyz*area;
   filled.y+=sail.w*area*.036*roll;
   filled.x+=sail.w*(.016*area*wave+pressure.w*.047);
   filled.z+=area*roll*(.011*sail.w+.087*sail.z);
   // A broad travelling wave and shorter diagonal folds run down the
   // loose back. This part still catches air when the front is pinned in
   // the tuck. Use the cut, not the mesh UVs, so both sides of a seam agree.
   float tail=sail.w*smoothstep(-.003,.097,p.z)*min(flow,1.66)*(1.-.4*windLoad.w);
   float bow=sin(12.1*p.x+18.4*(p.y-.86)+.93*t-1.7*yaw);
   float crease=sin(39.1*p.x+7.3*(p.y-.86)-.72*t+.58*roll);
   filled+=tail*vec3(.012*crease+.028*yaw,
                     .019*bow+.009*crease+.006*roll-.011*windLoad.x,
                     .009*crease+.013*bow+.006*wave);
   // The yoke and placket stay fixed. A V-shaped tension line runs
   // from each low corner toward the centre of the back as it fills.
   float clothEdge=smoothstep(.008,.102,p.z)*sail.w;
   float across=2.*lr-1.;
   float tension=sin(28.*p.x+across*10.1*(p.y-.85)+.43*roll);
   float tuck=windLoad.x;
   float bend=looseHem.z*(.66*across+.34*tension);
   filled+=clothEdge*vec3(looseHem.x-.012*across+.36*bend,
                         looseHem.y+bend-.015*(1.-tuck),
                         looseHem.w-.024*(1.-.61*tuck)+.38*bend);
   // The pelvis supports the trailing panel when the right glove
   // bears weight. The lower edge can still travel with the crosswind.
   float seat=clothEdge*smoothstep(-.04,.046,p.x)*windLoad.z;
   filled.xz+=seat*vec2(.031,.035);
   float right=smoothstep(-.8,.8,windWave.w);
   float liftPanel=sidePanel.y+.027*step(0.,p.x)*sidePanel.w*(1.-right);
   // The front hem swings outside the compressed ribs on a heel-side reach.
   float crossBody=sidePanel.x+(2.28+2.6*(1.-windLoad.z))*min(0.,sidePanel.x)*(1.-right);
   vec3 around=vec3(crossBody,liftPanel,-.011*sidePanel.w);
   vec3 fold=vec3(.36*sidePanel.x,0.,-.013*sidePanel.w);
   vec3 layered=vec3(lining.x*(1.-windLoad.z)+lining.z*(.38+.62*windLoad.x+.57*windLoad.z),
                 .29*abs(lining.x)*(1.-windLoad.z)-.020*lining.y*windLoad.z,
                 -lining.y*(.009+.013*windLoad.z)-.37*abs(lining.x)*windLoad.x);
   layered.xz-=vec2(.024*lining.w,.022*abs(lining.w))*fitLoad.x;
   layered.x+=.22*max(0.,lining.x)*windLoad.x;
   layered.z-=.014*lining.y*fitLoad.y;
   layered.y-=.0038*lining.y*windLoad.x;
   // The front panels pass outside the ribs as the hips sink. A planted
   // glove pulls the sleeve straight and releases some of the hem tension.
   float freeArm=1.-windLoad.z;
   // The front corners swing around the hip while the glove crosses
   // the rail. Pin both ends of the arc, including sustained contact.
   layered.x+=3.9*sidePanel.x*windLoad.z*freeArm;
   layered.x+=fitLoad.z*(1.9*min(0.,lining.x)*(.53+.47*freeArm)+1.15*max(0.,lining.x))
                    +.057*sidePanel.z*freeArm*fitLoad.w;
   layered.z-=lining.y*(.026*fitLoad.w+.016*max(fitLoad.w,windLoad.z)+.056*windLoad.z*freeArm);
   // The turned cuff follows the forearm when the hand reaches out.
   // The rest pose sleeve runs diagonally down and away from the torso.
   // Keep the rib clearance in a tuck, where the arm is tightly folded.
   float u=abs(p.x),along=.657*(u-.3624)-.751*(p.y-1.2212);
   float cuff=smoothstep(.249,.312,u)*smoothstep(-.072,.007,along)*smoothstep(1.04,1.10,p.y);
   float grip=max(.60*fitLoad.w,.93*smoothstep(.04,.62,windLoad.z))*(1.-smoothstep(.30,.60,tuck));
   return (pull*drift+filled+around*windLoad.z+fold*windLoad.x+layered)*(1.-cuff*grip);
 }`;function Jg(n,e,t){let i=n.customProgramCacheKey?.()||"base",r=n.onBeforeCompile;n.customProgramCacheKey=()=>i+"-pattern12-sleeve",n.onBeforeCompile=(s,o)=>{t||r.call(n,s,o),Object.assign(s.uniforms,e);let a=t?"":`varying vec3 vFabricMotion;
`;s.vertexShader=a+sw+`
`+s.vertexShader.replace("#include <project_vertex>",`
       vec3 motion=fabricDelta(position);
       ${t?"":"vFabricMotion=mat3(modelViewMatrix)*motion;"}
       transformed+=motion;
       #include <project_vertex>
     `),t||(s.fragmentShader=a+s.fragmentShader.replace("#include <normal_fragment_maps>",`
       #include <normal_fragment_maps>
       vec3 faceN=normalize(cross(dFdx(vViewPosition),dFdy(vViewPosition)));
       vec3 still=vViewPosition+vFabricMotion;
       vec3 restN=normalize(cross(dFdx(still),dFdy(still)));
       normal=normalize(mix(normal,faceN,.14)+.54*(faceN-restN));
     `))},n.needsUpdate=!0}function Qg(n,e=!1){let t=n.attributes.position;if(!n.index)return;let i=o=>{let a=lr(t.getX(o)),l=t.getY(o),c=t.getZ(o);return e?a<Pe(.196,.152,Me(1.11,1.28,l))||l<1.105:l>1.514?!0:a<.166?l>1.455&&a<.093||l>1.413&&a<.065&&c<-.041:l<1.319&&a>.294&&-c+.62*a>.264},r=n.index.array,s=[];for(let o=0;o<r.length;o+=3)(i(r[o])||i(r[o+1])||i(r[o+2]))&&s.push(r[o],r[o+1],r[o+2]);n.setIndex(s)}function ex(n){let e={windWave:{value:new bt},windLoad:{value:new bt},pressure:{value:new bt},fitLoad:{value:new bt},looseHem:{value:new bt}},t=new ns({depthPacking:ml,side:Mt});Jg(t,e,!0);let i=new Map;return n.traverse(r=>{if(!r.isSkinnedMesh)return;r.name==="Face,_neck_and_forearms"&&Qg(r.geometry);let s=ew[r.name];if(!s)return;s==="tee"&&Qg(r.geometry,!0);let o=r.geometry,a=o.attributes.position,l=new Float32Array(a.count*4);for(let f=0;f<a.count;f++)l.set(tw(s,a.getX(f),a.getY(f),a.getZ(f)),f*4);o.setAttribute("windCut",new at(l,4));let c=new Float32Array(a.count*4);for(let f=0;f<a.count;f++)c.set(nw(s,a.getX(f),a.getY(f),a.getZ(f)),f*4);o.setAttribute("sail",new at(c,4));let u=new Float32Array(a.count*4);for(let f=0;f<a.count;f++)u.set(iw(s,a.getX(f),a.getY(f),a.getZ(f)),f*4);o.setAttribute("sidePanel",new at(u,4));let h=new Float32Array(a.count*4);for(let f=0;f<a.count;f++)h.set(rw(s,a.getX(f),a.getY(f),a.getZ(f)),f*4);o.setAttribute("lining",new at(h,4));let d=r.material;if(!i.has(d)){let f=d.clone();f.onBeforeCompile=d.onBeforeCompile,f.customProgramCacheKey=d.customProgramCacheKey,Jg(f,e,!1),i.set(d,f)}r.material=i.get(d),r.customDepthMaterial=t,r.userData.sewn=s}),function(s,o=op(s)){let a=F(.05,.46,s.fall?.time||0),l=o.flow*(1-.82*a),c=(1-a)*(1-s.air)*(1-s.shoe),u=F(0,.64,ap(s))*c,h=QS(u,F(.001,.065,s.slideHold??0)*F(.14,.55,lr(s.slideAngle??0))*c);e.fitLoad.value.set(s.push?.blend??0,(s.wash??0)*(1-a)*(1-s.reach),u,h),e.pressure.value.set(s.inflation,s.leftFill,s.rightFill,s.inflation*s.flowAngle).multiplyScalar(1-a),e.windWave.value.set(o.stream,l,o.yaw,s.gesture),e.windLoad.value.set(s.tuck,J(s.bodyRollRate*.36,-.92,.92),s.reach,s.air),e.looseHem.value.set(s.tailSide,s.tailLift,s.tailFold,s.tailTrail)}}var tx=new Uint16Array([467,467,465,463,459,461,459,459,455,455,455,454,452,451,450,453,449,444,441,431,424,420,416,409,404,401,396,394,390,388,387,388,388,392,393,394,393,395,387,385,378,375,375,377,383,382,378,377,375,368,362,358,363,357,358,360,360,357,356,356,358,363,365,367,367,364,363,362,361,361,360,358,360,360,362,360,352,348,347,350,345,340,336,335,334,329,326,324,322,322,324,326,327,326,326,325,327,324,314,308,299,286,283,280,276,275,276,278,282,281,275,272,268,263,258,256,253,248,245,240,237,235,235,237,241,251,249,242,232,228,223,219,217,214,211,210,210,211,213,218,231,233,235,244,250,249,243,239,239,243,246,248,252,252,253,250,250,247,243,235,231,229,230,236,237,237,236,233,232,227,225,222,221,222,225,226,230,237,241,242,241,239,237,235,235,235,226,220,215,210,211,212,205,189,182,178,177,175,174,174,175,176,178,182,190,196,200,202,206,203,199,193,190,190,192,193,193,197,204,205,204,200,201,208,211,209,209,210,217,227,227,227,228,226,218,213,207,202,202,209,220,218,215,211,207,201,194,191,189,189,190,192,194,193,190,181,170,168,166,165,164,164,164,164,164,163,163,164,165,166,167,168,170,175,180,181,188,190,189,185,184,181,179,174,167,164,162,160,160,159,160,161,162,164,167,170,176,180,183,183,182,181,177,173,167,164,161,158,156,155,148,145,143,135,132,131,131,132,133,133,134,135,125,116,113,111,108,108,106,105,105,104,105,103,102,102,103,103,103,104,104,102,101,100,98,95,92,90,88,88,87,86,85,84,83,82,83,83,83,83,83,82,83,85,84,85,84,84,83,83,83,83,85,86,86,87,86,85,85,86,87,88,90,91,92,92,92,87,85,85,85,85,85,85,83,81,79,79,79,80,80,79,79,79,79,79,80,79,80,80,80,81,82,83,84,85,87,90,91,91,91,92,92,93,94,95,97,99,102,110,122,121,119,118,118,118,119,119,120,121,124,126,129,135,138,147,146,146,146,145,145,143,141,138,137,137,136,136,135,134,134,132,133,133,134,134,135,136,137,139,144,146,147,146,146,139,132,130,128,127,127,127,128,130,132,134,143,153,162,164,166,165,164,167,173,174,174,171,166,161,158,156,154,153,152,151,150,151,152,153,156,158,165,181,182,184,194,195,196,200,204,204,200,198,199,199,200,198,193,183,176,173,171,170,170,171,173,174,180,181,186,190,188,190,191,192,195,196,198,197,196,194,193,191,192,193,194,199,202,216,218,221,224,230,232,237,244,245,244,244,245,246,248,246,247,249,253,255,257,257,258,262,262,263,265,268,274,277,278,279,280,283,287,288,290,291,289,287,287,288,288,288,286,286,284,284,283,282,281,281,281,283,285,286,286,285,285,285,284,283,282,282,281,280,279,277,276,276,273,271,267,267,266,266,268,264,264,263,261,258,257,255,253,251,249,249,248,247,246,245,244,244,244,244,245,247,249,249,246,246,247,248,246,244,243,241,240,238,235,235,234,234,233,232,232,231,231,232,234,235,238,240,241,241,238,235,233,231,230,230,230,228,227,227,227,227,229,231,231,231,231,232,235,239,240,239,239,238,238,237,233,229,226,223,222,220,219,219,220,220,220,219,219,217,216,213,210,209,208,207,207,208,207,207,205,204,202,201,201,200,200,198,194,192,190,189,189,188,188,187,186,186,186,186,186,187,187,188,189,191,194,194,194,194,193,192,191,190,187,186,185,185,184,183,183,183,183,183,182,182,183,184,185,186,187,187,188,192,195,196,196,196,196,197,198,199,200,203,203,205,206,209,211,213,214,216,218,220,221,222,223,224,225,226,226,226,226,228,229,232,232,236,242,242,241,240,240,240,239,239,240,241,242,245,250,249,248,247,243,238,235,233,232,232,231,231,233,234,236,237,243,251,252,252,254,257,265,281,282,285,289,291,292,294,296,297,297,298,297,297,297,300,302,304,306,306,306,304,303,301,301,302,302,301,298,295,292,290,290,289,290,291,295,296,296,295,295,297,299,303,308,310,311,310,309,308,307,306,299,290,284,281,279,278,278,280,284,293,303,302,301,298,296,294,294,295,299,301,300,308,308,310,311,315,326,333,339,337,339,339,338,335,331,328,324,324,325,328,336,342,350,346,345,345,346,347,346,346,347,348,348,346,347,347,346,346,345,344,343,344,344,345,347,347,346,346,347,348,348,349,350,348,348,347,351,349,347,346,345,345,344,345,341,341,342,343,342,343,344,346,348,347,347,347,347,346,344,345,343,342,341,343,339,340,340,341,343,342,343,343,346,344,345,344,345,348,346,346,344,343,343,343,344,345,346,347,347,349,350,350,350,351,351,351,351,350,350,349,348,348,349,350,350,352,352,352,352,352,353,354,354,354,353,353,354,354,352,352,351,350,350,351,351,350,352,353,353,353,353,352,352,352,350,349,349,349,349]),lp=new Uint16Array([244,244,244,243,243,241,214,209,205,202,201,202,201,190,178,174,174,174,168,166,164,163,163,164,164,164,166,171,170,169,175,175,175,174,171,169,167,165,165,163,158,148,132,130,124,123,121,120,120,122,122,123,126,130,131,128,130,134,136,152,161,159,153,142,138,133,131,129,126,120,103,100,97,96,94,93,92,92,91,91,92,94,95,96,100,106,104,103,101,101,99,99,98,99,99,99,100,101,104,107,114,117,132,170,193,195,196,194,191,189,188,189,191,196,200,199,197,196,190,184,183,183,183,181,180,178,176,175,176,177,179,180,184,193,195,194,191,190,191,192,194,198,205,206,205,204,204,206,208,214,220,221,220,219,220,220,224,227,247,251,257,256,256,254,253,249,246,246,246,247,247,244,243,241,240,240,240,240,242,241,241,242,246,255,256,256,256,256,257,255,254,252,252,253,256,263,290,292,296,298,300,301,301,299,299,298,297,295,292,293,295,295,298,301,297,297,300,299,299,298,297,295,294,297,291,292,294,295,298,302,302,301,303,306,305,306,305,304,303,304,306,307,308,307,307,305,303,302,302,304,304,306,306,304,305,307,303,301,301,299,298,300,299,301,299,301,302,300,298,297,298,300,295,293,293,292,294,297,295,296,299,300,303,304,300,301,301,303,302,302,301,302,296,295,294,296,291,291,294,293,292,295,296,293,294,293,291,289,286,285,284,283,285,287,289,293,294,292,294,296,296,296,298,297,295,295,292,292,288,287,286,287,288,289,288,288,290,291,289,287,286,284,283,282,284,286,284,283,283,281,281,278,277,276,274,275,272,270,271,273,275,275,275,276,277,276,278,283,282,282,283,282,283,283,282,282,282,281,280,287,285,281,277,276,275,275,275,273,272,272,274,275,277,277,280,281,283,284,284,284,285,284,286,283,285,287,289,293,293,295,292,295,296,294,292,292,291,294,294,297,297,299,300,299,299,301,302,296,300,297,295,297,298,299,301,301,301,303,302,305,302,302,301,302,299,298,297,296,298,296,293,295,297,299,297,296,296,295,295,295,297,299,301,303,304,306,304,305,307,306,306,306,306,304,303,303,304,304,306,307,307,311,306,309,308,306,305,302,303,304,303,302,300,298,298,300,300,298,296,293,291,291,292,293,296,298,300,299,298,299,301,302,302,302,303,304,302,301,302,301,297,296,296,299,297,299,302,304,302,300,300,303,307,303,302,300,297,297,296,295,297,297,297,301,301,300,300,302,301,298,302,296,297,293,293,296,297,300,301,302,301,302,301,298,299,300,300,301,300,302,301,296,293,292,283,281,280,280,281,283,285,282,282,279,276,275,274,274,274,275,277,277,280,282,283,283,282,280,281,282,283,282,280,282,282,282,283,284,284,281,279,278,277,277,278,278,279,277,277,276,276,276,274,271,269,268,267,267,268,270,271,273,278,278,278,280,281,281,281,281,280,279,277,277,277,278,278,277,277,277,278,280,281,280,280,281,283,286,289,290,291,292,290,290,295,291,291,292,292,292,293,295,290,286,283,281,280,281,283,285,287,288,290,289,288,287,284,285,285,285,285,284,283,283,283,284,284,285,284,282,280,280,279,278,278,279,280,281,280,281,283,284,287,289,291,293,294,294,294,294,293,293,293,292,293]);var nx=Math.PI/180,ow=-950;function up(n,e,t){let i=n*e,r=new Float32Array(i*3),s=new Float32Array(i*2),o=i>65535?new Uint32Array(6*(n-1)*(e-1)):new Uint16Array(6*(n-1)*(e-1)),a=0;for(let c=0;c<e;c++)for(let u=0;u<n;u++){let h=c*n+u;if(t(u,c,r,s,h),!u||!c)continue;let d=h-n-1;o[a++]=d,o[a++]=d+1,o[a++]=h,o[a++]=d,o[a++]=h,o[a++]=h-1}let l=new St;return l.setAttribute("position",new at(r,3)),l.setAttribute("uv",new at(s,2)),l.setIndex(new at(o,1)),l.computeVertexNormals(),l.computeBoundingSphere(),l}function aw(n,e,t,i){let r=new Kt({depthTest:!1,depthWrite:!1,toneMapped:!1,uniforms:{inv:{value:n.projectionMatrixInverse},rot:{value:n.matrixWorld},sun:{value:e},cirrus:{value:t},seconds:i},vertexShader:`
     varying vec3 ray;
     uniform mat4 inv,rot;
     void main(){
       vec4 v=inv*vec4(position.xy,1.,1.);
       ray=mat3(rot)*v.xyz;
       gl_Position=vec4(position.xy,1.,1.);
     }`,fragmentShader:`
     varying vec3 ray;
     uniform vec3 sun;
     uniform float seconds;
     uniform sampler2D cirrus;
     void main(){
        vec3 d=normalize(ray);
        float h=clamp(d.y,0.,1.);
        float air=exp(-h*9.41);
        float towards=clamp(dot(d,sun),0.,1.);
        float distanceSun=length(d-sun);
        float aureole=exp(-4.54*distanceSun);
        float diskPixel=length(fwidth(d));
        float disk=1.-smoothstep(.0041-.48*diskPixel,.0048+.48*diskPixel,distanceSun);

        // Project a hemispherical HDR photograph. The packed channels
        // are cloud coverage, log radiance and the warm side of the
        // droplets. Align the original aureole with the game sun in
        // both axes. Wind shifts the clouds while the disc stays fixed.
        float free=smoothstep(.03,.41,distanceSun);
        vec2 shift=(cameraPosition.xz*vec2(.000051,.000038)-vec2(.00042,.000194)*seconds);
        vec2 plane=d.xz+shift*(.11+.77*h)*free;
        float elevation=atan(2.873*h,max(.00001,length(plane)));
        float bearing=atan(plane.x,-plane.y);
        vec2 uv=vec2(.7837972+.159154943*bearing,.63661977*elevation);
        vec2 dx=dFdx(uv),dy=dFdy(uv);
        dx.x-=floor(dx.x+.5);dy.x-=floor(dy.x+.5);
        vec3 mask=textureGrad(cirrus,uv,dx,dy).rgb;
        float energy=(exp2(4.*mask.g)-1.)/2.65;
        float warmth=.65*mask.b+.35*smoothstep(.52,1.49,energy);
        float density=mask.r*smoothstep(.003,.051,h);
        float forward=pow(towards,5.);
        float gleam=energy/(.854+.971*forward+.29*air+.295*aureole);
        float edge=smoothstep(.12,1.33,energy)*warmth;
        vec3 blue=mix(vec3(.012,.099,.311),vec3(.071,.275,.581),exp(-3.85*h));
        vec3 sky=mix(blue,vec3(.554,.707,.953),air);
        sky*=.856+.28*towards;
        sky+=vec3(.34,.24,.122)*aureole;
        vec3 vapour=mix(vec3(.073,.127,.205),vec3(.328,.41,.581),smoothstep(.229,.65,gleam));
        float hot=smoothstep(.515,1.41,gleam+.136*mask.b);
        vapour=mix(vapour,vec3(1.08,.88,.617),hot);
        vapour*=.444+.96*gleam/(1.+.355*gleam);
        vapour+=vec3(.276,.153,.037)*edge*(.47+.53*towards);
        sky=mix(sky,vapour,min(.976,density*(.81+.22*edge)));
        sky+=vec3(.276,.122,.039)*exp(-h*6.8)*(.12+.88*pow(towards,4.));
        sky+=vec3(1.,.782,.498)*(.155*pow(towards,17.)+.76*exp(-distanceSun*9.3)+2.96*exp(-distanceSun*49.)+11.*disk);
        gl_FragColor=vec4(sky,1.);
     }`}),s=new ct(new In(2,2),r);return s.name="Высокогорное небо",s.renderOrder=-3e3,s.frustumCulled=!1,s}var lw=[[0,10420],[170,8730],[257,6470],[329,6940],[391,6320],[460,6770],[532,6170],[596,6760],[701,7140],[812,7290],[888,7660],[957,6610],[1023,7160],[1118,7660],[1208,8650],[1304,7740],[1444,7080],[1519,6810],[1636,7340],[1746,6920],[1824,7410],[1938,8920],[2172,10940]],cw=[[0,7150],[118,4740],[233,4530],[314,5150],[402,4930],[525,5790],[589,6790],[723,9210],[910,12650],[1113,14910],[1327,12820],[1478,10150],[1654,7420],[1715,6070],[1814,5680],[1932,6170],[2060,6440],[2172,7080]];function ix(n,e){let t=1;for(;n[t][0]<e;)t++;let[i,r]=n[t-1],[s,o]=n[t];return Pe(r,o,F(i,s,e))}function kl(n,e,t,i,r){return F(e,t,n)*(1-F(i,r,n))}function uw(n,e,t,i){let r=kl(n,284,654,985,1285),s=478-.384*n+8*t,o=kl(n,242,621,653,814)*F(s-49,s+82,e)+kl(n,684,843,981,1138)*F(154,386,e),a=kl(n,989,1164,1276,1494);return r*(513*(1-F(159,335,e))-628*F(315,535,e)+25*t+7*i)-698*o+522*a*(1-F(310,503,e))}function hw(n=!1){let e=n?lp:tx,t=(n?84:96)*nx,i=(n?-115:-43)*nx,r=t/2172,s=n?361:273,o=n?38:47,a=n?-1420:0,l=Array.from(e,(c,u)=>{let h=Math.min(2171,u*(n?3:2))+.5,d=i+h*r,f=h/2172,p=(n?F(0,.044,f):1)*(1-F(.944,1,f)),x=n?ix(cw,h):8420+.35*(ix(lw,h)-7e3),m=Pe(503,c+1.65,p),g=n?0:127*kl(h,232,559,941,1232),w=n?Pe(7100,x-2130,.337)+2550*F(1390,1870,h):x-1100,b=s+Math.atan((n?1850:1640)/w)/r,v=Math.min(n?701:691,Math.max(m+36,Math.min(n?701:631,b))+g);return{x:h,u:f,top:m,toe:v,lip:x,apron:g,sin:Math.sin(d),cos:Math.cos(d)}});return up(e.length,o,(c,u,h,d,f)=>{let{x:p,u:x,top:m,toe:g,lip:w,apron:b,sin:v,cos:T}=l[c],M=u/(o-1),S=Pe(m,g,M),y=qe(p*.0161+S*.0028,7.67+S*.0055),_=qe(p*.051+y*.47,S*.0087),C=qe(p*.137+S*.017,S*.042),A=29*y+13*_+4*C,E=F(326,604,S),P=n?F(545,1e3,p)*(1-F(1120,1750,p)):0,N=w+A-114*M-930*E-1040*P*E,I=n?Pe(7100,N,.337)+2550*F(1390,1870,p):Pe(8300,N,.837)+uw(p,S,y,_),k=(s-S+b*F(105,570,S))*r;h[f*3]=v*I,h[f*3+1]=Math.tan(k)*I,h[f*3+2]=a-T*I,d[f*2]=x,d[f*2+1]=1-S/724})}var hp=`
 varying vec3 posW,face;
 varying vec2 st;
 void main(){
   posW=position;face=normal;st=uv;
   gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
 }`;function rx(n,e,t){let i=new Kt({uniforms:{cliff:{value:t?n.western:n.massif},dolomite:{value:n.limestone},sun:{value:e},origin:{value:new z(0,0,t?-1420:0)}},side:Mt,toneMapped:!1,vertexShader:hp,fragmentShader:`
    varying vec3 posW,face;
    varying vec2 st;
    uniform sampler2D cliff,dolomite;
    uniform vec3 sun,origin;
    ${Ul}
    void main(){
       vec3 n=normalize(face);
       vec3 radial=normalize(origin-posW);
       if(dot(n,radial)<0.)n=-n;
       vec3 v=cameraPosition-posW;
       float distanceM=max(1.,length(v));
       float reference=abs(dot(n,radial));
       // Oblique side faces carry world-scale limestone instead of
       // magnifying the projected cliff during a camera pan.
       vec2 slopeUV=vec2(dot(posW.xz,vec2(.857,.515)),posW.y+.11*posW.x);
       vec3 chip=texture2D(dolomite,slopeUV*.00232).rgb;
       vec3 ledge=texture2D(dolomite,vec2(.72*posW.z-.66*posW.x,posW.y+.081*posW.z)*.00547).rgb;
       float crack=clamp(1.33*(chip.g-.36)+1.08*(ledge.g-.356),-.53,.55);
       vec3 albedo=texture2D(cliff,st,-.185).rgb;
       // Restore small fissures on the final approach only when a source
       // texel covers several pixels. Mip filtering owns the distant view.
       vec2 footprint=fwidth(st)*vec2(2172.,724.);
       float close=1.-smoothstep(.59,1.68,max(footprint.x,footprint.y));
       vec3 soft=texture2D(cliff,st,1.47).rgb;
       float relief=clamp((albedo.g-soft.g)/(.082+soft.g),-.46,.46);
       float overlap=(1.-smoothstep(.09,.385,reference))*smoothstep(-872.,-208.,posW.y);
       float sunward=smoothstep(-.23,.72,dot(n,sun));
       vec3 wall=chip*mix(vec3(.185,.299,.525),vec3(1.33,1.08,.788),sunward);
       albedo=mix(albedo,wall,.29*overlap);
       albedo*=1.+crack*(.205+.316*close+.4*overlap)+.227*close*relief;
       // Cold air settles at the foot of the towers. The saddles and the
       // sunlit crest are farther away than the projecting buttresses.
       float depth=smoothstep(7150.,9760.,length(posW.xz-origin.xz));
       float high=smoothstep(-172.,1010.,posW.y);
       float toe=1.-smoothstep(-860.,248.,posW.y+92.*(sunward-.5));
       albedo*=mix(vec3(.784,.881,.954),vec3(1.119,1.045,.966),high);
       albedo*=1.+.093*(sunward-.5)-.206*toe;
       float overcast=passCloud(posW*.194);
       albedo*=mix(vec3(.673,.758,.931),vec3(1.055,1.044,1.018),overcast);
       float air=1.-exp(-distanceM*(.000007+.000010*(1.-high)+.000026*toe+.000011*depth));
       vec3 haze=mix(vec3(.104,.179,.291),vec3(.207,.31,.464),high);
       haze+=toe*vec3(.043,.057,.089);
       float toward=max(.0,dot(-normalize(v),sun));
       haze+=vec3(.321,.172,.042)*toward*toward*toward;
       air+=.105*toe*(1.-air);
       gl_FragColor=vec4(mix(albedo,haze,air),1.);
    }`}),r=new ct(hw(t),i);return r.name=t?"Западная долина":"Доломитовые башни",r.renderOrder=-2710,r}function dw(n){let i=up(677,12,(o,a,l,c,u)=>{let h=(o/676-.5)*Math.PI*2,f=666+894*(Math.acos(Math.cos(3*h+.53))/Math.PI),p=lp[Math.round(f/3)]+1.5,x=241+399*qe(4*Math.sin(h),6*Math.cos(h))+76*qe(25*Math.sin(h),25*Math.cos(h)),m=a/11,g=15500+2180*qe(Math.cos(h)*8,Math.sin(h)*6)-1750*m;l[u*3]=Math.sin(h)*g,l[u*3+1]=x+(310-p)*8.71-2200*m,l[u*3+2]=-1800-Math.cos(h)*g,c[u*2]=f/2172,c[u*2+1]=1-(p+194*m)/724}),r=new Kt({uniforms:{range:{value:n.western}},vertexShader:hp,side:Mt,toneMapped:!1,fragmentShader:`varying vec2 st;uniform sampler2D range;
     void main(){gl_FragColor=vec4(mix(texture2D(range,st).rgb,vec3(.234,.363,.523),.33),1.);}`}),s=new ct(i,r);return s.name="Дальний водораздел",s.renderOrder=-2750,s}function fw(){let n=[],e=[];for(let r=-1620;r<-60;r+=65)n.push(r);for(let r=-60;r<ft+140;r+=13)n.push(r);for(let r=ft+140;r<8330;r+=66)n.push(r);for(let r=72;r>0;r--){let s=r/72;e.push(-s*(334+s*(1660+3520*s)))}for(let r=0;r<=62;r++){let s=r/62,o=s*(265+s*(1410+2270*s));r>=42&&r<=59&&e.push(.5*(o+e[e.length-1])),e.push(o)}let t=n.map(r=>{let s=Ce(J(r,0,ft+78)),o=r-s.s,a=s.x+.21*o*(1-F(10,1100,Math.abs(o))),l=s.z-o,c=o<0?s.y-.052*o:Pe(s.y,-844,F(0,2720,o)),u=1640+219*qe(87e-5*l,-5.24)+93*qe(.0027*l,17.4);return{x:a,z:l,altitude:c,valley:u,axis:53+66*qe(.00182*l,5.2)}});return{g:up(e.length,n.length,(r,s,o,a,l)=>{let{x:c,z:u,altitude:h,valley:d,axis:f}=t[s],p=e[r],x=Math.abs(p),m=p+Pe(c,f,F(98,751,x)),g=qe(u*.00152,m*.00104+7.13),w=.0038*m+.0017*u,b=.0042*u-.0019*m+.78*g,v=qe(w,b),T=1-F(.006,.45,Math.abs(qe(.31*w+3.1,.71*b))),M=qe(2.46*w,2.95*b),S=qe(.041*m,.054*u),y=98*g+42*v-44*T+16*M+6.6*S,_;if(p<0){let C=ow+17+39*F(-6300,-2100,u),A=J((x-110)/(d-110),0,1),E=A*(1.28-.28*A),P=Pe(h-60,C,E),N=F(d-80,d+1380,x),I=(1-F(.73,.99,A))*F(109,590,x);_=(x<110?h-10-.455*x:P)+y*I,_+=N*(235+1.19*y+78*qe(.00138*m,.00166*u)),_+=F(2240,4160,x)*(41+76*g),_-=206*F(1710,3430,x)*F(2670,5650,-u),_+=F(3670,5650,-u)*F(460,1330,x)*(33+71*g+27*v-32*T+11*M),_-=292*F(4200,5510,x)}else{let C=J((x-84)/1440,0,1),A=h+29+C*(648-168*C);if(_=(x<84?h-10+.464*x:A)+y*F(86,322,x)*(1+F(344,1700,x)),_+=F(1260,3590,x)*(118+186*qe(u*.0017,m*9e-4)),x>470){let E=1.1*g+.00142*m+.0071*u,P=qe(.0023*m+.63*v,.00316*u),N=Math.abs(qe(.00194*m,E+.23*P)),I=1-F(.007,.32,N),k=F(.12,.49,N)*(1-F(3130,3710,x)),U=1-Math.abs(qe(.0084*m,E*3.1+.36*v));_+=F(470,1350,x)*(41*P+68*k-44*I+U*(14+23*k)-38)}_-=744*F(3170,3945,x)}_+=F(6,54,x)*(1-F(161,293,x))*(7.5*S+12.6*M+16.1*v),o[3*l]=m,o[3*l+1]=_,o[3*l+2]=u,a[2*l]=p,a[2*l+1]=d}),width:e.length}}var pw;function sx(){return pw??=fw()}function Sh(n,e,t=null){let{g:i,width:r}=sx(),s=i.attributes.position.array,o=3*r,a=0,l=s.length/o-1;for(;l>a+1;){let g=a+l>>1;e>s[g*o+2]?l=g:a=g}let c=a*o,u=(e-s[c+2])/(s[c+o+2]-s[c+2]),h=0,d=r-1;for(;d>h+1;){let g=d+h>>1,w=c+g*3;n<Pe(s[w],s[w+o],u)?d=g:h=g}let f=c+3*h,p=f+o+3,x=n-Pe(s[f],s[p],u),m=x>0?f:p-3;if(t){let g=i.attributes.normal.array,w=x/(s[m+3]-s[m]);t.set(Pe(g[f],g[p],u)+w*(g[m+3]-g[m]),Pe(g[f+1],g[p+1],u)+w*(g[m+4]-g[m+1]),Pe(g[f+2],g[p+2],u)+w*(g[m+5]-g[m+2])).normalize()}return Pe(s[f+1],s[p+1],u)+x*(s[m+4]-s[m+1])/(s[m+3]-s[m])}var Ul=`
 float passCloud(vec3 p){
   vec2 u=vec2(dot(p.xz,vec2(.406737,-.913546)),dot(p.xz,vec2(.913546,.406737))+3.07768*p.y);
   float a=sin(dot(u,vec2(.0162,.0071))+.72);
   float b=sin(dot(u,vec2(-.0217,.0132))+.28-.45*a);
   float c=sin(dot(u,vec2(.0391,.0215))+.94+.64*b);
   float d=sin(dot(u,vec2(.0632,-.0268))-.35-.81*c);
   float shade=smoothstep(-.475,.396,.47*a+.319*b+.217*c+.117*d+.059);
   return .277+.808*shade;
 }
`,dp=`
 vec3 passSlope(vec3 w,vec3 normalW,vec3 key,float metres,sampler2D gusts,sampler2D rockMap,sampler2D groundMap,sampler2D pastureMap){
    vec3 n=normalW*(normalW.y<0.?-1.:1.);
    vec3 weights=n*n;
    weights*=weights;
    weights/=max(.001,dot(weights,vec3(1.)));
    vec3 s=vec3(.852*w.x+.523*w.z,w.y+.14*w.x,w.z*.852-.523*w.x);
    vec2 bedding=vec2(.65*w.x+.73*w.z+.22*w.y,w.y-.27*w.x+.11*w.z);
    float ridge=texture2D(gusts,(.0241*w.xz+.0127*w.y+.5)/256.).r;
    float bed=texture2D(gusts,(bedding*vec2(.072,.164)+.52*ridge)/256.).r;
    float tips=texture2D(gusts,(bedding*.34+bed+.27*ridge)/256.).r;
    // Two sets of independent world coordinates, so a change of
    // triangulation or distance never stretches a tuft or a seam.
    vec2 bank=vec2(.52*w.x+.86*w.z,.85*w.x+.81*w.y-.52*w.z);
    vec2 trail=s.xz+.36*s.y+vec2(bed,tips)*.57;
    float soil=texture2D(groundMap,trail*.0264,-.23).g;
    float grit=texture2D(groundMap,bank*.0521,-.28).g;
    vec3 thatch=texture2D(pastureMap,bank*.0339+vec2(.012,-.008)*ridge,-.27).rgb;
    float grass=texture2D(gusts,(1.67*bank+bed+.28*w.y)/256.).r;
    float ledge=texture2D(gusts,(bedding*vec2(.214,.631)+1.2*bed+.41*ridge)/256.).r;
    float turfs=clamp(2.33*(grit-.151)+1.95*(thatch.g-.203)+.46*(grass-.5),-.53,.74);
    float lithic=.26*ridge+.27*bed+.24*tips+.23*ledge;
    float wood=smoothstep(.22,.766,lithic+.162*turfs);
    float rockiness=.65*(.89-n.y)+.61*(lithic-.50)+.43*(.551-ridge);
    float outcrop=smoothstep(.07,.338,rockiness+.098*turfs);
    vec3 rock=texture2D(rockMap,w.zy*.021).rgb*weights.x
       +texture2D(rockMap,w.xz*.023).rgb*weights.y
       +texture2D(rockMap,w.xy*.021).rgb*weights.z;
    vec3 scrub=mix(vec3(.183,.116,.039),vec3(.032,.068,.025),wood);
    float underbrush=smoothstep(.47,.755,.32*tips+.42*ledge+.26*grass+.19*turfs);
    scrub=mix(scrub,vec3(.041,.062,.025),underbrush*.52);
    scrub*=.369+.32*tips+1.33*soil+.47*grit+.29*grass+.57*turfs;
    vec3 crag=rock*vec3(.94,.97,1.083)*(.183+.27*bed+.23*turfs);
    vec3 c=mix(scrub,crag,.928*outcrop);
    float exposure=passCloud(w);
    float light=smoothstep(.01,.956,dot(n,key)+.164*turfs+.206*(ledge-.5));
    vec3 openSky=vec3(.579,.75,1.046)*(.69+.31*n.y);
    c*=openSky+vec3(1.979,1.337,.585)*light*(.56+.58*ridge)*exposure;
    float haze=1.-exp(-.000557*metres);
    return mix(c,vec3(.079,.132,.209),haze);
 }
`;function mw(n,e,t,i){let r=new Kt({uniforms:{sun:{value:t},field:i,limestone:{value:e.limestone},soil:{value:e.soil},pastureTex:{value:e.pasture},groves:{value:e.spruce}},side:Mt,toneMapped:!1,vertexShader:hp,fragmentShader:`
     varying vec3 posW,face;
     varying vec2 st;
     uniform sampler2D field,limestone,soil,pastureTex,groves;
     uniform vec3 sun;
     ${Ul}
     ${dp}
     // Adjacent survey points share the same world direction at their
     // boundary. Crossfading between them prevents movement in the
     // canopy during a turn. Vertical crowns stay upright even on a
     // sharply tilted slope viewed from across the valley.
     vec3 thicket(vec3 p,float anchor){
        vec3 q=vec3(abs(p.x),p.y+86.,p.z+anchor*722.);
        vec2 uv=vec2(atan(q.z,q.x),atan(q.y,length(q.xz)));
        vec2 bend=vec2(.075*sin(uv.x*13.97+uv.y*7.),.1*sin(uv.x*7.82+uv.y*9.15));
        return texture2D(groves,uv*vec2(9.71,8.24)+anchor*vec2(.127,.313)+bend,-.26).rgb;
     }
     float sampleField(vec2 p){return texture2D(field,(p+.5)/256.).r;}
     void main(){
        vec3 n=normalize(face);
        vec3 path=posW-cameraPosition;
        float distanceM=length(path);
        float bank=1.-smoothstep(117.,258.,abs(st.x));
        if(bank>=.9999){
           gl_FragColor=vec4(passSlope(posW,n,sun,distanceM,field,limestone,soil,pastureTex),1.);
           return;
        }
        vec2 uv=posW.xz+posW.y*vec2(.58,-.54);
        float grove=sampleField(uv*.00456);
        float stand=sampleField(uv*.0224+1.04*grove);
        float meadow=sampleField(uv*.061+.82*stand);
        float trees=sampleField(uv*.194+.976*meadow);
        float cover=smoothstep(.23,.72,.44*grove+.32*stand+.17*meadow+.17*trees);
        float low=1.-smoothstep(203.,578.,posW.y+114.*stand);
        float flank=smoothstep(263.,1160.,st.x);
        float rocky=1.-smoothstep(.24+.27*flank,.848+.107*flank,n.y+.21*(stand-.5));
        float opposite=smoothstep(.23,1.16,-st.x/st.y);
        float wood=mix(cover,.43+.54*cover,opposite)*low*(1.-.84*rocky);
        // Let the bedding descend into the valley, using a distinct
        // projection on each face to avoid smearing across the skyline.
        vec3 bed=vec3(posW.x,posW.y+.083*posW.x-.16*posW.z,posW.z);
        vec3 weight=n*n;
        weight*=weight;
        weight/=max(dot(weight,vec3(1.)),.001);
        vec3 strata=texture2D(limestone,bed.zy*.00347).rgb*weight.x
                   +texture2D(limestone,bed.xz*.00391).rgb*weight.y
                   +texture2D(limestone,bed.xy*.00302).rgb*weight.z;
        float soilTone=texture2D(soil,uv*.0118).g;
        float undergrowth=clamp(.65+.57*meadow+.40*trees+1.0*(soilTone-.164),.41,1.56);
        vec3 grass=mix(vec3(.067,.063,.029),vec3(.212,.137,.041),grove);
        vec3 spruce=mix(vec3(.013,.029,.028),vec3(.034,.051,.035),stand);
        // Resolve the small crowns beyond the last individual trees.
        // The narrow raised tips catch the sun above the blue hollows.
        vec2 onBank=vec2(dot(posW.xz,vec2(.781,-.624)),.42*posW.x+.81*posW.y+.669*posW.z);
        float coppice=sampleField(onBank*vec2(.348,.205)+1.4*meadow);
        float spire=sampleField(onBank*vec2(.702,.362)+1.67*coppice+.46*trees);
        float treetops=smoothstep(.31,.77,.53*coppice+.29*spire+.18*meadow);
        wood=clamp(wood+.26*(coppice-.5)+.19*(spire-.5),0.,1.);
        spruce*=.58+.49*treetops+.33*spire;
        spruce+=vec3(.047,.021,.005)*treetops*smoothstep(.34,.75,stand);
        vec3 pasture=mix(grass,spruce,smoothstep(.15,.83,wood))*undergrowth;
        float ledge=smoothstep(.15,.83,.44*stand+.25*meadow+.21*trees+.10*grove);
        float exposed=clamp(rocky+(.61+.28*flank)*(1.-low)+flank*(.62-.63*ledge),0.,1.);
        vec3 c=mix(pasture,strata*(.278+.416*stand),exposed);
        float sky=smoothstep(.09,.9,n.y);
        float lit=smoothstep(-.046,.85,dot(n,sun));
        float sunPatch=smoothstep(.25,.74,.62*grove+.23*stand+.15*meadow);
        vec3 exposure=mix(vec3(.218,.349,.594),vec3(.649,.772,.965),sky);
        exposure+=vec3(2.59,1.74,.772)*lit*(.24+.88*sunPatch)*passCloud(posW);
        c*=exposure*(.662+.607*trees)*(.752+.441*trees);
        // Forest patterns follow the light on the rock below the trees.
        // Leave outcrops and open saddles between the dense stands.
        float forest=opposite+.77*flank*wood*(1.-exposed);
        if(forest>.002){
           float station=-cameraPosition.z/722.;
           float a=floor(station);
           vec3 large=thicket(posW,a);
           vec3 small=thicket(posW,a+1.);
           vec3 needles=mix(large,small,smoothstep(.064,.936,fract(station)));
           float bedrock=smoothstep(-.47,.38,dot(n,sun));
           float ridge=smoothstep(.21,.76,.53*bedrock+.31*grove+.16*stand);
           float beam=smoothstep(.29,.83,.32*sky+.28*stand+.40*grove);
           float sunfleck=beam*(.12+.88*ridge);
           vec3 light=mix(vec3(.076,.124,.297),vec3(.731,.777,.737),sunfleck);
           vec3 leaf=needles*light*(.72+.41*meadow+.21*sky);
           leaf+=vec3(.002,.006,.014)+vec3(.042,.036,.027)*sunfleck;
           float cut=smoothstep(.15,.83,wood)*(1.-.53*exposed);
           c=mix(c*mix(vec3(1.),vec3(.43,.64,.92),opposite),leaf,forest*(.44+.50*cut));
        }
        float bottom=1.-smoothstep(-912.,-302.,posW.y);
        float haze=1.-exp(-distanceM*(.000093+.000049*bottom)*(1.-.33*opposite));
        vec3 blue=mix(vec3(.076,.124,.222),vec3(.109,.178,.264),bottom);
        c=mix(c,blue,haze);
        if(bank>.001){
           vec3 terrain=passSlope(posW,n,sun,distanceM,field,limestone,soil,pastureTex);
           c=mix(c,terrain,bank);
        }
        gl_FragColor=vec4(c,1.);
     }`}),s=new ct(n,r);return s.name="Луга и лесные отроги",s.renderOrder=-2610,s}function gw(n,e,t,i,r,s){let{rng:o,rand:a}=It(4,238709),l=(u,h)=>(n[3*u+1]-h)/Math.max(1,-n[3*u]),c=(u,h)=>l(u,h)>l(u-1,h)&&l(u,h)>=l(u+1,h);for(let u=0;u<i-1;u++)for(let h=1;h<t-1;h++){let d=u*t+h,f=d+t;if(e[d*2]>-1510||n[d*3+2]>350||n[d*3+2]<-7030||!c(d,0)&&!c(d,-260)&&!c(d,-509))continue;let p=Math.hypot(n[f*3]-n[d*3],n[f*3+2]-n[d*3+2]),x=Math.floor(p/5.07+o()),m=qe(n[3*d]*.004,n[3*d+2]*.005);for(let g=0;g<x;g++){let w=(g+o())/x,b=a(11.8,24.5);if(o()<.089)continue;for(let T=0;T<3;T++){let M=Pe(n[3*d+T],n[3*f+T],w);r.push(M-(T===1?.136*b:0))}let v=o()<.127+.19*m;s.push(b,b*a(.39,.57)*(o()<.5?1:-1),-a(.21,.56),(o()<.53?0:2)+(v?0:1))}}}function xw(n,e,t,i){let{rand:r,rng:s}=It(1782,14017),o=n.attributes.position.array,a=n.attributes.uv.array,l=[],c=[],u=n.attributes.position.count/e;for(let h=1;h<u;h++)for(let d=1;d<e;d++){let f=h*e+d,p=f-e-1,x=Math.abs(a[p*2]),m=a[p*2]<-1430;if(x<8||x>4270||!m&&x>1420)continue;let g=o[3*p],w=o[3*p+2],b=o[3*p+1];if(b>382||w>310||w<(m?-6480:-4640)||n.attributes.normal.getY(p)<.48)continue;let v=qe(g*.011,w*.012)+.5*qe(g*.037,w*.027),T=m?F(1610,2310,x)*(1-F(4030,4270,x)):1-F(361,1410,x),M=w<-419&&w>-910&&x<181,S=Math.max(M?.73:0,F(-.43,.57,v)*T*(1-F(151,393,b)));if(S<.027)continue;let y=Math.floor((M?5.87:m?1.22:3.37)*S+s()),_=qe(g*.004+.41,w*.0063-4.1),C=J(.24+1.23*(n.attributes.normal.getX(p)*i.x+n.attributes.normal.getY(p)*i.y+n.attributes.normal.getZ(p)*i.z),.27,1.17);for(let A=0;A<y;A++){let E=s(),P=s(),N=E>P?p+1:p+e,I=(m?r(13,24):r(7.5,18.3))*(.87+.22*S);for(let V=0;V<3;V++){let W=o[3*p+V]*(1-Math.max(E,P))+o[3*N+V]*Math.abs(E-P)+o[3*f+V]*Math.min(E,P);l.push(W-(V===1?.103*I:0))}let U=s()<(m?.044:.31)+.39*_*(m?.28:1)*C?s()<.54?0:2:s()<.71?1:3;c.push(x<115?-I:I,I*r(.34,.52)*(s()>.5?1:-1),C*r(.68,1.22),U)}}return gw(o,a,e,u,l,c),ox(l,c,t,i,!1)}function ox(n,e,t,i,r){let s=new rl;s.setAttribute("position",new Ht([-.5,0,0,.5,0,0,.5,1,0,-.5,1,0],3)),s.setIndex([0,1,2,0,2,3]),s.setAttribute("foot",new Oi(new Float32Array(n),3)),s.setAttribute("shape",new Oi(new Float32Array(e),4)),s.instanceCount=n.length/3;let o=new Kt({uniforms:{canopy:{value:t.treeline},sun:{value:i}},side:Mt,toneMapped:!1,alphaToCoverage:!0,vertexShader:`
     ${Ul}
     attribute vec3 foot;
     attribute vec4 shape;
     uniform vec3 sun;
     varying vec2 uvTree;
     varying vec4 colour;
     varying vec4 air;
     void main(){
        vec3 view=cameraPosition-foot;
        float dist=length(view);
        float kind=mod(shape.w,4.);
        float visible=${r?"(1.-smoothstep(372.,452.,dist))*(shape.x<0.?smoothstep(33.,71.,dist):1.)":"shape.x<0.?smoothstep(261.,362.,dist):1."};
        if(shape.w>=4.)visible*=smoothstep(125.,164.,view.z);
        float crest=step(shape.z,0.);
        visible*=mix(1.-smoothstep(1520.,2910.,dist),1.-smoothstep(6070.,8120.,dist),crest);
        if(visible<.005){
          gl_Position=vec4(3.,3.,3.,1.);
          return;
        }
        vec3 across=normalize(vec3(view.z,0.,-view.x));
        // Horizontal cell extents and actual trunk axis in atlas pixels.
        // Re-anchor the crooked trees before mirroring their crowns.
        vec3 extent=kind<.5?vec3(5.,344.,189.):kind<1.5?vec3(352.,719.,545.):
                    kind<2.5?vec3(727.,1146.,909.):vec3(1156.,1531.,1278.);
        float s=mix(extent.x,extent.y,position.x+.5);
        float lateral=(s-extent.z)/(extent.y-extent.x)*sign(shape.y);
        float family=fract(dot(foot.xz,vec2(.81731,.41223)));
        float sweep=(family-.5)*.084*position.y;
        vec3 p=foot+across*((lateral+sweep)*abs(shape.y));
        p.y+=position.y*abs(shape.x)*(.87+.13*visible);
        uvTree=vec2(s/1536.,.017+.979*position.y);
        float gold=1.-mod(shape.w,2.);
        float rim=.79+.84*lateral*dot(across,sun);
        float shade=(.325+.99*position.y)*rim*abs(shape.z);
        vec3 pine=mix(vec3(.784,1.029,1.068),vec3(.683,1.04,1.287),family);
        vec3 larch=mix(vec3(1.026,.781,.695),vec3(1.19,1.024,.675),family);
        vec3 light=mix(vec3(.451,.579,.767),vec3(1.072,1.029,.941),passCloud(foot));
        colour=vec4(mix(pine,larch,gold)*light*shade,gold);
        float extinction=mix(.00062,.00032,smoothstep(352.,1000.,dist));
        float vapour=1.-exp(-dist*mix(extinction,.000092,crest));
        air=vec4(vapour,visible,smoothstep(45.,367.,dist),position.y);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
     }`,fragmentShader:`
     uniform sampler2D canopy;
     varying vec2 uvTree;
     varying vec4 colour;
     varying vec4 air;
     void main(){
        vec4 t=texture2D(canopy,uvTree,-.415);
        float mask=smoothstep(.168-.116*air.z,.504-.228*air.z,t.a)*air.y;
        if(mask<.061)discard;
        float lit=smoothstep(.08,.84,air.w);
        // Sky bounce under the branches, amber highlights on the sunny
        // side. Keep needle detail and the dark core of each trunk.
        float lum=dot(t.rgb,vec3(.21,.72,.07));
        vec3 sky=mix(vec3(.009,.028,.023),vec3(.033,.023,.013),colour.a);
        vec3 c=t.rgb*colour.rgb*(.54+.62*lit)*(.82+.43*smoothstep(.067,.37,lum));
        c+=sky*(.48+.65*lit)+vec3(.012,.017,.024)*(.81-.52*lit);
        c+=vec3(.076,.056,.025)*lit*smoothstep(.01,.13,lum)*(1.-colour.a)*colour.g;
        c=mix(c,vec3(.082,.131,.207),air.x);
        gl_FragColor=vec4(c,mask);
     }`}),a=new ct(s,o);return a.name=r?"Лиственницы над трассой":"Лес на склоне",a.renderOrder=r?23:-2590,a.frustumCulled=!1,a}function ax(n,e,t,i,r={value:0}){let{g:s,width:o}=sx();return[aw(e,t,n.cirrus,r),dw(n),rx(n,t,!1),rx(n,t,!0),mw(s,n,t,i),xw(s,o,n,t)]}function cp(n,e,t,i){let r=0,s=i.length-1;for(;s-r>1;){let p=s+r>>1;e<i[p]?s=p:r=p}let o=Math.floor(n*2)*.5,a=Ce(t===1?o:o+.5),l=Ce(t===1?o+.5:o),c=(n-a.s)*2*t,u=(e-i[r])/(i[s]-i[r]),h=gn(a,t*i[r]),d=gn(l,t*i[s]),f=c>u?gn(l,t*i[r]):gn(a,t*i[s]);return h.multiplyScalar(1-Math.max(c,u)).addScaledVector(f,Math.abs(c-u)).addScaledVector(d,Math.min(c,u))}function yw(n,e){let t=e.findIndex(i=>i>=9);return({p:i},r,s)=>{let o=i.length/s,a=(s-1)/32,l=new Uint8Array(i.length/3);for(let{at:c,side:u,root:h,height:d,span:f}of n.get(r)||[]){let p=Math.max(0,Math.ceil((c-r-21)*a)),x=Math.min(s-1,Math.floor((c-r+21)*a)),m=1.77+.457*f,g=1/(m*m),w=.692*d;for(let b=p;b<=x;b++){let v=b*o+(u>0?o*.5:0),T=v+o*.5;for(let M=v+3*t;M<T;M+=3){let S=i[M]-h.x;if(S*u<-(m+(u<0?w:0)))continue;if(S*u>m+(u>0?w:0))break;let y=i[M+1]-h.y,_=i[M+2]-h.z,C=J((.913*S+.407*_)/w,0,1),A=S-.913*w*C,E=_-.407*w*C,P=1-(A*A+E*E+.24*y*y)*g;if(P<=0)continue;let N=Math.max(0,1-(S*S+_*_+.44*y*y)*g),I=Math.min(.92,.537*P*P*(1-C*C)+.43*N*N),k=M/3;l[k]=Math.round(l[k]+(255-l[k])*I)}}}return new at(l,1,!0)}}function lx(n,e,t=[]){let i=[],r=[],s=new Map,{rand:o,rng:a}=It(4,10725);for(let h=-22;h<ft+324;h+=.84)for(let d of[-1,1]){let f=h<215&&d<0;for(let p=0;p<2;p++){let x=p?o(48,d<0?108:84):o(h>ft?13.5:24.6,52),m=.71*qe(.028*h,x*.025+17*d)+.44*qe(.069*h,x*.117+11*d),g=h>354&&h<716&&x>36||h>ft+38&&d>0;if(m<(f?-.48:g?-.51:p?-.23:-.087)||a()<.076||h<157&&d>0&&x<39)continue;let b=cp(h,x,d,e),v=o(7.7,17.1)*(.76+.23*F(24,61,x)+.25*m),T=.54+.67*F(-.47,.56,qe(h*.027,x*.037)),M=f?.73:.45+.37*qe(.012*h,9.3+d),y=a()<M?a()<.45?0:2:a()<.62?1:3,_=v*o(.32,.54);i.push(b.x,b.y-.061*v,b.z),r.push(v,_*(a()<.5?1:-1),T*o(.84,1.33),y);let C={at:h,side:d,root:b,height:v,span:_};for(let A=32*Math.floor((h-21)/32);A<=h+21;A+=32)s.has(A)||s.set(A,[]),s.get(A).push(C)}}let l=It(4,72075);for(let h=161;h<ft+44;h+=l.rand(3.2,8.7)){let d=l.rng()<.73?-1:1,f=l.rand(14.5,30.5);if(qe(h*.039,f*.042+d*7.31)<-.31)continue;let p=l.rng()<.43;for(let x=0;x<4;x++){let m=h+l.rand(-6,6),g=f+l.rand(-4.3,4.3),w=cp(m,g,d,e),b=l.rand(3.75,9.3)*(x===0?1.16:.91),v=l.rng()<.74?p:!p,T=(l.rng()<.5?0:2)+(v?0:1);i.push(w.x,w.y-.075*b,w.z),r.push(-b,l.rand(.352,.57)*b*(l.rng()<.5?1:-1),l.rand(.62,1.08),T)}}let c=It(4,38101);for(let[h,d,f,p,x]of t){let m=cp(h,Math.abs(d),Math.sign(d),e);i.push(m.x,m.y-.061*f,m.z);let g=f*c.rand(.316,x?.499:.418),w=(p?1:0)+(c.rng()<.53?0:2);r.push(1.055*f,c.rng()<.5?g:-g,c.rand(.74,1.24),4+w)}let u=ox(i,r,n,new z(-.869,.309,-.387),!0);return u.userData.shade=yw(s,e),u}var vw={azimuth:-66,elevation:18,marineShade:[.078,.119,.192],marineSun:[.124,.183,.263],sandstone:[.166,.152,.136],straw:[.164,.111,.046],scrub:[.047,.062,.025]},hs=Object.freeze(vw),cx=hs.azimuth*Math.PI/180,fp=hs.elevation*Math.PI/180,Nn=new z(Math.sin(cx)*Math.cos(fp),Math.sin(fp),-Math.cos(cx)*Math.cos(fp));function _w(){let e=new Uint8Array(65536),t=1477127;for(let r=0;r<e.length;r++)t=Math.imul(t,1664525)+1013904223>>>0,e[r]=t>>>24;let i=new ts(e,256,256,Xo);return i.wrapS=i.wrapT=ai,i.magFilter=$t,i.minFilter=hi,i.generateMipmaps=!0,i.needsUpdate=!0,i}var ua=_w();function ux(n,e){let t=new Ui,i=new qt,r={value:0},s={value:ua};return t.add(...ax(n,i,Nn,s,r)),(o,a,l)=>{r.value=l,i.position.copy(a.position),i.quaternion.copy(a.quaternion),i.fov=a.fov,i.aspect=a.aspect,i.near=7,i.far=54e3,i.updateProjectionMatrix(),i.updateMatrixWorld(!0),o.render(t,i)}}async function pp(n,e=()=>{},t=()=>{}){let i=new Ds,r={},s=0,o=async([c,u])=>{let h,d=c==="massif"||c==="western"||c==="cirrus",f=c==="needles"||c==="treeline"||c==="forbs";h=await i.loadAsync(u),h.colorSpace=c.endsWith("N")?Si:Bt,h.anisotropy=d?2:8,h.wrapS=h.wrapT=d||f?qn:ai,c==="cirrus"&&(h.colorSpace=Si,h.wrapS=ai),r[c]=h,e(++s,a.length,u)},a=Object.entries(n);t(a.map(c=>c[1]));let l=6;for(let c=0;c<a.length;c+=l)await Promise.all(a.slice(c,c+l).map(o));return r}function hx(n,e,t,i){let r={key:[16767390,8.03],bounce:[16766629,.574],rim:[12377343,.627],sky:[12902143,11705209,2.39],fog:[8560324,915e-6]},s=new ui(...r.key);s.castShadow=!0;let o=(n.domElement.clientHeight||globalThis.innerHeight||720)<560?1024:2048;s.shadow.mapSize.set(o,o),Object.assign(s.shadow.camera,{left:-21,right:21,top:12,bottom:-12,near:.5,far:146}),s.shadow.camera.updateProjectionMatrix(),s.shadow.bias=-108e-6,s.shadow.normalBias=.0095,s.shadow.radius=1.24,e.add(s,s.target);let a=new ui(...r.bounce);a.position.set(-5.3,2.2,6.1);let l=new ui(...r.rim);l.position.set(4.56,2.25,-2.61);let c=new Fs(...r.sky);e.add(a,l,c),e.fog=new Va(...r.fog);let u=new z(Nn.z,0,-Nn.x).normalize(),h=new z().crossVectors(Nn,u);function d(x){let m=s.target.position.copy(x),{camera:g,mapSize:w}=s.shadow,b=(g.right-g.left)/w.x,v=(g.top-g.bottom)/w.y,T=x.dot(u),M=x.dot(h);m.addScaledVector(u,Math.round(T/b)*b-T),m.addScaledVector(h,Math.round(M/v)*v-M),s.position.copy(m).addScaledVector(Nn,65)}d(new z);let f=0;function p(x){if(x===f)return;f=x;let m=x===1,g=x===2,w=(b,v,T,M)=>{b.color.set(v[0]),T&&b.color.lerp(new He(T),m?.53:.63),b.intensity=v[1]*M};w(s,r.key,m?16760451:g?16773088:0,m?1.066:g?.943:1),w(a,r.bounce,m?16760713:g?12047084:0,m?1.14:g?.91:1),w(l,r.rim,m?12111595:g?10212863:0,m?.87:g?1.16:1),w(c,[r.sky[0],r.sky[2]],m?14734793:g?12641791:0,m?.969:g?1.031:1),c.groundColor.set(r.sky[1]),(m||g)&&c.groundColor.lerp(new He(m?12682580:8819611),.39)}return{sun:s,hemi:c,aim:d,profile:p}}var bw=`
${Ul}
varying vec3 loc;
uniform vec3 coastKey;
float weather(vec3 w){
 // Broad gaps between clouds, stretched along the direction of the sun.
 float x=dot(w.xz,vec2(.825,.565));
 float y=dot(w.xz,vec2(.565,-.825))*.32-w.y*1.14;
 float s=x*.81-y*.55+5.8;
 float g=.48*sin(s*.157+1.3)+.36*sin(y*.164+x*.027-1.22)
        +.19*sin(x*.057+y*.295+.59)+.13*sin(x*.225-y*.735+1.1)+.09*sin(x*.74-y*.45);
 return mix(.668,1.085,smoothstep(-.415,.41,g))*passCloud(w);
}
`,Mw=mt.lights_fragment_begin.replace(/(getDirectionalLightInfo\([^\n]*[\s\S]*?)(RE_Direct\()/,`$1
  #if UNROLLED_LOOP_INDEX == 0
    sunPass=clamp(directLight.color.r/max(.001,directionalLight.color.r),0.,1.);
    directLight.color*=exposurePool;
  #endif
  $2`),Sw=n=>`
 {
   vec3 eyeRay=normalize(vViewPosition);
   vec3 toKey=mat3(viewMatrix)*coastKey;
   float fringe=1.-clamp(dot(normal,eyeRay),0.,1.);
   float backlight=smoothstep(-.28,.96,dot(toKey,-eyeRay));
   ${n?`
   // The top of the back can be almost parallel to the lens in a tuck.
   // Dye in the dark checks absorbs the broad sheen, leaving only a
   // narrow glint along the fold facing the sun.
   float dye=smoothstep(.022,.215,dot(diffuseColor.rgb,vec3(.213,.715,.072)));
   float edgeLight=smoothstep(-.148,.452,dot(normal,toKey));
   float weave=fringe*fringe*fringe*edgeLight*mix(.32,.85,dye)*(.115+.885*sunPass)*exposurePool;
   reflectedLight.indirectSpecular*=.68+.32*dye;
   `:`
   float edgeLight=smoothstep(-.33,.42,dot(normal,toKey));
   float weave=pow(fringe,1.62)*edgeLight*(.115+.885*sunPass)*exposurePool;
   `}
   reflectedLight.indirectSpecular+=vec3(.81,.429,.173)*weave*(.28+.72*backlight);
 }
`,ww=`
 {
   float toward=max(0.,dot(-normalize(vViewPosition),mat3(viewMatrix)*coastKey));
   float amber=toward*toward*toward*sunPass*exposurePool;
   reflectedLight.indirectDiffuse+=diffuseColor.rgb*vec3(.50,.296,.091)*amber;
 }
`,Tw=`
 {
   vec3 eyeRay=normalize(vViewPosition);
   vec3 r=inverseTransformDirection(reflect(-eyeRay,normal),viewMatrix);
   float fresnel=1.-clamp(dot(normal,eyeRay),0.,1.);
   float spec=.041+.53*pow(fresnel,4.);
   vec3 sky=mix(vec3(.055,.042,.032),vec3(.265,.385,.555),smoothstep(-.18,.54,r.y));
   sky+=vec3(1.48,.806,.314)*pow(max(0.,dot(r,coastKey)),32.)*exposurePool*sunPass;
   reflectedLight.indirectSpecular+=sky*spec;
 }
`,Aw=`
 #include <project_vertex>
 vec4 location=vec4(transformed,1.);
 #ifdef USE_INSTANCING
   location=instanceMatrix*location;
 #endif
 loc=(modelMatrix*location).xyz;
`,Ew=`
 {
   vec3 path=loc-cameraPosition;
   float rangeM=max(.001,length(path));
   vec3 ray=path/rangeM;
   float exposed=smoothstep(17.,94.,rangeM);
   float inlet=1.-smoothstep(-.28,.19,ray.y);
   float vapour=(.061*exposed+.214*smoothstep(76.,361.,rangeM))*(.90+.23*inlet);
   float sunward=max(0.,dot(ray,coastKey));
   float spray=sunward*sunward*sunward;
   vec3 air=mix(vec3(${hs.marineShade}),vec3(${hs.marineSun}),inlet);
   air+=vec3(.069,.031,.009)*spray*spray;
   reflectedLight.directDiffuse*=mix(vec3(1.),vec3(.71,.81,.94),exposed)*(1.-vapour);
   reflectedLight.directSpecular*=1.-.91*exposed;
   reflectedLight.indirectDiffuse=mix(reflectedLight.indirectDiffuse,air,vapour);
 }
`;function tn(n,e="generic",t={},i="",r="",s=""){let o=["suit","trim","head"].includes(e),a=["oats","grass","meadow","coastal_scrub"].includes(e),l=e==="head"&&n.name==="Matte pine shell",c=["dust","grass","meadow","boulders","cypress","bark","coastal_scrub","sandstone","talus","fronds","lava"].includes(e);return n.customProgramCacheKey=()=>l?"shell":e,n.onBeforeCompile=u=>{let h=e==="dust",d=h?dp:"";u.uniforms.coastKey={value:Nn};for(let[f,p]of Object.entries(t))d+="uniform sampler2D "+f+`;
`,u.uniforms[f]={value:p};u.vertexShader=`varying vec3 loc;
`+u.vertexShader.replace("#include <project_vertex>",Aw),u.fragmentShader=bw+d+u.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
`+i).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
`+r).replace("#include <lights_fragment_begin>",`
    float exposurePool=weather(loc);
    float sunPass=1.;
    ${Mw}
   `).replace("#include <aomap_fragment>",`
    #include <aomap_fragment>
    ${s}
    ${o?Sw(e==="suit"):a?ww:""}
    ${l?Tw:""}
    ${c?Ew:""}
   `),h&&(u.vertexShader=`attribute float pineShadow; varying float treeShade;
`+u.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
 treeShade=pineShadow;`),u.fragmentShader=`varying float treeShade;
`+u.fragmentShader.replace("#include <fog_fragment>",`
   #include <fog_fragment>
   float lip=smoothstep(56.,88.,3.12*vMapUv.x);
   float valleyMix=max(lip,smoothstep(119.,309.,toHill));
   if(valleyMix>.001){
      vec3 n=normalize(inverseTransformDirection(normal,viewMatrix));
      n=normalize(mix(n,inverseTransformDirection(normalize(vNormal),viewMatrix),lip));
      vec3 bank=passSlope(loc,n,coastKey,toHill,soilField,stone,soil,map);
      gl_FragColor.rgb=mix(gl_FragColor.rgb,bank,valleyMix);
   }
   gl_FragColor.rgb*=1.-treeShade*vec3(.846,.728,.532)*(1.-smoothstep(281.,431.,toHill))*(1.-smoothstep(81.,92.,3.12*vMapUv.x));
 `)),(o||e==="board")&&(u.fragmentShader=u.fragmentShader.replace("#include <opaque_fragment>",`#include <opaque_fragment>
 gl_FragColor.a=0.;`))},n}function dx(n){let e=(r,s={})=>new zt({color:r,...s}),t=tn(e(14405041,{map:n.pasture,roughness:.94,side:Mt,vertexColors:!0}),"dust",{stone:n.limestone??n.stone,soil:n.soil,stoneN:n.stoneN,soilField:ua},`
   // Blend independent rock projections on all three planes. The large
   // coastal cliffs run at every angle to the road, including vertical.
   vec3 sx=dFdx(loc),sy=dFdy(loc);
   float footprint=sqrt(max(dot(sx,sx),dot(sy,sy)));
   float toHill=distance(cameraPosition,loc);
   float inland=smoothstep(7.5,23.,abs(vMapUv.x))*smoothstep(11.,42.,toHill);
   float hill=smoothstep(30.,165.,toHill);
   float micro=(1.-smoothstep(.027,.178,footprint))*(1.-smoothstep(39.,147.,toHill));
   float bias=(.24+.72*(1.-micro))*inland;
   vec3 faceW=abs(normalize(cross(sx,sy)));
   vec3 cliffN=faceW;
   #ifndef FLAT_SHADED
     vec3 terrainN=abs(inverseTransformDirection(normalize(vNormal),viewMatrix));
     cliffN=normalize(mix(faceW,terrainN,.79+.18*inland));
   #endif
   vec3 planeMix=cliffN*cliffN;
   planeMix*=planeMix;
   planeMix/=max(.0001,dot(planeMix,vec3(1.)));
   float onSlope=1.-smoothstep(.36,.92,cliffN.y);
   vec2 st=loc.xz*.18;
   vec3 detail=texture2D(stone,loc.zy*.079,bias).rgb*planeMix.x
              +texture2D(stone,loc.xz*.093,bias).rgb*planeMix.y
              +texture2D(stone,loc.xy*.082,bias).rgb*planeMix.z;
   detail*=vec3(.449,.466,.517);
   // The second triplanar layer resolves larger gravel clusters. Both
   // layers stay isotropic on switchbacks and on vertical cut faces.
   mat2 tilt=mat2(.0223,.0131,-.0131,.0223);
   vec3 grit=texture2D(soil,tilt*loc.zy,bias).rgb*planeMix.x
            +texture2D(soil,tilt*loc.xz,bias).rgb*planeMix.y
            +texture2D(soil,tilt*loc.xy,bias).rgb*planeMix.z;
   float patches=grit.r,veins=detail.g;
   float chips=clamp(3.2*(veins-.143)+2.7*(grit.g-.177),-.43,.49);
   // Closed scrub occupies the flatter hollows, broken sandstone the
   // steeper spurs. Bedding dips across the face in world space, independently
   // of the fine scans, without repeating down the road's UV strip.
   vec2 ridgeUV=loc.xz-vec2(.5,.19)*loc.y;
   float swale=texture2D(soilField,(ridgeUV*.034+vec2(.416,.07))/256.).r;
   vec2 strata=vec2(loc.z*.073+loc.x*.045,loc.y*.204+.057*loc.z-.041*loc.x);
   float bed=texture2D(soilField,(strata+1.72*swale)/256.).r;
   float brush=texture2D(soilField,(ridgeUV*.39+bed*.72+swale)/256.).r;
   float cover=smoothstep(.24,.68,.27*brush+.69*swale-.093*onSlope+.102*chips);
   float rockWall=smoothstep(.37,.79,.59*onSlope+.32*bed+.137*(1.-swale)+.063*chips);
   vec3 scrub=vec3(${hs.scrub})*(.60+.80*brush);
   vec3 straw=vec3(${hs.straw})*(.68+.64*swale);
   vec3 beds=vec3(${hs.sandstone})*(.63+.74*bed);
   beds+=clamp(detail-vec3(.161,.143,.127),vec3(-.07),vec3(.086))*(.21+.34*micro);
   vec3 highland=mix(mix(straw,scrub,cover),beds,rockWall);
   highland*=(.83+.28*brush)*(1.+chips*(.23+.46*micro));
   if(loc.y<-954.0)discard;
   
   // Blonde grass has a cooler, thinner cover on exposed limestone.
   // Keep the rock outcrops in the same orientation as the high ridges.
   float coverEdge=.36*bed+.46*brush+.18*swale+.083*chips;
   float cliff=1.-smoothstep(.52,.868,cliffN.y);
   float outcrop=smoothstep(.287,.664,.64*cliff+.42*coverEdge+.097*chips);
   vec3 chalk=detail*vec3(.758,.880,1.113)*(.46+3.19*veins);
   float strataLight=smoothstep(.18,.787,.38*brush+.43*bed+.19*swale+.126*chips);
   chalk*=.60+.56*strataLight;
   // The fine leaf litter follows the survey. A second, oblique projection
   // suppresses the tile at long angles, with cooler moss in the hollows.
   vec3 leaf=texture2D(map,mat2(.103,.078,-.078,.103)*loc.xz+loc.y*vec2(.01,.028),.18).rgb;
   vec3 blades=mix(diffuseColor.rgb,leaf*vec3(.74,.66,.48),.36-.18*micro);
   float tuft=smoothstep(.10,.34,blades.g);
   float damp=smoothstep(.23,.72,.44*swale+.31*brush+.25*bed+.13*(tuft-.5));
   vec3 grass=blades*mix(vec3(.861,.812,.874),vec3(.449,.673,.817),damp);
   grass*=.59+.47*brush+.31*bed+.41*(patches-.23)+.177*(tuft-.43);
   // The gravel shoulder narrows where grass grows up to the pavement.
   // Use the stone and litter already sampled here for the loose fines.
   float margin=3.12*abs(vMapUv.x);
   float verge=1.-smoothstep(.18,.91,margin+.36*(brush-.5)+.26*(tuft-.48)+.22*chips);
   float gritShade=clamp(.50+.49*brush+.88*leaf.g+.46*chips,.48,1.4);
   vec3 gravel=mix(grit,detail,.39)*vec3(.877,.808,.749)*gritShade;
   grass=mix(grass,gravel,.83*verge);
   grass*=.724+.276*smoothstep(.04,.64,margin+.087*chips);
   diffuseColor.rgb=mix(grass,chalk/max(vColor.rgb,vec3(.74))*vec3(1.05,1.,.945),outcrop);
   highland=mix(highland,grass,.52*(1.-outcrop));
   highland=mix(highland,chalk,.71*outcrop);
   highland*=.53+.54*strataLight+.17*brush;
   // Read scree and grass at the scale of a distant view. The previous
   // switch to flat paint at 23 metres erased nearly all the leaf detail.
   vec2 meadowUV=vec2(.52*loc.x+.86*loc.z,.85*loc.x+.81*loc.y-.52*loc.z);
   vec3 moss=texture2D(map,meadowUV*.0339+vec2(.012,-.008)*swale,-.23).rgb;
   float scatter=texture2D(soil,meadowUV*.0521,-.28).g;
   float flecks=texture2D(soilField,(meadowUV*1.67+bed+.28*loc.y)/256.).r;
   float patchesFar=clamp(2.4*(scatter-.15)+2.12*(moss.g-.203)+.46*(flecks-.5),-.53,.74);
   float boulder=smoothstep(.493,.78,.34*swale+.306*bed+.347*brush+.311*patchesFar+.42*cliff);
   highland=mix(highland,detail*vec3(.622,.714,.852),boulder*(.29+.223*cliff));
   highland*=.96+.77*patchesFar+.45*(flecks-.5);
   highland*=mix(vec3(1.13,1.051,.91),vec3(.83,.988,.94),smoothstep(.337,.744,.44*bed+.56*swale));
   
   
  `,`
   vec3 dmap=texture2D(stoneN,st).rgb*2.-1.;
   // A screen-space derivative of a high-contrast rock chip can otherwise
   // turn a single pixel towards the low sun. Resolve only the broad relief
   // at a distance, and bound the local normal on grazing surfaces.
   float bump=.55*swale+.152*bed+.048*brush+.024*chips*micro+.015*(1.-outcrop)*tuft*micro;
   vec3 dx=-dFdx(vViewPosition),dy=-dFdy(vViewPosition);
   vec3 r1=cross(dy,normal),r2=cross(normal,dx);
   float det=dot(dx,r1);
   vec3 slopeBump=sign(det)*(dFdx(bump)*r1+dFdy(bump)*r2);
   float norm=sqrt(det*det+8.8*dot(slopeBump,slopeBump));
   normal=normalize(normal-slopeBump*inland*(.32+.68*micro)/max(.00001,norm));
   normal=normalize(normal+mat3(viewMatrix)*vec3(dmap.x,0.,dmap.y)*(.094+.28*micro)*(1.-inland));
   diffuseColor.rgb=mix(diffuseColor.rgb,highland,inland);
   
  `,`
   // A warm wash reaches the bare ledges. Between them only broad,
   // cool skylight remains visible on the shaded face of the mountain.
   float shelter=smoothstep(.19,.82,.59*swale+.41*(1.-bed));
   float openLight=mix(1.01,.578,shelter)*(1.-.158*hill);
   reflectedLight.directDiffuse*=mix(vec3(1.),openLight*vec3(.92,.97,1.),inland);
   reflectedLight.directSpecular*=.37*(1.-.96*inland);
   reflectedLight.indirectDiffuse*=mix(vec3(1.),vec3(.74,.87,1.08),inland);
   
   float wallShadow=1.-.39*(1.-strataLight)*outcrop;
   reflectedLight.directDiffuse*=wallShadow*mix(vec3(1.),vec3(.816,.926,1.052),outcrop);
   reflectedLight.indirectDiffuse*=mix(vec3(1.),vec3(.73,.827,.952),outcrop);
   
  `),i=tn(e(16777215,{roughness:.85,map:n.clean,normalMap:n.roadN,normalScale:new lt(.76,.76)}),"road",{smoothTex:n.asphalt,overlay:n.aero,grainMap:ua},`
  vec2 tuv=vMapUv;
  float roadX=tuv.x;
  
  // The unbroken asphalt is the base here. Slip the jointed scan across
  // the grain and interrupt its long cracks where the pavement was renewed.
  float station=tuv.y*3.48;
  float across=roadX*3.48;
  float ax=abs(across);
  vec3 smoothBits=diffuseColor.rgb;
  float aggregate=texture2D(grainMap,tuv*1.91).r-.5;
  float repairs=texture2D(grainMap,tuv*vec2(.053,.014)).r;
  float mottling=texture2D(grainMap,tuv*vec2(.008,.0038)).r;
  vec2 slip=vec2(.028*(repairs-.5)+.097*(mottling-.5),.092*mottling+.017*repairs);
  float gray=texture2D(smoothTex,tuv*vec2(.967,.94)+slip).g;
  float overlayBits=texture2D(overlay,tuv*.076+vec2(.375,.1)).r;
  float crack=texture2D(overlay,vec2(tuv.x*.126+tuv.y*.022,tuv.y*.099)).r;
  float chip=mix(.47,1.,smoothstep(.021,.076,crack));
  float streak=texture2D(map,tuv*vec2(.607,.049)).g;
  float micro=texture2D(map,tuv*1.94).g;
  float surfaceWear=smoothstep(.077,.157,texture2D(overlay,tuv*.036).r);
  float age=smoothstep(.29,.72,.68*mottling+.32*repairs);
  float filled=(1.-smoothstep(.053,.123,gray))*(.89-.74*age);
  gray=mix(gray,.118+.26*(smoothBits.g-.064),filled);
  float grit=.36*(gray-.132)+.861*(smoothBits.g-.064)+.56*(micro-.064);
  // Rubber burnishes the exposed aggregate along a pair of softer paths.
  // The wheel paths wander slightly and vary independently along the road.
  float drift=.158*(mottling-.5)+.046*(repairs-.5);
  float path=abs(abs(ax-1.81)-.76+drift);
  float polished=(1.-smoothstep(.036,.54,path))*(.32+.34*age+.31*repairs);
  float compact=clamp(.147+.61*polished+.33*mottling-.136*aggregate,0.,1.);
  float roadLuma=clamp(.097+1.11*grit+.397*(streak-.064)+.046*aggregate,.03,.21);
  diffuseColor.rgb=vec3(.958,.986,1.019)*roadLuma*(.81+.98*overlayBits)
                 *chip*(1.025-.173*polished)*(.838+.177*surfaceWear+.091*mottling+.046*repairs);
  float lip=ax+.056*(repairs-.5)+.039*aggregate;
  float shoulder=smoothstep(3.334,3.627,lip);
  diffuseColor.rgb*=mix(vec3(1.),vec3(1.39,1.235,1.048),shoulder);
  float loose=smoothstep(3.491,3.641,lip+.079*aggregate+.06*(mottling-.5));
  vec3 fines=vec3(.141,.117,.090)*(.657+.65*repairs+.38*aggregate);
  diffuseColor.rgb=mix(diffuseColor.rgb,fines,.51*loose)*(1.-.193*smoothstep(3.566,3.644,lip));
  
  // Fine grit chips the paint. Narrow tar seals and construction joints
  // stay in road coordinates, so the marks never skate under the wheels.
  float tar=abs(across+.31+.092*(repairs-.5)+.038*(mottling-.5)+.055*sin(.51*station)+.071*sin(.19*station));
  float mended=1.-smoothstep(.004,.012+fwidth(across),tar);
  float joints=mended*smoothstep(.35,.68,mottling)*clamp(.016/max(.003,fwidth(across)),0.,1.);
  joints*=.72*smoothstep(.26,.75,.68*repairs+.32*mottling+.18*aggregate);
  diffuseColor.rgb*=1.-.53*joints;
  float bandDist=ax-.052;
   float boundary=abs(ax-3.439)-.055;
  float e=max(fwidth(ax)*.59,.001);
  float pigmentNoise=clamp(.085*grit+.009*(repairs-.5)+.009*aggregate,-.011,.012);
  float mask=(1.-smoothstep(-e,e,min(bandDist,boundary)-pigmentNoise))*min(1.,.102/e);
  
  float stroke=abs(mod(station+.52,5.75)-2.875);
  float fw=max(.003,fwidth(station)*.6);
  float dash=mix(1.-smoothstep(.914-fw,.914+fw,stroke-pigmentNoise),.318,smoothstep(.47,2.7,fw));
   mask*=ax<1.?dash*(.469+.256*age):.732+.161*age;
  vec3 lineColor=vec3(.75,.742,.695);
  
  float speck=clamp(.18+.64*repairs+1.5*grit+.52*aggregate,.0,1.);
  float ink=clamp(.46+gray*1.84+smoothBits.r*.49-2.*max(.0,.109-crack)+.29*speck,.21,1.);
  float worn=.72+.27*smoothstep(.035,.48,speck+.26*mottling-.14);
  
  // Chips cut through to the same stone as the surrounding asphalt.
  worn*=.57+.43*smoothstep(.034,.425,speck+.49*aggregate);
  mask*=1.-.224*polished-.16*shoulder;
  
  diffuseColor.rgb=mix(diffuseColor.rgb,lineColor*ink,mask*.84*chip*worn);
  
  // Two rows of worn timing squares are painted directly on the asphalt.
  // Fade under the pixel footprint so the grid cannot shimmer in the distance.
  float stripe=abs(station-${ft.toFixed(1)});
  float halfPixel=clamp(.65*fwidth(station),.001,.46);
  float chalk=1.-smoothstep(.35-halfPixel,.35+halfPixel,stripe);
  float square=mod(floor(across/.319)+step(${ft.toFixed(1)},station),2.);
  square=mix(square,.5,smoothstep(.04,.31,halfPixel));
  float edgePaint=smoothstep(.32-halfPixel,.32+halfPixel,stripe);
  vec3 pigment=mix(vec3(.042,.043,.039),vec3(.81,.8,.71),max(square,edgePaint));
  diffuseColor.rgb=mix(diffuseColor.rgb,pigment*ink,step(ax,3.32)*chalk*.93*chip);
  `,`
  
  roughnessFactor=clamp(.865-.131*compact+.043*aggregate+.054*shoulder-.084*mask-.15*joints,.544,.947);
  // At grazing incidence a single fragment covers many stones. The
  // filtered normal converges to the banked road, without distant sparkles.
  float coarse=smoothstep(.016,.273,fwidth(station));
  normal=normalize(mix(normal,nonPerturbedNormal,.10+.48*coarse+.144*mask));
  
  
  `,`
  reflectedLight.indirectSpecular*=.40;
  
  // Dry asphalt scatters a broad reflection of the sky at a low angle.
  // Restrict the warm lobe to the actual light direction and shadow mask.
  vec3 eyeRoad=normalize(vViewPosition);
  vec3 reflectionRay=inverseTransformDirection(reflect(-eyeRoad,nonPerturbedNormal),viewMatrix);
  float low=clamp(1.-dot(eyeRoad,nonPerturbedNormal),0.,1.);
  float sheen=low*low*sqrt(low);
  float facing=max(0.,dot(reflectionRay,coastKey));
  float beam=facing*facing;
  beam*=beam;beam*=beam;
  float gloss=clamp(.556+.52*compact+.227*aggregate+.63*grit,.32,1.)*chip*(1.-.532*shoulder);
  vec3 sky=mix(vec3(.071,.098,.138),vec3(.109,.192,.301),smoothstep(-.13,.46,reflectionRay.y));
  reflectedLight.indirectSpecular+=sky*gloss*(.007+.069*sheen)*(.56+.44*sunPass);
  reflectedLight.directSpecular*=clamp(.549+.211*compact+.21*aggregate+.72*grit,.327,.87)*chip;
  reflectedLight.directSpecular+=vec3(.119,.078,.036)*beam*gloss*(.18+.82*sheen)*sunPass*exposurePool;
  
  
  `);return{dirt:t,asphalt:i}}function Cw(n){let{position:e,normal:t}=n.attributes,i=n.index.array,r=e.count,s=new Float32Array(r),o=new Uint16Array(r),a=new Float32Array(r),l=(c,u)=>{let h=e.getX(c)-e.getX(u),d=e.getY(c)-e.getY(u),f=e.getZ(c)-e.getZ(u),p=(h*t.getX(c)+d*t.getY(c)+f*t.getZ(c))/Math.sqrt(h*h+d*d+f*f+1e-8);s[c]+=J(p,-.45,.45),o[c]++};for(let c=0;c<i.length;c+=3){let u=i[c],h=i[c+1],d=i[c+2];l(u,h),l(u,d),l(h,u),l(h,d),l(d,u),l(d,h)}for(let c=0;c<r;c++)s[c]/=o[c]||1;for(let c=0;c<i.length;c+=3){let u=i[c],h=i[c+1],d=i[c+2];a[u]+=s[h]+s[d],a[h]+=s[u]+s[d],a[d]+=s[u]+s[h]}for(let c=0;c<r;c++)a[c]=.45*s[c]+.55*a[c]/(o[c]||1);return a}var{abs:fx,sin:px}=Math;function Rw(n,e){let{position:t,color:i}=n.attributes;if(!i||!n.index)return;let r=Cw(n);for(let s=0;s<t.count;s++){let o=t.getX(s),a=t.getY(s),l=t.getZ(s),c=fx(o),u=F(.004,.139,r[s]),h=1-F(-.107,.023,r[s]),d=1,f=1,p=1;if(e==="Charcoal denim"){let x=1-F(.027,.168,fx(a-.51)),m=1-F(.091,.236,a),g=F(.59,.83,a)*(1-F(.89,1.016,a)),w=px(79*a+17*c+13*l+.66*px(27*c+34*a)),b=.27*x+.22*m+g*(.19+.075*w)+.38*u,v=(1-.31*h)*(1-.18*F(.873,.986,a));d=v*(1.07+b*1.25),f=v*(1.12+b*1.02),p=v*(1.09+b*.83)}else if(e==="Pacific navy plaid"){let x=1-F(.856,1.062,a),m=F(.27,.44,c),w=(1+.088*x+.066*m)*(1-.225*h+.153*u);d=.985*w,f=1.073*w,p=1.124*w}else if(e==="Graphite jersey"){let x=.27*F(.125,.22,c)*F(1.05,1.25,a)+.38*F(.941,1.21,a)*F(-.02,.08,l),m=(1-.19*h+.083*u)*(1-x);d=.885*m,f=.954*m,p=1.007*m}else{let x=F(.22,.31,c),m=F(1.218,1.31,a),g=1-x*(.17*m+.12*h);d=g,f=g*(1-.034*x),p=g*(1-.061*x)}i.setXYZ(s,i.getX(s)*d,i.getY(s)*f,i.getZ(s)*p)}i.needsUpdate=!0}var Pw=`
 {
   vec3 shellPos=vShellRest;
   float x=shellPos.x+.032+.018*(shellPos.y-1.7);
   float aa=clamp(.65*fwidth(x),.0004,.018);
   float ivory=1.-smoothstep(.009-aa,.009+aa,abs(x));
   float ochre=1.-smoothstep(.0036-aa,.0036+aa,abs(x+.016));
   vec2 d=shellPos.xy-vec2(.041,1.695);
   float spot=length(d);
   float aa2=clamp(.65*fwidth(spot),.0003,.012);
   float disk=(1.-smoothstep(.026-aa2,.026+aa2,spot))*smoothstep(.012,.036,shellPos.z);
   float shore=max(.003-abs(d.x+.010)*.78,-.003-abs(d.x-.012)*.51);
   float sky=smoothstep(shore-aa2,shore+aa2,d.y);
   float tide=1.-smoothstep(.002-aa2,.002+aa2,abs(d.y+.012));
   vec3 paint=mix(diffuseColor.rgb,vec3(.88,.286,.054),ochre);
   paint=mix(paint,vec3(.92,.772,.518),ivory);
   paint=mix(paint,mix(vec3(.94,.345,.056),vec3(.99,.741,.323),smoothstep(.0,.024,d.y)),disk*sky);
   paint=mix(paint,vec3(.91,.823,.618),disk*tide);
   #ifdef USE_COLOR
     diffuseColor.rgb=mix(diffuseColor.rgb,paint,smoothstep(.35,.91,vColor.r));
   #else
     diffuseColor.rgb=paint;
   #endif
 }
`,Iw=/hair|fibres|sunlit chestnut/i;function mx(n,e){let t=n.material,i=t.name;return["Charcoal denim","Pacific navy plaid","Graphite jersey","Warm weathered skin"].includes(i)&&Rw(n.geometry,i),e&&(i==="Matte pine shell"?(t.roughness=.393,t.color.setRGB(.016,.145,.112)):i==="Pacific navy plaid"?(t.normalScale?.multiplyScalar(1.63),t.roughness=.78):i==="Charcoal denim"?(t.normalScale?.multiplyScalar(1.375),t.roughness=.83):i==="Warm weathered skin"?(t.normalScale?.multiplyScalar(.376),t.roughness=.614):i==="Heel rubber"?t.color.setRGB(.266,.063,.021):i==="Glove leather"?t.color.multiplyScalar(1.67):i==="Denim seam"?t.color.setRGB(.238,.129,.072):i==="Black canvas"?t.color.multiplyScalar(1.51):i==="Topstitching"?t.color.setRGB(.55,.245,.085):i==="White UHMWPE"?(t.color.setRGB(.427,.294,.158),t.roughness=.69):Iw.test(i)&&t.color.multiplyScalar(.739)),i==="Matte pine shell"?Pw:""}function gx(n){let e=n.onBeforeCompile;n.onBeforeCompile=(t,i)=>{e.call(n,t,i);let r=`varying vec3 vShellRest;
`;t.vertexShader=r+t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vShellRest=position;`),t.fragmentShader=r+t.fragmentShader}}var gp=(n,e,t)=>`
 {
   vec3 clothPoint=vShellRest;
   vec2 cut=vec2(clothPoint.x+.635*clothPoint.z,clothPoint.y+.11*clothPoint.z);
   vec2 fibre=cut*vec2(${n.toFixed(1)},${(n*.91).toFixed(1)});
   vec2 aa=fwidth(fibre);
   float thread=(1.-smoothstep(.21,.76,aa.x)) * sin(fibre.x*6.283185);
   float weft=(1.-smoothstep(.25,.78,aa.y)) * sin(fibre.y*6.283185);
   float diagonal=(1.-smoothstep(.29,.83,aa.x+aa.y)) * cos((fibre.x+fibre.y)*4.18);
   float weave=(thread+weft+.58*diagonal)*.34;
   // Larger diagonal slubs read from the chase view too.
   float line=dot(cut,vec2(123.3,207.8));
   float slub=sin(line+sin(43.*cut.y+14.*cut.x))*sin(76.*cut.x+35.*cut.y);
   slub*=1.-smoothstep(1.23,3.54,fwidth(line));
   diffuseColor.rgb*=1.+${e.toFixed(3)}*weave+.063*slub;
   ${t}
 }
`,Lw=gp(274,.219,`
   float mist=dot(diffuseColor.rgb,vec3(.21,.72,.07));
   float faded=smoothstep(.011,.106,mist);
   // Warm threads are woven into the blue cotton. The yoke, sleeve
   // caps and roll have a different wear pattern from the hanging tail.
   float upper=smoothstep(1.288,1.416,clothPoint.y);
   float forearm=smoothstep(.22,.398,abs(clothPoint.x));
   float rubbed=max(upper*.84,forearm);
   vec3 tint=mix(vec3(.935,1.01,1.037),vec3(1.13,.97,.748),faded*.83);
   diffuseColor.rgb*=tint*(1.+.161*rubbed);
   diffuseColor.rgb+=vec3(.0026,.0048,.0068)*rubbed*(1.-faded);
   float gathering=sin(33.*clothPoint.x+51.*clothPoint.y+3.*sin(18.*clothPoint.z));
   diffuseColor.rgb*=1.+.051*gathering;
 `),Dw=gp(301,.236,`
   float back=smoothstep(-.043,.08,clothPoint.z);
   float torso=1.-smoothstep(.13,.239,abs(clothPoint.x));
   float belly=1.-smoothstep(.918,1.263,clothPoint.y);
   float topShadow=(.14+.43*back*torso)*smoothstep(.918,1.285,clothPoint.y);
   float pinched=sin(clothPoint.y*159.+7.*sin(12.*clothPoint.x)+38.*clothPoint.z);
   float highRidge=smoothstep(.12,1.,pinched);
   diffuseColor.rgb*=vec3(.786,.854,.926)*(1.-topShadow)*(.96+.109*highRidge*belly);
 `),Nw=gp(249,.252,`
   float knee=1.-smoothstep(.035,.181,abs(clothPoint.y-.49));
   float shin=1.-smoothstep(.111,.315,clothPoint.y);
   float front=1.-smoothstep(-.029,.073,clothPoint.z);
   float crease=sin(128.*clothPoint.y+.86*sin(42.*clothPoint.y)+46.*abs(clothPoint.x)+20.*clothPoint.z);
   float worn=.72*knee*(.44+.56*front)+.58*shin;
   float fold=(.76+.24*crease)*worn;
   diffuseColor.rgb*=vec3(1.22,1.145,1.003)*(1.+.44*fold);
   diffuseColor.rgb+=vec3(.0081,.0113,.0148)*(.3+fold);
 `),xx=`
 {
    vec3 grain=vShellRest;
    float g=dot(grain,vec3(274.,-400.,-431.));
    float low=dot(grain,vec3(-291.,157.,81.));
    float scratch=abs(sin(g+.15*sin(low)));
    float aa=clamp(fwidth(g),.008,1.);
    float streak=(1.-smoothstep(.04,.04+aa,scratch))*(1.-smoothstep(.14,.89,aa));
    streak*=smoothstep(.1,.83,sin(low+sin(g*.041)));
    float grit=dot(grain,vec3(-726.,-1072.,936.));
    float dust=sin(grit)*sin(481.*grain.x+527.*grain.z)*(1.-smoothstep(1.3,3.1,fwidth(grit)));
    diffuseColor.rgb=mix(diffuseColor.rgb*(1.+.066*dust),vec3(.43,.369,.247),.135*streak);
 }`,Fw=`
 {
    vec3 p=vShellRest;
    float ray=dot(p,vec3(-324.,89.,298.));
    float gate=1.-smoothstep(1.15,3.12,fwidth(ray));
    float fine=dot(p,vec3(-1807.,673.,1374.));
    float stroke=pow(max(0.,cos(ray+.45*sin(42.*p.z))),8.)*gate;
    float line=sin(fine)*(1.-smoothstep(1.,3.,fwidth(fine)));
    diffuseColor.rgb*=1.+.15*line-.21*stroke;
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.68,.443,.232),.136*stroke);
 }`,mp=`
 {
   vec3 p=vShellRest;
   float line=dot(p,vec3(399.,125.,-422.));
   float aa=1.-smoothstep(1.1,3.33,fwidth(line));
   float tough=sin(line+sin(43.*p.y))*sin(236.*p.z-184.*p.x);
   diffuseColor.rgb*=1.+.16*tough*aa;
   diffuseColor.rgb+=vec3(.0027,.0032,.0045)*(.92+.43*tough*aa);
 }`,yx=`
 {
   vec3 body=vShellRest;
   float arm=smoothstep(.218,.356,abs(body.x));
   float haze=smoothstep(1.535,1.686,body.y);
   float bend=1.-smoothstep(.016,.09,abs(abs(body.x)-.383));
   float cuff=smoothstep(.398,.476,abs(body.x));
   float textureBand=dot(body,vec3(1395.,563.,-1058.));
   float uvScale=fwidth(textureBand);
   float speck=sin(textureBand+.74*sin(145.*body.x))*sin(dot(body,vec3(511.,-721.,627.)));
   float density=(1.-smoothstep(.63,2.7,uvScale))*smoothstep(.66,.95,speck);
   float sunSpots=.132*density*(.32+.68*arm);
   diffuseColor.rgb*=mix(vec3(1.025,.99,.966),vec3(.914,.961,1.051),arm)*(1.-sunSpots-.16*haze);
   diffuseColor.rgb*=1.-.10*cuff*arm;
   diffuseColor.rgb+=vec3(.013,.003,.001)*bend;
 }`,kw=new Map([["Pacific navy plaid",Lw],["Graphite jersey",Dw],["Charcoal denim",Nw],["White UHMWPE",Fw],["Glove leather",mp],["Grip webbing and rubber",mp],["Black canvas",mp],["Worn ivory rubber",xx],["Warm weathered skin",yx]]),Uw=/hair|fibres|sunlit chestnut/i;function Ow(n){return`
   {
    vec3 sight=normalize(vViewPosition);
    vec3 r=inverseTransformDirection(reflect(-sight,normal),viewMatrix);
    float incidence=1.-clamp(dot(normal,sight),0.,1.);
    vec3 low=vec3(.028,.039,.037)+vec3(.044,.032,.016)*smoothstep(-.47,-.03,r.y);
    vec3 sky=mix(vec3(.584,.724,.789),vec3(.082,.27,.54),smoothstep(.009,.73,r.y));
    vec3 reflection=mix(low,sky,smoothstep(.012,.14,r.y));
    ${n?`
     float a=atan(r.x,-r.z);
     float elevation=asin(clamp(r.y,-1.,1.));
     vec2 st=vec2((a+.750492)/1.675516,.623+elevation*1.7905);
     float mask=smoothstep(0.,.065,st.x)*(1.-smoothstep(.936,1.,st.x));
     vec3 rangeColor=texture2D(reflectedPass,clamp(st,0.,1.),.44).rgb;
     mask*=smoothstep(.065,.24,st.y)*(1.-smoothstep(.885,1.,st.y));
     reflection=mix(reflection,rangeColor*vec3(.96,1.08,1.15)+vec3(.037,.045,.047),mask);
    `:""}
    float key=clamp(dot(coastKey,r),0.,1.);
    reflection+=vec3(1.55,.768,.272)*pow(key,126.)*sunPass*exposurePool;
    reflectedLight.directSpecular*=.22;
    reflectedLight.indirectSpecular+=reflection*mix(vec3(.165,.325,.348),vec3(.375,.52,.62),incidence);
   }
 `}function vx(n,e){let t=n.material,i=t.name;if(i==="Smoke mirror lenses")return{id:"glass",maps:"",light:Ow(!!e),tex:e?{reflectedPass:e}:{}};if(i==="Matte pine shell")return{id:"helmet",maps:xx};if(Uw.test(i))return{id:"hair",light:`
   {
     vec3 eyeRay=normalize(vViewPosition);
     float rimGlow=pow(1.-clamp(dot(eyeRay,normal),0.,1.),2.);
     float key=max(0.,dot(normal,mat3(viewMatrix)*coastKey));
     reflectedLight.directSpecular*=.23;
     reflectedLight.indirectSpecular*=.2;
     reflectedLight.indirectSpecular+=vec3(.094,.042,.016)*rimGlow*(.17+.83*key*sunPass)*exposurePool;
   }`};if(i==="Warm weathered skin")return{id:"skin",maps:yx,light:`
   {
     vec3 key=mat3(viewMatrix)*coastKey;
     float wrap=clamp(dot(normal,key)*.52+.49,0.,1.);
     float facing=clamp(dot(normal,normalize(vViewPosition)),0.,1.);
     float blood=4.*wrap*(1.-wrap)*(.48+.52*(1.-facing));
     reflectedLight.directDiffuse*=vec3(.922,.981,1.009);
     reflectedLight.indirectDiffuse+=vec3(.047,.018,.009)*blood*(.4+.6*sunPass)*exposurePool;
   }`};let r=kw.get(i);return r?{id:i,maps:r}:{}}function xp(n,e){if(e===Zd)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),n;if(e===Ko||e===pl){let t=n.getIndex();if(t===null){let o=[],a=n.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);n.setIndex(o),t=n.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),n}let i=t.count-2,r=[];if(e===Ko)for(let o=1;o<=i;o++)r.push(t.getX(0)),r.push(t.getX(o)),r.push(t.getX(o+1));else for(let o=0;o<i;o++)o%2===0?(r.push(t.getX(o)),r.push(t.getX(o+1)),r.push(t.getX(o+2))):(r.push(t.getX(o+2)),r.push(t.getX(o+1)),r.push(t.getX(o)));r.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let s=n.clone();return s.setIndex(r),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),n}function _x(n){let e=new Map,t=new Map,i=n.clone();return bx(n,i,function(r,s){e.set(s,r),t.set(r,s)}),i.traverse(function(r){if(!r.isSkinnedMesh)return;let s=r,o=e.get(r),a=o.skeleton.bones;s.skeleton=o.skeleton.clone(),s.bindMatrix.copy(o.bindMatrix),s.skeleton.bones=a.map(function(l){return t.get(l)}),s.bind(s.skeleton,s.bindMatrix)}),i}function bx(n,e,t){t(n,e);for(let i=0;i<n.children.length;i++)bx(n.children[i],e.children[i],t)}var wh=class extends er{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new wp(t)}),this.register(function(t){return new Tp(t)}),this.register(function(t){return new Np(t)}),this.register(function(t){return new Fp(t)}),this.register(function(t){return new kp(t)}),this.register(function(t){return new Ep(t)}),this.register(function(t){return new Cp(t)}),this.register(function(t){return new Rp(t)}),this.register(function(t){return new Pp(t)}),this.register(function(t){return new Sp(t)}),this.register(function(t){return new Ip(t)}),this.register(function(t){return new Ap(t)}),this.register(function(t){return new Dp(t)}),this.register(function(t){return new Lp(t)}),this.register(function(t){return new bp(t)}),this.register(function(t){return new Th(t,vt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Th(t,vt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Up(t)})}load(e,t,i,r){let s=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=Rr.extractUrlBase(e);o=Rr.resolveURL(c,this.path)}else o=Rr.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){r?r(c):console.error(c),s.manager.itemError(e),s.manager.itemEnd(e)},l=new rs(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{s.parse(c,o,function(u){t(u),s.manager.itemEnd(e)},a)}catch(u){a(u)}},i,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,i,r){let s,o={},a={},l=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Ax){try{o[vt.KHR_BINARY_GLTF]=new Op(e)}catch(h){r&&r(h);return}s=JSON.parse(o[vt.KHR_BINARY_GLTF].content)}else s=JSON.parse(l.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){r&&r(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Xp(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](c);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[h.name]=h,o[h.name]=!0}if(s.extensionsUsed)for(let u=0;u<s.extensionsUsed.length;++u){let h=s.extensionsUsed[u],d=s.extensionsRequired||[];switch(h){case vt.KHR_MATERIALS_UNLIT:o[h]=new Mp;break;case vt.KHR_DRACO_MESH_COMPRESSION:o[h]=new Bp(s,this.dracoLoader);break;case vt.KHR_TEXTURE_TRANSFORM:o[h]=new zp;break;case vt.KHR_MESH_QUANTIZATION:o[h]=new Vp;break;default:d.indexOf(h)>=0&&a[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(i,r)}parseAsync(e,t){let i=this;return new Promise(function(r,s){i.parse(e,t,r,s)})}};function Bw(){let n={};return{get:function(e){return n[e]},add:function(e,t){n[e]=t},remove:function(e){delete n[e]},removeAll:function(){n={}}}}function cn(n,e,t){let i=n.json.materials[e];return i.extensions&&i.extensions[t]?i.extensions[t]:null}var vt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},bp=class{constructor(e){this.parser=e,this.name=vt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let i=0,r=t.length;i<r;i++){let s=t[i];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){let t=this.parser,i="light:"+e,r=t.cache.get(i);if(r)return r;let s=t.json,l=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e],c,u=new He(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],On);let h=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new ui(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new il(u),c.distance=h;break;case"spot":c=new nl(u),c.distance=h,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),cr(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),r=Promise.resolve(c),t.cache.add(i,r),r}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,i=this.parser,s=i.json.nodes[e],a=(s.extensions&&s.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return i._getNodeRef(t.cache,a,l)})}},Mp=class{constructor(){this.name=vt.KHR_MATERIALS_UNLIT}getMaterialType(){return ci}extendParams(e,t,i){let r=[];e.color=new He(1,1,1),e.opacity=1;let s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){let o=s.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],On),e.opacity=o[3]}s.baseColorTexture!==void 0&&r.push(i.assignTexture(e,"map",s.baseColorTexture,Bt))}return Promise.all(r)}},Sp=class{constructor(e){this.parser=e,this.name=vt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=cn(this.parser,e,this.name);return i===null||i.emissiveStrength!==void 0&&(t.emissiveIntensity=i.emissiveStrength),Promise.resolve()}},wp=class{constructor(e){this.parser=e,this.name=vt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return cn(this.parser,e,this.name)!==null?Zn:null}extendMaterialParams(e,t){let i=cn(this.parser,e,this.name);if(i===null)return Promise.resolve();let r=[];if(i.clearcoatFactor!==void 0&&(t.clearcoat=i.clearcoatFactor),i.clearcoatTexture!==void 0&&r.push(this.parser.assignTexture(t,"clearcoatMap",i.clearcoatTexture)),i.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=i.clearcoatRoughnessFactor),i.clearcoatRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",i.clearcoatRoughnessTexture)),i.clearcoatNormalTexture!==void 0&&(r.push(this.parser.assignTexture(t,"clearcoatNormalMap",i.clearcoatNormalTexture)),i.clearcoatNormalTexture.scale!==void 0)){let s=i.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new lt(s,s)}return Promise.all(r)}},Tp=class{constructor(e){this.parser=e,this.name=vt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return cn(this.parser,e,this.name)!==null?Zn:null}extendMaterialParams(e,t){let i=cn(this.parser,e,this.name);return i===null||(t.dispersion=i.dispersion!==void 0?i.dispersion:0),Promise.resolve()}},Ap=class{constructor(e){this.parser=e,this.name=vt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return cn(this.parser,e,this.name)!==null?Zn:null}extendMaterialParams(e,t){let i=cn(this.parser,e,this.name);if(i===null)return Promise.resolve();let r=[];return i.iridescenceFactor!==void 0&&(t.iridescence=i.iridescenceFactor),i.iridescenceTexture!==void 0&&r.push(this.parser.assignTexture(t,"iridescenceMap",i.iridescenceTexture)),i.iridescenceIor!==void 0&&(t.iridescenceIOR=i.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),i.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=i.iridescenceThicknessMinimum),i.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=i.iridescenceThicknessMaximum),i.iridescenceThicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,"iridescenceThicknessMap",i.iridescenceThicknessTexture)),Promise.all(r)}},Ep=class{constructor(e){this.parser=e,this.name=vt.KHR_MATERIALS_SHEEN}getMaterialType(e){return cn(this.parser,e,this.name)!==null?Zn:null}extendMaterialParams(e,t){let i=cn(this.parser,e,this.name);if(i===null)return Promise.resolve();let r=[];if(t.sheenColor=new He(0,0,0),t.sheenRoughness=0,t.sheen=1,i.sheenColorFactor!==void 0){let s=i.sheenColorFactor;t.sheenColor.setRGB(s[0],s[1],s[2],On)}return i.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=i.sheenRoughnessFactor),i.sheenColorTexture!==void 0&&r.push(this.parser.assignTexture(t,"sheenColorMap",i.sheenColorTexture,Bt)),i.sheenRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,"sheenRoughnessMap",i.sheenRoughnessTexture)),Promise.all(r)}},Cp=class{constructor(e){this.parser=e,this.name=vt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return cn(this.parser,e,this.name)!==null?Zn:null}extendMaterialParams(e,t){let i=cn(this.parser,e,this.name);if(i===null)return Promise.resolve();let r=[];return i.transmissionFactor!==void 0&&(t.transmission=i.transmissionFactor),i.transmissionTexture!==void 0&&r.push(this.parser.assignTexture(t,"transmissionMap",i.transmissionTexture)),Promise.all(r)}},Rp=class{constructor(e){this.parser=e,this.name=vt.KHR_MATERIALS_VOLUME}getMaterialType(e){return cn(this.parser,e,this.name)!==null?Zn:null}extendMaterialParams(e,t){let i=cn(this.parser,e,this.name);if(i===null)return Promise.resolve();let r=[];t.thickness=i.thicknessFactor!==void 0?i.thicknessFactor:0,i.thicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,"thicknessMap",i.thicknessTexture)),t.attenuationDistance=i.attenuationDistance||1/0;let s=i.attenuationColor||[1,1,1];return t.attenuationColor=new He().setRGB(s[0],s[1],s[2],On),Promise.all(r)}},Pp=class{constructor(e){this.parser=e,this.name=vt.KHR_MATERIALS_IOR}getMaterialType(e){return cn(this.parser,e,this.name)!==null?Zn:null}extendMaterialParams(e,t){let i=cn(this.parser,e,this.name);return i===null||(t.ior=i.ior!==void 0?i.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Ip=class{constructor(e){this.parser=e,this.name=vt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return cn(this.parser,e,this.name)!==null?Zn:null}extendMaterialParams(e,t){let i=cn(this.parser,e,this.name);if(i===null)return Promise.resolve();let r=[];t.specularIntensity=i.specularFactor!==void 0?i.specularFactor:1,i.specularTexture!==void 0&&r.push(this.parser.assignTexture(t,"specularIntensityMap",i.specularTexture));let s=i.specularColorFactor||[1,1,1];return t.specularColor=new He().setRGB(s[0],s[1],s[2],On),i.specularColorTexture!==void 0&&r.push(this.parser.assignTexture(t,"specularColorMap",i.specularColorTexture,Bt)),Promise.all(r)}},Lp=class{constructor(e){this.parser=e,this.name=vt.EXT_MATERIALS_BUMP}getMaterialType(e){return cn(this.parser,e,this.name)!==null?Zn:null}extendMaterialParams(e,t){let i=cn(this.parser,e,this.name);if(i===null)return Promise.resolve();let r=[];return t.bumpScale=i.bumpFactor!==void 0?i.bumpFactor:1,i.bumpTexture!==void 0&&r.push(this.parser.assignTexture(t,"bumpMap",i.bumpTexture)),Promise.all(r)}},Dp=class{constructor(e){this.parser=e,this.name=vt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return cn(this.parser,e,this.name)!==null?Zn:null}extendMaterialParams(e,t){let i=cn(this.parser,e,this.name);if(i===null)return Promise.resolve();let r=[];return i.anisotropyStrength!==void 0&&(t.anisotropy=i.anisotropyStrength),i.anisotropyRotation!==void 0&&(t.anisotropyRotation=i.anisotropyRotation),i.anisotropyTexture!==void 0&&r.push(this.parser.assignTexture(t,"anisotropyMap",i.anisotropyTexture)),Promise.all(r)}},Np=class{constructor(e){this.parser=e,this.name=vt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,i=t.json,r=i.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let s=r.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,o)}},Fp=class{constructor(e){this.parser=e,this.name=vt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,i=this.parser,r=i.json,s=r.textures[e];if(!s.extensions||!s.extensions[t])return null;let o=s.extensions[t],a=r.images[o.source],l=i.textureLoader;if(a.uri){let c=i.options.manager.getHandler(a.uri);c!==null&&(l=c)}return i.loadTextureImage(e,o.source,l)}},kp=class{constructor(e){this.parser=e,this.name=vt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,i=this.parser,r=i.json,s=r.textures[e];if(!s.extensions||!s.extensions[t])return null;let o=s.extensions[t],a=r.images[o.source],l=i.textureLoader;if(a.uri){let c=i.options.manager.getHandler(a.uri);c!==null&&(l=c)}return i.loadTextureImage(e,o.source,l)}},Th=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,i=t.bufferViews[e];if(i.extensions&&i.extensions[this.name]){let r=i.extensions[this.name],s=this.parser.getDependency("buffer",r.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(a){let l=r.byteOffset||0,c=r.byteLength||0,u=r.count,h=r.byteStride,d=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,h,d,r.mode,r.filter).then(function(f){return f.buffer}):o.ready.then(function(){let f=new ArrayBuffer(u*h);return o.decodeGltfBuffer(new Uint8Array(f),u,h,d,r.mode,r.filter),f})})}else return null}},Up=class{constructor(e){this.name=vt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,i=t.nodes[e];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;let r=t.meshes[i.mesh];for(let c of r.primitives)if(c.mode!==wi.TRIANGLES&&c.mode!==wi.TRIANGLE_STRIP&&c.mode!==wi.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=i.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(u=>(l[c]=u,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let u=c.pop(),h=u.isGroup?u.children:[u],d=c[0].count,f=[];for(let p of h){let x=new tt,m=new z,g=new Pt,w=new z(1,1,1),b=new Fo(p.geometry,p.material,d);for(let v=0;v<d;v++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,v),l.ROTATION&&g.fromBufferAttribute(l.ROTATION,v),l.SCALE&&w.fromBufferAttribute(l.SCALE,v),b.setMatrixAt(v,x.compose(m,g,w));for(let v in l)if(v==="_COLOR_0"){let T=l[v];b.instanceColor=new Oi(T.array,T.itemSize,T.normalized)}else v!=="TRANSLATION"&&v!=="ROTATION"&&v!=="SCALE"&&p.geometry.setAttribute(v,l[v]);Xt.prototype.copy.call(b,p),this.parser.assignFinalMaterial(b),f.push(b)}return u.isGroup?(u.clear(),u.add(...f),u):f[0]}))}},Ax="glTF",Ol=12,Mx={JSON:1313821514,BIN:5130562},Op=class{constructor(e){this.name=vt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Ol),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Ax)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let r=this.header.length-Ol,s=new DataView(e,Ol),o=0;for(;o<r;){let a=s.getUint32(o,!0);o+=4;let l=s.getUint32(o,!0);if(o+=4,l===Mx.JSON){let c=new Uint8Array(e,Ol+o,a);this.content=i.decode(c)}else if(l===Mx.BIN){let c=Ol+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Bp=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=vt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let i=this.json,r=this.dracoLoader,s=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let u in o){let h=Hp[u]||u.toLowerCase();a[h]=o[u]}for(let u in e.attributes){let h=Hp[u]||u.toLowerCase();if(o[u]!==void 0){let d=i.accessors[e.attributes[u]],f=ha[d.componentType];c[h]=f.name,l[h]=d.normalized===!0}}return t.getDependency("bufferView",s).then(function(u){return new Promise(function(h,d){r.decodeDracoFile(u,function(f){for(let p in f.attributes){let x=f.attributes[p],m=l[p];m!==void 0&&(x.normalized=m)}h(f)},a,c,On,d)})})}},zp=class{constructor(){this.name=vt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Vp=class{constructor(){this.name=vt.KHR_MESH_QUANTIZATION}},Ah=class extends Ji{constructor(e,t,i,r){super(e,t,i,r)}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r*3+r;for(let o=0;o!==r;o++)t[o]=i[s+o];return t}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,u=r-t,h=(i-t)/u,d=h*h,f=d*h,p=e*c,x=p-c,m=-2*f+3*d,g=f-d,w=1-m,b=g-d+h;for(let v=0;v!==a;v++){let T=o[x+v+a],M=o[x+v+l]*u,S=o[p+v+a],y=o[p+v]*u;s[v]=w*T+b*M+m*S+g*y}return s}},zw=new Pt,Gp=class extends Ah{interpolate_(e,t,i,r){let s=super.interpolate_(e,t,i,r);return zw.fromArray(s).normalize().toArray(s),s}},wi={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},ha={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Sx={9728:an,9729:$t,9984:Qc,9985:Go,9986:Os,9987:hi},wx={33071:qn,33648:Ao,10497:ai},yp={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Hp={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ds={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Vw={CUBICSPLINE:void 0,LINEAR:Rs,STEP:Cs},vp={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Gw(n){return n.DefaultMaterial===void 0&&(n.DefaultMaterial=new zt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Fi})),n.DefaultMaterial}function $s(n,e,t){for(let i in t.extensions)n[i]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[i]=t.extensions[i])}function cr(n,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(n.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Hw(n,e,t){let i=!1,r=!1,s=!1;for(let c=0,u=e.length;c<u;c++){let h=e[c];if(h.POSITION!==void 0&&(i=!0),h.NORMAL!==void 0&&(r=!0),h.COLOR_0!==void 0&&(s=!0),i&&r&&s)break}if(!i&&!r&&!s)return Promise.resolve(n);let o=[],a=[],l=[];for(let c=0,u=e.length;c<u;c++){let h=e[c];if(i){let d=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):n.attributes.position;o.push(d)}if(r){let d=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):n.attributes.normal;a.push(d)}if(s){let d=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):n.attributes.color;l.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let u=c[0],h=c[1],d=c[2];return i&&(n.morphAttributes.position=u),r&&(n.morphAttributes.normal=h),s&&(n.morphAttributes.color=d),n.morphTargetsRelative=!0,n})}function Ww(n,e){if(n.updateMorphTargets(),e.weights!==void 0)for(let t=0,i=e.weights.length;t<i;t++)n.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(n.morphTargetInfluences.length===t.length){n.morphTargetDictionary={};for(let i=0,r=t.length;i<r;i++)n.morphTargetDictionary[t[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Xw(n){let e,t=n.extensions&&n.extensions[vt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+_p(t.attributes):e=n.indices+":"+_p(n.attributes)+":"+n.mode,n.targets!==void 0)for(let i=0,r=n.targets.length;i<r;i++)e+=":"+_p(n.targets[i]);return e}function _p(n){let e="",t=Object.keys(n).sort();for(let i=0,r=t.length;i<r;i++)e+=t[i]+":"+n[t[i]]+";";return e}function Wp(n){switch(n){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Kw(n){return n.search(/\.jpe?g($|\?)/i)>0||n.search(/^data\:image\/jpeg/)===0?"image/jpeg":n.search(/\.webp($|\?)/i)>0||n.search(/^data\:image\/webp/)===0?"image/webp":n.search(/\.ktx2($|\?)/i)>0||n.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var qw=new tt,Xp=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Bw,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let i=!1,r=-1,s=!1,o=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let a=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);r=i&&l?parseInt(l[1],10):-1,s=a.indexOf("Firefox")>-1,o=s?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||i&&r<17||s&&o<98?this.textureLoader=new Ds(this.options.manager):this.textureLoader=new sl(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new rs(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let i=this,r=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(o){let a={scene:o[0][r.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:r.asset,parser:i,userData:{}};return $s(s,a,r),cr(a,r),Promise.all(i._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],i=this.json.meshes||[];for(let r=0,s=t.length;r<s;r++){let o=t[r].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let r=0,s=e.length;r<s;r++){let o=e[r];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(i[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,i){if(e.refs[t]<=1)return i;let r=i.clone(),s=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,u]of o.children.entries())s(u,a.children[c])};return s(i,r),r.name+="_instance_"+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let i=0;i<t.length;i++){let r=e(t[i]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let i=[];for(let r=0;r<t.length;r++){let s=e(t[r]);s&&i.push(s)}return i}getDependency(e,t){let i=e+":"+t,r=this.cache.get(i);if(!r){switch(e){case"scene":r=this.loadScene(t);break;case"node":r=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":r=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":r=this.loadAccessor(t);break;case"bufferView":r=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":r=this.loadBuffer(t);break;case"material":r=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":r=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":r=this.loadSkin(t);break;case"animation":r=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":r=this.loadCamera(t);break;default:if(r=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!r)throw new Error("Unknown type: "+e);break}this.cache.add(i,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let i=this,r=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(r.map(function(s,o){return i.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],i=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[vt.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(s,o){i.load(Rr.resolveURL(t.uri,r.path),s,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(i){let r=t.byteLength||0,s=t.byteOffset||0;return i.slice(s,s+r)})}loadAccessor(e){let t=this,i=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let o=yp[r.type],a=ha[r.componentType],l=r.normalized===!0,c=new a(r.count*o);return Promise.resolve(new at(c,o,l))}let s=[];return r.bufferView!==void 0?s.push(this.getDependency("bufferView",r.bufferView)):s.push(null),r.sparse!==void 0&&(s.push(this.getDependency("bufferView",r.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",r.sparse.values.bufferView))),Promise.all(s).then(function(o){let a=o[0],l=yp[r.type],c=ha[r.componentType],u=c.BYTES_PER_ELEMENT,h=u*l,d=r.byteOffset||0,f=r.bufferView!==void 0?i.bufferViews[r.bufferView].byteStride:void 0,p=r.normalized===!0,x,m;if(f&&f!==h){let g=Math.floor(d/f),w="InterleavedBuffer:"+r.bufferView+":"+r.componentType+":"+g+":"+r.count,b=t.cache.get(w);b||(x=new c(a,g*f,r.count*f/u),b=new Lo(x,f/u),t.cache.add(w,b)),m=new Do(b,l,d%f/u,p)}else a===null?x=new c(r.count*l):x=new c(a,d,r.count*l),m=new at(x,l,p);if(r.sparse!==void 0){let g=yp.SCALAR,w=ha[r.sparse.indices.componentType],b=r.sparse.indices.byteOffset||0,v=r.sparse.values.byteOffset||0,T=new w(o[1],b,r.sparse.count*g),M=new c(o[2],v,r.sparse.count*l);a!==null&&(m=new at(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let S=0,y=T.length;S<y;S++){let _=T[S];if(m.setX(_,M[S*l]),l>=2&&m.setY(_,M[S*l+1]),l>=3&&m.setZ(_,M[S*l+2]),l>=4&&m.setW(_,M[S*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=p}return m})}loadTexture(e){let t=this.json,i=this.options,s=t.textures[e].source,o=t.images[s],a=this.textureLoader;if(o.uri){let l=i.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,s,a)}loadTextureImage(e,t,i){let r=this,s=this.json,o=s.textures[e],a=s.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,i).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);let d=(s.samplers||{})[o.sampler]||{};return u.magFilter=Sx[d.magFilter]||$t,u.minFilter=Sx[d.minFilter]||hi,u.wrapS=wx[d.wrapS]||ai,u.wrapT=wx[d.wrapT]||ai,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==an&&u.minFilter!==$t,r.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let i=this,r=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());let o=r.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=i.getDependency("bufferView",o.bufferView).then(function(h){c=!0;let d=new Blob([h],{type:o.mimeType});return l=a.createObjectURL(d),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let u=Promise.resolve(l).then(function(h){return new Promise(function(d,f){let p=d;t.isImageBitmapLoader===!0&&(p=function(x){let m=new hn(x);m.needsUpdate=!0,d(m)}),t.load(Rr.resolveURL(h,s.path),p,void 0,f)})}).then(function(h){return c===!0&&a.revokeObjectURL(l),cr(h,o),h.userData.mimeType=o.mimeType||Kw(o.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),h});return this.sourceCache[e]=u,u}assignTexture(e,t,i,r){let s=this;return this.getDependency("texture",i.index).then(function(o){if(!o)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(o=o.clone(),o.channel=i.texCoord),s.extensions[vt.KHR_TEXTURE_TRANSFORM]){let a=i.extensions!==void 0?i.extensions[vt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=s.associations.get(o);o=s.extensions[vt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),s.associations.set(o,l)}}return r!==void 0&&(o.colorSpace=r),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,i=e.material,r=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+i.uuid,l=this.cache.get(a);l||(l=new Oo,Bn.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,l.sizeAttenuation=!1,this.cache.add(a,l)),i=l}else if(e.isLine){let a="LineBasicMaterial:"+i.uuid,l=this.cache.get(a);l||(l=new Uo,Bn.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,this.cache.add(a,l)),i=l}if(r||s||o){let a="ClonedMaterial:"+i.uuid+":";r&&(a+="derivative-tangents:"),s&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=i.clone(),s&&(l.vertexColors=!0),o&&(l.flatShading=!0),r&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(i))),i=l}e.material=i}getMaterialType(){return zt}loadMaterial(e){let t=this,i=this.json,r=this.extensions,s=i.materials[e],o,a={},l=s.extensions||{},c=[];if(l[vt.KHR_MATERIALS_UNLIT]){let h=r[vt.KHR_MATERIALS_UNLIT];o=h.getMaterialType(),c.push(h.extendParams(a,s,t))}else{let h=s.pbrMetallicRoughness||{};if(a.color=new He(1,1,1),a.opacity=1,Array.isArray(h.baseColorFactor)){let d=h.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],On),a.opacity=d[3]}h.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",h.baseColorTexture,Bt)),a.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,a.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",h.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",h.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,a)})))}s.doubleSided===!0&&(a.side=Mt);let u=s.alphaMode||vp.OPAQUE;if(u===vp.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===vp.MASK&&(a.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&o!==ci&&(c.push(t.assignTexture(a,"normalMap",s.normalTexture)),a.normalScale=new lt(1,1),s.normalTexture.scale!==void 0)){let h=s.normalTexture.scale;a.normalScale.set(h,h)}if(s.occlusionTexture!==void 0&&o!==ci&&(c.push(t.assignTexture(a,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&o!==ci){let h=s.emissiveFactor;a.emissive=new He().setRGB(h[0],h[1],h[2],On)}return s.emissiveTexture!==void 0&&o!==ci&&c.push(t.assignTexture(a,"emissiveMap",s.emissiveTexture,Bt)),Promise.all(c).then(function(){let h=new o(a);return s.name&&(h.name=s.name),cr(h,s),t.associations.set(h,{materials:e}),s.extensions&&$s(r,h,s),h})}createUniqueName(e){let t=Ft.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,i=this.extensions,r=this.primitiveCache;function s(a){return i[vt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return Tx(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],u=Xw(c),h=r[u];if(h)o.push(h.promise);else{let d;c.extensions&&c.extensions[vt.KHR_DRACO_MESH_COMPRESSION]?d=s(c):d=Tx(new St,c,t),r[u]={primitive:c,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(e){let t=this,i=this.json,r=this.extensions,s=i.meshes[e],o=s.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let u=o[l].material===void 0?Gw(this.cache):this.getDependency("material",o[l].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(l){let c=l.slice(0,l.length-1),u=l[l.length-1],h=[];for(let f=0,p=u.length;f<p;f++){let x=u[f],m=o[f],g,w=c[f];if(m.mode===wi.TRIANGLES||m.mode===wi.TRIANGLE_STRIP||m.mode===wi.TRIANGLE_FAN||m.mode===void 0)g=s.isSkinnedMesh===!0?new Wa(x,w):new ct(x,w),g.isSkinnedMesh===!0&&g.normalizeSkinWeights(),m.mode===wi.TRIANGLE_STRIP?g.geometry=xp(g.geometry,pl):m.mode===wi.TRIANGLE_FAN&&(g.geometry=xp(g.geometry,Ko));else if(m.mode===wi.LINES)g=new Ka(x,w);else if(m.mode===wi.LINE_STRIP)g=new Ls(x,w);else if(m.mode===wi.LINE_LOOP)g=new qa(x,w);else if(m.mode===wi.POINTS)g=new Ya(x,w);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(g.geometry.morphAttributes).length>0&&Ww(g,s),g.name=t.createUniqueName(s.name||"mesh_"+e),cr(g,s),m.extensions&&$s(r,g,m),t.assignFinalMaterial(g),h.push(g)}for(let f=0,p=h.length;f<p;f++)t.associations.set(h[f],{meshes:e,primitives:f});if(h.length===1)return s.extensions&&$s(r,h[0],s),h[0];let d=new kt;s.extensions&&$s(r,d,s),t.associations.set(d,{meshes:e});for(let f=0,p=h.length;f<p;f++)d.add(h[f]);return d})}loadCamera(e){let t,i=this.json.cameras[e],r=i[i.type];if(!r){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?t=new qt(Vn.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):i.type==="orthographic"&&(t=new tr(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),i.name&&(t.name=this.createUniqueName(i.name)),cr(t,i),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],i=[];for(let r=0,s=t.joints.length;r<s;r++)i.push(this._loadNodeShallow(t.joints[r]));return t.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",t.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(r){let s=r.pop(),o=r,a=[],l=[];for(let c=0,u=o.length;c<u;c++){let h=o[c];if(h){a.push(h);let d=new tt;s!==null&&d.fromArray(s.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Xa(a,l)})}loadAnimation(e){let t=this.json,i=this,r=t.animations[e],s=r.name?r.name:"animation_"+e,o=[],a=[],l=[],c=[],u=[];for(let h=0,d=r.channels.length;h<d;h++){let f=r.channels[h],p=r.samplers[f.sampler],x=f.target,m=x.node,g=r.parameters!==void 0?r.parameters[p.input]:p.input,w=r.parameters!==void 0?r.parameters[p.output]:p.output;x.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",g)),l.push(this.getDependency("accessor",w)),c.push(p),u.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(h){let d=h[0],f=h[1],p=h[2],x=h[3],m=h[4],g=[];for(let b=0,v=d.length;b<v;b++){let T=d[b],M=f[b],S=p[b],y=x[b],_=m[b];if(T===void 0)continue;T.updateMatrix&&T.updateMatrix();let C=i._createAnimationTracks(T,M,S,y,_);if(C)for(let A=0;A<C.length;A++)g.push(C[A])}let w=new is(s,void 0,g);return cr(w,r),w})}createNodeMesh(e){let t=this.json,i=this,r=t.nodes[e];return r.mesh===void 0?null:i.getDependency("mesh",r.mesh).then(function(s){let o=i._getNodeRef(i.meshCache,r.mesh,s);return r.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=r.weights.length;l<c;l++)a.morphTargetInfluences[l]=r.weights[l]}),o})}loadNode(e){let t=this.json,i=this,r=t.nodes[e],s=i._loadNodeShallow(e),o=[],a=r.children||[];for(let c=0,u=a.length;c<u;c++)o.push(i.getDependency("node",a[c]));let l=r.skin===void 0?Promise.resolve(null):i.getDependency("skin",r.skin);return Promise.all([s,Promise.all(o),l]).then(function(c){let u=c[0],h=c[1],d=c[2];d!==null&&u.traverse(function(f){f.isSkinnedMesh&&f.bind(d,qw)});for(let f=0,p=h.length;f<p;f++)u.add(h[f]);if(u.userData.pivot!==void 0&&h.length>0){let f=u.userData.pivot,p=h[0];u.pivot=new z().fromArray(f),u.position.x-=f[0],u.position.y-=f[1],u.position.z-=f[2],p.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){let t=this.json,i=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let s=t.nodes[e],o=s.name?r.createUniqueName(s.name):"",a=[],l=r._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),s.camera!==void 0&&a.push(r.getDependency("camera",s.camera).then(function(c){return r._getNodeRef(r.cameraCache,s.camera,c)})),r._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let u;if(s.isBone===!0?u=new No:c.length>1?u=new kt:c.length===1?u=c[0]:u=new Xt,u!==c[0])for(let h=0,d=c.length;h<d;h++)u.add(c[h]);if(s.name&&(u.userData.name=s.name,u.name=o),cr(u,s),s.extensions&&$s(i,u,s),s.matrix!==void 0){let h=new tt;h.fromArray(s.matrix),u.applyMatrix4(h)}else s.translation!==void 0&&u.position.fromArray(s.translation),s.rotation!==void 0&&u.quaternion.fromArray(s.rotation),s.scale!==void 0&&u.scale.fromArray(s.scale);if(!r.associations.has(u))r.associations.set(u,{});else if(s.mesh!==void 0&&r.meshCache.refs[s.mesh]>1){let h=r.associations.get(u);r.associations.set(u,{...h})}return r.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,i=this.json.scenes[e],r=this,s=new kt;i.name&&(s.name=r.createUniqueName(i.name)),cr(s,i),i.extensions&&$s(t,s,i);let o=i.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(r.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let u=0,h=l.length;u<h;u++){let d=l[u];d.parent!==null?s.add(_x(d)):s.add(d)}let c=u=>{let h=new Map;for(let[d,f]of r.associations)(d instanceof Bn||d instanceof hn)&&h.set(d,f);return u.traverse(d=>{let f=r.associations.get(d);f!=null&&h.set(d,f)}),h};return r.associations=c(s),s})}_createAnimationTracks(e,t,i,r,s){let o=[],a=e.name?e.name:e.uuid,l=[];function c(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}ds[s.path]===ds.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(a);let u;switch(ds[s.path]){case ds.weights:u=Ar;break;case ds.rotation:u=Qi;break;case ds.translation:case ds.scale:u=Cr;break;default:i.itemSize===1?u=Ar:u=Cr;break}let h=r.interpolation!==void 0?Vw[r.interpolation]:Rs,d=this._getArrayFromAccessor(i);for(let f=0,p=l.length;f<p;f++){let x=new u(l[f]+"."+ds[s.path],t.array,d,h);r.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(x),o.push(x)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let i=Wp(t.constructor),r=new Float32Array(t.length);for(let s=0,o=t.length;s<o;s++)r[s]=t[s]*i;t=r}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(i){let r=this instanceof Qi?Gp:Ah;return new r(this.times,this.values,this.getValueSize()/3,i)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Yw(n,e,t){let i=e.attributes,r=new li;if(i.POSITION!==void 0){let a=t.json.accessors[i.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(r.set(new z(l[0],l[1],l[2]),new z(c[0],c[1],c[2])),a.normalized){let u=Wp(ha[a.componentType]);r.min.multiplyScalar(u),r.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let s=e.targets;if(s!==void 0){let a=new z,l=new z;for(let c=0,u=s.length;c<u;c++){let h=s[c];if(h.POSITION!==void 0){let d=t.json.accessors[h.POSITION],f=d.min,p=d.max;if(f!==void 0&&p!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(p[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(p[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(p[2]))),d.normalized){let x=Wp(ha[d.componentType]);l.multiplyScalar(x)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}r.expandByVector(a)}n.boundingBox=r;let o=new Yn;r.getCenter(o.center),o.radius=r.min.distanceTo(r.max)/2,n.boundingSphere=o}function Tx(n,e,t){let i=e.attributes,r=[];function s(o,a){return t.getDependency("accessor",o).then(function(l){n.setAttribute(a,l)})}for(let o in i){let a=Hp[o]||o.toLowerCase();a in n.attributes||r.push(s(i[o],a))}if(e.indices!==void 0&&!n.index){let o=t.getDependency("accessor",e.indices).then(function(a){n.setIndex(a)});r.push(o)}return xt.workingColorSpace!==On&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${xt.workingColorSpace}" not supported.`),cr(n,e),Yw(n,e,t),Promise.all(r).then(function(){return e.targets!==void 0?Hw(n,e.targets,t):n})}function Zw(n){let e=atob(n.slice(n.indexOf(",")+1)),t=new Uint8Array(e.length);for(let i=0;i<e.length;i++)t[i]=e.charCodeAt(i);return t.buffer}function jw(){let n=document.createElement("canvas");n.width=n.height=128;let e=n.getContext("2d"),t=e.createRadialGradient(64,64,0,64,64,64);t.addColorStop(0,"rgba(9,8,7,.99)"),t.addColorStop(.24,"rgba(9,8,7,.76)"),t.addColorStop(.6,"rgba(8,7,5,.25)"),t.addColorStop(1,"rgba(5,6,6,0)"),e.fillStyle=t,e.fillRect(0,0,128,128);let i=new wr(n);return i.colorSpace=Bt,i}async function Ex(n,e){if(!e.rider)return null;let t=new wh,i=[];for(let f of[e.board,e.rider]){let p=f instanceof ArrayBuffer?f:f.startsWith("data:")?Zw(f):null;i.push(p?await t.parseAsync(p,""):await t.loadAsync(f))}let r=new kt;r.name="Скоростная стойка";let[s,o]=i.map(f=>f.scene),a=new kt,l=jw();for(let[f,p,x,m,g]of[[0,0,.84,1.36,.71],[0,0,.45,1.08,.54],...[1,-1].flatMap(w=>[[-.098,w*.325,.152,.162,.99],[.098,w*.325,.152,.162,.99]])]){let w=new ct(new In(x,m),new ci({map:l,transparent:!0,opacity:g,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}));w.rotation.x=-Math.PI*.5,w.position.set(f,.004,p),a.add(w)}r.add(s,o,a),n.add(r);let c=new Set;for(let f of[s,o])f.traverse(p=>{if(p.isMesh&&(p.frustumCulled=!1,p.receiveShadow=!0,p.castShadow=!0,p.material?.map&&(p.material.map.anisotropy=8),p.material?.isMeshStandardMaterial)){let x=f===o,m=/glove|skin|EPS|UHMWPE|Fo[x]|Rubber|webbing|Worn|lace|glue/i.test(p.material.name),g=/denim|flannel|navy|jersey|hair|glov|fabric|canvas|seam|facing|suede|fibres|sunlit chestnut|woven alpine|grip webbing/i.test(p.material.name),w=!c.has(p.material),b=x?vx(p,e.reflectedPass):{},v=(x?mx(p,w):"")+(b.maps||"");w&&/flannel|navy plaid/i.test(p.material.name)&&p.material.color.multiplyScalar(1.406),c.add(p.material);let T=x?g?"suit":m?"trim":"head":"board";if(tn(p.material,T,b.tex||{},v,"",`
        float rim=pow(1.-max(0.,dot(normal,normalize(vViewPosition))),3.);
        vec3 wn=inverseTransformDirection(normal,viewMatrix);
        float sideLight=clamp(wn.x*.791-wn.z*.456+wn.y*.296,0.,1.);
        reflectedLight.directSpecular*=${T==="head"?".39":g?".163":".105"};
        reflectedLight.directDiffuse*=${x?".91":".84"};
        reflectedLight.indirectDiffuse*=${g?"1.61":"1."};
        reflectedLight.indirectSpecular*=${x?"1.1":".62"};
        ${x?`
          // Cool sky fill in shadow. Very dark dye absorbs more of it than
          // the high spots, so the weave remains visible on a shaded back.
          float pigment=smoothstep(.002,.059,dot(diffuseColor.rgb,vec3(.213,.715,.072)));
          float openSky=.62+.28*wn.y+.31*sideLight;
          float upward=clamp(.17+.86*wn.y,0.,1.);
          vec3 highSky=mix(vec3(.006,.008,.012),vec3(.020,.025,.034),pigment);
          vec3 roadBounce=vec3(.013,.009,.006)*(.52+.48*exposurePool);
          reflectedLight.indirectDiffuse+=mix(roadBounce,highSky,.54+.46*upward)*openSky;
          // A broad cool reflection from the valley outlines the shaded
          // folds. The narrow warm filament is handled by the solar key.
          reflectedLight.indirectSpecular+=(.14+sideLight)*vec3(.048,.076,.105)*rim;
          ${b.light||""}
        `:""}
      `),b.id){let M=p.material.customProgramCacheKey();p.material.customProgramCacheKey=()=>M+"-"+b.id}v&&gx(p.material)}});o.position.y=.102;let u=new zo(o),h=i[1].animations.map(f=>u.clipAction(f));h.length&&(h[0].play(),u.update(.25));let d=new kt;return r.add(d),d.add(o),{group:r,athlete:o,lean:d,board:s,shadow:a,mixer:u,acts:h,setPose(f){h.length&&(u.stopAllAction(),h[f%h.length].play(),u.update(.23))},put(f,p=1.35){let x=Ce(f),{right:m,along:g,normal:w}=$u(x);r.position.copy(yt(x,p)),r.position.y+=.0013,r.quaternion.setFromRotationMatrix(new tt().makeBasis(m,w,g.negate())),r.updateMatrixWorld(!0)}}}var wt=z,ur=Pt,Qn=new wt(1,0,0),yn=new wt(0,1,0),Bl=new wt(0,0,1),Px=new wt(0,.3,1).normalize(),{sin:Mn,abs:ei,sqrt:Js}=Math;function Lt(n,e){return new ur().setFromAxisAngle(n,e)}function Ti(n){return n.getWorldQuaternion(new ur)}function Fn(n){return n.getWorldPosition(new wt)}function Cx(n){return n.clone().normalize()}function Kp(n,e,t){return n.clone().lerp(e,t)}function qp(n,e,t){return n.clone().slerp(e,t)}function $w(n,e,t,i,r){let s=n.trucks,o=!s||n.fall?0:F(1.2,7,n.speed)*(1-n.reach)*(1-n.air)*(1-n.shoe)*(1-(n.push?.blend??0))*(1-r)*(1-.68*n.check),a=0,l=0,c=0,u=0,h=0,d=0,f=0;if(o){let[w,b,v,T]=s.loads,M=w+b,S=v+T,y=(A,E,P)=>J(.46*s.torque[A]/12+.37*s.roll[A]/.19+.17*(P-E)/Math.max(.09,.42*(P+E)),-1,1)*o;a=y(0,w,b),l=y(1,v,T);let C=M/Math.max(.18,M+S)-(.53+.092*n.tuck);c=o*J(5.3*C+92*(s.compression[0]-s.compression[1]),-1,1),u=o*J(245*s.drop+6.3*s.heave,-1,1),h=o*J(.24*s.rate[0]+.12*s.rate[1],-1,1),d=o*n.roll,f=o*s.pitch}let p=o*J(.65*e+.34*a+.23*t+.14*i,-1,1),x=o*J(.63*(e-1.42*t)+.31*i+.18*h,-1,1),m=J(1.47*(a-l)+.31*h,-1,1),g=ei(.52*a+.48*l);return{active:o,front:a,rear:l,bias:c,heave:u,spring:h,roll:d,pitch:f,lead:p,catchUp:x,split:m,force:g}}function Jw(n,e){let t=F(5,26,n.speed),i=F(0,.72,n.shoe),r=J(.76*n.bodyRoll+.24*n.lean,-.65,.65)*(1-.43*i),s=J(.32*n.bodyRollRate,-1,1),o=n.steerIntent??J(1.4*n.lean,-1,1),a=F(.045,.65,ei(r)),l=J(.78*n.speed,6,19),c=Pe(Ce(n.s+l*.61).a,Ce(n.s+l).a,.72)-n.heading,u=n.fall?0:F(4,11,n.speed)*(1-n.reach)*(1-n.air)*(1-i)*(1-(n.push?.blend??0)),h=u*F(.026,.85,n.wash??0),d=n.race?n.grip:ei(n.ay)/9.81,f=u*F(.42,1.02,d)*(.32+.68*a)*(1-.69*h),p=J(1.47*r+.31*o,-1,1),x=J(.84*c+(.16+.48*h)*n.sway+.117*o+.068*n.bodyRoll+.039*p*f,-.58,.58),m=1-e,g=F(.032,.221,ei(n.sway)),w=ap(n)*(1-n.air)*(1-i)*(1-(n.push?.blend??0)),b=J(n.slideAngle??-n.sway,-.96,.96),v=J(b/.235,-1,1),T=F(.08,.72,ei(b)),M=Math.exp(-(((n.kick-.089)/.056)**2))*F(0,.081,n.kick)*F(2,6,n.speed),S=n.regrip,y=.176*i+.031*n.check+.03*g-.02*n.loadPulse+.107*(n.pressure-.53)+.017*f+.024*h,_=.062*M-.041*g+.068*S+.03*f-.016*h,C=$w(n,o,r,s,w);C.toeLift=n.handSide>0?n.reach*(.083+.072*T+.032*n.check):0;let A=C.active*(1-n.check)*(1-i)*(1-2*h/3),E=A*e*(.6+.4*t),P=J(.65+2.2*(n.pressure-.6)+.22*C.bias-.16*C.spring,.18,1),N=F(.089,.49,ei(n.lean-n.bodyRoll)),I=E*(1-N),k=n.fall?0:1-F(.02,.58,n.air+i+(n.push?.blend??0)),U=.153+.015*C.rear+.011*C.spring+.048*m*(1-w*F(0,.72,-v))+(n.handSide>0?.019*n.reach:0),V=A*(1-.63*f)*Mn(1.97*n.phase+.28*Mn(.81*n.phase)),W=E*(.008+.049*a-.0105*a*f+.012*ei(C.catchUp))*(1-w)*(1-F(.03,.31,n.reach)),G=J(Ce(n.s+l*1.58).a-n.heading,-.72,.72),O=A*(.24*(G-J(c,-.72,.72))+.055*C.lead-.038*C.spring),Z=(.006*Mn(2.07*n.time+.57)+.003*Mn(4.3*n.time))*(1-C.active),_e=J(.055*n.speed,.28,1.35),ye=.5*(gi(Ce(n.s-_e),n.l)+gi(Ce(n.s+_e),n.l)),fe=J(.84*(ye-gi(Ce(n.s),n.l)),-.009,.009),j=(.159-.055*t-.098*a)*(1-.96*i)*m-(.057+.035*a)*e+(.333-.015*t)*i-.027*n.brake-_+Z+fe-A*m*(.025+.027*t)-I*(.027+.024*P)*(1-.6*a);return{pace:t,lateral:r,change:s,steer:o,corner:a,shoe:i,look:x,release:m,slip:g,entry:M,regrip:S,shift:y,height:j,load:f,wash:h,edge:p,hold:w,yaw:b,across:v,pressure:T,feet:C,compact:E,nose:P,breath:V,gaze:O,riding:A,seat:I,guard:k,room:U,kneeLift:W}}function Rx(n,e){return J((.037+.071*e)*n.active-(.061+.091*e)*n.rear+.024*n.bias-.026*n.heave,-.065,.104+.183*e)-n.toeLift}function Qw(n,e){let[t,i,r,s]=["thigh","calf","foot","ball"].map(b=>n.getObjectByName(b+"_"+e)),o=e==="r"&&n.getObjectByName("foot_l"),a=i.position.length(),l=r.position.length();function c(){return{p:Fn(r),pivot:Fn(s),k:Fn(i),rot:Ti(r),toe:Ti(s)}}function u(b,v,T){let M=s.position.clone().applyQuaternion(v);v.multiply(Lt(Qn,T)),b.add(M).sub(s.position.clone().applyQuaternion(v))}function h(b,v,T,M,S){let y=Kp(b.p,v.p,T);(M.feet.active||M.feet.toeLift)&&u(y,qp(b.rot,v.rot,T),Rx(M.feet,T));let _=S+M.room,C=.205+.021*(1-T)+M.kneeLift,A=y.z-Js(Math.max(0,l*l-(y.x-_)**2-(y.y-C)**2));return new wt(_,C,A)}function d(b,v){let T=v.worldToLocal(Fn(t)).sub(b.kneeLimit),M=a*a-T.lengthSq();if(M<=0)return 0;let S=Px.dot(T);return b.guard*(Js(S*S+M)-S)}function f(b,v,T){let M=Fn(b),S=Cx(Fn(v).sub(M)),y=Cx(T.clone().sub(M)),_=new ur().setFromUnitVectors(S,y);b.quaternion.copy(Ti(b.parent).invert().multiply(_).multiply(Ti(b))),b.updateMatrixWorld(!0)}let p,x=[];for(let b of["Gum_outsole","Skate_shoes","Vulcanized_rubber_midsoles"]){let v=n.getObjectByName(b),T=v.geometry,M=v.skeleton.bones.indexOf(r);for(let S=0;S<T.attributes.position.count;S+=3)T.attributes.position.getX(S)<0==(e==="l")&&x.push(new wt().fromBufferAttribute(T.attributes.position,S).applyMatrix4(v.bindMatrix).applyMatrix4(v.skeleton.boneInverses[M]))}function m(b,v){let T=v.clone().applyQuaternion(b.clone().invert()),M=0;for(let S of x)M=Math.min(M,T.dot(S));return-M}function g(b,v,T){let M=b.fall,S=e==="l"?-1:1,y=S===-M.side,_=y?0:.047,C=F(.012+_,M.touch+.34+_,M.time),A=F(M.touch+.1,M.touch+.78,M.time),E=new wt(S*(y?.782:.51),-.034,.669).normalize(),P=new wt(S*(y?.395:.206),-.25,.965).normalize(),N=E.lerp(P,A).normalize(),I=new ur().setFromRotationMatrix(T),k=yn.clone().applyQuaternion(I),U=(ne,Q,be,he)=>{let ve=ne.clone().addScaledVector(Q,be),Ae=Fr(b,ve),Se=Ae.normal,Fe=J((he-Se.dot(ne.clone().sub(Ae.point)))/be,-.999,.999);return Q.dot(Se)<Fe&&(Q.addScaledVector(Se,-Q.dot(Se)).normalize().multiplyScalar(Js(1-Fe*Fe)).addScaledVector(Se,Fe),ve.copy(ne).addScaledVector(Q,be)),ve},V=(ne,Q,be,he)=>{let ve=ne.clone().lerp(Q,be),Ae=Mn(Math.PI*be)*he;return ve.x+=S*Ae,ve.y+=.23*Ae,ve.normalize().applyQuaternion(I)},W=U(v,V(p.hip,N,C,.95),a,.117+.002*A),G=new wt(S*(.204-.14*A),.14-.41*A,1).normalize(),O=F(.02+_,M.touch+.47+_,M.time),Z=Lt(yn,-S*.36).multiply(Lt(Qn,-1.81-.674*A)).multiply(Lt(Bl,.22*S)),_e=I.clone().multiply(p.ankle.clone().slerp(Z,O)),ye=I.clone().multiply(p.toe.clone().slerp(Z,O)),fe=V(p.lower,G,O,.26),j=U(W,fe,l,Math.max(.112,m(_e,k)+.005));return f(t,i,W),f(i,r,j),r.quaternion.copy(Ti(i).invert().multiply(_e)),s.quaternion.copy(Ti(r).invert().multiply(ye)),r.updateMatrixWorld(!0),0}function w(b,v,T,M,S,y,_,C,A){let E=Fn(t);if(A.fall)return g(A,E,_);let P=e==="l";if(M.deck.twist||M.deck.flex){let ne=Pe(Pe(b.p.z,v.p.z,T),Pe(b.pivot.z,v.pivot.z,T),P?.42:.68),Q=Xg(M.deck,ne);S=S.clone().multiply(Q),y=y.clone().multiply(new ur().setFromRotationMatrix(Q))}let N=Kp(b.p,v.p,T).applyMatrix4(S);!P&&T>0&&T<1&&N.addScaledVector(yn.clone().applyQuaternion(y),.00436*T*(1-T));let I=Kp(b.k,v.k,T);I.x+=M.lateral*(P?.091:.132)+M.edge*M.load*(P?.035:.024),I.z-=M.load*(P?.019:.035)+M.wash*(P?0:.032),I.x+=M.compact*(P?.009:.042);let k=y.clone().multiply(qp(b.rot,v.rot,T)),U=y.clone().multiply(qp(b.toe,v.toe,T)),V=M.feet;if(V.active||V.toeLift){let ne=P?-.026*F(.62,1,T)*Math.max(0,V.front):Rx(V,T);u(N,k,ne);let Q=P?V.front:V.rear;I.z-=P?.028*ei(Q)+.021*V.bias:.019*ei(Q)-.029*V.bias,I.y-=P?.015*V.heave+.026*V.bias:.021*V.heave-.019*V.bias}if(A.push?.blend>0){let{z:ne,lift:Q,toe:be,blend:he}=A.push;if(e==="l"){let ve=b.pivot.clone().applyMatrix4(S),Ae=yn.clone().applyQuaternion(y),Se=Lt(Ae,.33*he);N.sub(ve).applyQuaternion(Se).add(ve).addScaledVector(Ae,-.002*he),k.premultiply(Se),U.premultiply(Se),I.lerp(new wt(.017,.554,-.443),he)}else{let ve=yn.clone().transformDirection(_),Ae=Fr(A,new wt(.23,0,ne).applyMatrix4(_)),Se=new ur().setFromUnitVectors(ve,Ae.normal).multiply(new ur().setFromRotationMatrix(_)).multiply(Lt(yn,-.035)).multiply(Lt(Qn,be)),Fe=m(Se,Ae.normal)+27e-5,Be=Ae.point.addScaledVector(Ae.normal,Fe+Q);N.lerp(Be,he).addScaledVector(ve,.047*Mn(Math.PI*he)),k.slerp(Se,he),U.slerp(Se,he),I.lerp(new wt(.262,.493,-.395+.265*F(-.22,.34,ne)),he)}}else if(P&&C>0){let ne=N.clone().add(s.position.clone().applyQuaternion(k)),Q=yn.clone().applyQuaternion(y),be=F(.032,.683,C),he=Lt(Q,.282*be);N.sub(ne).applyQuaternion(he).add(ne).addScaledVector(Q,-.00165*be),k.premultiply(he),U.premultiply(he),I.lerp(new wt(.02+.028*M.lateral,.535-.048*A.brake,-.452),.82*be)}else if(e==="r"&&C>0){let ne=F(.05,.61,C),Q=F(.41,.78,C),be=new wt(0,1,0).transformDirection(_),he=new wt(.236,.097,.083+.073*A.brake).applyMatrix4(_),ve=Fr(A,he),Ae=new ur().setFromUnitVectors(be,ve.normal).multiply(new ur().setFromRotationMatrix(_)).multiply(Lt(yn,-.078)).multiply(Lt(Qn,.117-.081*A.brake));he.copy(ve.point).addScaledVector(ve.normal,m(Ae,ve.normal)+12e-5);let Se=F(.03,.714,C),Fe=he.clone().sub(N),Be=Fe.dot(be);N.addScaledVector(Fe,ne),N.addScaledVector(be,(Q-ne)*Be+.054*F(.012,.23,C)*(1-F(.32,.748,C))),k.slerp(Ae,Se),U.slerp(Ae,Se),I.lerp(new wt(.268,.436,-.079),ne)}if(M.hold){let ne=M.across,Q=P?new wt(.015+.164*ne,.47-.037*ne,-.455-.025*M.pressure):new wt(.244+.079*ne,.365-.022*ne,-.109-.029*M.pressure);I.lerp(Q,M.hold)}if(A.air&&I.lerp(e==="l"?new wt(.11,.494,-.381):new wt(.213,.51,-.015),A.air),A.reach){let ne=A.handSide>0,Q=e==="l"?ne?new wt(.277,.451,-.47):new wt(-.121,.47,-.441):ne?new wt(.468,.398,-.149):new wt(.076,.3,-.138);I.lerp(Q,A.reach)}I.applyMatrix4(S);let W=N.clone().sub(E),G=J(W.length(),ei(a-l)+1e-5,a+l-1e-5);W.normalize();let O=I.sub(E);if(e==="r"){let ne=(.34*M.wash+.12*M.load)*(1-M.hold);ne&&O.lerp(new wt(.38,.08,-.92).applyQuaternion(y),ne);let Q=new wt(.56-.27*A.reach,.19+.14*A.reach,-.85).applyQuaternion(y);O.lerp(Q,.76*F(0,.37,A.reach));let be=.62*F(0,.52,M.hold)*F(.02,.61,M.across)*(1-A.reach);be&&O.lerp(new wt(.16,.18,-.962).applyQuaternion(y),be)}if(O.addScaledVector(W,-O.dot(W)).normalize(),V.active){let ne=P?.155*V.front+.071*V.catchUp+.048*V.split:.101*V.rear-.087*V.split-.043*V.catchUp;O.applyAxisAngle(W,ne)}let Z=(G*G+a*a-l*l)/(2*G),_e=E.clone().addScaledVector(W,Z),ye=Js(Math.max(0,a*a-Z*Z));if(o&&M.guard){let ne=Qn.clone().applyQuaternion(y),Q=M.room+Fn(o).sub(_e).dot(ne);ne.addScaledVector(W,-ne.dot(W));let be=ye*ne.length();if(be>1e-4&&ye*O.dot(ne)<Q){let he=J(Q/be,-1,.995),ve=ne.clone().cross(W).normalize(),Ae=ne.normalize().multiplyScalar(he).addScaledVector(ve,Js(1-he*he));O.lerp(Ae,M.guard).normalize()}}if(o&&A.handSide<0&&A.reach&&ye>.001){let ne=F(.22,.96,A.reach)*F(.28,.86,W.dot(Qn.clone().transformDirection(_)));if(ne){let Q=yn.clone().transformDirection(_),be=Q.dot(_e.clone().sub(new wt().setFromMatrixPosition(_)));Q.addScaledVector(W,-Q.dot(W));let he=J((.418-.032*M.pressure-be)/(ye*Q.length()),-.97,.97),ve=Q.clone().cross(W).normalize(),Ae=Q.normalize().multiplyScalar(he).addScaledVector(ve,Js(1-he*he));O.lerp(Ae,ne).normalize()}}let fe=_e.clone().addScaledVector(O,ye);if(A.reach||e==="r"){let ne=F(.01,.48,A.reach),Q=yn.clone().applyQuaternion(y),be=new wt().setFromMatrixPosition(S);if(ne){let Se=Fr(A,fe);Q.lerp(Se.normal,ne).normalize(),be.lerp(Se.point,ne)}let he=.196+.02*ne+(P?0:M.kneeLift),ve=Q.clone().addScaledVector(W,-Q.dot(W)),Ae=ve.length();if(Ae>1e-5&&ye>1e-4){ve.normalize();let Se=Math.min(.99999,(he-Q.dot(_e.clone().sub(be)))/(ye*Ae));if(O.dot(ve)<Se){let Fe=O.clone().addScaledVector(ve,-O.dot(ve)).normalize();fe.copy(_e).addScaledVector(Fe,ye*Js(1-Se*Se)).addScaledVector(ve,ye*Se)}}}f(t,i,fe),f(i,r,N),r.quaternion.copy(Ti(i).invert().multiply(k)),s.quaternion.copy(Ti(r).invert().multiply(U)),r.updateMatrixWorld(!0);let j=new ur().setFromRotationMatrix(_).invert();return p={hip:Fn(i).sub(E).normalize().applyQuaternion(j),lower:Fn(r).sub(Fn(i)).normalize().applyQuaternion(j),ankle:j.clone().multiply(k),toe:j.clone().multiply(U)},Fn(r).distanceTo(N)}return{snapshot:c,kneeLimit:h,seatOffset:d,solve:w}}function eT(n,e,t){let i=new In(1,1),r=Lt(Qn,-Math.PI*.5);function s(a,l,c,u,h,d){let f=new ct(i,t.children[0].material.clone());f.name="Contact_"+l,f.visible=!1,n.add(f);let p=e.getObjectByName(l),x=e.getObjectByName(c);return{side:a,base:p,tip:x,width:u,length:h,height:d,node:f}}let o=[s(0,"foot_r","ball_r",.213,.403,.073),s(-1,"hand_l","middle_01_l",.166,.177,.047),s(1,"hand_r","middle_01_r",.166,.177,.047)];return a=>{for(let{side:l,base:c,tip:u,width:h,length:d,height:f,node:p}of o){p.visible=!1;let x=!l&&a.push,m=x?a.push.planted&&a.push.lift<=0:a.shoe>=.4;if(!(l?a.fall||a.handSide===l&&a.reach>=.17:!a.fall&&m))continue;let w=x?F(.015,.39,-a.push.toe):0,b=Fn(c).lerp(Fn(u),l?.51:x?.62+.92*w:.45),{point:v,normal:T}=Fr(a,b),M=x?0:T.dot(b.sub(v))-f,S=1-F(.002,.124,M);if(S<.01)continue;p.visible=!0,p.material.opacity=.79*S;let y=1+.39*(1-S);p.scale.set(h*y,d*y*(1-.46*w),1),p.position.copy(n.worldToLocal(v.addScaledVector(T,.0035))),p.quaternion.setFromUnitVectors(yn,T.applyQuaternion(Ti(n).invert())).multiply(r)}}}function tT(n){let e=l=>n.getObjectByName(l),t=[],i=[],r=e("pelvis"),s=new wt,o=["l","r"].map(l=>["thigh","calf","upperarm","lowerarm","hand"].map(c=>e(c+"_"+l)));n.traverse(l=>{let c=l.morphTargetDictionary;c?.["Hip flex L"]>=0&&t.push([l.morphTargetInfluences,c["Hip flex L"],c["Hip flex R"]]),c?.["Elbow flex L"]>=0&&i.push([l.morphTargetInfluences,c["Elbow flex L"],c["Elbow flex R"]])});let a=(l,c)=>new wt().subVectors(new wt().setFromMatrixPosition(c.matrixWorld),new wt().setFromMatrixPosition(l.matrixWorld)).normalize();return l=>{if(!t.length&&!i.length)return;s.set(0,-1,0).transformDirection(r.matrixWorld);let c=l.push?.blend??0;for(let u=0;u<2;u++){let[h,d,f,p,x]=o[u],m=a(h,d).dot(s),g=a(f,p).dot(a(p,x)),w=Math.min(1,(1-F(.45,.975,m))*(.65+.35*c)*(1-(u===1?.902:.24)*l.tuck)+.185*c*F(.976,.65,m)),b=(1-F(-.47,.84,g))*(.93-.21*l.tuck);for(let v of t)v[0][v[1+u]]=w;for(let v of i)v[0][v[1+u]]=b}}}function nT(n){let e=[];return n.traverse(t=>{let i=t.morphTargetDictionary;i&&("Breath"in i||"Focus"in i)&&e.push([t.morphTargetInfluences,i.Breath,i.Focus])}),(t,i)=>{let r=t.time+(t.idleTime||0),s=t.push?.blend||0,o=F(4,33,t.speed),a=t.fall?F(.003,t.fall.touch+.05,t.fall.time):0,l=.5-.5*Mn(2.07*r+.26*Mn(.92*r)+.21),c=J(.065+.35*o+.22*i.load+.25*i.corner+.32*t.reach+.41*i.hold+.21*t.shoe+.13*s+.42*a,0,1),u=J(.06+l*(.54+.24*s-.21*i.hold)+.14*o+.3*i.regrip+.18*t.shoe-.26*a,0,1);for(let[h,d,f]of e)d!==void 0&&(h[d]=u),f!==void 0&&(h[f]=c)}}async function Ix(n,e){let t=await Ex(n,e),{group:i,athlete:r,board:s,lean:o,mixer:a,acts:l}=t,c=Object.fromEntries(["pelvis","spine_01","spine_02","spine_03","head","hair_l","hair_r","hair_back"].map(O=>[O,r.getObjectByName(O)]));for(let O of["front_l","front_r","back_l","back_r"]){let Z="flannel_"+O+"2";c[Z]=r.getObjectByName(Z)}let u=["l","r"].map(O=>Qw(r,O)),h=l.find(O=>O.getClip().name==="Tuck"),d=l.find(O=>O.getClip().name==="LowCarve"),f=r.getObjectByName("Root"),p=new kt;p.name="Оси • наклон";let x=new kt,m=new kt;i.add(p,x),p.add(o),x.add(m,t.shadow),m.add(s);let g=ex(r),w=Gg(r,i,o,M),b=Ug(r),v=nT(r),T=tT(r);function M(O){if(!O.kneeLimit)return;let Z=u[1].seatOffset(O,o);Z>0&&(c.pelvis.position.addScaledVector(Px,Z),c.pelvis.updateMatrixWorld(!0))}let S=eT(i,r,t.shadow),y=O=>(a.stopAllAction(),O.play(),a.setTime(0),i.updateMatrixWorld(!0),u.map(Z=>Z.snapshot())),_=r.getObjectByName("hand_r"),C=y(d),A=_.quaternion.clone(),E=y(h),P=_.quaternion.clone();a.stopAllAction(),d.play(),h.play();let N=Kg({group:i,platform:p,vehicle:x,tilt:m,board:s,shadow:t.shadow}),I=qg(s);function k(O,Z){let _e=c[O],ye=Ti(_e.parent).invert().multiply(Ti(r));_e.quaternion.premultiply(ye.clone().multiply(Z).multiply(ye.invert())),_e.updateMatrixWorld(!0)}let U=[];r.traverse(O=>{O.isBone&&U.push({bone:O,q:O.quaternion.clone(),p:O.position.clone()})});let V=0,W=null;function G(O){if(O.fall&&O.fall!==W){let te=O.fall;G({...O,fall:null,tuck:O.tuck,s:te.startS,l:te.startL,angle:te.angle,roll:te.roll,heading:te.heading}),W=te}let Z=Ce(O.s),_e=yt(Ce(O.s+.325),O.l+.325*Mn(O.angle)),ye=yt(Ce(O.s-.325),O.l-.325*Mn(O.angle)),fe=yt(Z,O.l+.098).sub(yt(Z,O.l-.098)).normalize(),j=yt(Ce(O.s+.325),O.l).sub(yt(Ce(O.s-.325),O.l)).normalize(),ne=fe.clone().cross(j).normalize(),Q=j.clone().cross(ne).normalize();i.position.copy(_e).lerp(ye,.5).addScaledVector(ne,24e-5),i.quaternion.setFromRotationMatrix(new tt().makeBasis(Q,ne,j.clone().negate())),i.rotateY(-O.angle);let be=N(O),he=O.tuck*O.tuck*(3-2*O.tuck)*(1-(O.push?.blend??0));d.setEffectiveWeight(1-he),h.setEffectiveWeight(he);for(let{bone:te,q:me,p:we}of U)te.quaternion.copy(me),te.position.copy(we);w.restore(),a.setTime(O.phase*1.6);for(let{bone:te,q:me,p:we}of U)me.copy(te.quaternion),we.copy(te.position);_.quaternion.slerpQuaternions(A,P,he);let ve=Jw(O,he);ve.deck=be;let{lateral:Ae,change:Se,steer:Fe,corner:Be,shoe:Ke,look:rt,release:De,slip:Ie,entry:We,regrip:Ze,pace:nt,load:X,wash:st,edge:Ye,feet:D,compact:R,nose:q,breath:ee}=ve,B=op(O);c.pelvis.position.z-=ve.shift+.023*nt,c.pelvis.position.x+=Ae*.31+.041*De+.026*Se+(.058-.68*Mn(O.roll))*Ke+.091*O.sway,c.pelvis.position.x+=Ye*(.025*X-.041*st),c.pelvis.position.y+=ve.height,c.pelvis.position.x+=.039*D.rear-.205*D.roll-.023*D.catchUp,c.pelvis.position.x-=.106*D.active*J(O.lean-O.bodyRoll,-.62,.62),c.pelvis.position.y-=(.018+.018*he)*D.force+.018*ei(D.catchUp)+.014*D.heave,c.pelvis.position.z-=.023*D.bias+.008*D.force+.007*D.spring,c.pelvis.position.z+=.049*he*F(.08,.72,-D.rear),c.pelvis.position.z-=ve.seat*(.012+.019*q)*(1-.59*Be),c.pelvis.position.x-=R*(.017-.011*D.front),i.updateMatrixWorld(!0);let ie=J(.148*De-(.53+.27*st)*O.sway-.39*rt-.16*Ae-.069*Fe-.052*Ye*X,-.57,.63),re=De*(.18-.109*nt-.16*Be+.12*Ke)-.039*he-.078*We+.041*Ie-.064*Ze+.029*O.loadPulse,K=.046*D.bias+.022*D.heave+.027*ei(D.catchUp),Y=R*(.091+.058*q)*(1-.56*Be),ue=R*(.154-.063*Be+.033*D.split);if(k("pelvis",Lt(Bl,-.533*Ae+.31*D.roll-.037*D.rear).multiply(Lt(yn,-.049*Se+.061*D.rear-.038*D.split)).multiply(Lt(Qn,-.61*Y))),ve.guard){let te=Pe(C[0].p.x,E[0].p.x,he);ve.kneeLimit=u[1].kneeLimit(C[1],E[1],he,ve,te),M(ve)}k("spine_01",Lt(Bl,-.323*Ae+.079*Se+.15*D.roll+.68*ue).multiply(Lt(yn,ie*.28-.036*D.lead)).multiply(Lt(Qn,re*.37-.31*K-.39*Y))),k("spine_02",Lt(yn,.36*ie-.067*D.lead).multiply(Lt(Bl,-.048*D.lead+.32*ue)).multiply(Lt(Qn,re*.36-.43*K+.013*ee))),k("spine_03",Lt(yn,.36*ie-.068*D.lead-.044*D.catchUp).multiply(Lt(Bl,.19*Ae+.058*Se+.069*Ye*st-.056*D.lead-.053*D.catchUp)).multiply(Lt(Qn,.27*re+.046*st-.26*K+.024*D.force)));for(let[te,me]of[["l",1],["r",-1]]){let we=O.stream,Le=O.flutter*(.043*Mn(1.63*we+.67*me)+.023*Mn(3.1*we+2.23*me)+.058*Mn(.73*we+1.12*me)),H=.062*O.flutter+Le,xe=.42*O.flowAngle-.117*Ae,se=.124+.132*he+.046*Be;k("flannel_back_"+te+"2",Lt(Qn,se-H).multiply(Lt(yn,xe*.57))),k("flannel_front_"+te+"2",Lt(Qn,-H*.38*(1-.56*he)).multiply(Lt(yn,xe*.25)))}w.update(O,ve),v(O,ve);let de=B.flow*(1-F(0,.36,O.fall?.time||0));for(let[te,me]of[["l",-1],["back",0],["r",1]]){let we=B.stream-.28*(1-ei(me))+.37*me,Le=.049*Mn(we*2.35+me*1.97)+.021*Mn(3.21*we-1.6*me),H=.62+.38*(1-ei(me)),xe=.43*B.yaw+.11*st*Ye+Le,se=H*(-.126+.054*Mn(1.21*we)+Le);k("hair_"+te,Lt(yn,xe*de).multiply(Lt(Qn,se*de)))}g(O,B),f.updateMatrixWorld(!0);let pe=Ti(o);for(let te=0;te<u.length;te++){let me=u[te].solve(C[te],E[te],he,ve,o.matrixWorld,pe,i.matrixWorld,O.shoe,O);O.fall||(V=Math.max(V,me))}return T(O),S(O),{head:Fn(c.head).toArray(),hip:Fn(c.pelvis).toArray(),footMm:V*1e3,blend:he,wheelAngle:O.wheels[0],root:i.position}}return{group:i,place:G,board:s,setOutfit:b,setDeck:I}}var Lx=z,{sin:Qs,cos:Dx,atan2:Eh,exp:iT}=Math,Nx=[[2.91,-.26,1.31,41,10.6,"Погоня",.7,.226,17.8],[3.39,-1.62,1.56,39,10.7,"Панорама",.58,.22,14.4],[2.37,.31,.818,39,3.8,"У колёс",.52,.244,17.7],[0,0,1.16,62,7.8,"Шлем",0,0,12]],Ch=Nx.map(n=>n[5]),rT=(n,e,t,i)=>n+(e-n)*(1-iT(-i*t));function Fx(n){let e=0,t=0,i=0,r=0,s=0,o=0,a=0,l=0,c=0,u=0,h=0,d=0,f=0,p=0,x=0,m=0,g=0,w=0,b=0,v=0,T=0,M=0,S=!1,y=new Lx,_=new Lx;function C(E,P,N=!1){N&&(S=E.push?.phase==="ready");let I=(he,ve,Ae)=>N?ve:rT(he,ve,Ae,P),k=E.heading+Eh(E.v,Math.max(1.5,E.u));e=I(e,k,7.3),o=I(o,F(E.race?4:6,E.race?27.7:26.8,E.speed),4.4),h=I(h,E.push?.blend??0,4.7);let U=Ce(E.s+5.8+6*o),V=J(U.a-e,-.34,.34),W=Ce(E.s),G=Ce(E.s+4+.31*E.speed),O=Ce(E.s+7+.84*E.speed),Z=J(.42*(G.a-W.a)+.58*(O.a-W.a),-.4,.4),_e=J(.8*Z+.2*V,-.32,.32);v=I(v,Math.tanh(5.4*_e)*F(.25,7,E.speed),4.8),T=I(T,J(.32*Z+.108*V+.046*E.steerIntent,-.196,.196),5.9),M=I(M,J(E.bodyRoll*1.04,-.58,.58),7.1),t=I(t,J(.224*V+.056*E.lean,-.094,.094),6.3),i=I(i,J(-E.ay*.049-.29*E.sway,-.34,.34),4.9),r=I(r,or(E.s),4.4),a=I(a,J(.038*E.lean+.064*V,-.047,.047),5.4),l=I(l,E.tuck*(.42+.58*o),6.1),c=I(c,J(E.loadPulse,-.72,.35),5.2),u=I(u,J(E.regrip+.52*E.check,0,1),10);let ye=E.fall?0:(E.slideHold||0)*F(.14,.81,Math.abs(E.slideAngle||0));m=I(m,ye,ye>m?7.2:5.7),g=I(g,ye*Math.sign(E.slideAngle||0),5.4);let fe=E.race&&!E.fall?F(4,14,E.speed):0,j=fe*F(.32,.98,E.grip||0);d=I(d,fe*J(.42*E.steerIntent+.58*E.bodyRoll,-1,1),5.6),f=I(f,fe*(E.wash||0),10.7),p=I(p,J(.058*j+.024*f-.027*fe*E.brake,0,.082),7.4),x=I(x,fe*F(13,24,E.speed)*(.43+.57*E.tuck),4.1);let ne=E.fall?0:F(2,12,E.speed);b=I(b,ne*J(E.rollRate||0,-1.7,1.7),7.6),w=I(w,ne*J((E.trucks?.drop||0)*6+(E.trucks?.heave||0)*.32,-.018,.018),12);let Q=.006*Qs(E.distance*1.12)+.0034*Qs(E.distance*2.35+1.6)+.005*Qs(E.time*6.2),be=f*(.0054*Qs(E.distance*2.7)+.0097*Qs(E.distance*4.4+.28));s=I(s,Q*F(1,11,E.speed)+be,19)}function A(E,P){P===3&&E.fall&&(P=0);let[N,I,k,U,V,,W,G,O]=Nx[P],Z=Ce(E.s),_e=yt(Z,E.l);y.set(Qs(e),0,-Dx(e)),_.set(Dx(e),0,Qs(e));let ye=P===2,fe=P===1;if(P===3){let pe=.196+.264*l-.16*m,te=1.27+.411*h+.285*E.air+.13*E.shoe-.222*l-.22*E.reach-.2*m-.076*u+.58*s-.027*x-.42*w;return n.position.copy(_e).addScaledVector(_,.63*M-.045).addScaledVector(y,pe),n.position.y+=te-r*pe,n.rotation.set(-Math.atan(r)-.041+.029*l-.017*u+.086*s,-e-T,-.076*M+.28*a,"YXZ"),n.fov=(U+O*o+1.6*u)*J(1.25/n.aspect,1,1.52),n.updateProjectionMatrix(),n.updateMatrixWorld(!0),{pan:0,dist:1.04,helmet:!0}}let j=E.fall?F(0,.54,E.fall.time):0,ne=E.air*(1-j),Q=o*(1-.5*ne)*(1-.83*j),be=l*(1-j),he=h*(1-j),ve=(1-he)*(1-m)*(1-j)*(.48*Q+.52*be),Ae=F(.072,.215,r),Se=!ye&&!fe,Fe=Se&&S?(1-F(0,2.42,E.time))*(1-j):0,Be=Se?(1-j)*(1-.49*m):0,Ke=Se?m*F(.095,.255,r):0,rt=N+.52*ne+.92*j-W*Q-(ye?.08:.148)*be+.066*c+.048*u+(ye?.39:.15)*E.shoe+(ye?.63:.26)*he-.071*x+.104*f+(ye?.2:.108)*m-(ye?.23:fe?.06:.235)*ve+(fe?.99+.31*Q:0)+Be*(.4+.1*be+.13*Q)-.06*Ke,De=I+i*(fe?1.32:Se?.18:.92)+.14*E.gesture*(1-j)+(ye?.53:0)*he-.087*d-.074*f*Math.sign(E.sway)*F(.025,.18,Math.abs(E.sway))+(fe?.16:.26)*g-I*(fe?.08:.46)*m-.043*b+Be*(-.87-.14*be-.14*he+.091*v)-.51*Ke+1.07*Fe,Ie=Ce(E.s-rt),We=_e.x-y.x*rt-Ie.x,Ze=_e.z-y.z*rt-Ie.z,nt=We*Ie.co+Ze*Ie.si,X=J(De,-3.61-nt,3.57-nt),st=Se?F(.035,.83,X-De):0,Ye=J(1.305/n.aspect,1,1.62);n.position.copy(_e).addScaledVector(_,X).addScaledVector(y,-rt),n.position.y+=k+.34*r+s-G*Q+ne*(ye?.48:.31)-j*(ye?.024:.214)-(ye?.059:.145)*be+.042*c-.028*u+.145*E.shoe+(ye?.26:.03)*he-(ye?.45:1)*(p+.039*x)-w*(ye?1.12:.45)+(ye?.102*Ae:fe?0:-.072*ve)+(fe?.54+.158*Q:Be*(.358+.112*be+.131*Q+.335*m))+.39*st+(Se?.45*m:0)+.35*Ke;let D=Se?e-Eh(X*.24,rt)+t*.8+.038*v+.013*d-.009-.112*Fe:e-Eh(X,rt)+t*(ye?.68:1)-(ye?.017:.034)+he*(ye?.225:-.093)+.019*d,R=V+j*.38-(ye?.24:1.55)*ne-.92*Q-(ye?1.75:1.26)*be-.73*E.shoe+.43*u-1.42*he+(ye?6.48*Ae+1.04*ve:fe?0:1.43*ve+.52*Ae)+(fe?4.7+1.24*Q:Be*(1.1+1.07*be+2.65*Q+1.32*Ae))+(Se?4.83:.4)*m+6.6*st+4*Ke,q=n.position,ee=(q.x-Ie.x)*Ie.si-(q.z-Ie.z)*Ie.co,B=Ce(Ie.s+ee/Math.max(.7,1-Ie.k*(nt+X))),ie=(q.x-B.x)*B.co+(q.z-B.z)*B.si,re=q.y-gi(B,ie),Y=(ye?.215:fe?.53:.42)+j*(ye?.14:.18)-re,ue=Y>=.14?Y:Y<=-.14?0:(Y+.14)**2/.56;q.y+=ue;let de=Eh(ue,rt)*(.61+.23*j);return n.rotation.set(-Vn.degToRad(R)-de+s*.061+.24*p,-D,(a+.018*d)*(fe?.44:ye?.68:1)*(1-j),"YXZ"),n.fov=(U+O*Q+ne*(ye?12.4:7)+3.1*j+1.6*E.reach+2.35*E.shoe+2.2*be+.84*u+(ye?8.3:2.4)*he+1.38*x+.7*f+1.25*m+(Se?4.05-2.6*Q:fe?2:0))*Ye,n.updateProjectionMatrix(),n.updateMatrixWorld(!0),{pan:J(-X/rt,-.55,.55),dist:n.position.distanceTo(_e)}}return{tick:C,view:A}}var{abs:sT,min:kx,max:Rh}=Math,Yp=z,Ux=He,da=(n,e,t,i,r)=>F(e,t,n)*(1-F(i,r,n));function zl(n){return da(n,249,343,391,458)+da(n,518,560,674,757)+da(n,1115,1190,1360,1530)+da(n,1582,1630,1710,1810)+da(n,2420,2570,2663,2820)+da(n,3041,3180,3420,3520)}function Zp(n,e){let t=n.s,i=Math.sign(e),r=sT(e),s=kx(r,8)+5*(1-Math.exp(-Rh(0,r-8)*.2)),o=n.x+i*(s*n.co+r-s),a=n.z+i*s*n.si,l=Rh(0,r-fn),c=gi(n,i*kx(fn,r))-.026;if(l<.015)return new Yp(o,c,a);let u=.125*qe(t*.78+7,e*1.63)+.25*qe(t*.38,e*.62),h=Pr(.05*t,.077*e),d=Pr(o*.014-8.1,a*.021+1.3),f=F(.31,2.1,l),p=c-.049*F(.08,.51,l)+u*F(.39,2.15,l);if(i<0){let x=.44+.24*F(3,14,l)+.18*qe(.028*t,4.2);p-=Rh(0,l-1.11)*x*F(.96,4.6,l),p+=f*(.81*h+.67*qe(.056*t,9.3)+l*(.21*d+.047*h)),p-=F(109,147,r)*48}else{let x=zl(t),m=.31+.23*F(6,41,l)+.115*qe(.033*t,.516);p+=m*Rh(0,l-.45)*f;let g=4.49+.54*h,w=8.93+1.08*qe(.058*t,13),b=.56*F(g,w,r)+.44*J((r-g)/(w-g),0,1);if(p+=x*(7.74+1.79*qe(.073*t,4)+2.82*h)*b*(1-F(16,54,r)),p+=f*(1.17*h+l*(.19*d+.096*h))+.32*F(.41,2,l)*qe(t*.19,e*.36),r>29){let v=F(29,86,r),T=2.68*Pr(o*.039+a*.024,a*.063-o*.041)+.56*qe(o*.18,a*.107);p+=v*(Sh(o,a)-p+3.29*(1-v)*T)}}return new Yp(o,p,a)}function Ox(n){return{rock:tn(new zt({map:n.limestone,vertexColors:!0,side:Mt,roughness:.93,normalMap:n.stoneN,normalScale:new lt(.29,.29)}),"limestonePosts",{vein:ua},`
     float dust=texture2D(vein,loc.xz*.036-vec2(.042,.021)*loc.y).r;
     diffuseColor.rgb*=mix(vec3(.79,.71,.62),vec3(.89,.86,.814),dust);
     diffuseColor.rgb*=.71+.56*dust;
   `,"","reflectedLight.directSpecular*=.20;")}}function oT(n,e,t){if(zl(n+16)<.018&&zl(n)<.018&&zl(e)<.018)return;let{rand:i,rng:r}=It(n,44221),{rand:s}=It(n,44722);function o(l,c,u,h,d,f){let p=i(-.154,.154),x=i(-.22,.19),m=i(.77,1.14)*(.86+.235*qe(.073*l,3.8)),g=new Ux(.691,.739,.807).multiplyScalar(m),w=[[i(.08,.27),i(-.067,.095)],[-.012,i(.19,.53)],[i(.007,.21),i(.74,.97)],[i(.29,.64),i(.94,1.09)],[i(.76,.985),i(.82,1.02)],[i(.94,1.06),i(.32,.68)],[i(.736,.949),i(.012,.19)],[i(.32,.52),i(-.14,.015)]];function b(C,A){let E=C+f*(A-.5),P=l+(E-.5)*c,N=Ce(P),I=J(u+h*(A+p*(C-.5)),4.69,9.92),k=Zp(N,I),U=qe(P*.39,I*1.41),V=.71+.27*U+.14*qe(.1*P,4.7),W=J(d*V+h*x*(C-.5)+.179*i(-1,1),-.034,I-4.47),G=J(1.055-.296*(1-A)+.089*U,.46,1.19),O=(j,ne,Q)=>{let be=k.clone();return be.x-=j*N.co,be.z-=j*N.si,be.y+=ne,{p:be,s:P,d:I-j,c:g.clone().multiplyScalar(G*Q)}},Z=i(-.054,.084),_e=O(-.5,-.51,.49),ye=O(W*s(.54,.91)-.047,Z+(A-.55)*s(.1,.51),.83+U*.17),fe=(C-.51)*c*s(.024,.219);return ye.p.x+=N.si*fe,ye.p.z-=N.co*fe,ye.s+=fe,[O(W,Z,1),ye,_e]}let v=w.map(([C,A])=>b(C,A)),T=b(.51,.505)[0],M=(C,A,E,P)=>t.add(C.p,A*.173+C.p.y*.024,E*.182+C.s*.012,C.c.clone().multiplyScalar(P)),S=C=>M(C,C.s,C.p.y-.072*C.d,1),y=S(T),_=v.map(C=>S(C[0]));for(let C=0;C<v.length;C++){let A=(C+1)%v.length;t.idx.push(y,_[C],_[A]);let[E,P,N]=v[C],[I,k,U]=v[A],V=Math.abs(E.s-I.s)>Math.abs(E.p.y-I.p.y)*.86,W=V?C===2||C===3?1.18:.57:i(.7,1.01),G=O=>M(O,V?O.s:O.d,V?O.d:O.p.y,W);t.face(S(E),S(P),S(k),S(I)),t.face(G(P),G(N),G(U),G(k))}}let a=qe(.034*n,41.07);for(let l=0;l<3;l++)for(let c=n;c<e;){let u=i(1.36,5.77)*(l===0?.77:1.13),h=c+u*.5;c+=u*i(.63,.99);let d=zl(h);if(d<.146||r()<.1+.22*(1-d))continue;let f=4.94+l*1.23+i(-.35,.39)+.22*qe(.123*h,5.08),p=i(.94,2.1)*(.68+.48*F(.24,.74,d)),x=(.299+l*.181)*i(.37,1.43)*F(.061,.61,d),m=i(-.21,.23)+.32*a;o(h,u,f,p,x,m)}}function Bx(n,e,t,i,r=!0){let s=new t,{rand:o,rng:a}=It(n,1225);r&&oT(n,e,s);for(let l=n;l<e;l+=8){let c=Ce(l+.645),u=yt(c,-4.075-o(0,.14)),h=o(.49,.65),d=o(.68,1.27),f=o(.139,.176),p=o(.166,.233),x=o(-.061,.024),m=o(-.015,.009),g=a(),w=a(),b=[[-1,-.7],[-.67,-1],[.67,-1],[1,-.67],[1,.7],[.72,1],[-.72,1],[-1,.7]];for(let[v,T,M]of[[-.27,1.43,.27],[.085,1.21,.66],[h-.038,.93,1],[h,.765,1.23]]){let S=new Ux(.92,.9,.91).multiplyScalar(M*d);for(let y=0;y<=b.length;y++){let[_,C]=b[y%8],A=_*f*T+x*v,E=C*p*T+m*v,P=new Yp(u.x+A*c.co-E*c.si,u.y+v+.014*_+.005*C,u.z+A*c.si+E*c.co),N=s.add(P,g+y*.066+A*.11,w+v*.56+E*.071,S);y&&v>0&&s.link(N,9),v===h&&y>1&&y<b.length&&s.idx.push(N-y,N-1,N)}}}return s.bake(i,"Камни у обрыва",!0)}var{sin:zx,cos:Vx,abs:aT,min:jp,max:aR}=Math,lT=[[.003,.498,.514,.81,.25],[.512,.973,.514,.99,.729],[.005,.496,.033,.401,.253],[.52,.995,.033,.463,.729]];function $p(n,e){return .55*qe(n*.061+4.3,e*.136)+.29*qe(n*.167+e*.22,e*.19+2.7)+.16*qe(n*.83,e*.56)}function Gx(n,e){let t=new zt({map:n.forbs,vertexColors:!0,roughness:1,alphaTest:.232,alphaToCoverage:!0,side:Mt}),i=tn(t,"meadow",{},"",`
   vec3 crown=mat3(viewMatrix)*vec3(0.,1.,0.);
   normal=normalize(.27*normal+.84*crown);
 `,`
   reflectedLight.directDiffuse*=.616;
   reflectedLight.directSpecular*=.013;
   reflectedLight.indirectSpecular*=.09;
   reflectedLight.indirectDiffuse+=diffuseColor.rgb*vec3(.113,.079,.04)*exposurePool*sunPass;
 `),r=i.onBeforeCompile;return i.onBeforeCompile=s=>{r(s),s.uniforms.windSeconds=e,s.vertexShader=`attribute vec2 shoot; uniform float windSeconds;
`+s.vertexShader.replace("#include <begin_vertex>",`
       #include <begin_vertex>
       vec3 ray=position-cameraPosition;
       float d2=dot(ray,ray);
       float gust=sin(.31*position.x-.18*position.z+.24*position.y-1.83*windSeconds);
       float ripple=sin(.92*position.x-.62*position.z-3.78*windSeconds);
       float freeTip=shoot.x*(1.-smoothstep(256.,2916.,d2));
       transformed.xz+=freeTip*vec2(.058*gust+.022*ripple,.022*gust-.011*ripple);
       transformed.y-=freeTip*.008*(gust+ripple);
       transformed.y-=shoot.y*smoothstep(3600.,12100.,d2);
     `)},i}function*Hx(n,e,t,i){let{rand:r,rng:s}=It(n,52103),o=2772,a=o*8,l=new Float32Array(a*3),c=new Float32Array(a*2),u=new Uint8Array(a*3),h=new Float32Array(a*2),d=new Int8Array(a*3),f=new Uint16Array(o*12),p=0,x=0;function m(b,v,T,M,S){if(p>=a||b<n||b>=e)return;let y=aT(v)-fn;if(y<.42||y>34)return;let _=t(b,v),C=t(b,v+Math.sign(v)*.24),A=t(b+.25<=e?b+.25:b-.25,v),E=Math.hypot((C.y-_.y)*4.17,(A.y-_.y)*4);if(E>1.16||E>.78&&s()<.65)return;let[P,N,I,k,U]=lT[T],V=T===2,W=M*(T===0?.355:T===1?.572:V?.51:.34)*(.38+.62*F(.39,1.73,y))*(1-.33*F(.53,1.14,E));if(W<.104)return;let G=W*r(.88,1.28)*(T===0?1.67:V?1.57:T===1?.91:1.04),O=r(0,Math.PI),Z=r(-.16,.16)*W,_e=r(-.16,.16)*W,ye=r(-.13,.14),fe=S*r(.78,1.16)*(T===1?1.08:V?1.02:1),j=fe*(.94+ye),ne=fe*(.978-ye*.29),Q=fe*(.86-ye*.26);_.y-=W*r(.08,.16)+.01;for(let be=0;be<2;be++){let he=O+be*r(1.17,1.91),ve=Vx(he),Ae=zx(he),Se=W*(be?r(.71,1.06):1),Fe=s()<.5,Be=G*(be?r(.72,1.02):1),Ke=r(-.08,.08)*W,rt=p,De=r(-.17,.17)*W,Ie=r(-.07,.07)*W;for(let We=0;We<4;We++){let Ze=We>>1,nt=We&1,X=!!nt!==Fe?N:P,st=Be*(X-U)/(N-P)*(Fe?-1:1),Ye=Ze?1.04:.86,D=Ze*(Ke+(nt?1:-1)*Ie);l[p*3]=_.x+st*ve*Ye-Ae*D+Ze*(Z+De*ve),l[p*3+1]=_.y+Ze*Se,l[p*3+2]=_.z+st*Ae*Ye+ve*D+Ze*(_e+De*Ae),d[p*3]=Math.round(-Ae*127),d[p*3+2]=Math.round(ve*127),c[2*p]=X,c[2*p+1]=Ze?k:I;let R=Ze?255:T===1?101:77;u[p*3]=jp(255,j*R),u[p*3+1]=jp(255,ne*R),u[p*3+2]=jp(255,Q*R),h[2*p]=Ze*Se*(V?.24:T===1?1.25:.81),h[2*p+1]=W*1.36,p++}f[x++]=rt,f[x++]=rt+1,f[x++]=rt+2,f[x++]=rt+2,f[x++]=rt+1,f[x++]=rt+3}}for(let b=0;b<538&&p<a;b++){b%13===0&&(yield);let v=r(n,e),T=s()<.59?1:-1,M=.77+29*s()**1.87,S=T*(fn+M),y=$p(v,S),_=qe(.127*v+41,.193*S);if(s()<.18-.37*y)continue;let C=s()<.075&&M<9?3:y>.22&&M>2.6&&_>-.15?2:_+y*.47<-.18?1:0,A=r(.38,1.46)*(C===2?1.56:1),E=C===3?r(2,5):r(3,8.4)+y*2.7,P=r(.65,1.41)*J(.95+.38*y+.19*F(2,21,M),.63,1.46),N=r(.82,1.12)*(1-.28*F(11,33,M));for(let I=0;I<E;I++){let k=A*Math.sqrt(I/E),U=r(0,6.283),V=I>0&&s()<.22?+(s()<.39):C;m(v+Vx(U)*k,S+zx(U)*k*.71,V,P*r(.56,1.21),N)}}for(let b=0;b<123;b++){b%13===0&&(yield);let v=r(n,e),T=s()<.57?1:-1,M=.75+3.45*s()**1.6,S=qe(.19*v+.42*M,T*2.7+.66*M);if(S<-.38)continue;let y=r(.24,1.19),_=r(.37,.95)*(.95+.22*S);for(let C=0;C<5;C++){let A=T*(fn+M+r(-.38,.38));m(v+y*r(-1,1),A,s()<.63?1:0,_*r(.69,1.25),r(.78,1.04))}}if(!p)return;let g=new St;for(let[b,v,T]of[["position",l,3],["color",u,3],["normal",d,3],["uv",c,2],["shoot",h,2]])g.setAttribute(b,new at(v.subarray(0,p*T),T,v===d||v===u));g.setIndex(new at(f.subarray(0,x),1)),g.computeBoundingSphere();let w=new ct(g,i);return w.name="Альпийский луг",w.receiveShadow=w.castShadow=!0,w}var{sin:yi,cos:Ur,abs:pa,min:Ih,max:Hi}=Math,ti=z,to=He,Wx=[[31,25,5.6],[35,24,6.1],[36,20,7.8],[40,24,7.8,1],[46,18,8.5],[53,14.4,8.6],[58,17.4,7],[64,9.1,10.4],[68,23,11],[81,8,7.3],[84,14,9.3,1],[87,19,13.7],[95,16,10.4],[33,-24,6.3],[47,-21,7.4],[54,-23,8.7],[101,-19,7.5],[108,-22,5.9,1],[117,21,9],[121,17,13],[148,10,10],[151,16,13.6],[156,21,10,1],[165,19,9.1],[178,-16,8.2],[182,-19,9.1],[187,-23,10,1],[202,16,8.7],[205,21,12],[211,11,8.8],[232,18,8.3],[240,24,11.3],[246,-18,8.2],[251,-16,7.9],[263,8,10.7],[269,13,7.8,1],[278,17,10.4],[300,22,12.9],[307,17,11.2],[311,21,9.8]],cT=[[31,-21,7,9],[43,-19,8,11],[53,-23,10,12],[71,-18,9,10],[88,-21,11,9],[105,-18,10,12],[123,-19,11,9],[139,-16,10,14],[146,-22,13,9],[176,-16,10,12],[189,-21,11,10],[212,-20,13,11],[222,-15,9,8],[246,-17,9,12],[258,-23,13,9],[287,-22,12,10],[302,-15,10,9],[38,20,6,6],[51,17,7,7],[79,16,8,5],[95,21,9,7],[119,18,8,9],[148,13,8,9],[162,20,11,8],[182,17,8,5],[202,20,9,11],[211,11,8,8],[227,19,10,13],[238,17,8,14],[261,12,9,9],[273,18,9,10],[281,22,10,7],[299,22,11,16],[309,16,9,12],[320,23,11,8],[361,-14,11,9],[443,-18,13,10],[555,-17,11,12],[678,-20,14,9],[753,-19,10,8],[823,19,9,10],[890,-15,11,13],[1004,17,10,12],[1091,-18,10,10],[1150,18,9,9],[1210,-14,11,9],[1543,-13,11,9],[1810,17,10,6],[1933,-19,12,10],[2103,15,9,8],[2342,-16,10,9],[2472,-19,13,13],[3174,18,10,10],[3426,-17,12,8],[3501,15,9,12],[3575,-16,11,10],[3743,-18,11,10],[3789,-15,10,9],[3800,19,10,12],[3865,16,11,9],[3969,-16,10,8],[4115,17,8,6]];function uT(n,e,t){for(let[i,r,s,o]of cT){let{rng:a,rand:l}=It(i,7116),c=l(0,2*mi);for(let u=0;u<o;u++){let h=c+2.4*u+l(-.48,.48),d=l(.23,1.08),f=i+yi(h)*d*(5+.53*o),p=r+Ur(h)*d*(4+.18*o);if(Math.abs(p)>25.9||Math.abs(p)<7.8||e(f,p,4.4)||!t(f,p))continue;let x=Ce(f),m=s*l(.52,1.06);if(p<0){let g=x.y-gn(x,p).y,w=f<115?l(.07,1.82):l(.65,3.8);m=J(.53*m+.47*(g+w),3.7,Math.min(14.2,g+w+.55)),m*=.89+.11*F(46,86,f)}n([f,p,m,a()<.21,!0])}}}function hT(){let n=[],e=new Map;function t(l){let c=Math.floor(l[0]/4);e.has(c)||e.set(c,[]),e.get(c).push(l),n.push(l)}function i(l,c,u){let h=Math.floor(l/4);for(let d=h-1;d<=h+1;d++){let f=e.get(d);if(f&&f.some(([p,x])=>(p-l)**2+(x-c)**2<u))return!0}return!1}Wx.forEach(t);function r(l,c,u,h,d,f,p=25.8){let{rng:x,rand:m}=It(l,58841+u);for(let g=l+m(0,h*.6);g<c;g+=m(.68,1.48)*h){let w=Math.round(m(.55,1.4)*d),b=m(f,p),v=m(9.4,16.3),T=x()<.17;for(let M=0;M<w;M++){let S=g+m(-2.2,2.2)+M*m(1.6,4.2),y=u*J(b+m(-8.1,7.4),f+m(0,1.8),p-m(0,1.8)),_=v*(M?m(.46,1.06):1);i(S,y,15)||t([S,y,_,x()<(T?.64:.13)])}}}for(let[l,c]of[[350,685],[2487,3143]])r(l,c,1,16,4.7,5.6),r(l,c,-1,23,3.8,6.1);for(let[l,c]of[[1192,1773],[3156,3467]])r(l,c,1,32,4,6.8),r(l,c,-1,55,2.5,10);for(let[l,c]of[[703,1170],[1787,2166],[2198,2450],[3494,4215]])r(l,c,1,62,3.3,8.4),r(l,c,-1,106,2.6,16.6);function s(l,c){let u=Ce(l),h=gn(u,c),d=gn(Ce(l+.24),c),f=gn(u,c+.24),p=d.sub(h).cross(f.sub(h));return p.y*p.y>.31*p.lengthSq()}function o(l,c){if(s(l,c))return c;for(let u=1;u<=8;u++)for(let h of[1,-1]){let d=c+Math.sign(c)*h*u*2.33;if(!(d*Math.sign(c)<5.6||Math.abs(d)>26)&&!i(l,d,12)&&s(l,d))return d}return c}for(let l=Wx.length;l<n.length;l++)n[l][1]=o(n[l][0],n[l][1]);uT(t,i,s),n.sort((l,c)=>l[0]-c[0]);let a=n.map(([l,c])=>gn(Ce(l),c));for(let l=0,c=0;l<n.length;l++){let u=n[l],h=a[l],d=u[0],f=u[2],p=0,x=0,m=0;for(;n[c][0]<d-11;)c++;for(let w=c;w<n.length&&n[w][0]<=d+11;w++){if(l===w)continue;let b=a[w],v=b.x-h.x,T=b.z-h.z,M=n[w][2],S=Math.hypot(v,T),y=2.2+.22*(f+M);if(S>y||S<.01)continue;let _=(1-F(1.1,y,S))*F(.23,.89,(b.y+M-h.y)/f);p+=_*v/S,x+=_*T/S,m+=_}let g=1/Hi(1,Math.hypot(p,x));Jp.set(u,{soil:h,foot:h,x:p*g,z:x*g,shade:1-1/(1+m),gx:0,gz:0})}return n}var dT,Jp=new WeakMap;function Yx(){return dT??=hT()}function fT(n,e,t,i,r){let s=t*r,o=(Math.floor(i)+(r<0?1:.5))*t,a=o+t*.5,l=r>0?i%1:1-i%1,c=n.soil.x,u=Pe(e[o],e[o+s],l);for(let h=o+3;h<a;h+=3){let d=Pe(e[h],e[h+s],l);if(r*(d-c)>=0){let f=J((c-u)/(d-u),0,1),p=new ti().fromArray(e,h-3),x=new ti().fromArray(e,l>f?h-3+s:h).sub(p),m=new ti().fromArray(e,h+s).sub(p);n.foot=p.addScaledVector(x,pa(l-f)).addScaledVector(m,Ih(l,f));let g=x.cross(m),w=-Math.sign(g.y)/Hi(1e-6,pa(g.y),.56*Math.hypot(g.x,g.z));n.gx=g.x*w,n.gz=g.z*w;return}u=d}}function Zx(n,e,t=65){let{p:i,c:r}=n,s=i.length/t,o=(t-1)/32;for(let a of Yx()){let l=a[0];if(l<e-11)continue;if(l>e+43)break;let c=Math.sign(a[1]),u=a[2],h=a[3],d=Jp.get(a),f=d.soil;l>=e&&l<e+32&&fT(d,i,s,(l-e)*o,c);let p=1.28+.17*u,x=1/(p*p),m=.34*u+.7,g=Hi(p,m),w=Hi(0,Math.ceil((l-e-11)*o)),b=Ih(t-1,Math.floor((l-e+11)*o)),v=1/(.53+.071*u)**2;for(let T=w;T<=b;T++){let M=T*s+(c>0?s*.5:0),S=M+s*.5;for(let y=M;y<S;y+=3){let _=i[y]-f.x;if(c*_<-g)continue;if(c*_>g)break;let C=i[y+1]-f.y,A=i[y+2]-f.z,E=_*_+.38*C*C+A*A;if(E>=g*g)continue;let P=_*Nn.z-A*Nn.x,N=Hi(0,-_*Nn.x-A*Nn.z),I=Hi(0,1-E/(m*m)-1.9*P*P*x)*Ih(1,N),k=Hi(0,1-E*x),U=Hi(0,1-E*v),W=(.84+.16*yi(2.6*_+1.9*A+l)*yi(2.8*A-1.6*_))*k*k,G=.48*U*U+.32*W+.31*I*I;r[y]*=1-G-(h?.11:.026)*W,r[y+1]*=1-.94*G-(h?.043:.119)*W,r[y+2]*=1-.76*G-.136*W}}}}function Xx(n,e){let t=n.onBeforeCompile;return n.onBeforeCompile=i=>{t.call(n,i),i.uniforms.larchTime=e,i.vertexShader=`uniform float larchTime; attribute float flex;
`+i.vertexShader.replace("#include <begin_vertex>",`
     #include <begin_vertex>
     float ridge=dot(position.xz,vec2(.31,-.18))+.24*position.y;
     float gust=sin(ridge-1.83*larchTime);
     float ripple=sin(3.21*ridge+position.y*1.1-4.9*larchTime);
     transformed+=flex*vec3(.76*gust+.16*ripple,.27*ripple-.13*gust,.43*gust-.08*ripple);
   `)},n}var Kx=`
   float ahead=cameraPosition.z-loc.z;
   if(ahead>125.){
      float cover=smoothstep(125.,164.,ahead);
      float dither=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
      if(dither<cover)discard;
   }
`;function jx(n,e){let t=tn(new zt({map:n.stone,normalMap:n.stoneN,normalScale:new lt(.78,.32),vertexColors:!0,roughness:.97,side:Mt}),"larchBark",{},Kx+`
    // Wide splits survive mip filtering at speed. Suppress the small
    // ridges as soon as the stem spans only a few pixels.
    float barkRing=vMapUv.x*31.416+.51*sin(9.*vMapUv.y+18.85*vMapUv.x);
    float split=abs(sin(barkRing+.77*sin(12.566*vMapUv.x+2.6*vMapUv.y)));
    diffuseColor.rgb*=.99-.55*(1.-smoothstep(.03,.54,split))*(1.-smoothstep(.46,2.,fwidth(barkRing)));
 `,"","reflectedLight.directSpecular*=.073;"),i={map:n.needles,alphaTest:.35,side:Mt},r=tn(new zt({...i,vertexColors:!0,roughness:.96,alphaToCoverage:!0}),"larchSprays",{},Kx+`
   // Keep the coverage of thin sprays as the atlas mips average them
   // with transparent texels. Empty regions stay below the cutoff.
   float air=smoothstep(27.,136.,vViewPosition.z);
   diffuseColor.rgb*=1.+.61*air*(1.-diffuseColor.a);
   diffuseColor.a+=.207*air;
   float luma=dot(diffuseColor.rgb,vec3(.22,.71,.07));
   if(vMapUv.y<.46)diffuseColor.rgb=mix(diffuseColor.rgb,luma*vec3(.64,.94,.85),.41);
   else diffuseColor.rgb=mix(diffuseColor.rgb,luma*vec3(.92,.97,1.14),.089);
 `,`
   // The normal belongs to the whole tuft. A moving eye crossing a
   // two-sided spray must not swap the sunlit and shaded halves.
   normal*=faceDirection;
 `,`
   float back=max(0.,dot(-normalize(vViewPosition),mat3(viewMatrix)*coastKey));
   float sun=exposurePool*(.13+.87*sunPass);
   reflectedLight.directSpecular*=.024;
   reflectedLight.directDiffuse*=.78-.32*air;
   reflectedLight.indirectDiffuse+=diffuseColor.rgb*(vec3(.038,.061,.083)
     +sun*(vec3(.092,.099,.063)+back*back*back*vec3(.91,.67,.31)));
   reflectedLight.indirectDiffuse=mix(reflectedLight.indirectDiffuse,vec3(.069,.103,.157),.18*air);
 `),s=new ns({...i,depthPacking:ml});return s.customProgramCacheKey=()=>"larchShadow",{bark:t,needles:Xx(r,e),depth:Xx(s,e),trees:Yx()}}function Ph(n,e,t,i,r,s,o=null){let a=new ti,l=new ti,c=new ti,u=new ti,h=new to,d=0;for(let f=0;f<e.length;f++){let p=e[f];f&&(d+=p.distanceTo(e[f-1])),c.subVectors(e[Math.min(f+1,e.length-1)],e[Math.max(f-1,0)]).normalize(),o?a.set(c.y,-c.x,0):a.set(c.z,0,-c.x),a.normalize(),l.crossVectors(c,a);for(let x=0;x<=i;x++){let m=s+2*mi*x/i,g=o?yi(m*5+d*.43)+.58*yi(m*3+d*.92):0,w=t[f]*(1+g*(f<3?.162:.062));if(u.copy(p).addScaledVector(a,w*Ur(m)).addScaledVector(l,w*yi(m)),h.copy(r),o){f<3&&(u.y+=((u.x-p.x)*o.gx+(u.z-p.z)*o.gz)*(f===2?.56:1));let v=F(.44,1.52,d),T=.32+.68*v-.29*F(1.9,4.6,d);h.multiplyScalar(T*(1+.235*g)),h.r*=.76+.24*v}let b=n.add(u,x/i,d*.35,h);f&&x&&n.link(b,i+1)}}}var fa=[.49,.007,.506,.868,.992],eo=[.992,.504,.569,.842,.933],kr=[.499,.007,.08,.356,.418],qx=[new to(.89,.99,.86),new to(.81,.758,.72),new to(.85,1.095,.93)],pT=new to(.69,.85,1.115);function mT(n,e,t,i,r){let[s,o,a,l,c]=n,{rand:u,rng:h}=It(Math.floor(s*100),18513),{rand:d}=It(Math.floor(s*100),3168),f=Ce(s),p=!c&&pa(o)<15.7,x=Jp.get(n)??{foot:gn(f,o),x:0,z:0,gx:0,gz:0,shade:0},{foot:m,gx:g,gz:w,shade:b}=x,v=u(0,2*mi),T=u(-.05,.019)-.026*x.x,M=u(-.039,.042)-.026*x.z,S=u(-.027,.027),y=u(-.023,.022),_=a*u(.009,.014),C=a*(c?u(.216,.284):u(.18,.244))*d(.925,1.13)*(1-.076*b),A=Math.min(C,.69*(Math.abs(o)-4.08)),E=(c||l?u(.073,.159):u(.104,.245))+b*(c?.039:.094),P=(l?pT:qx[Math.floor(h()*qx.length)]).clone().multiplyScalar(u(.83,1.1));P.g*=d(.92,1.07),P.r*=d(.94,1.07);let N=new to(.56,.51,.48).multiplyScalar(u(.63,.94)*(1-.32*b)),I=N.clone().multiplyScalar(.62),k=d(-.017,.017),U=d(.42,.85);function V(De){let Ie=yi(De*mi),We=k*F(U-.19,U+.12,De);return new ti(m.x+a*(T*De+S*Ie+We),m.y+a*De,m.z+a*(M*De+y*Ie-.42*We+.004*De*yi(De*15+v)))}let W=c?[-.48/a,0,.04,.16,.41,.69,.86,1]:[-.48/a,0,.026,.067,.135,.245,.37,.49,.59,.67,.758,.84,.91,.965,1],G=W.map(V);function O(De){let Ie=2;for(;Ie<W.length-1&&W[Ie]<De;)Ie++;return G[Ie-1].clone().lerp(G[Ie],(De-W[Ie-1])/(W[Ie]-W[Ie-1]))}if(Ph(e,G,W.map((De,Ie)=>_*(Ie<3?[2.27,1.93,1.24][Ie]:1.035-De)),c?5:p?11:8,N,v,x),p)for(let De=0;De<5;De++){let Ie=v+De*2*mi/5+u(-.21,.21),We=Ur(Ie),Ze=yi(Ie),nt=J(We*g+Ze*w,-1.48,.86),X=d(3.1,4.8)*_,st=m.clone().add(new ti(We*X,X*nt-.32-_,Ze*X));Ph(e,[O(.026),m.clone().add(new ti(We*_*1.66,.015+nt*_*1.66,Ze*_*1.66)),st],[_*.43,_*.39,_*.1],4,N,Ie)}if(!c)for(let De=0;De<6;De++){let Ie=u(.056,E),We=v+De*2.4,Ze=O(Ie),nt=_*u(1.9,5.3),X=Ze.clone().add(new ti(Ur(We)*nt,u(-.16,.41)*nt,yi(We)*nt));Ph(e,[Ze,X],[_*.14,_*.039],3,I,We)}let Z=new ti,_e=new to,ye=c?1:p?3:2;function fe(De,Ie,We,Ze,nt,X,st,Ye,D,R,q=0,ee){let[B,ie,re,K,Y]=D,ue=Ur(Ie),de=yi(Ie),pe=R??u(-.17,.17),te=We*(q&&R!==void 0?d:u)(.033,.061),me=q||(R===void 0&&We<.134*a?Hi(1,ye-1):ye),we=q?2:3,Le=d(-.58,.58),H=d(.12,.29),xe=J((De.y-m.y)/a,0,1),se=Hi(0,ue*x.x+de*x.z),Te=Ye*(.98+.195*(ue*Nn.x+de*Nn.z))*(1-(.26*b+.31*se)*(1-xe*xe));for(let Ee=0;Ee<=me;Ee++){let le=Ee/me,Re=le*(1-le)*4,Ne=De.y+Ze*Re+nt*le,ut=pe*We*Re,it=Te*(.174+.165*xe+.798*le+.103*Re),Vt=R===void 0&&!ee?le:F(2/3,1,le),Zt=X+Le*(le-.43),Dt=yi(Zt),jt=Ur(Zt);for(let wn=0;wn<we;wn++){let _n=wn===0?re:wn===we-1?Y:K,rn=(_n-K)/(Y-re),Tn=rn*(.61+.28*le+.38*Re),kn=st*Dt*Tn+ut,An=We*le+st*rn*Re*(.1-.22*pe);Z.set(De.x+An*ue-kn*de,Ne+st*(jt*Tn-H*pa(rn)*Re),De.z+An*de+kn*ue),_e.copy(P).multiplyScalar(it*(1+.45*rn)),l||(_e.r*=.83+.155*le+.071*xe,_e.g*=.86+.146*xe+.071*rn);let vi=t.add(Z,Pe(B,ie,le),_n,_e);ee&&Ee===1&&(wn===0?ee.copy(Z):ee.lerp(Z,(K-re)/(Y-re))),i.push(te*(.81*Vt+.45*pa(rn)*(q?Ih(1,2*Vt):1)));let Hr=.46+.39*le,Ci=rn*Dt+.87*pe*(1-2*le)+Le*.42;r.push(Hr*ue-Ci*de,.36+.42*le+.89*rn+H*Re,Hr*de+Ci*ue),Ee&&wn&&t.link(vi,we)}}}let j=Math.round(c?6+.22*a:(p?9:8)+.38*a),ne=(1-E)/j,Q=u(0,mi*2),be=u(.085,.29),he=u(.15,l?.35:.43),ve=d(.83,1.22),Ae=d(.33,.69),Se=d(.075,l?.26:.18),Fe=d(0,mi*2),Be=d(.08,.72),Ke=v;for(let De=0;De<j;De++){let Ie=(De+u(.02,.72))/j,We=E+(1-E)*Ie,Ze=u(.78,1.14),nt=u(.78,1.13),st=(1-(l?.14:.29)*(1-F(0,he,Ie)))*(1-.91*F(he*.72,1.16,Ie))**ve,Ye=.68*(1-F(.03,.24,pa(Ie-Be))),D=c?Math.floor(u(3,4.6)):Math.floor(u(3.1,5.6))+(l?1:0);Ke+=u(1.8,2.95);for(let R=0;R<D;R++){let Te=function(le){let Re=4*le*(1-le),Ne=se*de*Re;return new ti(B.x+le*de*re-Ne*K,B.y+le*te+pe*Re,B.z+le*de*K+Ne*re)},q=Ke+2*mi*R/D+u(-.41,.41),ee=J(We+ne*u(-.48,.46),.055,.986),B=O(ee),ie=Pe(A,C,F(2.8,6.1,B.y-f.y)),re=Ur(q),K=yi(q),Y=1-.21*Hi(0,x.x*re+x.z*K)*(1-Ie),ue=Ye*F(.41,.96,Ur(q-Fe)),de=ie*st*Ze*u(.72,1.18)*(1+be*Ur(q-Q))*Y*(1-ue),pe=-de*u(.091,.232)*(1-.32*Ie),te=de*(u(-.125,.19)+Ae*Ie*Ie-Se*(1-Ie)),me=nt*u(.82,1.14)*(.65+.45*ee),we=(c?u(.68,1):u(.49,.76))*de+.016*a*Ie*Ie;if(c){let le=h()<.5?1:-1,Re=Ie<.78&&(De+R)%3!==1?new ti:null;fe(B,q,de,pe,te,le*u(.02,.51),we,me*.94,l?kr:De%3?fa:eo,void 0,2,Re),fe(B,q+le*u(.27,.69),de*.96,0,te+.07*de,-le*u(.79,1.48),we,me,l?kr:(De+R)%3?fa:eo,void 0,Re?1:0),Re&&fe(Re,q-le*d(.44,1.13),de*d(.42,.684),0,.22*te+.085*de,le*d(.17,1.18),we*.68,me*1.14,l?kr:eo,0,1);continue}let Le=_*(1-.83*ee)*u(.13,.21),H=h()<.5?1:-1,xe=H*u(.02,.47),se=u(-.17,.17),Ee=Te(1/ye);if(p||De<j-3){let le=p||Le>.012?[B,Ee,Te(p?.6666666666666666:.78)]:[B,Ee];Ph(e,le,[Le,Le*.57,Le*.13],p&&Le>.015?4:3,I,q)}if(fe(B,q,de,pe,te,xe,we,me,l?kr:(De+R)%5?fa:eo,se),fe(B,q+H*u(.25,.68),de*u(.66,1.02),pe*.69,te+.097*de,H*u(.9,1.58),we*1.07,me*1.09,l?kr:(De+2*R)%4?fa:eo),(p||h()<.54)&&fe(Ee,q-H*u(.46,1.07),de*u(.44,.77),pe*.45,te*.48+de*.056,-H*u(.22,1.07),we*.93,me*1.07,l?kr:eo,void 0,2),de>.108*a&&d(0,1)<(p?.88:.51)){let le=p?Te(.6666666666666666):Ee;fe(le,q+H*d(.29,.92),de*d(.32,.54),-.026*de,de*d(.07,.24),H*d(.3,1.13),we*.54,me*1.26,l?kr:eo,d(-.14,.14),2)}}}let rt=Math.round(j*(c?2.16:l?1.95:1.55));for(let De=0;De<rt;De++){let Ie=(De+h())/rt,We=v+2.4*De+u(-.29,.29),Ze=a*Pe(.094,.036,Ie)*(c?1.45:1);fe(O(Pe(E+.034,.967,Ie)),We,Ze*u(.58,1.15),-Ze*.1,a*u(.036,.073)*(c?1.3:1),u(-1.04,1.04),Ze*1.14,u(.65,1.05),l?kr:fa)}for(let De=0;De<5;De++){let Ie=v+De*2.4;fe(O(u(.935,.978)),Ie,a*u(.012,.036),-.006*a,u(.048,.084)*a,u(-1.1,1.1),a*.026,1.15,l?kr:fa)}}function*$x(n,e,t,i){let r=new t,s=new t,o=[],a=[];for(let h of i.trees){if(h[0]>=e)break;h[0]<n||(mT(h,r,s,o,a),yield)}if(!r.idx.length)return[];let l=r.bake(i.bark,"Стволы",!0);yield;let c=new St;for(let[h,d,f]of[["position",s.p,3],["uv",s.t,2],["color",s.c,3],["normal",a,3],["flex",o,1]])c.setAttribute(h,new Ht(d,f));c.setIndex(s.idx),c.computeBoundingSphere();let u=new ct(c,i.needles);return u.name="Кроны",u.castShadow=u.receiveShadow=!0,u.customDepthMaterial=i.depth,[l,u]}var ni=z,{abs:Jx,min:Vl,max:ma,sin:Lh,cos:Dh}=Math,Qp=[],gT=[0,1,4,6,7,8,9],xT=[12,13,14,15,17,19,20],yT=[24,25,26,27,30,34,35];function vT(n){if(Qp[n])return Qp[n];let{rand:e}=It(n,63817),t=n>=24,i=n>=12,r=t?e(.083,.184):i?e(.047,.132):0,s=[],o=[],a=[],l=[],c=(v,T,M,S)=>s.push({n:new ni(v,T,M).normalize(),d:S,ring:[]}),u=()=>e(-.28,.28)*(t?1.38:1);for(let v of[-1,1])c(v,u(),u(),e(.72,1.02)),c(u(),v,u(),e(.65,1.01)),c(u(),u(),v,e(.73,.99));let h=t?14:i?6:4;for(let v=0;v<h;v++){let T=v*2.4+e(-.4,.4);c(Dh(T),v%3===0?e(-.95,-.32):e(.03,1.21),Lh(T),e(.65,1.1))}let d=new ni,f=new ni,p=new ni;for(let v=0;v<s.length;v++)for(let T=v+1;T<s.length;T++){let M=s[v],S=s[T];d.crossVectors(M.n,S.n);for(let y=T+1;y<s.length;y++){let _=s[y],C=d.dot(_.n);if(Jx(C)<1e-6||(p.crossVectors(S.n,_.n).multiplyScalar(M.d).addScaledVector(f.crossVectors(_.n,M.n),S.d).addScaledVector(d,_.d).divideScalar(C),s.some(E=>E.n.dot(p)>E.d+1e-7)))continue;let A={id:o.length,p:p.clone(),n:M.n.clone().add(S.n).add(_.n).normalize(),cap:[]};o.push(A),M.ring.push(A),S.ring.push(A),_.ring.push(A)}}let x=new Map,m=new ni;function g(v,T,M){let S=a[v].p;m.crossVectors(d.subVectors(a[T].p,S),f.subVectors(a[M].p,S)),m.dot(S)>0?l.push(v,T,M):l.push(v,M,T)}let w=i?e(.17,.37):e(.29,.55);for(let{n:v,ring:T}of s){if(T.length<3)continue;let M=new ni;for(let C of T)M.add(C.p);M.divideScalar(T.length);let S=T[0].p.clone().sub(M).normalize(),y=new ni().crossVectors(v,S);for(let C of T)f.subVectors(C.p,M),C.angle=Math.atan2(f.dot(y),f.dot(S));T.sort((C,A)=>C.angle-A.angle);let _=a.length;for(let C of T)C.cap.push(a.length),a.push({p:C.p.clone().addScaledVector(v,r),n:v.clone().lerp(C.n,w).normalize()});for(let C=2;C<T.length;C++)g(_,_+C-1,_+C);if(i)for(let C=0;C<T.length;C++){let A=(C+1)%T.length,E=T[C].id,P=T[A].id,N=Vl(E,P)*64+ma(E,P),I=x.get(N);I?(g(I[0],I[1],_+C),g(I[0],_+C,_+A)):x.set(N,[_+C,_+A])}}if(i)for(let{cap:v}of o)g(...v);let b=ma(...a.map(v=>v.p.length()));for(let v of a)v.p.divideScalar(b);return Qp[n]={vertices:a,index:l}}function Qx(n){let e=tn(new zt({roughness:.936,vertexColors:!0}),"talus",{karst:n.limestone,pores:n.stoneN},`
   vec3 slabN=abs(inverseTransformDirection(normalize(vNormal),viewMatrix));
   vec3 axis=slabN*slabN;
   axis*=axis;
   axis/=max(.001,dot(axis,vec3(1.)));
   mat2 bed=mat2(strike.x,strike.y,-strike.y,strike.x);
   vec3 stone=texture2D(karst,bed*loc.zy).rgb*axis.x
             +texture2D(karst,bed*loc.xz).rgb*axis.y
             +texture2D(karst,bed*loc.xy).rgb*axis.z;
   float vein=dot(stone,vec3(.31,.58,.11));
   float weathered=smoothstep(.15,.43,vein);
   diffuseColor.rgb*=stone*vec3(.917,.982,1.066)*(.75+.33*weathered);
   // Read a true normal detail at each pixel. A derivative of albedo
   // gives a tiled 2x2 highlight on the face turning away from the sun.
   vec2 pits=texture2D(pores,bed*vec2(loc.x-.81*loc.z,loc.y+.32*loc.z+.34*loc.x)*2.16).rg*2.-1.;
   float definition=1.-smoothstep(19.,79.,length(loc-cameraPosition));
 `,`
   vec3 grains=mat3(viewMatrix)*vec3(pits.x+.34*pits.y,pits.y,-.81*pits.x+.32*pits.y);
   normal=normalize(normal+.236*definition*(grains-normal*dot(grains,normal)));
 `,`
   reflectedLight.directSpecular*=.29;
   reflectedLight.directDiffuse*=vec3(.929,.973,1.);
 `),t=e.onBeforeCompile;return e.customProgramCacheKey=()=>"dolomiteTalus",e.onBeforeCompile=(i,r)=>{t.call(e,i,r),i.vertexShader=`varying vec2 strike;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 strike=uv;`),i.fragmentShader=`varying vec2 strike;
`+i.fragmentShader},e}function _T(n,e,{p:t,c:i}){let r=2*(e-n)+1,s=t.length/r,o=s/6,a=Ce(n),l=Array.from({length:o},(h,d)=>a.x-t[d*3]+(a.z-t[d*3+2])*a.si/(1+a.co));function c(h,d,f){let p=0,x=o-1;for(;x-p>1;){let C=x+p>>1;l[C]>f?x=C:p=C}let m=(h-n)*2,g=Math.floor(m)+(d<0?1:0),w=(m-g)*d,b=(f-l[p])/(l[x]-l[p]),v=g*s+3*p+(d>0?s*.5:0),T=new ni().fromArray(t,v),M=new ni().fromArray(t,v+s*d+3),S=new ni().fromArray(t,v+(w>b?s*d:3)),y=M.clone().sub(T).cross(S.clone().sub(T));return y.y<0&&y.negate(),{foot:T.multiplyScalar(1-ma(w,b)).addScaledVector(S,Jx(w-b)).addScaledVector(M,Vl(w,b)),n:y.normalize(),row:m,side:d,shade:i[v+1]}}function u({foot:h,row:d,side:f},p,x){let m=.31+1.42*p,g=1/(m*m),w=ma(1,Math.floor(d-3*m)),b=Vl(r-2,Math.ceil(d+3*m));for(let v=w;v<=b;v++){let T=v*s+(f>0?s*.5:0),M=T+s*.5;for(let S=T;S<M;S+=3){let y=t[S]-h.x;if(y*f<-m)continue;if(y*f>m)break;let _=t[S+2]-h.z,C=t[S+1]-h.y,A=ma(0,-.914*y-.407*_),E=1-(y*y+.62*C*C+_*_+.59*A*A)*g;if(E<=0)continue;let P=(.61+.32*F(.08,.51,x))*E*E;i[S]*=1-P,i[S+1]*=1-.94*P,i[S+2]*=1-.82*P}}}return{land:c,occlude:u}}var Or;function bT(n,e){if(!Or){Or=[];for(let s=-32;s<=ft+448;s+=.5)Or.push(Ce(s))}let t=fn+.25+.13+e,i=0,r=Or.length;for(;i<r;){let s=i+r>>1;Or[s].z>n.z+t?i=s+1:r=s}for(;i<Or.length&&Or[i].z>n.z-t;i++)if((Or[i].x-n.x)**2+(Or[i].z-n.z)**2<=t*t)return!1;return!0}function*e2(n,e,t,i){let{land:r,occlude:s}=_T(n,e,t),{rng:o,rand:a}=It(n,31098),l=Ce(n),c=4650,u=new Float32Array(c*3),h=new Uint8Array(c*3),d=new Float32Array(c*3),f=new Float32Array(c*2),p=new Uint16Array(5300*3),x=[],m=0,g=0,w=new ni,b=new ni;function v(y,_,C,A){if(y<=n+.19||y>=e-.19||C<(_<0?4.56:4.05)+A)return!1;let E=r(y,_,C),{foot:P}=E;if(E.n.y<.46||A>.39&&E.shade<.23)return!1;let N=A*a(.44,.86),I=A*a(.51,.91),k=N*a(.081,.218);if(A>.67){let Ae=Vl(.64*A,y-n-.01,e-y-.01),Se=r(y-Ae,_,C).foot,Fe=r(y+Ae,_,C).foot,Be=r(y,_,C-Ae).foot,Ke=r(y,_,C+Ae).foot,rt=P.clone().multiplyScalar(4).sub(Se).sub(Fe).sub(Be).sub(Ke),De=Ke.sub(Be).cross(Fe.sub(Se)).normalize();De.y<0&&De.negate(),E.n.lerp(De,.83).normalize(),k+=Vl(.137*N,ma(0,.37*rt.dot(E.n)))}if(!bT(P,A+k))return!1;for(let Ae of x)if(P.distanceToSquared(Ae.p)<(.51*(A+Ae.r))**2)return!1;let U=A>.75,V=A>.31,W=U?yT:V?xT:gT,G=vT(W[Math.floor(o()*W.length)]);if(m+G.vertices.length>c||g+G.index.length>p.length)return!1;x.push({p:P,r:A});let O=a(0,6.283),Z=E.n.clone();Z.y+=a(.014,U?.57:.219),Z.normalize();let _e=new ni(Dh(O),0,Lh(O));_e.addScaledVector(Z,-_e.dot(Z)).normalize();let ye=new ni().crossVectors(_e,Z),fe=a(.41,.761),j=a(-.073,.108),ne=a(-.91,.91),Q=a(.15,.239)*(V?1:1.75),be=Q*Dh(ne),he=Q*Lh(ne),ve=m;for(let Ae of G.vertices){w.copy(_e).multiplyScalar(A*Ae.p.x).addScaledVector(Z,N*Ae.p.y-k).addScaledVector(ye,I*Ae.p.z);let Se=F(-.107,.388,w.dot(E.n)/N),Fe=m*3;u[Fe]=P.x-l.x+w.x,u[Fe+1]=P.y-l.y+w.y,u[Fe+2]=P.z-l.z+w.z,b.copy(_e).multiplyScalar(Ae.n.x/A).addScaledVector(Z,Ae.n.y/N).addScaledVector(ye,Ae.n.z/I).normalize(),b.toArray(d,Fe);let Be=fe*(.35+.65*Se)*(.89+.123*b.y);h[Fe]=255*Be*(1+j),h[Fe+1]=255*Be*(.978+.034*Se),h[Fe+2]=255*Be*(.79+.3*Se-j),f[m*2]=be,f[m*2+1]=he,m++}for(let Ae of G.index)p[g++]=ve+Ae;return A>.14&&s(E,A,N),!0}n<=3555&&e>3555&&(v(3555.4,1,19.28,2.44),v(3559.2,1,20.54,1.98),v(3557.4,1,17.78,.82),v(3556.1,1,16.71,.41),v(3553.3,1,18.64,.52),yield);let T=2+Math.floor(o()*2);for(let y=0;y<T;y++){let _=y&&o()<.28?-1:1,C=a(n+3.1,e-3.1),A=a(.97,_===1?2.77:1.68),E=a(6.41+A,_===1?18.4:12.3);if(!(!v(C,_,E,A)&&(E+=4.4,!v(C,_,E,A)))){yield;for(let P=0;P<12;P++){let N=a(0,6.283),I=A*a(.62,1.87);v(C+I*Lh(N),_,E+I*Dh(N),P<3?A*a(.22,.51):a(.062,.33)),P===3&&(yield)}yield}}for(let y=0;y<14;y++){let _=y<5?1:o()<.41?-1:1,C=a(n+.44,e-.44),A=(_===1?4.28:4.86)+o()**2*(y<5?.98:8.29),E=a(.57,2.4);for(let P=0;P<7;P++){let N=P===0?a(.19,.62):.051+.186*o()**2;v(C+E*a(-1,1),_,A+E*a(-.381,.614),N)}yield}if(!g)return;let M=new St;for(let[y,_,C]of[["position",u,3],["normal",d,3],["color",h,3],["uv",f,2]])M.setAttribute(y,new at(_.subarray(0,m*C),C,y==="color"));M.setIndex(new at(p.subarray(0,g),1)),M.computeBoundingSphere();let S=new ct(M,i);return S.position.set(l.x,l.y,l.z),S.name="Осыпь",S.castShadow=S.receiveShadow=!0,S}var hr=z,{abs:em,min:Gl,max:Nh,sin:kh,cos:tm,floor:Hl}=Math;function n2(n,e){let t=tn(new zt({map:n.forbs,vertexColors:!0,side:Mt,roughness:.99,alphaTest:.22,alphaToCoverage:!0}),"meadow",{sprays:n.needles},"",`
    normal*=faceDirection;
  `,`
    reflectedLight.directSpecular*=.014;
    reflectedLight.indirectSpecular*=.07;
    reflectedLight.directDiffuse*=.713;
    reflectedLight.indirectDiffuse+=diffuseColor.rgb*vec3(.078,.095,.056)*exposurePool;
  `);t.customProgramCacheKey=()=>"passUnderstorey";let i=t.onBeforeCompile;t.onBeforeCompile=(s,o)=>{i.call(t,s,o),s.uniforms.scrubTime=e,s.vertexShader=`uniform float scrubTime; attribute float stem;
`+s.vertexShader.replace("#include <begin_vertex>",`
        #include <begin_vertex>
        float d=distance(position,cameraPosition);
        float wind=sin(.31*position.x-.18*position.z+.24*position.y-1.83*scrubTime);
        transformed.xz+=stem*(1.-smoothstep(46.,121.,d))*wind*vec2(.039,.017);
      `),s.fragmentShader=s.fragmentShader.replace("#include <map_fragment>",`
      vec4 shoot;
      if(vMapUv.x<0.){
        shoot=texture2D(sprays,vec2(-vMapUv.x,vMapUv.y),-.18);
        float lum=dot(shoot.rgb,vec3(.24,.67,.09));
        shoot.rgb=mix(shoot.rgb,lum*vec3(.68,.995,.77),.46);
      }else{
        shoot=texture2D(map,vMapUv,-.16);
        float lum=dot(shoot.rgb,vec3(.23,.66,.11));
        shoot.rgb=mix(shoot.rgb,vec3(lum),.56);
      }
      float away=smoothstep(38.,171.,vViewPosition.z);
      shoot.rgb*=1.+.65*away*(1.-shoot.a);
      shoot.a=(shoot.a+.116*away)*(1.-smoothstep(266.,392.,vViewPosition.z));
      diffuseColor*=shoot;
    `)};let r=tn(new zt({map:n.limestone,vertexColors:!0,roughness:.98,side:Mt}),"talus",{},"","","reflectedLight.directSpecular*=.18; reflectedLight.indirectSpecular*=.12;");return r.customProgramCacheKey=()=>"passScree",{brush:t,stone:r}}function MT(n,e,t,i){let{p:r,c:s}=t,o=i?2:.5,a=(e-n)/o+1,l=r.length/a,c=l/6,u=Ce(n),h=Array.from({length:c},(y,_)=>u.x-r[3*_]+(u.z-r[3*_+2])*u.si/(1+u.co)),d=new Uint8Array(r.length/3),f=new hr,p=new hr,x=new hr,m=new hr,g=new hr,w,b,v;function T(y,_,C){let A=0,E=c-1;for(;E>A+1;){let I=E+A>>1;h[I]>_?E=I:A=I}let P=(_-h[A])/(h[E]-h[A]);v=C>0?l*.5:0,b=A,w=(y-n)/o;function N(I){let k=Hl(w/I)+(C<0?1:0),U=C*(w/I-k),V=k*I*l+v+3*A,W=I*l*C;f.fromArray(r,V),p.fromArray(r,V+W+3),x.fromArray(r,V+(U>P?W:3)),I===1&&g.copy(f).multiplyScalar(1-Nh(U,P)).addScaledVector(x,em(U-P)).addScaledVector(p,Gl(U,P)),I*o===2&&(m.crossVectors(x.sub(f),p.sub(f)).normalize(),m.y<0&&m.negate())}i||N(4),N(1)}function M(y){let _=y+.77,C=1/(_*_),A=Nh(1,Hl(w-_/o)),E=Gl(a-2,Math.ceil(w+_/o)),P=b,N=b+1;for(;P>0&&h[b]-h[P]<_;)P--;for(;N<c-1&&h[N]-h[b+1]<_;)N++;for(let I=A;I<=E;I++){let k=I*l+v;for(let U=P;U<=N;U++){let V=k+3*U,W=r[V]-g.x-.18*y,G=r[V+1]-g.y,O=r[V+2]-g.z-.11*y,Z=1-(W*W+.52*G*G+O*O)*C;Z>0&&(d[V/3]=Nh(d[V/3],Hl(153*Z*Z)))}}}function S(){for(let y=0;y<d.length;y++)if(d[y]){let _=d[y]/255;s[3*y]*=1-_,s[3*y+1]*=1-.93*_,s[3*y+2]*=1-.78*_}}return{land:T,root:g,n:m,shade:M,finish:S}}var Fh=4860;function t2(n){let e=n?2*(Fh+13):10*Math.ceil((Fh+13)/13),t=new Float32Array(3*e),i=new Float32Array(2*e),r=new Uint8Array(3*e),s=new Int8Array(3*e),o=n?new Float32Array(e):null,a=new Uint16Array((Fh+13)*3),l=0,c=0;function u(f,p,x,m,g,w,b,v,T,M,S,y){let _=3*l;t[_]=f,t[_+1]=p,t[_+2]=x,r[_]=Gl(255,w*255),r[_+1]=Gl(255,b*255),r[_+2]=Gl(255,v*255),s[_]=Math.round(127*T),s[_+1]=Math.round(127*M),s[_+2]=Math.round(127*S),i[l*2]=m,i[l*2+1]=g,o&&(o[l]=y),l++}function h(f,p,x){a[c++]=f,a[c++]=p,a[c++]=x}function d(f,p,x){if(!c)return;let m=new St;m.setAttribute("position",new at(t.slice(0,3*l),3)),m.setAttribute("normal",new at(s.slice(0,3*l),3,!0)),m.setAttribute("uv",new at(i.slice(0,2*l),2)),m.setAttribute("color",new at(r.slice(0,3*l),3,!0)),o&&m.setAttribute("stem",new at(o.slice(0,l),1)),m.setIndex(new at(a.slice(0,c),1)),m.computeBoundingSphere();let g=new ct(m,p);g.name=x,g.receiveShadow=!0,f.add(g)}return{add:u,face:h,bake:d,get count(){return l},get indices(){return c}}}function ST(n,e,t,i,r){let{root:s,n:o}=n,{rand:a,rng:l}=t,c=a(0,6.283),u=a(.77,1.08)*i,h=r===0,d=r===1,f=h?i>1.17?6:4:2,p=a(.79,1.1),x=a(-.08,.12),m=h?.435+x:d?.89+x:.84,g=h?.685+x:d?.631:.86,w=h?.543:d?.346:.46,b=1/Nh(.53,o.y);for(let v=0;v<f;v++){let T=v>=2,M=c+(T?1.571*v+a(-.29,.29):v*1.52),S=tm(M),y=kh(M),_=J(-(S*o.x+y*o.z)*b,-.78,.78),C=u*a(.72,1.12),A=i*a(.79,1.13),E=a(-.18,.18),P=e.count,N=l()>.5;for(let I=0;I<4;I++){let k=I&1,U=I>>1,V=2*k-1,W,G,O,Z,_e,ye,fe;T?(W=(.08+k*.96)*C,G=A*(.18+.24*U+k*(.14+.41*U))+.46*_*W,O=C*((U-.68)*(.19+.34*k)+k*E),Z=k?-.008:-.486,_e=U?.415:.078,ye=.36+.23*k+.43*U,fe=i*(.12+.32*k)):(W=V*C*(.81+.16*U),G=A*(U-.17)+W*_*(1-.59*U),O=E*i*U,Z=!!k!==N?.494:.006,_e=U?r===2?.807:.401:r===2?.514:.033,ye=U?1.02:.22,fe=U*i*(h?.21:.7));let j=S*W-y*O,ne=y*W+S*O,Q=1/Math.hypot(j,i*.97,ne),be=ye*p;e.add(s.x+j,s.y+G,s.z+ne,Z,_e,m*be,g*be,w*be,j*Q,i*.97*Q,ne*Q,fe)}e.face(P,P+1,P+2),e.face(P+2,P+1,P+3)}n.shade(u*1.05)}function wT(n,e,t,i,r){let{root:s,n:o}=n,{rand:a}=t,l=tm(r),c=kh(r),u=new hr(l,-(l*o.x+c*o.z)/o.y,c).normalize(),h=new hr().crossVectors(o,u),d=new hr,f=new hr,p=new hr,x=e.count,m=a(.47,.88),g=i*a(.35,.91),w=a(-.28,.26),b=a(.255,.461),v=5,T=a(.08,.92),M=a(.08,.92);for(let S=0;S<v;S++){let y=S*1.25664+a(-.24,.24),_=tm(y),C=kh(y),A=i*a(.78,1.16);d.copy(u).multiplyScalar(_*A).addScaledVector(h,C*m*A);for(let N=0;N<2;N++){let I=N?g*(a(.61,.91)+w*_):-.39*g,k=N?a(.47,.82):1;p.copy(s).addScaledVector(d,k).addScaledVector(o,I),f.copy(d).multiplyScalar(1/i).addScaledVector(o,N?1.01:.12).normalize();let U=b*(N?.95+.05*_:.22);e.add(p.x,p.y,p.z,T+.54*_*A*k+.31*I,M+.49*C*m*A*k+.28*I,.903*U,.961*U,(N?.99:.652)*U,f.x,f.y,f.z,0)}let E=x+2*S,P=x+2*((S+1)%v);e.face(E,P,E+1),e.face(E+1,P,P+1),S>0&&S<v-1&&e.face(x+1,E+1,P+1)}n.shade(1.16*i)}function*i2(n,e,t,i,r=!1){let s=MT(n,e,t,r),o=t2(!0),a=t2(!1),l=Hl((n-12)/32)*32;for(let u=l;u<e+12;u+=32){let{rand:h,rng:d}=It(u,38457);for(let f=0;f<42;f++){f%7===0&&(yield);let p=d()<.63?1:-1,x=h(u,u+32),m=h(16,87);if(x<n-12||x>=e+12)continue;let g=It(u*64+f,39521),w=qe(.034*x+.011*m,.079*m*p),b=qe(.085*x-.019*m,.044*m*p+5.73),v=g.rand(-.58,.58)+.26*b,T=g.rng()<.17-.19*w,M=g.rand(2.4,8.65),S=g.rand(.8,2.7),y=g.rand(1.02,1.84)*(.87+.16*b+.22*F(18,54,m)),_=Hl(g.rand(6.3,14.4)+3.6*w),C=g.rng()<.18+.2*b;for(let A=0;A<_&&!(o.indices+a.indices>3*Fh);A++){let E=g.rand(-1,1),P=g.rand(-1,1),N=1-.39*em(E)-.17*em(P),I=x+M*E,k=m+M*E*v+S*P+.61*kh(E*3.4);if(I<n||I>=e||k<15||k>88||(s.land(I,k,p),s.n.y<.34))continue;let U=It(16*(u*64+f)+A,21787),V=y*N*U.rand(.62,1.41);if(T||s.n.y<.57||U.rng()<.077)wT(s,a,U,V*U.rand(.31,.82),v+1.57+U.rand(-.59,.59));else{let W=U.rng()<.22?2:C||U.rng()<.15?1:0;ST(s,o,U,V*(W===0?1.13:W===1?.93:.68),W)}}}}s.finish();let c=new kt;return c.name="Подлесок",o.bake(c,i.brush,"Можжевельник и черника"),yield,a.bake(c,i.stone,"Известняковая россыпь"),c.children.length?c:null}function TT(){if(typeof document>"u")return null;let n=document.createElement("canvas");n.width=1024,n.height=768;let e=n.getContext("2d");for(let[i,r]of _l.entries()){e.save(),e.translate(256*(i%4),384*Math.floor(i/4));let s=r===ft,o="#fff6d8",a="#ffc062";if(e.fillStyle=s?"#153039":"#153856",e.fillRect(0,0,256,384),e.lineWidth=5,e.strokeStyle=o,e.beginPath(),e.roundRect(11,11,234,362,14),e.stroke(),e.fillStyle=a,e.strokeStyle=a,e.lineWidth=6,e.beginPath(),e.arc(161,60,16,0,Math.PI*2),e.fill(),e.lineJoin="round",e.beginPath(),e.moveTo(48,105),e.lineTo(86,65),e.lineTo(105,84),e.lineTo(126,46),e.lineTo(163,98),e.lineTo(184,75),e.lineTo(211,106),e.stroke(),e.strokeStyle=o,e.beginPath(),e.moveTo(75,107),e.lineTo(130,90),e.lineTo(123,111),e.lineTo(160,105),e.stroke(),e.textAlign="center",e.fillStyle=o,e.font="bold 132px Arial, sans-serif",e.fillText((r/1e3).toFixed(1).replace(".",","),128,237,203),e.font=s?"bold 44px Arial, sans-serif":"bold 52px Arial, sans-serif",e.fillText(s?"ФИНИШ":"КМ",128,309,207),s)for(let l=0;l<2;l++)for(let c=0;c<12;c++)(l+c)%2===0&&e.fillRect(32+c*16,325+l*16,16,16);else{e.fillStyle=a;for(let l=0;l<5;l++)e.fillRect(59+l*29,334,22,9)}e.restore()}let t=new wr(n);return t.colorSpace=Bt,t.anisotropy=4,t}function r2(){return tn(new zt({map:TT(),roughness:.74,metalness:.035,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2}),"timing",{},"","",`
    reflectedLight.indirectDiffuse+=diffuseColor.rgb*vec3(.31,.28,.21);
    reflectedLight.directSpecular*=.18;
 `)}function s2(n,e,t,i){let r=new He(10198421),s=new He(6842726);for(let[o,a]of _l.entries()){if(a<n||a>=e)continue;let l=a===ft;for(let c of l?[-1,1]:[1]){let p=function(b,v,T,M,S,y,_){let C=[[b-T,v-M],[b+T,v-M],[b+T,v+M],[b-T,v+M]],A=[[],[]];for(let E=0;E<2;E++)for(let[P,N]of C)A[E].push(t.add(f(P,N,S-E*y),P,N,_));t.face(...A[0]),t.face(...A[1].slice().reverse());for(let E=0;E<4;E++){let P=(E+1)%4;t.face(A[1][E],A[1][P],A[0][P],A[0][E])}},u=yt(Ce(a),c*4.44),h=yt(Ce(a-21),0).sub(u);h.y=0,h.normalize();let d=new z(h.z,0,-h.x),f=(b,v,T)=>{let M=u.clone().addScaledVector(d,b).addScaledVector(h,T);return M.y+=v+1.57,M},x=l?.388:.311;p(0,-.851,.039,1.224,-.029,.064,s),p(0,0,x+.009,1.5*x+.009,-.007,.026,r);let m=o%4*256,g=Math.floor(o/4)*384,w=(b,v)=>i.add(f(b*x,v*x*1.5,0),(m+128+b*126)/1024,1-(g+192-v*190)/768);i.face(w(-1,-1),w(1,-1),w(1,1),w(-1,1))}}}var AT=z,dr=He;function o2(n,e,t,i,r,s){let o=new St;o.setAttribute("position",new Ht(e,3)),o.setAttribute("color",new Ht(t,3)),o.setAttribute("flex",new Ht(r,1)),o.setIndex(i),s?o.setAttribute("normal",new Ht(s,3)):o.computeVertexNormals(),o.computeBoundingSphere();let a=new ct(o,n);return a.name="Тонкие стебли",a.receiveShadow=!0,a}function ET(n,e){let t=[fn+.02,3.78,3.96,4.14,4.31,4.48,4.55];for(let o=4.6;o<6.2;o+=.16)t.push(o);t.push(6.2);let i=[],r=new AT;function s(o,a){let l=(o+1)*t.length+a;return i[l]??=gn(Ce(n+o*.5),e*t[a])}return(o,a)=>{let l=(o-n)*2,c=Math.floor(l),u=fn+a,h=0;for(;t[h+1]<u;)h++;let d=e>0?c:c+1,f=e>0?c+1:c,p=e>0?l-c:1-(l-c),x=(u-t[h])/(t[h+1]-t[h]),m=p>x?s(f,h):s(d,h+1);return r.copy(s(d,h)).multiplyScalar(1-Math.max(p,x)).addScaledVector(m,Math.abs(p-x)).addScaledVector(s(f,h+1),Math.min(p,x))}}function*CT(n,e,t){let{rng:i,rand:r}=It(n,7801),s=[],o=[],a=[],l=[],c=[],u=new dr(6910524),h=new dr(11966036),d=new dr(9592886),f=new dr(14336905),p=new dr,x=new dr,m=new dr,g,w;function b(v,T,M,S,y,_){s.push(v,T,M),o.push(S.r*y,S.g*y,S.b*y),l.push(_),c.push(g,1,w)}for(let v of[-1,1]){let T=ET(n,v),M=Math.floor((e-n)*32),S=a.length+3*1200*(e-n);for(let y=0;y<M&&a.length<S;y++){(y&31)===0&&(yield);let _=r(n,e),C=r(.125,2.44),A=v*(fn+C),E=Pr(.163*_,.76*A)+.47*qe(.81*_+11,1.83*A),P=F(-.47,.24,E),N=F(.1,.94,C);if(i()>(.16+.84*P)*(.61+.39*N)*(1-.39*F(1.91,2.45,C)))continue;let I=(T(_,C+.054).y-T(_,C-.054).y)/.108;if(Math.abs(I)>1.03)continue;let k=F(-.55,.47,.13+qe(_*.071,v*4.8)+.39*E+r(-.22,.22));p.lerpColors(u,h,k).lerp(d,r(0,.27));let U=r(.131,.268)*(.46+.54*N)*(.73+.39*P),V=r(.019,.059)*(.67+.33*N),W=r(0,2*mi),G=.078+.091*qe(.36*_,.78*A),O=N>.54&&i()<.1+.22*k,Z=Math.floor(10+5.9*P+r(0,4)),_e=Ce(_);for(let ye=0;ye<Z;ye++){let fe=W+2.4*ye+r(-.32,.32),j=Hs(fe),ne=sr(fe),Q=O&&ye===0,be=Q?0:i(),he=V*be,ve=T(_+he*(j*_e.si-ne*_e.co),C+v*he*(j*_e.co+ne*_e.si)),Ae=ve.x,Se=ve.y-.009,Fe=ve.z,Be=U*(Q?r(1.21,1.52):r(.57,1.12)),Ke=be*be,rt=Be*(1-.63*Ke),De=Be*((Q?.067:.138)+.83*Ke),Ie=De*j-Be*G,We=De*ne+Be*.059,Ze=Q?.0019:r(.0024,.0051)*(1.08-.3*k),nt=Ze*ne,X=-Ze*j,st=Be*r(.66,1.04)*(1-.77*Ke),Ye=r(.69,1.12)*(1-.36*Ke);x.copy(p).lerp(f,Q?.46:r(0,.17)),m.copy(x).lerp(f,Q?.68:.22),g=.45*j,w=.45*ne;let D=s.length/3;b(Ae+nt,Se,Fe+X,x,.21,0),b(Ae-nt,Se,Fe-X,x,.21,0);let R=Q||Ke>.49,q=R?.345:.594,ee=R?.098:.275,B=Ae+Ie*ee,ie=Fe+We*ee,re=Se+Be*q;if(b(B-.73*nt,re,ie-.73*X,x,Ye*(R?.43:.71),st*ee),b(B+.73*nt,re,ie+.73*X,x,Ye*(R?.43:.71),st*ee),a.push(D,D+1,D+2,D+2,D+3,D),R){let pe=Ae+.49*Ie,te=Fe+.49*We,me=Se+Be*(.72-.17*Ke);b(pe-.47*nt,me,te-.47*X,x,Ye*.81,st*.48),b(pe+.47*nt,me,te+.47*X,x,Ye*.81,st*.48),a.push(D+3,D+2,D+4,D+4,D+5,D+3)}let K=Ae+Ie,Y=Se+rt,ue=Fe+We,de=s.length/3;if(b(K,Y,ue,m,Ye,st),a.push(de-1,de-2,de),Q){let pe=r(.036,.064);for(let te=-1;te<=1;te++){let me=pe*(te?r(.56,.83):1),we=te*r(.006,.015),Le=Ie*.28+ne*we,H=We*.28-j*we,xe=r(.0022,.0038),se=s.length/3;b(K+.63*Le+xe*j,Y+me*.62,ue+.63*H+xe*ne,m,Ye*.86,st+.56*me),b(K+.63*Le-xe*j,Y+me*.62,ue+.63*H-xe*ne,m,Ye,st+.56*me),b(K+Le,Y+me,ue+H,m,Ye*1.07,st+me),a.push(de,se,se+1,se,se+2,se+1)}}}}}return o2(t,s,o,a,l,c)}function*a2(n,e,t){return yield*CT(n,e,t);function c(u,h,d,f,p,x=0){s.push(u,h,d),o.push(f.r*p,f.g*p,f.b*p),l.push(x)}}function l2(){let n=new zt({roughness:.96,vertexColors:!0,side:Mt}),e=tn(n,"alpineGrass",{},"",`
   // Each blade carries the outward normal of its tuft. Do not flip
   // a sunlit blade to black as its thin edge passes the camera.
   normal*=faceDirection;
 `,`
   reflectedLight.directDiffuse*=.71;
   reflectedLight.directSpecular*=.012;
   reflectedLight.indirectSpecular*=.08;
   reflectedLight.indirectDiffuse+=diffuseColor.rgb*vec3(.087,.073,.047)*exposurePool*sunPass;
 `),t=e.onBeforeCompile,i={value:0};return e.userData.wind=i,e.onBeforeCompile=r=>{t(r),r.uniforms.windSeconds=i,r.vertexShader=`attribute float flex; uniform float windSeconds;
`+r.vertexShader.replace("#include <begin_vertex>",`
       #include <begin_vertex>
       vec3 offset=position-cameraPosition;
       float farGrass=smoothstep(225.,1156.,dot(offset,offset));
       float gust=sin(.31*position.x-.18*position.z+.24*position.y-1.83*windSeconds);
       float ripple=sin(.92*position.x-.62*position.z-3.78*windSeconds);
       float freeTip=flex*(1.-farGrass);
       transformed.xz+=freeTip*vec2(.046*gust+.015*ripple,.022*gust-.009*ripple);
       // Settle into the ground before the far boundary of the stream.
       transformed.y-=freeTip*.009*(gust+ripple)+farGrass*(.245+1.23*flex);
     `)},e}var c2=z,Wl=He,Br=class{constructor(){this.p=[],this.c=[],this.t=[],this.idx=[]}add(e,t,i,r){return this.p.push(e.x,e.y,e.z),this.t.push(t,i),r&&this.c.push(r.r,r.g,r.b),this.p.length/3-1}face(e,t,i,r){this.idx.push(e,t,i,e,i,r)}link(e,t){this.face(e-t-1,e-t,e,e-1)}bake(e,t,i=!1,r=!0){if(!this.idx.length)return;let s=new St;for(let[a,l,c]of[["position",this.p,3],["uv",this.t,2],["color",this.c,3]])l.length&&s.setAttribute(a,new Ht(l,c));s.setIndex(this.idx),s.computeVertexNormals(),s.computeBoundingSphere();let o=new ct(s,e);return o.name=t,o.castShadow=i,o.receiveShadow=r,o}};function RT(n,e,t){let i=yt(n,4.01);return i.x+=e*n.co,i.z+=e*n.si,i.y+=t,i}function PT(n,e,t){let i=[[.115,.745],[.06,.754],[-.016,.677],[.019,.628],[.052,.596],[.05,.564],[.014,.535],[-.018,.477],[.063,.412],[.115,.417]],r=Math.ceil((e-n)*2);for(let s=0;s<=r;s++){let o=Ce(Pe(n,e,s/r));i.forEach(([a,l],c)=>{let u=t.add(RT(o,a,l),o.s/4,l);s&&c&&t.link(u,i.length)})}}var nn=[fn-.05,fn+.02,3.78,3.96,4.14,4.31,4.48,4.55];for(let[n,e,t]of[[4.6,6.2,.16],[6.2,9.97,.24],[10,15,.45],[15,26,.93],[26,50,2.2],[51,91,4.7],[92,161,7.8]])for(let i=n;i<e;i+=t)nn.push(i);function IT(n,e){let{normal:t,position:i}=n.attributes,r=nn.length,s=new z,o=new z;for(let l of[0,1]){let c=e+32*l,u=Ce(c-.5),h=Ce(c+.5),d=l*(i.count-2*r);for(let f of[-1,1]){let p=d+(f>0?r:0),x=f>0?nn.findIndex(m=>m>92):r;for(let m=0;m<x;m++){let g=f*nn[m],w=p+m,b=gn(h,g).sub(gn(u,g));s.fromBufferAttribute(i,w+(m<x-1?1:0)),o.fromBufferAttribute(i,w-(m?1:0)),s.sub(o).cross(b).normalize().multiplyScalar(f),t.setXYZ(w,s.x,s.y,s.z)}}}let a=nn.findIndex(l=>l>68);for(let l=r;l<i.count;l+=2*r)for(let c=a;c<r&&nn[c]<=92;c++){let u=l+c;Sh(i.getX(u),i.getZ(u),o),s.fromBufferAttribute(t,u).lerp(o,F(68,87,nn[c])).normalize(),t.setXYZ(u,s.x,s.y,s.z)}}function*LT(n,e,t=!1){let{rng:i,rand:r}=It(n,1081),s=t?2:.25,o=new Br,a=new Br,l=new Br,c=[],u=[],h=[],d=[],f=[],p=[],x=[-fn,-3.18,-2,-1,0,1,2,3.18,fn];for(let g=n;g<=e;g+=s){(g-n)%2===0&&(yield);let w=Ce(g);for(let b=0;b<x.length;b++){let v=x[b],T=o.add(yt(w,v),v/3.48,g/3.48);b&&g!==n&&o.link(T,x.length)}if(t||g%.5===0)for(let b of[-1,1]){let v=0,T;for(let M=0;M<nn.length;M++){let S=b*nn[M],y=gn(w,S),_=nn[M]-fn;v+=M?y.distanceTo(T):0,T=y;let C=Pr(g*.043,S*.47),A=.86+.19*C+.11*qe(g*.47,S*.57);b<0&&(A*=.78+.12*Math.sin(g*.11)+.16*F(.08,1.4,_));let E=new Wl(A,A*(.98+.1*C),A*(.95+.12*C));b>0&&_>3;{let N=$p(g,S),I=F(-.47,.36,N)*F(.21,1.46,_);E.r*=1.24-.36*I,E.g*=1.07+.15*I,E.b*=.96+.12*I,E.multiplyScalar((1.17+.28*C)*(1-.32*I))}let P=a.add(y,v*b/3.12,g/3.12,E);b>0&&nn[M]>92||M&&g!==n&&(b<0?a.face(P-1,P,P-2*nn.length,P-2*nn.length-1):a.link(P,2*nn.length))}}}return{tar:o,bank:a,onBank:t?null:m};function m(g,w){let b=w>0?1:0,v=Math.abs(w),T=0,M=nn.length-1;for(;M>T+1;){let G=T+M>>1;v<nn[G]?M=G:T=G}let S=(g-n)*2,y=Math.min((e-n)*2-1,Math.floor(S)),_=S-y,C=(v-nn[T])/(nn[M]-nn[T]);b||(_=1-_);let A=nn.length*2,E=(y*A+b*nn.length+T+(b?0:A))*3,P=(b?1:-1)*A*3,N=a.p,I=E+(_>C?P:3),k=E+P+3,U=1-Math.max(_,C),V=Math.abs(_-C),W=Math.min(_,C);return new c2(U*N[E]+V*N[I]+W*N[k],U*N[E+1]+V*N[I+1]+W*N[k+1],U*N[E+2]+V*N[I+2]+W*N[k+2])}}var DT=[[369,22,3],[518,19,4],[1197,19,4],[1361,18,4],[1500,16,5],[1630,19,3],[2498,22,2],[2691,20,3],[2845,21,3],[3006,21,3],[3208,18,4],[3330,16,5],[3477,23,2]].flatMap(([n,e,t])=>Array.from({length:t},(i,r)=>n+r*e));function NT(n,e,t,i){let r=new Br,s=new Wl(16382191),o=new Wl(1644824),a=new Wl(10921892),l=new Wl(7764599);s2(n,e,r,i);for(let c of DT)if(c>=n&&c<e){let u=Ce(c),h=Math.sign(u.k),d=yt(u,-h*4.385),f=yt(Ce(c-21),0).sub(d);f.y=0,f.normalize();let p=new c2(f.z,0,-f.x),x=(S,y,_,C)=>{let A=d.clone().addScaledVector(f,_).addScaledVector(p,S);return A.y+=y+1.528,r.add(A,S,y,C)},m=(S,y)=>r.face(...S.map(_=>x(..._,y))),g=(S,y,_,C,A,E,P)=>{let N=[[-C,-A],[C,-A],[C,A],[-C,A]].map(([I,k])=>[S+I,y+k]);m(N.map(I=>[...I,_+E]),P),m(N.map(I=>[...I,_-E]).reverse(),l);for(let I=0;I<4;I++){let k=N[I],U=N[(I+1)%4];m([[...k,_-E],[...U,_-E],[...U,_+E],[...k,_+E]],l)}};g(0,-.815,-.048,.035,.994,.027,a);let w=.256,b=.338,v=.026,T=[[-w+v,-b],[w-v,-b],[w,-b+v],[w,b-v],[w-v,b],[-w+v,b],[-w,b-v],[-w,-b+v]],M=(S,y)=>{let _=x(0,0,S,y),C=T.map(A=>x(...A,S,y));S<0&&C.reverse(),C.forEach((A,E)=>r.idx.push(_,A,C[(E+1)%C.length]))};M(0,s),M(-.018,a),T.forEach((S,y)=>{let _=T[(y+1)%T.length];m([[...S,-.018],[..._,-.018],[..._,0],[...S,0]],l)});for(let S of[-1,1]){let y=[[.015,0],[.233,0],[-.008,S*b],[-.224,S*b]].map(([_,C])=>[_*h,C,.004]);S*h<0&&y.reverse(),m(y,o),g(0,.222*S,.006,.007,.007,.004,a)}}return r.bake(t,"Направление поворота",!0)}function u2(n,e=448,t){b1(Zp);let i=new kt;i.name="Серпантин",x1(1081);let r=dx(n),s=l2(),o=null,a=null,l=jx(n,s.userData.wind),c=lx(n,nn,l.trees);c&&i.add(c);let u=Ox(n),h=Qx(n),d=n2(n,s.userData.wind),f=Gx(n,s.userData.wind),p=r2(),x=tn(new zt({roughness:.52,metalness:.094,vertexColors:!0}),"marker",{},"","",`
    reflectedLight.indirectDiffuse+=diffuseColor.rgb*vec3(.21,.156,.085);
 `),m=null;m&&i.add(m.root);function*g(S,y){let _=yield*LT(S,S+32,y),C=new kt;if(C.name=(y?"Фон ":"Сектор ")+S,C.add(_.tar.bake(r.asphalt,"Асфальт")),yield,!y){Zx(_.bank,S);let P=yield*e2(S,S+32,_.bank,h);P&&C.add(P)}{let P=yield*i2(S,S+32,_.bank,d,y);P&&C.add(P)}let A=_.bank.bake(r.dirt,"Склон",!y);c&&(IT(A.geometry,S),A.geometry.setAttribute("pineShadow",c.userData.shade(_.bank,S,y?17:65))),C.add(A),yield;let E=!1;{let P=Bx(S,S+32,Br,u.rock);P.castShadow=!y,C.add(P)}if(!y){let P=yield*Hx(S,S+32,_.onBank,f);P&&C.add(P)}if(!y){let P=new Br,N=NT(S,S+32,x,P);N&&C.add(N);let I=P.bake(p,"Отсечка");I&&C.add(I);let k=yield*$x(S,S+32,Br,l);for(let U of k)C.add(U)}return C}let w=J(e,112,448),b=Math.min(272,w),v=[{stride:32,from:-44,until:b,lead:Math.min(78,w-b),create:S=>g(S,!1)},{stride:32,from:b,until:w,lead:45,create:S=>g(S,!0)},{stride:8,from:-13,until:37,lead:32,create:S=>a2(S,S+8,s)}].map((S,y)=>({...S,id:y,live:new Map,pending:new Map}));function T(S){i.remove(S),S.traverse(y=>{y.isInstancedMesh?y.dispose():y.isMesh&&y.geometry.dispose()})}function M(S,y,_){let C=S.pending.get(y);C||(C=S.create(y),S.pending.set(y,C));let A=C.next();for(;_&&!A.done;)A=C.next();if(!A.done)return!1;S.pending.delete(y);let E=A.value;return E.userData.s=y,E.userData.layer=S.id,E.visible=!1,S.live.set(y,E),i.add(E),!0}return i.userData.update=(S,y)=>{s.userData.wind.value=y;let _=Ce(S).z;m?.update(S,y);let C=[];for(let A of v){let{stride:E,from:P,until:N,lead:I,live:k,pending:U,id:V}=A;if(P>=N)continue;let W=Math.max(-32,Math.ceil((S+P)/E)*E),G=Math.min(ft+416,S+N),O=Math.min(ft+416,G+I);for(let[Z,_e]of k)Z<W-E||Z>=O+E?(T(_e),k.delete(Z)):_e.visible=!1;for(let Z of U.keys())(Z<W||Z>=O)&&U.delete(Z);for(let Z=W;Z<O;Z+=E){if(Z>=G){k.has(Z)||C.push([Z-G,A,Z]);continue}k.has(Z)||M(A,Z,!0);let _e=k.get(Z),ye=Z-S;_e.visible=!0,V===0&&_e.children.forEach(fe=>{if(fe.visible=ye<(FT[fe.name]??285),ye>150&&(fe.name==="Кроны"||fe.name==="Стволы")){let j=fe.geometry.boundingSphere;j&&_-j.center.z-j.radius>176&&(fe.visible=!1)}kT.has(fe.name)&&(fe.castShadow=ye<55)})}}if(C.length){C.sort((E,P)=>E[0]-P[0]);let A=performance.now()+1.48;for(let[,E,P]of C){for(;!M(E,P,!1);)if(performance.now()>=A)return;if(performance.now()>=A)return}}},i}var FT={Подлесок:410,"Альпийский луг":132,Осыпь:205},kT=new Set(["Склон","Альпийский луг","Осыпь","Кроны","Стволы"]);function h2(n,e,t=0){n.userData.update?.(e,t)}var UT=`
  varying vec2 p;
  void main(){p=uv;gl_Position=vec4(position.xy,0.,1.);}
`,Xl=`
  varying vec2 p;
  uniform sampler2D col,dep,bright,bleed,aperture,lightField;
  uniform vec2 res,aspectScale;
  uniform vec3 disc;
  uniform float diameter,grade,stock;
  float noise(vec2 px) {return fract(52.982*.9999*fract(dot(px,vec2(.06711056,.00583715))));}
  float lum(vec3 c){return dot(c,vec3(.2126,.7152,.0722));}
  float onSensor(vec2 q){
    vec2 inset=min(q,1.-q);
    return smoothstep(-.003,.003,min(inset.x,inset.y));
  }
  float sky(vec2 q){
    return smoothstep(.999996,.9999995,texture2D(dep,q).r)*onSensor(q);
  }
  float distSun(vec2 q){return length((q-disc.xy)*aspectScale);}
`,OT=Xl+`
 void main(){
   float sum=0.;
   if(disc.z>0.){
     vec2 offset=vec2(1.,0.);mat2 turn=mat2(-.7374,.6755,-.6755,-.7374);
     for(int i=0;i<41;i++){
        vec2 uv=disc.xy+offset*sqrt((float(i)+.33)/41.)*diameter*.69/aspectScale;
        float value=lum(texture2D(col,uv).rgb);
        sum+=sky(uv)*smoothstep(.42,1.31,value);
        offset=turn*offset;
     }
   }
   gl_FragColor=vec4(sum/41.,0.,0.,1.);
 }
`,BT=Xl+`
 void main(){
    vec3 outLight=vec3(0.);
    float luminous=0.;
    for(int y=0;y<2;y++)for(int x=0;x<2;x++){
       vec2 q=p+2.*(vec2(float(x),float(y))-.5)/res;
       vec3 c=texture2D(col,q).rgb;
       float l=lum(c);
       outLight+=min(c,vec3(5.5))*smoothstep(.73,1.73,l);
       luminous+=sky(q)*smoothstep(.08,.98,l);
    }
    gl_FragColor=vec4(outLight*.25,luminous*.25);
 }
`,zT=Xl+`
 void main(){
    vec2 dx=vec2(4.,0.)/res;
    vec3 glow=.227027*texture2D(bright,p).rgb;
    glow+=.316216*(texture2D(bright,p+dx*1.384615).rgb+texture2D(bright,p-dx*1.384615).rgb);
    glow+=.070270*(texture2D(bright,p+dx*3.230769).rgb+texture2D(bright,p-dx*3.230769).rgb);
    gl_FragColor=vec4(glow,1.);
 }
`,VT=Xl+`
 void main(){
    vec2 dy=vec2(0.,4.)/res;
    vec3 glow=.227027*texture2D(bleed,p).rgb;
    glow+=.316216*(texture2D(bleed,p+dy*1.384615).rgb+texture2D(bleed,p-dy*1.384615).rgb);
    glow+=.070270*(texture2D(bleed,p+dy*3.230769).rgb+texture2D(bleed,p-dy*3.230769).rgb);
    float r=distSun(p),shafts=0.;
    if(r<.71&&disc.z>0.){
       float visibility=texture2D(aperture,vec2(.5)).r;
       float rnd=noise(gl_FragCoord.xy),w=1.,norm=0.;
       for(int i=0;i<24;i++){
          float f=(float(i)+rnd)/24.;
          vec2 uv=mix(p,disc.xy,f*.963);
          float mass=texture2D(bright,uv).a*onSensor(uv);
          shafts+=w*mass;norm+=w;
          w*=.959;
       }
       shafts/=norm;
       shafts=pow(shafts,1.5)*exp(-r*4.15)*(.035+.965*smoothstep(.008,.94,visibility))*(1.-smoothstep(.47,.71,r));
    }
    gl_FragColor=vec4(glow,shafts);
 }
`;var GT=Xl+`
 uniform mat4 perspective,previous;
 uniform vec3 hero,normal;
 uniform float shutter,rush,blurMix;
 float eyeDepth(vec2 uv){
    float d=texture2D(dep,uv).r*2.-1.;
    return 1./max(.00001,d*perspective[2][3]+perspective[3][3]);
 }
 vec3 pointAt(vec2 uv) {
    vec2 ray=(uv*2.-1.)*vec2(perspective[0][0],perspective[1][1])+perspective[3].xy;
    return vec3(ray,-1.)*eyeDepth(uv);
 }
 
 float occ(vec2 uv,vec3 c,vec3 up,float jitter){
   vec2 axis=vec2(cos(jitter),sin(jitter));mat2 angle=mat2(-.7374,.6755,-.6755,-.7374);
   float sum=0.;
   float radius=clamp(res.y*.074/(-c.z*perspective[1][1]),4.,90.);
   int count=c.z< -12.?6:12;
   for(int i=1;i<=12;i++){
      if(i>count)break;
      axis=angle*axis;float k=float(i)/float(count);
      vec2 uv2=uv+axis*(1.+radius*k*k)/res;
      vec3 dp=pointAt(uv2)-c;
      float d=length(dp);
      sum+=max(0.,dot(up,dp)/max(.0001,d)-.155)*max(0.,1.-d*3.3)*smoothstep(.0008,.003,d);
   }
   return clamp(1.-sum*(1.79/float(count)),.46,1.);
 }
 void main(){
    vec3 pt=pointAt(p);float z=-pt.z;
    vec3 crossN=cross(dFdx(pt),dFdy(pt));
    vec3 up=crossN/max(.0000001,length(crossN));
    if(up.z<0.)up*=-1.;
    float rnd=noise(gl_FragCoord.xy);
    vec4 beauty=texture2D(col,p);
    vec3 color=beauty.rgb;
    // Reproject each point into the previous camera. A held pan keeps the
    // rider in focus while trees, posts and cracks move along distinct arcs.
    vec3 rel=pt-hero;
    float height=dot(normal,rel);
    // Board, wheels, glove and fabric carry a per-sample identity in
    // the scene texture. A tyre touching the road and an outstretched
    // hand remain sharp even when they are level with the asphalt.
    // A half-covered leaf can resolve to the same alpha as a spoke or
    // finger. Confine the identity to the rider's depth envelope. Falling
    // gear can move further from the origin, but keeps full sample coverage.
    float riderDepth=1.-smoothstep(2.28,3.54,abs(z+hero.z));
    float nearby=1.-smoothstep(5.42,10.24,dot(rel,rel));
    float separated=(1.-smoothstep(.05,.46,beauty.a))*(1.-smoothstep(6.,12.,z));
    float playerPresent=1.-step(70.,hero.y);
    float subject=playerPresent*(1.-smoothstep(.765,.814,beauty.a))*max(separated,nearby*riderDepth);
    if(shutter>.00001&&subject<.999){
      vec4 before=previous*vec4(pt,1.);
      // Distance from the sight line weights motion at the guardrail and
      // under the wheels. Keep a clean apex in front of the rider.
      float periphery=smoothstep(.145,.602,length((p-vec2(.5,.52))*vec2(1.13,1.05)));
      float fast=smoothstep(.31,1.23,rush);
      float close=1.-smoothstep(9.,44.,z);
      float distant=smoothstep(29.,153.,z);
      vec2 dp=(p-(before.xy/max(.001,before.w)*.5+.5))*shutter*(1.-subject);
      // Distant forest and skyline follow camera rotation. Perspective
      // already reduces parallax with distance, so do not cut at 67 m.
      // Leave the road ahead legible and elongate the peripheral flow.
      dp*=mix(.72,1.65,periphery)*mix(1.,.47+.38*periphery,distant);
      float limit=mix(.0034+periphery*(.016+.015*close),.0014+.0042*periphery,distant)*(.63+1.12*fast);
      dp*=min(1.,limit/max(length(dp*aspectScale),1.e-6));
      float px=length(dp*res);
      if(px>.78){
        // Stratified gather with a soft shutter. Reject geometry in front
        // of the current pixel, especially a moving hand over the asphalt.
        // Let thin foreground needles expose the slope *behind* them.
        vec3 acc=color*.62;float wsum=.62;
        int taps=px<3.12?4:px<7.1?8:12;
        float vary=.34*periphery*(1.-.68*distant);
        for(int i=0;i<12;i++){
          if(i>=taps)break;
          float k=(float(i)+rnd)/float(taps)-.5;
          vec2 xx=p+dp*k;
          float dz=eyeDepth(xx)-z;
          float front=1.-smoothstep(.042,.073+.056*z,-dz);
          float back=1.-(1.-vary)*smoothstep(.065,.092+z*(.077+.138*periphery),dz);
          float w=(1.-1.65*k*k)*front*back;
          vec4 tap=texture2D(col,xx);
          // Block the reverse leak too. A bright wheel or an orange
          // glove must not leave a streak on the road behind it.
          float atBody=1.-smoothstep(2.3,3.65,abs(z+dz+hero.z));
          float atBoard=(1.-smoothstep(.05,.46,tap.a))*(1.-smoothstep(6.,12.,z+dz));
          w*=1.-playerPresent*(1.-smoothstep(.765,.814,tap.a))*max(atBody,atBoard);
          acc+=tap.rgb*w;wsum+=w;
        }
        color=mix(color,acc/wsum,blurMix*smoothstep(.78,2.1,px)*(.72+.278*periphery));
      }
    }
    
    if(z<26.)color*=mix(1.,occ(p,pt,up,rnd*6.283),1.-smoothstep(7.,26.,z));
    vec2 film=(p-.5)*vec2(1.,.85);
    float edge=smoothstep(.22,.79,length(film));
    // Grade scene-linear radiance. L toggles a reference transform. G
    // selects a negative, which also changes bounce and key in the world.
    float amber=1.-step(.42,abs(stock-1.));
    float north=step(1.5,stock);
    float luma=lum(color);
    float toe=1.-smoothstep(.031,.158,luma);
    color+=toe*(vec3(.0018,.0022,.0027)+.0068*smoothstep(.007,.061,luma));
    if(grade>.0){
       float sunlit=smoothstep(.041,.47,luma);
       float dark=1.-smoothstep(.054,.205,luma);
       vec3 shadow=vec3(.925,1.009,1.084)+amber*vec3(.051,-.017,-.022)+north*vec3(-.052,.036,.089);
       vec3 light=vec3(1.069,1.,.916)+amber*vec3(.097,-.015,-.108)+north*vec3(-.105,.013,.147);
       vec3 tint=mix(shadow,light,sunlit);
       color*=mix(vec3(1.),tint,1.-subject*.36);
       // Reserve headroom for sun-facing rock, road paint and skin. Strong
       // chroma rolls off before the white point, particularly in the sky.
       float high=max(color.r,max(color.g,color.b));
       float low=min(color.r,min(color.g,color.b));
       float chroma=(high-low)/max(.0003,high);
       float saturated=smoothstep(.54,.997,chroma);
       float mids=smoothstep(.012,.139,luma)*(1.-smoothstep(.334,1.06,luma));
       float saturation=.117*mids-.088*saturated*smoothstep(.23,.82,high)-.058*north+.016*amber;
       saturation+=subject*(.034+.032*dark);
       color=mix(vec3(lum(color)),color,1.+saturation);
       float roll=max(0.,high-.63);
       color*=1.-.093*(roll/(.543+roll));
       float slope=smoothstep(.012,.188,luma)-.45;
       color*=1.+(.108-.032*amber+.018*north)*slope;
       color+=dark*vec3(.0031,.0042,.0061)*(.59+.45*amber);
       color+=subject*toe*(vec3(.0012,.0016,.0023)+color*.096);
    }
    color*=1.-edge*(.045+.104*grade);
    if(grade>0.){
      vec4 diffusion=texture2D(lightField,p);
      float visible=texture2D(aperture,vec2(.5)).r;
      float r=distSun(p);
      vec3 gold=vec3(1.,.525,.159);
      float circle=exp(-r*31.)+.25*exp(-r*8.7);
      float fine=exp(-abs(p.y-disc.y)*239.-r*5.45)*smoothstep(.003,.051,r);
      float veil=(1.-.63*subject)*(.74+.26*smoothstep(3.,34.,z));
      vec3 halo=visible*(circle*vec3(.759,.357,.113)+.122*fine*gold);
      vec3 beam=diffusion.a*gold*(.247+amber*.094-.046*north);
      // Low-energy halation over lit edges. Preserve contrast on the
      // person, even while the sun passes across the camera axis.
      vec3 scatterColor=vec3(1.,.942,.848)+amber*vec3(.092,-.008,-.064)+north*vec3(-.227,.012,.157);
      float haloStrength=.153+.055*amber-.036*north;
      color+=grade*(diffusion.rgb*scatterColor*haloStrength*(1.-.59*subject)+veil*(halo+beam));
    }
    gl_FragColor=vec4(max(vec3(0.),color),1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    gl_FragColor.rgb+=grade*.0054*(rnd-.5);
 }
`;function d2(n,e,t){let i=new tr(-1,1,1,-1,0,2),r=new In(2,2),s=n.extensions.has("EXT_color_buffer_float")?Mi:Ln,o=new Pn(1,1,{type:s,depthTexture:new Bi(1,1,di)}),[a,l,c,u]=Array.from({length:4},()=>new Pn(1,1,{type:s,depthBuffer:!1})),h=new lt,d=new lt,f=new z,p=new z,x=new z,m=new z,g=new tt,w=new tt,b=new z,v=new Pt,T=-1,M=0,S=0,y={};for(let[E,P]of Object.entries({col:o.texture,dep:o.depthTexture,bright:a.texture,bleed:l.texture,lightField:c.texture,aperture:u.texture,res:h,aspectScale:d,disc:m,diameter:0,grade:1,stock:0,perspective:e.projectionMatrixInverse,previous:g,hero:f,normal:x,shutter:0,rush:0,blurMix:1}))y[E]={value:P};let _=(E,P,N=!1)=>{let I=new Ui,k=new Kt({uniforms:y,vertexShader:UT,fragmentShader:E,toneMapped:N,depthTest:!1,depthWrite:!1}),U=new ct(r,k);return U.frustumCulled=!1,I.add(U),()=>{n.setRenderTarget(P),n.render(I,i)}},C=[_(OT,u),_(BT,a),_(zT,l),_(VT,c)],A=_(GT,null,!0);return function(E,P,N,I=1,k=0,U=1,V=1,W=0){if(n.getDrawingBufferSize(h),h.x<1||h.y<1)return;if(h.x!==o.width||h.y!==o.height){o.setSize(h.x,h.y),o.samples=Math.min(h.x*h.y>25e5?2:4,n.capabilities.maxSamples);for(let ne of[a,l,c])ne.setSize(Math.ceil(h.x/4),Math.ceil(h.y/4))}d.set(h.x/h.y,1),m.copy(Nn).transformDirection(e.matrixWorldInverse);let G=-m.z;G>.025?(m.applyMatrix4(e.projectionMatrix).multiplyScalar(.5).addScalar(.5),m.z=G):m.set(2,2,0),y.diameter.value=.00466*e.projectionMatrix.elements[5],y.grade.value=U,y.stock.value=U>0?W:0,n.setRenderTarget(o),t(n,e,k);let O=n.autoClear;n.autoClear=!1,n.clearDepth(),n.render(E,e),n.autoClear=O;let Z=$u(Ce(P));x.copy(Z.normal).transformDirection(e.matrixWorldInverse),N?.visible?f.copy(N.position).applyMatrix4(e.matrixWorldInverse):f.set(0,100,0);let _e=k-T,ye=Vn.clamp(I,0,1.35),fe=(.004+.0052*ye+.0029*ye*ye)*Vn.smoothstep(ye,.04,.34)*V,j=_e>.001&&_e<.11&&e.aspect===S&&e.position.distanceToSquared(b)<(.045+43*_e)**2&&Math.abs(e.fov-M)<.42+20*_e&&e.quaternion.angleTo(v)<.014+2.4*_e;if(!V||!fe?y.shutter.value=0:j?(g.multiplyMatrices(w,e.matrixWorld),y.shutter.value=fe/_e):(p.copy(Z.along).transformDirection(e.matrixWorldInverse).multiplyScalar(25*ye*fe),g.makeTranslation(p.x,p.y,p.z).premultiply(e.projectionMatrix),y.shutter.value=1),y.rush.value=ye*V,y.blurMix.value=Math.sqrt(V),w.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),b.copy(e.position),v.copy(e.quaternion),M=e.fov,S=e.aspect,T=k,U>0)for(let ne of C)ne();A()}}var ze=n=>document.querySelector(n),ba=ze("#game"),Ma=ze("#menu"),Qt=ze("#launch"),m2=ze("#label"),g2=ze("h1"),Gh=ze("#hud"),ii=!1,rm=ii&&new URLSearchParams(location.search).has("rolling"),fr=globalThis.rideResources;document.documentElement.style.setProperty("--cover","url("+fr.covers.dolomites+")");ze("#stage").style.setProperty("--gates",ft/600);var zr=Ig(ii?null:fr.sounds),pr=0,f2=0,Kn=!1,no=!1,io=!1;function wa(n){let e=ze("#notice");clearTimeout(f2),e.hidden=!1,e.textContent=n,f2=setTimeout(()=>{e.hidden=!0},1550)}ze("#release").textContent=fr.version||"0.1.0";var cm=ze("#watch"),va=ze("#help"),_a=[...document.querySelectorAll("#modebar button")],HT=[...document.querySelectorAll("#demoKeys kbd")],p2;function WT(){let n=At.input;if(!(!n||p2===n)){p2=n;for(let e of HT){let t=e.dataset.cue,i=t==="left"?n.steer<0:t==="right"?n.steer>0:!!n[t];e.classList.toggle("on",i)}}}var Ki=Lg(),x2="serpentine/0.4/quality",y2="serpentine/0.4/shutter",v2=[1,.52,0],XT=["Полное","Мягкое","Выключено"],Ei,xa=window.matchMedia("(prefers-reduced-motion: reduce)").matches?1:0;try{Ei=window.localStorage;let n=Number(Ei.getItem(x2));Number.isInteger(n)&&n>0&&n<Rl.length&&Ki.select(n);let e=Ei.getItem(y2);e!=null&&["0","1","2"].includes(e)&&(xa=Number(e))}catch{}function _2(){let n=Ki.settings();return ze("#quality span").textContent=n.name+" · "+n.hz+" FPS"}_2();var vn=N1(Ei),ms=kg(Ei),nm=new URLSearchParams(location.search).get("ride"),Ct=nm!=null&&/^[0-3]$/.test(nm)?Number(nm):$n,Vr=!0,At=null,b2=0,je=null,sm=Ct,M2="serpentine/0.5/film",S2=["Кино","Янтарь","Север"],ps=0;try{let n=Ei?.getItem(M2);/^[012][01]$/.test(n)&&(ps=Number(n[0]),Vr=n[1]==="1")}catch{}function w2(){let n=Vr?S2[ps]:"Нейтральный",e=ze("#filmSelect");return e.querySelector("span").textContent=n,e.setAttribute("aria-label","Освещение и цвет · "+n),document.body.dataset.grade=Vr?String(ps):"off",n}function um(n=!1){if(Xe==="load"||Sn)return;n?Vr=!Vr:(ps=(ps+1)%S2.length,Vr=!0);let e=w2();try{Ei?.setItem(M2,String(ps)+Number(Vr))}catch{}(Xe==="ready"||Xe==="pause"||Xe==="finish")&&(Gr(),Wi()),wa("Свет · "+e)}w2();function hm(){Y1(ge,Ct!==2,Ct===1||Ct===$n,Ct===$n)}function Hh(n=!1){if(!At)return;let e=At.fast&&ge.race&&Ct===$n;At=null,n&&(mr=b2),ze("#demo").hidden=!0,e||hm(),gs&&dm()}var Wh=_g(),ge=na(),ro,ga,Kl,om,gs,Xh,Xn,T2,im,Kh,Xe="first",Sa=0,Oh=0,mr=0,ya=!0,qh={},Sn=!1,A2="serpentine/0.5/camera";try{let n=Number(Ei?.getItem(A2));Number.isInteger(n)&&n>=0&&n<Ch.length&&(mr=n)}catch{}function E2(n){if(At&&(At.autoCamera=!1),mr=n,!At)try{Ei?.setItem(A2,String(n))}catch{}(Xe==="ready"||Xe==="pause")&&(Gr(),Wi())}var fs=(...n)=>{};function ql(){if(!Xn||!ro)return;if(Xi.active()){Xi.refresh();return}let n=ba.clientWidth,e=ba.clientHeight;!n||!e||(Xn.setDrawingBufferSize(n,e,ii?1:Ki.ratio(n,e,devicePixelRatio)),ro.aspect=n/e,Xe!=="play"&&gs&&(Gr(),fs("draw initial"),ii||Wi()))}function C2(){if(Xe==="load"||Sn)return;Ki.next();let n=Ki.settings(),e=_2();try{Ei?.setItem(x2,String(Rl.indexOf(n)))}catch{}if(!Xn)return;let t=Kl.sun.shadow;t.mapSize.x!==n.shadow&&(t.map?.dispose(),t.map=null,t.mapSize.set(n.shadow,n.shadow)),ql(),(Xe==="ready"||Xe==="play")&&wa(e)}var am=!1,Uh=new Map;function R2(n){if(am!==n){am=n,Uh.size||gs.group.traverse(e=>{if(e.isMesh)for(let t of Array.isArray(e.material)?e.material:[e.material])Uh.has(t)||Uh.set(t,[t.colorWrite,t.depthWrite])});for(let[e,[t,i]]of Uh)e.colorWrite=n?!1:t,e.depthWrite=n?!1:i}}function Gr(){let n=gs.place(ge);im=Xh.view(ge,mr),R2(!!im.helmet),Object.assign(qh,vg(ge),n,im,{view:mr,look:ro.position.toArray()})}function Wi(){let n=ge.s,e=yt(Ce(n+6),.48);if(Kl.profile(Vr?ps:0),Kl.aim(e),h2(om,n,ge.time+(ge.idleTime||0)),Kh.update(ge),T2(ga,n,am?null:gs.group,J(ge.speed/25,0,1.35),ge.time+(ge.idleTime||0),Vr?1:0,v2[xa],ps),ya){At&&WT();let t=vn.last(),i=t&&ge.time-t.at<2.8;if(ze("#split").hidden=!i,i){let m=t.diff;ze("#split").textContent=t.station+" м  ·  "+Lr(t.at,!0)+(m===null?"":"  ·  "+(m>=0?"+":"−")+Math.abs(m).toFixed(2).replace(".",",")+" с")}ze("#time").textContent=Lr(ge.time),ze("#rank").textContent=At?"":je?je.name:Sl[Ct].name+(vn.clean()?"":" · Тренировка");let r=ms.gap(ge);ze("#gap").hidden=r==null,r!=null&&(ze("#gap").dataset.ahead=String(r<=0),ze("#gap").textContent=jf(r,1)),ze("#speed").textContent=Math.round(ge.speed*3.6),ze("#meters").textContent=Math.min(ft,Math.round(n-Vi*J(1-(n-Vi)/30,0,1)))+" / "+ft+" м";let s=ze("#guide"),o=ze("#load"),a=ze("#target"),l=ge.race&&!ge.fall&&!ge.push,c=ge.fall?null:Qu(n,ge.speed),u=ze("#bend"),h=l&&!je&&n>=480,d=Math.round(Math.abs(ge.slideAngle||0)*180/Math.PI),f=!ge.fall&&d>=4&&((ge.slideHold||0)>.035||ge.check>.14),p=l&&!f&&!ge.checkArmed&&ge.wash>.31&&ge.check<.12&&ge.kick>.73&&ge.regrip<.2,x=l&&ge.brakeIn!=null&&ge.brakeIn<.5&&ge.speed>ge.cornerSpeed+.28;if(o.hidden=!l,l&&(o.dataset.level=f?"drift":p||ge.grip>.97?"slip":ge.grip>.76?"high":"normal",ze("#grip").style.transform="scaleX("+J(ge.grip,0,1)+")"),a.hidden=!(l&&ge.cornerSpeed&&ge.speed>ge.cornerSpeed-1.6&&(ge.brakeIn==null||ge.brakeIn<Math.max(28,ge.speed*2.35))),a.hidden||(a.dataset.warning=String(x),a.textContent=h?B1(ge,c,x,!At):(x?"↓  До ":"Вход  ·  ")+Math.floor(ge.cornerSpeed*3.6)+" км/ч"),s.dataset.warning=String(!!(p||ge.margin>.36)),s.dataset.slide=String(f&&ge.margin<=.16),s.textContent=ge.push?.phase==="ready"&&!At?"↑ или W  ·  Оттолкнуться":ge.fall?"↑ повторить  ·  R с начала":ge.margin>.16?"Кромка дороги":p?"Снос  ·  Уменьшите наклон":f?(ge.puck>.4?"Слайд на шайбе":"Слайд")+"  ·  "+d+"°":ge.brake>.09?"Торможение ногой":ge.puck>.4?ge.check>.27?"Слайд на шайбе":ge.handSide<0?"Левая шайба":"Правая шайба":ge.air>.54?"Торможение воздухом":ge.check>.28?"Скольжение":!ge.race&&ge.speed-ge.recommendation>.44?"↓  До "+Math.floor(3.6*ge.recommendation)+" км/ч":"",s.hidden=!s.textContent,ze("#view").textContent=Ch[mr],u.hidden=!c,c){let m=h&&!At?z1(ge,c):"";u.classList.toggle("left",c.sign<0),u.classList.toggle("tight",c.tight||!!m),u.firstElementChild.textContent=m||(c.meters?c.meters+" м":c.sign<0?"Влево":"Вправо")}if(!At&&!je){let m=Tg(ge);m&&(u.hidden=!0,a.hidden=!1,a.dataset.warning=String(m.includes("S до")||m.startsWith("Держите S")),a.textContent=m)}if(ze("#line").style.transform="scaleX("+J((n-Vi)/(ft-Vi),0,1)+")",je){let m=je.end-je.start;if(ze("#meters").textContent=Math.round(J(n-je.start,0,m))+" / "+m+" м",ze("#line").style.transform="scaleX("+J((n-je.start)/m,0,1)+")",a.hidden=!!ge.fall,a.dataset.warning="false",u.hidden=!0,je.fast){let g=Sg(je,n);je.armed?(s.hidden=!1,s.textContent="Зажмите D, затем W",a.textContent="Держите W  ·  D → A → D"):a.textContent=g==="A"?"←  Держите A":g==="D"?"Держите D  →":"Отпустите D"}else je.armed?(s.hidden=!1,s.textContent="Держите "+je.key+"  ·  W для старта",a.textContent=ge.setup===2?"Фрирайд · зажмите пробел":"Пробел — слайд  ·  F — опора на руку"):a.textContent=wg(je,ge)}}}function lm(n=null){if(Kn=Xe==="load"&&!At&&!rm&&Kn,no=io=!1,n)ge=n;else{let e=At?!At.fast:rm;ge=je?je.startingState():e?na():dh(),Wh.clear()}(!At||At.fast)&&hm(),dm(),vn.reset(Ct,!At&&!n&&!je),ms.reset(Ct,vn.clean(),vn.best(Ct)),ze("#stage").hidden=!0,Kh.reset(),Ki.reset(),Xh.tick(ge,0,!0),qh={}}async function KT(){fs("WebGL init"),Qt.textContent="Подключаем графику…",Xn=new Wu({antialias:!1,preserveDrawingBuffer:ii,powerPreference:"high-performance"}),Xn.shadowMap.enabled=!0,Xn.shadowMap.type=ks,Xn.toneMapping=ol,Xn.toneMappingExposure=1.04,Xn.domElement.addEventListener("webglcontextlost",o=>{o.preventDefault(),zr.set(!1),Sn=!0,Xi.close(),Xe="lost",Ma.hidden=!1,Gh.hidden=!0,Qt.disabled=!1,m2.textContent="Графический контекст потерян",g2.textContent="Спуск прерван",Qt.textContent="Перезагрузить"}),ga=new Ui,ro=new qt(34,1,.04,535),Xh=Fx(ro);let n=async o=>{let a=await fetch(o);if(!a.ok)throw Error("Не удалось загрузить рельеф, HTTP "+a.status);return await a.arrayBuffer()},e,t,i,r=fr;if(fr.bytes){let o=[fr.board,fr.rider],a=p=>fr.bytes[p.split("?")[0]],l=new Map,c=0,u=-1,h=(p,x=a(p))=>{if(Xe!=="load"||Sn)return;l.set(p,Math.min(x,a(p)));let m=Math.floor([...l.values()].reduce((g,w)=>g+w,0)*100/c);m!==u&&(u=m,Qt.style.setProperty("--download",m+"%"),Qt.textContent="Загрузка · "+m+" %")};Qt.dataset.stream="";let d=new rs().setResponseType("arraybuffer"),f=async p=>{let x=await d.loadAsync(p,m=>h(p,m.loaded));if(x.byteLength!==a(p))throw Error("Incomplete file "+p);return h(p),x};try{let p=pp(fr.maps,(m,g,w)=>h(w),m=>{c=o.concat(m).reduce((g,w)=>g+a(w),0),h(o[0],0)}),x=await Promise.all([p,...o.map(f)]);e=x[0],r={board:x[1],rider:x[2]},t=x[3],i=x[4]}catch(p){let x=new Error("Не удалось загрузить ресурсы трассы");throw x.cause=p,x.network=!0,x}finally{delete Qt.dataset.stream,Qt.style.removeProperty("--download")}}else{let o=await Promise.all([pp(fr.maps,(a,l)=>{Qt.textContent="Трасса · "+a+" из "+l}),null,null]);e=o[0],t=o[1],i=o[2]}fs("maps loaded"),Qt.textContent="Освещение и рельеф…",Kl=hx(Xn,ga,ro,e.horizon);let s=Ki.settings().shadow;Kl.sun.shadow.mapSize.set(s,s),fs("lighting ready"),om=u2(e,448,null),ga.add(om),fs("coast ready"),Qt.textContent="Райдер и доска…",gs=await Ix(ga,{...r,reflectedPass:e.massif}),Kh=Dg(ga),fs("actor loaded"),Qt.textContent="Подготовка камеры…",T2=d2(Xn,ro,ux(e,t)),ba.appendChild(Xn.domElement),addEventListener("resize",ql),lm(),fs("resize"),Qt.textContent="Подготовка первого кадра…",ii||await new Promise(o=>setTimeout(o,24)),ql(),document.body.classList.add("riding"),fs("first frame",Xn.info.memory.geometries,Xn.info.memory.textures)}function Bh(n,e,t,i){cancelAnimationFrame(pr),pr=0,zr.set(!1),Xe=i,Ma.hidden=!1,Gh.hidden=!0,g2.textContent=n,m2.textContent=e,Qt.textContent=t,Qt.disabled=!1,fm()}function so(){Xe==="load"&&(Kn=!1),!(Xe!=="play"&&Xe!=="ready")&&(Kn=no=io=!1,Bh("Пауза",Math.round(ge.distance)+" м  ·  "+Math.round(ge.speed*3.6)+" км/ч","Продолжить","pause"))}function qT(){if(je){let c=je.first==null&&ge.s>=je.end,u=c?"Чисто":ge.edge?"Падение":je.first!=null?"Касание":"Время",h=je.name+"  ·  "+(c?"Выход "+Math.round(ge.speed*3.6)+" км/ч  ·  "+Lr(ge.time,!0):"Пройдено "+Math.round((je.first??ge.s)-je.start)+" м из "+(je.end-je.start)+" м");Bh(u,h,"Ещё раз","finish");return}let n=ge.edge?Wh.before(ge):null,e=ms.reason(),t=vn.last()?.record,i=ms.award(),r=Math.min(ft,Math.round(e?.at??ge.fall?.startS??ge.s)),s=ge.edge&&e?r+" м  ·  "+e.velocity+" км/ч  ·  "+e.help:r+" м  ·  "+Lr(ge.time,!0)+"  ·  Пик "+Math.round(ge.peak*3.6)+" км/ч"+(ge.edge?"":i?"  ·  "+i:ge.contacts?"  ·  Касаний края  "+ge.contacts:""),o=!!At;o&&Hh(!0);let a=ge.edge?"Падение":o?"Финиш":t?"Рекорд":"Финиш",l=ze("#stage");if(l.hidden=!0,!ge.edge&&!o&&ge.race&&vn.clean()){l.replaceChildren();for(let[c,u]of vn.splits().entries()){let h=document.createElement("span"),d=document.createElement("small"),f=u.delta;f!=null&&(h.dataset.ahead=String(f<=0)),d.textContent=f==null?"Этап "+(c+1):jf(f,1),h.append(d,document.createTextNode(Lr(u.time,!0))),l.appendChild(h)}l.hidden=!1}Bh(a,s,n?"Вернуться на "+Math.round(n.s)+" м":"Ещё раз","finish")}function YT(n,e=!0){Oh+=n;let t=N2(),i=Kn||no||io?{...t,tuck:Kn?1:t.tuck,check:no?1:t.check,brake:io?1:t.brake}:null;for(;Oh>ea-1e-10;){let r=At?.sample(ge.step);if(At?.autoCamera&&(mr=r.view),yg(ge,r?r.keys:Kn||no||io?i:t),Kn=no=io=!1,Kh.sample(ge),je?je.tick(ge):(Wh.save(ge),vn.tick(ge),ms.tick(ge,vn.clean())),Xh.tick(ge,ea),Oh-=ea,ge.edge||ge.done)break}(e||ii||ge.edge||ge.done)&&(Gr(),(e||!ii&&(ge.edge||ge.done))&&Wi(),zr.update(qh)),(ge.edge||ge.done)&&qT()}function P2(n){if(Xe!=="ready"||ii||Sn||document.hidden)return;let e=(n-Sa)*.001,t=Ki.settings().hz===30?12:20,i=(ge.idleTime||0)>14?Math.min(t,8):t;e>=1/i-.001&&(ge.idleTime=(ge.idleTime||0)+Math.min(.15,e),Sa=n,Gr(),Wi()),pr=requestAnimationFrame(P2)}function I2(n){if(Xe!=="play"||ii)return;let e=Math.max(0,Math.min(.2,(n-Sa)/1e3)),t=Ki.frame(n);t&&Ki.adapt(n,ba.clientWidth,ba.clientHeight,devicePixelRatio)&&ql(),Sa=n,YT(e,t),Xe==="play"&&(pr=requestAnimationFrame(I2))}var zh=!1;async function L2(){if(zh)return!0;let n=Qt.textContent,e=[..._a,ze("#quality"),ze("#filmSelect"),ze("#how"),ze("#openGear"),cm];Xe="load",Qt.disabled=!0,Qt.textContent="Готовим спуск…";for(let t of e)t.disabled=!0;try{if(await KT(),Sn)return!1;zh=!0}catch(t){return console.error(t.cause||t.stack||t),Bh("Не удалось открыть сцену",t.network?"Проверьте соединение и повторите загрузку":"Для заезда нужен WebGL 2","Повторить","lost"),Sn=!0,!1}Qt.textContent=n,Qt.disabled=!1;for(let t of e)t.disabled=!1;return!0}function dm(){ge.setup=At?0:Xi.setup(),Xi.equip(gs,void 0,ge.setup)}var Xi=$g(Ei,{async enter(){if(!(Sn||Xe==="load")){if((Xe==="play"||Xe==="ready")&&so(),!zh){if(!await L2())return;Xe="first"}return R2(!1),{actor:gs,renderer:Xn,viewport:ba}}},restriction(n){return At&&n?"Повтор записан на «Альпине». Ваша доска появится при перехвате управления.":Xe==="pause"&&!je&&!At&&ge.step>0&&ge.setup!==n&&vn.clean()?"Смена типа доски на дистанции снимет этот заезд с зачёта.":""},leave(n){Sn||(n&&!je&&!At&&Xe==="pause"&&ge.step>0&&ge.setup!==Xi.setup()&&(vn.unrank(),ms.reset(Ct,!1,vn.best(Ct))),dm(),ze("#openGear").title="Экипировка · E   /   "+Xi.description(),At&&(ze("#watch").title="Повтор на «Альпине» · V"),ql(),n&&wa(Xi.description()))}});async function Ai(n=!1,e=!1,t=null){if(Xi.open())return;if(Sn){location.reload();return}if(Xe==="load"||Xe==="play"&&!n&&!e)return;let i=Xe;if((i==="play"||i==="ready")&&(cancelAnimationFrame(pr),pr=0),(n||e)&&(Hh(!0),t?(je||(sm=Ct),je=t,Ct=$n):je&&(je=null,Ct=sm),e&&(b2=mr,mr=0,At=Pg(Ct===$n),ze("#demo").hidden=!1)),ii||zr.unlock(),Xe==="first"){if(zh)Xe="load",lm(),Gr(),ii||Wi();else if(!await L2())return}if(cm.blur(),Qt.disabled=!1,Qt.blur(),i!=="first"&&(i==="finish"||n||e)){let r=!je&&i==="finish"&&ge.edge&&!n&&!e?Wh.rewind(ge):null;lm(r)}if(Ma.hidden=!0,Gh.hidden=!ya,je?.armed){if(i!=="ready"||!Kn){Xe="ready",zr.set(!1),Kn=!1,i!=="first"&&(Gr(),Wi()),document.hidden&&so();return}je.armed=!1}if(!At&&ge.push?.phase==="ready"&&!ii){if(!N2().tuck&&!Kn){Xe="ready",zr.set(!0),i!=="first"&&(Gr(),Wi()),zr.update(qh),Sa=performance.now(),document.hidden?so():pr=requestAnimationFrame(P2);return}Kn=!0}Xe="play",Sa=performance.now(),Oh=0,Ki.reset(),ii||(zr.set(!0),document.hidden?so():pr=requestAnimationFrame(I2))}function fm(){ze("#watch span").textContent=(je?sm:Ct)===$n?"Посмотреть гонку":"Посмотреть заезд",ze("#modebar").hidden=!!je,ze("#trials").hidden=!1,ze("#leaveTrial").hidden=!je,ze("#practice span").textContent=je&&!je.fast?"Повторить дугу":"Поворот на 80 км/ч",ze("#sprint span").textContent=je?.fast?"Повторить связку":"Связка на 115 км/ч";let n=ze("#comparison");if(n.hidden=!0,je){ze("#goal").hidden=ze("#record").hidden=!0,ze("#hint").textContent=je.fast?"Держите W. Ведите доску вправо, влево и снова вправо. Меняйте направление, когда меняется подсказка.":"Зажмите "+je.key+" и пробел, затем держите W. Через секунду отпустите пробел. Для опоры на руку добавьте F и отпустите её позже.",je.measure&&(n.hidden=!1,n.textContent=(je.fast?"":`Направление движения и скорость через 1,1 с
`)+je.measure.text+(je.previous?`
Ранее   `+je.previous.text:""));return}_a.forEach(i=>i.setAttribute("aria-pressed",String(Number(i.dataset.mode)===Ct))),ze("#hint").textContent=Xe==="first"&&Ct===$n?"Держите W. На 56 км/ч зажмите D, на 70 отпустите. Второй поворот пройдите на A, тормозите перед третьим.":Sl[Ct].description;let e=vn.best(Ct),t=ze("#goal");t.hidden=Ct!==$n,t.hidden||(t.textContent=e&&Pl(e)?.name==="Золото"?"Золото  ·  Установите новый рекорд":"Цель  ·  "+ms.pursuit(e)),ze("#record").hidden=!e,e&&(ze("#record").textContent="Личный рекорд  ·  "+Lr(e,!0)+(Ct===$n&&Pl(e)?"  ·  "+Pl(e).name:""))}function D2(n){je||n===Ct&&!At||(Hh(),Ct=n,hm(),ge.step>0||!rm&&ge.push?.phase!=="ready"?vn.unrank():vn.reset(Ct),ms.reset(Ct,vn.clean(),vn.best(Ct)),ze("#stage").hidden=!0,fm(),Xe==="ready"&&(Gr(),Wi()),(Xe==="play"||Xe==="ready")&&wa("Управление · "+Sl[Ct].name))}fm();function Vh(n,e=!1){if(Xe==="load"||Sn||!je&&Xe==="play")return;n==null&&(n=je?.side===-1);let t=e?je?.fast?je:Mg():je&&!je.fast&&je.side===(n?-1:1)?je:bg(n);Ai(!0,!1,t)}ze("#practice").addEventListener("click",n=>{ze("#practice").blur(),Vh(n.shiftKey?!0:null)});ze("#sprint").addEventListener("click",()=>{ze("#sprint").blur(),Vh(!1,!0)});ze("#leaveTrial").addEventListener("click",()=>{ze("#leaveTrial").blur(),Ai(!0)});_a.forEach(n=>n.addEventListener("click",()=>{n.blur(),D2(Number(n.dataset.mode))}));ze("#quality").addEventListener("click",()=>{ze("#quality").blur(),C2()});ze("#filmSelect").addEventListener("click",()=>{ze("#filmSelect").blur(),um()});ze("#how").addEventListener("click",()=>va.showModal());ze("#close").addEventListener("click",()=>va.close());va.addEventListener("close",()=>ze("#how").blur());addEventListener("keydown",n=>{if(!Xi.key(n)){if(va.open){n.stopImmediatePropagation(),n.code==="KeyI"&&va.close();return}if(!(n.repeat||n.metaKey||n.altKey||n.ctrlKey||Xe==="load"||Sn)){if(n.code==="KeyE"){n.stopImmediatePropagation(),n.preventDefault(),Xi.start();return}if(n.code==="KeyQ"&&C2(),n.code==="KeyG"&&um(),n.code==="KeyT"&&Vh(n.shiftKey),n.code==="KeyY"&&Vh(!1,!0),/^Digit[1-4]$/.test(n.code)&&(Xe==="ready"||Xe==="play"||Xe==="pause")&&(n.preventDefault(),E2(Number(n.code.at(-1))-1)),n.code==="KeyJ"){xa=(xa+1)%v2.length;try{Ei?.setItem(y2,String(xa))}catch{}(Xe==="ready"||Xe==="pause")&&Wi(),wa("Размытие  ·  "+XT[xa])}n.code==="KeyI"&&!Ma.hidden&&va.showModal(),n.code==="Space"&&n.target.closest?.("button")&&!Ma.hidden&&n.stopImmediatePropagation()}}},!0);var N2=xg(window,n=>{if(n==="replay"&&!Sn&&Xe!=="load"){Ai(!0,!At);return}if(n==="assist"&&Xe!=="load"&&!Sn){let e=_a.findIndex(t=>Number(t.dataset.mode)===Ct);D2(Number(_a[(e+1)%_a.length].dataset.mode))}if(n==="tuck"&&(Xe==="first"||Xe==="load")&&!Sn&&!At){Kn=!0,Xe==="first"&&Ai();return}if(n==="tuck"&&Xe==="ready"){Kn=!0,Ai();return}if(n==="tuck"&&Xe==="finish"){Ai();return}if(n==="tuck"&&Xe==="play"&&ge.fall){cancelAnimationFrame(pr),pr=0,ge.edge=!0,Xe="finish",Ai();return}if(n==="grade"&&!Sn){um(!0);return}Xe==="load"||Xe==="first"||Sn||(At&&Xe==="play"&&["left","right","tuck","brake","air","hand","check"].includes(n)&&Hh(),n==="check"&&Xe==="play"&&!ge.push&&!ge.fall&&(no=!0),n==="tuck"&&Xe==="play"&&!ge.push&&!ge.fall&&ge.speed<3.72&&(Kn=!0),n==="brake"&&Xe==="play"&&!ge.push&&!ge.fall&&(io=!0),n==="audio"&&wa(zr.toggle()?"Звук включён":"Звук выключен"),n==="pause"&&(Xe==="pause"?Ai():so()),n==="restart"&&Ai(!0),n==="camera"&&E2((mr+1)%Ch.length),n==="info"&&(ya=!ya,Gh.hidden=!ya||!["play","ready"].includes(Xe),ya&&Xe==="ready"&&Wi()))});addEventListener("keydown",n=>{n.code==="Enter"&&!Ma.hidden&&!n.target.closest?.("button,a")&&!n.repeat&&(n.preventDefault(),Ai())});cm.addEventListener("click",()=>Ai(!0,!0));Qt.addEventListener("click",()=>Ai());addEventListener("blur",so);document.addEventListener("visibilitychange",()=>{document.hidden&&so()});})();
