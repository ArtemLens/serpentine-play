globalThis.rideResources={"maps":{"horizon":"./assets/horizon.png?v=e39ecca6","laurel":"./assets/laurel.png?v=84a362af","needles":"./assets/needles.png?v=d7e9cbc8","treeline":"./assets/treeline.png?v=47eecdf","limestone":"./assets/limestone.png?v=62b24bae","massif":"./assets/massif.png?v=ea64cfc3","western":"./assets/western.png?v=6ffb9381","cloudbank":"./assets/cloudbank.png?v=836b3371","bank":"./assets/bank.jpg?v=6cd897ba","bankN":"./assets/bankN.jpg?v=76428937","pebble":"./assets/pebble.jpg?v=fbc719b0","veg":"./assets/veg.png?v=6299e857","asphalt":"./assets/asphalt.jpg?v=a96dd6a0","aero":"./assets/aero.jpg?v=1e7ad257","clean":"./assets/clean.jpg?v=27c66ef7","roadN":"./assets/roadN.jpg?v=25dc3464","stone":"./assets/stone.jpg?v=d3d6d42e","stoneN":"./assets/stoneN.jpg?v=dc31b138","dirt":"./assets/dirt.jpg?v=ab491603","soil":"./assets/soil.jpg?v=cb697932"},"sounds":{"rolling":"./assets/rolling.mp3?v=7bbc7e6","carve":"./assets/carve.mp3?v=6cd5544e","air":"./assets/air.mp3?v=f06fbe63","shirt":"./assets/shirt.mp3?v=72ec2340","skid":"./assets/skid.mp3?v=12a0c259","contact":"./assets/contact.mp3?v=10d0f0c8","alpine":"./assets/alpine.mp3?v=b623238b","cascade":"./assets/cascade.mp3?v=fa80a037"},"covers":{"dolomites":"./assets/dolomites.jpg?v=2c3e3bdd","madeira":"./assets/madeira.jpg?v=58f4cf40","costa":"./assets/costa.jpg?v=6e6a2620"},"version":"0.5.0","defaultPlace":"dolomites","ridges":"./assets/ridges.bin?v=713a9acf","basin":"./assets/basin.bin?v=c87f895d","board":"./assets/board.glb?v=b5e486d5","rider":"./assets/rider.glb?v=6d20e7ec","bytes":{"./assets/horizon.png":1826893,"./assets/laurel.png":2632819,"./assets/needles.png":2286361,"./assets/treeline.png":3110155,"./assets/limestone.png":3784658,"./assets/massif.png":2687787,"./assets/western.png":2388671,"./assets/cloudbank.png":2309572,"./assets/bank.jpg":3399918,"./assets/bankN.jpg":4023813,"./assets/pebble.jpg":2227207,"./assets/veg.png":3442037,"./assets/asphalt.jpg":731707,"./assets/aero.jpg":635143,"./assets/clean.jpg":697630,"./assets/roadN.jpg":776360,"./assets/stone.jpg":927082,"./assets/stoneN.jpg":1146788,"./assets/dirt.jpg":872985,"./assets/soil.jpg":826834,"./assets/ridges.bin":320404,"./assets/basin.bin":19012856,"./assets/board.glb":7228676,"./assets/rider.glb":21428404,"./assets/dolomites.jpg":1010227,"./assets/madeira.jpg":670497,"./assets/costa.jpg":801963}};
(()=>{/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var X0=0,Sd=1,Y0=2;var Dr=1,q0=2,Fo=3,Bi=0,Fn=1,rt=2,ji=0,vr=1,ic=2,Ed=3,Td=4,J0=5;var Ys=100,j0=101,Z0=102,$0=103,em=104,tm=200,nm=201,im=202,sm=203,vl=204,yl=205,rm=206,om=207,am=208,cm=209,lm=210,um=211,hm=212,dm=213,fm=214,wl=0,_l=1,Ml=2,yr=3,bl=4,Sl=5,El=6,Tl=7,Cd=0,pm=1,mm=2,Ii=0,Bd=1,Dd=2,Rd=3,Id=4,Pd=5,Fd=6,sc=7,md="attached",gm="detached",Ld=300,Zs=301,Rr=302,Jl=303,jl=304,rc=306,gi=1e3,Qn=1001,wo=1002,dn=1003,Zl=1004;var Ir=1005;var jt=1006,Lo=1007;var ri=1008;var Bn=1009,Ud=1010,Nd=1011,Uo=1012,$l=1013,oi=1014,ai=1015,Ai=1016,eu=1017,tu=1018,No=1020,kd=35902,zd=35899,Od=1021,Gd=1022,ci=1023,Vi=1026,$s=1027,ko=1028,nu=1029,er=1030,iu=1031;var su=1033,oc=33776,ac=33777,cc=33778,lc=33779,ru=35840,ou=35841,au=35842,cu=35843,lu=36196,uu=37492,hu=37496,du=37488,fu=37489,uc=37490,pu=37491,mu=37808,gu=37809,Au=37810,xu=37811,vu=37812,yu=37813,wu=37814,_u=37815,Mu=37816,bu=37817,Su=37818,Eu=37819,Tu=37820,Cu=37821,Bu=36492,Du=36494,Ru=36495,Iu=36283,Pu=36284,hc=36285,Fu=36286,Am=2200,xm=2201,vm=2202,wr=2300,_r=2301,xl=2302,gd=2303,gr=2400,Ar=2401,Ra=2402,Lu=2500,ym=2501,Qd=0,dc=1,zo=2,wm=3200,Pr=3201;var Uu=0,_m=1,Pi="",Xt="srgb",Pn="srgb-linear",Ia="linear",Dt="srgb";var mr=7680;var Ad=519,Mm=512,bm=513,Sm=514,Nu=515,Em=516,Tm=517,ku=518,Cm=519,Cl=35044,Bs=35048;var Hd="300 es",Ti=2e3,_o=2001;function O2(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function G2(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Mo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Bm(){let n=Mo("canvas");return n.style.display="block",n}var l0={},bo=null;function Pa(...n){let e="THREE."+n.shift();bo?bo("log",e,...n):console.log(e,...n)}function Dm(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function qe(...n){n=Dm(n);let e="THREE."+n.shift();if(bo)bo("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function ot(...n){n=Dm(n);let e="THREE."+n.shift();if(bo)bo("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function xr(...n){let e=n.join(" ");e in l0||(l0[e]=!0,qe(...n))}function Rm(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var Im={[wl]:_l,[Ml]:El,[bl]:Tl,[yr]:Sl,[_l]:wl,[El]:Ml,[Tl]:bl,[Sl]:yr},Di=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},En=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],u0=1234567,Ba=Math.PI/180,Mr=180/Math.PI;function Ci(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(En[n&255]+En[n>>8&255]+En[n>>16&255]+En[n>>24&255]+"-"+En[e&255]+En[e>>8&255]+"-"+En[e>>16&15|64]+En[e>>24&255]+"-"+En[t&63|128]+En[t>>8&255]+"-"+En[t>>16&255]+En[t>>24&255]+En[i&255]+En[i>>8&255]+En[i>>16&255]+En[i>>24&255]).toLowerCase()}function wt(n,e,t){return Math.max(e,Math.min(t,n))}function Vd(n,e){return(n%e+e)%e}function Q2(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function H2(n,e,t){return n!==e?(t-n)/(e-n):0}function Da(n,e,t){return(1-t)*n+t*e}function V2(n,e,t,i){return Da(n,e,1-Math.exp(-t*i))}function W2(n,e=1){return e-Math.abs(Vd(n,e*2)-e)}function K2(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function X2(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Y2(n,e){return n+Math.floor(Math.random()*(e-n+1))}function q2(n,e){return n+Math.random()*(e-n)}function J2(n){return n*(.5-Math.random())}function j2(n){n!==void 0&&(u0=n);let e=u0+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Z2(n){return n*Ba}function $2(n){return n*Mr}function ex(n){return(n&n-1)===0&&n!==0}function tx(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function nx(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function ix(n,e,t,i,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+i)/2),u=o((e+i)/2),h=r((e-i)/2),d=o((e-i)/2),f=r((i-e)/2),p=o((i-e)/2);switch(s){case"XYX":n.set(a*u,l*h,l*d,a*c);break;case"YZY":n.set(l*d,a*u,l*h,a*c);break;case"ZXZ":n.set(l*h,l*d,a*u,a*c);break;case"XZX":n.set(a*u,l*p,l*f,a*c);break;case"YXY":n.set(l*f,a*u,l*p,a*c);break;case"ZYZ":n.set(l*p,l*f,a*u,a*c);break;default:qe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ei(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function Pt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var Fi={DEG2RAD:Ba,RAD2DEG:Mr,generateUUID:Ci,clamp:wt,euclideanModulo:Vd,mapLinear:Q2,inverseLerp:H2,lerp:Da,damp:V2,pingpong:W2,smoothstep:K2,smootherstep:X2,randInt:Y2,randFloat:q2,randFloatSpread:J2,seededRandom:j2,degToRad:Z2,radToDeg:$2,isPowerOfTwo:ex,ceilPowerOfTwo:tx,floorPowerOfTwo:nx,setQuaternionFromProperEuler:ix,normalize:Pt,denormalize:Ei},Jd=class Jd{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=wt(this.x,e.x,t.x),this.y=wt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=wt(this.x,e,t),this.y=wt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(wt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(wt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Jd.prototype.isVector2=!0;var Je=Jd,Ft=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let l=i[s+0],c=i[s+1],u=i[s+2],h=i[s+3],d=r[o+0],f=r[o+1],p=r[o+2],A=r[o+3];if(h!==A||l!==d||c!==f||u!==p){let m=l*d+c*f+u*p+h*A;m<0&&(d=-d,f=-f,p=-p,A=-A,m=-m);let g=1-a;if(m<.9995){let w=Math.acos(m),y=Math.sin(w);g=Math.sin(g*w)/y,a=Math.sin(a*w)/y,l=l*g+d*a,c=c*g+f*a,u=u*g+p*a,h=h*g+A*a}else{l=l*g+d*a,c=c*g+f*a,u=u*g+p*a,h=h*g+A*a;let w=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=w,c*=w,u*=w,h*=w}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],u=i[s+3],h=r[o],d=r[o+1],f=r[o+2],p=r[o+3];return e[t]=a*p+u*h+l*f-c*d,e[t+1]=l*p+u*d+c*h-a*f,e[t+2]=c*p+u*f+a*d-l*h,e[t+3]=u*p-a*h-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(s/2),h=a(r/2),d=l(i/2),f=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=d*u*h+c*f*p,this._y=c*f*h-d*u*p,this._z=c*u*p+d*f*h,this._w=c*u*h-d*f*p;break;case"YXZ":this._x=d*u*h+c*f*p,this._y=c*f*h-d*u*p,this._z=c*u*p-d*f*h,this._w=c*u*h+d*f*p;break;case"ZXY":this._x=d*u*h-c*f*p,this._y=c*f*h+d*u*p,this._z=c*u*p+d*f*h,this._w=c*u*h-d*f*p;break;case"ZYX":this._x=d*u*h-c*f*p,this._y=c*f*h+d*u*p,this._z=c*u*p-d*f*h,this._w=c*u*h+d*f*p;break;case"YZX":this._x=d*u*h+c*f*p,this._y=c*f*h+d*u*p,this._z=c*u*p-d*f*h,this._w=c*u*h-d*f*p;break;case"XZY":this._x=d*u*h-c*f*p,this._y=c*f*h-d*u*p,this._z=c*u*p+d*f*h,this._w=c*u*h+d*f*p;break;default:qe("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],h=t[10],d=i+a+h;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(i>a&&i>h){let f=2*Math.sqrt(1+i-a-h);this._w=(u-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>h){let f=2*Math.sqrt(1+a-i-h);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+h-i-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(wt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-i*c,this._z=r*u+o*c+i*l-s*a,this._w=o*u-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},jd=class jd{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(h0.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(h0.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*i),u=2*(a*t-r*s),h=2*(r*i-o*t);return this.x=t+l*c+o*h-a*u,this.y=i+l*u+a*c-r*h,this.z=s+l*h+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=wt(this.x,e.x,t.x),this.y=wt(this.y,e.y,t.y),this.z=wt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=wt(this.x,e,t),this.y=wt(this.y,e,t),this.z=wt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(wt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Oh.copy(this).projectOnVector(e),this.sub(Oh)}reflect(e){return this.sub(Oh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(wt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};jd.prototype.isVector3=!0;var z=jd,Oh=new z,h0=new Ft,Zd=class Zd{constructor(e,t,i,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c)}set(e,t,i,s,r,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],h=i[7],d=i[2],f=i[5],p=i[8],A=s[0],m=s[3],g=s[6],w=s[1],y=s[4],v=s[7],S=s[2],_=s[5],E=s[8];return r[0]=o*A+a*w+l*S,r[3]=o*m+a*y+l*_,r[6]=o*g+a*v+l*E,r[1]=c*A+u*w+h*S,r[4]=c*m+u*y+h*_,r[7]=c*g+u*v+h*E,r[2]=d*A+f*w+p*S,r[5]=d*m+f*y+p*_,r[8]=d*g+f*v+p*E,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-i*r*u+i*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*o-a*c,d=a*l-u*r,f=c*r-o*l,p=t*h+i*d+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let A=1/p;return e[0]=h*A,e[1]=(s*c-u*i)*A,e[2]=(a*i-s*o)*A,e[3]=d*A,e[4]=(u*t-s*l)*A,e[5]=(s*r-a*t)*A,e[6]=f*A,e[7]=(i*l-c*t)*A,e[8]=(o*t-i*r)*A,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return xr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Gh.makeScale(e,t)),this}rotate(e){return xr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Gh.makeRotation(-e)),this}translate(e,t){return xr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Gh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Zd.prototype.isMatrix3=!0;var dt=Zd,Gh=new dt,d0=new dt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),f0=new dt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function sx(){let n={enabled:!0,workingColorSpace:Pn,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Dt&&(s.r=vs(s.r),s.g=vs(s.g),s.b=vs(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Dt&&(s.r=yo(s.r),s.g=yo(s.g),s.b=yo(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Pi?Ia:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return xr("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return xr("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Pn]:{primaries:e,whitePoint:i,transfer:Ia,toXYZ:d0,fromXYZ:f0,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Xt},outputColorSpaceConfig:{drawingBufferColorSpace:Xt}},[Xt]:{primaries:e,whitePoint:i,transfer:Dt,toXYZ:d0,fromXYZ:f0,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Xt}}}),n}var yt=sx();function vs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function yo(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var ro,Bl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{ro===void 0&&(ro=Mo("canvas")),ro.width=e.width,ro.height=e.height;let s=ro.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=ro}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Mo("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=vs(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(vs(t[i]/255)*255):t[i]=vs(t[i]);return{data:t,width:e.width,height:e.height}}else return qe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},rx=0,So=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:rx++}),this.uuid=Ci(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Qh(s[o].image)):r.push(Qh(s[o]))}else r=Qh(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Qh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Bl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(qe("Texture: Unable to serialize Texture."),{})}var ox=0,Hh=new z,gn=class n extends Di{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Qn,s=Qn,r=jt,o=ri,a=ci,l=Bn,c=n.DEFAULT_ANISOTROPY,u=Pi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ox++}),this.uuid=Ci(),this.name="",this.source=new So(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Je(0,0),this.repeat=new Je(1,1),this.center=new Je(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new dt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Hh).x}get height(){return this.source.getSize(Hh).y}get depth(){return this.source.getSize(Hh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){qe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){qe(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ld)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case gi:e.x=e.x-Math.floor(e.x);break;case Qn:e.x=e.x<0?0:1;break;case wo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case gi:e.y=e.y-Math.floor(e.y);break;case Qn:e.y=e.y<0?0:1;break;case wo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};gn.DEFAULT_IMAGE=null;gn.DEFAULT_MAPPING=Ld;gn.DEFAULT_ANISOTROPY=1;var $d=class $d{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],u=l[4],h=l[8],d=l[1],f=l[5],p=l[9],A=l[2],m=l[6],g=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-A)<.01&&Math.abs(p-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+A)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(c+1)/2,v=(f+1)/2,S=(g+1)/2,_=(u+d)/4,E=(h+A)/4,x=(p+m)/4;return y>v&&y>S?y<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(y),s=_/i,r=E/i):v>S?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=_/s,r=x/s):S<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),i=E/r,s=x/r),this.set(i,s,r,t),this}let w=Math.sqrt((m-p)*(m-p)+(h-A)*(h-A)+(d-u)*(d-u));return Math.abs(w)<.001&&(w=1),this.x=(m-p)/w,this.y=(h-A)/w,this.z=(d-u)/w,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=wt(this.x,e.x,t.x),this.y=wt(this.y,e.y,t.y),this.z=wt(this.z,e.z,t.z),this.w=wt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=wt(this.x,e,t),this.y=wt(this.y,e,t),this.z=wt(this.z,e,t),this.w=wt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(wt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};$d.prototype.isVector4=!0;var bt=$d,Dl=class extends Di{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:jt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new bt(0,0,e,t),this.scissorTest=!1,this.viewport=new bt(0,0,e,t),this.textures=[];let s={width:e,height:t,depth:i.depth},r=new gn(s),o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:jt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new So(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Cn=class extends Dl{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Fa=class extends gn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=dn,this.minFilter=dn,this.wrapR=Qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Rl=class extends gn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=dn,this.minFilter=dn,this.wrapR=Qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ql=class ql{constructor(e,t,i,s,r,o,a,l,c,u,h,d,f,p,A,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c,u,h,d,f,p,A,m)}set(e,t,i,s,r,o,a,l,c,u,h,d,f,p,A,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=i,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=u,g[10]=h,g[14]=d,g[3]=f,g[7]=p,g[11]=A,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ql().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/oo.setFromMatrixColumn(e,0).length(),r=1/oo.setFromMatrixColumn(e,1).length(),o=1/oo.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let d=o*u,f=o*h,p=a*u,A=a*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=f+p*c,t[5]=d-A*c,t[9]=-a*l,t[2]=A-d*c,t[6]=p+f*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*u,f=l*h,p=c*u,A=c*h;t[0]=d+A*a,t[4]=p*a-f,t[8]=o*c,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=f*a-p,t[6]=A+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*u,f=l*h,p=c*u,A=c*h;t[0]=d-A*a,t[4]=-o*h,t[8]=p+f*a,t[1]=f+p*a,t[5]=o*u,t[9]=A-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*u,f=o*h,p=a*u,A=a*h;t[0]=l*u,t[4]=p*c-f,t[8]=d*c+A,t[1]=l*h,t[5]=A*c+d,t[9]=f*c-p,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,f=o*c,p=a*l,A=a*c;t[0]=l*u,t[4]=A-d*h,t[8]=p*h+f,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=f*h+p,t[10]=d-A*h}else if(e.order==="XZY"){let d=o*l,f=o*c,p=a*l,A=a*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=d*h+A,t[5]=o*u,t[9]=f*h-p,t[2]=p*h-f,t[6]=a*u,t[10]=A*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ax,e,cx)}lookAt(e,t,i){let s=this.elements;return ti.subVectors(e,t),ti.lengthSq()===0&&(ti.z=1),ti.normalize(),Gs.crossVectors(i,ti),Gs.lengthSq()===0&&(Math.abs(i.z)===1?ti.x+=1e-4:ti.z+=1e-4,ti.normalize(),Gs.crossVectors(i,ti)),Gs.normalize(),Kc.crossVectors(ti,Gs),s[0]=Gs.x,s[4]=Kc.x,s[8]=ti.x,s[1]=Gs.y,s[5]=Kc.y,s[9]=ti.y,s[2]=Gs.z,s[6]=Kc.z,s[10]=ti.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],h=i[5],d=i[9],f=i[13],p=i[2],A=i[6],m=i[10],g=i[14],w=i[3],y=i[7],v=i[11],S=i[15],_=s[0],E=s[4],x=s[8],b=s[12],C=s[1],M=s[5],B=s[9],I=s[13],P=s[2],F=s[6],N=s[10],D=s[14],k=s[3],O=s[7],V=s[11],H=s[15];return r[0]=o*_+a*C+l*P+c*k,r[4]=o*E+a*M+l*F+c*O,r[8]=o*x+a*B+l*N+c*V,r[12]=o*b+a*I+l*D+c*H,r[1]=u*_+h*C+d*P+f*k,r[5]=u*E+h*M+d*F+f*O,r[9]=u*x+h*B+d*N+f*V,r[13]=u*b+h*I+d*D+f*H,r[2]=p*_+A*C+m*P+g*k,r[6]=p*E+A*M+m*F+g*O,r[10]=p*x+A*B+m*N+g*V,r[14]=p*b+A*I+m*D+g*H,r[3]=w*_+y*C+v*P+S*k,r[7]=w*E+y*M+v*F+S*O,r[11]=w*x+y*B+v*N+S*V,r[15]=w*b+y*I+v*D+S*H,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],d=e[10],f=e[14],p=e[3],A=e[7],m=e[11],g=e[15],w=l*f-c*d,y=a*f-c*h,v=a*d-l*h,S=o*f-c*u,_=o*d-l*u,E=o*h-a*u;return t*(A*w-m*y+g*v)-i*(p*w-m*S+g*_)+s*(p*y-A*S+g*E)-r*(p*v-A*_+m*E)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],u=e[10];return t*(o*u-a*c)-i*(r*u-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],d=e[10],f=e[11],p=e[12],A=e[13],m=e[14],g=e[15],w=t*a-i*o,y=t*l-s*o,v=t*c-r*o,S=i*l-s*a,_=i*c-r*a,E=s*c-r*l,x=u*A-h*p,b=u*m-d*p,C=u*g-f*p,M=h*m-d*A,B=h*g-f*A,I=d*g-f*m,P=w*I-y*B+v*M+S*C-_*b+E*x;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/P;return e[0]=(a*I-l*B+c*M)*F,e[1]=(s*B-i*I-r*M)*F,e[2]=(A*E-m*_+g*S)*F,e[3]=(d*_-h*E-f*S)*F,e[4]=(l*C-o*I-c*b)*F,e[5]=(t*I-s*C+r*b)*F,e[6]=(m*v-p*E-g*y)*F,e[7]=(u*E-d*v+f*y)*F,e[8]=(o*B-a*C+c*x)*F,e[9]=(i*C-t*B-r*x)*F,e[10]=(p*_-A*v+g*w)*F,e[11]=(h*v-u*_-f*w)*F,e[12]=(a*b-o*M-l*x)*F,e[13]=(t*M-i*b+s*x)*F,e[14]=(A*y-p*S-m*w)*F,e[15]=(u*S-h*y+d*w)*F,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+i,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,h=a+a,d=r*c,f=r*u,p=r*h,A=o*u,m=o*h,g=a*h,w=l*c,y=l*u,v=l*h,S=i.x,_=i.y,E=i.z;return s[0]=(1-(A+g))*S,s[1]=(f+v)*S,s[2]=(p-y)*S,s[3]=0,s[4]=(f-v)*_,s[5]=(1-(d+g))*_,s[6]=(m+w)*_,s[7]=0,s[8]=(p+y)*E,s[9]=(m-w)*E,s[10]=(1-(d+A))*E,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let o=oo.set(s[0],s[1],s[2]).length(),a=oo.set(s[4],s[5],s[6]).length(),l=oo.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Mi.copy(this);let c=1/o,u=1/a,h=1/l;return Mi.elements[0]*=c,Mi.elements[1]*=c,Mi.elements[2]*=c,Mi.elements[4]*=u,Mi.elements[5]*=u,Mi.elements[6]*=u,Mi.elements[8]*=h,Mi.elements[9]*=h,Mi.elements[10]*=h,t.setFromRotationMatrix(Mi),i.x=o,i.y=a,i.z=l,this}makePerspective(e,t,i,s,r,o,a=Ti,l=!1){let c=this.elements,u=2*r/(t-e),h=2*r/(i-s),d=(t+e)/(t-e),f=(i+s)/(i-s),p,A;if(l)p=r/(o-r),A=o*r/(o-r);else if(a===Ti)p=-(o+r)/(o-r),A=-2*o*r/(o-r);else if(a===_o)p=-o/(o-r),A=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=A,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=Ti,l=!1){let c=this.elements,u=2/(t-e),h=2/(i-s),d=-(t+e)/(t-e),f=-(i+s)/(i-s),p,A;if(l)p=1/(o-r),A=o/(o-r);else if(a===Ti)p=-2/(o-r),A=-(o+r)/(o-r);else if(a===_o)p=-1/(o-r),A=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=h,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=A,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};ql.prototype.isMatrix4=!0;var tt=ql,oo=new z,Mi=new tt,ax=new z(0,0,0),cx=new z(1,1,1),Gs=new z,Kc=new z,ti=new z,p0=new tt,m0=new Ft,ys=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],h=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(wt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-wt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(wt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-wt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(wt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-wt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:qe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return p0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(p0,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return m0.setFromEuler(this),this.setFromQuaternion(m0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ys.DEFAULT_ORDER="XYZ";var La=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},lx=0,g0=new z,ao=new Ft,fs=new tt,Xc=new z,wa=new z,ux=new z,hx=new Ft,A0=new z(1,0,0),x0=new z(0,1,0),v0=new z(0,0,1),y0={type:"added"},dx={type:"removed"},co={type:"childadded",child:null},Vh={type:"childremoved",child:null},Ot=class n extends Di{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:lx++}),this.uuid=Ci(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new z,t=new ys,i=new Ft,s=new z(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new tt},normalMatrix:{value:new dt}}),this.matrix=new tt,this.matrixWorld=new tt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new La,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ao.setFromAxisAngle(e,t),this.quaternion.multiply(ao),this}rotateOnWorldAxis(e,t){return ao.setFromAxisAngle(e,t),this.quaternion.premultiply(ao),this}rotateX(e){return this.rotateOnAxis(A0,e)}rotateY(e){return this.rotateOnAxis(x0,e)}rotateZ(e){return this.rotateOnAxis(v0,e)}translateOnAxis(e,t){return g0.copy(e).applyQuaternion(this.quaternion),this.position.add(g0.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(A0,e)}translateY(e){return this.translateOnAxis(x0,e)}translateZ(e){return this.translateOnAxis(v0,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(fs.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Xc.copy(e):Xc.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),wa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?fs.lookAt(wa,Xc,this.up):fs.lookAt(Xc,wa,this.up),this.quaternion.setFromRotationMatrix(fs),s&&(fs.extractRotation(s.matrixWorld),ao.setFromRotationMatrix(fs),this.quaternion.premultiply(ao.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ot("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(y0),co.child=e,this.dispatchEvent(co),co.child=null):ot("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(dx),Vh.child=e,this.dispatchEvent(Vh),Vh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),fs.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),fs.multiply(e.parent.matrixWorld)),e.applyMatrix4(fs),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(y0),co.child=e,this.dispatchEvent(co),co.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wa,e,ux),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wa,hx,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),this.static!==!1&&(s.static=this.static),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),d=o(e.skeletons),f=o(e.animations),p=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),p.length>0&&(i.nodes=p)}return i.object=s,i;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};Ot.DEFAULT_UP=new z(0,1,0);Ot.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ot.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Yt=class extends Ot{constructor(){super(),this.isGroup=!0,this.type="Group"}},fx={type:"move"},Eo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Yt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Yt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Yt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let A of e.hand.values()){let m=t.getJointPose(A,i),g=this._getHandJoint(c,A);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(fx)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Yt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Pm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Qs={h:0,s:0,l:0},Yc={h:0,s:0,l:0};function Wh(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Ge=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Xt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,yt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=yt.workingColorSpace){return this.r=e,this.g=t,this.b=i,yt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=yt.workingColorSpace){if(e=Vd(e,1),t=wt(t,0,1),i=wt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=Wh(o,r,e+1/3),this.g=Wh(o,r,e),this.b=Wh(o,r,e-1/3)}return yt.colorSpaceToWorking(this,s),this}setStyle(e,t=Xt){function i(r){r!==void 0&&parseFloat(r)<1&&qe("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:qe("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);qe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Xt){let i=Pm[e.toLowerCase()];return i!==void 0?this.setHex(i,t):qe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=vs(e.r),this.g=vs(e.g),this.b=vs(e.b),this}copyLinearToSRGB(e){return this.r=yo(e.r),this.g=yo(e.g),this.b=yo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Xt){return yt.workingToColorSpace(Tn.copy(this),e),Math.round(wt(Tn.r*255,0,255))*65536+Math.round(wt(Tn.g*255,0,255))*256+Math.round(wt(Tn.b*255,0,255))}getHexString(e=Xt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=yt.workingColorSpace){yt.workingToColorSpace(Tn.copy(this),t);let i=Tn.r,s=Tn.g,r=Tn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case i:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-i)/h+2;break;case r:l=(i-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=yt.workingColorSpace){return yt.workingToColorSpace(Tn.copy(this),t),e.r=Tn.r,e.g=Tn.g,e.b=Tn.b,e}getStyle(e=Xt){yt.workingToColorSpace(Tn.copy(this),e);let t=Tn.r,i=Tn.g,s=Tn.b;return e!==Xt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Qs),this.setHSL(Qs.h+e,Qs.s+t,Qs.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Qs),e.getHSL(Yc);let i=Da(Qs.h,Yc.h,t),s=Da(Qs.s,Yc.s,t),r=Da(Qs.l,Yc.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Tn=new Ge;Ge.NAMES=Pm;var Ua=class n{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ge(e),this.density=t}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var ws=class extends Ot{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ys,this.environmentIntensity=1,this.environmentRotation=new ys,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},bi=new z,ps=new z,Kh=new z,ms=new z,lo=new z,uo=new z,w0=new z,Xh=new z,Yh=new z,qh=new z,Jh=new bt,jh=new bt,Zh=new bt,Xs=class n{constructor(e=new z,t=new z,i=new z){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),bi.subVectors(e,t),s.cross(bi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){bi.subVectors(s,t),ps.subVectors(i,t),Kh.subVectors(e,t);let o=bi.dot(bi),a=bi.dot(ps),l=bi.dot(Kh),c=ps.dot(ps),u=ps.dot(Kh),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;let d=1/h,f=(c*l-a*u)*d,p=(o*u-a*l)*d;return r.set(1-f-p,p,f)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,ms)===null?!1:ms.x>=0&&ms.y>=0&&ms.x+ms.y<=1}static getInterpolation(e,t,i,s,r,o,a,l){return this.getBarycoord(e,t,i,s,ms)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ms.x),l.addScaledVector(o,ms.y),l.addScaledVector(a,ms.z),l)}static getInterpolatedAttribute(e,t,i,s,r,o){return Jh.setScalar(0),jh.setScalar(0),Zh.setScalar(0),Jh.fromBufferAttribute(e,t),jh.fromBufferAttribute(e,i),Zh.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Jh,r.x),o.addScaledVector(jh,r.y),o.addScaledVector(Zh,r.z),o}static isFrontFacing(e,t,i,s){return bi.subVectors(i,t),ps.subVectors(e,t),bi.cross(ps).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return bi.subVectors(this.c,this.b),ps.subVectors(this.a,this.b),bi.cross(ps).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;lo.subVectors(s,i),uo.subVectors(r,i),Xh.subVectors(e,i);let l=lo.dot(Xh),c=uo.dot(Xh);if(l<=0&&c<=0)return t.copy(i);Yh.subVectors(e,s);let u=lo.dot(Yh),h=uo.dot(Yh);if(u>=0&&h<=u)return t.copy(s);let d=l*h-u*c;if(d<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(i).addScaledVector(lo,o);qh.subVectors(e,r);let f=lo.dot(qh),p=uo.dot(qh);if(p>=0&&f<=p)return t.copy(r);let A=f*c-l*p;if(A<=0&&c>=0&&p<=0)return a=c/(c-p),t.copy(i).addScaledVector(uo,a);let m=u*p-f*h;if(m<=0&&h-u>=0&&f-p>=0)return w0.subVectors(r,s),a=(h-u)/(h-u+(f-p)),t.copy(s).addScaledVector(w0,a);let g=1/(m+A+d);return o=A*g,a=d*g,t.copy(i).addScaledVector(lo,o).addScaledVector(uo,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ii=class{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Si.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Si.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Si.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Si):Si.fromBufferAttribute(r,o),Si.applyMatrix4(e.matrixWorld),this.expandByPoint(Si);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),qc.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),qc.copy(i.boundingBox)),qc.applyMatrix4(e.matrixWorld),this.union(qc)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Si),Si.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(_a),Jc.subVectors(this.max,_a),ho.subVectors(e.a,_a),fo.subVectors(e.b,_a),po.subVectors(e.c,_a),Hs.subVectors(fo,ho),Vs.subVectors(po,fo),hr.subVectors(ho,po);let t=[0,-Hs.z,Hs.y,0,-Vs.z,Vs.y,0,-hr.z,hr.y,Hs.z,0,-Hs.x,Vs.z,0,-Vs.x,hr.z,0,-hr.x,-Hs.y,Hs.x,0,-Vs.y,Vs.x,0,-hr.y,hr.x,0];return!$h(t,ho,fo,po,Jc)||(t=[1,0,0,0,1,0,0,0,1],!$h(t,ho,fo,po,Jc))?!1:(jc.crossVectors(Hs,Vs),t=[jc.x,jc.y,jc.z],$h(t,ho,fo,po,Jc))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Si).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Si).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(gs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),gs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),gs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),gs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),gs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),gs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),gs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),gs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(gs),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},gs=[new z,new z,new z,new z,new z,new z,new z,new z],Si=new z,qc=new ii,ho=new z,fo=new z,po=new z,Hs=new z,Vs=new z,hr=new z,_a=new z,Jc=new z,jc=new z,dr=new z;function $h(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){dr.fromArray(n,r);let a=s.x*Math.abs(dr.x)+s.y*Math.abs(dr.y)+s.z*Math.abs(dr.z),l=e.dot(dr),c=t.dot(dr),u=i.dot(dr);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var mn=new z,Zc=new Je,px=0,it=class extends Di{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:px++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Cl,this.updateRanges=[],this.gpuType=ai,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Zc.fromBufferAttribute(this,t),Zc.applyMatrix3(e),this.setXY(t,Zc.x,Zc.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)mn.fromBufferAttribute(this,t),mn.applyMatrix3(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)mn.fromBufferAttribute(this,t),mn.applyMatrix4(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)mn.fromBufferAttribute(this,t),mn.applyNormalMatrix(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)mn.fromBufferAttribute(this,t),mn.transformDirection(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Ei(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Pt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ei(t,this.array)),t}setX(e,t){return this.normalized&&(t=Pt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ei(t,this.array)),t}setY(e,t){return this.normalized&&(t=Pt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ei(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Pt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ei(t,this.array)),t}setW(e,t){return this.normalized&&(t=Pt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Pt(t,this.array),i=Pt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=Pt(t,this.array),i=Pt(i,this.array),s=Pt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=Pt(t,this.array),i=Pt(i,this.array),s=Pt(s,this.array),r=Pt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Cl&&(e.usage=this.usage),e}dispose(){this.dispatchEvent({type:"dispose"})}};var Na=class extends it{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var ka=class extends it{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var ct=class extends it{constructor(e,t,i){super(new Float32Array(e),t,i)}},mx=new ii,Ma=new z,ed=new z,Hn=class{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):mx.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ma.subVectors(e,this.center);let t=Ma.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Ma,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ed.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ma.copy(e.center).add(ed)),this.expandByPoint(Ma.copy(e.center).sub(ed))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},gx=0,mi=new tt,td=new Ot,mo=new z,ni=new ii,ba=new ii,wn=new z,At=class n extends Di{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:gx++}),this.uuid=Ci(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(O2(e)?ka:Na)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new dt().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return mi.makeRotationFromQuaternion(e),this.applyMatrix4(mi),this}rotateX(e){return mi.makeRotationX(e),this.applyMatrix4(mi),this}rotateY(e){return mi.makeRotationY(e),this.applyMatrix4(mi),this}rotateZ(e){return mi.makeRotationZ(e),this.applyMatrix4(mi),this}translate(e,t,i){return mi.makeTranslation(e,t,i),this.applyMatrix4(mi),this}scale(e,t,i){return mi.makeScale(e,t,i),this.applyMatrix4(mi),this}lookAt(e){return td.lookAt(e),td.updateMatrix(),this.applyMatrix4(td.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(mo).negate(),this.translate(mo.x,mo.y,mo.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ct(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&qe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ii);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ot("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];ni.setFromBufferAttribute(r),this.morphTargetsRelative?(wn.addVectors(this.boundingBox.min,ni.min),this.boundingBox.expandByPoint(wn),wn.addVectors(this.boundingBox.max,ni.max),this.boundingBox.expandByPoint(wn)):(this.boundingBox.expandByPoint(ni.min),this.boundingBox.expandByPoint(ni.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ot('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Hn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ot("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(e){let i=this.boundingSphere.center;if(ni.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];ba.setFromBufferAttribute(a),this.morphTargetsRelative?(wn.addVectors(ni.min,ba.min),ni.expandByPoint(wn),wn.addVectors(ni.max,ba.max),ni.expandByPoint(wn)):(ni.expandByPoint(ba.min),ni.expandByPoint(ba.max))}ni.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)wn.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(wn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)wn.fromBufferAttribute(a,c),l&&(mo.fromBufferAttribute(e,c),wn.add(mo)),s=Math.max(s,i.distanceToSquared(wn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ot('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ot("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new it(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[];for(let x=0;x<i.count;x++)a[x]=new z,l[x]=new z;let c=new z,u=new z,h=new z,d=new Je,f=new Je,p=new Je,A=new z,m=new z;function g(x,b,C){c.fromBufferAttribute(i,x),u.fromBufferAttribute(i,b),h.fromBufferAttribute(i,C),d.fromBufferAttribute(r,x),f.fromBufferAttribute(r,b),p.fromBufferAttribute(r,C),u.sub(c),h.sub(c),f.sub(d),p.sub(d);let M=1/(f.x*p.y-p.x*f.y);isFinite(M)&&(A.copy(u).multiplyScalar(p.y).addScaledVector(h,-f.y).multiplyScalar(M),m.copy(h).multiplyScalar(f.x).addScaledVector(u,-p.x).multiplyScalar(M),a[x].add(A),a[b].add(A),a[C].add(A),l[x].add(m),l[b].add(m),l[C].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let x=0,b=w.length;x<b;++x){let C=w[x],M=C.start,B=C.count;for(let I=M,P=M+B;I<P;I+=3)g(e.getX(I+0),e.getX(I+1),e.getX(I+2))}let y=new z,v=new z,S=new z,_=new z;function E(x){S.fromBufferAttribute(s,x),_.copy(S);let b=a[x];y.copy(b),y.sub(S.multiplyScalar(S.dot(b))).normalize(),v.crossVectors(_,b);let M=v.dot(l[x])<0?-1:1;o.setXYZW(x,y.x,y.y,y.z,M)}for(let x=0,b=w.length;x<b;++x){let C=w[x],M=C.start,B=C.count;for(let I=M,P=M+B;I<P;I+=3)E(e.getX(I+0)),E(e.getX(I+1)),E(e.getX(I+2))}this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new it(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let s=new z,r=new z,o=new z,a=new z,l=new z,c=new z,u=new z,h=new z;if(e)for(let d=0,f=e.count;d<f;d+=3){let p=e.getX(d+0),A=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,A),o.fromBufferAttribute(t,m),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(i,p),l.fromBufferAttribute(i,A),c.fromBufferAttribute(i,m),a.add(u),l.add(u),c.add(u),i.setXYZ(p,a.x,a.y,a.z),i.setXYZ(A,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)wn.fromBufferAttribute(e,t),wn.normalize(),e.setXYZ(t,wn.x,wn.y,wn.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,h=a.normalized,d=new c.constructor(l.length*u),f=0,p=0;for(let A=0,m=l.length;A<m;A++){a.isInterleavedBufferAttribute?f=l[A]*a.data.stride+a.offset:f=l[A]*u;for(let g=0;g<u;g++)d[p++]=c[f++]}return new it(d,u,h)}if(this.index===null)return qe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,i);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){let d=c[u],f=e(d,i);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){let f=c[h];u.push(f.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],h=r[c];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},To=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Cl,this.updateRanges=[],this.version=0,this.uuid=Ci()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ci()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ci()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},In=new z,Co=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)In.fromBufferAttribute(this,t),In.applyMatrix4(e),this.setXYZ(t,In.x,In.y,In.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)In.fromBufferAttribute(this,t),In.applyNormalMatrix(e),this.setXYZ(t,In.x,In.y,In.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)In.fromBufferAttribute(this,t),In.transformDirection(e),this.setXYZ(t,In.x,In.y,In.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=Ei(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Pt(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=Pt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Pt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Pt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Pt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Ei(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Ei(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Ei(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Ei(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Pt(t,this.array),i=Pt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Pt(t,this.array),i=Pt(i,this.array),s=Pt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Pt(t,this.array),i=Pt(i,this.array),s=Pt(s,this.array),r=Pt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Pa("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new it(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Pa("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Ax=0,Vn=class extends Di{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ax++}),this.uuid=Ci(),this.name="",this.type="Material",this.blending=vr,this.side=Bi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=vl,this.blendDst=yl,this.blendEquation=Ys,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ge(0,0,0),this.blendAlpha=0,this.depthFunc=yr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ad,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=mr,this.stencilZFail=mr,this.stencilZPass=mr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){qe(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){qe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==vr&&(i.blending=this.blending),this.side!==Bi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==vl&&(i.blendSrc=this.blendSrc),this.blendDst!==yl&&(i.blendDst=this.blendDst),this.blendEquation!==Ys&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==yr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ad&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==mr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==mr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==mr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.allowOverride===!1&&(i.allowOverride=!1),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ge().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Je().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Je().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var As=new z,nd=new z,$c=new z,Ws=new z,id=new z,el=new z,sd=new z,br=class{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,As)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=As.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(As.copy(this.origin).addScaledVector(this.direction,t),As.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){nd.copy(e).add(t).multiplyScalar(.5),$c.copy(t).sub(e).normalize(),Ws.copy(this.origin).sub(nd);let r=e.distanceTo(t)*.5,o=-this.direction.dot($c),a=Ws.dot(this.direction),l=-Ws.dot($c),c=Ws.lengthSq(),u=Math.abs(1-o*o),h,d,f,p;if(u>0)if(h=o*l-a,d=o*a-l,p=r*u,h>=0)if(d>=-p)if(d<=p){let A=1/u;h*=A,d*=A,f=h*(h+o*d+2*a)+d*(o*h+d+2*l)+c}else d=r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d=-r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d<=-p?(h=Math.max(0,-(-o*r+a)),d=h>0?-r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c):d<=p?(h=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(h=Math.max(0,-(o*r+a)),d=h>0?r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c);else d=o>0?-r:r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(nd).addScaledVector($c,d),f}intersectSphere(e,t){As.subVectors(e.center,this.origin);let i=As.dot(this.direction),s=As.dot(As)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),u>=0?(r=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-d.z)*h,l=(e.max.z-d.z)*h):(a=(e.max.z-d.z)*h,l=(e.min.z-d.z)*h),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,As)!==null}intersectTriangle(e,t,i,s,r){id.subVectors(t,e),el.subVectors(i,e),sd.crossVectors(id,el);let o=this.direction.dot(sd),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ws.subVectors(this.origin,e);let l=a*this.direction.dot(el.crossVectors(Ws,el));if(l<0)return null;let c=a*this.direction.dot(id.cross(Ws));if(c<0||l+c>o)return null;let u=-a*Ws.dot(sd);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},si=class extends Vn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ys,this.combine=Cd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},_0=new tt,fr=new br,tl=new Hn,M0=new z,nl=new z,il=new z,sl=new z,rd=new z,rl=new z,b0=new z,ol=new z,st=class extends Ot{constructor(e=new At,t=new si){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){rl.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=a[l],h=r[l];u!==0&&(rd.fromBufferAttribute(h,e),o?rl.addScaledVector(rd,u):rl.addScaledVector(rd.sub(t),u))}t.add(rl)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),tl.copy(i.boundingSphere),tl.applyMatrix4(r),fr.copy(e.ray).recast(e.near),!(tl.containsPoint(fr.origin)===!1&&(fr.intersectSphere(tl,M0)===null||fr.origin.distanceToSquared(M0)>(e.far-e.near)**2))&&(_0.copy(r).invert(),fr.copy(e.ray).applyMatrix4(_0),!(i.boundingBox!==null&&fr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,fr)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,A=d.length;p<A;p++){let m=d[p],g=o[m.materialIndex],w=Math.max(m.start,f.start),y=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let v=w,S=y;v<S;v+=3){let _=a.getX(v),E=a.getX(v+1),x=a.getX(v+2);s=al(this,g,e,i,c,u,h,_,E,x),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),A=Math.min(a.count,f.start+f.count);for(let m=p,g=A;m<g;m+=3){let w=a.getX(m),y=a.getX(m+1),v=a.getX(m+2);s=al(this,o,e,i,c,u,h,w,y,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,A=d.length;p<A;p++){let m=d[p],g=o[m.materialIndex],w=Math.max(m.start,f.start),y=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let v=w,S=y;v<S;v+=3){let _=v,E=v+1,x=v+2;s=al(this,g,e,i,c,u,h,_,E,x),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),A=Math.min(l.count,f.start+f.count);for(let m=p,g=A;m<g;m+=3){let w=m,y=m+1,v=m+2;s=al(this,o,e,i,c,u,h,w,y,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function xx(n,e,t,i,s,r,o,a){let l;if(e.side===Fn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,e.side===Bi,a),l===null)return null;ol.copy(a),ol.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(ol);return c<t.near||c>t.far?null:{distance:c,point:ol.clone(),object:n}}function al(n,e,t,i,s,r,o,a,l,c){n.getVertexPosition(a,nl),n.getVertexPosition(l,il),n.getVertexPosition(c,sl);let u=xx(n,e,t,i,nl,il,sl,b0);if(u){let h=new z;Xs.getBarycoord(b0,nl,il,sl,h),s&&(u.uv=Xs.getInterpolatedAttribute(s,a,l,c,h,new Je)),r&&(u.uv1=Xs.getInterpolatedAttribute(r,a,l,c,h,new Je)),o&&(u.normal=Xs.getInterpolatedAttribute(o,a,l,c,h,new z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new z,materialIndex:0};Xs.getNormal(nl,il,sl,d.normal),u.face=d,u.barycoord=h}return u}var Sa=new bt,S0=new bt,E0=new bt,vx=new bt,T0=new tt,cl=new z,od=new Hn,C0=new tt,ad=new br,za=class extends st{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=md,this.bindMatrix=new tt,this.bindMatrixInverse=new tt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new ii),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,cl),this.boundingBox.expandByPoint(cl)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Hn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,cl),this.boundingSphere.expandByPoint(cl)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),od.copy(this.boundingSphere),od.applyMatrix4(s),e.ray.intersectsSphere(od)!==!1&&(C0.copy(s).invert(),ad.copy(e.ray).applyMatrix4(C0),!(this.boundingBox!==null&&ad.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,ad)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new bt,t=this.geometry.attributes.skinWeight;for(let i=0,s=t.count;i<s;i++){e.fromBufferAttribute(t,i);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===md?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===gm?this.bindMatrixInverse.copy(this.bindMatrix).invert():qe("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,s=this.geometry;S0.fromBufferAttribute(s.attributes.skinIndex,e),E0.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(Sa.copy(t),t.set(0,0,0,0)):(Sa.set(...t,1),t.set(0,0,0)),Sa.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=E0.getComponent(r);if(o!==0){let a=S0.getComponent(r);T0.multiplyMatrices(i.bones[a].matrixWorld,i.boneInverses[a]),t.addScaledVector(vx.copy(Sa).applyMatrix4(T0),o)}}return t.isVector4&&(t.w=Sa.w),t.applyMatrix4(this.bindMatrixInverse)}},Bo=class extends Ot{constructor(){super(),this.isBone=!0,this.type="Bone"}},qs=class extends gn{constructor(e=null,t=1,i=1,s,r,o,a,l,c=dn,u=dn,h,d){super(null,o,a,l,c,u,s,r,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},B0=new tt,yx=new tt,Oa=class n{constructor(e=[],t=[]){this.uuid=Ci(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){qe("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new tt)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new tt;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:yx;B0.multiplyMatrices(a,t[r]),B0.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new qs(t,e,e,ci,ai);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,s=e.bones.length;i<s;i++){let r=e.bones[i],o=t[r];o===void 0&&(qe("Skeleton: No bone found with UUID:",r),o=new Bo),this.bones.push(o),this.boneInverses.push(new tt().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=i[s];e.boneInverses.push(a.toArray())}return e}},Wn=class extends it{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},go=new tt,D0=new tt,ll=[],R0=new ii,wx=new tt,Ea=new st,Ta=new Hn,_s=class extends st{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Wn(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,wx)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ii),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,go),R0.copy(e.boundingBox).applyMatrix4(go),this.boundingBox.union(R0)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Hn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,go),Ta.copy(e.boundingSphere).applyMatrix4(go),this.boundingSphere.union(Ta)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(Ea.geometry=this.geometry,Ea.material=this.material,Ea.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ta.copy(this.boundingSphere),Ta.applyMatrix4(i),e.ray.intersectsSphere(Ta)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,go),D0.multiplyMatrices(i,go),Ea.matrixWorld=D0,Ea.raycast(e,ll);for(let o=0,a=ll.length;o<a;o++){let l=ll[o];l.instanceId=r,l.object=this,t.push(l)}ll.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Wn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new qs(new Float32Array(s*this.count),s,this.count,ko,ai));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(i,l+1),this}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},cd=new z,_x=new z,Mx=new dt,Qi=class{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=cd.subVectors(i,t).cross(_x.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(cd),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Mx.getNormalMatrix(e),s=this.coplanarPoint(cd).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},pr=new Hn,bx=new Je(.5,.5),ul=new z,Do=class{constructor(e=new Qi,t=new Qi,i=new Qi,s=new Qi,r=new Qi,o=new Qi){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Ti,i=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],h=r[5],d=r[6],f=r[7],p=r[8],A=r[9],m=r[10],g=r[11],w=r[12],y=r[13],v=r[14],S=r[15];if(s[0].setComponents(c-o,f-u,g-p,S-w).normalize(),s[1].setComponents(c+o,f+u,g+p,S+w).normalize(),s[2].setComponents(c+a,f+h,g+A,S+y).normalize(),s[3].setComponents(c-a,f-h,g-A,S-y).normalize(),i)s[4].setComponents(l,d,m,v).normalize(),s[5].setComponents(c-l,f-d,g-m,S-v).normalize();else if(s[4].setComponents(c-l,f-d,g-m,S-v).normalize(),t===Ti)s[5].setComponents(c+l,f+d,g+m,S+v).normalize();else if(t===_o)s[5].setComponents(l,d,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),pr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),pr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(pr)}intersectsSprite(e){pr.center.set(0,0,0);let t=bx.distanceTo(e.center);return pr.radius=.7071067811865476+t,pr.applyMatrix4(e.matrixWorld),this.intersectsSphere(pr)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(ul.x=s.normal.x>0?e.max.x:e.min.x,ul.y=s.normal.y>0?e.max.y:e.min.y,ul.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ul)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Ro=class extends Vn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ge(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Il=new z,Pl=new z,I0=new tt,Ca=new br,hl=new Hn,ld=new z,P0=new z,Sr=class extends Ot{constructor(e=new At,t=new Ro){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)Il.fromBufferAttribute(t,s-1),Pl.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=Il.distanceTo(Pl);e.setAttribute("lineDistance",new ct(i,1))}else qe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),hl.copy(i.boundingSphere),hl.applyMatrix4(s),hl.radius+=r,e.ray.intersectsSphere(hl)===!1)return;I0.copy(s).invert(),Ca.copy(e.ray).applyMatrix4(I0);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=i.index,d=i.attributes.position;if(u!==null){let f=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let A=f,m=p-1;A<m;A+=c){let g=u.getX(A),w=u.getX(A+1),y=dl(this,e,Ca,l,g,w,A);y&&t.push(y)}if(this.isLineLoop){let A=u.getX(p-1),m=u.getX(f),g=dl(this,e,Ca,l,A,m,p-1);g&&t.push(g)}}else{let f=Math.max(0,o.start),p=Math.min(d.count,o.start+o.count);for(let A=f,m=p-1;A<m;A+=c){let g=dl(this,e,Ca,l,A,A+1,A);g&&t.push(g)}if(this.isLineLoop){let A=dl(this,e,Ca,l,p-1,f,p-1);A&&t.push(A)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function dl(n,e,t,i,s,r,o){let a=n.geometry.attributes.position;if(Il.fromBufferAttribute(a,s),Pl.fromBufferAttribute(a,r),t.distanceSqToSegment(Il,Pl,ld,P0)>i)return;ld.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(ld);if(!(c<e.near||c>e.far))return{distance:c,point:P0.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var F0=new z,L0=new z,Ga=class extends Sr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)F0.fromBufferAttribute(t,s),L0.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+F0.distanceTo(L0);e.setAttribute("lineDistance",new ct(i,1))}else qe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Qa=class extends Sr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Io=class extends Vn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ge(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},U0=new tt,xd=new br,fl=new Hn,pl=new z,Ha=class extends Ot{constructor(e=new At,t=new Io){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),fl.copy(i.boundingSphere),fl.applyMatrix4(s),fl.radius+=r,e.ray.intersectsSphere(fl)===!1)return;U0.copy(s).invert(),xd.copy(e.ray).applyMatrix4(U0);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,h=i.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let p=d,A=f;p<A;p++){let m=c.getX(p);pl.fromBufferAttribute(h,m),N0(pl,m,l,s,e,t,this)}}else{let d=Math.max(0,o.start),f=Math.min(h.count,o.start+o.count);for(let p=d,A=f;p<A;p++)pl.fromBufferAttribute(h,p),N0(pl,p,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function N0(n,e,t,i,s,r,o){let a=xd.distanceSqToPoint(n);if(a<t){let l=new z;xd.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Va=class extends gn{constructor(e=[],t=Zs,i,s,r,o,a,l,c,u){super(e,t,i,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Er=class extends gn{constructor(e,t,i,s,r,o,a,l,c){super(e,t,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ri=class extends gn{constructor(e,t,i=oi,s,r,o,a=dn,l=dn,c,u=Vi,h=1){if(u!==Vi&&u!==$s)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:h};super(d,s,r,o,a,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new So(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Fl=class extends Ri{constructor(e,t=oi,i=Zs,s,r,o=dn,a=dn,l,c=Vi){let u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,i,s,r,o,a,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Wa=class extends gn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Wi=class n extends At{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],h=[],d=0,f=0;p("z","y","x",-1,-1,i,t,e,o,r,0),p("z","y","x",1,-1,i,t,-e,o,r,1),p("x","z","y",1,1,e,i,t,s,o,2),p("x","z","y",1,-1,e,i,-t,s,o,3),p("x","y","z",1,-1,e,t,i,s,r,4),p("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new ct(c,3)),this.setAttribute("normal",new ct(u,3)),this.setAttribute("uv",new ct(h,2));function p(A,m,g,w,y,v,S,_,E,x,b){let C=v/E,M=S/x,B=v/2,I=S/2,P=_/2,F=E+1,N=x+1,D=0,k=0,O=new z;for(let V=0;V<N;V++){let H=V*M-I;for(let ee=0;ee<F;ee++){let te=ee*C-B;O[A]=te*w,O[m]=H*y,O[g]=P,c.push(O.x,O.y,O.z),O[A]=0,O[m]=0,O[g]=_>0?1:-1,u.push(O.x,O.y,O.z),h.push(ee/E),h.push(1-V/x),D+=1}}for(let V=0;V<x;V++)for(let H=0;H<E;H++){let ee=d+H+F*V,te=d+H+F*(V+1),$=d+(H+1)+F*(V+1),oe=d+(H+1)+F*V;l.push(ee,te,oe),l.push(te,$,oe),k+=6}a.addGroup(f,k,b),f+=k,d+=D}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Ll=class n extends At{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],o=[];a(s),c(i),u(),this.setAttribute("position",new ct(r,3)),this.setAttribute("normal",new ct(r.slice(),3)),this.setAttribute("uv",new ct(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(w){let y=new z,v=new z,S=new z;for(let _=0;_<t.length;_+=3)f(t[_+0],y),f(t[_+1],v),f(t[_+2],S),l(y,v,S,w)}function l(w,y,v,S){let _=S+1,E=[];for(let x=0;x<=_;x++){E[x]=[];let b=w.clone().lerp(v,x/_),C=y.clone().lerp(v,x/_),M=_-x;for(let B=0;B<=M;B++)B===0&&x===_?E[x][B]=b:E[x][B]=b.clone().lerp(C,B/M)}for(let x=0;x<_;x++)for(let b=0;b<2*(_-x)-1;b++){let C=Math.floor(b/2);b%2===0?(d(E[x][C+1]),d(E[x+1][C]),d(E[x][C])):(d(E[x][C+1]),d(E[x+1][C+1]),d(E[x+1][C]))}}function c(w){let y=new z;for(let v=0;v<r.length;v+=3)y.x=r[v+0],y.y=r[v+1],y.z=r[v+2],y.normalize().multiplyScalar(w),r[v+0]=y.x,r[v+1]=y.y,r[v+2]=y.z}function u(){let w=new z;for(let y=0;y<r.length;y+=3){w.x=r[y+0],w.y=r[y+1],w.z=r[y+2];let v=m(w)/2/Math.PI+.5,S=g(w)/Math.PI+.5;o.push(v,1-S)}p(),h()}function h(){for(let w=0;w<o.length;w+=6){let y=o[w+0],v=o[w+2],S=o[w+4],_=Math.max(y,v,S),E=Math.min(y,v,S);_>.9&&E<.1&&(y<.2&&(o[w+0]+=1),v<.2&&(o[w+2]+=1),S<.2&&(o[w+4]+=1))}}function d(w){r.push(w.x,w.y,w.z)}function f(w,y){let v=w*3;y.x=e[v+0],y.y=e[v+1],y.z=e[v+2]}function p(){let w=new z,y=new z,v=new z,S=new z,_=new Je,E=new Je,x=new Je;for(let b=0,C=0;b<r.length;b+=9,C+=6){w.set(r[b+0],r[b+1],r[b+2]),y.set(r[b+3],r[b+4],r[b+5]),v.set(r[b+6],r[b+7],r[b+8]),_.set(o[C+0],o[C+1]),E.set(o[C+2],o[C+3]),x.set(o[C+4],o[C+5]),S.copy(w).add(y).add(v).divideScalar(3);let M=m(S);A(_,C+0,w,M),A(E,C+2,y,M),A(x,C+4,v,M)}}function A(w,y,v,S){S<0&&w.x===1&&(o[y]=w.x-1),v.x===0&&v.z===0&&(o[y]=S/2/Math.PI+.5)}function m(w){return Math.atan2(w.z,-w.x)}function g(w){return Math.atan2(-w.y,Math.sqrt(w.x*w.x+w.z*w.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}};var Ul=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){qe("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,o;t?o=t:o=e*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let u=i[s],d=i[s+1]-u,f=(o-u)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new Je:new z);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new z,s=[],r=[],o=[],a=new z,l=new tt;for(let f=0;f<=e;f++){let p=f/e;s[f]=this.getTangentAt(p,new z)}r[0]=new z,o[0]=new z;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=c&&(c=u,i.set(1,0,0)),h<=c&&(c=h,i.set(0,1,0)),d<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(wt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,p))}o[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(wt(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],f*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}};function Wd(){let n=0,e=0,t=0,i=0;function s(r,o,a,l){n=r,e=a,t=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,h){let d=(o-r)/c-(a-r)/(c+u)+(a-o)/u,f=(a-o)/u-(l-o)/(u+h)+(l-a)/h;d*=u,f*=u,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return n+e*r+t*o+i*a}}}var k0=new z,z0=new z,ud=new Wd,hd=new Wd,dd=new Wd,Ka=class extends Ul{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new z){let i=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=s[(a-1)%r]:(z0.subVectors(s[0],s[1]).add(s[0]),c=z0);let h=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(k0.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=k0),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(h),f),A=Math.pow(h.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(u),f);A<1e-4&&(A=1),p<1e-4&&(p=A),m<1e-4&&(m=A),ud.initNonuniformCatmullRom(c.x,h.x,d.x,u.x,p,A,m),hd.initNonuniformCatmullRom(c.y,h.y,d.y,u.y,p,A,m),dd.initNonuniformCatmullRom(c.z,h.z,d.z,u.z,p,A,m)}else this.curveType==="catmullrom"&&(ud.initCatmullRom(c.x,h.x,d.x,u.x,this.tension),hd.initCatmullRom(c.y,h.y,d.y,u.y,this.tension),dd.initCatmullRom(c.z,h.z,d.z,u.z,this.tension));return i.set(ud.calc(l),hd.calc(l),dd.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new z().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};var Xa=class n extends Ll{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var _n=class n extends At{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),l=Math.floor(s),c=a+1,u=l+1,h=e/a,d=t/l,f=[],p=[],A=[],m=[];for(let g=0;g<u;g++){let w=g*d-o;for(let y=0;y<c;y++){let v=y*h-r;p.push(v,-w,0),A.push(0,0,1),m.push(y/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let w=0;w<a;w++){let y=w+c*g,v=w+c*(g+1),S=w+1+c*(g+1),_=w+1+c*g;f.push(y,v,_),f.push(v,S,_)}this.setIndex(f),this.setAttribute("position",new ct(p,3)),this.setAttribute("normal",new ct(A,3)),this.setAttribute("uv",new ct(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var Ya=class n extends At{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,u=[],h=new z,d=new z,f=[],p=[],A=[],m=[];for(let g=0;g<=i;g++){let w=[],y=g/i,v=o+y*a,S=e*Math.cos(v),_=Math.sqrt(e*e-S*S),E=0;g===0&&o===0?E=.5/t:g===i&&l===Math.PI&&(E=-.5/t);for(let x=0;x<=t;x++){let b=x/t,C=s+b*r;h.x=-_*Math.cos(C),h.y=S,h.z=_*Math.sin(C),p.push(h.x,h.y,h.z),d.copy(h).normalize(),A.push(d.x,d.y,d.z),m.push(b+E,1-y),w.push(c++)}u.push(w)}for(let g=0;g<i;g++)for(let w=0;w<t;w++){let y=u[g][w+1],v=u[g][w],S=u[g+1][w],_=u[g+1][w+1];(g!==0||o>0)&&f.push(y,v,_),(g!==i-1||l<Math.PI)&&f.push(v,S,_)}this.setIndex(f),this.setAttribute("position",new ct(p,3)),this.setAttribute("normal",new ct(A,3)),this.setAttribute("uv",new ct(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function Fr(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(O0(s))s.isRenderTargetTexture?(qe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(O0(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function Dn(n){let e={};for(let t=0;t<n.length;t++){let i=Fr(n[t]);for(let s in i)e[s]=i[s]}return e}function O0(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Sx(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Kd(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:yt.workingColorSpace}var Fm={clone:Fr,merge:Dn},Ex=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Tx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Mt=class extends Vn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ex,this.fragmentShader=Tx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Fr(e.uniforms),this.uniformsGroups=Sx(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new Ge().setHex(s.value);break;case"v2":this.uniforms[i].value=new Je().fromArray(s.value);break;case"v3":this.uniforms[i].value=new z().fromArray(s.value);break;case"v4":this.uniforms[i].value=new bt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new dt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new tt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Nl=class extends Mt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Rt=class extends Vn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ge(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Uu,this.normalScale=new Je(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ys,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Kn=class extends Rt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Je(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return wt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ge(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ge(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ge(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Ki=class extends Vn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=wm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},kl=class extends Vn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ml(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Cx(n){function e(s,r){return n[s]-n[r]}let t=n.length,i=new Array(t);for(let s=0;s!==t;++s)i[s]=s;return i.sort(e),i}function G0(n,e,t){let i=n.length,s=new n.constructor(i);for(let r=0,o=0;o!==i;++r){let a=t[r]*e;for(let l=0;l!==e;++l)s[o++]=n[a+l]}return s}function Bx(n,e,t,i){let s=1,r=n[0];for(;r!==void 0&&r[i]===void 0;)r=n[s++];if(r===void 0)return;let o=r[i];if(o!==void 0)if(Array.isArray(o))do o=r[i],o!==void 0&&(e.push(r.time),t.push(...o)),r=n[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[i],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=n[s++];while(r!==void 0);else do o=r[i],o!==void 0&&(e.push(r.time),t.push(o)),r=n[s++];while(r!==void 0)}var Xi=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];e:{t:{let o;n:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break t}o=t.length;break n}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break t}o=i,i=0;break n}break e}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},zl=class extends Xi{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:gr,endingEnd:gr}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ar:r=e,a=2*t-i;break;case Ra:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Ar:o=e,l=2*i-t;break;case Ra:o=1,l=i+s[1]-s[0];break;default:o=e-1,l=t}let c=(i-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(i-t)/(s-t),A=p*p,m=A*p,g=-d*m+2*d*A-d*p,w=(1+d)*m+(-1.5-2*d)*A+(-.5+d)*p+1,y=(-1-f)*m+(1.5+f)*A+.5*p,v=f*m-f*A;for(let S=0;S!==a;++S)r[S]=g*o[u+S]+w*o[c+S]+y*o[l+S]+v*o[h+S];return r}},qa=class extends Xi{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(i-t)/(s-t),h=1-u;for(let d=0;d!==a;++d)r[d]=o[c+d]*h+o[l+d]*u;return r}},Ol=class extends Xi{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Gl=class extends Xi{interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this.inTangents,h=this.outTangents;if(!u||!h){let p=(i-t)/(s-t),A=1-p;for(let m=0;m!==a;++m)r[m]=o[c+m]*A+o[l+m]*p;return r}let d=a*2,f=e-1;for(let p=0;p!==a;++p){let A=o[c+p],m=o[l+p],g=f*d+p*2,w=h[g],y=h[g+1],v=e*d+p*2,S=u[v],_=u[v+1],E=(i-t)/(s-t),x,b,C,M,B;for(let I=0;I<8;I++){x=E*E,b=x*E,C=1-E,M=C*C,B=M*C;let F=B*t+3*M*E*w+3*C*x*S+b*s-i;if(Math.abs(F)<1e-10)break;let N=3*M*(w-t)+6*C*E*(S-w)+3*x*(s-S);if(Math.abs(N)<1e-10)break;E=E-F/N,E=Math.max(0,Math.min(1,E))}r[p]=B*A+3*M*E*y+3*C*x*_+b*m}return r}},Xn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ml(t,this.TimeBufferType),this.values=ml(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:ml(e.times,Array),values:ml(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Ol(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new qa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new zl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Gl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case wr:t=this.InterpolantFactoryMethodDiscrete;break;case _r:t=this.InterpolantFactoryMethodLinear;break;case xl:t=this.InterpolantFactoryMethodSmooth;break;case gd:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return qe("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return wr;case this.InterpolantFactoryMethodLinear:return _r;case this.InterpolantFactoryMethodSmooth:return xl;case this.InterpolantFactoryMethodBezier:return gd}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ot("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(ot("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){ot("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){ot("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&G2(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){ot("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===xl,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(s)l=!0;else{let h=a*i,d=h-i,f=h+i;for(let p=0;p!==i;++p){let A=t[h+p];if(A!==t[d+p]||A!==t[f+p]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let h=a*i,d=o*i;for(let f=0;f!==i;++f)t[d+f]=t[h+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Xn.prototype.ValueTypeName="";Xn.prototype.TimeBufferType=Float32Array;Xn.prototype.ValueBufferType=Float32Array;Xn.prototype.DefaultInterpolation=_r;var Ms=class extends Xn{constructor(e,t,i){super(e,t,i)}};Ms.prototype.ValueTypeName="bool";Ms.prototype.ValueBufferType=Array;Ms.prototype.DefaultInterpolation=wr;Ms.prototype.InterpolantFactoryMethodLinear=void 0;Ms.prototype.InterpolantFactoryMethodSmooth=void 0;var Ja=class extends Xn{constructor(e,t,i,s){super(e,t,i,s)}};Ja.prototype.ValueTypeName="color";var bs=class extends Xn{constructor(e,t,i,s){super(e,t,i,s)}};bs.prototype.ValueTypeName="number";var Ql=class extends Xi{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(s-t),c=e*a;for(let u=c+a;c!==u;c+=4)Ft.slerpFlat(r,0,o,c-a,o,c,l);return r}},Yi=class extends Xn{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Ql(this.times,this.values,this.getValueSize(),e)}};Yi.prototype.ValueTypeName="quaternion";Yi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ss=class extends Xn{constructor(e,t,i){super(e,t,i)}};Ss.prototype.ValueTypeName="string";Ss.prototype.ValueBufferType=Array;Ss.prototype.DefaultInterpolation=wr;Ss.prototype.InterpolantFactoryMethodLinear=void 0;Ss.prototype.InterpolantFactoryMethodSmooth=void 0;var Es=class extends Xn{constructor(e,t,i,s){super(e,t,i,s)}};Es.prototype.ValueTypeName="vector";var Js=class{constructor(e="",t=-1,i=[],s=Lu){this.name=e,this.tracks=i,this.duration=t,this.blendMode=s,this.uuid=Ci(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],i=e.tracks,s=1/(e.fps||1);for(let o=0,a=i.length;o!==a;++o)t.push(Rx(i[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],i=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=i.length;r!==o;++r)t.push(Xn.toJSON(i[r]));return s}static CreateFromMorphTargetSequence(e,t,i,s){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let u=Cx(l);l=G0(l,1,u),c=G0(c,1,u),!s&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new bs(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/i))}return new this(e,-1,o)}static findByName(e,t){let i=e;if(!Array.isArray(e)){let s=e;i=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<i.length;s++)if(i[s].name===t)return i[s];return null}static CreateClipsFromMorphTargetSequences(e,t,i){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],u=c.name.match(r);if(u&&u.length>1){let h=u[1],d=s[h];d||(s[h]=d=[]),d.push(c)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,i));return o}resetDuration(){let e=this.tracks,t=0;for(let i=0,s=e.length;i!==s;++i){let r=this.tracks[i];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let i=0;i<this.tracks.length;i++)e.push(this.tracks[i].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Dx(n){switch(n.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return bs;case"vector":case"vector2":case"vector3":case"vector4":return Es;case"color":return Ja;case"quaternion":return Yi;case"bool":case"boolean":return Ms;case"string":return Ss}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+n)}function Rx(n){if(n.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Dx(n.type);if(n.times===void 0){let t=[],i=[];Bx(n.keys,t,i,"value"),n.times=t,n.values=i}return e.parse!==void 0?e.parse(n):new e(n.name,n.times,n.values,n.interpolation)}var Hi={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(Q0(n)||(this.files[n]=e))},get:function(n){if(this.enabled!==!1&&!Q0(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function Q0(n){try{let e=n.slice(n.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Hl=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){let f=c[h],p=c[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Lm=new Hl,qi=class{constructor(e){this.manager=e!==void 0?e:Lm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};qi.DEFAULT_MATERIAL_NAME="__DEFAULT";var xs={},vd=class extends Error{constructor(e,t){super(e),this.response=t}},js=class extends qi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Hi.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(xs[e]!==void 0){xs[e].push({onLoad:t,onProgress:i,onError:s});return}xs[e]=[],xs[e].push({onLoad:t,onProgress:i,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&qe("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let u=xs[e],h=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,p=f!==0,A=0,m=new ReadableStream({start(g){w();function w(){h.read().then(({done:y,value:v})=>{if(y)g.close();else{A+=v.byteLength;let S=new ProgressEvent("progress",{lengthComputable:p,loaded:A,total:f});for(let _=0,E=u.length;_<E;_++){let x=u[_];x.onProgress&&x.onProgress(S)}g.enqueue(v),w()}},y=>{g.error(y)})}}});return new Response(m)}else throw new vd(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return c.json();default:if(a==="")return c.text();{let h=/charset="?([^;"\s]*)"?/i.exec(a),d=h&&h[1]?h[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(p=>f.decode(p))}}}).then(c=>{Hi.add(`file:${e}`,c);let u=xs[e];delete xs[e];for(let h=0,d=u.length;h<d;h++){let f=u[h];f.onLoad&&f.onLoad(c)}}).catch(c=>{let u=xs[e];if(u===void 0)throw this.manager.itemError(e),c;delete xs[e];for(let h=0,d=u.length;h<d;h++){let f=u[h];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Ao=new WeakMap,Vl=class extends qi{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Hi.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let h=Ao.get(o);h===void 0&&(h=[],Ao.set(o,h)),h.push({onLoad:t,onError:s})}return o}let a=Mo("img");function l(){u(),t&&t(this);let h=Ao.get(this)||[];for(let d=0;d<h.length;d++){let f=h[d];f.onLoad&&f.onLoad(this)}Ao.delete(this),r.manager.itemEnd(e)}function c(h){u(),s&&s(h),Hi.remove(`image:${e}`);let d=Ao.get(this)||[];for(let f=0;f<d.length;f++){let p=d[f];p.onError&&p.onError(h)}Ao.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Hi.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}};var Tr=class extends qi{constructor(e){super(e)}load(e,t,i,s){let r=new gn,o=new Vl(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}},Cr=class extends Ot{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ge(e),this.intensity=t}dispose(){this.dispatchEvent({type:"dispose"})}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},ja=class extends Cr{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ot.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ge(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},fd=new tt,H0=new z,V0=new z,Za=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Je(512,512),this.mapType=Bn,this.map=null,this.mapPass=null,this.matrix=new tt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Do,this._frameExtents=new Je(1,1),this._viewportCount=1,this._viewports=[new bt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;H0.setFromMatrixPosition(e.matrixWorld),t.position.copy(H0),V0.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(V0),t.updateMatrixWorld(),fd.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(fd,t.coordinateSystem,t.reversedDepth),t.coordinateSystem===_o||t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(fd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},gl=new z,Al=new Ft,Gi=new z,$a=class extends Ot{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new tt,this.projectionMatrix=new tt,this.projectionMatrixInverse=new tt,this.coordinateSystem=Ti,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(gl,Al,Gi),Gi.x===1&&Gi.y===1&&Gi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(gl,Al,Gi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(gl,Al,Gi),Gi.x===1&&Gi.y===1&&Gi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(gl,Al,Gi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ks=new z,W0=new Je,K0=new Je,sn=class extends $a{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Mr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ba*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Mr*2*Math.atan(Math.tan(Ba*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Ks.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ks.x,Ks.y).multiplyScalar(-e/Ks.z),Ks.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ks.x,Ks.y).multiplyScalar(-e/Ks.z)}getViewSize(e,t){return this.getViewBounds(e,W0,K0),t.subVectors(K0,W0)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ba*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},yd=class extends Za{constructor(){super(new sn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,i=Mr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(i!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=i,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},ec=class extends Cr{constructor(e,t,i=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ot.DEFAULT_UP),this.updateMatrix(),this.target=new Ot,this.distance=i,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new yd}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},wd=class extends Za{constructor(){super(new sn(90,1,.5,500)),this.isPointLightShadow=!0}},tc=class extends Cr{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new wd}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Ji=class extends $a{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},_d=class extends Za{constructor(){super(new Ji(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ts=class extends Cr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ot.DEFAULT_UP),this.updateMatrix(),this.target=new Ot,this.shadow=new _d}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Cs=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Br=class extends At{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var pd=new WeakMap,nc=class extends qi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&qe("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&qe("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Hi.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{pd.has(o)===!0?(s&&s(pd.get(o)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);return}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){Hi.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e)}).catch(function(c){s&&s(c),pd.set(l,c),Hi.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Hi.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var xo=-90,vo=1,Wl=class extends Ot{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new sn(xo,vo,e,t);s.layers=this.layers,this.add(s);let r=new sn(xo,vo,e,t);r.layers=this.layers,this.add(r);let o=new sn(xo,vo,e,t);o.layers=this.layers,this.add(o);let a=new sn(xo,vo,e,t);a.layers=this.layers,this.add(a);let l=new sn(xo,vo,e,t);l.layers=this.layers,this.add(l);let c=new sn(xo,vo,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Ti)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===_o)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let A=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.generateMipmaps=A,e.setRenderTarget(i,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,d,f),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},Kl=class extends sn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Xl=class{constructor(e,t,i){this.binding=e,this.valueSize=i;let s,r,o;switch(t){case"quaternion":s=this._slerp,r=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(i*6),this._workIndex=5;break;case"string":case"bool":s=this._select,r=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(i*5);break;default:s=this._lerp,r=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(i*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=r,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let i=this.buffer,s=this.valueSize,r=e*s+s,o=this.cumulativeWeight;if(o===0){for(let a=0;a!==s;++a)i[r+a]=i[a];o=t}else{o+=t;let a=t/o;this._mixBufferRegion(i,r,0,a,s)}this.cumulativeWeight=o}accumulateAdditive(e){let t=this.buffer,i=this.valueSize,s=i*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,s,0,e,i),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,i=this.buffer,s=e*t+t,r=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let l=t*this._origIndex;this._mixBufferRegion(i,s,l,1-r,t)}o>0&&this._mixBufferRegionAdditive(i,s,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(i[l]!==i[l+t]){a.setValue(i,s);break}}saveOriginalState(){let e=this.binding,t=this.buffer,i=this.valueSize,s=i*this._origIndex;e.getValue(t,s);for(let r=i,o=s;r!==o;++r)t[r]=t[s+r%i];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let i=e;i<t;i++)this.buffer[i]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let i=0;i<this.valueSize;i++)this.buffer[t+i]=this.buffer[e+i]}_select(e,t,i,s,r){if(s>=.5)for(let o=0;o!==r;++o)e[t+o]=e[i+o]}_slerp(e,t,i,s){Ft.slerpFlat(e,t,e,t,e,i,s)}_slerpAdditive(e,t,i,s,r){let o=this._workIndex*r;Ft.multiplyQuaternionsFlat(e,o,e,t,e,i),Ft.slerpFlat(e,t,e,t,e,o,s)}_lerp(e,t,i,s,r){let o=1-s;for(let a=0;a!==r;++a){let l=t+a;e[l]=e[l]*o+e[i+a]*s}}_lerpAdditive(e,t,i,s,r){for(let o=0;o!==r;++o){let a=t+o;e[a]=e[a]+e[i+o]*s}}},Xd="\\[\\]\\.:\\/",Ix=new RegExp("["+Xd+"]","g"),Yd="[^"+Xd+"]",Px="[^"+Xd.replace("\\.","")+"]",Fx=/((?:WC+[\/:])*)/.source.replace("WC",Yd),Lx=/(WCOD+)?/.source.replace("WCOD",Px),Ux=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Yd),Nx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Yd),kx=new RegExp("^"+Fx+Lx+Ux+Nx+"$"),zx=["material","materials","bones","map"],Md=class{constructor(e,t,i){let s=i||zt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},zt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Ix,"")}static parseTrackName(e){let t=kx.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);zx.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){qe("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){ot("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ot("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ot("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ot("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ot("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){ot("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){ot("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;ot("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){ot("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ot("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};zt.Composite=Md;zt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};zt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};zt.prototype.GetterByBindingType=[zt.prototype._getValue_direct,zt.prototype._getValue_array,zt.prototype._getValue_arrayElement,zt.prototype._getValue_toArray];zt.prototype.SetterByBindingTypeAndVersioning=[[zt.prototype._setValue_direct,zt.prototype._setValue_direct_setNeedsUpdate,zt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[zt.prototype._setValue_array,zt.prototype._setValue_array_setNeedsUpdate,zt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[zt.prototype._setValue_arrayElement,zt.prototype._setValue_arrayElement_setNeedsUpdate,zt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[zt.prototype._setValue_fromArray,zt.prototype._setValue_fromArray_setNeedsUpdate,zt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Yl=class{constructor(e,t,i=null,s=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=i,this.blendMode=s;let r=t.tracks,o=r.length,a=new Array(o),l={endingStart:gr,endingEnd:gr};for(let c=0;c!==o;++c){let u=r[c].createInterpolant(null);a[c]=u,u.settings=l}this._interpolantSettings=l,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=xm,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,i=!1){if(e.fadeOut(t),this.fadeIn(t),i===!0){let s=this._clip.duration,r=e._clip.duration,o=r/s,a=s/r;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,o,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,i=!1){return e.crossFadeFrom(this,t,i)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,i){let s=this._mixer,r=s.time,o=this.timeScale,a=this._timeScaleInterpolant;a===null&&(a=s._lendControlInterpolant(),this._timeScaleInterpolant=a);let l=a.parameterPositions,c=a.sampleValues;return l[0]=r,l[1]=r+i,c[0]=e/o,c[1]=t/o,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,i,s){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let l=(e-r)*i;l<0||i===0?t=0:(this._startTime=null,t=i*l)}t*=this._updateTimeScale(e);let o=this._updateTime(t),a=this._updateWeight(e);if(a>0){let l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case ym:for(let u=0,h=l.length;u!==h;++u)l[u].evaluate(o),c[u].accumulateAdditive(a);break;case Lu:default:for(let u=0,h=l.length;u!==h;++u)l[u].evaluate(o),c[u].accumulate(s,a)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let i=this._weightInterpolant;if(i!==null){let s=i.evaluate(e)[0];t*=s,e>i.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let i=this._timeScaleInterpolant;if(i!==null){let s=i.evaluate(e)[0];t*=s,e>i.parameterPositions[1]&&(t===0?this.paused=!0:(this._restoreTimeScale!==null&&(t=this._restoreTimeScale),this.timeScale=t),this.stopWarping())}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,i=this.loop,s=this.time+e,r=this._loopCount,o=i===vm;if(e===0)return r===-1?s:o&&(r&1)===1?t-s:s;if(i===Am){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(s>=t)s=t;else if(s<0)s=0;else{this.time=s;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),s>=t||s<0){let a=Math.floor(s/t);s-=t*a,r+=Math.abs(a);let l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=e>0?t:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){let c=e<0;this._setEndings(c,!c,o)}else this._setEndings(!1,!1,o);this._loopCount=r,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this._loopCount=r,this.time=s;if(o&&(r&1)===1)return t-s}return s}_setEndings(e,t,i){let s=this._interpolantSettings;i?(s.endingStart=Ar,s.endingEnd=Ar):(e?s.endingStart=this.zeroSlopeAtStart?Ar:gr:s.endingStart=Ra,t?s.endingEnd=this.zeroSlopeAtEnd?Ar:gr:s.endingEnd=Ra)}_scheduleFading(e,t,i){let s=this._mixer,r=s.time,o=this._weightInterpolant;o===null&&(o=s._lendControlInterpolant(),this._weightInterpolant=o);let a=o.parameterPositions,l=o.sampleValues;return a[0]=r,l[0]=t,a[1]=r+e,l[1]=i,this}},Ox=new Float32Array(1),Po=class extends Di{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(e,t){let i=e._localRoot||this._root,s=e._clip.tracks,r=s.length,o=e._propertyBindings,a=e._interpolants,l=i.uuid,c=this._bindingsByRootAndName,u=c[l];u===void 0&&(u={},c[l]=u);for(let h=0;h!==r;++h){let d=s[h],f=d.name,p=u[f];if(p!==void 0)++p.referenceCount,o[h]=p;else{if(p=o[h],p!==void 0){p._cacheIndex===null&&(++p.referenceCount,this._addInactiveBinding(p,l,f));continue}let A=t&&t._propertyBindings[h].binding.parsedPath;p=new Xl(zt.create(i,f,A),d.ValueTypeName,d.getValueSize()),++p.referenceCount,this._addInactiveBinding(p,l,f),o[h]=p}a[h].resultBuffer=p.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let i=(e._localRoot||this._root).uuid,s=e._clip.uuid,r=this._actionsByClip[s];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,s,i)}let t=e._propertyBindings;for(let i=0,s=t.length;i!==s;++i){let r=t[i];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let i=0,s=t.length;i!==s;++i){let r=t[i];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,i){let s=this._actions,r=this._actionsByClip,o=r[t];if(o===void 0)o={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=o;else{let a=o.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=s.length,s.push(e),o.actionByRoot[i]=e}_removeInactiveAction(e){let t=this._actions,i=t[t.length-1],s=e._cacheIndex;i._cacheIndex=s,t[s]=i,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,o=this._actionsByClip,a=o[r],l=a.knownActions,c=l[l.length-1],u=e._byClipCacheIndex;c._byClipCacheIndex=u,l[u]=c,l.pop(),e._byClipCacheIndex=null;let h=a.actionByRoot,d=(e._localRoot||this._root).uuid;delete h[d],l.length===0&&delete o[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let i=0,s=t.length;i!==s;++i){let r=t[i];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,i=e._cacheIndex,s=this._nActiveActions++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=i,t[i]=r}_takeBackAction(e){let t=this._actions,i=e._cacheIndex,s=--this._nActiveActions,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=i,t[i]=r}_addInactiveBinding(e,t,i){let s=this._bindingsByRootAndName,r=this._bindings,o=s[t];o===void 0&&(o={},s[t]=o),o[i]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,i=e.binding,s=i.rootNode.uuid,r=i.path,o=this._bindingsByRootAndName,a=o[s],l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),delete a[r],Object.keys(a).length===0&&delete o[s]}_lendBinding(e){let t=this._bindings,i=e._cacheIndex,s=this._nActiveBindings++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=i,t[i]=r}_takeBackBinding(e){let t=this._bindings,i=e._cacheIndex,s=--this._nActiveBindings,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=i,t[i]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,i=e[t];return i===void 0&&(i=new qa(new Float32Array(2),new Float32Array(2),1,Ox),i.__cacheIndex=t,e[t]=i),i}_takeBackControlInterpolant(e){let t=this._controlInterpolants,i=e.__cacheIndex,s=--this._nActiveControlInterpolants,r=t[s];e.__cacheIndex=s,t[s]=e,r.__cacheIndex=i,t[i]=r}clipAction(e,t,i){let s=t||this._root,r=s.uuid,o=typeof e=="string"?Js.findByName(s,e):e,a=o!==null?o.uuid:e,l=this._actionsByClip[a],c=null;if(i===void 0&&(o!==null?i=o.blendMode:i=Lu),l!==void 0){let h=l.actionByRoot[r];if(h!==void 0&&h.blendMode===i)return h;c=l.knownActions[0],o===null&&(o=c._clip)}if(o===null)return null;let u=new Yl(this,o,t,i);return this._bindAction(u,c),this._addInactiveAction(u,a,r),u}existingAction(e,t){let i=t||this._root,s=i.uuid,r=typeof e=="string"?Js.findByName(i,e):e,o=r?r.uuid:e,a=this._actionsByClip[o];return a!==void 0&&a.actionByRoot[s]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let i=t-1;i>=0;--i)e[i].stop();return this}update(e){e*=this.timeScale;let t=this._actions,i=this._nActiveActions,s=this.time+=e,r=Math.sign(e),o=this._accuIndex^=1;for(let c=0;c!==i;++c)t[c]._update(s,e,r,o);let a=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)a[c].apply(o);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,i=e.uuid,s=this._actionsByClip,r=s[i];if(r!==void 0){let o=r.knownActions;for(let a=0,l=o.length;a!==l;++a){let c=o[a];this._deactivateAction(c);let u=c._cacheIndex,h=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,h._cacheIndex=u,t[u]=h,t.pop(),this._removeInactiveBindingsForAction(c)}delete s[i]}}uncacheRoot(e){let t=e.uuid,i=this._actionsByClip;for(let o in i){let a=i[o].actionByRoot,l=a[t];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}let s=this._bindingsByRootAndName,r=s[t];if(r!==void 0)for(let o in r){let a=r[o];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(e,t){let i=this.existingAction(e,t);i!==null&&(this._deactivateAction(i),this._removeInactiveAction(i))}};var ef=class ef{constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};ef.prototype.isMatrix2=!0;var bd=ef;function qd(n,e,t,i){let s=Gx(i);switch(t){case Od:return n*e;case ko:return n*e/s.components*s.byteLength;case nu:return n*e/s.components*s.byteLength;case er:return n*e*2/s.components*s.byteLength;case iu:return n*e*2/s.components*s.byteLength;case Gd:return n*e*3/s.components*s.byteLength;case ci:return n*e*4/s.components*s.byteLength;case su:return n*e*4/s.components*s.byteLength;case oc:case ac:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case cc:case lc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ou:case cu:return Math.max(n,16)*Math.max(e,8)/4;case ru:case au:return Math.max(n,8)*Math.max(e,8)/2;case lu:case uu:case du:case fu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case hu:case uc:case pu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case mu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case gu:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Au:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case xu:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case vu:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case yu:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case wu:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case _u:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Mu:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case bu:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Su:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Eu:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Tu:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Cu:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Bu:case Du:case Ru:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Iu:case Pu:return Math.ceil(n/4)*Math.ceil(e/4)*8;case hc:case Fu:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Gx(n){switch(n){case Bn:case Ud:return{byteLength:1,components:1};case Uo:case Nd:case Ai:return{byteLength:2,components:1};case eu:case tu:return{byteLength:2,components:4};case oi:case $l:case ai:return{byteLength:4,components:1};case kd:case zd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"185"}}));typeof window<"u"&&(window.__THREE__?qe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="185");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function sg(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Vx(n){let e=new WeakMap;function t(a,l){let c=a.array,u=a.usage,h=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,u),a.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,l,c){let u=l.array,h=l.updateRanges;if(n.bindBuffer(c,a),h.length===0)n.bufferSubData(c,0,u);else{h.sort((f,p)=>f.start-p.start);let d=0;for(let f=1;f<h.length;f++){let p=h[d],A=h[f];A.start<=p.start+p.count+1?p.count=Math.max(p.count,A.start+A.count-p.start):(++d,h[d]=A)}h.length=d+1;for(let f=0,p=h.length;f<p;f++){let A=h[f];n.bufferSubData(c,A.start*u.BYTES_PER_ELEMENT,u,A.start,A.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Wx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Kx=`#ifdef USE_ALPHAHASH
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
#endif`,Xx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Yx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,qx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Jx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,jx=`#ifdef USE_AOMAP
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
#endif`,Zx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,$x=`#ifdef USE_BATCHING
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
#endif`,ev=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,tv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,nv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,iv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,sv=`#ifdef USE_IRIDESCENCE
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
#endif`,ov=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,av=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,cv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,lv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,uv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,hv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,dv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,fv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,pv=`#define PI 3.141592653589793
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
} // validated`,mv=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,gv=`vec3 transformedNormal = objectNormal;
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
#endif`,Av=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,xv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,vv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,yv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,wv="gl_FragColor = linearToOutputTexel( gl_FragColor );",_v=`vec4 LinearTransferOETF( in vec4 value ) {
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
#endif`,bv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Sv=`#ifdef USE_ENVMAP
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
#endif`,Ev=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Tv=`#ifdef USE_ENVMAP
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
#endif`,Cv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Bv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Dv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Rv=`#ifdef USE_FOG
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
}`,Pv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Fv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Lv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Uv=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Nv=`#ifdef USE_ENVMAP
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
#endif`,kv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,zv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ov=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Gv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Qv=`PhysicalMaterial material;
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
#endif`,Hv=`uniform sampler2D dfgLUT;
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
}`,Vv=`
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
#endif`,Kv=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Xv=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,Yv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,qv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Zv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,$v=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ey=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ty=`#if defined( USE_POINTS_UV )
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
#endif`,ny=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,iy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,sy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ry=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,oy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ay=`#ifdef USE_MORPHTARGETS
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
#endif`,cy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ly=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,uy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,hy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,py=`#ifdef USE_NORMALMAP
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
#endif`,my=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,gy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ay=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,xy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,vy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,yy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,wy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,_y=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,My=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,by=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Sy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ey=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ty=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Cy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,By=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Dy=`float getShadowMask() {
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
}`,Ry=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Iy=`#ifdef USE_SKINNING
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
#endif`,Py=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Fy=`#ifdef USE_SKINNING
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
#endif`,Ly=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Uy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ny=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ky=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,zy=`#ifdef USE_TRANSMISSION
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
#endif`,Oy=`#ifdef USE_TRANSMISSION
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
#endif`,Gy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Wy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ky=`uniform sampler2D t2D;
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
}`,Xy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Yy=`#ifdef ENVMAP_TYPE_CUBE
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
}`,qy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Jy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jy=`#include <common>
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
}`,Zy=`#if DEPTH_PACKING == 3200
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
}`,$y=`#define DISTANCE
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
}`,e3=`#define DISTANCE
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
}`,t3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,n3=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,i3=`uniform float scale;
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
}`,s3=`uniform vec3 diffuse;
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
}`,r3=`#include <common>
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
}`,o3=`uniform vec3 diffuse;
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
}`,a3=`#define LAMBERT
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
}`,c3=`#define LAMBERT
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
}`,l3=`#define MATCAP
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
}`,u3=`#define MATCAP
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
}`,h3=`#define NORMAL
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
}`,d3=`#define NORMAL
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
}`,f3=`#define PHONG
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
}`,p3=`#define PHONG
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
}`,m3=`#define STANDARD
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
}`,g3=`#define STANDARD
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
}`,A3=`#define TOON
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
}`,x3=`#define TOON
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
}`,v3=`uniform float size;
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
}`,y3=`uniform vec3 diffuse;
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
}`,w3=`#include <common>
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
}`,_3=`uniform vec3 color;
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
}`,M3=`uniform float rotation;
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
}`,b3=`uniform vec3 diffuse;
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
}`,gt={alphahash_fragment:Wx,alphahash_pars_fragment:Kx,alphamap_fragment:Xx,alphamap_pars_fragment:Yx,alphatest_fragment:qx,alphatest_pars_fragment:Jx,aomap_fragment:jx,aomap_pars_fragment:Zx,batching_pars_vertex:$x,batching_vertex:ev,begin_vertex:tv,beginnormal_vertex:nv,bsdfs:iv,iridescence_fragment:sv,bumpmap_pars_fragment:rv,clipping_planes_fragment:ov,clipping_planes_pars_fragment:av,clipping_planes_pars_vertex:cv,clipping_planes_vertex:lv,color_fragment:uv,color_pars_fragment:hv,color_pars_vertex:dv,color_vertex:fv,common:pv,cube_uv_reflection_fragment:mv,defaultnormal_vertex:gv,displacementmap_pars_vertex:Av,displacementmap_vertex:xv,emissivemap_fragment:vv,emissivemap_pars_fragment:yv,colorspace_fragment:wv,colorspace_pars_fragment:_v,envmap_fragment:Mv,envmap_common_pars_fragment:bv,envmap_pars_fragment:Sv,envmap_pars_vertex:Ev,envmap_physical_pars_fragment:Nv,envmap_vertex:Tv,fog_vertex:Cv,fog_pars_vertex:Bv,fog_fragment:Dv,fog_pars_fragment:Rv,gradientmap_pars_fragment:Iv,lightmap_pars_fragment:Pv,lights_lambert_fragment:Fv,lights_lambert_pars_fragment:Lv,lights_pars_begin:Uv,lights_toon_fragment:kv,lights_toon_pars_fragment:zv,lights_phong_fragment:Ov,lights_phong_pars_fragment:Gv,lights_physical_fragment:Qv,lights_physical_pars_fragment:Hv,lights_fragment_begin:Vv,lights_fragment_maps:Wv,lights_fragment_end:Kv,lightprobes_pars_fragment:Xv,logdepthbuf_fragment:Yv,logdepthbuf_pars_fragment:qv,logdepthbuf_pars_vertex:Jv,logdepthbuf_vertex:jv,map_fragment:Zv,map_pars_fragment:$v,map_particle_fragment:ey,map_particle_pars_fragment:ty,metalnessmap_fragment:ny,metalnessmap_pars_fragment:iy,morphinstance_vertex:sy,morphcolor_vertex:ry,morphnormal_vertex:oy,morphtarget_pars_vertex:ay,morphtarget_vertex:cy,normal_fragment_begin:ly,normal_fragment_maps:uy,normal_pars_fragment:hy,normal_pars_vertex:dy,normal_vertex:fy,normalmap_pars_fragment:py,clearcoat_normal_fragment_begin:my,clearcoat_normal_fragment_maps:gy,clearcoat_pars_fragment:Ay,iridescence_pars_fragment:xy,opaque_fragment:vy,packing:yy,premultiplied_alpha_fragment:wy,project_vertex:_y,dithering_fragment:My,dithering_pars_fragment:by,roughnessmap_fragment:Sy,roughnessmap_pars_fragment:Ey,shadowmap_pars_fragment:Ty,shadowmap_pars_vertex:Cy,shadowmap_vertex:By,shadowmask_pars_fragment:Dy,skinbase_vertex:Ry,skinning_pars_vertex:Iy,skinning_vertex:Py,skinnormal_vertex:Fy,specularmap_fragment:Ly,specularmap_pars_fragment:Uy,tonemapping_fragment:Ny,tonemapping_pars_fragment:ky,transmission_fragment:zy,transmission_pars_fragment:Oy,uv_pars_fragment:Gy,uv_pars_vertex:Qy,uv_vertex:Hy,worldpos_vertex:Vy,background_vert:Wy,background_frag:Ky,backgroundCube_vert:Xy,backgroundCube_frag:Yy,cube_vert:qy,cube_frag:Jy,depth_vert:jy,depth_frag:Zy,distance_vert:$y,distance_frag:e3,equirect_vert:t3,equirect_frag:n3,linedashed_vert:i3,linedashed_frag:s3,meshbasic_vert:r3,meshbasic_frag:o3,meshlambert_vert:a3,meshlambert_frag:c3,meshmatcap_vert:l3,meshmatcap_frag:u3,meshnormal_vert:h3,meshnormal_frag:d3,meshphong_vert:f3,meshphong_frag:p3,meshphysical_vert:m3,meshphysical_frag:g3,meshtoon_vert:A3,meshtoon_frag:x3,points_vert:v3,points_frag:y3,shadow_vert:w3,shadow_frag:_3,sprite_vert:M3,sprite_frag:b3},Fe={common:{diffuse:{value:new Ge(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new dt},alphaMap:{value:null},alphaMapTransform:{value:new dt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new dt}},envmap:{envMap:{value:null},envMapRotation:{value:new dt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new dt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new dt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new dt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new dt},normalScale:{value:new Je(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new dt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new dt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new dt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new dt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ge(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new z},probesMax:{value:new z},probesResolution:{value:new z}},points:{diffuse:{value:new Ge(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new dt},alphaTest:{value:0},uvTransform:{value:new dt}},sprite:{diffuse:{value:new Ge(16777215)},opacity:{value:1},center:{value:new Je(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new dt},alphaMap:{value:null},alphaMapTransform:{value:new dt},alphaTest:{value:0}}},$i={basic:{uniforms:Dn([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.fog]),vertexShader:gt.meshbasic_vert,fragmentShader:gt.meshbasic_frag},lambert:{uniforms:Dn([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,Fe.lights,{emissive:{value:new Ge(0)},envMapIntensity:{value:1}}]),vertexShader:gt.meshlambert_vert,fragmentShader:gt.meshlambert_frag},phong:{uniforms:Dn([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,Fe.lights,{emissive:{value:new Ge(0)},specular:{value:new Ge(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:gt.meshphong_vert,fragmentShader:gt.meshphong_frag},standard:{uniforms:Dn([Fe.common,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.roughnessmap,Fe.metalnessmap,Fe.fog,Fe.lights,{emissive:{value:new Ge(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:gt.meshphysical_vert,fragmentShader:gt.meshphysical_frag},toon:{uniforms:Dn([Fe.common,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.gradientmap,Fe.fog,Fe.lights,{emissive:{value:new Ge(0)}}]),vertexShader:gt.meshtoon_vert,fragmentShader:gt.meshtoon_frag},matcap:{uniforms:Dn([Fe.common,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,{matcap:{value:null}}]),vertexShader:gt.meshmatcap_vert,fragmentShader:gt.meshmatcap_frag},points:{uniforms:Dn([Fe.points,Fe.fog]),vertexShader:gt.points_vert,fragmentShader:gt.points_frag},dashed:{uniforms:Dn([Fe.common,Fe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:gt.linedashed_vert,fragmentShader:gt.linedashed_frag},depth:{uniforms:Dn([Fe.common,Fe.displacementmap]),vertexShader:gt.depth_vert,fragmentShader:gt.depth_frag},normal:{uniforms:Dn([Fe.common,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,{opacity:{value:1}}]),vertexShader:gt.meshnormal_vert,fragmentShader:gt.meshnormal_frag},sprite:{uniforms:Dn([Fe.sprite,Fe.fog]),vertexShader:gt.sprite_vert,fragmentShader:gt.sprite_frag},background:{uniforms:{uvTransform:{value:new dt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:gt.background_vert,fragmentShader:gt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new dt}},vertexShader:gt.backgroundCube_vert,fragmentShader:gt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:gt.cube_vert,fragmentShader:gt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:gt.equirect_vert,fragmentShader:gt.equirect_frag},distance:{uniforms:Dn([Fe.common,Fe.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:gt.distance_vert,fragmentShader:gt.distance_frag},shadow:{uniforms:Dn([Fe.lights,Fe.fog,{color:{value:new Ge(0)},opacity:{value:1}}]),vertexShader:gt.shadow_vert,fragmentShader:gt.shadow_frag}};$i.physical={uniforms:Dn([$i.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new dt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new dt},clearcoatNormalScale:{value:new Je(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new dt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new dt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new dt},sheen:{value:0},sheenColor:{value:new Ge(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new dt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new dt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new dt},transmissionSamplerSize:{value:new Je},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new dt},attenuationDistance:{value:0},attenuationColor:{value:new Ge(0)},specularColor:{value:new Ge(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new dt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new dt},anisotropyVector:{value:new Je},anisotropyMap:{value:null},anisotropyMapTransform:{value:new dt}}]),vertexShader:gt.meshphysical_vert,fragmentShader:gt.meshphysical_frag};var zu={r:0,b:0,g:0},S3=new tt,rg=new dt;rg.set(-1,0,0,0,1,0,0,0,1);function E3(n,e,t,i,s,r){let o=new Ge(0),a=s===!0?0:1,l,c,u=null,h=0,d=null;function f(w){let y=w.isScene===!0?w.background:null;if(y&&y.isTexture){let v=w.backgroundBlurriness>0;y=e.get(y,v)}return y}function p(w){let y=!1,v=f(w);v===null?m(o,a):v&&v.isColor&&(m(v,1),y=!0);let S=n.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||y)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function A(w,y){let v=f(y);v&&(v.isCubeTexture||v.mapping===rc)?(c===void 0&&(c=new st(new Wi(1,1,1),new Mt({name:"BackgroundCubeMaterial",uniforms:Fr($i.backgroundCube.uniforms),vertexShader:$i.backgroundCube.vertexShader,fragmentShader:$i.backgroundCube.fragmentShader,side:Fn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,_,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(S3.makeRotationFromEuler(y.backgroundRotation)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(rg),c.material.toneMapped=yt.getTransfer(v.colorSpace)!==Dt,(u!==v||h!==v.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,u=v,h=v.version,d=n.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new st(new _n(2,2),new Mt({name:"BackgroundMaterial",uniforms:Fr($i.background.uniforms),vertexShader:$i.background.vertexShader,fragmentShader:$i.background.fragmentShader,side:Bi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=yt.getTransfer(v.colorSpace)!==Dt,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||h!==v.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,u=v,h=v.version,d=n.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function m(w,y){w.getRGB(zu,Kd(n)),t.buffers.color.setClear(zu.r,zu.g,zu.b,y,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(w,y=1){o.set(w),a=y,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(w){a=w,m(o,a)},render:p,addToRenderList:A,dispose:g}}function T3(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,o=!1;function a(M,B,I,P,F){let N=!1,D=h(M,P,I,B);r!==D&&(r=D,c(r.object)),N=f(M,P,I,F),N&&p(M,P,I,F),F!==null&&e.update(F,n.ELEMENT_ARRAY_BUFFER),(N||o)&&(o=!1,v(M,B,I,P),F!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(F).buffer))}function l(){return n.createVertexArray()}function c(M){return n.bindVertexArray(M)}function u(M){return n.deleteVertexArray(M)}function h(M,B,I,P){let F=P.wireframe===!0,N=i[B.id];N===void 0&&(N={},i[B.id]=N);let D=M.isInstancedMesh===!0?M.id:0,k=N[D];k===void 0&&(k={},N[D]=k);let O=k[I.id];O===void 0&&(O={},k[I.id]=O);let V=O[F];return V===void 0&&(V=d(l()),O[F]=V),V}function d(M){let B=[],I=[],P=[];for(let F=0;F<t;F++)B[F]=0,I[F]=0,P[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:I,attributeDivisors:P,object:M,attributes:{},index:null}}function f(M,B,I,P){let F=r.attributes,N=B.attributes,D=0,k=I.getAttributes();for(let O in k)if(k[O].location>=0){let H=F[O],ee=N[O];if(ee===void 0&&(O==="instanceMatrix"&&M.instanceMatrix&&(ee=M.instanceMatrix),O==="instanceColor"&&M.instanceColor&&(ee=M.instanceColor)),H===void 0||H.attribute!==ee||ee&&H.data!==ee.data)return!0;D++}return r.attributesNum!==D||r.index!==P}function p(M,B,I,P){let F={},N=B.attributes,D=0,k=I.getAttributes();for(let O in k)if(k[O].location>=0){let H=N[O];H===void 0&&(O==="instanceMatrix"&&M.instanceMatrix&&(H=M.instanceMatrix),O==="instanceColor"&&M.instanceColor&&(H=M.instanceColor));let ee={};ee.attribute=H,H&&H.data&&(ee.data=H.data),F[O]=ee,D++}r.attributes=F,r.attributesNum=D,r.index=P}function A(){let M=r.newAttributes;for(let B=0,I=M.length;B<I;B++)M[B]=0}function m(M){g(M,0)}function g(M,B){let I=r.newAttributes,P=r.enabledAttributes,F=r.attributeDivisors;I[M]=1,P[M]===0&&(n.enableVertexAttribArray(M),P[M]=1),F[M]!==B&&(n.vertexAttribDivisor(M,B),F[M]=B)}function w(){let M=r.newAttributes,B=r.enabledAttributes;for(let I=0,P=B.length;I<P;I++)B[I]!==M[I]&&(n.disableVertexAttribArray(I),B[I]=0)}function y(M,B,I,P,F,N,D){D===!0?n.vertexAttribIPointer(M,B,I,F,N):n.vertexAttribPointer(M,B,I,P,F,N)}function v(M,B,I,P){A();let F=P.attributes,N=I.getAttributes(),D=B.defaultAttributeValues;for(let k in N){let O=N[k];if(O.location>=0){let V=F[k];if(V===void 0&&(k==="instanceMatrix"&&M.instanceMatrix&&(V=M.instanceMatrix),k==="instanceColor"&&M.instanceColor&&(V=M.instanceColor)),V!==void 0){let H=V.normalized,ee=V.itemSize,te=e.get(V);if(te===void 0)continue;let $=te.buffer,oe=te.type,K=te.bytesPerElement,q=oe===n.INT||oe===n.UNSIGNED_INT||V.gpuType===$l;if(V.isInterleavedBufferAttribute){let J=V.data,me=J.stride,de=V.offset;if(J.isInstancedInterleavedBuffer){for(let he=0;he<O.locationSize;he++)g(O.location+he,J.meshPerAttribute);M.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let he=0;he<O.locationSize;he++)m(O.location+he);n.bindBuffer(n.ARRAY_BUFFER,$);for(let he=0;he<O.locationSize;he++)y(O.location+he,ee/O.locationSize,oe,H,me*K,(de+ee/O.locationSize*he)*K,q)}else{if(V.isInstancedBufferAttribute){for(let J=0;J<O.locationSize;J++)g(O.location+J,V.meshPerAttribute);M.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let J=0;J<O.locationSize;J++)m(O.location+J);n.bindBuffer(n.ARRAY_BUFFER,$);for(let J=0;J<O.locationSize;J++)y(O.location+J,ee/O.locationSize,oe,H,ee*K,ee/O.locationSize*J*K,q)}}else if(D!==void 0){let H=D[k];if(H!==void 0)switch(H.length){case 2:n.vertexAttrib2fv(O.location,H);break;case 3:n.vertexAttrib3fv(O.location,H);break;case 4:n.vertexAttrib4fv(O.location,H);break;default:n.vertexAttrib1fv(O.location,H)}}}}w()}function S(){b();for(let M in i){let B=i[M];for(let I in B){let P=B[I];for(let F in P){let N=P[F];for(let D in N)u(N[D].object),delete N[D];delete P[F]}}delete i[M]}}function _(M){if(i[M.id]===void 0)return;let B=i[M.id];for(let I in B){let P=B[I];for(let F in P){let N=P[F];for(let D in N)u(N[D].object),delete N[D];delete P[F]}}delete i[M.id]}function E(M){for(let B in i){let I=i[B];for(let P in I){let F=I[P];if(F[M.id]===void 0)continue;let N=F[M.id];for(let D in N)u(N[D].object),delete N[D];delete F[M.id]}}}function x(M){for(let B in i){let I=i[B],P=M.isInstancedMesh===!0?M.id:0,F=I[P];if(F!==void 0){for(let N in F){let D=F[N];for(let k in D)u(D[k].object),delete D[k];delete F[N]}delete I[P],Object.keys(I).length===0&&delete i[B]}}}function b(){C(),o=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:b,resetDefaultState:C,dispose:S,releaseStatesOfGeometry:_,releaseStatesOfObject:x,releaseStatesOfProgram:E,initAttributes:A,enableAttribute:m,disableUnusedAttributes:w}}function C3(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function o(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),t.update(c,i,u))}function a(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let d=0;for(let f=0;f<u;f++)d+=c[f];t.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function B3(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let E=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(E){return!(E!==ci&&i.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){let x=E===Ai&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==Bn&&i.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==ai&&!x)}function l(E){if(E==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(qe("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&d===!1&&qe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),A=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),w=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),S=n.getParameter(n.MAX_SAMPLES),_=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:A,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:w,maxVaryings:y,maxFragmentUniforms:v,maxSamples:S,samples:_}}function D3(n){let e=this,t=null,i=0,s=!1,r=!1,o=new Qi,a=new dt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let f=h.length!==0||d||i!==0||s;return s=d,i=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,f){let p=h.clippingPlanes,A=h.clipIntersection,m=h.clipShadows,g=n.get(h);if(!s||p===null||p.length===0||r&&!m)r?u(null):c();else{let w=r?0:i,y=w*4,v=g.clippingState||null;l.value=v,v=u(p,d,y,f);for(let S=0;S!==y;++S)v[S]=t[S];g.clippingState=v,this.numIntersection=A?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,d,f,p){let A=h!==null?h.length:0,m=null;if(A!==0){if(m=l.value,p!==!0||m===null){let g=f+A*4,w=d.matrixWorldInverse;a.getNormalMatrix(w),(m===null||m.length<g)&&(m=new Float32Array(g));for(let y=0,v=f;y!==A;++y,v+=4)o.copy(h[y]).applyMatrix4(w,a),o.normal.toArray(m,v),m[v+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=A,e.numIntersection=0,m}}var tr=4,Um=[.125,.215,.35,.446,.526,.582],Lr=20,R3=256,fc=new Ji,Nm=new Ge,tf=null,nf=0,sf=0,rf=!1,I3=new z,Gu=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:o=256,position:a=I3}=r;tf=this._renderer.getRenderTarget(),nf=this._renderer.getActiveCubeFace(),sf=this._renderer.getActiveMipmapLevel(),rf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,s,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Om(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=zm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(tf,nf,sf),this._renderer.xr.enabled=rf,e.scissorTest=!1,Oo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Zs||e.mapping===Rr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),tf=this._renderer.getRenderTarget(),nf=this._renderer.getActiveCubeFace(),sf=this._renderer.getActiveMipmapLevel(),rf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:jt,minFilter:jt,generateMipmaps:!1,type:Ai,format:ci,colorSpace:Pn,depthBuffer:!1},s=km(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=km(e,t,i);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=P3(r)),this._blurMaterial=L3(r,e,t),this._ggxMaterial=F3(r,e,t)}return s}_compileMaterial(e){let t=new st(new At,e);this._renderer.compile(t,fc)}_sceneToCubeUV(e,t,i,s,r){let l=new sn(90,1,t,i),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,f=h.toneMapping;h.getClearColor(Nm),h.toneMapping=Ii,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new st(new Wi,new si({name:"PMREM.Background",side:Fn,depthWrite:!1,depthTest:!1})));let A=this._backgroundBox,m=A.material,g=!1,w=e.background;w?w.isColor&&(m.color.copy(w),e.background=null,g=!0):(m.color.copy(Nm),g=!0);for(let y=0;y<6;y++){let v=y%3;v===0?(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[y],r.y,r.z)):v===1?(l.up.set(0,0,c[y]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[y],r.z)):(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[y]));let S=this._cubeSize;Oo(s,v*S,y>2?S:0,S,S),h.setRenderTarget(s),g&&h.render(A,l),h.render(e,l)}h.toneMapping=f,h.autoClear=d,e.background=w}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===Zs||e.mapping===Rr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Om()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=zm());let r=s?this._cubemapMaterial:this._equirectMaterial,o=this._lodMeshes[0];o.material=r;let a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;Oo(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,fc)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=i}_applyGGXFilter(e,t,i){let s=this._renderer,r=this._pingPongRenderTarget,o=this._ggxMaterial,a=this._lodMeshes[i];a.material=o;let l=o.uniforms,c=i/(this._lodMeshes.length-1),u=t/(this._lodMeshes.length-1),h=Math.sqrt(c*c-u*u),d=0+c*1.25,f=h*d,{_lodMax:p}=this,A=this._sizeLods[i],m=3*A*(i>p-tr?i-p+tr:0),g=4*(this._cubeSize-A);l.envMap.value=e.texture,l.roughness.value=f,l.mipInt.value=p-t,Oo(r,m,g,3*A,2*A),s.setRenderTarget(r),s.render(a,fc),l.envMap.value=r.texture,l.roughness.value=0,l.mipInt.value=p-i,Oo(e,m,g,3*A,2*A),s.setRenderTarget(e),s.render(a,fc)}_blur(e,t,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&ot("blur direction must be either latitudinal or longitudinal!");let u=3,h=this._lodMeshes[s];h.material=c;let d=c.uniforms,f=this._sizeLods[i]-1,p=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Lr-1),A=r/p,m=isFinite(r)?1+Math.floor(u*A):Lr;m>Lr&&qe(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Lr}`);let g=[],w=0;for(let E=0;E<Lr;++E){let x=E/A,b=Math.exp(-x*x/2);g.push(b),E===0?w+=b:E<m&&(w+=2*b)}for(let E=0;E<g.length;E++)g[E]=g[E]/w;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=g,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:y}=this;d.dTheta.value=p,d.mipInt.value=y-i;let v=this._sizeLods[s],S=3*v*(s>y-tr?s-y+tr:0),_=4*(this._cubeSize-v);Oo(t,S,_,3*v,2*v),l.setRenderTarget(t),l.render(h,fc)}};function P3(n){let e=[],t=[],i=[],s=n,r=n-tr+1+Um.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>n-tr?l=Um[o-n+tr-1]:o===0&&(l=0),t.push(l);let c=1/(a-2),u=-c,h=1+c,d=[u,u,h,u,h,h,u,u,h,h,u,h],f=6,p=6,A=3,m=2,g=1,w=new Float32Array(A*p*f),y=new Float32Array(m*p*f),v=new Float32Array(g*p*f);for(let _=0;_<f;_++){let E=_%3*2/3-1,x=_>2?0:-1,b=[E,x,0,E+2/3,x,0,E+2/3,x+1,0,E,x,0,E+2/3,x+1,0,E,x+1,0];w.set(b,A*p*_),y.set(d,m*p*_);let C=[_,_,_,_,_,_];v.set(C,g*p*_)}let S=new At;S.setAttribute("position",new it(w,A)),S.setAttribute("uv",new it(y,m)),S.setAttribute("faceIndex",new it(v,g)),i.push(new st(S,null)),s>tr&&s--}return{lodMeshes:i,sizeLods:e,sigmas:t}}function km(n,e,t){let i=new Cn(n,e,t);return i.texture.mapping=rc,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Oo(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function F3(n,e,t){return new Mt({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:R3,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Vu(),fragmentShader:`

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
		`,blending:ji,depthTest:!1,depthWrite:!1})}function L3(n,e,t){let i=new Float32Array(Lr),s=new z(0,1,0);return new Mt({name:"SphericalGaussianBlur",defines:{n:Lr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Vu(),fragmentShader:`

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
		`,blending:ji,depthTest:!1,depthWrite:!1})}function zm(){return new Mt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Vu(),fragmentShader:`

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
		`,blending:ji,depthTest:!1,depthWrite:!1})}function Om(){return new Mt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Vu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ji,depthTest:!1,depthWrite:!1})}function Vu(){return`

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
	`}var Qu=class extends Cn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Va(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Wi(5,5,5),r=new Mt({name:"CubemapFromEquirect",uniforms:Fr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Fn,blending:ji});r.uniforms.tEquirect.value=t;let o=new st(s,r),a=t.minFilter;return t.minFilter===ri&&(t.minFilter=jt),new Wl(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}};function U3(n){let e=new WeakMap,t=new WeakMap,i=null;function s(d,f=!1){return d==null?null:f?o(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===Jl||f===jl)if(e.has(d)){let p=e.get(d).texture;return a(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let A=new Qu(p.height);return A.fromEquirectangularTexture(n,d),e.set(d,A),d.addEventListener("dispose",c),a(A.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture){let f=d.mapping,p=f===Jl||f===jl,A=f===Zs||f===Rr;if(p||A){let m=t.get(d),g=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return i===null&&(i=new Gu(n)),m=p?i.fromEquirectangular(d,m):i.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),m.texture;if(m!==void 0)return m.texture;{let w=d.image;return p&&w&&w.height>0||A&&w&&l(w)?(i===null&&(i=new Gu(n)),m=p?i.fromEquirectangular(d):i.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),d.addEventListener("dispose",u),m.texture):null}}}return d}function a(d,f){return f===Jl?d.mapping=Zs:f===jl&&(d.mapping=Rr),d}function l(d){let f=0,p=6;for(let A=0;A<p;A++)d[A]!==void 0&&f++;return f===p}function c(d){let f=d.target;f.removeEventListener("dispose",c);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function u(d){let f=d.target;f.removeEventListener("dispose",u);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function h(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:h}}function N3(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&xr("WebGLRenderer: "+i+" extension not supported."),s}}}function k3(n,e,t,i){let s={},r=new WeakMap;function o(h){let d=h.target;d.index!==null&&e.remove(d.index);for(let p in d.attributes)e.remove(d.attributes[p]);d.removeEventListener("dispose",o),delete s[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(h,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,t.memory.geometries++),d}function l(h){let d=h.attributes;for(let f in d)e.update(d[f],n.ARRAY_BUFFER)}function c(h){let d=[],f=h.index,p=h.attributes.position,A=0;if(p===void 0)return;if(f!==null){let w=f.array;A=f.version;for(let y=0,v=w.length;y<v;y+=3){let S=w[y+0],_=w[y+1],E=w[y+2];d.push(S,_,_,E,E,S)}}else{let w=p.array;A=p.version;for(let y=0,v=w.length/3-1;y<v;y+=3){let S=y+0,_=y+1,E=y+2;d.push(S,_,_,E,E,S)}}let m=new(p.count>=65535?ka:Na)(d,1);m.version=A;let g=r.get(h);g&&e.remove(g),r.set(h,m)}function u(h){let d=r.get(h);if(d){let f=h.index;f!==null&&d.version<f.version&&c(h)}else c(h);return r.get(h)}return{get:a,update:l,getWireframeAttribute:u}}function z3(n,e,t){let i;function s(h){i=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function l(h,d){n.drawElements(i,d,r,h*o),t.update(d,i,1)}function c(h,d,f){f!==0&&(n.drawElementsInstanced(i,d,r,h*o,f),t.update(d,i,f))}function u(h,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,h,0,f);let A=0;for(let m=0;m<f;m++)A+=d[m];t.update(A,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function O3(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:ot("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function G3(n,e,t){let i=new WeakMap,s=new bt;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,d=i.get(a);if(d===void 0||d.count!==h){let b=function(){E.dispose(),i.delete(a),a.removeEventListener("dispose",b)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,A=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],w=a.morphAttributes.color||[],y=0;f===!0&&(y=1),p===!0&&(y=2),A===!0&&(y=3);let v=a.attributes.position.count*y,S=1;v>e.maxTextureSize&&(S=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let _=new Float32Array(v*S*4*h),E=new Fa(_,v,S,h);E.type=ai,E.needsUpdate=!0;let x=y*4;for(let C=0;C<h;C++){let M=m[C],B=g[C],I=w[C],P=v*S*4*C;for(let F=0;F<M.count;F++){let N=F*x;f===!0&&(s.fromBufferAttribute(M,F),_[P+N+0]=s.x,_[P+N+1]=s.y,_[P+N+2]=s.z,_[P+N+3]=0),p===!0&&(s.fromBufferAttribute(B,F),_[P+N+4]=s.x,_[P+N+5]=s.y,_[P+N+6]=s.z,_[P+N+7]=0),A===!0&&(s.fromBufferAttribute(I,F),_[P+N+8]=s.x,_[P+N+9]=s.y,_[P+N+10]=s.z,_[P+N+11]=I.itemSize===4?s.w:1)}}d={count:h,texture:E,size:new Je(v,S)},i.set(a,d),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let f=0;for(let A=0;A<c.length;A++)f+=c[A];let p=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",p),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function Q3(n,e,t,i,s){let r=new WeakMap;function o(c){let u=s.render.frame,h=c.geometry,d=e.get(c,h);if(r.get(d)!==u&&(e.update(d),r.set(d,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return d}function a(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}var H3={[Bd]:"LINEAR_TONE_MAPPING",[Dd]:"REINHARD_TONE_MAPPING",[Rd]:"CINEON_TONE_MAPPING",[Id]:"ACES_FILMIC_TONE_MAPPING",[Fd]:"AGX_TONE_MAPPING",[sc]:"NEUTRAL_TONE_MAPPING",[Pd]:"CUSTOM_TONE_MAPPING"};function V3(n,e,t,i,s,r){let o=new Cn(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,depthTexture:s?new Ri(e,t):void 0}),a=new Cn(e,t,{type:Ai,depthBuffer:!1,stencilBuffer:!1}),l=new At;l.setAttribute("position",new ct([-1,3,0,-1,-1,0,3,-1,0],3)),l.setAttribute("uv",new ct([0,2,0,0,2,0],2));let c=new Nl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new st(l,c),h=new Ji(-1,1,1,-1,0,1),d=null,f=null,p=!1,A,m=null,g=[],w=!1;this.setSize=function(y,v){o.setSize(y,v),a.setSize(y,v);for(let S=0;S<g.length;S++){let _=g[S];_.setSize&&_.setSize(y,v)}},this.setEffects=function(y){g=y,w=g.length>0&&g[0].isRenderPass===!0;let v=o.width,S=o.height;for(let _=0;_<g.length;_++){let E=g[_];E.setSize&&E.setSize(v,S)}},this.begin=function(y,v){if(p||y.toneMapping===Ii&&g.length===0)return!1;if(m=v,v!==null){let S=v.width,_=v.height;(o.width!==S||o.height!==_)&&this.setSize(S,_)}return w===!1&&y.setRenderTarget(o),A=y.toneMapping,y.toneMapping=Ii,!0},this.hasRenderPass=function(){return w},this.end=function(y,v){y.toneMapping=A,p=!0;let S=o,_=a;for(let E=0;E<g.length;E++){let x=g[E];if(x.enabled!==!1&&(x.render(y,_,S,v),x.needsSwap!==!1)){let b=S;S=_,_=b}}if(d!==y.outputColorSpace||f!==y.toneMapping){d=y.outputColorSpace,f=y.toneMapping,c.defines={},yt.getTransfer(d)===Dt&&(c.defines.SRGB_TRANSFER="");let E=H3[f];E&&(c.defines[E]=""),c.needsUpdate=!0}c.uniforms.tDiffuse.value=S.texture,y.setRenderTarget(m),y.render(u,h),m=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.depthTexture&&o.depthTexture.dispose(),o.dispose(),a.dispose(),l.dispose(),c.dispose()}}var og=new gn,cf=new Ri(1,1),ag=new Fa,cg=new Rl,lg=new Va,Gm=[],Qm=[],Hm=new Float32Array(16),Vm=new Float32Array(9),Wm=new Float32Array(4);function Qo(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Gm[s];if(r===void 0&&(r=new Float32Array(s),Gm[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function An(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function xn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Wu(n,e){let t=Qm[e];t===void 0&&(t=new Int32Array(e),Qm[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function W3(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function K3(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(An(t,e))return;n.uniform2fv(this.addr,e),xn(t,e)}}function X3(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(An(t,e))return;n.uniform3fv(this.addr,e),xn(t,e)}}function Y3(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(An(t,e))return;n.uniform4fv(this.addr,e),xn(t,e)}}function q3(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(An(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),xn(t,e)}else{if(An(t,i))return;Wm.set(i),n.uniformMatrix2fv(this.addr,!1,Wm),xn(t,i)}}function J3(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(An(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),xn(t,e)}else{if(An(t,i))return;Vm.set(i),n.uniformMatrix3fv(this.addr,!1,Vm),xn(t,i)}}function j3(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(An(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),xn(t,e)}else{if(An(t,i))return;Hm.set(i),n.uniformMatrix4fv(this.addr,!1,Hm),xn(t,i)}}function Z3(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function $3(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(An(t,e))return;n.uniform2iv(this.addr,e),xn(t,e)}}function ew(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(An(t,e))return;n.uniform3iv(this.addr,e),xn(t,e)}}function tw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(An(t,e))return;n.uniform4iv(this.addr,e),xn(t,e)}}function nw(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function iw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(An(t,e))return;n.uniform2uiv(this.addr,e),xn(t,e)}}function sw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(An(t,e))return;n.uniform3uiv(this.addr,e),xn(t,e)}}function rw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(An(t,e))return;n.uniform4uiv(this.addr,e),xn(t,e)}}function ow(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(cf.compareFunction=t.isReversedDepthBuffer()?ku:Nu,r=cf):r=og,t.setTexture2D(e||r,s)}function aw(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||cg,s)}function cw(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||lg,s)}function lw(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||ag,s)}function uw(n){switch(n){case 5126:return W3;case 35664:return K3;case 35665:return X3;case 35666:return Y3;case 35674:return q3;case 35675:return J3;case 35676:return j3;case 5124:case 35670:return Z3;case 35667:case 35671:return $3;case 35668:case 35672:return ew;case 35669:case 35673:return tw;case 5125:return nw;case 36294:return iw;case 36295:return sw;case 36296:return rw;case 35678:case 36198:case 36298:case 36306:case 35682:return ow;case 35679:case 36299:case 36307:return aw;case 35680:case 36300:case 36308:case 36293:return cw;case 36289:case 36303:case 36311:case 36292:return lw}}function hw(n,e){n.uniform1fv(this.addr,e)}function dw(n,e){let t=Qo(e,this.size,2);n.uniform2fv(this.addr,t)}function fw(n,e){let t=Qo(e,this.size,3);n.uniform3fv(this.addr,t)}function pw(n,e){let t=Qo(e,this.size,4);n.uniform4fv(this.addr,t)}function mw(n,e){let t=Qo(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function gw(n,e){let t=Qo(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Aw(n,e){let t=Qo(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function xw(n,e){n.uniform1iv(this.addr,e)}function vw(n,e){n.uniform2iv(this.addr,e)}function yw(n,e){n.uniform3iv(this.addr,e)}function ww(n,e){n.uniform4iv(this.addr,e)}function _w(n,e){n.uniform1uiv(this.addr,e)}function Mw(n,e){n.uniform2uiv(this.addr,e)}function bw(n,e){n.uniform3uiv(this.addr,e)}function Sw(n,e){n.uniform4uiv(this.addr,e)}function Ew(n,e,t){let i=this.cache,s=e.length,r=Wu(t,s);An(i,r)||(n.uniform1iv(this.addr,r),xn(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=cf:o=og;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function Tw(n,e,t){let i=this.cache,s=e.length,r=Wu(t,s);An(i,r)||(n.uniform1iv(this.addr,r),xn(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||cg,r[o])}function Cw(n,e,t){let i=this.cache,s=e.length,r=Wu(t,s);An(i,r)||(n.uniform1iv(this.addr,r),xn(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||lg,r[o])}function Bw(n,e,t){let i=this.cache,s=e.length,r=Wu(t,s);An(i,r)||(n.uniform1iv(this.addr,r),xn(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||ag,r[o])}function Dw(n){switch(n){case 5126:return hw;case 35664:return dw;case 35665:return fw;case 35666:return pw;case 35674:return mw;case 35675:return gw;case 35676:return Aw;case 5124:case 35670:return xw;case 35667:case 35671:return vw;case 35668:case 35672:return yw;case 35669:case 35673:return ww;case 5125:return _w;case 36294:return Mw;case 36295:return bw;case 36296:return Sw;case 35678:case 36198:case 36298:case 36306:case 35682:return Ew;case 35679:case 36299:case 36307:return Tw;case 35680:case 36300:case 36308:case 36293:return Cw;case 36289:case 36303:case 36311:case 36292:return Bw}}var lf=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=uw(t.type)}},uf=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Dw(t.type)}},hf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},of=/(\w+)(\])?(\[|\.)?/g;function Km(n,e){n.seq.push(e),n.map[e.id]=e}function Rw(n,e,t){let i=n.name,s=i.length;for(of.lastIndex=0;;){let r=of.exec(i),o=of.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Km(t,c===void 0?new lf(a,n,e):new uf(a,n,e));break}else{let h=t.map[a];h===void 0&&(h=new hf(a),Km(t,h)),t=h}}}var Go=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);Rw(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function Xm(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var Iw=37297,Pw=0;function Fw(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var Ym=new dt;function Lw(n){yt._getMatrix(Ym,yt.workingColorSpace,n);let e=`mat3( ${Ym.elements.map(t=>t.toFixed(4))} )`;switch(yt.getTransfer(n)){case Ia:return[e,"LinearTransferOETF"];case Dt:return[e,"sRGBTransferOETF"];default:return qe("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function qm(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Fw(n.getShaderSource(e),a)}else return r}function Uw(n,e){let t=Lw(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}var Nw={[Bd]:"Linear",[Dd]:"Reinhard",[Rd]:"Cineon",[Id]:"ACESFilmic",[Fd]:"AgX",[sc]:"Neutral",[Pd]:"Custom"};function kw(n,e){let t=Nw[e];return t===void 0?(qe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ou=new z;function zw(){yt.getLuminanceCoefficients(Ou);let n=Ou.x.toFixed(4),e=Ou.y.toFixed(4),t=Ou.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ow(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(mc).join(`
`)}function Gw(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Qw(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function mc(n){return n!==""}function Jm(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function jm(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Hw=/^[ \t]*#include +<([\w\d./]+)>/gm;function df(n){return n.replace(Hw,Ww)}var Vw=new Map;function Ww(n,e){let t=gt[e];if(t===void 0){let i=Vw.get(e);if(i!==void 0)t=gt[i],qe('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return df(t)}var Kw=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Zm(n){return n.replace(Kw,Xw)}function Xw(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function $m(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var Yw={[Dr]:"SHADOWMAP_TYPE_PCF",[Fo]:"SHADOWMAP_TYPE_VSM"};function qw(n){return Yw[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Jw={[Zs]:"ENVMAP_TYPE_CUBE",[Rr]:"ENVMAP_TYPE_CUBE",[rc]:"ENVMAP_TYPE_CUBE_UV"};function jw(n){return n.envMap===!1?"ENVMAP_TYPE_CUBE":Jw[n.envMapMode]||"ENVMAP_TYPE_CUBE"}var Zw={[Rr]:"ENVMAP_MODE_REFRACTION"};function $w(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Zw[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var e_={[Cd]:"ENVMAP_BLENDING_MULTIPLY",[pm]:"ENVMAP_BLENDING_MIX",[mm]:"ENVMAP_BLENDING_ADD"};function t_(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":e_[n.combine]||"ENVMAP_BLENDING_NONE"}function n_(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function i_(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=qw(t),c=jw(t),u=$w(t),h=t_(t),d=n_(t),f=Ow(t),p=Gw(r),A=s.createProgram(),m,g,w=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(mc).join(`
`),m.length>0&&(m+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(mc).join(`
`),g.length>0&&(g+=`
`)):(m=[$m(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(mc).join(`
`),g=[$m(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ii?"#define TONE_MAPPING":"",t.toneMapping!==Ii?gt.tonemapping_pars_fragment:"",t.toneMapping!==Ii?kw("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",gt.colorspace_pars_fragment,Uw("linearToOutputTexel",t.outputColorSpace),zw(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(mc).join(`
`)),o=df(o),o=Jm(o,t),o=jm(o,t),a=df(a),a=Jm(a,t),a=jm(a,t),o=Zm(o),a=Zm(a),t.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,g=["#define varying in",t.glslVersion===Hd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Hd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let y=w+m+o,v=w+g+a,S=Xm(s,s.VERTEX_SHADER,y),_=Xm(s,s.FRAGMENT_SHADER,v);s.attachShader(A,S),s.attachShader(A,_),t.index0AttributeName!==void 0?s.bindAttribLocation(A,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(A,0,"position"),s.linkProgram(A);function E(M){if(n.debug.checkShaderErrors){let B=s.getProgramInfoLog(A)||"",I=s.getShaderInfoLog(S)||"",P=s.getShaderInfoLog(_)||"",F=B.trim(),N=I.trim(),D=P.trim(),k=!0,O=!0;if(s.getProgramParameter(A,s.LINK_STATUS)===!1)if(k=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,A,S,_);else{let V=qm(s,S,"vertex"),H=qm(s,_,"fragment");ot("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(A,s.VALIDATE_STATUS)+`

Material Name: `+M.name+`
Material Type: `+M.type+`

Program Info Log: `+F+`
`+V+`
`+H)}else F!==""?qe("WebGLProgram: Program Info Log:",F):(N===""||D==="")&&(O=!1);O&&(M.diagnostics={runnable:k,programLog:F,vertexShader:{log:N,prefix:m},fragmentShader:{log:D,prefix:g}})}s.deleteShader(S),s.deleteShader(_),x=new Go(s,A),b=Qw(s,A)}let x;this.getUniforms=function(){return x===void 0&&E(this),x};let b;this.getAttributes=function(){return b===void 0&&E(this),b};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(A,Iw)),C},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(A),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Pw++,this.cacheKey=e,this.usedTimes=1,this.program=A,this.vertexShader=S,this.fragmentShader=_,this}var s_=0,ff=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new pf(e),t.set(e,i)),i}},pf=class{constructor(e){this.id=s_++,this.code=e,this.usedTimes=0}};function r_(n){return n===er||n===uc||n===hc}function o_(n,e,t,i,s,r){let o=new La,a=new ff,l=new Set,c=[],u=new Map,h=i.logarithmicDepthBuffer,d=i.precision,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(x){return l.add(x),x===0?"uv":`uv${x}`}function A(x,b,C,M,B,I){let P=M.fog,F=B.geometry,N=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?M.environment:null,D=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,k=e.get(x.envMap||N,D),O=k&&k.mapping===rc?k.image.height:null,V=f[x.type];x.precision!==null&&(d=i.getMaxPrecision(x.precision),d!==x.precision&&qe("WebGLProgram.getParameters:",x.precision,"not supported, using",d,"instead."));let H=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,ee=H!==void 0?H.length:0,te=0;F.morphAttributes.position!==void 0&&(te=1),F.morphAttributes.normal!==void 0&&(te=2),F.morphAttributes.color!==void 0&&(te=3);let $,oe,K,q;if(V){let Re=$i[V];$=Re.vertexShader,oe=Re.fragmentShader}else{$=x.vertexShader,oe=x.fragmentShader;let Re=a.getVertexShaderStage(x),St=a.getFragmentShaderStage(x);a.update(x,Re,St),K=Re.id,q=St.id}let J=n.getRenderTarget(),me=n.state.buffers.depth.getReversed(),de=B.isInstancedMesh===!0,he=B.isBatchedMesh===!0,Ee=!!x.map,Ae=!!x.matcap,Ie=!!k,Pe=!!x.aoMap,Xe=!!x.lightMap,ut=!!x.bumpMap&&x.wireframe===!1,et=!!x.normalMap,ht=!!x.displacementMap,xt=!!x.emissiveMap,nt=!!x.metalnessMap,Oe=!!x.roughnessMap,X=x.anisotropy>0,Bt=x.clearcoat>0,lt=x.dispersion>0,R=x.iridescence>0,T=x.sheen>0,G=x.transmission>0,Q=X&&!!x.anisotropyMap,Y=Bt&&!!x.clearcoatMap,ce=Bt&&!!x.clearcoatNormalMap,pe=Bt&&!!x.clearcoatRoughnessMap,j=R&&!!x.iridescenceMap,ne=R&&!!x.iridescenceThicknessMap,ue=T&&!!x.sheenColorMap,we=T&&!!x.sheenRoughnessMap,xe=!!x.specularMap,ve=!!x.specularColorMap,Be=!!x.specularIntensityMap,Le=G&&!!x.transmissionMap,He=G&&!!x.thicknessMap,W=!!x.gradientMap,_e=!!x.alphaMap,le=x.alphaTest>0,be=!!x.alphaHash,Te=!!x.extensions,ge=Ii;x.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(ge=n.toneMapping);let ze={shaderID:V,shaderType:x.type,shaderName:x.name,vertexShader:$,fragmentShader:oe,defines:x.defines,customVertexShaderID:K,customFragmentShaderID:q,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:d,batching:he,batchingColor:he&&B._colorsTexture!==null,instancing:de,instancingColor:de&&B.instanceColor!==null,instancingMorph:de&&B.morphTexture!==null,outputColorSpace:J===null?n.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:yt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Ee,matcap:Ae,envMap:Ie,envMapMode:Ie&&k.mapping,envMapCubeUVHeight:O,aoMap:Pe,lightMap:Xe,bumpMap:ut,normalMap:et,displacementMap:ht,emissiveMap:xt,normalMapObjectSpace:et&&x.normalMapType===_m,normalMapTangentSpace:et&&x.normalMapType===Uu,packedNormalMap:et&&x.normalMapType===Uu&&r_(x.normalMap.format),metalnessMap:nt,roughnessMap:Oe,anisotropy:X,anisotropyMap:Q,clearcoat:Bt,clearcoatMap:Y,clearcoatNormalMap:ce,clearcoatRoughnessMap:pe,dispersion:lt,iridescence:R,iridescenceMap:j,iridescenceThicknessMap:ne,sheen:T,sheenColorMap:ue,sheenRoughnessMap:we,specularMap:xe,specularColorMap:ve,specularIntensityMap:Be,transmission:G,transmissionMap:Le,thicknessMap:He,gradientMap:W,opaque:x.transparent===!1&&x.blending===vr&&x.alphaToCoverage===!1,alphaMap:_e,alphaTest:le,alphaHash:be,combine:x.combine,mapUv:Ee&&p(x.map.channel),aoMapUv:Pe&&p(x.aoMap.channel),lightMapUv:Xe&&p(x.lightMap.channel),bumpMapUv:ut&&p(x.bumpMap.channel),normalMapUv:et&&p(x.normalMap.channel),displacementMapUv:ht&&p(x.displacementMap.channel),emissiveMapUv:xt&&p(x.emissiveMap.channel),metalnessMapUv:nt&&p(x.metalnessMap.channel),roughnessMapUv:Oe&&p(x.roughnessMap.channel),anisotropyMapUv:Q&&p(x.anisotropyMap.channel),clearcoatMapUv:Y&&p(x.clearcoatMap.channel),clearcoatNormalMapUv:ce&&p(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:pe&&p(x.clearcoatRoughnessMap.channel),iridescenceMapUv:j&&p(x.iridescenceMap.channel),iridescenceThicknessMapUv:ne&&p(x.iridescenceThicknessMap.channel),sheenColorMapUv:ue&&p(x.sheenColorMap.channel),sheenRoughnessMapUv:we&&p(x.sheenRoughnessMap.channel),specularMapUv:xe&&p(x.specularMap.channel),specularColorMapUv:ve&&p(x.specularColorMap.channel),specularIntensityMapUv:Be&&p(x.specularIntensityMap.channel),transmissionMapUv:Le&&p(x.transmissionMap.channel),thicknessMapUv:He&&p(x.thicknessMap.channel),alphaMapUv:_e&&p(x.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(et||X),vertexNormals:!!F.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!F.attributes.uv&&(Ee||_e),fog:!!P,useFog:x.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||F.attributes.normal===void 0&&et===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:me,skinning:B.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:ee,morphTextureStride:te,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:I.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:ge,decodeVideoTexture:Ee&&x.map.isVideoTexture===!0&&yt.getTransfer(x.map.colorSpace)===Dt,decodeVideoTextureEmissive:xt&&x.emissiveMap.isVideoTexture===!0&&yt.getTransfer(x.emissiveMap.colorSpace)===Dt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===rt,flipSided:x.side===Fn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Te&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Te&&x.extensions.multiDraw===!0||he)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return ze.vertexUv1s=l.has(1),ze.vertexUv2s=l.has(2),ze.vertexUv3s=l.has(3),l.clear(),ze}function m(x){let b=[];if(x.shaderID?b.push(x.shaderID):(b.push(x.customVertexShaderID),b.push(x.customFragmentShaderID)),x.defines!==void 0)for(let C in x.defines)b.push(C),b.push(x.defines[C]);return x.isRawShaderMaterial===!1&&(g(b,x),w(b,x),b.push(n.outputColorSpace)),b.push(x.customProgramCacheKey),b.join()}function g(x,b){x.push(b.precision),x.push(b.outputColorSpace),x.push(b.envMapMode),x.push(b.envMapCubeUVHeight),x.push(b.mapUv),x.push(b.alphaMapUv),x.push(b.lightMapUv),x.push(b.aoMapUv),x.push(b.bumpMapUv),x.push(b.normalMapUv),x.push(b.displacementMapUv),x.push(b.emissiveMapUv),x.push(b.metalnessMapUv),x.push(b.roughnessMapUv),x.push(b.anisotropyMapUv),x.push(b.clearcoatMapUv),x.push(b.clearcoatNormalMapUv),x.push(b.clearcoatRoughnessMapUv),x.push(b.iridescenceMapUv),x.push(b.iridescenceThicknessMapUv),x.push(b.sheenColorMapUv),x.push(b.sheenRoughnessMapUv),x.push(b.specularMapUv),x.push(b.specularColorMapUv),x.push(b.specularIntensityMapUv),x.push(b.transmissionMapUv),x.push(b.thicknessMapUv),x.push(b.combine),x.push(b.fogExp2),x.push(b.sizeAttenuation),x.push(b.morphTargetsCount),x.push(b.morphAttributeCount),x.push(b.numDirLights),x.push(b.numPointLights),x.push(b.numSpotLights),x.push(b.numSpotLightMaps),x.push(b.numHemiLights),x.push(b.numRectAreaLights),x.push(b.numDirLightShadows),x.push(b.numPointLightShadows),x.push(b.numSpotLightShadows),x.push(b.numSpotLightShadowsWithMaps),x.push(b.numLightProbes),x.push(b.shadowMapType),x.push(b.toneMapping),x.push(b.numClippingPlanes),x.push(b.numClipIntersection),x.push(b.depthPacking)}function w(x,b){o.disableAll(),b.instancing&&o.enable(0),b.instancingColor&&o.enable(1),b.instancingMorph&&o.enable(2),b.matcap&&o.enable(3),b.envMap&&o.enable(4),b.normalMapObjectSpace&&o.enable(5),b.normalMapTangentSpace&&o.enable(6),b.clearcoat&&o.enable(7),b.iridescence&&o.enable(8),b.alphaTest&&o.enable(9),b.vertexColors&&o.enable(10),b.vertexAlphas&&o.enable(11),b.vertexUv1s&&o.enable(12),b.vertexUv2s&&o.enable(13),b.vertexUv3s&&o.enable(14),b.vertexTangents&&o.enable(15),b.anisotropy&&o.enable(16),b.alphaHash&&o.enable(17),b.batching&&o.enable(18),b.dispersion&&o.enable(19),b.batchingColor&&o.enable(20),b.gradientMap&&o.enable(21),b.packedNormalMap&&o.enable(22),b.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),b.numLightProbeGrids>0&&o.enable(22),b.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function y(x){let b=f[x.type],C;if(b){let M=$i[b];C=Fm.clone(M.uniforms)}else C=x.uniforms;return C}function v(x,b){let C=u.get(b);return C!==void 0?++C.usedTimes:(C=new i_(n,b,x,s),c.push(C),u.set(b,C)),C}function S(x){if(--x.usedTimes===0){let b=c.indexOf(x);c[b]=c[c.length-1],c.pop(),u.delete(x.cacheKey),x.destroy()}}function _(x){a.remove(x)}function E(){a.dispose()}return{getParameters:A,getProgramCacheKey:m,getUniforms:y,acquireProgram:v,releaseProgram:S,releaseShaderCache:_,programs:c,dispose:E}}function a_(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function c_(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function eg(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function tg(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function a(d,f,p,A,m,g){let w=n[e];return w===void 0?(w={id:d.id,object:d,geometry:f,material:p,materialVariant:o(d),groupOrder:A,renderOrder:d.renderOrder,z:m,group:g},n[e]=w):(w.id=d.id,w.object=d,w.geometry=f,w.material=p,w.materialVariant=o(d),w.groupOrder=A,w.renderOrder=d.renderOrder,w.z=m,w.group=g),e++,w}function l(d,f,p,A,m,g){let w=a(d,f,p,A,m,g);p.transmission>0?i.push(w):p.transparent===!0?s.push(w):t.push(w)}function c(d,f,p,A,m,g){let w=a(d,f,p,A,m,g);p.transmission>0?i.unshift(w):p.transparent===!0?s.unshift(w):t.unshift(w)}function u(d,f,p){t.length>1&&t.sort(d||c_),i.length>1&&i.sort(f||eg),s.length>1&&s.sort(f||eg),p&&(t.reverse(),i.reverse(),s.reverse())}function h(){for(let d=e,f=n.length;d<f;d++){let p=n[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:h,sort:u}}function l_(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new tg,n.set(i,[o])):s>=r.length?(o=new tg,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function u_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new z,color:new Ge};break;case"SpotLight":t={position:new z,direction:new z,color:new Ge,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new z,color:new Ge,distance:0,decay:0};break;case"HemisphereLight":t={direction:new z,skyColor:new Ge,groundColor:new Ge};break;case"RectAreaLight":t={color:new Ge,position:new z,halfWidth:new z,halfHeight:new z};break}return n[e.id]=t,t}}}function h_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Je};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Je};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Je,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var d_=0;function f_(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function p_(n){let e=new u_,t=h_(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new z);let s=new z,r=new tt,o=new tt;function a(c){let u=0,h=0,d=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let f=0,p=0,A=0,m=0,g=0,w=0,y=0,v=0,S=0,_=0,E=0;c.sort(f_);for(let b=0,C=c.length;b<C;b++){let M=c[b],B=M.color,I=M.intensity,P=M.distance,F=null;if(M.shadow&&M.shadow.map&&(M.shadow.map.texture.format===er?F=M.shadow.map.texture:F=M.shadow.map.depthTexture||M.shadow.map.texture),M.isAmbientLight)u+=B.r*I,h+=B.g*I,d+=B.b*I;else if(M.isLightProbe){for(let N=0;N<9;N++)i.probe[N].addScaledVector(M.sh.coefficients[N],I);E++}else if(M.isDirectionalLight){let N=e.get(M);if(N.color.copy(M.color).multiplyScalar(M.intensity),M.castShadow){let D=M.shadow,k=t.get(M);k.shadowIntensity=D.intensity,k.shadowBias=D.bias,k.shadowNormalBias=D.normalBias,k.shadowRadius=D.radius,k.shadowMapSize=D.mapSize,i.directionalShadow[f]=k,i.directionalShadowMap[f]=F,i.directionalShadowMatrix[f]=M.shadow.matrix,w++}i.directional[f]=N,f++}else if(M.isSpotLight){let N=e.get(M);N.position.setFromMatrixPosition(M.matrixWorld),N.color.copy(B).multiplyScalar(I),N.distance=P,N.coneCos=Math.cos(M.angle),N.penumbraCos=Math.cos(M.angle*(1-M.penumbra)),N.decay=M.decay,i.spot[A]=N;let D=M.shadow;if(M.map&&(i.spotLightMap[S]=M.map,S++,D.updateMatrices(M),M.castShadow&&_++),i.spotLightMatrix[A]=D.matrix,M.castShadow){let k=t.get(M);k.shadowIntensity=D.intensity,k.shadowBias=D.bias,k.shadowNormalBias=D.normalBias,k.shadowRadius=D.radius,k.shadowMapSize=D.mapSize,i.spotShadow[A]=k,i.spotShadowMap[A]=F,v++}A++}else if(M.isRectAreaLight){let N=e.get(M);N.color.copy(B).multiplyScalar(I),N.halfWidth.set(M.width*.5,0,0),N.halfHeight.set(0,M.height*.5,0),i.rectArea[m]=N,m++}else if(M.isPointLight){let N=e.get(M);if(N.color.copy(M.color).multiplyScalar(M.intensity),N.distance=M.distance,N.decay=M.decay,M.castShadow){let D=M.shadow,k=t.get(M);k.shadowIntensity=D.intensity,k.shadowBias=D.bias,k.shadowNormalBias=D.normalBias,k.shadowRadius=D.radius,k.shadowMapSize=D.mapSize,k.shadowCameraNear=D.camera.near,k.shadowCameraFar=D.camera.far,i.pointShadow[p]=k,i.pointShadowMap[p]=F,i.pointShadowMatrix[p]=M.shadow.matrix,y++}i.point[p]=N,p++}else if(M.isHemisphereLight){let N=e.get(M);N.skyColor.copy(M.color).multiplyScalar(I),N.groundColor.copy(M.groundColor).multiplyScalar(I),i.hemi[g]=N,g++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Fe.LTC_FLOAT_1,i.rectAreaLTC2=Fe.LTC_FLOAT_2):(i.rectAreaLTC1=Fe.LTC_HALF_1,i.rectAreaLTC2=Fe.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=d;let x=i.hash;(x.directionalLength!==f||x.pointLength!==p||x.spotLength!==A||x.rectAreaLength!==m||x.hemiLength!==g||x.numDirectionalShadows!==w||x.numPointShadows!==y||x.numSpotShadows!==v||x.numSpotMaps!==S||x.numLightProbes!==E)&&(i.directional.length=f,i.spot.length=A,i.rectArea.length=m,i.point.length=p,i.hemi.length=g,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.pointShadow.length=y,i.pointShadowMap.length=y,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=w,i.pointShadowMatrix.length=y,i.spotLightMatrix.length=v+S-_,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=_,i.numLightProbes=E,x.directionalLength=f,x.pointLength=p,x.spotLength=A,x.rectAreaLength=m,x.hemiLength=g,x.numDirectionalShadows=w,x.numPointShadows=y,x.numSpotShadows=v,x.numSpotMaps=S,x.numLightProbes=E,i.version=d_++)}function l(c,u){let h=0,d=0,f=0,p=0,A=0,m=u.matrixWorldInverse;for(let g=0,w=c.length;g<w;g++){let y=c[g];if(y.isDirectionalLight){let v=i.directional[h];v.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),h++}else if(y.isSpotLight){let v=i.spot[f];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),f++}else if(y.isRectAreaLight){let v=i.rectArea[p];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(m),o.identity(),r.copy(y.matrixWorld),r.premultiply(m),o.extractRotation(r),v.halfWidth.set(y.width*.5,0,0),v.halfHeight.set(0,y.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),p++}else if(y.isPointLight){let v=i.point[d];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(m),d++}else if(y.isHemisphereLight){let v=i.hemi[A];v.direction.setFromMatrixPosition(y.matrixWorld),v.direction.transformDirection(m),A++}}}return{setup:a,setupView:l,state:i}}function ng(n){let e=new p_(n),t=[],i=[],s=[];function r(d){h.camera=d,t.length=0,i.length=0,s.length=0}function o(d){t.push(d)}function a(d){i.push(d)}function l(d){s.push(d)}function c(){e.setup(t)}function u(d){e.setupView(t,d)}let h={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:u,pushLight:o,pushShadow:a,pushLightProbeGrid:l}}function m_(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new ng(n),e.set(s,[a])):r>=o.length?(a=new ng(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var g_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,A_=`uniform sampler2D shadow_pass;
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
}`,x_=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],v_=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],ig=new tt,pc=new z,af=new z;function y_(n,e,t){let i=new Do,s=new Je,r=new Je,o=new bt,a=new Ki,l=new kl,c={},u=t.maxTextureSize,h={[Bi]:Fn,[Fn]:Bi,[rt]:rt},d=new Mt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Je},radius:{value:4}},vertexShader:g_,fragmentShader:A_}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new At;p.setAttribute("position",new it(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let A=new st(p,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Dr;let g=this.type;this.render=function(_,E,x){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||_.length===0)return;this.type===q0&&(qe("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=Dr);let b=n.getRenderTarget(),C=n.getActiveCubeFace(),M=n.getActiveMipmapLevel(),B=n.state;B.setBlending(ji),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let I=g!==this.type;I&&E.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(F=>F.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,F=_.length;P<F;P++){let N=_[P],D=N.shadow;if(D===void 0){qe("WebGLShadowMap:",N,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;s.copy(D.mapSize);let k=D.getFrameExtents();s.multiply(k),r.copy(D.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/k.x),s.x=r.x*k.x,D.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/k.y),s.y=r.y*k.y,D.mapSize.y=r.y));let O=n.state.buffers.depth.getReversed();if(D.camera._reversedDepth=O,D.map===null||I===!0){if(D.map!==null&&(D.map.depthTexture!==null&&(D.map.depthTexture.dispose(),D.map.depthTexture=null),D.map.dispose()),this.type===Fo){if(N.isPointLight){qe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}D.map=new Cn(s.x,s.y,{format:er,type:Ai,minFilter:jt,magFilter:jt,generateMipmaps:!1}),D.map.texture.name=N.name+".shadowMap",D.map.depthTexture=new Ri(s.x,s.y,ai),D.map.depthTexture.name=N.name+".shadowMapDepth",D.map.depthTexture.format=Vi,D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=dn,D.map.depthTexture.magFilter=dn}else N.isPointLight?(D.map=new Qu(s.x),D.map.depthTexture=new Fl(s.x,oi)):(D.map=new Cn(s.x,s.y),D.map.depthTexture=new Ri(s.x,s.y,oi)),D.map.depthTexture.name=N.name+".shadowMap",D.map.depthTexture.format=Vi,this.type===Dr?(D.map.depthTexture.compareFunction=O?ku:Nu,D.map.depthTexture.minFilter=jt,D.map.depthTexture.magFilter=jt):(D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=dn,D.map.depthTexture.magFilter=dn);D.camera.updateProjectionMatrix()}let V=D.map.isWebGLCubeRenderTarget?6:1;for(let H=0;H<V;H++){if(D.map.isWebGLCubeRenderTarget)n.setRenderTarget(D.map,H),n.clear();else{H===0&&(n.setRenderTarget(D.map),n.clear());let ee=D.getViewport(H);o.set(r.x*ee.x,r.y*ee.y,r.x*ee.z,r.y*ee.w),B.viewport(o)}if(N.isPointLight){let ee=D.camera,te=D.matrix,$=N.distance||ee.far;$!==ee.far&&(ee.far=$,ee.updateProjectionMatrix()),pc.setFromMatrixPosition(N.matrixWorld),ee.position.copy(pc),af.copy(ee.position),af.add(x_[H]),ee.up.copy(v_[H]),ee.lookAt(af),ee.updateMatrixWorld(),te.makeTranslation(-pc.x,-pc.y,-pc.z),ig.multiplyMatrices(ee.projectionMatrix,ee.matrixWorldInverse),D._frustum.setFromProjectionMatrix(ig,ee.coordinateSystem,ee.reversedDepth)}else D.updateMatrices(N);i=D.getFrustum(),v(E,x,D.camera,N,this.type)}D.isPointLightShadow!==!0&&this.type===Fo&&w(D,x),D.needsUpdate=!1}g=this.type,m.needsUpdate=!1,n.setRenderTarget(b,C,M)};function w(_,E){let x=e.update(A);d.defines.VSM_SAMPLES!==_.blurSamples&&(d.defines.VSM_SAMPLES=_.blurSamples,f.defines.VSM_SAMPLES=_.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),_.mapPass===null&&(_.mapPass=new Cn(s.x,s.y,{format:er,type:Ai})),d.uniforms.shadow_pass.value=_.map.depthTexture,d.uniforms.resolution.value=_.mapSize,d.uniforms.radius.value=_.radius,n.setRenderTarget(_.mapPass),n.clear(),n.renderBufferDirect(E,null,x,d,A,null),f.uniforms.shadow_pass.value=_.mapPass.texture,f.uniforms.resolution.value=_.mapSize,f.uniforms.radius.value=_.radius,n.setRenderTarget(_.map),n.clear(),n.renderBufferDirect(E,null,x,f,A,null)}function y(_,E,x,b){let C=null,M=x.isPointLight===!0?_.customDistanceMaterial:_.customDepthMaterial;if(M!==void 0)C=M;else if(C=x.isPointLight===!0?l:a,n.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){let B=C.uuid,I=E.uuid,P=c[B];P===void 0&&(P={},c[B]=P);let F=P[I];F===void 0&&(F=C.clone(),P[I]=F,E.addEventListener("dispose",S)),C=F}if(C.visible=E.visible,C.wireframe=E.wireframe,b===Fo?C.side=E.shadowSide!==null?E.shadowSide:E.side:C.side=E.shadowSide!==null?E.shadowSide:h[E.side],C.alphaMap=E.alphaMap,C.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,C.map=E.map,C.clipShadows=E.clipShadows,C.clippingPlanes=E.clippingPlanes,C.clipIntersection=E.clipIntersection,C.displacementMap=E.displacementMap,C.displacementScale=E.displacementScale,C.displacementBias=E.displacementBias,C.wireframeLinewidth=E.wireframeLinewidth,C.linewidth=E.linewidth,x.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let B=n.properties.get(C);B.light=x}return C}function v(_,E,x,b,C){if(_.visible===!1)return;if(_.layers.test(E.layers)&&(_.isMesh||_.isLine||_.isPoints)&&(_.castShadow||_.receiveShadow&&C===Fo)&&(!_.frustumCulled||i.intersectsObject(_))){_.modelViewMatrix.multiplyMatrices(x.matrixWorldInverse,_.matrixWorld);let I=e.update(_),P=_.material;if(Array.isArray(P)){let F=I.groups;for(let N=0,D=F.length;N<D;N++){let k=F[N],O=P[k.materialIndex];if(O&&O.visible){let V=y(_,O,b,C);_.onBeforeShadow(n,_,E,x,I,V,k),n.renderBufferDirect(x,null,I,V,_,k),_.onAfterShadow(n,_,E,x,I,V,k)}}}else if(P.visible){let F=y(_,P,b,C);_.onBeforeShadow(n,_,E,x,I,F,null),n.renderBufferDirect(x,null,I,F,_,null),_.onAfterShadow(n,_,E,x,I,F,null)}}let B=_.children;for(let I=0,P=B.length;I<P;I++)v(B[I],E,x,b,C)}function S(_){_.target.removeEventListener("dispose",S);for(let x in c){let b=c[x],C=_.target.uuid;C in b&&(b[C].dispose(),delete b[C])}}}function w_(n,e){function t(){let W=!1,_e=new bt,le=null,be=new bt(0,0,0,0);return{setMask:function(Te){le!==Te&&!W&&(n.colorMask(Te,Te,Te,Te),le=Te)},setLocked:function(Te){W=Te},setClear:function(Te,ge,ze,Re,St){St===!0&&(Te*=Re,ge*=Re,ze*=Re),_e.set(Te,ge,ze,Re),be.equals(_e)===!1&&(n.clearColor(Te,ge,ze,Re),be.copy(_e))},reset:function(){W=!1,le=null,be.set(-1,0,0,0)}}}function i(){let W=!1,_e=!1,le=null,be=null,Te=null;return{setReversed:function(ge){if(_e!==ge){let ze=e.get("EXT_clip_control");ge?ze.clipControlEXT(ze.LOWER_LEFT_EXT,ze.ZERO_TO_ONE_EXT):ze.clipControlEXT(ze.LOWER_LEFT_EXT,ze.NEGATIVE_ONE_TO_ONE_EXT),_e=ge;let Re=Te;Te=null,this.setClear(Re)}},getReversed:function(){return _e},setTest:function(ge){ge?J(n.DEPTH_TEST):me(n.DEPTH_TEST)},setMask:function(ge){le!==ge&&!W&&(n.depthMask(ge),le=ge)},setFunc:function(ge){if(_e&&(ge=Im[ge]),be!==ge){switch(ge){case wl:n.depthFunc(n.NEVER);break;case _l:n.depthFunc(n.ALWAYS);break;case Ml:n.depthFunc(n.LESS);break;case yr:n.depthFunc(n.LEQUAL);break;case bl:n.depthFunc(n.EQUAL);break;case Sl:n.depthFunc(n.GEQUAL);break;case El:n.depthFunc(n.GREATER);break;case Tl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}be=ge}},setLocked:function(ge){W=ge},setClear:function(ge){Te!==ge&&(Te=ge,_e&&(ge=1-ge),n.clearDepth(ge))},reset:function(){W=!1,le=null,be=null,Te=null,_e=!1}}}function s(){let W=!1,_e=null,le=null,be=null,Te=null,ge=null,ze=null,Re=null,St=null;return{setTest:function(Et){W||(Et?J(n.STENCIL_TEST):me(n.STENCIL_TEST))},setMask:function(Et){_e!==Et&&!W&&(n.stencilMask(Et),_e=Et)},setFunc:function(Et,pn,tn){(le!==Et||be!==pn||Te!==tn)&&(n.stencilFunc(Et,pn,tn),le=Et,be=pn,Te=tn)},setOp:function(Et,pn,tn){(ge!==Et||ze!==pn||Re!==tn)&&(n.stencilOp(Et,pn,tn),ge=Et,ze=pn,Re=tn)},setLocked:function(Et){W=Et},setClear:function(Et){St!==Et&&(n.clearStencil(Et),St=Et)},reset:function(){W=!1,_e=null,le=null,be=null,Te=null,ge=null,ze=null,Re=null,St=null}}}let r=new t,o=new i,a=new s,l=new WeakMap,c=new WeakMap,u={},h={},d={},f=new WeakMap,p=[],A=null,m=!1,g=null,w=null,y=null,v=null,S=null,_=null,E=null,x=new Ge(0,0,0),b=0,C=!1,M=null,B=null,I=null,P=null,F=null,N=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),D=!1,k=0,O=n.getParameter(n.VERSION);O.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(O)[1]),D=k>=1):O.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),D=k>=2);let V=null,H={},ee=n.getParameter(n.SCISSOR_BOX),te=n.getParameter(n.VIEWPORT),$=new bt().fromArray(ee),oe=new bt().fromArray(te);function K(W,_e,le,be){let Te=new Uint8Array(4),ge=n.createTexture();n.bindTexture(W,ge),n.texParameteri(W,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(W,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ze=0;ze<le;ze++)W===n.TEXTURE_3D||W===n.TEXTURE_2D_ARRAY?n.texImage3D(_e,0,n.RGBA,1,1,be,0,n.RGBA,n.UNSIGNED_BYTE,Te):n.texImage2D(_e+ze,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Te);return ge}let q={};q[n.TEXTURE_2D]=K(n.TEXTURE_2D,n.TEXTURE_2D,1),q[n.TEXTURE_CUBE_MAP]=K(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),q[n.TEXTURE_2D_ARRAY]=K(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),q[n.TEXTURE_3D]=K(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),J(n.DEPTH_TEST),o.setFunc(yr),ut(!1),et(Sd),J(n.CULL_FACE),Pe(ji);function J(W){u[W]!==!0&&(n.enable(W),u[W]=!0)}function me(W){u[W]!==!1&&(n.disable(W),u[W]=!1)}function de(W,_e){return d[W]!==_e?(n.bindFramebuffer(W,_e),d[W]=_e,W===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=_e),W===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=_e),!0):!1}function he(W,_e){let le=p,be=!1;if(W){le=f.get(_e),le===void 0&&(le=[],f.set(_e,le));let Te=W.textures;if(le.length!==Te.length||le[0]!==n.COLOR_ATTACHMENT0){for(let ge=0,ze=Te.length;ge<ze;ge++)le[ge]=n.COLOR_ATTACHMENT0+ge;le.length=Te.length,be=!0}}else le[0]!==n.BACK&&(le[0]=n.BACK,be=!0);be&&n.drawBuffers(le)}function Ee(W){return A!==W?(n.useProgram(W),A=W,!0):!1}let Ae={[Ys]:n.FUNC_ADD,[j0]:n.FUNC_SUBTRACT,[Z0]:n.FUNC_REVERSE_SUBTRACT};Ae[$0]=n.MIN,Ae[em]=n.MAX;let Ie={[tm]:n.ZERO,[nm]:n.ONE,[im]:n.SRC_COLOR,[vl]:n.SRC_ALPHA,[lm]:n.SRC_ALPHA_SATURATE,[am]:n.DST_COLOR,[rm]:n.DST_ALPHA,[sm]:n.ONE_MINUS_SRC_COLOR,[yl]:n.ONE_MINUS_SRC_ALPHA,[cm]:n.ONE_MINUS_DST_COLOR,[om]:n.ONE_MINUS_DST_ALPHA,[um]:n.CONSTANT_COLOR,[hm]:n.ONE_MINUS_CONSTANT_COLOR,[dm]:n.CONSTANT_ALPHA,[fm]:n.ONE_MINUS_CONSTANT_ALPHA};function Pe(W,_e,le,be,Te,ge,ze,Re,St,Et){if(W===ji){m===!0&&(me(n.BLEND),m=!1);return}if(m===!1&&(J(n.BLEND),m=!0),W!==J0){if(W!==g||Et!==C){if((w!==Ys||S!==Ys)&&(n.blendEquation(n.FUNC_ADD),w=Ys,S=Ys),Et)switch(W){case vr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ic:n.blendFunc(n.ONE,n.ONE);break;case Ed:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Td:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:ot("WebGLState: Invalid blending: ",W);break}else switch(W){case vr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ic:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Ed:ot("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Td:ot("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ot("WebGLState: Invalid blending: ",W);break}y=null,v=null,_=null,E=null,x.set(0,0,0),b=0,g=W,C=Et}return}Te=Te||_e,ge=ge||le,ze=ze||be,(_e!==w||Te!==S)&&(n.blendEquationSeparate(Ae[_e],Ae[Te]),w=_e,S=Te),(le!==y||be!==v||ge!==_||ze!==E)&&(n.blendFuncSeparate(Ie[le],Ie[be],Ie[ge],Ie[ze]),y=le,v=be,_=ge,E=ze),(Re.equals(x)===!1||St!==b)&&(n.blendColor(Re.r,Re.g,Re.b,St),x.copy(Re),b=St),g=W,C=!1}function Xe(W,_e){W.side===rt?me(n.CULL_FACE):J(n.CULL_FACE);let le=W.side===Fn;_e&&(le=!le),ut(le),W.blending===vr&&W.transparent===!1?Pe(ji):Pe(W.blending,W.blendEquation,W.blendSrc,W.blendDst,W.blendEquationAlpha,W.blendSrcAlpha,W.blendDstAlpha,W.blendColor,W.blendAlpha,W.premultipliedAlpha),o.setFunc(W.depthFunc),o.setTest(W.depthTest),o.setMask(W.depthWrite),r.setMask(W.colorWrite);let be=W.stencilWrite;a.setTest(be),be&&(a.setMask(W.stencilWriteMask),a.setFunc(W.stencilFunc,W.stencilRef,W.stencilFuncMask),a.setOp(W.stencilFail,W.stencilZFail,W.stencilZPass)),xt(W.polygonOffset,W.polygonOffsetFactor,W.polygonOffsetUnits),W.alphaToCoverage===!0?J(n.SAMPLE_ALPHA_TO_COVERAGE):me(n.SAMPLE_ALPHA_TO_COVERAGE)}function ut(W){M!==W&&(W?n.frontFace(n.CW):n.frontFace(n.CCW),M=W)}function et(W){W!==X0?(J(n.CULL_FACE),W!==B&&(W===Sd?n.cullFace(n.BACK):W===Y0?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):me(n.CULL_FACE),B=W}function ht(W){W!==I&&(D&&n.lineWidth(W),I=W)}function xt(W,_e,le){W?(J(n.POLYGON_OFFSET_FILL),(P!==_e||F!==le)&&(P=_e,F=le,o.getReversed()&&(_e=-_e),n.polygonOffset(_e,le))):me(n.POLYGON_OFFSET_FILL)}function nt(W){W?J(n.SCISSOR_TEST):me(n.SCISSOR_TEST)}function Oe(W){W===void 0&&(W=n.TEXTURE0+N-1),V!==W&&(n.activeTexture(W),V=W)}function X(W,_e,le){le===void 0&&(V===null?le=n.TEXTURE0+N-1:le=V);let be=H[le];be===void 0&&(be={type:void 0,texture:void 0},H[le]=be),(be.type!==W||be.texture!==_e)&&(V!==le&&(n.activeTexture(le),V=le),n.bindTexture(W,_e||q[W]),be.type=W,be.texture=_e)}function Bt(){let W=H[V];W!==void 0&&W.type!==void 0&&(n.bindTexture(W.type,null),W.type=void 0,W.texture=void 0)}function lt(){try{n.compressedTexImage2D(...arguments)}catch(W){ot("WebGLState:",W)}}function R(){try{n.compressedTexImage3D(...arguments)}catch(W){ot("WebGLState:",W)}}function T(){try{n.texSubImage2D(...arguments)}catch(W){ot("WebGLState:",W)}}function G(){try{n.texSubImage3D(...arguments)}catch(W){ot("WebGLState:",W)}}function Q(){try{n.compressedTexSubImage2D(...arguments)}catch(W){ot("WebGLState:",W)}}function Y(){try{n.compressedTexSubImage3D(...arguments)}catch(W){ot("WebGLState:",W)}}function ce(){try{n.texStorage2D(...arguments)}catch(W){ot("WebGLState:",W)}}function pe(){try{n.texStorage3D(...arguments)}catch(W){ot("WebGLState:",W)}}function j(){try{n.texImage2D(...arguments)}catch(W){ot("WebGLState:",W)}}function ne(){try{n.texImage3D(...arguments)}catch(W){ot("WebGLState:",W)}}function ue(W){return h[W]!==void 0?h[W]:n.getParameter(W)}function we(W,_e){h[W]!==_e&&(n.pixelStorei(W,_e),h[W]=_e)}function xe(W){$.equals(W)===!1&&(n.scissor(W.x,W.y,W.z,W.w),$.copy(W))}function ve(W){oe.equals(W)===!1&&(n.viewport(W.x,W.y,W.z,W.w),oe.copy(W))}function Be(W,_e){let le=c.get(_e);le===void 0&&(le=new WeakMap,c.set(_e,le));let be=le.get(W);be===void 0&&(be=n.getUniformBlockIndex(_e,W.name),le.set(W,be))}function Le(W,_e){let be=c.get(_e).get(W);l.get(_e)!==be&&(n.uniformBlockBinding(_e,be,W.__bindingPointIndex),l.set(_e,be))}function He(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},h={},V=null,H={},d={},f=new WeakMap,p=[],A=null,m=!1,g=null,w=null,y=null,v=null,S=null,_=null,E=null,x=new Ge(0,0,0),b=0,C=!1,M=null,B=null,I=null,P=null,F=null,$.set(0,0,n.canvas.width,n.canvas.height),oe.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:J,disable:me,bindFramebuffer:de,drawBuffers:he,useProgram:Ee,setBlending:Pe,setMaterial:Xe,setFlipSided:ut,setCullFace:et,setLineWidth:ht,setPolygonOffset:xt,setScissorTest:nt,activeTexture:Oe,bindTexture:X,unbindTexture:Bt,compressedTexImage2D:lt,compressedTexImage3D:R,texImage2D:j,texImage3D:ne,pixelStorei:we,getParameter:ue,updateUBOMapping:Be,uniformBlockBinding:Le,texStorage2D:ce,texStorage3D:pe,texSubImage2D:T,texSubImage3D:G,compressedTexSubImage2D:Q,compressedTexSubImage3D:Y,scissor:xe,viewport:ve,reset:He}}function __(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Je,u=new WeakMap,h=new Set,d,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function A(R,T){return p?new OffscreenCanvas(R,T):Mo("canvas")}function m(R,T,G){let Q=1,Y=lt(R);if((Y.width>G||Y.height>G)&&(Q=G/Math.max(Y.width,Y.height)),Q<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let ce=Math.floor(Q*Y.width),pe=Math.floor(Q*Y.height);d===void 0&&(d=A(ce,pe));let j=T?A(ce,pe):d;return j.width=ce,j.height=pe,j.getContext("2d").drawImage(R,0,0,ce,pe),qe("WebGLRenderer: Texture has been resized from ("+Y.width+"x"+Y.height+") to ("+ce+"x"+pe+")."),j}else return"data"in R&&qe("WebGLRenderer: Image in DataTexture is too big ("+Y.width+"x"+Y.height+")."),R;return R}function g(R){return R.generateMipmaps}function w(R){n.generateMipmap(R)}function y(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function v(R,T,G,Q,Y,ce=!1){if(R!==null){if(n[R]!==void 0)return n[R];qe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let pe;Q&&(pe=e.get("EXT_texture_norm16"),pe||qe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=T;if(T===n.RED&&(G===n.FLOAT&&(j=n.R32F),G===n.HALF_FLOAT&&(j=n.R16F),G===n.UNSIGNED_BYTE&&(j=n.R8),G===n.UNSIGNED_SHORT&&pe&&(j=pe.R16_EXT),G===n.SHORT&&pe&&(j=pe.R16_SNORM_EXT)),T===n.RED_INTEGER&&(G===n.UNSIGNED_BYTE&&(j=n.R8UI),G===n.UNSIGNED_SHORT&&(j=n.R16UI),G===n.UNSIGNED_INT&&(j=n.R32UI),G===n.BYTE&&(j=n.R8I),G===n.SHORT&&(j=n.R16I),G===n.INT&&(j=n.R32I)),T===n.RG&&(G===n.FLOAT&&(j=n.RG32F),G===n.HALF_FLOAT&&(j=n.RG16F),G===n.UNSIGNED_BYTE&&(j=n.RG8),G===n.UNSIGNED_SHORT&&pe&&(j=pe.RG16_EXT),G===n.SHORT&&pe&&(j=pe.RG16_SNORM_EXT)),T===n.RG_INTEGER&&(G===n.UNSIGNED_BYTE&&(j=n.RG8UI),G===n.UNSIGNED_SHORT&&(j=n.RG16UI),G===n.UNSIGNED_INT&&(j=n.RG32UI),G===n.BYTE&&(j=n.RG8I),G===n.SHORT&&(j=n.RG16I),G===n.INT&&(j=n.RG32I)),T===n.RGB_INTEGER&&(G===n.UNSIGNED_BYTE&&(j=n.RGB8UI),G===n.UNSIGNED_SHORT&&(j=n.RGB16UI),G===n.UNSIGNED_INT&&(j=n.RGB32UI),G===n.BYTE&&(j=n.RGB8I),G===n.SHORT&&(j=n.RGB16I),G===n.INT&&(j=n.RGB32I)),T===n.RGBA_INTEGER&&(G===n.UNSIGNED_BYTE&&(j=n.RGBA8UI),G===n.UNSIGNED_SHORT&&(j=n.RGBA16UI),G===n.UNSIGNED_INT&&(j=n.RGBA32UI),G===n.BYTE&&(j=n.RGBA8I),G===n.SHORT&&(j=n.RGBA16I),G===n.INT&&(j=n.RGBA32I)),T===n.RGB&&(G===n.UNSIGNED_SHORT&&pe&&(j=pe.RGB16_EXT),G===n.SHORT&&pe&&(j=pe.RGB16_SNORM_EXT),G===n.UNSIGNED_INT_5_9_9_9_REV&&(j=n.RGB9_E5),G===n.UNSIGNED_INT_10F_11F_11F_REV&&(j=n.R11F_G11F_B10F)),T===n.RGBA){let ne=ce?Ia:yt.getTransfer(Y);G===n.FLOAT&&(j=n.RGBA32F),G===n.HALF_FLOAT&&(j=n.RGBA16F),G===n.UNSIGNED_BYTE&&(j=ne===Dt?n.SRGB8_ALPHA8:n.RGBA8),G===n.UNSIGNED_SHORT&&pe&&(j=pe.RGBA16_EXT),G===n.SHORT&&pe&&(j=pe.RGBA16_SNORM_EXT),G===n.UNSIGNED_SHORT_4_4_4_4&&(j=n.RGBA4),G===n.UNSIGNED_SHORT_5_5_5_1&&(j=n.RGB5_A1)}return(j===n.R16F||j===n.R32F||j===n.RG16F||j===n.RG32F||j===n.RGBA16F||j===n.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function S(R,T){let G;return R?T===null||T===oi||T===No?G=n.DEPTH24_STENCIL8:T===ai?G=n.DEPTH32F_STENCIL8:T===Uo&&(G=n.DEPTH24_STENCIL8,qe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===oi||T===No?G=n.DEPTH_COMPONENT24:T===ai?G=n.DEPTH_COMPONENT32F:T===Uo&&(G=n.DEPTH_COMPONENT16),G}function _(R,T){return g(R)===!0||R.isFramebufferTexture&&R.minFilter!==dn&&R.minFilter!==jt?Math.log2(Math.max(T.width,T.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?T.mipmaps.length:1}function E(R){let T=R.target;T.removeEventListener("dispose",E),b(T),T.isVideoTexture&&u.delete(T),T.isHTMLTexture&&h.delete(T)}function x(R){let T=R.target;T.removeEventListener("dispose",x),M(T)}function b(R){let T=i.get(R);if(T.__webglInit===void 0)return;let G=R.source,Q=f.get(G);if(Q){let Y=Q[T.__cacheKey];Y.usedTimes--,Y.usedTimes===0&&C(R),Object.keys(Q).length===0&&f.delete(G)}i.remove(R)}function C(R){let T=i.get(R);n.deleteTexture(T.__webglTexture);let G=R.source,Q=f.get(G);delete Q[T.__cacheKey],o.memory.textures--}function M(R){let T=i.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),i.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(T.__webglFramebuffer[Q]))for(let Y=0;Y<T.__webglFramebuffer[Q].length;Y++)n.deleteFramebuffer(T.__webglFramebuffer[Q][Y]);else n.deleteFramebuffer(T.__webglFramebuffer[Q]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[Q])}else{if(Array.isArray(T.__webglFramebuffer))for(let Q=0;Q<T.__webglFramebuffer.length;Q++)n.deleteFramebuffer(T.__webglFramebuffer[Q]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let Q=0;Q<T.__webglColorRenderbuffer.length;Q++)T.__webglColorRenderbuffer[Q]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[Q]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let G=R.textures;for(let Q=0,Y=G.length;Q<Y;Q++){let ce=i.get(G[Q]);ce.__webglTexture&&(n.deleteTexture(ce.__webglTexture),o.memory.textures--),i.remove(G[Q])}i.remove(R)}let B=0;function I(){B=0}function P(){return B}function F(R){B=R}function N(){let R=B;return R>=s.maxTextures&&qe("WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),B+=1,R}function D(R){let T=[];return T.push(R.wrapS),T.push(R.wrapT),T.push(R.wrapR||0),T.push(R.magFilter),T.push(R.minFilter),T.push(R.anisotropy),T.push(R.internalFormat),T.push(R.format),T.push(R.type),T.push(R.generateMipmaps),T.push(R.premultiplyAlpha),T.push(R.flipY),T.push(R.unpackAlignment),T.push(R.colorSpace),T.join()}function k(R,T){let G=i.get(R);if(R.isVideoTexture&&X(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&G.__version!==R.version){let Q=R.image;if(Q===null)qe("WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)qe("WebGLRenderer: Texture marked for update but image is incomplete");else{me(G,R,T);return}}else R.isExternalTexture&&(G.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,G.__webglTexture,n.TEXTURE0+T)}function O(R,T){let G=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&G.__version!==R.version){me(G,R,T);return}else R.isExternalTexture&&(G.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,G.__webglTexture,n.TEXTURE0+T)}function V(R,T){let G=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&G.__version!==R.version){me(G,R,T);return}t.bindTexture(n.TEXTURE_3D,G.__webglTexture,n.TEXTURE0+T)}function H(R,T){let G=i.get(R);if(R.isCubeDepthTexture!==!0&&R.version>0&&G.__version!==R.version){de(G,R,T);return}t.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture,n.TEXTURE0+T)}let ee={[gi]:n.REPEAT,[Qn]:n.CLAMP_TO_EDGE,[wo]:n.MIRRORED_REPEAT},te={[dn]:n.NEAREST,[Zl]:n.NEAREST_MIPMAP_NEAREST,[Ir]:n.NEAREST_MIPMAP_LINEAR,[jt]:n.LINEAR,[Lo]:n.LINEAR_MIPMAP_NEAREST,[ri]:n.LINEAR_MIPMAP_LINEAR},$={[Mm]:n.NEVER,[Cm]:n.ALWAYS,[bm]:n.LESS,[Nu]:n.LEQUAL,[Sm]:n.EQUAL,[ku]:n.GEQUAL,[Em]:n.GREATER,[Tm]:n.NOTEQUAL};function oe(R,T){if(T.type===ai&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===jt||T.magFilter===Lo||T.magFilter===Ir||T.magFilter===ri||T.minFilter===jt||T.minFilter===Lo||T.minFilter===Ir||T.minFilter===ri)&&qe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(R,n.TEXTURE_WRAP_S,ee[T.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,ee[T.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,ee[T.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,te[T.magFilter]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,te[T.minFilter]),T.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,$[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===dn||T.minFilter!==Ir&&T.minFilter!==ri||T.type===ai&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let G=e.get("EXT_texture_filter_anisotropic");n.texParameterf(R,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function K(R,T){let G=!1;R.__webglInit===void 0&&(R.__webglInit=!0,T.addEventListener("dispose",E));let Q=T.source,Y=f.get(Q);Y===void 0&&(Y={},f.set(Q,Y));let ce=D(T);if(ce!==R.__cacheKey){Y[ce]===void 0&&(Y[ce]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,G=!0),Y[ce].usedTimes++;let pe=Y[R.__cacheKey];pe!==void 0&&(Y[R.__cacheKey].usedTimes--,pe.usedTimes===0&&C(T)),R.__cacheKey=ce,R.__webglTexture=Y[ce].texture}return G}function q(R,T,G){return Math.floor(Math.floor(R/G)/T)}function J(R,T,G,Q){let ce=R.updateRanges;if(ce.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,T.width,T.height,G,Q,T.data);else{ce.sort((we,xe)=>we.start-xe.start);let pe=0;for(let we=1;we<ce.length;we++){let xe=ce[pe],ve=ce[we],Be=xe.start+xe.count,Le=q(ve.start,T.width,4),He=q(xe.start,T.width,4);ve.start<=Be+1&&Le===He&&q(ve.start+ve.count-1,T.width,4)===Le?xe.count=Math.max(xe.count,ve.start+ve.count-xe.start):(++pe,ce[pe]=ve)}ce.length=pe+1;let j=t.getParameter(n.UNPACK_ROW_LENGTH),ne=t.getParameter(n.UNPACK_SKIP_PIXELS),ue=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,T.width);for(let we=0,xe=ce.length;we<xe;we++){let ve=ce[we],Be=Math.floor(ve.start/4),Le=Math.ceil(ve.count/4),He=Be%T.width,W=Math.floor(Be/T.width),_e=Le,le=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,He),t.pixelStorei(n.UNPACK_SKIP_ROWS,W),t.texSubImage2D(n.TEXTURE_2D,0,He,W,_e,le,G,Q,T.data)}R.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,j),t.pixelStorei(n.UNPACK_SKIP_PIXELS,ne),t.pixelStorei(n.UNPACK_SKIP_ROWS,ue)}}function me(R,T,G){let Q=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(Q=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(Q=n.TEXTURE_3D);let Y=K(R,T),ce=T.source;t.bindTexture(Q,R.__webglTexture,n.TEXTURE0+G);let pe=i.get(ce);if(ce.version!==pe.__version||Y===!0){if(t.activeTexture(n.TEXTURE0+G),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let le=yt.getPrimaries(yt.workingColorSpace),be=T.colorSpace===Pi?null:yt.getPrimaries(T.colorSpace),Te=T.colorSpace===Pi||le===be?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Te)}t.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment);let ne=m(T.image,!1,s.maxTextureSize);ne=Bt(T,ne);let ue=r.convert(T.format,T.colorSpace),we=r.convert(T.type),xe=v(T.internalFormat,ue,we,T.normalized,T.colorSpace,T.isVideoTexture);oe(Q,T);let ve,Be=T.mipmaps,Le=T.isVideoTexture!==!0,He=pe.__version===void 0||Y===!0,W=ce.dataReady,_e=_(T,ne);if(T.isDepthTexture)xe=S(T.format===$s,T.type),He&&(Le?t.texStorage2D(n.TEXTURE_2D,1,xe,ne.width,ne.height):t.texImage2D(n.TEXTURE_2D,0,xe,ne.width,ne.height,0,ue,we,null));else if(T.isDataTexture)if(Be.length>0){Le&&He&&t.texStorage2D(n.TEXTURE_2D,_e,xe,Be[0].width,Be[0].height);for(let le=0,be=Be.length;le<be;le++)ve=Be[le],Le?W&&t.texSubImage2D(n.TEXTURE_2D,le,0,0,ve.width,ve.height,ue,we,ve.data):t.texImage2D(n.TEXTURE_2D,le,xe,ve.width,ve.height,0,ue,we,ve.data);T.generateMipmaps=!1}else Le?(He&&t.texStorage2D(n.TEXTURE_2D,_e,xe,ne.width,ne.height),W&&J(T,ne,ue,we)):t.texImage2D(n.TEXTURE_2D,0,xe,ne.width,ne.height,0,ue,we,ne.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Le&&He&&t.texStorage3D(n.TEXTURE_2D_ARRAY,_e,xe,Be[0].width,Be[0].height,ne.depth);for(let le=0,be=Be.length;le<be;le++)if(ve=Be[le],T.format!==ci)if(ue!==null)if(Le){if(W)if(T.layerUpdates.size>0){let Te=qd(ve.width,ve.height,T.format,T.type);for(let ge of T.layerUpdates){let ze=ve.data.subarray(ge*Te/ve.data.BYTES_PER_ELEMENT,(ge+1)*Te/ve.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,le,0,0,ge,ve.width,ve.height,1,ue,ze)}T.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,le,0,0,0,ve.width,ve.height,ne.depth,ue,ve.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,le,xe,ve.width,ve.height,ne.depth,0,ve.data,0,0);else qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Le?W&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,le,0,0,0,ve.width,ve.height,ne.depth,ue,we,ve.data):t.texImage3D(n.TEXTURE_2D_ARRAY,le,xe,ve.width,ve.height,ne.depth,0,ue,we,ve.data)}else{Le&&He&&t.texStorage2D(n.TEXTURE_2D,_e,xe,Be[0].width,Be[0].height);for(let le=0,be=Be.length;le<be;le++)ve=Be[le],T.format!==ci?ue!==null?Le?W&&t.compressedTexSubImage2D(n.TEXTURE_2D,le,0,0,ve.width,ve.height,ue,ve.data):t.compressedTexImage2D(n.TEXTURE_2D,le,xe,ve.width,ve.height,0,ve.data):qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Le?W&&t.texSubImage2D(n.TEXTURE_2D,le,0,0,ve.width,ve.height,ue,we,ve.data):t.texImage2D(n.TEXTURE_2D,le,xe,ve.width,ve.height,0,ue,we,ve.data)}else if(T.isDataArrayTexture)if(Le){if(He&&t.texStorage3D(n.TEXTURE_2D_ARRAY,_e,xe,ne.width,ne.height,ne.depth),W)if(T.layerUpdates.size>0){let le=qd(ne.width,ne.height,T.format,T.type);for(let be of T.layerUpdates){let Te=ne.data.subarray(be*le/ne.data.BYTES_PER_ELEMENT,(be+1)*le/ne.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,be,ne.width,ne.height,1,ue,we,Te)}T.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ne.width,ne.height,ne.depth,ue,we,ne.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,xe,ne.width,ne.height,ne.depth,0,ue,we,ne.data);else if(T.isData3DTexture)Le?(He&&t.texStorage3D(n.TEXTURE_3D,_e,xe,ne.width,ne.height,ne.depth),W&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ne.width,ne.height,ne.depth,ue,we,ne.data)):t.texImage3D(n.TEXTURE_3D,0,xe,ne.width,ne.height,ne.depth,0,ue,we,ne.data);else if(T.isFramebufferTexture){if(He)if(Le)t.texStorage2D(n.TEXTURE_2D,_e,xe,ne.width,ne.height);else{let le=ne.width,be=ne.height;for(let Te=0;Te<_e;Te++)t.texImage2D(n.TEXTURE_2D,Te,xe,le,be,0,ue,we,null),le>>=1,be>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in n){let le=n.canvas;if(le.hasAttribute("layoutsubtree")||le.setAttribute("layoutsubtree","true"),ne.parentNode!==le){le.appendChild(ne),h.add(T),le.onpaint=be=>{let Te=be.changedElements;for(let ge of h)Te.includes(ge.image)&&(ge.needsUpdate=!0)},le.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,ne);else{let Te=n.RGBA,ge=n.RGBA,ze=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Te,ge,ze,ne)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Be.length>0){if(Le&&He){let le=lt(Be[0]);t.texStorage2D(n.TEXTURE_2D,_e,xe,le.width,le.height)}for(let le=0,be=Be.length;le<be;le++)ve=Be[le],Le?W&&t.texSubImage2D(n.TEXTURE_2D,le,0,0,ue,we,ve):t.texImage2D(n.TEXTURE_2D,le,xe,ue,we,ve);T.generateMipmaps=!1}else if(Le){if(He){let le=lt(ne);t.texStorage2D(n.TEXTURE_2D,_e,xe,le.width,le.height)}W&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ue,we,ne)}else t.texImage2D(n.TEXTURE_2D,0,xe,ue,we,ne);g(T)&&w(Q),pe.__version=ce.version,T.onUpdate&&T.onUpdate(T)}R.__version=T.version}function de(R,T,G){if(T.image.length!==6)return;let Q=K(R,T),Y=T.source;t.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+G);let ce=i.get(Y);if(Y.version!==ce.__version||Q===!0){t.activeTexture(n.TEXTURE0+G);let pe=yt.getPrimaries(yt.workingColorSpace),j=T.colorSpace===Pi?null:yt.getPrimaries(T.colorSpace),ne=T.colorSpace===Pi||pe===j?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ne);let ue=T.isCompressedTexture||T.image[0].isCompressedTexture,we=T.image[0]&&T.image[0].isDataTexture,xe=[];for(let ge=0;ge<6;ge++)!ue&&!we?xe[ge]=m(T.image[ge],!0,s.maxCubemapSize):xe[ge]=we?T.image[ge].image:T.image[ge],xe[ge]=Bt(T,xe[ge]);let ve=xe[0],Be=r.convert(T.format,T.colorSpace),Le=r.convert(T.type),He=v(T.internalFormat,Be,Le,T.normalized,T.colorSpace),W=T.isVideoTexture!==!0,_e=ce.__version===void 0||Q===!0,le=Y.dataReady,be=_(T,ve);oe(n.TEXTURE_CUBE_MAP,T);let Te;if(ue){W&&_e&&t.texStorage2D(n.TEXTURE_CUBE_MAP,be,He,ve.width,ve.height);for(let ge=0;ge<6;ge++){Te=xe[ge].mipmaps;for(let ze=0;ze<Te.length;ze++){let Re=Te[ze];T.format!==ci?Be!==null?W?le&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,ze,0,0,Re.width,Re.height,Be,Re.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,ze,He,Re.width,Re.height,0,Re.data):qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):W?le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,ze,0,0,Re.width,Re.height,Be,Le,Re.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,ze,He,Re.width,Re.height,0,Be,Le,Re.data)}}}else{if(Te=T.mipmaps,W&&_e){Te.length>0&&be++;let ge=lt(xe[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,be,He,ge.width,ge.height)}for(let ge=0;ge<6;ge++)if(we){W?le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,xe[ge].width,xe[ge].height,Be,Le,xe[ge].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,He,xe[ge].width,xe[ge].height,0,Be,Le,xe[ge].data);for(let ze=0;ze<Te.length;ze++){let St=Te[ze].image[ge].image;W?le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,ze+1,0,0,St.width,St.height,Be,Le,St.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,ze+1,He,St.width,St.height,0,Be,Le,St.data)}}else{W?le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,Be,Le,xe[ge]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,He,Be,Le,xe[ge]);for(let ze=0;ze<Te.length;ze++){let Re=Te[ze];W?le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,ze+1,0,0,Be,Le,Re.image[ge]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,ze+1,He,Be,Le,Re.image[ge])}}}g(T)&&w(n.TEXTURE_CUBE_MAP),ce.__version=Y.version,T.onUpdate&&T.onUpdate(T)}R.__version=T.version}function he(R,T,G,Q,Y,ce){let pe=r.convert(G.format,G.colorSpace),j=r.convert(G.type),ne=v(G.internalFormat,pe,j,G.normalized,G.colorSpace),ue=i.get(T),we=i.get(G);if(we.__renderTarget=T,!ue.__hasExternalTextures){let xe=Math.max(1,T.width>>ce),ve=Math.max(1,T.height>>ce);Y===n.TEXTURE_3D||Y===n.TEXTURE_2D_ARRAY?t.texImage3D(Y,ce,ne,xe,ve,T.depth,0,pe,j,null):t.texImage2D(Y,ce,ne,xe,ve,0,pe,j,null)}t.bindFramebuffer(n.FRAMEBUFFER,R),Oe(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Q,Y,we.__webglTexture,0,nt(T)):(Y===n.TEXTURE_2D||Y>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Y<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Q,Y,we.__webglTexture,ce),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ee(R,T,G){if(n.bindRenderbuffer(n.RENDERBUFFER,R),T.depthBuffer){let Q=T.depthTexture,Y=Q&&Q.isDepthTexture?Q.type:null,ce=S(T.stencilBuffer,Y),pe=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Oe(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,nt(T),ce,T.width,T.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,nt(T),ce,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,ce,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,pe,n.RENDERBUFFER,R)}else{let Q=T.textures;for(let Y=0;Y<Q.length;Y++){let ce=Q[Y],pe=r.convert(ce.format,ce.colorSpace),j=r.convert(ce.type),ne=v(ce.internalFormat,pe,j,ce.normalized,ce.colorSpace);Oe(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,nt(T),ne,T.width,T.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,nt(T),ne,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,ne,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ae(R,T,G){let Q=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,R),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Y=i.get(T.depthTexture);if(Y.__renderTarget=T,(!Y.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),Q){if(Y.__webglInit===void 0&&(Y.__webglInit=!0,T.depthTexture.addEventListener("dispose",E)),Y.__webglTexture===void 0){Y.__webglTexture=n.createTexture(),t.bindTexture(n.TEXTURE_CUBE_MAP,Y.__webglTexture),oe(n.TEXTURE_CUBE_MAP,T.depthTexture);let ue=r.convert(T.depthTexture.format),we=r.convert(T.depthTexture.type),xe;T.depthTexture.format===Vi?xe=n.DEPTH_COMPONENT24:T.depthTexture.format===$s&&(xe=n.DEPTH24_STENCIL8);for(let ve=0;ve<6;ve++)n.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,xe,T.width,T.height,0,ue,we,null)}}else k(T.depthTexture,0);let ce=Y.__webglTexture,pe=nt(T),j=Q?n.TEXTURE_CUBE_MAP_POSITIVE_X+G:n.TEXTURE_2D,ne=T.depthTexture.format===$s?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(T.depthTexture.format===Vi)Oe(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ne,j,ce,0,pe):n.framebufferTexture2D(n.FRAMEBUFFER,ne,j,ce,0);else if(T.depthTexture.format===$s)Oe(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ne,j,ce,0,pe):n.framebufferTexture2D(n.FRAMEBUFFER,ne,j,ce,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ie(R){let T=i.get(R),G=R.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==R.depthTexture){let Q=R.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),Q){let Y=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,Q.removeEventListener("dispose",Y)};Q.addEventListener("dispose",Y),T.__depthDisposeCallback=Y}T.__boundDepthTexture=Q}if(R.depthTexture&&!T.__autoAllocateDepthBuffer)if(G)for(let Q=0;Q<6;Q++)Ae(T.__webglFramebuffer[Q],R,Q);else{let Q=R.texture.mipmaps;Q&&Q.length>0?Ae(T.__webglFramebuffer[0],R,0):Ae(T.__webglFramebuffer,R,0)}else if(G){T.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[Q]),T.__webglDepthbuffer[Q]===void 0)T.__webglDepthbuffer[Q]=n.createRenderbuffer(),Ee(T.__webglDepthbuffer[Q],R,!1);else{let Y=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ce=T.__webglDepthbuffer[Q];n.bindRenderbuffer(n.RENDERBUFFER,ce),n.framebufferRenderbuffer(n.FRAMEBUFFER,Y,n.RENDERBUFFER,ce)}}else{let Q=R.texture.mipmaps;if(Q&&Q.length>0?t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),Ee(T.__webglDepthbuffer,R,!1);else{let Y=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ce=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ce),n.framebufferRenderbuffer(n.FRAMEBUFFER,Y,n.RENDERBUFFER,ce)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Pe(R,T,G){let Q=i.get(R);T!==void 0&&he(Q.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),G!==void 0&&Ie(R)}function Xe(R){let T=R.texture,G=i.get(R),Q=i.get(T);R.addEventListener("dispose",x);let Y=R.textures,ce=R.isWebGLCubeRenderTarget===!0,pe=Y.length>1;if(pe||(Q.__webglTexture===void 0&&(Q.__webglTexture=n.createTexture()),Q.__version=T.version,o.memory.textures++),ce){G.__webglFramebuffer=[];for(let j=0;j<6;j++)if(T.mipmaps&&T.mipmaps.length>0){G.__webglFramebuffer[j]=[];for(let ne=0;ne<T.mipmaps.length;ne++)G.__webglFramebuffer[j][ne]=n.createFramebuffer()}else G.__webglFramebuffer[j]=n.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){G.__webglFramebuffer=[];for(let j=0;j<T.mipmaps.length;j++)G.__webglFramebuffer[j]=n.createFramebuffer()}else G.__webglFramebuffer=n.createFramebuffer();if(pe)for(let j=0,ne=Y.length;j<ne;j++){let ue=i.get(Y[j]);ue.__webglTexture===void 0&&(ue.__webglTexture=n.createTexture(),o.memory.textures++)}if(R.samples>0&&Oe(R)===!1){G.__webglMultisampledFramebuffer=n.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let j=0;j<Y.length;j++){let ne=Y[j];G.__webglColorRenderbuffer[j]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,G.__webglColorRenderbuffer[j]);let ue=r.convert(ne.format,ne.colorSpace),we=r.convert(ne.type),xe=v(ne.internalFormat,ue,we,ne.normalized,ne.colorSpace,R.isXRRenderTarget===!0),ve=nt(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,ve,xe,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+j,n.RENDERBUFFER,G.__webglColorRenderbuffer[j])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(G.__webglDepthRenderbuffer=n.createRenderbuffer(),Ee(G.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ce){t.bindTexture(n.TEXTURE_CUBE_MAP,Q.__webglTexture),oe(n.TEXTURE_CUBE_MAP,T);for(let j=0;j<6;j++)if(T.mipmaps&&T.mipmaps.length>0)for(let ne=0;ne<T.mipmaps.length;ne++)he(G.__webglFramebuffer[j][ne],R,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+j,ne);else he(G.__webglFramebuffer[j],R,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);g(T)&&w(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(pe){for(let j=0,ne=Y.length;j<ne;j++){let ue=Y[j],we=i.get(ue),xe=n.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(xe=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(xe,we.__webglTexture),oe(xe,ue),he(G.__webglFramebuffer,R,ue,n.COLOR_ATTACHMENT0+j,xe,0),g(ue)&&w(xe)}t.unbindTexture()}else{let j=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(j=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(j,Q.__webglTexture),oe(j,T),T.mipmaps&&T.mipmaps.length>0)for(let ne=0;ne<T.mipmaps.length;ne++)he(G.__webglFramebuffer[ne],R,T,n.COLOR_ATTACHMENT0,j,ne);else he(G.__webglFramebuffer,R,T,n.COLOR_ATTACHMENT0,j,0);g(T)&&w(j),t.unbindTexture()}R.depthBuffer&&Ie(R)}function ut(R){let T=R.textures;for(let G=0,Q=T.length;G<Q;G++){let Y=T[G];if(g(Y)){let ce=y(R),pe=i.get(Y).__webglTexture;t.bindTexture(ce,pe),w(ce),t.unbindTexture()}}}let et=[],ht=[];function xt(R){if(R.samples>0){if(Oe(R)===!1){let T=R.textures,G=R.width,Q=R.height,Y=n.COLOR_BUFFER_BIT,ce=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pe=i.get(R),j=T.length>1;if(j)for(let ue=0;ue<T.length;ue++)t.bindFramebuffer(n.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,pe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,pe.__webglMultisampledFramebuffer);let ne=R.texture.mipmaps;ne&&ne.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,pe.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,pe.__webglFramebuffer);for(let ue=0;ue<T.length;ue++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(Y|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(Y|=n.STENCIL_BUFFER_BIT)),j){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,pe.__webglColorRenderbuffer[ue]);let we=i.get(T[ue]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,we,0)}n.blitFramebuffer(0,0,G,Q,0,0,G,Q,Y,n.NEAREST),l===!0&&(et.length=0,ht.length=0,et.push(n.COLOR_ATTACHMENT0+ue),R.depthBuffer&&R.resolveDepthBuffer===!1&&(et.push(ce),ht.push(ce),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,ht)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,et))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),j)for(let ue=0;ue<T.length;ue++){t.bindFramebuffer(n.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.RENDERBUFFER,pe.__webglColorRenderbuffer[ue]);let we=i.get(T[ue]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,pe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.TEXTURE_2D,we,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,pe.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){let T=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function nt(R){return Math.min(s.maxSamples,R.samples)}function Oe(R){let T=i.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function X(R){let T=o.render.frame;u.get(R)!==T&&(u.set(R,T),R.update())}function Bt(R,T){let G=R.colorSpace,Q=R.format,Y=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||G!==Pn&&G!==Pi&&(yt.getTransfer(G)===Dt?(Q!==ci||Y!==Bn)&&qe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ot("WebGLTextures: Unsupported texture color space:",G)),T}function lt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=N,this.resetTextureUnits=I,this.getTextureUnits=P,this.setTextureUnits=F,this.setTexture2D=k,this.setTexture2DArray=O,this.setTexture3D=V,this.setTextureCube=H,this.rebindTextures=Pe,this.setupRenderTarget=Xe,this.updateRenderTargetMipmap=ut,this.updateMultisampleRenderTarget=xt,this.setupDepthRenderbuffer=Ie,this.setupFrameBufferTexture=he,this.useMultisampledRTT=Oe,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function M_(n,e){function t(i,s=Pi){let r,o=yt.getTransfer(s);if(i===Bn)return n.UNSIGNED_BYTE;if(i===eu)return n.UNSIGNED_SHORT_4_4_4_4;if(i===tu)return n.UNSIGNED_SHORT_5_5_5_1;if(i===kd)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===zd)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Ud)return n.BYTE;if(i===Nd)return n.SHORT;if(i===Uo)return n.UNSIGNED_SHORT;if(i===$l)return n.INT;if(i===oi)return n.UNSIGNED_INT;if(i===ai)return n.FLOAT;if(i===Ai)return n.HALF_FLOAT;if(i===Od)return n.ALPHA;if(i===Gd)return n.RGB;if(i===ci)return n.RGBA;if(i===Vi)return n.DEPTH_COMPONENT;if(i===$s)return n.DEPTH_STENCIL;if(i===ko)return n.RED;if(i===nu)return n.RED_INTEGER;if(i===er)return n.RG;if(i===iu)return n.RG_INTEGER;if(i===su)return n.RGBA_INTEGER;if(i===oc||i===ac||i===cc||i===lc)if(o===Dt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===oc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ac)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===cc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===lc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===oc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ac)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===cc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===lc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ru||i===ou||i===au||i===cu)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===ru)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ou)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===au)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===cu)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===lu||i===uu||i===hu||i===du||i===fu||i===uc||i===pu)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===lu||i===uu)return o===Dt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===hu)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===du)return r.COMPRESSED_R11_EAC;if(i===fu)return r.COMPRESSED_SIGNED_R11_EAC;if(i===uc)return r.COMPRESSED_RG11_EAC;if(i===pu)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===mu||i===gu||i===Au||i===xu||i===vu||i===yu||i===wu||i===_u||i===Mu||i===bu||i===Su||i===Eu||i===Tu||i===Cu)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===mu)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===gu)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Au)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===xu)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===vu)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===yu)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===wu)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===_u)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Mu)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===bu)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Su)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Eu)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Tu)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Cu)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Bu||i===Du||i===Ru)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Bu)return o===Dt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Du)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ru)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Iu||i===Pu||i===hc||i===Fu)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Iu)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Pu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===hc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Fu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===No?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var b_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,S_=`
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

}`,mf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Wa(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Mt({vertexShader:b_,fragmentShader:S_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new st(new _n(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},gf=class extends Di{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,d=null,f=null,p=null,A=typeof XRWebGLBinding<"u",m=new mf,g={},w=t.getContextAttributes(),y=null,v=null,S=[],_=[],E=new Je,x=null,b=new sn;b.viewport=new bt;let C=new sn;C.viewport=new bt;let M=[b,C],B=new Kl,I=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let q=S[K];return q===void 0&&(q=new Eo,S[K]=q),q.getTargetRaySpace()},this.getControllerGrip=function(K){let q=S[K];return q===void 0&&(q=new Eo,S[K]=q),q.getGripSpace()},this.getHand=function(K){let q=S[K];return q===void 0&&(q=new Eo,S[K]=q),q.getHandSpace()};function F(K){let q=_.indexOf(K.inputSource);if(q===-1)return;let J=S[q];J!==void 0&&(J.update(K.inputSource,K.frame,c||o),J.dispatchEvent({type:K.type,data:K.inputSource}))}function N(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",N),s.removeEventListener("inputsourceschange",D);for(let K=0;K<S.length;K++){let q=_[K];q!==null&&(_[K]=null,S[K].disconnect(q))}I=null,P=null,m.reset();for(let K in g)delete g[K];e.setRenderTarget(y),f=null,d=null,h=null,s=null,v=null,oe.stop(),i.isPresenting=!1,e.setPixelRatio(x),e.setSize(E.width,E.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,i.isPresenting===!0&&qe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,i.isPresenting===!0&&qe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&A&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(y=e.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",N),s.addEventListener("inputsourceschange",D),w.xrCompatible!==!0&&await t.makeXRCompatible(),x=e.getPixelRatio(),e.getSize(E),A&&"createProjectionLayer"in XRWebGLBinding.prototype){let J=null,me=null,de=null;w.depth&&(de=w.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,J=w.stencil?$s:Vi,me=w.stencil?No:oi);let he={colorFormat:t.RGBA8,depthFormat:de,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(he),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),v=new Cn(d.textureWidth,d.textureHeight,{format:ci,type:Bn,depthTexture:new Ri(d.textureWidth,d.textureHeight,me,void 0,void 0,void 0,void 0,void 0,void 0,J),stencilBuffer:w.stencil,colorSpace:e.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let J={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,J),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new Cn(f.framebufferWidth,f.framebufferHeight,{format:ci,type:Bn,colorSpace:e.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),oe.setContext(s),oe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function D(K){for(let q=0;q<K.removed.length;q++){let J=K.removed[q],me=_.indexOf(J);me>=0&&(_[me]=null,S[me].disconnect(J))}for(let q=0;q<K.added.length;q++){let J=K.added[q],me=_.indexOf(J);if(me===-1){for(let he=0;he<S.length;he++)if(he>=_.length){_.push(J),me=he;break}else if(_[he]===null){_[he]=J,me=he;break}if(me===-1)break}let de=S[me];de&&de.connect(J)}}let k=new z,O=new z;function V(K,q,J){k.setFromMatrixPosition(q.matrixWorld),O.setFromMatrixPosition(J.matrixWorld);let me=k.distanceTo(O),de=q.projectionMatrix.elements,he=J.projectionMatrix.elements,Ee=de[14]/(de[10]-1),Ae=de[14]/(de[10]+1),Ie=(de[9]+1)/de[5],Pe=(de[9]-1)/de[5],Xe=(de[8]-1)/de[0],ut=(he[8]+1)/he[0],et=Ee*Xe,ht=Ee*ut,xt=me/(-Xe+ut),nt=xt*-Xe;if(q.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(nt),K.translateZ(xt),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),de[10]===-1)K.projectionMatrix.copy(q.projectionMatrix),K.projectionMatrixInverse.copy(q.projectionMatrixInverse);else{let Oe=Ee+xt,X=Ae+xt,Bt=et-nt,lt=ht+(me-nt),R=Ie*Ae/X*Oe,T=Pe*Ae/X*Oe;K.projectionMatrix.makePerspective(Bt,lt,R,T,Oe,X),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function H(K,q){q===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(q.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let q=K.near,J=K.far;m.texture!==null&&(m.depthNear>0&&(q=m.depthNear),m.depthFar>0&&(J=m.depthFar)),B.near=C.near=b.near=q,B.far=C.far=b.far=J,(I!==B.near||P!==B.far)&&(s.updateRenderState({depthNear:B.near,depthFar:B.far}),I=B.near,P=B.far),B.layers.mask=K.layers.mask|6,b.layers.mask=B.layers.mask&-5,C.layers.mask=B.layers.mask&-3;let me=K.parent,de=B.cameras;H(B,me);for(let he=0;he<de.length;he++)H(de[he],me);de.length===2?V(B,b,C):B.projectionMatrix.copy(b.projectionMatrix),ee(K,B,me)};function ee(K,q,J){J===null?K.matrix.copy(q.matrixWorld):(K.matrix.copy(J.matrixWorld),K.matrix.invert(),K.matrix.multiply(q.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(q.projectionMatrix),K.projectionMatrixInverse.copy(q.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Mr*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(K){l=K,d!==null&&(d.fixedFoveation=K),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=K)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(B)},this.getCameraTexture=function(K){return g[K]};let te=null;function $(K,q){if(u=q.getViewerPose(c||o),p=q,u!==null){let J=u.views;f!==null&&(e.setRenderTargetFramebuffer(v,f.framebuffer),e.setRenderTarget(v));let me=!1;J.length!==B.cameras.length&&(B.cameras.length=0,me=!0);for(let Ae=0;Ae<J.length;Ae++){let Ie=J[Ae],Pe=null;if(f!==null)Pe=f.getViewport(Ie);else{let ut=h.getViewSubImage(d,Ie);Pe=ut.viewport,Ae===0&&(e.setRenderTargetTextures(v,ut.colorTexture,ut.depthStencilTexture),e.setRenderTarget(v))}let Xe=M[Ae];Xe===void 0&&(Xe=new sn,Xe.layers.enable(Ae),Xe.viewport=new bt,M[Ae]=Xe),Xe.matrix.fromArray(Ie.transform.matrix),Xe.matrix.decompose(Xe.position,Xe.quaternion,Xe.scale),Xe.projectionMatrix.fromArray(Ie.projectionMatrix),Xe.projectionMatrixInverse.copy(Xe.projectionMatrix).invert(),Xe.viewport.set(Pe.x,Pe.y,Pe.width,Pe.height),Ae===0&&(B.matrix.copy(Xe.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),me===!0&&B.cameras.push(Xe)}let de=s.enabledFeatures;if(de&&de.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&A){h=i.getBinding();let Ae=h.getDepthInformation(J[0]);Ae&&Ae.isValid&&Ae.texture&&m.init(Ae,s.renderState)}if(de&&de.includes("camera-access")&&A){e.state.unbindTexture(),h=i.getBinding();for(let Ae=0;Ae<J.length;Ae++){let Ie=J[Ae].camera;if(Ie){let Pe=g[Ie];Pe||(Pe=new Wa,g[Ie]=Pe);let Xe=h.getCameraImage(Ie);Pe.sourceTexture=Xe}}}}for(let J=0;J<S.length;J++){let me=_[J],de=S[J];me!==null&&de!==void 0&&de.update(me,q,c||o)}te&&te(K,q),q.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:q}),p=null}let oe=new sg;oe.setAnimationLoop($),this.setAnimationLoop=function(K){te=K},this.dispose=function(){}}},E_=new tt,ug=new dt;ug.set(-1,0,0,0,1,0,0,0,1);function T_(n,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,Kd(n)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,w,y,v){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),h(m,g)):g.isMeshPhongMaterial?(r(m,g),u(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),d(m,g),g.isMeshPhysicalMaterial&&f(m,g,v)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),A(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,w,y):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Fn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Fn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let w=e.get(g),y=w.envMap,v=w.envMapRotation;y&&(m.envMap.value=y,m.envMapRotation.value.setFromMatrix4(E_.makeRotationFromEuler(v)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(ug),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,w,y){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*w,m.scale.value=y*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function h(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,w){m.ior.value=g.ior,g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Fn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=w.texture,m.transmissionSamplerSize.value.set(w.width,w.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function A(m,g){let w=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(w.matrixWorld),m.nearDistance.value=w.shadow.camera.near,m.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function C_(n,e,t,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,S){let _=S.program;i.uniformBlockBinding(v,_)}function c(v,S){let _=s[v.id];_===void 0&&(m(v),_=u(v),s[v.id]=_,v.addEventListener("dispose",w));let E=S.program;i.updateUBOMapping(v,E);let x=e.render.frame;r[v.id]!==x&&(d(v),r[v.id]=x)}function u(v){let S=h();v.__bindingPointIndex=S;let _=n.createBuffer(),E=v.__size,x=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,_),n.bufferData(n.UNIFORM_BUFFER,E,x),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,S,_),_}function h(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return ot("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(v){let S=s[v.id],_=v.uniforms,E=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let x=0,b=_.length;x<b;x++){let C=_[x];if(Array.isArray(C))for(let M=0,B=C.length;M<B;M++)f(C[M],x,M,E);else f(C,x,0,E)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(v,S,_,E){if(A(v,S,_,E)===!0){let x=v.__offset,b=v.value;if(Array.isArray(b)){let C=0;for(let M=0;M<b.length;M++){let B=b[M],I=g(B);p(B,v.__data,C),typeof B!="number"&&typeof B!="boolean"&&!B.isMatrix3&&!ArrayBuffer.isView(B)&&(C+=I.storage/Float32Array.BYTES_PER_ELEMENT)}}else p(b,v.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,x,v.__data)}}function p(v,S,_){typeof v=="number"||typeof v=="boolean"?S[0]=v:v.isMatrix3?(S[0]=v.elements[0],S[1]=v.elements[1],S[2]=v.elements[2],S[3]=0,S[4]=v.elements[3],S[5]=v.elements[4],S[6]=v.elements[5],S[7]=0,S[8]=v.elements[6],S[9]=v.elements[7],S[10]=v.elements[8],S[11]=0):ArrayBuffer.isView(v)?S.set(new v.constructor(v.buffer,v.byteOffset,S.length)):v.toArray(S,_)}function A(v,S,_,E){let x=v.value,b=S+"_"+_;if(E[b]===void 0)return typeof x=="number"||typeof x=="boolean"?E[b]=x:ArrayBuffer.isView(x)?E[b]=x.slice():E[b]=x.clone(),!0;{let C=E[b];if(typeof x=="number"||typeof x=="boolean"){if(C!==x)return E[b]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(C.equals(x)===!1)return C.copy(x),!0}}return!1}function m(v){let S=v.uniforms,_=0,E=16;for(let b=0,C=S.length;b<C;b++){let M=Array.isArray(S[b])?S[b]:[S[b]];for(let B=0,I=M.length;B<I;B++){let P=M[B],F=Array.isArray(P.value)?P.value:[P.value];for(let N=0,D=F.length;N<D;N++){let k=F[N],O=g(k),V=_%E,H=V%O.boundary,ee=V+H;_+=H,ee!==0&&E-ee<O.storage&&(_+=E-ee),P.__data=new Float32Array(O.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=_,_+=O.storage}}}let x=_%E;return x>0&&(_+=E-x),v.__size=_,v.__cache={},this}function g(v){let S={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(S.boundary=4,S.storage=4):v.isVector2?(S.boundary=8,S.storage=8):v.isVector3||v.isColor?(S.boundary=16,S.storage=12):v.isVector4?(S.boundary=16,S.storage=16):v.isMatrix3?(S.boundary=48,S.storage=48):v.isMatrix4?(S.boundary=64,S.storage=64):v.isTexture?qe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(S.boundary=16,S.storage=v.byteLength):qe("WebGLRenderer: Unsupported uniform value type.",v),S}function w(v){let S=v.target;S.removeEventListener("dispose",w);let _=o.indexOf(S.__bindingPointIndex);o.splice(_,1),n.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function y(){for(let v in s)n.deleteBuffer(s[v]);o=[],s={},r={}}return{bind:l,update:c,dispose:y}}var B_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Zi=null;function D_(){return Zi===null&&(Zi=new qs(B_,16,16,er,Ai),Zi.name="DFG_LUT",Zi.minFilter=jt,Zi.magFilter=jt,Zi.wrapS=Qn,Zi.wrapT=Qn,Zi.generateMipmaps=!1,Zi.needsUpdate=!0),Zi}var Hu=class{constructor(e={}){let{canvas:t=Bm(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Bn}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;let A=f,m=new Set([su,iu,nu]),g=new Set([Bn,oi,Uo,No,eu,tu]),w=new Uint32Array(4),y=new Int32Array(4),v=new z,S=null,_=null,E=[],x=[],b=null;this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ii,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,M=!1,B=null,I=null,P=null,F=null;this._outputColorSpace=Xt;let N=0,D=0,k=null,O=-1,V=null,H=new bt,ee=new bt,te=null,$=new Ge(0),oe=0,K=t.width,q=t.height,J=1,me=null,de=null,he=new bt(0,0,K,q),Ee=new bt(0,0,K,q),Ae=!1,Ie=new Do,Pe=!1,Xe=!1,ut=new tt,et=new z,ht=new bt,xt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},nt=!1;function Oe(){return k===null?J:1}let X=i;function Bt(L,Z){return t.getContext(L,Z)}try{let L={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"185"}`),t.addEventListener("webglcontextlost",St,!1),t.addEventListener("webglcontextrestored",Et,!1),t.addEventListener("webglcontextcreationerror",pn,!1),X===null){let Z="webgl2";if(X=Bt(Z,L),X===null)throw Bt(Z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}}catch(L){throw ot("WebGLRenderer: "+L.message),L}let lt,R,T,G,Q,Y,ce,pe,j,ne,ue,we,xe,ve,Be,Le,He,W,_e,le,be,Te,ge;function ze(){lt=new N3(X),lt.init(),be=new M_(X,lt),R=new B3(X,lt,e,be),T=new w_(X,lt),R.reversedDepthBuffer&&d&&T.buffers.depth.setReversed(!0),I=X.createFramebuffer(),P=X.createFramebuffer(),F=X.createFramebuffer(),G=new O3(X),Q=new a_,Y=new __(X,lt,T,Q,R,be,G),ce=new U3(C),pe=new Vx(X),Te=new T3(X,pe),j=new k3(X,pe,G,Te),ne=new Q3(X,j,pe,Te,G),W=new G3(X,R,Y),Be=new D3(Q),ue=new o_(C,ce,lt,R,Te,Be),we=new T_(C,Q),xe=new l_,ve=new m_(lt),He=new E3(C,ce,T,ne,p,l),Le=new y_(C,ne,R),ge=new C_(X,G,R,T),_e=new C3(X,lt,G),le=new z3(X,lt,G),G.programs=ue.programs,C.capabilities=R,C.extensions=lt,C.properties=Q,C.renderLists=xe,C.shadowMap=Le,C.state=T,C.info=G}ze(),A!==Bn&&(b=new V3(A,t.width,t.height,a,s,r));let Re=new gf(C,X);this.xr=Re,this.getContext=function(){return X},this.getContextAttributes=function(){return X.getContextAttributes()},this.forceContextLoss=function(){let L=lt.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){let L=lt.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return J},this.setPixelRatio=function(L){L!==void 0&&(J=L,this.setSize(K,q,!1))},this.getSize=function(L){return L.set(K,q)},this.setSize=function(L,Z,ae=!0){if(Re.isPresenting){qe("WebGLRenderer: Can't change size while VR device is presenting.");return}K=L,q=Z,t.width=Math.floor(L*J),t.height=Math.floor(Z*J),ae===!0&&(t.style.width=L+"px",t.style.height=Z+"px"),b!==null&&b.setSize(t.width,t.height),this.setViewport(0,0,L,Z)},this.getDrawingBufferSize=function(L){return L.set(K*J,q*J).floor()},this.setDrawingBufferSize=function(L,Z,ae){K=L,q=Z,J=ae,t.width=Math.floor(L*ae),t.height=Math.floor(Z*ae),this.setViewport(0,0,L,Z)},this.setEffects=function(L){if(A===Bn){ot("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(L){for(let Z=0;Z<L.length;Z++)if(L[Z].isOutputPass===!0){qe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}b.setEffects(L||[])},this.getCurrentViewport=function(L){return L.copy(H)},this.getViewport=function(L){return L.copy(he)},this.setViewport=function(L,Z,ae,se){L.isVector4?he.set(L.x,L.y,L.z,L.w):he.set(L,Z,ae,se),T.viewport(H.copy(he).multiplyScalar(J).round())},this.getScissor=function(L){return L.copy(Ee)},this.setScissor=function(L,Z,ae,se){L.isVector4?Ee.set(L.x,L.y,L.z,L.w):Ee.set(L,Z,ae,se),T.scissor(ee.copy(Ee).multiplyScalar(J).round())},this.getScissorTest=function(){return Ae},this.setScissorTest=function(L){T.setScissorTest(Ae=L)},this.setOpaqueSort=function(L){me=L},this.setTransparentSort=function(L){de=L},this.getClearColor=function(L){return L.copy(He.getClearColor())},this.setClearColor=function(){He.setClearColor(...arguments)},this.getClearAlpha=function(){return He.getClearAlpha()},this.setClearAlpha=function(){He.setClearAlpha(...arguments)},this.clear=function(L=!0,Z=!0,ae=!0){let se=0;if(L){let re=!1;if(k!==null){let Ne=k.texture.format;re=m.has(Ne)}if(re){let Ne=k.texture.type,Ve=g.has(Ne),Ue=He.getClearColor(),Ye=He.getClearAlpha(),Ze=Ue.r,mt=Ue.g,vt=Ue.b;Ve?(w[0]=Ze,w[1]=mt,w[2]=vt,w[3]=Ye,X.clearBufferuiv(X.COLOR,0,w)):(y[0]=Ze,y[1]=mt,y[2]=vt,y[3]=Ye,X.clearBufferiv(X.COLOR,0,y))}else se|=X.COLOR_BUFFER_BIT}Z&&(se|=X.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ae&&(se|=X.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),se!==0&&X.clear(se)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(L){L.setRenderer(this),B=L},this.dispose=function(){t.removeEventListener("webglcontextlost",St,!1),t.removeEventListener("webglcontextrestored",Et,!1),t.removeEventListener("webglcontextcreationerror",pn,!1),He.dispose(),xe.dispose(),ve.dispose(),Q.dispose(),ce.dispose(),ne.dispose(),Te.dispose(),ge.dispose(),ue.dispose(),Re.dispose(),Re.removeEventListener("sessionstart",t0),Re.removeEventListener("sessionend",n0),ur.stop()};function St(L){L.preventDefault(),Pa("WebGLRenderer: Context Lost."),M=!0}function Et(){Pa("WebGLRenderer: Context Restored."),M=!1;let L=G.autoReset,Z=Le.enabled,ae=Le.autoUpdate,se=Le.needsUpdate,re=Le.type;ze(),G.autoReset=L,Le.enabled=Z,Le.autoUpdate=ae,Le.needsUpdate=se,Le.type=re}function pn(L){ot("WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function tn(L){let Z=L.target;Z.removeEventListener("dispose",tn),$n(Z)}function $n(L){zi(L),Q.remove(L)}function zi(L){let Z=Q.get(L).programs;Z!==void 0&&(Z.forEach(function(ae){ue.releaseProgram(ae)}),L.isShaderMaterial&&ue.releaseShaderCache(L))}this.renderBufferDirect=function(L,Z,ae,se,re,Ne){Z===null&&(Z=xt);let Ve=re.isMesh&&re.matrixWorld.determinantAffine()<0,Ue=N2(L,Z,ae,se,re);T.setMaterial(se,Ve);let Ye=ae.index,Ze=1;if(se.wireframe===!0){if(Ye=j.getWireframeAttribute(ae),Ye===void 0)return;Ze=2}let mt=ae.drawRange,vt=ae.attributes.position,$e=mt.start*Ze,kt=(mt.start+mt.count)*Ze;Ne!==null&&($e=Math.max($e,Ne.start*Ze),kt=Math.min(kt,(Ne.start+Ne.count)*Ze)),Ye!==null?($e=Math.max($e,0),kt=Math.min(kt,Ye.count)):vt!=null&&($e=Math.max($e,0),kt=Math.min(kt,vt.count));let un=kt-$e;if(un<0||un===1/0)return;Te.setup(re,se,Ue,ae,Ye);let nn,Ht=_e;if(Ye!==null&&(nn=pe.get(Ye),Ht=le,Ht.setIndex(nn)),re.isMesh)se.wireframe===!0?(T.setLineWidth(se.wireframeLinewidth*Oe()),Ht.setMode(X.LINES)):Ht.setMode(X.TRIANGLES);else if(re.isLine){let Sn=se.linewidth;Sn===void 0&&(Sn=1),T.setLineWidth(Sn*Oe()),re.isLineSegments?Ht.setMode(X.LINES):re.isLineLoop?Ht.setMode(X.LINE_LOOP):Ht.setMode(X.LINE_STRIP)}else re.isPoints?Ht.setMode(X.POINTS):re.isSprite&&Ht.setMode(X.TRIANGLES);if(re.isBatchedMesh)if(lt.get("WEBGL_multi_draw"))Ht.renderMultiDraw(re._multiDrawStarts,re._multiDrawCounts,re._multiDrawCount);else{let Sn=re._multiDrawStarts,Qe=re._multiDrawCounts,ei=re._multiDrawCount,Tt=Ye?pe.get(Ye).bytesPerElement:1,pi=Q.get(se).currentProgram.getUniforms();for(let Oi=0;Oi<ei;Oi++)pi.setValue(X,"_gl_DrawID",Oi),Ht.render(Sn[Oi]/Tt,Qe[Oi])}else if(re.isInstancedMesh)Ht.renderInstances($e,un,re.count);else if(ae.isInstancedBufferGeometry){let Sn=ae._maxInstanceCount!==void 0?ae._maxInstanceCount:1/0,Qe=Math.min(ae.instanceCount,Sn);Ht.renderInstances($e,un,Qe)}else Ht.render($e,un)};function ya(L,Z,ae){L.transparent===!0&&L.side===rt&&L.forceSinglePass===!1?(L.side=Fn,L.needsUpdate=!0,Wc(L,Z,ae),L.side=Bi,L.needsUpdate=!0,Wc(L,Z,ae),L.side=rt):Wc(L,Z,ae)}this.compile=function(L,Z,ae=null){ae===null&&(ae=L),_=ve.get(ae),_.init(Z),x.push(_),ae.traverseVisible(function(re){re.isLight&&re.layers.test(Z.layers)&&(_.pushLight(re),re.castShadow&&_.pushShadow(re))}),L!==ae&&L.traverseVisible(function(re){re.isLight&&re.layers.test(Z.layers)&&(_.pushLight(re),re.castShadow&&_.pushShadow(re))}),_.setupLights();let se=new Set;return L.traverse(function(re){if(!(re.isMesh||re.isPoints||re.isLine||re.isSprite))return;let Ne=re.material;if(Ne)if(Array.isArray(Ne))for(let Ve=0;Ve<Ne.length;Ve++){let Ue=Ne[Ve];ya(Ue,ae,re),se.add(Ue)}else ya(Ne,ae,re),se.add(Ne)}),_=x.pop(),se},this.compileAsync=function(L,Z,ae=null){let se=this.compile(L,Z,ae);return new Promise(re=>{function Ne(){if(se.forEach(function(Ve){Q.get(Ve).currentProgram.isReady()&&se.delete(Ve)}),se.size===0){re(L);return}setTimeout(Ne,10)}lt.get("KHR_parallel_shader_compile")!==null?Ne():setTimeout(Ne,10)})};let lr=null;function Hc(L){lr&&lr(L)}function t0(){ur.stop()}function n0(){ur.start()}let ur=new sg;ur.setAnimationLoop(Hc),typeof self<"u"&&ur.setContext(self),this.setAnimationLoop=function(L){lr=L,Re.setAnimationLoop(L),L===null?ur.stop():ur.start()},Re.addEventListener("sessionstart",t0),Re.addEventListener("sessionend",n0),this.render=function(L,Z){if(Z!==void 0&&Z.isCamera!==!0){ot("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;B!==null&&B.renderStart(L,Z);let ae=Re.enabled===!0&&Re.isPresenting===!0,se=b!==null&&(k===null||ae)&&b.begin(C,k);if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),Re.enabled===!0&&Re.isPresenting===!0&&(b===null||b.isCompositing()===!1)&&(Re.cameraAutoUpdate===!0&&Re.updateCamera(Z),Z=Re.getCamera()),L.isScene===!0&&L.onBeforeRender(C,L,Z,k),_=ve.get(L,x.length),_.init(Z),_.state.textureUnits=Y.getTextureUnits(),x.push(_),ut.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),Ie.setFromProjectionMatrix(ut,Ti,Z.reversedDepth),Xe=this.localClippingEnabled,Pe=Be.init(this.clippingPlanes,Xe),S=xe.get(L,E.length),S.init(),E.push(S),Re.enabled===!0&&Re.isPresenting===!0){let Ve=C.xr.getDepthSensingMesh();Ve!==null&&zh(Ve,Z,-1/0,C.sortObjects)}zh(L,Z,0,C.sortObjects),S.finish(),C.sortObjects===!0&&S.sort(me,de,Z.reversedDepth),nt=Re.enabled===!1||Re.isPresenting===!1||Re.hasDepthSensing()===!1,nt&&He.addToRenderList(S,L),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),Pe===!0&&Be.beginShadows();let re=_.state.shadowsArray;if(Le.render(re,L,Z),Pe===!0&&Be.endShadows(),(se&&b.hasRenderPass())===!1){let Ve=S.opaque,Ue=S.transmissive;if(_.setupLights(),Z.isArrayCamera){let Ye=Z.cameras;if(Ue.length>0)for(let Ze=0,mt=Ye.length;Ze<mt;Ze++){let vt=Ye[Ze];s0(Ve,Ue,L,vt)}nt&&He.render(L);for(let Ze=0,mt=Ye.length;Ze<mt;Ze++){let vt=Ye[Ze];i0(S,L,vt,vt.viewport)}}else Ue.length>0&&s0(Ve,Ue,L,Z),nt&&He.render(L),i0(S,L,Z)}k!==null&&D===0&&(Y.updateMultisampleRenderTarget(k),Y.updateRenderTargetMipmap(k)),se&&b.end(C),L.isScene===!0&&L.onAfterRender(C,L,Z),Te.resetDefaultState(),O=-1,V=null,x.pop(),x.length>0?(_=x[x.length-1],Y.setTextureUnits(_.state.textureUnits),Pe===!0&&Be.setGlobalState(C.clippingPlanes,_.state.camera)):_=null,E.pop(),E.length>0?S=E[E.length-1]:S=null,B!==null&&B.renderEnd()};function zh(L,Z,ae,se){if(L.visible===!1)return;if(L.layers.test(Z.layers)){if(L.isGroup)ae=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(Z);else if(L.isLightProbeGrid)_.pushLightProbeGrid(L);else if(L.isLight)_.pushLight(L),L.castShadow&&_.pushShadow(L);else if(L.isSprite){if(!L.frustumCulled||Ie.intersectsSprite(L)){se&&ht.setFromMatrixPosition(L.matrixWorld).applyMatrix4(ut);let Ve=ne.update(L),Ue=L.material;Ue.visible&&S.push(L,Ve,Ue,ae,ht.z,null)}}else if((L.isMesh||L.isLine||L.isPoints)&&(!L.frustumCulled||Ie.intersectsObject(L))){let Ve=ne.update(L),Ue=L.material;if(se&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),ht.copy(L.boundingSphere.center)):(Ve.boundingSphere===null&&Ve.computeBoundingSphere(),ht.copy(Ve.boundingSphere.center)),ht.applyMatrix4(L.matrixWorld).applyMatrix4(ut)),Array.isArray(Ue)){let Ye=Ve.groups;for(let Ze=0,mt=Ye.length;Ze<mt;Ze++){let vt=Ye[Ze],$e=Ue[vt.materialIndex];$e&&$e.visible&&S.push(L,Ve,$e,ae,ht.z,vt)}}else Ue.visible&&S.push(L,Ve,Ue,ae,ht.z,null)}}let Ne=L.children;for(let Ve=0,Ue=Ne.length;Ve<Ue;Ve++)zh(Ne[Ve],Z,ae,se)}function i0(L,Z,ae,se){let{opaque:re,transmissive:Ne,transparent:Ve}=L;_.setupLightsView(ae),Pe===!0&&Be.setGlobalState(C.clippingPlanes,ae),se&&T.viewport(H.copy(se)),re.length>0&&Vc(re,Z,ae),Ne.length>0&&Vc(Ne,Z,ae),Ve.length>0&&Vc(Ve,Z,ae),T.buffers.depth.setTest(!0),T.buffers.depth.setMask(!0),T.buffers.color.setMask(!0),T.setPolygonOffset(!1)}function s0(L,Z,ae,se){if((ae.isScene===!0?ae.overrideMaterial:null)!==null)return;if(_.state.transmissionRenderTarget[se.id]===void 0){let $e=lt.has("EXT_color_buffer_half_float")||lt.has("EXT_color_buffer_float");_.state.transmissionRenderTarget[se.id]=new Cn(1,1,{generateMipmaps:!0,type:$e?Ai:Bn,minFilter:ri,samples:Math.max(4,R.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:yt.workingColorSpace})}let Ne=_.state.transmissionRenderTarget[se.id],Ve=se.viewport||H;Ne.setSize(Ve.z*C.transmissionResolutionScale,Ve.w*C.transmissionResolutionScale);let Ue=C.getRenderTarget(),Ye=C.getActiveCubeFace(),Ze=C.getActiveMipmapLevel();C.setRenderTarget(Ne),C.getClearColor($),oe=C.getClearAlpha(),oe<1&&C.setClearColor(16777215,.5),C.clear(),nt&&He.render(ae);let mt=C.toneMapping;C.toneMapping=Ii;let vt=se.viewport;if(se.viewport!==void 0&&(se.viewport=void 0),_.setupLightsView(se),Pe===!0&&Be.setGlobalState(C.clippingPlanes,se),Vc(L,ae,se),Y.updateMultisampleRenderTarget(Ne),Y.updateRenderTargetMipmap(Ne),lt.has("WEBGL_multisampled_render_to_texture")===!1){let $e=!1;for(let kt=0,un=Z.length;kt<un;kt++){let nn=Z[kt],{object:Ht,geometry:Sn,material:Qe,group:ei}=nn;if(Qe.side===rt&&Ht.layers.test(se.layers)){let Tt=Qe.side;Qe.side=Fn,Qe.needsUpdate=!0,r0(Ht,ae,se,Sn,Qe,ei),Qe.side=Tt,Qe.needsUpdate=!0,$e=!0}}$e===!0&&(Y.updateMultisampleRenderTarget(Ne),Y.updateRenderTargetMipmap(Ne))}C.setRenderTarget(Ue,Ye,Ze),C.setClearColor($,oe),vt!==void 0&&(se.viewport=vt),C.toneMapping=mt}function Vc(L,Z,ae){let se=Z.isScene===!0?Z.overrideMaterial:null;for(let re=0,Ne=L.length;re<Ne;re++){let Ve=L[re],{object:Ue,geometry:Ye,group:Ze}=Ve,mt=Ve.material;mt.allowOverride===!0&&se!==null&&(mt=se),Ue.layers.test(ae.layers)&&r0(Ue,Z,ae,Ye,mt,Ze)}}function r0(L,Z,ae,se,re,Ne){L.onBeforeRender(C,Z,ae,se,re,Ne),L.modelViewMatrix.multiplyMatrices(ae.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),re.onBeforeRender(C,Z,ae,se,L,Ne),re.transparent===!0&&re.side===rt&&re.forceSinglePass===!1?(re.side=Fn,re.needsUpdate=!0,C.renderBufferDirect(ae,Z,se,re,L,Ne),re.side=Bi,re.needsUpdate=!0,C.renderBufferDirect(ae,Z,se,re,L,Ne),re.side=rt):C.renderBufferDirect(ae,Z,se,re,L,Ne),L.onAfterRender(C,Z,ae,se,re,Ne)}function Wc(L,Z,ae){Z.isScene!==!0&&(Z=xt);let se=Q.get(L),re=_.state.lights,Ne=_.state.shadowsArray,Ve=re.state.version,Ue=ue.getParameters(L,re.state,Ne,Z,ae,_.state.lightProbeGridArray),Ye=ue.getProgramCacheKey(Ue),Ze=se.programs;se.environment=L.isMeshStandardMaterial||L.isMeshLambertMaterial||L.isMeshPhongMaterial?Z.environment:null,se.fog=Z.fog;let mt=L.isMeshStandardMaterial||L.isMeshLambertMaterial&&!L.envMap||L.isMeshPhongMaterial&&!L.envMap;se.envMap=ce.get(L.envMap||se.environment,mt),se.envMapRotation=se.environment!==null&&L.envMap===null?Z.environmentRotation:L.envMapRotation,Ze===void 0&&(L.addEventListener("dispose",tn),Ze=new Map,se.programs=Ze);let vt=Ze.get(Ye);if(vt!==void 0){if(se.currentProgram===vt&&se.lightsStateVersion===Ve)return a0(L,Ue),vt}else Ue.uniforms=ue.getUniforms(L),B!==null&&L.isNodeMaterial&&B.build(L,ae,Ue),L.onBeforeCompile(Ue,C),vt=ue.acquireProgram(Ue,Ye),Ze.set(Ye,vt),se.uniforms=Ue.uniforms;let $e=se.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&($e.clippingPlanes=Be.uniform),a0(L,Ue),se.needsLights=z2(L),se.lightsStateVersion=Ve,se.needsLights&&($e.ambientLightColor.value=re.state.ambient,$e.lightProbe.value=re.state.probe,$e.directionalLights.value=re.state.directional,$e.directionalLightShadows.value=re.state.directionalShadow,$e.spotLights.value=re.state.spot,$e.spotLightShadows.value=re.state.spotShadow,$e.rectAreaLights.value=re.state.rectArea,$e.ltc_1.value=re.state.rectAreaLTC1,$e.ltc_2.value=re.state.rectAreaLTC2,$e.pointLights.value=re.state.point,$e.pointLightShadows.value=re.state.pointShadow,$e.hemisphereLights.value=re.state.hemi,$e.directionalShadowMatrix.value=re.state.directionalShadowMatrix,$e.spotLightMatrix.value=re.state.spotLightMatrix,$e.spotLightMap.value=re.state.spotLightMap,$e.pointShadowMatrix.value=re.state.pointShadowMatrix),se.lightProbeGrid=_.state.lightProbeGridArray.length>0,se.currentProgram=vt,se.uniformsList=null,vt}function o0(L){if(L.uniformsList===null){let Z=L.currentProgram.getUniforms();L.uniformsList=Go.seqWithValue(Z.seq,L.uniforms)}return L.uniformsList}function a0(L,Z){let ae=Q.get(L);ae.outputColorSpace=Z.outputColorSpace,ae.batching=Z.batching,ae.batchingColor=Z.batchingColor,ae.instancing=Z.instancing,ae.instancingColor=Z.instancingColor,ae.instancingMorph=Z.instancingMorph,ae.skinning=Z.skinning,ae.morphTargets=Z.morphTargets,ae.morphNormals=Z.morphNormals,ae.morphColors=Z.morphColors,ae.morphTargetsCount=Z.morphTargetsCount,ae.numClippingPlanes=Z.numClippingPlanes,ae.numIntersection=Z.numClipIntersection,ae.vertexAlphas=Z.vertexAlphas,ae.vertexTangents=Z.vertexTangents,ae.toneMapping=Z.toneMapping}function U2(L,Z){if(L.length===0)return null;if(L.length===1)return L[0].texture!==null?L[0]:null;v.setFromMatrixPosition(Z.matrixWorld);for(let ae=0,se=L.length;ae<se;ae++){let re=L[ae];if(re.texture!==null&&re.boundingBox.containsPoint(v))return re}return null}function N2(L,Z,ae,se,re){Z.isScene!==!0&&(Z=xt),Y.resetTextureUnits();let Ne=Z.fog,Ve=se.isMeshStandardMaterial||se.isMeshLambertMaterial||se.isMeshPhongMaterial?Z.environment:null,Ue=k===null?C.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:yt.workingColorSpace,Ye=se.isMeshStandardMaterial||se.isMeshLambertMaterial&&!se.envMap||se.isMeshPhongMaterial&&!se.envMap,Ze=ce.get(se.envMap||Ve,Ye),mt=se.vertexColors===!0&&!!ae.attributes.color&&ae.attributes.color.itemSize===4,vt=!!ae.attributes.tangent&&(!!se.normalMap||se.anisotropy>0),$e=!!ae.morphAttributes.position,kt=!!ae.morphAttributes.normal,un=!!ae.morphAttributes.color,nn=Ii;se.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(nn=C.toneMapping);let Ht=ae.morphAttributes.position||ae.morphAttributes.normal||ae.morphAttributes.color,Sn=Ht!==void 0?Ht.length:0,Qe=Q.get(se),ei=_.state.lights;if(Pe===!0&&(Xe===!0||L!==V)){let Wt=L===V&&se.id===O;Be.setState(se,L,Wt)}let Tt=!1;se.version===Qe.__version?(Qe.needsLights&&Qe.lightsStateVersion!==ei.state.version||Qe.outputColorSpace!==Ue||re.isBatchedMesh&&Qe.batching===!1||!re.isBatchedMesh&&Qe.batching===!0||re.isBatchedMesh&&Qe.batchingColor===!0&&re.colorTexture===null||re.isBatchedMesh&&Qe.batchingColor===!1&&re.colorTexture!==null||re.isInstancedMesh&&Qe.instancing===!1||!re.isInstancedMesh&&Qe.instancing===!0||re.isSkinnedMesh&&Qe.skinning===!1||!re.isSkinnedMesh&&Qe.skinning===!0||re.isInstancedMesh&&Qe.instancingColor===!0&&re.instanceColor===null||re.isInstancedMesh&&Qe.instancingColor===!1&&re.instanceColor!==null||re.isInstancedMesh&&Qe.instancingMorph===!0&&re.morphTexture===null||re.isInstancedMesh&&Qe.instancingMorph===!1&&re.morphTexture!==null||Qe.envMap!==Ze||se.fog===!0&&Qe.fog!==Ne||Qe.numClippingPlanes!==void 0&&(Qe.numClippingPlanes!==Be.numPlanes||Qe.numIntersection!==Be.numIntersection)||Qe.vertexAlphas!==mt||Qe.vertexTangents!==vt||Qe.morphTargets!==$e||Qe.morphNormals!==kt||Qe.morphColors!==un||Qe.toneMapping!==nn||Qe.morphTargetsCount!==Sn||!!Qe.lightProbeGrid!=_.state.lightProbeGridArray.length>0)&&(Tt=!0):(Tt=!0,Qe.__version=se.version);let pi=Qe.currentProgram;Tt===!0&&(pi=Wc(se,Z,re),B&&se.isNodeMaterial&&B.onUpdateProgram(se,pi,Qe));let Oi=!1,ks=!1,io=!1,Vt=pi.getUniforms(),hn=Qe.uniforms;if(T.useProgram(pi.program)&&(Oi=!0,ks=!0,io=!0),se.id!==O&&(O=se.id,ks=!0),Qe.needsLights){let Wt=U2(_.state.lightProbeGridArray,re);Qe.lightProbeGrid!==Wt&&(Qe.lightProbeGrid=Wt,ks=!0)}if(Oi||V!==L){T.buffers.depth.getReversed()&&L.reversedDepth!==!0&&(L._reversedDepth=!0,L.updateProjectionMatrix()),Vt.setValue(X,"projectionMatrix",L.projectionMatrix),Vt.setValue(X,"viewMatrix",L.matrixWorldInverse);let Os=Vt.map.cameraPosition;Os!==void 0&&Os.setValue(X,et.setFromMatrixPosition(L.matrixWorld)),R.logarithmicDepthBuffer&&Vt.setValue(X,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(se.isMeshPhongMaterial||se.isMeshToonMaterial||se.isMeshLambertMaterial||se.isMeshBasicMaterial||se.isMeshStandardMaterial||se.isShaderMaterial)&&Vt.setValue(X,"isOrthographic",L.isOrthographicCamera===!0),V!==L&&(V=L,ks=!0,io=!0)}if(Qe.needsLights&&(ei.state.directionalShadowMap.length>0&&Vt.setValue(X,"directionalShadowMap",ei.state.directionalShadowMap,Y),ei.state.spotShadowMap.length>0&&Vt.setValue(X,"spotShadowMap",ei.state.spotShadowMap,Y),ei.state.pointShadowMap.length>0&&Vt.setValue(X,"pointShadowMap",ei.state.pointShadowMap,Y)),re.isSkinnedMesh){Vt.setOptional(X,re,"bindMatrix"),Vt.setOptional(X,re,"bindMatrixInverse");let Wt=re.skeleton;Wt&&(Wt.boneTexture===null&&Wt.computeBoneTexture(),Vt.setValue(X,"boneTexture",Wt.boneTexture,Y))}re.isBatchedMesh&&(Vt.setOptional(X,re,"batchingTexture"),Vt.setValue(X,"batchingTexture",re._matricesTexture,Y),Vt.setOptional(X,re,"batchingIdTexture"),Vt.setValue(X,"batchingIdTexture",re._indirectTexture,Y),Vt.setOptional(X,re,"batchingColorTexture"),re._colorsTexture!==null&&Vt.setValue(X,"batchingColorTexture",re._colorsTexture,Y));let zs=ae.morphAttributes;if((zs.position!==void 0||zs.normal!==void 0||zs.color!==void 0)&&W.update(re,ae,pi),(ks||Qe.receiveShadow!==re.receiveShadow)&&(Qe.receiveShadow=re.receiveShadow,Vt.setValue(X,"receiveShadow",re.receiveShadow)),(se.isMeshStandardMaterial||se.isMeshLambertMaterial||se.isMeshPhongMaterial)&&se.envMap===null&&Z.environment!==null&&(hn.envMapIntensity.value=Z.environmentIntensity),hn.dfgLUT!==void 0&&(hn.dfgLUT.value=D_()),ks){if(Vt.setValue(X,"toneMappingExposure",C.toneMappingExposure),Qe.needsLights&&k2(hn,io),Ne&&se.fog===!0&&we.refreshFogUniforms(hn,Ne),we.refreshMaterialUniforms(hn,se,J,q,_.state.transmissionRenderTarget[L.id]),Qe.needsLights&&Qe.lightProbeGrid){let Wt=Qe.lightProbeGrid;hn.probesSH.value=Wt.texture,hn.probesMin.value.copy(Wt.boundingBox.min),hn.probesMax.value.copy(Wt.boundingBox.max),hn.probesResolution.value.copy(Wt.resolution)}Go.upload(X,o0(Qe),hn,Y)}if(se.isShaderMaterial&&se.uniformsNeedUpdate===!0&&(Go.upload(X,o0(Qe),hn,Y),se.uniformsNeedUpdate=!1),se.isSpriteMaterial&&Vt.setValue(X,"center",re.center),Vt.setValue(X,"modelViewMatrix",re.modelViewMatrix),Vt.setValue(X,"normalMatrix",re.normalMatrix),Vt.setValue(X,"modelMatrix",re.matrixWorld),se.uniformsGroups!==void 0){let Wt=se.uniformsGroups;for(let Os=0,so=Wt.length;Os<so;Os++){let c0=Wt[Os];ge.update(c0,pi),ge.bind(c0,pi)}}return pi}function k2(L,Z){L.ambientLightColor.needsUpdate=Z,L.lightProbe.needsUpdate=Z,L.directionalLights.needsUpdate=Z,L.directionalLightShadows.needsUpdate=Z,L.pointLights.needsUpdate=Z,L.pointLightShadows.needsUpdate=Z,L.spotLights.needsUpdate=Z,L.spotLightShadows.needsUpdate=Z,L.rectAreaLights.needsUpdate=Z,L.hemisphereLights.needsUpdate=Z}function z2(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return N},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return k},this.setRenderTargetTextures=function(L,Z,ae){let se=Q.get(L);se.__autoAllocateDepthBuffer=L.resolveDepthBuffer===!1,se.__autoAllocateDepthBuffer===!1&&(se.__useRenderToTexture=!1),Q.get(L.texture).__webglTexture=Z,Q.get(L.depthTexture).__webglTexture=se.__autoAllocateDepthBuffer?void 0:ae,se.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(L,Z){let ae=Q.get(L);ae.__webglFramebuffer=Z,ae.__useDefaultFramebuffer=Z===void 0},this.setRenderTarget=function(L,Z=0,ae=0){k=L,N=Z,D=ae;let se=null,re=!1,Ne=!1;if(L){let Ue=Q.get(L);if(Ue.__useDefaultFramebuffer!==void 0){T.bindFramebuffer(X.FRAMEBUFFER,Ue.__webglFramebuffer),H.copy(L.viewport),ee.copy(L.scissor),te=L.scissorTest,T.viewport(H),T.scissor(ee),T.setScissorTest(te),O=-1;return}else if(Ue.__webglFramebuffer===void 0)Y.setupRenderTarget(L);else if(Ue.__hasExternalTextures)Y.rebindTextures(L,Q.get(L.texture).__webglTexture,Q.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){let mt=L.depthTexture;if(Ue.__boundDepthTexture!==mt){if(mt!==null&&Q.has(mt)&&(L.width!==mt.image.width||L.height!==mt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Y.setupDepthRenderbuffer(L)}}let Ye=L.texture;(Ye.isData3DTexture||Ye.isDataArrayTexture||Ye.isCompressedArrayTexture)&&(Ne=!0);let Ze=Q.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(Ze[Z])?se=Ze[Z][ae]:se=Ze[Z],re=!0):L.samples>0&&Y.useMultisampledRTT(L)===!1?se=Q.get(L).__webglMultisampledFramebuffer:Array.isArray(Ze)?se=Ze[ae]:se=Ze,H.copy(L.viewport),ee.copy(L.scissor),te=L.scissorTest}else H.copy(he).multiplyScalar(J).floor(),ee.copy(Ee).multiplyScalar(J).floor(),te=Ae;if(ae!==0&&(se=I),T.bindFramebuffer(X.FRAMEBUFFER,se)&&T.drawBuffers(L,se),T.viewport(H),T.scissor(ee),T.setScissorTest(te),re){let Ue=Q.get(L.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Ue.__webglTexture,ae)}else if(Ne){let Ue=Z;for(let Ye=0;Ye<L.textures.length;Ye++){let Ze=Q.get(L.textures[Ye]);X.framebufferTextureLayer(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0+Ye,Ze.__webglTexture,ae,Ue)}}else if(L!==null&&ae!==0){let Ue=Q.get(L.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,Ue.__webglTexture,ae)}O=-1},this.readRenderTargetPixels=function(L,Z,ae,se,re,Ne,Ve,Ue=0){if(!(L&&L.isWebGLRenderTarget)){ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ye=Q.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Ve!==void 0&&(Ye=Ye[Ve]),Ye){T.bindFramebuffer(X.FRAMEBUFFER,Ye);try{let Ze=L.textures[Ue],mt=Ze.format,vt=Ze.type;if(L.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+Ue),!R.textureFormatReadable(mt)){ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!R.textureTypeReadable(vt)){ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Z>=0&&Z<=L.width-se&&ae>=0&&ae<=L.height-re&&X.readPixels(Z,ae,se,re,be.convert(mt),be.convert(vt),Ne)}finally{let Ze=k!==null?Q.get(k).__webglFramebuffer:null;T.bindFramebuffer(X.FRAMEBUFFER,Ze)}}},this.readRenderTargetPixelsAsync=async function(L,Z,ae,se,re,Ne,Ve,Ue=0){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ye=Q.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Ve!==void 0&&(Ye=Ye[Ve]),Ye)if(Z>=0&&Z<=L.width-se&&ae>=0&&ae<=L.height-re){T.bindFramebuffer(X.FRAMEBUFFER,Ye);let Ze=L.textures[Ue],mt=Ze.format,vt=Ze.type;if(L.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+Ue),!R.textureFormatReadable(mt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!R.textureTypeReadable(vt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let $e=X.createBuffer();X.bindBuffer(X.PIXEL_PACK_BUFFER,$e),X.bufferData(X.PIXEL_PACK_BUFFER,Ne.byteLength,X.STREAM_READ),X.readPixels(Z,ae,se,re,be.convert(mt),be.convert(vt),0);let kt=k!==null?Q.get(k).__webglFramebuffer:null;T.bindFramebuffer(X.FRAMEBUFFER,kt);let un=X.fenceSync(X.SYNC_GPU_COMMANDS_COMPLETE,0);return X.flush(),await Rm(X,un,4),X.bindBuffer(X.PIXEL_PACK_BUFFER,$e),X.getBufferSubData(X.PIXEL_PACK_BUFFER,0,Ne),X.deleteBuffer($e),X.deleteSync(un),Ne}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(L,Z=null,ae=0){let se=Math.pow(2,-ae),re=Math.floor(L.image.width*se),Ne=Math.floor(L.image.height*se),Ve=Z!==null?Z.x:0,Ue=Z!==null?Z.y:0;Y.setTexture2D(L,0),X.copyTexSubImage2D(X.TEXTURE_2D,ae,0,0,Ve,Ue,re,Ne),T.unbindTexture()},this.copyTextureToTexture=function(L,Z,ae=null,se=null,re=0,Ne=0){let Ve,Ue,Ye,Ze,mt,vt,$e,kt,un,nn=L.isCompressedTexture?L.mipmaps[Ne]:L.image;if(ae!==null)Ve=ae.max.x-ae.min.x,Ue=ae.max.y-ae.min.y,Ye=ae.isBox3?ae.max.z-ae.min.z:1,Ze=ae.min.x,mt=ae.min.y,vt=ae.isBox3?ae.min.z:0;else{let hn=Math.pow(2,-re);Ve=Math.floor(nn.width*hn),Ue=Math.floor(nn.height*hn),L.isDataArrayTexture?Ye=nn.depth:L.isData3DTexture?Ye=Math.floor(nn.depth*hn):Ye=1,Ze=0,mt=0,vt=0}se!==null?($e=se.x,kt=se.y,un=se.z):($e=0,kt=0,un=0);let Ht=be.convert(Z.format),Sn=be.convert(Z.type),Qe;Z.isData3DTexture?(Y.setTexture3D(Z,0),Qe=X.TEXTURE_3D):Z.isDataArrayTexture||Z.isCompressedArrayTexture?(Y.setTexture2DArray(Z,0),Qe=X.TEXTURE_2D_ARRAY):(Y.setTexture2D(Z,0),Qe=X.TEXTURE_2D),T.activeTexture(X.TEXTURE0),T.pixelStorei(X.UNPACK_FLIP_Y_WEBGL,Z.flipY),T.pixelStorei(X.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),T.pixelStorei(X.UNPACK_ALIGNMENT,Z.unpackAlignment);let ei=T.getParameter(X.UNPACK_ROW_LENGTH),Tt=T.getParameter(X.UNPACK_IMAGE_HEIGHT),pi=T.getParameter(X.UNPACK_SKIP_PIXELS),Oi=T.getParameter(X.UNPACK_SKIP_ROWS),ks=T.getParameter(X.UNPACK_SKIP_IMAGES);T.pixelStorei(X.UNPACK_ROW_LENGTH,nn.width),T.pixelStorei(X.UNPACK_IMAGE_HEIGHT,nn.height),T.pixelStorei(X.UNPACK_SKIP_PIXELS,Ze),T.pixelStorei(X.UNPACK_SKIP_ROWS,mt),T.pixelStorei(X.UNPACK_SKIP_IMAGES,vt);let io=L.isDataArrayTexture||L.isData3DTexture,Vt=Z.isDataArrayTexture||Z.isData3DTexture;if(L.isDepthTexture){let hn=Q.get(L),zs=Q.get(Z),Wt=Q.get(hn.__renderTarget),Os=Q.get(zs.__renderTarget);T.bindFramebuffer(X.READ_FRAMEBUFFER,Wt.__webglFramebuffer),T.bindFramebuffer(X.DRAW_FRAMEBUFFER,Os.__webglFramebuffer);for(let so=0;so<Ye;so++)io&&(X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Q.get(L).__webglTexture,re,vt+so),X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Q.get(Z).__webglTexture,Ne,un+so)),X.blitFramebuffer(Ze,mt,Ve,Ue,$e,kt,Ve,Ue,X.DEPTH_BUFFER_BIT,X.NEAREST);T.bindFramebuffer(X.READ_FRAMEBUFFER,null),T.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else if(re!==0||L.isRenderTargetTexture||Q.has(L)){let hn=Q.get(L),zs=Q.get(Z);T.bindFramebuffer(X.READ_FRAMEBUFFER,P),T.bindFramebuffer(X.DRAW_FRAMEBUFFER,F);for(let Wt=0;Wt<Ye;Wt++)io?X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,hn.__webglTexture,re,vt+Wt):X.framebufferTexture2D(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,hn.__webglTexture,re),Vt?X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,zs.__webglTexture,Ne,un+Wt):X.framebufferTexture2D(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,zs.__webglTexture,Ne),re!==0?X.blitFramebuffer(Ze,mt,Ve,Ue,$e,kt,Ve,Ue,X.COLOR_BUFFER_BIT,X.NEAREST):Vt?X.copyTexSubImage3D(Qe,Ne,$e,kt,un+Wt,Ze,mt,Ve,Ue):X.copyTexSubImage2D(Qe,Ne,$e,kt,Ze,mt,Ve,Ue);T.bindFramebuffer(X.READ_FRAMEBUFFER,null),T.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else Vt?L.isDataTexture||L.isData3DTexture?X.texSubImage3D(Qe,Ne,$e,kt,un,Ve,Ue,Ye,Ht,Sn,nn.data):Z.isCompressedArrayTexture?X.compressedTexSubImage3D(Qe,Ne,$e,kt,un,Ve,Ue,Ye,Ht,nn.data):X.texSubImage3D(Qe,Ne,$e,kt,un,Ve,Ue,Ye,Ht,Sn,nn):L.isDataTexture?X.texSubImage2D(X.TEXTURE_2D,Ne,$e,kt,Ve,Ue,Ht,Sn,nn.data):L.isCompressedTexture?X.compressedTexSubImage2D(X.TEXTURE_2D,Ne,$e,kt,nn.width,nn.height,Ht,nn.data):X.texSubImage2D(X.TEXTURE_2D,Ne,$e,kt,Ve,Ue,Ht,Sn,nn);T.pixelStorei(X.UNPACK_ROW_LENGTH,ei),T.pixelStorei(X.UNPACK_IMAGE_HEIGHT,Tt),T.pixelStorei(X.UNPACK_SKIP_PIXELS,pi),T.pixelStorei(X.UNPACK_SKIP_ROWS,Oi),T.pixelStorei(X.UNPACK_SKIP_IMAGES,ks),Ne===0&&Z.generateMipmaps&&X.generateMipmap(Qe),T.unbindTexture()},this.initRenderTarget=function(L){Q.get(L).__webglFramebuffer===void 0&&Y.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?Y.setTextureCube(L,0):L.isData3DTexture?Y.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?Y.setTexture2DArray(L,0):Y.setTexture2D(L,0),T.unbindTexture()},this.resetState=function(){N=0,D=0,k=null,T.reset(),Te.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ti}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=yt._getDrawingBufferColorSpace(e),t.unpackColorSpace=yt._getUnpackColorSpace()}};var R_=typeof location<"u"&&new URLSearchParams(location.search).get("place"),hg=R_||globalThis.rideResources?.defaultPlace||"costa",De=hg==="dolomites",ke=hg==="madeira",Ku=De?"dolomites":ke?"madeira":"costa",gc="serpentine/0.5/"+Ku+(De?"/31/":"/");var dg=[[-51,-13],[-18,-9],[0,-7],[19,-5],[97,36],[126,37],[336,-31],[365,-32],[467,37],[500,40],[624,-59],[658,-61],[817,-6],[823,-6],[900,-31],[905,-31],[1016,5],[1024,5],[1076,-12],[1081,-12],[1149,10],[1192,10],[1312,-52],[1345,-53],[1462,57],[1493,57],[1597,-58],[1624,-57],[1728,35],[1763,36],[1909,-35],[1920,-35],[2007,-5],[2017,-5],[2110,-36],[2120,-36],[2209,-8],[2217,-8],[2315,-34],[2325,-34],[2437,-7],[2453,-6],[2632,-55],[2673,-52],[2799,57],[2828,60],[2960,-49],[2992,-51],[3156,36],[3204,39],[3305,-56],[3326,-58],[3419,56],[3467,57],[3615,-22],[3622,-22],[3731,15],[3749,15],[3837,-12],[3851,-12],[3959,22],[3969,22],[4081,-10],[4094,-10],[4184,13],[4240,13],[4345,-32],[4480,17],[4650,24]],fg=[[-51,9],[0,26.4],[79,25.8],[157,23.9],[218,18.9],[285,8.5],[402,7.8],[588,7.1],[642,15.5],[729,20.9],[819,17.5],[923,11.2],[1020,8.2],[1133,7.6],[1228,4.7],[1378,5.7],[1525,7.2],[1673,6.1],[1766,9],[1870,18.8],[1965,20.2],[2061,14.5],[2169,11.5],[2275,11.35],[2411,11.5],[2494,9.1],[2613,7.5],[2740,6.1],[2904,7.2],[3044,9.7],[3165,6.4],[3300,4.7],[3381,6.5],[3540,12],[3642,21.5],[3758,19.1],[3894,13],[3998,11.2],[4116,16.5],[4200,20.9],[4330,4.8],[4650,2.1]];var Jt=Math.PI,rn=Math.sin,es=Math.cos,ie=Fi.clamp,ye=Fi.lerp;function U(n,e,t){return t=ie((t-n)/(e-n),0,1),t*t*(3-2*t)}var I_=307165;function pg(n){I_=n}function It(n,e){let t=(Math.imul(n,374761393)^Math.imul(e,668265263))>>>0,i=()=>(t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296);return{rng:i,rand:(s,r)=>ye(s,r,i())}}function Xu(n,e){let t=Math.imul(n,73856093)^Math.imul(e,19349663);return t=Math.imul(t^t>>>13,1274126177),((t^t>>>16)>>>0)/4294967296}function Ce(n,e){let t=Math.floor(n),i=Math.floor(e),s=U(0,1,n-t),r=U(0,1,e-i);return 2*ye(ye(Xu(t,i),Xu(t+1,i),s),ye(Xu(t,i+1),Xu(t+1,i+1),s),r)-1}function $t(n,e){return .54*Ce(n,e)+.26*Ce(2.07*n+10,2.1*e)+.13*Ce(4.31*n,4.23*e)+.07*Ce(8.7*n,8.52*e)}var ft=De?4200:3600,Li=1.6,qu=16,Mn=3.64,xc=Object.freeze(Array.from({length:ft/600},(n,e)=>(e+1)*600)),mg=De?dg:[[-51,-36],[-19,5],[0,9],[13,4],[48,-23],[65,-20],[133,35],[152,34],[231,-33],[259,-32],[365,62],[384,63],[507,-60],[531,-63],[656,56],[687,58],[763,9],[832,5],[950,-37],[1018,-42],[1122,27],[1161,28],[1253,-19],[1339,-24],[1449,61],[1468,62],[1593,-58],[1612,-61],[1745,48],[1771,50],[1848,-25],[1884,-29],[1972,23],[2032,31],[2136,-44],[2162,-45],[2291,1],[2380,12],[2496,20],[2605,-17],[2691,-27],[2807,28],[2852,30],[2964,-53],[2974,-53],[3107,65],[3137,65],[3250,-46],[3278,-47],[3366,29],[3393,33],[3488,-18],[3535,-12],[3624,24],[3773,19],[3872,-33],[3988,1],[4108,22]];function P_(n){let t=ie(n,0,1),i=Math.min(t,1-t),s=i/.184,r=i<.184?.184*s*s*s*(1-.5*s):i-.5*.184;return t<.5?r/(1-.184):1-r/(1-.184)}function gg(n,e){let t=0,i=n.length-1;for(;i-t>1;){let l=t+i>>1;e<=n[l][0]?i=l:t=l}let[s,r]=n[t],[o,a]=n[i];return ye(r,a,n===mg?P_((e-s)/(o-s)):U(s,o,e))}function Ac(n){return gg(mg,n)*Jt/180}var F_=De?fg:[[-50,7.8],[5,13.2],[65,11.8],[118,8.5],[239,10.6],[331,7.5],[490,6.8],[680,8.7],[774,11.3],[913,12.7],[1011,8.3],[1122,7.1],[1294,10.8],[1410,6.5],[1590,5.6],[1688,8.2],[1842,6.4],[2008,9.3],[2170,8.2],[2291,13.3],[2460,13.8],[2636,9.3],[2720,8.3],[2860,6.7],[2991,7.1],[3150,8.7],[3222,6.4],[3410,8.4],[3600,6.2],[3800,3.8],[4e3,2.4]],Af=(n,e,t,i,s)=>U(e,t,n)-U(i,s,n);function L_(n){if(De)return 0;let e=1-U(65,111,n)-88/367*Af(n,122,166,478,544),t=Af(n,2190,2270,2450,2510)-250/492*Af(n,2520,2656,3020,3140);return .089*e+.074*t}function ts(n){return .01*gg(F_,n)+.004*rn(n*.037+.25)+.003*es(n*.077)+.0015*rn(n*.173)+L_(n)}var Ho=[],Ur=.25,wf=-38,U_=ft+480,Yu=new z;for(let n=wf;n<=U_;n+=Ur){let e=Ac(n),t=(Ac(n+1)-Ac(n-1))*.5;Ho.push({s:n,x:Yu.x,y:Yu.y,z:Yu.z,a:e,k:t,b:-ie(t*1.35,-.056,.056),co:es(e),si:rn(e)}),Yu.addScaledVector(new z(rn(Ac(n+Ur/2)),-ts(n+Ur/2),-es(Ac(n+Ur/2))),Ur)}var xf=Ho[-wf/Ur],vf=[xf.x,xf.y,xf.z];for(let n of Ho)n.x-=vf[0],n.y-=vf[1],n.z-=vf[2];function Me(n){let e=ie((n-wf)/Ur,0,Ho.length-1.00001),t=e|0,i=Ho[t],s=Ho[t+1],r=e-t;if(r===0)return i;let o=ye(i.a,s.a,r);return{s:n,x:ye(i.x,s.x,r),y:ye(i.y,s.y,r),z:ye(i.z,s.z,r),a:o,k:ye(i.k,s.k,r),b:ye(i.b,s.b,r),co:es(o),si:rn(o)}}var Ds=Math.floor(Me(ft).y)-37;function Ln(n,e){return n.y+n.b*e-.0026*e*e+.0045*rn(.91*n.s+.5*e)+.0022*rn(1.7*n.s-1.11*e)}function pt(n,e){return new z(n.x+n.co*e,Ln(n,e),n.z+n.si*e)}var yf=null;function _f(n){yf=n}function qt(n,e){if(yf)return yf(n,e);let t=Math.max(0,Math.abs(e)-Mn),i=n.s,s=Math.sign(e),r=U(7,29,t),o=s*(4+Math.min(t,6)),a=ye(e,o,r),l=n.x+a*n.co+(e-a)*1.12,c=n.z+a*n.si,u=Ln(n,s*Math.min(Math.abs(e),4))-.028,h=$t(i*.38+12,e*.55)*.32+$t(i*1.36,e*1.85)*.12+Ce(i*5,e*4)*.03,d=$t(i*.07+20,t*.12),f=$t(i*.14-20,t*.32),p=Math.max(0,t-.5-.32*Ce(i*.06,3));if(e<0){let A=1-.76*U(20,54,i)*(1-U(130,152,i)),m=(3.55+2.26*rn(.057*i+1)+3.35*Ce(i*.028,12))*A,g=1.6+.5*Ce(.061*i,9)+.5*d;u+=.11*t*A+Math.max(.34,m)*(1-Math.exp(-.32*p))*g+.14*t*U(4,28,t)*A+(d*1.65+f*.91+Math.abs(Ce(i*.6,t*.75))*.17)*U(.2,2,t)+U(0,.62,t)*h}else{let A=1.7*Ce(i*.076,3)+.3;u+=-.022*t-.72*Math.max(0,t-.6)*U(.7,4,t)+U(.45,3,t)*(A+1.6*d+.68*f)+U(0,.75,t)*h}return e<0&&(u+=U(19,80,t)*($t(l*.059,i*.035)*8.3+3*Math.sin(l*.053+i*.1)-.047*t)),new z(l,u,c)}function Ju(n){let e=new z(n.si,-ts(n.s),-n.co).normalize(),i=new z(n.co,n.b,n.si).normalize().clone().cross(e).normalize();return{along:e,normal:i,right:e.clone().cross(i).normalize()}}var{abs:Vo,sin:li,cos:nr,exp:Un,sign:vg,hypot:yg,sqrt:bf,max:ns,min:Mf,atan2:Sf}=Math,Ag=(n,e,t,i,s)=>ie(n+(e?s/t:-s/i),0,1),wg=.3,N_=.18,k_=.32;function _g(){return{steerIntent:0,air:0,open:0,hand:0,reach:0,puck:0,handSide:-1,release:0,fall:null,loadPulse:0,peakSlip:0,regrip:0,bodyRoll:0,bodyRollRate:0,sway:0,dragArea:wg,stream:0,inflation:0,inflateRate:0,leftFill:0,rightFill:0,flutter:0,flutterRate:0,flowAngle:0,gesture:0,checkArmed:!1,slideHold:0,slideAngle:0,brakeDown:!1,brush:0,brushWait:0,slideQueue:0,planting:!1,walkingBrake:!1}}function z_(n,e,t){let i=!!e.brake;!i||!e.check?n.walkingBrake=!1:n.speed<5.6&&(n.walkingBrake=!0),n.walkingBrake&&(n.slideQueue=0,e={...e,check:!1});let s=!!e.check&&n.speed>=5.6;s||!i&&(e.hand||e.air)||n.push?n.brush=n.brushWait=0:i&&!n.brakeDown&&(n.brush=(1-n.shoe)/2.9+.067,n.brushWait=.46),n.brakeDown=i,s&&n.shoe>=.18&&!n.held&&(n.slideQueue=.29);let r=n.slideQueue>0;r&&(n.slideQueue=n.shoe<.18||i&&!s?0:Math.max(0,n.slideQueue-t));let o=!s&&(i||n.brush>0);return o===i&&!r?e:{...e,brake:o,check:!!e.check||r}}function Mg(n,e,t){e=z_(n,e,t);let i=!!e.hand&&!e.brake&&n.speed>1.3,s=n.held&&!!e.check,r=s||n.slideHold>.18||n.checkArmed&&e.check&&n.hand>0,o=r?n.side:vg(e.steer||Me(n.s+3.7).k||n.lean||-1),a=n.hand===0?o:n.handSide,l=!r&&!!e.steer&&e.steer!==a;n.release=ns(0,n.release-t),n.hand||(n.handSide=a);let c=i&&!l&&n.shoe<.19&&n.l*a<2.77&&n.open<.25;n.planting=c;let u=!!e.air&&!e.brake&&!e.check&&!n.release&&!i&&n.shoe<.19&&n.hand<.2;n.open=Ag(n.open,u,.642,.46,t),n.air=U(0,1,n.open),n.hand=Ag(n.hand,c,.43,.365,t),n.reach=U(.01,.89,n.hand),n.puck=U(.905,1,n.hand),n.gesture=n.handSide*n.reach,e.check&&i&&!n.held&&(n.checkArmed=!0),(!i||n.l*a>2.77)&&(n.checkArmed=!1);let h=n.checkArmed&&n.puck>.4;h&&(n.checkArmed=!1,n.release=.365),!i&&e.check&&!n.held&&!e.brake&&(n.release=.315);let d=e.brake&&(n.speed<5.6||n.shoe>.05),f=n.shoe<.18&&!d&&(s||!i&&!!e.check||h||n.release>0||!!e.check&&n.puck>.35),p=!!e.check&&f,A=n.slideHold<.18&&(!n.slideHold&&n.check<.08||Vo(n.slideAngle)<.14),m=!!e.brake&&A&&n.hand<.37&&n.air<.46;n.brush>0&&(m&&!f?n.brush=ns(0,n.brush-t):(n.brushWait-=t)<=0&&(n.brush=0));let g=e.tuck&&!f&&!e.brake&&!i&&!u&&n.shoe<.18&&n.hand<.16&&n.air<.12?1:0;n.tuck=ye(n.tuck,g,1-Un(-(g?4.7:6.5)*t));let w=ye(wg,N_,n.tuck);return n.dragArea=ye(ye(w,k_,n.reach),.668+.059*n.inflation,n.air)+.032*n.shoe,{steer:e.steer||0,check:f,sustain:p,brake:m,tuck:g}}function Ef(n,e){let t=ie(.54*n.ay/9.81+.46*n.lean,-.65,.65);n.bodyRollRate+=(222*(t-n.bodyRoll)-24.1*n.bodyRollRate)*e,n.bodyRoll+=n.bodyRollRate*e;let i=ie(n.speed/12.4,0,1.66),s=n.fall?0:Sf(n.v,ns(2,n.u));n.sway+=(s-n.sway)*(1-Un(-19*e));let r=n.peakSlip;n.peakSlip=ns(Vo(s),r*Un(-3.17*e));let o=U(.019,.106,n.peakSlip-Vo(s))*U(.043,.106,r)*(n.fall?0:1);n.regrip+=(o-n.regrip)*(1-Un(-(o>n.regrip?25:11)*e));let a=1+.09*li(.84*n.distance+1.3*n.time)+.055*li(n.time*6.4-.31*n.distance),l=i*a*(1+.19*n.air-.3*n.tuck);n.flutterRate+=(155*(l-n.flutter)-16.5*n.flutterRate)*e,n.flutter=ie(n.flutter+e*n.flutterRate,0,1.95),n.flowAngle+=e*8.6*(ie(s+.103*n.bodyRollRate,-.65,.65)-n.flowAngle);let c=n.speed*n.speed/88.36,u=(.095+.905*n.air)*(1-.84*n.tuck)*(1-.71*n.reach)*(n.fall?0:1),h=1.27*(1-Un(-1.41*c*u))*a,d=ie(h,0,1.21),f=n.inflation<d?241:144;n.inflateRate+=(f*(d-n.inflation)-17*n.inflateRate)*e,n.inflation=ie(n.inflation+n.inflateRate*e,0,1.24);let p=ie(.19*n.bodyRoll+n.flowAngle*.54,-.205,.205),A=n.stream;n.leftFill+=e*10.4*(n.inflation*(1-p+.126*li(A*1.54)+.089*li(A*2.67+.78))-n.leftFill),n.rightFill+=e*12.7*(n.inflation*(1+p+.106*li(A*1.37+1.36)+.077*li(A*2.92-.46))-n.rightFill),n.stream+=e*(2.45+5.66*i+.58*a),n.loadPulse=ye(n.loadPulse,ie(n.ax/4.5,-.88,.75),1-Un(-11*e))}function xg(n,e,t,i,s,r){let o=Me(n.s),a=nr(o.a),l=li(o.a),c=ts(n.s),u=t/bf(1+c*c+o.b*o.b),h=n.x+e*u*(c*l-(o.b-.0052*n.l)*a),d=n.z+e*u*(-c*a-(o.b-.0052*n.l)*l),f=ns(0,1-i*e/ns(.001,yg(h,d)));h*=f,d*=f;let p=h*l-d*a,A=h*a+d*l,m=n.l+e*A;Vo(m)>s&&m*A>0&&(A=-A*r,p*=1-.15*e,h=p*l+A*a,d=-p*a+A*l),n.s+=e*p/(ns(.65,1-o.k*n.l)*bf(1+c*c)),n.l=ie(n.l+e*A,-ns(s,Vo(n.l)),ns(s,Vo(n.l))),n.x=h,n.z=d}function bg(n,e){if(n.fall)return;n.slideHold=0,n.slideAngle=0,n.held=!1,n.checkArmed=!1,n.release=0;let t=vg(n.l)||1,i=Me(n.s),s=n.u*nr(n.angle)-n.v*li(n.angle),r=ns(1,s),o=i.a-t*.115,a=.295+.447*n.air+.173*n.tuck-.109*n.reach,l=ie(bf(2*a/9.80665),.23,.46),c=li(o)*r,u=-nr(o)*r;n.fall={time:0,side:t,impact:e,touch:l,startS:n.s,startL:n.l,s:n.s,l:n.l,x:c-t*.94*i.co,z:u-t*.94*i.si,angle:n.angle,heading:n.heading,roll:n.roll,velocity:n.speed,orientation:o,board:{s:n.s,l:n.l,heading:n.heading,spin:-t*Mf(5.2,.95+e*.76),roll:n.roll,x:c*.92-t*Mf(4.5,e*.92)*i.co,z:u*.92-t*Mf(4.5,e*.92)*i.si}}}function Sg(n,e,t,i){let s=n.fall,r=s.board;n.check*=Un(-12*e),s.time+=e;let o=U(s.touch-.055,s.touch+.18,s.time),a=n.speed;xg(s,e,t,o*t*.535+.0021*a*a,3.01,.018),r.spin*=Un(-e*1.94),r.heading+=e*r.spin,r.roll=s.roll*Un(-s.time*12)*nr(s.time*23);let l=r.x*nr(r.heading)+r.z*li(r.heading),c=ie(12*l,-5.7,5.7);r.x-=nr(r.heading)*e*c,r.z-=li(r.heading)*e*c,xg(r,e,t,.186,3.74,.22);let u=r.x*li(r.heading)-r.z*nr(r.heading);for(let h=0;h<4;h++)n.wheels[h]+=u*e/i;if(n.deflect=n.deflect.map(h=>h*Un(-13*e)),n.s=s.s,n.l=s.l,n.speed=yg(s.x,s.z),n.speed>1.2){let h=Sf(s.x,-s.z),d=Sf(li(h-s.orientation),nr(h-s.orientation));s.orientation+=ie(d*3.1,-.82,.82)*e}return n.heading=ye(s.heading,s.orientation-s.side*.077,U(.008,.53,s.time)),n.angle=n.heading-Me(n.s).a,n.roll=s.roll*(1-U(0,.22,s.time)),n.turn*=Un(-e*12),n.ay*=Un(-e*8),n.ax=ye(n.ax,(n.speed-a)/e,1-Un(-11*e)),n.u=n.speed,n.v=0,n.slip*=Un(-e*8),n.impact*=Un(-e*5.1),n.step++,n.time+=e,n.distance+=e*n.speed,n.phase+=e*(.41+.034*n.speed),Ef(n,e),n.edge=s.time>1.28&&n.speed<.23||s.time>8,n}var{abs:O_,hypot:G_,sqrt:Q_,tan:H_,max:Tf,min:V_}=Math;function Wo(n){return U(.04,.82,n.handSide*n.steerIntent)*(.32*U(.015,.43,n.hand)+.41*n.reach+.27*n.puck)}function ju(n){let e=U(.035,.68,n.check)*U(.025,.73,n.side*n.steerIntent),t=Wo(n);return V_(1.34,.83*e+.76*t)}function Tg(n){let e=n.hand;if(!n.planting||!e||e>=.94||n.slideHold>.05)return 0;let t=U(.01,.21,e)*(1-U(.38,.94,e)),i=U(.02,.85,n.steerIntent*n.handSide),s=n.balance&&!n.race?1-U(.015,.035,-n.handSide*n.slipAngles[1]):1;return n.handSide*i*t*s*U(3,13,n.speed)*(n.checkArmed?.193:.105)}function Eg(n,e,t,i,s,r,o){let a=G_(e,t);if(a<.5||r<=0)return;let l=e/a,c=t/a,u=l*n.x+c*n.y,h=l*n.y-c*n.x,d=o*i,f=Q_(Tf(0,d*d-u*u)),A=(ie(s*i,-f,f)-h)*r;n.x-=c*A,n.y+=l*A}function Cg(n,e,t,i,s,r,o,a,l,c){let u=U(.04,.68,n.check),h=U(4e-4,.007,n.slideHold),d=U(.035,.29,O_(n.slideAngle)),f=U(.06,.73,n.steerIntent*n.side),p=Wo(n),A=Tf(h,u*Tf(d,f))*U(.75,2.45,n.speed);if(A===0)return;let g=H_(n.lean)*ye(n.balance&&!n.sport?.92:.73,.985+.054*p,f),w=(1-.11*c)*(n.race?1:1.04),y=(.972+.132*p)*w*(1-.14*a),v=(.732+.116*p)*w*(1-.14*l);Eg(e,n.u,n.v+r*n.turn,i,g,A,y),Eg(t,n.u,n.v-o*n.turn,s,g,A,v)}var yc=[{name:"\u0411\u0430\u043B\u0430\u043D\u0441",description:"\u0421\u043F\u043E\u043A\u043E\u0439\u043D\u044B\u0439 \u0441\u043F\u0443\u0441\u043A. \u0414\u043E\u0441\u043A\u0430 \u0441\u043B\u0435\u0434\u0443\u0435\u0442 \u0438\u0437\u0433\u0438\u0431\u0443 \u0434\u043E\u0440\u043E\u0433\u0438, \u0432\u044B \u0432\u044B\u0431\u0438\u0440\u0430\u0435\u0442\u0435 \u043B\u0438\u043D\u0438\u044E \u0438 \u0441\u043A\u043E\u0440\u043E\u0441\u0442\u044C."},{name:"\u0421\u043F\u043E\u0440\u0442",description:"\u0414\u0435\u0440\u0436\u0438\u0442\u0435 \u2190 \u0438\u043B\u0438 \u2192 \u0432 \u043F\u043E\u0432\u043E\u0440\u043E\u0442\u0435. \u0420\u0430\u0439\u0434\u0435\u0440 \u043F\u043E\u043C\u043E\u0436\u0435\u0442 \u043F\u043E\u0434\u043E\u0431\u0440\u0430\u0442\u044C \u043D\u0430\u043A\u043B\u043E\u043D \u0438 \u0432\u044B\u0440\u043E\u0432\u043D\u044F\u0442\u044C \u0434\u043E\u0441\u043A\u0443."},{name:"\u0412\u0440\u0443\u0447\u043D\u0443\u044E",description:"\u041D\u0430\u043A\u043B\u043E\u043D \u043F\u043E\u043B\u043D\u043E\u0441\u0442\u044C\u044E \u0432 \u0432\u0430\u0448\u0438\u0445 \u0440\u0443\u043A\u0430\u0445. \u0414\u043B\u044F \u0432\u044B\u0445\u043E\u0434\u0430 \u0438\u0437 \u0434\u0443\u0433\u0438 \u043D\u0443\u0436\u0435\u043D \u043A\u043E\u043D\u0442\u0440\u043F\u043E\u0432\u043E\u0440\u043E\u0442."},{name:"\u0413\u043E\u043D\u043A\u0430",description:"\u0414\u043E\u0437\u0438\u0440\u0443\u0439\u0442\u0435 \u043D\u0430\u043A\u043B\u043E\u043D \u043A\u043E\u0440\u043E\u0442\u043A\u0438\u043C\u0438 \u043D\u0430\u0436\u0430\u0442\u0438\u044F\u043C\u0438 \u2190 \u0438 \u2192. \u0421\u0431\u0440\u0430\u0441\u044B\u0432\u0430\u0439\u0442\u0435 \u0441\u043A\u043E\u0440\u043E\u0441\u0442\u044C \u0434\u043E \u0432\u0445\u043E\u0434\u0430 \u0432 \u043F\u043E\u0432\u043E\u0440\u043E\u0442."}],Yn=3,vc=xc;function Rs(n,e=!1){let t=Math.round(100*n),i=String(t%100).padStart(2,"0");return Math.floor(t/6e3)+":"+String(Math.floor(t/100)%60).padStart(2,"0")+","+(e?i:i[0])}var Cf=[];for(let n=Math.ceil(Li);n<=ft;n++){let e=Me(n).k;if(Math.abs(e)<(De?.0044:.005))continue;let t=Math.sign(e),i=Cf.at(-1);(!i||i.sign!==t||n-i.end>24)&&(i={sign:t,start:n,end:n,peak:0},Cf.push(i)),i.end=n,i.peak=Math.max(i.peak,Math.abs(e))}function Zu(n,e){let t=Cf.find(i=>i.end-Math.min(7,e*.26)>n&&i.peak>(De?.00465:.007));return!t||t.start-n>Math.max(28,e*2.85)?null:{sign:t.sign,meters:Math.max(0,Math.round((t.start-n)/5)*5),tight:t.peak>.021}}function Bg(n){let e=yc.map((h,d)=>{try{let f=JSON.parse(n?.getItem(gc+d)||"null");if(Array.isArray(f)&&f.length===vc.length&&f.every((p,A)=>Number.isFinite(p)&&p>(f[A-1]||0)&&p<86400))return f}catch{}return null}),t=!1,i=Yn,s=[],r=null,o=null,a=h=>e[h]?.at(-1);function l(h,d=!0){i=h,t=d,s=[],r=null,o=e[h]}function c(){t=!1,r=null}function u(h){if((h.fall||h.contacts)&&c(),!t||h.s<vc[s.length]||s.length===vc.length)return;let d=s.length,f=o?.[d],p=f==null?null:h.time-f;if(s.push(h.time),r={pos:d,station:vc[d],at:h.time,diff:p,record:h.done&&(f==null||p<0)},r.record){e[i]=s.slice();try{n?.setItem(gc+i,JSON.stringify(s))}catch{}}}return{best:a,reset:l,unrank:c,tick:u,clean:()=>t,last:()=>r,splits:()=>s.map((h,d)=>({time:h-(s[d-1]||0),position:vc[d],delta:o?h-(s[d-1]||0)-o[d]+(o[d-1]||0):null}))}}var{abs:Nr,sign:eh,exp:Bf,sqrt:nh,min:th,max:Nn,atan:W_,tan:K_}=Math,Df=[];for(let n=1;n<=ft;n++){let e=Me(n).k;if(Nr(e)<.005)continue;let t=Df.at(-1);(!t||t.sign!==eh(e)||n-t.end>24)&&(t={start:n,end:n,sign:eh(e),peak:0},Df.push(t)),t.end=n,t.peak=Nn(t.peak,Nr(e))}var _c=Df.filter(n=>n.peak>.007);for(let n of _c)n.speed=nh(ye(6.4,5.58,U(.009,.02,n.peak))/n.peak),n.entry=n.start+.08*(n.end-n.start),n.exit=n.start+.64*(n.end-n.start);var Dg=new Uint8Array(ft+1);for(let n=0,e=0;n<=ft;n++){for(;_c[e]&&_c[e].exit<n;)e++;Dg[n]=e}var wc=4,Rf=[];for(let n=0;n<=ft+320;n+=wc){let e=ts(n),t=nh(1+e*e),i=9.80665/t;Rf.push({scale:t,rolling:i*(.0105-e),shoe:i*(.944*.39+.0105*.61-e),wind:6.3*.92*Math.cos(Me(n).a-.32)})}var Rg=n=>Rf[ie(Math.round(n/wc),0,Rf.length-1)],$u=(n,e,t)=>.5*1.204/78*t*(e-n.wind)*Nr(e-n.wind),Ig=(n,e)=>n.shoe+$u(n,e,.367);function X_(n,e,t){if(n.release>0)return n.release+(n.slideHold>.01?.235:.2);if(!n.slideHold&&n.check<=.08)return 0;let i=n.slideHold>.18?Math.log(n.slideHold/.18)/13:0,s=e>.14?Math.log(e/.14)/8+.13*ie(1+t/(8*e),0,1.5):0;return n.slideHold?Nn(i,s):th(s,Math.log(n.check/.08)/8.1)}function Y_(n){let e=n.speed,t=Rg(n.s),i=(n.u*n.ax+n.v*n.ay)/Nn(.1,e),s=-t.rolling-$u(t,e,n.dragArea),r=n.brake>.1||n.time<.2?s:ie(i,s-1.6,s+.5),o=Nn(0,(.89-n.shoe)/2.9),a=Nn(0,e+o*r);if(n.open||n.hand||n.release||n.slideHold||n.check>.025){let d=Nr(n.slideAngle),f=n.turn*eh(n.slideAngle),p=X_(n,d,f);o+=Nn(p,(n.hand-.37)*.365,(n.open-.473)*.46);let A=$u(t,e,.35)*.46*n.open**3*(1-.5*n.open),m=n.release>0?.2:ie(.5*(d+.14)+.06*Nn(0,f),.18,.65),g=-t.rolling-$u(t,e,.348);a=Nn(0,e+o*g-p*4.8*m-A)}let l=.5*o*(e+a)/t.scale,c=Ig(t,e),h=U(.22,.51,n.footLoadTime??0)*(1-U(.1,.25,n.wash))*ie(-i-c,-.24,.24);return{start:a,wait:l,decel:c,correction:h}}function q_(n,e,t){let i=t.start*t.start,s=e*e,r=0;for(;i>s&&r<320;){let o=Rg(n.s+t.wait+r+.5*wc),a=Nn(.8,Ig(o,nh(i))+t.correction)*o.scale,l=th(wc,(i-s)/(2*a));if(r+=l,l<wc)break;i-=2*l*a}return r}function Pg(n){let e=Y_(n),t=3.5+.25*n.speed,i=38,s=null,r=null,o=0;for(let a=Dg[ie(n.s|0,0,ft)];a<_c.length;a++){let l=_c[a],c=l.entry-n.s;if(c>Nn(90,6.3*n.speed))break;let u=q_(n,l.speed,e),h=u>.01?(e.start*e.start-l.speed*l.speed)/(2*u):e.decel,d=Nn(0,c-t-e.wait),f=Nn(l.speed,nh(l.speed*l.speed+2*h*d)-(e.start-n.speed));f>=i||(i=f,s=l.speed,o=l.sign,r=n.speed>l.speed?Nn(0,d-u):null)}n.brakeRequest&&r!=null&&n.brakeIn===0&&n.cornerSpeed===s&&(r=0),n.recommendation=i,n.cornerSpeed=s,n.cornerSign=o,n.brakeIn=r}function Fg(n,e,t,i){let s=Math.floor(n.cornerSpeed*3.6),r=n.cornerSign&&n.cornerSign!==e?.sign,o=n.cornerSign<0?"\u2190":"\u2192";return t?(i?"S \u0434\u043E ":"\u2193  \u0414\u043E ")+s+(r?" \xB7 \u0437\u0430\u0442\u0435\u043C "+o:" \u043A\u043C/\u0447"):(r?"\u0414\u0430\u043B\u0435\u0435 "+o+" \xB7 ":"\u0412\u0445\u043E\u0434  \xB7  ")+s+" \u043A\u043C/\u0447"}function Lg(n,e){let t=n.speed*.45;if(!e?.meters||e.meters>t+2.5)return"";let i=Zu(n.s+t-2.5,n.speed);return i?.meters===0&&i.sign===e.sign?e.sign<0?"A":"D":""}function Ug(n,e){n.race=!!e,n.raceLever=e?n.steerIntent:0,n.railTime=0,n.relaxed=2,n.footLoadTime=0,n.grip=0,n.wash=0,n.brakeIn=null,n.cornerSpeed=null,n.cornerSign=0,e&&Pg(n)}function Ng(n,e,t,i,s,r,o){n.footLoadTime=n.brake>.99?n.footLoadTime+o:0,Pg(n);let a=e*n.raceLever<0?21:e?13:18;n.raceLever=ye(n.raceLever,e,1-Bf(-a*o));let l=U(21,32,t),c=ju(n),u=th(9.85-.72*l+1.84*c,.65+(.036+.017*c)*t*t),h=ye(n.raceLever,e,.28)*u;n.relaxed=e?0:th(2,n.relaxed+o);let d=ye(1,.45,U(.9,1.42,n.relaxed)),f=ye(n.ay,s*K_(n.lean),.22),p=U(.35,2.1,e*i),A=6.55+3.75*p+1.91*c,m=(2.55+.37*l+(e?1.45*p:1.65))*(1-.135*c),g=ie(m*(i+(.08+.11*l)*f),-A,A)*d;return ie(W_((h-g)/s),-r,r)}function kg(n,e,t,i){let s=Nn(e.used,t.used),r=Nn(Nr(e.slip),Nr(t.slip)),o=.014*Wo(n)*(1-n.check),a=U(.03+o,.055+o,r)*U(4,9,n.speed);n.grip=ye(n.grip,s,1-Bf(-(s>n.grip?19:8)*i)),n.wash=ye(n.wash,a,1-Bf(-(a>n.wash?14:4.7)*i))}function zg(n,e){return .14*U(.034,.082,Nr(e))*(1-U(.02,.58,n.lean*eh(e)))}var{sign:kr,abs:rh,sqrt:J_,sin:Gg,cos:j_,atan2:Z_,atan:$_,exp:Qg,min:sh,max:Is}=Math,ih=(n,e,t)=>(1-Qg(-e*t))*n,Mc=2.53;function eM(){let i=new Float32Array(ft+2),s=new Float64Array(i.length+13);for(let o=0;o<s.length;o++)s[o]=sh(900,7.3/Is(.005,rh(Me(o).k)));let r=900;for(let o=i.length-1;o>=0;o--){r=sh(s[o+13],r+2*1.8);let a=r;for(let l=0;l<13;l++)a=sh(a,s[o+l]);i[o]=J_(a)}return i}var Og=eM();function Hg(n,e,t=!1,i=!1){n.balance=e,n.sport=e&&t,Ug(n,n.sport&&i),n.carveInput=n.sport?n.steerIntent:0,n.line=ie(n.l,-Mc,Mc),n.lineV=0}function Vg(n,e,t,i){let s=ie(e.steer,-1,1);n.steerIntent+=ih(s-n.steerIntent,15.8,i);let r=n.speed,o=Math.max(2.2,r),a=n.angle+Z_(n.v,Math.max(1e-5,n.u)),l=o*Gg(a);n.brakeRequest=e.brake&&!e.check?1:0;let c=n.brakeRequest>.022?1:0;n.shoe=ie(n.shoe+(c?i*2.9:-i*3.47),0,1),n.pedal+=ih(n.brakeRequest-n.pedal,n.brakeRequest>n.pedal?13:18,i),n.brake=n.pedal*U(.78,1,n.shoe);let u=.81-.038*n.tuck-.069*n.brake;if(n.race)return Ng(n,s,o,l,t,u,i);let h=ie(n.s|0,0,ft);if(n.recommendation=ye(Og[h],Og[h+1],n.s%1),!n.balance)return(.28*s+.72*n.steerIntent)*u;let d=Me(n.s+ie(.175*o,.8,3.8)),f=d.k*o*o/Is(.76,1-d.k*n.l),p=s*ie(.295*o,1.05,2.78),A=n.line*kr(s),m=n.sport?0:U(.6,5.4,-f*kr(s))*U(9,16,o)*U(0,1.32,A),g=Mc-.76*m-A;p*=1-.52*m;let w=ju(n);p*=U(0,1.15,g)*(1+.247*w-.125*n.check),n.lineV+=ih(p-n.lineV,s?34:25,i),n.line=ie(n.line+(n.lineV+1.18*(n.l-n.line))*i,-Mc,Mc);let y=kr(n.l)*l,v=U(2.37,3.46,rh(n.l)+Is(0,y)*.32),S=l+.064*(n.ay-f),_=1.9*(n.line-n.l)+3.65*(.91*n.lineV-S),E=kr(n.l)*v*(2.5+Is(0,y)*1.25),x=f*.83+_-E*.56;if(n.sport){n.carveInput+=ih(s-n.carveInput,s?18:1.6,i);let b=U(0,.69,kr(f)*n.carveInput),C=Me(n.s-ie(.3*o,.8,6.8)).k*kr(f),M=(1-b)*U(.0055,.016,sh(C,rh(d.k)))*U(4.5,12,o);x=ye(x,.05*(f+_)-.12*E,M)}return ie($_(x/t),-u,u)}function Wg(n,e){let t=kr(n.l),i=rh(n.l),s=t>0?3.783:3.85;if(n.margin=U(3.21,s,i),n.impact*=Qg(-e*5.1),n.recovery=Math.max(0,n.recovery-e),n.race&&n.railTime>0&&(n.railTime=Is(0,n.railTime+e*(i>s-.04?1:-2.3))),i<s)return;let r=j_(n.angle),o=Gg(n.angle),a=n.u*r-n.v*o,l=(n.u*o+n.v*r)*t;if(n.l=s*t,l<=0)return;let c=l*1.105,u=Is(0,a-.48*c-e*3.15),h=t*(l-c);if(n.u=Is(0,u*r+h*o),n.v=h*r-u*o,n.impact=Is(n.impact,l),n.turn=ie(n.turn-t*c*1.94,-2.36,2.36),n.recovery<.08&&(n.contacts++,n.recovery=.72),n.race&&(n.railTime||(n.railTime=e),n.railTime>.47))return Is(1.2,l);let d=n.sport?1-U(.24,.91,t*n.steerIntent):1;if(l>(n.race?2.85:n.balance?ye(2.42,3.55,d):2.42))return l;n.balance&&!n.race&&(n.line=t*1.1,n.lineV=-.3*t)}var Ko=-.22,Kg=.34,Pf=.202,tM=.23,Ff=-.4,Xg=n=>-.11*Math.sin(n)+.16*(1-Math.cos(n)),If=Kg-Ko+Xg(Ff);function Uf(){return{phase:"ready",t:0,planted:!0,z:Ko,lift:0,toe:0,blend:1,stroke:0,next:!1}}function Yg(n,e,t){if(!n.push){if(e.hand||e.check||e.air||e.brake||n.speed>4.18){n.wantKick=0;return}e.tuck&&n.speed<3.72?n.wantKick=.55:n.wantKick=Math.max(0,n.wantKick-t),!(!n.wantKick||n.shoe||n.brush||n.check>.025||n.hand>.02||n.open>.03||n.slideHold>.01||n.regrip>.19||n.held||n.slideQueue||n.margin>.25||Math.abs(n.roll)>.16||Math.abs(n.slideAngle)>.19)&&(n.push={...Uf(),phase:"prep",planted:!1,z:Pf,lift:.105,blend:0,followUp:!0,age:0},n.wantKick=0)}}function Lf(n){n.phase="drive",n.t=0,n.planted=!0,n.stroke++,n.next=!1,n.z=Ko,n.lift=0,n.toe=0}function qg(n,e,t,i){n.phase==="ready"&&Lf(n);let s=U(0,6,t),r=ye(1,i?.15+.53*s:.045+.055*s,n.blend);return n.phase==="prep"&&e.brake&&(n.cancel=!0),{steer:(e.steer||0)*r,tuck:e.tuck&&!e.brake&&n.phase!=="prep"&&n.blend<.14}}function Jg(n,e,t){return n.planted?.688*(n.stroke===1?U(0,.055,n.followUp?n.age:t):U(0,.16,n.t))*(1-U(.68,1,n.t))*(1-.28*U(3,6.8,e)):0}function jg(n,e,t){let i=n.push;if(n.fall){n.push=null;return}if(i.phase==="prep"){let c=i.t=ie(i.t+t*(i.cancel?-1.35:1)/.38,0,1),u=Math.sin(Math.PI*c)**2;i.z=ye(Pf,Ko,U(.05,.96,c))-.38*n.speed*(1-c)*c**12,i.toe=.085*u,i.lift=.105*(1-U(.34,.95,c))+.095*u,i.blend=U(.03,.81,c),c===1?Lf(i):!c&&i.cancel&&(n.push=null);return}if(i.planted){i.followUp&&(i.age+=t);let l=Math.max(0,n.u-tM*n.turn);if(i.t+=t*l/If,i.toe=Ff*U(.53,1,i.t),i.z=Ko+i.t*If-Xg(i.toe),i.t<1)return;t=(i.t-1)*If/Math.max(.01,l),i.phase="return",i.t=0,i.planted=!1,i.next=!!e&&n.speed<5.68&&i.stroke<6}let s=i.next?i.stroke===1?.32:.29:.4;i.t=ie(i.t+t/s,0,1);let r=i.t,o=Math.sin(Math.PI*r)**2,a=s*n.speed*(r*(1-r)**12-(i.next?(1-r)*r**12:0));i.z=ye(Kg,i.next?Ko:Pf,U(0,1,r))+a,i.toe=Ff*(1-U(.02,.55,r))+(i.next?.13*o:0),i.lift=i.next?.16*o:.105*U(.06,.68,r)+.1*o,i.next||(i.blend=1-U(.24,.95,r)),r===1&&(i.next?Lf(i):n.push=null)}function Zg(n,e,t,i){let s=Math.cos(n.angle),r=Math.sin(n.angle),o=n.u*s-n.v*r,a=n.u*r+n.v*s,c=6.3*(.92+.135*Math.sin(.014*n.s+n.time*.22)+.081*Math.sin(.055*n.s-n.time*.74))*Math.cos(t-.32),u=o-c,h=Math.hypot(u,a),d=n.balance&&!n.race?U(17.4,24.4,e):0,f=n.dragArea+.184*d;return .5*1.204/i*(n.dragArea*e*o-f*u*h)}var Nf=[12,432,975,1765,2649,3240],Xo=[[7.6,7.3,1.08],[428.3,10.1,.63],[972,3.8,.29],[1761,5.1,.41],[2645.6,4.2,.25],[3236.4,8.2,.91]],{abs:nM,min:$g,max:e1,sin:zr}=Math;function Or(n,e,t){let i=e1(0,$g(1,(t-n)/(e-n)));return i*i*(3-2*i)}function kf(n,e){let t=Or(-.21,.64,.52*zr(.092*n-2.66-.22*e)+.39*zr(.17*n+.45+.34*e)+.32*zr(.031*n)),i=.46*zr(1.71*n+1.61*e)+.33*zr(.61*n-3.11*e)+.21*zr(.31*n-.83*e),s=Or(1.48,3.55,-e+.87*t+.5*i),r=Or(2.42,3.81,e+.44*i),a=.24*Or(.19,.89,t+.38*i-.18*e)+(.42+.24*t)*s+.35*r,l=n-e*(.93+.29*zr(.051*n))-.31*i,c=1/0;for(let h=0;h<Nf.length;h++)c=$g(c,nM(l-Nf[h]));c*=1+.1*e+.17*i;let u=.72*(1-Or(.36,2.7,c))+.28*(1-Or(1.24,12,c));return e1(a,u*(1-.44*Or(-.7,3.6,e)))}var iM=Nf.map(n=>"abs(x-"+n+".0)").reduce((n,e)=>"min("+n+","+e+")"),t1=`
float dampRoad(float s,float l){
 float shade=smoothstep(-.21,.64,.52*sin(.092*s-2.66-.22*l)+.39*sin(.17*s+.45+.34*l)+.32*sin(.031*s));
 float ripple=.46*sin(1.71*s+1.61*l)+.33*sin(.61*s-3.11*l)+.21*sin(.31*s-.83*l);
 float bank=smoothstep(1.48,3.55,-l+.87*shade+.5*ripple);
 float verge=smoothstep(2.42,3.81,l+.44*ripple);
 float pools=smoothstep(.19,.89,shade+.38*ripple-.18*l);
 float film=.24*pools+(.42+.24*shade)*bank+.35*verge;
 float x=s-l*(.93+.29*sin(.051*s))-.31*ripple;
 float d=(${iM})*(1.+.10*l+.17*ripple);
 float flow=.72*(1.-smoothstep(.36,2.7,d))+.28*(1.-smoothstep(1.24,12.,d));
 return max(film,flow*(1.-.44*smoothstep(-.7,3.6,l)));
}
`;var{abs:sM,atan:Of,cos:rM,sin:oM,tan:aM,exp:cM,max:n1}=Math;function r1(){return{roll:[0,0],rate:[0,0],torque:[0,0],compression:[0,0],vertical:[0,0],loads:[.265,.265,.235,.235],pitch:0,drop:0,twist:0,heave:0}}function o1(n){return{roll:[...n.roll],rate:[...n.rate],torque:[...n.torque],compression:[...n.compression],loads:[...n.loads],pitch:n.pitch,drop:n.drop,twist:n.twist,heave:n.heave}}var oh=.222,zf=13.45,lM=.02,ah=n=>(52+445*n*n)*n;function i1(n,e,t,i){let s=n.roll[e],r=n.rate[e],o=t-ah(s)-(1.46+6*s*s)*r,a=r+i*o/lM;n.roll[e]=ie(s+a*i,-oh,oh),n.rate[e]=sM(n.roll[e])===oh?0:a}function s1(n,e,t,i,s){let r=Ln(Me(n),e),o=Ln(Me(n+t),e+i)+Ln(Me(n-t),e-i)-2*r;return ie(s*o,-.7,.7)}function Gf(n,e,t,i,s,r,o){let a=n.roll[e]/oh,l=t*(1+.14*s),c=ie(.01*(t*(1+.45*s)-i)+85e-5*a*a,-.00188,.00449);n.vertical[e]+=o*(4900*(c-n.compression[e])-104*n.vertical[e]),n.compression[e]=ie(n.compression[e]+o*n.vertical[e],-.002,.00475);let u=ie(ah(n.roll[e])/(.196*r*9.80665),-.43*l,.43*l);n.loads[2*e]=.5*l-u,n.loads[2*e+1]=.5*l+u}function a1(n,e){n.twist=n.roll[0]-n.roll[1],n.drop=.5*(n.compression[0]+n.compression[1]),n.heave=.5*(n.vertical[0]+n.vertical[1]),n.pitch=Of((n.compression[1]-n.compression[0])/e)}function c1(n,e,t,i,s,r){let o=n.trucks,a=rM(n.angle),l=oM(n.angle),c=n1(.1,n.speed),u=.48*(a*n.u-l*n.v)/c,h=.48*(l*n.u+a*n.v)/c,d=n.speed*n.speed/(.48*.48*e),f=s1(n.s+.5*i*a,n.l+.5*i*l,u,h,d),p=s1(n.s-.5*i*a,n.l-.5*i*l,u,h,d),A=aM(n.lean),m=ye(A,.55*n.side+.24*n.steerIntent,.72*n.slideHold),g=zf*m*(.81+.19*t),w=g*.61*(n.pressure-.53)+.113*n.leanRate+2.65*(n.steerIntent-A)*U(1.8,6,c);o.torque[0]=g+w+.8*f,o.torque[1]=g-w+.65*p;let y=100*o.twist+.96*(o.rate[0]-o.rate[1]);i1(o,0,o.torque[0]-y,r),i1(o,1,o.torque[1]+y,r),n.roll=.5*(o.roll[0]+o.roll[1]),n.rollRate=.5*(o.rate[0]+o.rate[1]);let v=t*(1+.062*n.regrip);Gf(o,0,v*n.pressure,.53,f,s,r),Gf(o,1,v*(1-n.pressure),.47,p,s,r),a1(o,i);let S=ah(o.roll[0]),_=ah(o.roll[1]),E=.5*(S+_)/zf,x=.11*(S-_)/zf,b=i*e/n1(13,n.speed*n.speed);n.deflect[0]=Of(ie(b*.672*(E+x),-.222,.222)),n.deflect[1]=-Of(ie(b*.328*(E-x),-.108,.108))}function l1(n,e,t){let i=n.trucks,s=n.fall.board,r=cM(-19*t);for(let o=0;o<2;o++){let a=s.roll+(o?-.5:.5)*i.twist*r;i.rate[o]=(a-i.roll[o])/t,i.roll[o]=a,i.torque[o]=0,Gf(i,o,.018,.5,0,78,t)}a1(i,e)}var{sin:Gr,cos:Qr,atan2:Hf,tan:iB,exp:f1,abs:Ps,hypot:bc,sqrt:u1,tanh:Vf,sign:uM}=Math,Jo=240,qo=1/Jo,ch=.65,Qf=.036,h1=9.80665,lh=78,hM=.196,dM=1.065,fM=.0128,p1={left:["ArrowLeft","KeyA"],right:["ArrowRight","KeyD"],tuck:["ArrowUp","KeyW"],air:["ShiftLeft","ShiftRight"],hand:["KeyF"],brake:["ArrowDown","KeyS"],check:["Space"],assist:["KeyB"],camera:["KeyC"],pause:["Escape","KeyP"],restart:["KeyR"],info:["KeyH"],audio:["KeyM"],grade:["KeyL"],replay:["KeyV"]},pM=Object.fromEntries(Object.entries(p1).flatMap(([n,e])=>e.map(t=>[t,n])));function m1(n,e){let t=new Set;function i(s){let r=pM[s.code];if(!(!r||s.type==="keydown"&&(s.metaKey||s.altKey||s.ctrlKey))&&(s.preventDefault(),!s.repeat))if(s.type==="keydown"){if(t.has(s.code))return;t.add(s.code),e(r)}else t.delete(s.code)}return n.addEventListener("keydown",i),n.addEventListener("keyup",i),n.addEventListener("blur",()=>t.clear()),()=>uh(t)}function uh(n){let e=t=>p1[t].some(i=>n.has(i));return{steer:Number(e("right"))-Number(e("left")),tuck:+e("tuck"),air:+e("air"),hand:+e("hand"),brake:+e("brake"),check:+e("check")}}function jo(n=!0){let e=Li;return{..._g(),s:e,balance:n,sport:!1,carveInput:0,push:null,l:1.11,line:1.11,lineV:0,brake:0,shoe:0,pedal:0,margin:0,impact:0,recovery:0,contacts:0,u:qu,v:0,turn:0,angle:0,roll:0,rollRate:0,lean:0,leanRate:0,race:!1,raceLever:0,grip:0,wash:0,brakeIn:null,cornerSpeed:null,trucks:r1(),wantKick:0,wet:ke,moisture:0,ax:0,ay:0,distance:0,slip:0,wheels:[0,0,0,0],time:0,step:0,pressure:.53,tuck:0,check:0,kick:1,settle:1,held:!1,side:-1,deflect:[0,0],edge:!1,done:!1,heading:Me(e).a,load:[.53,.47],slipAngles:[0,0],speed:qu,peak:qu,phase:0}}function g1(n=!0){return{...jo(n),u:0,speed:0,peak:0,pressure:.66,load:[.66,.34],push:Uf()}}function Yo(n,e,t,i){return ye(n,e,1-f1(-t*i))}function mM(n,e,t,i,s,r){let o=e+"Rate",a=n[e]-t;n[o]+=(-a*i*i-2*s*i*n[o])*r,n[e]+=n[o]*r}function d1(n,e,t,i,s,r,o,a=0){let l=Qr(t),c=Gr(t),u=n*l+e*c,h=-n*c+e*l,d=Hf(h,Math.max(1.55,u)),f=o?U(.028,.12,Ps(d)):U(.035,.22,Ps(d)),p=(o||dM)*(1-.14*a)*(1-.285*f)*(1-.53*s)*(1-r*.11),A=-i*(o?.0105:fM)*Vf(u*1.6),m=Vf(34*(1-.54*s)*d/p),g=-i*p*m;return{x:l*A-c*g,y:c*A+l*g,slip:d,across:h,along:u,used:Ps(m)}}function A1(n,e,t=qo){if(n.edge||n.done)return n;if(n.fall)return Sg(n,t,h1,Qf),l1(n,ch,t),n;Yg(n,e,t);let i=n.push;if(i?.phase==="ready"&&!e.tuck)return n;let s=i&&e.tuck&&!e.brake&&!e.hand&&!e.air&&!e.check,r=Me(n.s),o=ts(n.s),a=Qr(n.angle),l=Gr(n.angle),c=h1/u1(1+o*o+r.b*r.b),u=c*o,h=-c*(r.b-.0052*n.l),d=u*a+h*l,f=h*a-u*l,p=bc(n.u,n.v);i&&(e=qg(i,e,p,n.balance));let A=i?Jg(i,p,n.time+.5*t):0;e=Mg(n,e,t),n.race&&(n.dragArea+=ye(.035,-.05,n.tuck)*(1-n.air)*(1-n.reach)),i&&(n.dragArea+=.13*i.blend),e.check&&!n.held&&(n.side=n.puck>.2?n.handSide:uM(e.steer||Me(n.s+3).k||n.turn||-1),n.kick=0),!e.check&&n.held&&(n.settle=0),n.settle+=t,n.held=!!e.check;let m=e.sustain?U(.205,.375,n.kick)*U(2.6,6,p):0;n.slideHold=Yo(n.slideHold,m,m>n.slideHold?20:13,t),!m&&n.slideHold<15e-5&&(n.slideHold=0);let g=e.check&&n.kick<.5&&p>3?1:m;n.check=Yo(n.check,g,e.check?8:8.1,t),n.kick+=t;let w=Vg(n,e,c,t);mM(n,"lean",w,38,.91,t);let y=ie(.53+.092*n.tuck+.154*n.check+.068*n.puck+.034*n.air+.172*n.shoe-.039*n.ax/c+(i?.blend||0)*.13,.4,.765);n.pressure=Yo(n.pressure,y,9,t);let v=U(3.22,3.8,Ps(n.l)),S=ch*(1-n.pressure),_=ch*n.pressure,E=.39*n.brake,x=Wo(n),b=(.105-.057*x)*n.puck,C=1-E-b-A;c1(n,c,C,ch,lh,t);let[M,B]=n.deflect,I=n.trucks.loads,P=c*(I[0]+I[1]),F=c*(I[2]+I[3]),N=n.race?(.86+.159*x*(1-n.check))*(1-.09*n.wash*(1-.67*x)):0,D=n.wet&&(n.race||!n.balance),k=D?kf(n.s+S*a,n.l+S*l):0,O=D?kf(n.s-_*a,n.l-_*l):0;n.moisture=n.pressure*k+(1-n.pressure)*O;let V=d1(n.u,n.v+S*n.turn,M,P,.21*n.check,v,N,k),H=d1(n.u,n.v-_*n.turn,B,F,.68*n.check,v,N,O);(n.check>.03||n.slideHold>0)&&Cg(n,V,H,P,F,S,_,k,O,v),n.race&&kg(n,V,H,t),n.load=[n.pressure,1-n.pressure],n.slipAngles=[V.slip,H.slip];let ee=.5*1.204*n.dragArea/lh,te=5.8/lh,$=S*V.y-_*H.y,oe=Hf(-n.v,Math.max(1.8,n.u)),K=n.side*(n.u*l+n.v*a),q=n.side*n.l+.26*K+.076*Math.max(K,0)**2,J=n.check>1e-5?Me(n.s+p*.28).k*p*p:0,me=U(10,23,p),de=U(3,8,Ps(J))*U(12,17,p),he=ye(1,.84,me)*ye(1,.58,de),Ee=1-U(1.51,3.54,q),Ie=(n.race?he:n.balance?he*Ee:1)*(n.kick>.345?f1((.345-n.kick)*9):1)*n.check*n.side*(.355+.14*n.puck)*U(3,7,p),Pe=n.steerIntent*n.side,Xe=.83+.185*n.puck+Pe*(Pe>0?.19:.43),ut=ye(Ie,n.side*Xe,n.slideHold),et=U(15e-5,.001,n.slideHold),ht=Math.max(et,n.race?zg(n,oe):0,U(.006,.22,n.check)*U(2,5,p),.88*U(.05,.21,Ps(oe))),xt=(n.u*(V.y+H.y+f)-n.v*(V.x+H.x+d))/Math.max(5,p*p),nt=n.turn-ye(n.ay/Math.max(5,p),xt,et),Oe=ye(.98,e.sustain?1.26:1.55,et),X=ie((ut-oe)*10.21-nt*Oe,-2.26,2.26)*ht,Bt=($+X+Tg(n)-.063*n.turn)/te,lt=.944*E,R=lt>0&&p<.55?lt*(1-U(.1,.55,p)):0,T=(lt-R+.246*b)*c*Vf(p*2.08)/Math.max(.35,p),G=V.x+H.x+d-(ee*p+T)*n.u-v*1.45*U(.8,5,p),Q=V.y+H.y+f-(ee*p+T)*n.v;A&&(G+=.91*A*c);let Y=Zg(n,p,r.a,lh);G+=Y*a,Q-=Y*l;let ce=t*(n.turn+.5*t*Bt);n.turn=ie(n.turn+t*Bt,-3.4,3.4);let pe=n.u+G*t,j=n.v+Q*t;if(R>0){let W=bc(pe,j),_e=R*c*t,le=W>_e?1-_e/W:0;pe*=le,j*=le,G=(pe-n.u)/t,Q=(j-n.v)/t}n.u=Math.max(0,pe*Qr(ce)+j*Gr(ce)),n.v=j*Qr(ce)-pe*Gr(ce);let ne=Qr(n.angle+ce),ue=Gr(n.angle+ce),we=n.u*ne-n.v*ue,xe=t*we/(Math.max(.63,1-r.k*n.l)*u1(1+o*o));n.l+=t*(n.u*ue+n.v*ne),n.s+=xe,n.heading+=ce,n.angle=n.heading-Me(n.s).a;let ve=Wg(n,t);n.done=!ve&&n.s>=ft;let Be=et*U(.026,.29,Ps(oe)),Le=ye(G,G*Qr(oe)-Q*Gr(oe),Be),He=ye(Q,Q*Qr(oe)+G*Gr(oe),Be);n.ax=Yo(n.ax,Le,9,t),n.ay=Yo(n.ay,He,11,t),n.slip=Yo(n.slip,Math.max(Ps(V.across),Ps(H.across)),22,t),n.speed=bc(n.u,n.v),n.peak=Math.max(n.peak,n.speed),n.distance+=t*n.speed,n.step++,n.time=n.step*qo,n.slideAngle=n.speed>.15?Hf(-n.v,n.u):0,ve&&bg(n,ve),i&&jg(n,s,t),Ef(n,t),n.phase+=t*(.41+.034*n.speed+.048*n.slip);for(let W=0;W<4;W++)n.wheels[W]+=(W<2?V.along:H.along)*t/Qf+(W%2?-.5:.5)*hM*ce/Qf;return n}function x1(n){return{t:n.time,s:n.s,l:n.l,heading:n.heading,v:n.speed,peak:n.peak,travel:n.distance,slip:n.slip,push:n.push?{...n.push}:null,slideHold:n.slideHold,slideAngle:n.slideAngle,trucks:o1(n.trucks),rollRate:n.rollRate,moisture:n.moisture,race:n.race,recommendation:n.recommendation,grip:n.grip,wash:n.wash,cornerSpeed:n.cornerSpeed,brakeIn:n.brakeIn,roll:n.roll,lean:n.lean,spin:n.turn,air:n.air,fill:n.inflation,reach:n.reach,handSide:n.handSide,puck:n.puck,fall:n.fall?.time||0,touch:n.fall?.touch||0,hit:n.impact,separation:n.fall?bc(n.s-n.fall.board.s,n.l-n.fall.board.l):0,deckSpeed:n.fall?bc(n.fall.board.x,n.fall.board.z):n.speed,dragArea:n.dragArea,brake:n.brake,shoe:n.shoe,contacts:n.contacts,balance:n.balance,sport:n.sport,margin:n.margin,tuck:n.tuck,check:n.check,edge:n.edge,done:n.done}}function v1(){let n=[];return{clear(){n.length=0},save(e){e.step%(Jo/2)||e.s<35||e.fall||e.edge||e.done||e.recovery||e.speed<4||e.hand>.01||e.check>.01||e.shoe>.05||e.air>.15||e.slip>.8||Math.abs(e.l)>2.57||e.push||e.brush||e.slideQueue||e.held||e.checkArmed||e.release>0||e.slideHold>.01||e.regrip>.17||Math.abs(e.angle+Math.atan2(e.v,e.u))>.108||(n.push(structuredClone(e)),n.length>36&&n.shift())},before(e){let t=e.fall?.startS??e.s,i=Math.max(43,Math.min(89,3.8*(e.fall?.velocity??e.speed)));for(let s=n.length-1;s>=0;s--){let r=n[s];if(r.s<t-i&&e.time-r.time>2.65)return r}return null},rewind(e){let t=this.before(e);return t?(n.length=n.indexOf(t)+1,structuredClone(t)):null}}}var gM=[{start:2692,release:2785,end:2809,side:1,key:"D",name:"\u041F\u0440\u0430\u0432\u0430\u044F \u0434\u0443\u0433\u0430"},{start:2847,release:2946,end:2970,side:-1,key:"A",name:"\u041B\u0435\u0432\u0430\u044F \u0434\u0443\u0433\u0430"}];function y1(n=!1){return b1({...gM[Number(n)],speed:80})}function w1(){return b1({start:2118,side:1,key:"D",name:"\u0421\u043A\u043E\u0440\u043E\u0441\u0442\u043D\u0430\u044F \u0441\u0432\u044F\u0437\u043A\u0430",speed:115,fast:!0,gates:[2209,2317,2430],end:2460})}function _1(n,e){let[t,i,s]=n.gates;return e<t?"D":e<i?"A":e<s?"D":""}function M1(n){let{s:e,speed:t,l:i}=n,s=t*3.6;if(!n.race||e>=466||n.fall||n.push||n.contacts)return null;if(e<90)return s<51.5&&e<45?"\u041D\u0430 52 \u043A\u043C/\u0447  \xB7  D \u2192":s<63.5&&e<68?"\u0414\u0435\u0440\u0436\u0438\u0442\u0435 D \u2192":"\u041E\u0442\u043F\u0443\u0441\u0442\u0438\u0442\u0435 D";if(e<113)return null;let r=s<88?152:146-ie(5.5*(i+.36),-3,4);if(e<r)return"\u0413\u043E\u0442\u043E\u0432\u044C\u0442\u0435\u0441\u044C  \xB7  \u2190 A";let o=n.brakeIn!=null&&n.brakeIn<.5&&t>n.cornerSpeed+.28,a=374+ie(3*(i-.6),-2,5);if(e<a){if(e>=270&&(o||n.brakeRequest&&s>66)){if(n.brakeRequest)return"\u0414\u0435\u0440\u0436\u0438\u0442\u0435 S  \xB7  \u0437\u0430\u0442\u0435\u043C D";let l="S \u0434\u043E "+Math.floor(n.cornerSpeed*3.6)+" \u043A\u043C/\u0447";return e<328?"\u041E\u0442\u043F\u0443\u0441\u0442\u0438\u0442\u0435 A  \xB7  "+l:l}return e<272+32*ie((s-96)/12,0,1)?"\u0414\u0435\u0440\u0436\u0438\u0442\u0435 \u2190 A":e<328?"\u041E\u0442\u043F\u0443\u0441\u0442\u0438\u0442\u0435 A":s>77?null:"\u0413\u043E\u0442\u043E\u0432\u044C\u0442\u0435\u0441\u044C  \xB7  D \u2192"}return o&&(s>81||e>=425&&n.cornerSpeed*3.6<70)?null:e<ie(444-6.5*i,426,450)?n.brakeRequest?"\u041E\u0442\u043F\u0443\u0441\u0442\u0438\u0442\u0435 S  \xB7  D \u2192":"\u0414\u0435\u0440\u0436\u0438\u0442\u0435 D \u2192":"\u041E\u0442\u043F\u0443\u0441\u0442\u0438\u0442\u0435 D"}function b1(n){let e={...n,armed:!0,first:null,measure:null,previous:null,glove:!1,slide:!1,turns:0};return e.startingState=()=>{let t=jo(),i=Me(n.start).a;return t.s=n.start,t.heading=i,t.l=t.line=0,t.speed=t.u=t.peak=n.speed/3.6,t.tuck=1,e.measure&&(e.previous=e.measure),e.armed=!0,e.first=null,e.measure=null,e.glove=e.slide=!1,e.turns=0,e.rapid=0,t},e.tick=t=>{if(t.puck>.4&&(e.glove=!0),t.check>.28&&(e.slide=!0),Math.abs(t.steerIntent)>.1&&(e.turns|=t.steerIntent>0?1:2),(t.fall||t.contacts)&&e.first===null&&(e.first=t.s),n.fast){if(!t.fall&&t.speed*3.6>=100&&e.rapid++,t.s>=n.end&&!t.fall){let i=t.time.toFixed(2).replace(".",",")+" \u0441  \xB7  \u0412\u044B\u0448\u0435 100 \u043A\u043C/\u0447 "+(e.rapid/Jo).toFixed(1).replace(".",",")+" \u0441";e.measure={text:(e.first!=null?"\u041A\u0430\u0441\u0430\u043D\u0438\u0435  \xB7  ":"")+i,speed:t.speed*3.6}}}else if(t.step===Math.round(1.1*Jo)&&!t.fall){let i=t.heading+Math.atan2(t.v,t.u),s=n.side*(i-Me(n.start).a)*180/Math.PI,o=([["","D","A","A/D"][e.turns],e.glove&&"F",e.slide&&"\u043F\u0440\u043E\u0431\u0435\u043B"].filter(Boolean).join(" + ")||"\u041F\u0440\u044F\u043C\u043E")+"  \xB7  "+s.toFixed(1).replace(".",",")+"\xB0  \xB7  "+(t.speed*3.6).toFixed(1).replace(".",",")+" \u043A\u043C/\u0447";e.measure={angle:s,speed:t.speed*3.6,text:o}}!t.fall&&(t.s>=n.end||t.time>=22)&&(t.done=!0)},e}var S1=[[0,[],0],[8,["KeyW"],0],[48,["ArrowRight","Space"],0],[96,["Space"],0],[108,["ArrowRight","KeyW"],0],[136,["KeyW"],0],[180,["KeyW"],1],[188,["ShiftLeft"],1],[236,["KeyW"],1],[264,["ArrowLeft","KeyW"],1],[284,["ArrowLeft","KeyF"],1],[328,["ArrowLeft","KeyW"],1],[376,["ArrowLeft","KeyW"],2],[436,["KeyW"],2],[468,["KeyS"],2],[508,["KeyW"],0],[540,["ArrowRight","KeyW"],0],[560,["ArrowRight","KeyF"],0],[620,["ArrowRight","KeyW"],0],[668,["KeyW"],0],[720,["KeyW"],1],[744,["ArrowLeft","KeyW"],1],[776,["ArrowLeft","KeyF"],1],[832,["ArrowLeft","KeyW"],1],[900,["KeyW"],1],[912,["ShiftLeft"],1],[968,["KeyW"],1],[1008,["ArrowRight","KeyW"],2],[1060,["ArrowRight","KeyF"],2],[1120,["ArrowRight","KeyW"],2],[1160,["KeyW"],2],[1172,["KeyW"],0],[1188,["ArrowLeft","KeyW"],0],[1212,["KeyW"],0],[1304,["KeyW"],3],[1472,["KeyW"],1],[1484,["ArrowRight","KeyW"],1],[1520,["KeyW"],1],[1652,["ArrowLeft","KeyF"],1],[1664,["ArrowLeft","KeyF","Space"],1],[1688,["KeyF","Space"],1],[1728,["KeyF"],1],[1760,["ArrowLeft","KeyW"],1],[1780,["ArrowLeft","KeyW"],2],[1912,["KeyW"],2],[2012,["KeyW"],0],[2036,["ArrowRight","KeyW"],0],[2140,["ArrowRight","KeyF"],0],[2172,["ShiftLeft"],0],[2232,["ArrowRight","KeyW"],0],[2244,["ArrowRight","KeyW"],1],[2248,["KeyW"],1],[2280,["KeyS"],1],[2312,["KeyW"],1],[2348,["ArrowLeft","KeyW"],1],[2368,["ArrowLeft"],1],[2396,["ArrowLeft","KeyF"],1],[2476,["ArrowLeft"],1],[2504,["ArrowLeft"],0],[2524,["ArrowLeft","KeyW"],0],[2540,["KeyW"],0],[2624,["ArrowRight","KeyW"],0],[2636,["ArrowRight","KeyF"],0],[2696,["ArrowRight","KeyW"],0],[2792,["KeyW"],0],[2828,["ShiftLeft"],0],[2876,["KeyW"],0],[2896,["ArrowLeft","KeyW"],0],[2920,["ArrowLeft","KeyW"],2],[2924,["ArrowLeft","KeyF"],2],[2980,["ArrowLeft","KeyW"],2],[3068,["KeyW"],2],[3124,["ArrowRight","KeyW"],2],[3136,["ArrowRight","KeyW"],1],[3200,["KeyW"],1],[3248,["ArrowLeft","KeyW"],1],[3320,["KeyW"],0],[3372,["ArrowRight","KeyW"],0],[3408,["KeyW"],0],[3484,["ArrowLeft","KeyW"],0],[3516,["KeyW"],0],[3536,["KeyW"],1],[3620,["ArrowRight","KeyW"],1],[3660,["KeyW"],1],[3696,["KeyW"],2],[3768,["ArrowLeft","KeyW"],2],[3808,["KeyW"],2],[3948,["KeyW"],0],[4040,["ArrowRight","KeyF"],0],[4056,["ArrowRight","KeyF","Space"],0],[4092,["KeyF","Space"],0],[4108,["ArrowLeft","KeyF","Space"],0],[4116,["KeyF"],0],[4156,["ArrowRight","KeyW"],0],[4292,["ArrowRight","KeyW"],1],[4328,["KeyW"],1],[4432,["ArrowLeft","KeyW"],1],[4456,["ArrowLeft","KeyF"],1],[4520,["ArrowLeft","KeyF"],2],[4544,["ArrowLeft","KeyW"],2],[4640,["KeyW"],2],[4664,["KeyW"],1],[4744,["ArrowRight","KeyW"],1],[4828,["ArrowRight","KeyF"],1],[4880,["ArrowRight","KeyF"],0],[4884,["ArrowRight","KeyW"],0],[4948,["KeyW"],0],[5e3,["KeyW"],1],[5056,["ArrowLeft","Space"],1],[5100,["Space"],1],[5112,["KeyW"],1],[5176,["ArrowLeft","KeyW"],1],[5188,["ArrowLeft","KeyW"],2],[5244,["KeyW"],2],[5316,["ArrowRight","KeyW"],2],[5348,["ArrowRight","KeyW"],0],[5500,["KeyW"],0],[5548,["KeyW"],1],[5604,["ArrowLeft","KeyW"],1],[5640,["KeyW"],1],[5668,["ArrowLeft","KeyW"],1],[5696,["ArrowLeft","KeyW"],0],[5752,["KeyW"],0],[5944,["KeyW"],3],[6120,["ArrowRight","KeyW"],0],[6176,["KeyW"],0],[6244,["KeyW"],2],[6276,["ArrowLeft","KeyW"],2],[6296,["KeyS"],2],[6332,["KeyW"],2],[6340,["KeyW"],0]];var E1=[[0,["KeyW"],0],[1260,["KeyD","KeyW"],0],[1560,["KeyW"],0],[2160,["KeyW"],1],[2460,["KeyA","KeyW"],1],[3180,["KeyA","KeyW"],2],[3780,["KeyS"],2],[4020,["KeyW"],0],[4320,["KeyD","KeyW","KeyF","Space"],0],[4680,["KeyD","KeyW","KeyF"],0],[4800,["KeyD","KeyW"],0],[5160,["KeyW"],0],[5340,["KeyW"],1],[5520,["KeyS"],1],[5700,["KeyW"],1],[5760,["KeyA","KeyW"],1],[6540,["KeyA","KeyS"],1],[6660,["KeyA","KeyW"],1],[6960,["KeyW"],1],[7200,["KeyW"],2],[7740,["KeyD","KeyW"],2],[7980,["KeyW"],2],[8100,["KeyD","KeyW"],2],[8820,["KeyW"],2],[9e3,["KeyW"],3],[9120,["KeyA","KeyW"],3],[9720,["KeyW"],3],[9780,["KeyD","KeyW"],3],[10380,["KeyD","KeyW"],0],[10560,["KeyW"],0],[10680,["KeyA","KeyW"],0],[10980,["KeyW"],0],[11160,["KeyD","KeyW"],0],[11520,["KeyD","KeyW"],1],[11580,["KeyW"],1],[12e3,["KeyA","KeyW","Space"],1],[12360,["KeyA","KeyW"],1],[12780,["KeyA","KeyW"],2],[12900,["KeyW"],2],[13140,["KeyS"],2],[13500,["KeyW"],2],[13560,["KeyD","KeyW"],2],[13980,["KeyD","KeyW"],0],[14820,["KeyW"],0],[15180,["KeyS"],0],[15420,["KeyW"],0],[15480,["KeyA","KeyW"],0],[16080,["KeyA","KeyW"],1],[16680,["KeyW"],1],[17220,["KeyD","KeyW"],1],[18180,["KeyD","KeyW"],2],[18300,["KeyW"],2],[18960,["KeyA","KeyW"],2],[19500,["KeyW"],2],[19560,["KeyA","KeyW"],2],[19740,["KeyA","KeyW"],0],[20160,["KeyW"],0],[20520,["KeyD","KeyW"],0],[21180,["KeyW"],0],[21360,["KeyA","KeyW"],0],[21420,["KeyA","KeyW"],1],[22020,["KeyW"],1],[22140,["KeyD","KeyW"],1],[22740,["KeyW"],1],[22800,["KeyW"],3],[22920,["KeyA","KeyW"],3],[23460,["KeyW"],3],[23700,["KeyD","KeyW"],3],[24180,["KeyD","KeyW"],2],[24360,["KeyW"],2],[24660,["KeyA","KeyW"],2],[25440,["KeyA","KeyW"],0],[25680,["KeyA","KeyS"],0],[25860,["KeyS"],0],[26100,["KeyW"],0],[26400,["KeyD","KeyW","Space"],0],[26760,["KeyD","KeyW"],0],[27600,["KeyW"],0],[27720,["KeyW"],1],[28320,["KeyA","KeyW","KeyF","Space"],1],[28680,["KeyW","KeyF"],1],[28800,["KeyA","KeyW"],1],[29100,["KeyW"],1],[29280,["KeyA","KeyW"],1],[29700,["KeyW"],1],[30060,["KeyW"],2],[30660,["KeyD","KeyW"],2],[31080,["KeyW"],2],[31260,["KeyD","KeyW"],2],[31680,["KeyW"],2],[31800,["KeyW"],0],[31920,["KeyD","KeyW"],0],[32220,["KeyW"],0],[32640,["KeyS"],0],[32940,["KeyW"],0],[33060,["KeyA","KeyW","KeyF"],0],[33360,["KeyA","KeyW"],0],[33780,["KeyA","KeyW"],1],[34020,["KeyW"],1],[34320,["KeyS"],1],[34500,["KeyW"],1],[34620,["KeyD","KeyW"],1],[35760,["KeyW"],1],[36240,["KeyW"],0],[36720,["KeyA","KeyW"],0],[37140,["KeyW"],0],[37320,["KeyA","KeyW"],0],[37980,["KeyW"],0],[38340,["KeyD","KeyW"],0],[38520,["KeyD","KeyW"],2],[39120,["KeyW"],2],[39420,["KeyA","KeyW"],2],[40020,["KeyW"],2],[40080,["KeyW"],3],[40200,["KeyD","KeyW"],3],[40980,["KeyW"],3],[41040,["KeyA","KeyW"],3],[41340,["KeyA","KeyW"],0],[41760,["KeyW"],0],[41940,["KeyD","KeyW"],0],[42420,["KeyW"],0]];var AM=[[0,[],0],[10,["ArrowLeft","KeyF"],0],[46,[],0],[49,["ShiftLeft"],1],[91,[],1],[105,["KeyF","ArrowRight","Space"],2],[127,["KeyF","ArrowRight"],2],[142,["ArrowRight"],2],[156,["KeyS"],0],[184,[],0],[190,["KeyW"],0],[289,["ArrowLeft","KeyW"],0],[298,["ArrowLeft","KeyF","Space"],0],[361,["ArrowLeft","KeyF"],0],[370,["ArrowLeft"],0],[388,["ArrowLeft"],1],[397,["KeyW"],1],[478,["ArrowRight","KeyW"],1],[514,["ArrowRight","KeyF"],1],[604,["ArrowRight","KeyW"],1],[667,["KeyW"],1],[712,["KeyW"],2],[739,["ArrowLeft","KeyW"],2],[766,["ArrowLeft"],2],[793,["ArrowLeft","KeyF"],2],[901,["ArrowLeft"],0],[928,["ArrowLeft","KeyW"],0],[946,["KeyW"],0],[1036,["ArrowRight","KeyW"],0],[1225,["KeyW"],0],[1306,["ArrowLeft","KeyW"],0],[1351,["ArrowLeft","KeyW"],1],[1369,["ShiftLeft","ArrowLeft"],1],[1405,["KeyW"],1],[1540,["ArrowLeft","KeyW"],1],[1639,["KeyW"],1],[1666,["KeyW"],2],[1747,["KeyS"],2],[1783,["ArrowRight","KeyW"],2],[1792,["ArrowRight","KeyF"],2],[1873,["ArrowRight","KeyW"],2],[1909,["KeyW"],2],[1999,["ArrowLeft","KeyW"],2],[2098,["ArrowLeft","KeyW"],0],[2107,["KeyW"],0],[2206,["ShiftLeft"],0],[2251,["KeyW"],0],[2260,["ArrowRight","KeyW"],0],[2395,["KeyW"],1],[2440,["KeyS"],1],[2449,["ArrowLeft","KeyS"],1],[2467,["ArrowLeft","KeyW"],1],[2485,["ArrowLeft","KeyF"],1],[2548,["ArrowLeft","KeyW"],1],[2629,["KeyW"],1],[2683,["KeyW"],2],[2692,["ArrowRight","KeyW"],2],[2872,["KeyW"],2],[2881,["ShiftRight"],2],[2917,["KeyW"],2],[2935,["ArrowLeft","KeyS"],2],[2944,["ArrowLeft","KeyF","Space"],2],[2971,["ArrowLeft","KeyF"],2],[3043,["KeyW"],0],[3133,["ArrowRight","KeyW"],0],[3241,["KeyW"],0],[3295,["KeyW"],1],[3358,["ArrowLeft","KeyW"],1],[3412,["ArrowLeft","KeyF"],1],[3439,["ArrowLeft","KeyW"],1],[3484,["KeyW"],1],[3547,["KeyW"],2],[3565,["ArrowRight","KeyW"],2],[3682,["KeyW"],2],[3871,["KeyW"],0],[4132,["KeyW"],1],[4195,["ArrowRight","KeyW"],1],[4231,["ArrowRight","ShiftRight"],1],[4276,["ArrowRight","KeyW"],1],[4312,["KeyW"],1],[4375,["KeyS"],1],[4420,["ArrowLeft","KeyW"],1],[4456,["ArrowLeft","KeyW"],2],[4483,["ArrowLeft","KeyF"],2],[4573,["ArrowLeft","KeyW"],2],[4600,["KeyW"],2],[4663,["ArrowRight","KeyW"],2],[4681,["ArrowRight","Space"],2],[4717,["ArrowRight","KeyW"],2],[4960,["ArrowRight","KeyW"],0],[4996,["KeyW"],0],[5059,["ShiftLeft"],0],[5131,["ArrowLeft","KeyW"],0],[5149,["ArrowLeft"],0],[5248,["ArrowLeft","KeyF"],0],[5293,["ArrowLeft","KeyF"],1],[5311,["ArrowLeft","KeyW"],1],[5320,["KeyW"],1],[5401,["ArrowRight","KeyW"],1],[5419,["ArrowRight","KeyF"],1],[5509,["ArrowRight","KeyW"],1],[5545,["KeyW"],1],[5617,["ArrowLeft","KeyW"],1],[5644,["ArrowLeft","KeyW"],2],[5743,["KeyW"],2],[5797,["KeyW"],0],[5887,["ArrowRight","KeyW"],0]],xM=(De?S1:AM).map(([n,e,t])=>({at:n*8,keys:uh(new Set(e)),view:t})),T1=De?E1.map(([n,e,t])=>({at:n,keys:uh(new Set(e)),view:t})):null;function C1(n=!1){let e=!!(n&&T1),t=e?T1:xM,i=0;return{autoCamera:!0,fast:e,get input(){return t[i].keys},sample(s){for(t[i].at>s&&(i=0);t[i+1]&&t[i+1].at<=s;)i++;return t[i]}}}var at=(n,e=0,t=1)=>Math.min(t,Math.max(e,n)),vM=(n,e,t)=>n+(e-n)*t;function yM(n){let e=at(n.v/26.6),t=at(n.v/11,.1,2.45),i=at((n.v-25)/9),s=at(Math.abs(n.lean)/.57),r=at((n.slip-.36)/3.48),o=at(n.tuck),a=at(n.air||0),l=at(n.fill??a,0,1.22),c=at(n.puck||0),u=at(n.brake||0),h=n.fall||0,d=at((h-.17)/.23),f=n.s||0,p=n.l||0,A=.95+.074*Math.sin(f*.37)+.067*Math.sin(f*.84+(n.t||0)*2.1),m=at((1.26*e**1.66*(1-.16*o)+.51*a*(.2+.8*e)+.072*s)*A,0,1.52),g=.94+.055*Math.sin(.82*f)+.06*Math.sin(2.07*f+3.4*p)+.19*at((Math.abs(p)-3.18)/.5),w=at(1-.47*u-.12*c-.71*d),y=at((n.margin||0)*.86),v=at(((n.grip||0)-.62)/.38)*at(n.v/10)*(1-d),S=at(n.wash||0)*(1-d),_=at(n.slideHold||0)*(1-d),E=Math.abs(n.slideAngle||0),x=at(Math.sin(E)*n.v/17),b=_*at(x*1.6)*at(n.v/6),C=1-_*(1-Math.max(.25,Math.cos(E))),M=n.trucks,B=M?at(M.loads[1]+M.loads[3]-M.loads[0]-M.loads[2],-.29,.29):0,I=at(Math.abs(B)*3.9)*at(n.v/8)*(1-d),P=at(Math.abs(n.rollRate||0)*.62)*at(n.v/8)*(1-d),F=M?at(M.drop*112+M.heave*1.35,-.11,.125)*(1-d):0,N=d*at(n.v/5),D=h?at((n.deckSpeed??n.v)/11)/(1+.21*(n.separation||0)):0;return{roll:(.32+.74*e+.048*i)*g*(1+F)*(1-.19*r)*(1-.56*b)*w*at(n.v/2.5)*(1-d)+.49*D*d,pitch:at(.56+.437*vM((t+.32*i)*C,at((n.deckSpeed??n.v)/11,.1,2.45),d)-.046*I,.65,1.8),curve:(.056+.39*s**1.35+.34*v+.097*I+.081*P)*(.44+.51*e)*w*at(n.v/2.5),air:(.21+.84*m)*(1-.38*d),down:o,windPan:at(-.23*n.lean+.075*Math.sin((n.t||0)*3.11)+.04*p,-.37,.37),windTone:1800+m*7600-540*o+2100*i,windRate:.83+.27*(.21+.84*m)*(1-.38*d)+.132*i,cloth:(.19+e*.66+s*.17+.098*a+.18*l)*(1-o*.62)*(1-.51*d),stream:at(.38*a+.62*l-.056,0,1.05)*at(n.v/9.3)*(1-d),pad:(c*.76+.36*y)*(1-d)*at(n.v/8),sole:at(u*(1-d)+.73*N)*at(n.v/3),hand:c*(1-d),sliding:d,grit:Math.max(r,.105*v**2+.57*S)*(1-.21*c-.71*d)*(1-.385*b),scrubGain:b*(.49+.51*x)*g*(1-.22*c),scrubPitch:.86+.42*x+.13*(g-.96),scrubRate:b*(.22*x+.16*(g-.96)-.17),scrub:S,tone:5900+8100*e-3e3*o,pan:at(n.pan+.48*B,-.85,.85),dist:at(2.91/n.dist,.72,1.13)}}function wM(n,e,t,i,s){let r=e.sampleRate,o=Math.floor(t*r),a=Math.min(Math.floor(i*r),e.length),l=Math.floor(s*r),c=a-o-l;if(c<2*l)throw Error("Insufficient loop material");let u=n.createBuffer(e.numberOfChannels,c,r);for(let h=0;h<e.numberOfChannels;h++){let d=e.getChannelData(h),f=u.getChannelData(h);f.set(d.subarray(o+l,a));for(let p=0;p<l;p++){let A=.5*Math.PI*p/l;f[c-l+p]=d[a-l+p]*Math.cos(A)+d[o+p]*Math.sin(A)}}return u}async function _M(n,e){let t={};for(let[i,s]of Object.entries(e)){if(i==="alpine"&&!De||i==="cascade"&&!ke)continue;let r=await fetch(s);if(!r.ok)throw Error("Sound load: "+i);t[i]=await n.decodeAudioData(await r.arrayBuffer())}return t}function Lt(n,e,t,i=.05){n.setTargetAtTime(e,t,i)}function MM(n,e,t){let i=n.createGain(),s=n.createGain(),r=n.createDynamicsCompressor(),o=n.createStereoPanner(),a=n.createBiquadFilter();a.type="lowpass",a.Q.value=.47,a.frequency.value=8700;let l=n.createBiquadFilter();l.type="highpass",l.frequency.value=51,l.Q.value=.52,r.threshold.value=-7,r.knee.value=6,r.ratio.value=5,r.attack.value=.002,r.release.value=.15,i.gain.value=0,i.gain.setValueAtTime(0,t),s.connect(a).connect(o).connect(i),i.connect(l).connect(r).connect(n.destination);let c={};function u(I,P,F,N,D=s,k=I){let O=wM(n,e[k],P,F,N),V=n.createBufferSource(),H=n.createGain();V.buffer=O,V.loop=!0,V.loopStart=0,V.loopEnd=O.duration,V.connect(H).connect(D),H.gain.value=0,V.start(t),c[I]={source:V,gain:H.gain,rate:V.playbackRate}}u("rolling",.45,14.4,.74),u("carve",.6,11.9,.61);let h=n.createBiquadFilter(),d=n.createStereoPanner();h.type="lowpass",h.frequency.value=3500,h.Q.value=.47,h.connect(d).connect(i),u("air",.45,20.8,1.15,h),e.alpine&&u("alpine",.12,17.92,1.61,i);let f,p;e.cascade&&(f=n.createStereoPanner(),p=n.createBiquadFilter(),p.type="lowpass",p.Q.value=.58,p.connect(f).connect(i),u("cascade",.044,11.86,.665,p)),u("shirt",.37,18.6,.68,o),u("skid",.098,.574,.068);let A=n.createBiquadFilter();A.type="highpass",A.frequency.value=740,A.Q.value=.74,A.connect(s),u("scrape",3.31,13.2,.61,A,"rolling");let m=n.createStereoPanner(),g=n.createBiquadFilter();g.type="highpass",g.frequency.value=1630,g.Q.value=.49;let w=n.createBiquadFilter();w.type="lowpass",w.frequency.value=1270,w.Q.value=.58,w.connect(s),g.connect(m).connect(i),u("sole",1.53,7.83,.56,w,"carve"),u("puck",3.3,10.15,.62,g,"rolling"),e.contact&&u("flags",2.08,7.95,.43,o,"contact");let y=!1,v=0,S=0,_=-1,E=-1,x=null;function b(I,P,F,N,D,k,O){if(!e.contact)return;let V=n.createBufferSource(),H=n.createGain(),ee=n.createBiquadFilter();V.buffer=e.contact,V.playbackRate.value=N,ee.type="lowpass",ee.frequency.value=O,ee.Q.value=.52,H.gain.setValueAtTime(D,F),H.gain.setTargetAtTime(0,F+P*.58/N,.032),V.connect(ee).connect(H).connect(k),V.start(F,I,P),V.onended=()=>{V.disconnect(),ee.disconnect(),H.disconnect()}}function C(I,P){let F=yM(I);I.t<_&&(y=!1,v=0,S=0,E=-1,x=null);let N=I.push;N?.phase==="drive"&&(N.stroke>1||N.followUp)&&N.stroke!==x?.stroke&&b(.002,.106,P,.74+.026*N.stroke,.42,s,1280),x?.planted&&N?.phase==="return"&&b(.986,.118,P,.85+.028*N.stroke,.25,s,1970),x?.phase==="return"&&!N&&!I.fall&&b(.001,.098,P,1.04,.34,s,1730),x=N;let D=I.handSide||0,k=I.fall||0,O=I.hit||0;Lt(m.pan,at(.29*D+.31*F.pan,-.76,.76),P,.024);let V=F.hand>.15&&!k;V&&!y&&b(0,.13,P,.88+.075*D,.62,m,3940);let H=I.s+.325;if(!De&&!ke&&!k&&E>=0&&H>E&&H<ft&&H-E<3&&Math.floor(H/10)>Math.floor(E/10)&&Math.abs(Math.abs(Math.abs(I.l)-.25)-.098)<.073){let te=.19*at(I.v/14);b(.005,.063,P,1.43,te,s,2700),b(.005,.056,P+.65/Math.max(3,I.v),1.31,te*.81,s,2480)}E=H,O>1.17&&S<.7&&b(.408,.73,P,.65,at(O/5)*.49,s,1420);let ee=I.touch||.26;if(k>=ee&&v<ee&&(b(.398,1.084,P,.69,.66,s,634),b(0,.113,P+.059,.72,.44,s,1910)),y=V,_=I.t,v=k,S=O,c.flags&&(Lt(c.flags.gain,.93*F.stream,P,.134),Lt(c.flags.rate,.79+.33*F.air,P,.146)),c.alpine){let te=1-at(I.v/19),$=.76+.12*Math.sin(I.s*.035)+.12*Math.cos(.0093*I.s);Lt(c.alpine.gain,$*(.064+.225*te*te),P,.3)}if(c.cascade){let te=4.21+(I.l||0),$=0,oe=0,K=2800;for(let[q,J,me]of Xo){let de=q-I.s;if(Math.abs(de)>48)continue;let he=Math.hypot(te,de,1.46),Ee=at(5.4/he);$=(.38+.48*me)*Ee**1.67*(de>=0?1:.77),oe=-at(.93*te/he,.12,.87),K+=Ee*(de>=0?11600:5900)}Lt(f.pan,oe,P,.075),Lt(p.frequency,K,P,.092),Lt(c.cascade.gain,$,P,.068)}Lt(c.puck.gain,1.74*F.pad,P,.043),Lt(c.puck.rate,1.13+.39*F.pitch,P,.055),Lt(c.sole.gain,1.27*F.sole,P,.047),Lt(c.sole.rate,.48+.27*F.pitch,P,.079),Lt(c.rolling.gain,1.68*F.roll,P,.068),Lt(c.rolling.rate,F.pitch,P,.08),Lt(c.carve.gain,.68*F.curve,P,.06),Lt(c.carve.rate,F.pitch*1.065,P,.12),Lt(d.pan,F.windPan,P,.12),Lt(h.frequency,F.windTone,P,.095),Lt(c.air.gain,2.43*F.air,P,.089),Lt(c.air.rate,F.windRate,P,.13),Lt(c.shirt.gain,.32*F.cloth,P,.093),Lt(c.shirt.rate,.82+.26*F.air,P,.11),Lt(c.skid.gain,7.6*F.grit,P,F.grit<.09?.072:.022),Lt(c.skid.rate,.82+.24*F.grit+.082*F.scrub+F.scrubRate,P,.035),Lt(c.scrape.gain,1.8*F.scrubGain,P,.048),Lt(c.scrape.rate,F.scrubPitch,P,.06),Lt(a.frequency,F.tone,P,.067),Lt(o.pan,F.pan*.53,P,.043),Lt(s.gain,F.dist,P,.064)}function M(I,P=n.currentTime){Lt(i.gain,I?1.05:0,Math.max(P,t),I?.037:.021)}function B(I=n.currentTime){M(!1,I);for(let{source:P}of Object.values(c))P.stop(I+.12)}return{adjust:C,output:M,stop:B}}function B1(n){let e,t,i,s=!1,r=!0,o,a;function l(){!n||!window.AudioContext||(e||(e=new AudioContext({latencyHint:"interactive"})),e.resume().catch(()=>{}),t||(t=_M(e,n).then(d=>{i=MM(e,d,e.currentTime+.02),u(s),a&&s&&r&&i.adjust(a,e.currentTime+.02),a=null}).catch(d=>console.warn(d.message))))}function c(){return r=!r,r&&l(),u(s),r}function u(d){if(s=d,clearTimeout(o),!e)return;let f=s&&r;f&&e.state==="suspended"&&e.resume().catch(()=>{}),i?.output(f),f||(o=setTimeout(()=>{(!s||!r)&&e.suspend().catch(()=>{})},160))}function h(d){i&&s&&r?i.adjust(d,e.currentTime):!i&&s&&r&&(a=d)}return{unlock:l,toggle:c,set:u,update:h}}var Sc=[{name:"\u0410\u0432\u0442\u043E",hz:60,pixels:2073600,shadow:2048},{name:"\u042D\u043A\u043E\u043D\u043E\u043C\u043D\u044B\u0439",hz:30,pixels:921600,shadow:1024},{name:"\u0412\u044B\u0441\u043E\u043A\u0438\u0439",hz:60,pixels:3686400,shadow:2048}];function D1(){let n=0,e=0,t=0,i=0,s=0,r=0,o=0,a=1,l=()=>Sc[n];function c(){e=t=i=s=r=o=0}function u(p){n=p%Sc.length,a=1,c()}function h(p,A,m){let g=Math.sqrt(l().pixels/(p*A));return Math.min(m,g)*a}function d(p){let A=1e3/l().hz;return p<e-.55?!1:(e=e===0||p-e>A?p+A:e+A,!0)}function f(p,A,m,g){if(n!==0)return!1;let w=p-t;if(t&&w<125&&(i+=w,s++),t=p,i<1200)return!1;let y=s*1e3/i,v=Math.min(1,Math.max(.63,Math.sqrt(1152*648/Math.min(A*m*g*g,l().pixels))));r=y<47?r+1:0,o=y>57.5?o+1:0,s=i=0;let S=r>=2?Math.max(v,a-.125):o>=6?Math.min(1,a+.0625):a;return S===a?!1:(a=S,r=o=0,!0)}return{settings:l,select:u,ratio:h,frame:d,adapt:f,reset:c,next:()=>u(n+1)}}function R1(n){let e=[],s=new At,r=new it(new Float32Array(720),3).setUsage(Bs),o=new it(new Float32Array(480),2).setUsage(Bs),a=[];for(let p=8;p<240;p+=2)a.push(p-8,p-7,p,p-7,p+1,p);s.setIndex(a),s.setAttribute("position",r),s.setAttribute("uv",o);let l=new Mt({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,side:rt,forceSinglePass:!0,vertexShader:`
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
   `}),c=new st(s,l);c.name="\u0421\u043B\u0435\u0434\u044B \u0443\u0440\u0435\u0442\u0430\u043D\u0430",c.frustumCulled=!1,c.visible=!1,n.add(c);let u=!1;function h(){e.length=0,c.visible=!1,u=!1}function d(p){let A=e.at(-1);if(A&&(p.s<A.s||p.s-A.s>1.8)&&h(),p.fall||p.edge){h();return}if(p.slip<.62&&!e.length||A&&e.length&&p.s-A.s<.135)return;let m=Math.cos(p.angle),g=Math.sin(p.angle),w=[];for(let y of[0,1]){let v=y?.325:-.325,S=1-y,_=U(.9,6.2,Math.abs(Math.sin(p.slipAngles[S])*p.speed)),E=p.angle+p.deflect[1-y]+p.slipAngles[1-y];for(let x of[-.098,.098]){let b=p.trucks.loads[2*S+ +(x>0)],C=_*Math.min(1.22,Math.sqrt(Math.max(0,b)*4))*(1-.83*p.moisture),M=.018+.006*U(.05,.41,b),B=M*Math.sin(E),I=M*Math.cos(E);for(let P of[-1,1]){let F=Me(p.s+v*m-x*g-P*B),N=pt(F,p.l+v*g+x*m+P*I);w.push([N.x,N.y+.0014,N.z,P,C])}}}for(e.push({s:p.s,line:w});e.length>30||p.s-e[0].s>5.4;)e.shift();if(!e.some(y=>y.line.some(v=>v[4]>.001))){h();return}u=!0}function f(p){if(d(p),!u)return;u=!1;let A=0;for(let m of e)for(let[g,w,y,v,S]of m.line)r.setXYZ(A,g,w,y),o.setXY(A,v,S),A++;r.needsUpdate=o.needsUpdate=!0,s.setDrawRange(0,24*(e.length-1)),c.visible=e.length>1}return{reset:h,sample:d,update:f}}var Wf=10,hh=ft/Wf,I1=gc+"race/pace",P1=[{name:"\u0411\u0440\u043E\u043D\u0437\u0430",time:De?222:220},{name:"\u0421\u0435\u0440\u0435\u0431\u0440\u043E",time:De?198:195},{name:"\u0417\u043E\u043B\u043E\u0442\u043E",time:De?180:175}];function Ec(n){return[...P1].reverse().find(e=>n<=e.time)}function bM(n){return P1.find(e=>!n||n>e.time)||{name:"\u0420\u0435\u043A\u043E\u0440\u0434",time:n}}var Kf=(n,e=2)=>(n<0?"\u2212":"+")+Math.abs(n).toFixed(e).replace(".",",")+" \u0441";function F1(n){let e=!1,t,i,s,r=null,o=null,a=null,l=null;try{let f=JSON.parse(n?.getItem(I1)||"null");Array.isArray(f)&&f.length===hh+1&&f[0]===0&&f.every((p,A)=>Number.isFinite(p)&&p>=0&&p<86400&&(!A||p>f[A-1]))&&(r=f)}catch{}function c(f,p,A){e=p&&f===Yn,s=e&&r&&Math.abs(r.at(-1)-A)<.005?r:null,i=[0],t={s:Li,time:0},l=a=o=null}function u(f,p){if(!f.race)return;if(f.fall&&!l){let m=Math.round(f.fall.velocity*3.6),g=Math.round(3.6*Math.min(f.cornerSpeed||50,f.recommendation||50)),w=f.fall.side*(f.steerIntent||0)>.54,y=m>g+3?"\u041F\u0435\u0440\u0435\u0434 \u0434\u0443\u0433\u043E\u0439 \u0441\u0431\u0440\u043E\u0441\u044C\u0442\u0435 \u0434\u043E "+g+" \u043A\u043C/\u0447":w?"\u041E\u0442\u043F\u0443\u0441\u0442\u0438\u0442\u0435 \u043F\u043E\u0432\u043E\u0440\u043E\u0442 \u0440\u0430\u043D\u044C\u0448\u0435 \u0438 \u0432\u044B\u0440\u043E\u0432\u043D\u044F\u0439\u0442\u0435 \u0434\u043E\u0441\u043A\u0443":f.check>.19?"\u041D\u0430\u0447\u043D\u0438\u0442\u0435 \u0441\u043B\u0430\u0439\u0434 \u0440\u0430\u043D\u044C\u0448\u0435, \u043F\u043E\u043A\u0430 \u0435\u0441\u0442\u044C \u0437\u0430\u043F\u0430\u0441 \u0448\u0438\u0440\u0438\u043D\u044B":"\u0417\u0430\u0445\u043E\u0434\u0438\u0442\u0435 \u0448\u0438\u0440\u0435 \u0438 \u043D\u0430\u0447\u0438\u043D\u0430\u0439\u0442\u0435 \u043F\u043E\u0432\u043E\u0440\u043E\u0442 \u0440\u0430\u043D\u044C\u0448\u0435";l={at:Math.round(f.fall.startS),velocity:m,help:y}}if(!e)return;if(!p){e=!1,a=f.fall?"\u041F\u0430\u0434\u0435\u043D\u0438\u0435":"\u041A\u0430\u0441\u0430\u043D\u0438\u0435 \u043A\u0440\u0430\u044F";return}let A=i.length*Wf;if(f.s>=A&&A<=ft&&i.push(f.done?f.time:ye(t.time,f.time,ie((A-t.s)/Math.max(1e-6,f.s-t.s),0,1))),t.s=f.s,t.time=f.time,f.done&&(o=Ec(f.time)?.name,i.length===hh+1&&(!s||f.time<s.at(-1)))){r=i;try{n?.setItem(I1,JSON.stringify(i.map(m=>+m.toFixed(5))))}catch{}}}function h(f){if(!s||!e||f.s<20)return null;let p=ie(f.s/Wf,0,hh),A=Math.min(hh-1,Math.floor(p));return f.time-ye(s[A],s[A+1],p-A)}function d(f){let p=bM(f);return p.name+"  \xB7  "+Rs(p.time,!0)}return{reset:c,tick:u,gap:h,pursuit:d,reason:()=>l,award:()=>o,loss:()=>a}}var{abs:is,min:BB,max:SM,sin:Zo}=Math,EM={Grey_jersey_tee:"tee",Jersey_hem_and_neckline:"tee",Coverstitch:"tee",Open_flannel_body:"flannel",Flannel_seams_and_turned_edges:"flannel",Tan_cotton_topstitch:"flannel",Yoke_collar_placket_and_rolls:"flannel",Horn_buttons:"flannel",Washed_jeans:"denim",Denim_topstitch:"denim",Ankle_socks:"sock"},Se=(n,e,t)=>U(n,e,t);function TM(n,e,t,i){let s=is(e),r=Math.sign(e),o=Se(.198,.293,s)*Se(1.09,1.207,t),a=Se(1.276,1.505,t)*(1-Se(.164,.338,s)),l=Se(.352,.469,s),c=Se(.745,.91,t),u=Se(-.056,.058,i),h=1-Se(.882,1.215,t),d=1-u,f=0,p=0,A=0;if(n==="flannel"){let m=.0062+.0136*h+.0029*d;f=ye(m,.0101-.0069*l,o)*(1-.946*a),p=.51*u+.25*o+.28*h,A=(.27+h*.51)*(1-o)}else if(n==="tee")f=(.0028+.0067*h)*(.45+.55*u)*(1-.89*o)*(1-.975*a),p=.38*u,A=.31*h;else if(n==="denim"){let m=1-Se(.037,.155,is(t-.51)),g=1-Se(.217,.386,t);f=(.0026+.0011*g)*(1-.91*c)*(1-.78*m*(.6+.4*d))*Se(.091,.147,t),p=.18*u,A=.04+.13*g}else f=48e-5,A=.03;return[f,p,A,o*r]}function CM(n,e,t,i){if(n==="tee")return[0,.0115*(Se(.09,.131,-e)*Se(1.217,1.252,t)*(1-Se(1.281,1.335,t))*Se(.056,.097,-i)),0,0];if(n!=="flannel")return[0,0,0,0];let s=is(e),r=Math.sign(e),o=Se(-.1,.072,i),a=(1-o)*Se(.052,.15,-i),l=Se(.195,.256,s),c=l*(1-Se(.254,.353,s))*.15,u=ie((1.443-t)/.58,0,1),h=Se(.13,1,u),d=Se(.58,1,u),f=Zo(Math.PI*u*.86),p=1-l,A=Se(.012,.172,s),m=.6*f+.4*h,g=(.077*A+.104*a)*m+.014*d,w=r*(p*g+.014*c),y=p*(.052*h+.023*d+.027*o*f)-c*.012,v=p*(o*(.164*f-.011*h)+(.024+.059*a)*h)+.027*c;return[w,y,v,p*d]}function BM(n,e,t,i){if(n!=="flannel")return[0,0,0,0];let s=is(e),r=Math.sign(e),o=1-Se(.202,.28,s),a=1-Se(-.09,.074,i),l=o*a*(1-Se(1.13,1.31,t)),c=o*Se(.135,.212,s)*(1-Se(1.195,1.336,t))*Se(1.104,1.184,t),u=Se(.021,.101,s),h=r*(.053*l*u+.039*c),d=l*(r<0?.035:.013),f=r*Se(.135,.205,s)*(1-Se(.26,.35,s))*Se(1.072,1.21,t)*(1-Se(1.34,1.42,t));return[h,d,f,l]}function DM(n,e,t,i){let s=is(e),r=Math.sign(e);if(n==="denim")return[0,0,-.038*(Se(.07,.13,e)*Se(.922,1.008,t)*(1-Se(.068,.13,i))),0];if(n==="tee"){let f=Se(.094,.158,s)*Se(.859,.949,t)*(1-Se(1.12,1.27,t)),p=Se(.028,.071,i)*Se(.085,.12,e)*(1-Se(.158,.208,e))*Se(1.19,1.25,t)*(1-Se(1.36,1.43,t)),A=Se(.119,.153,e)*Se(.922,1.008,t)*(1-Se(1.23,1.29,t))*Se(.01,.07,-i),m=Se(.037,.082,-e)*(1-Se(.158,.194,-e))*Se(.827,.888,t)*(1-Se(.925,1.01,t))*Se(.027,.079,i),g=1-Se(1.067,1.123,t),w=Se(.064,.091,e)*(1-Se(.124,.163,e))*(1-Se(.906,.983,t))*Se(.093,.14,-i),y=Se(.115,.165,-e)*Se(1.058,1.115,t)*(1-Se(1.218,1.282,t))*(1-Se(.045,.109,is(i))),v=Se(.114,.155,e)*Se(1.043,1.091,t)*(1-Se(1.134,1.181,t))*(1-Se(.035,.081,is(i)));return[0,0,-(.028+.004*Se(.03,.13,e))*r*f-.015*p-(.018+.008*Se(1.115,1.18,t)+.008*g)*A+.014*m-.009*w+.0055*y-.004*v,0]}if(n!=="flannel")return[0,0,0,0];let o=Se(.023,.055,-e)*(1-Se(.102,.161,-e))*Se(1.28,1.335,t)*(1-Se(1.386,1.457,t)),a=Se(.025,.107,-i)*Se(1.092,1.222,t)*(1-Se(1.435,1.515,t))*(1-Se(.151,.236,s))*(1+.31*o),l=Se(.031,.094,s)*(1-Se(.209,.252,s))*(1-Se(1.064,1.224,t))*Se(.009,.094,-i),c=Se(.15,.215,s)*(1-Se(.405,.491,s))*Se(1.06,1.128,t)*(1-Se(1.262,1.339,t)),u=Se(.241,.289,e)*(1-Se(.352,.407,e))*(1-Se(1.186,1.248,t))*(1-Se(.005,.074,i)),h=Se(.14,.2,s)*(1-Se(.238,.29,s))*Se(1.12,1.207,t)*(1-Se(1.31,1.39,t)),d=(r<0?1:-.62)*Se(.013,.068,s)*Se(.024,.101,-i)*(1-Se(1.065,1.23,t));return[(r<0?-.042:.032)*l,a,r*((.024+.0055*u)*c+.023*h),d]}function Xf(n){let e=n.idleTime||0,t=n.push&&e?1-U(.05,.46,n.time):0,i=t*(.175+.064*Zo(1.23*e)+.043*Zo(2.31*e+.45));return{stream:n.stream+t*(.58*Zo(.71*e)+.24*Zo(1.03*e)),flow:n.flutter+i,yaw:n.flowAngle+t*(.108+.035*Zo(1.04*e))}}function Yf(n){let e=n.slideHold??0;return e+(1-e)*U(.001,.031,e)*U(.1,1.23,is(n.slideAngle??0))}var RM=`
 attribute vec4 windCut;
 attribute vec4 sail;
 attribute vec4 sidePanel;
 attribute vec4 lining;
 uniform vec4 pressure;
 uniform vec4 windWave;
 uniform vec4 windLoad;
 uniform vec4 fitLoad;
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
   // The front panels pass outside the ribs as the hips sink. A planted
   // glove pulls the sleeve straight and releases some of the hem tension.
   float freeArm=1.-windLoad.z;
   // The front corners swing around the hip while the glove crosses
   // the rail. Pin both ends of the arc, including sustained contact.
   layered.x+=3.9*sidePanel.x*windLoad.z*freeArm;
   layered.x+=fitLoad.z*(1.9*min(0.,lining.x)*(.53+.47*freeArm)+1.15*max(0.,lining.x))
                    +.057*sidePanel.z*freeArm*fitLoad.w;
   layered.z-=lining.y*(.026*fitLoad.w+.016*max(fitLoad.w,windLoad.z)+.056*windLoad.z*freeArm);
   return pull*drift+filled+around*windLoad.z+fold*windLoad.x+layered;
 }`;function L1(n,e,t){let i=n.customProgramCacheKey?.()||"base",s=n.onBeforeCompile;n.customProgramCacheKey=()=>i+"-pattern10",n.onBeforeCompile=(r,o)=>{t||s.call(n,r,o),Object.assign(r.uniforms,e);let a=t?"":`varying vec3 vFabricMotion;
`;r.vertexShader=a+RM+`
`+r.vertexShader.replace("#include <project_vertex>",`
       vec3 motion=fabricDelta(position);
       ${t?"":"vFabricMotion=mat3(modelViewMatrix)*motion;"}
       transformed+=motion;
       #include <project_vertex>
     `),t||(r.fragmentShader=a+r.fragmentShader.replace("#include <normal_fragment_maps>",`
       #include <normal_fragment_maps>
       vec3 faceN=normalize(cross(dFdx(vViewPosition),dFdy(vViewPosition)));
       vec3 still=vViewPosition+vFabricMotion;
       vec3 restN=normalize(cross(dFdx(still),dFdy(still)));
       normal=normalize(mix(normal,faceN,.14)+.54*(faceN-restN));
     `))},n.needsUpdate=!0}function U1(n,e=!1){let t=n.attributes.position;if(!n.index)return;let i=o=>{let a=is(t.getX(o)),l=t.getY(o),c=t.getZ(o);return e?a<ye(.196,.152,Se(1.11,1.28,l))||l<1.105:l>1.514?!0:a<.166?l>1.455&&a<.093:l<1.319&&a>.294&&-c+.62*a>.264},s=n.index.array,r=[];for(let o=0;o<s.length;o+=3)(i(s[o])||i(s[o+1])||i(s[o+2]))&&r.push(s[o],s[o+1],s[o+2]);n.setIndex(r)}function N1(n){let e={windWave:{value:new bt},windLoad:{value:new bt},pressure:{value:new bt},fitLoad:{value:new bt}},t=new Ki({depthPacking:Pr,side:rt});L1(t,e,!0);let i=new Map;return n.traverse(s=>{if(!s.isSkinnedMesh)return;s.name==="Face,_neck_and_forearms"&&U1(s.geometry);let r=EM[s.name];if(!r)return;r==="tee"&&U1(s.geometry,!0);let o=s.geometry,a=o.attributes.position,l=new Float32Array(a.count*4);for(let f=0;f<a.count;f++)l.set(TM(r,a.getX(f),a.getY(f),a.getZ(f)),f*4);o.setAttribute("windCut",new it(l,4));let c=new Float32Array(a.count*4);for(let f=0;f<a.count;f++)c.set(CM(r,a.getX(f),a.getY(f),a.getZ(f)),f*4);o.setAttribute("sail",new it(c,4));let u=new Float32Array(a.count*4);for(let f=0;f<a.count;f++)u.set(BM(r,a.getX(f),a.getY(f),a.getZ(f)),f*4);o.setAttribute("sidePanel",new it(u,4));let h=new Float32Array(a.count*4);for(let f=0;f<a.count;f++)h.set(DM(r,a.getX(f),a.getY(f),a.getZ(f)),f*4);o.setAttribute("lining",new it(h,4));let d=s.material;if(!i.has(d)){let f=d.clone();f.onBeforeCompile=d.onBeforeCompile,f.customProgramCacheKey=d.customProgramCacheKey,L1(f,e,!1),i.set(d,f)}s.material=i.get(d),s.customDepthMaterial=t,s.userData.sewn=r}),function(r,o=Xf(r)){let a=U(.05,.46,r.fall?.time||0),l=o.flow*(1-.82*a),c=(1-a)*(1-r.air)*(1-r.shoe),u=U(0,.64,Yf(r))*c,h=SM(u,U(.001,.065,r.slideHold??0)*U(.14,.55,is(r.slideAngle??0))*c);e.fitLoad.value.set(r.push?.blend??0,(r.wash??0)*(1-a)*(1-r.reach),u,h),e.pressure.value.set(r.inflation,r.leftFill,r.rightFill,r.inflation*r.flowAngle).multiplyScalar(1-a),e.windWave.value.set(o.stream,l,o.yaw,r.gesture),e.windLoad.value.set(r.tuck,ie(r.bodyRollRate*.36,-.92,.92),r.reach,r.air)}}var{sqrt:k1,abs:xi,max:ir,sin:en}=Math,z1=new z(1,0,0),Cc=new z(0,1,0),O1=new z(0,0,1),dh=new Ft,Hr=(n,e)=>new Ft().setFromAxisAngle(n,e),on=(n,e=0,t=0)=>Hr(O1,t).multiply(Hr(Cc,e)).multiply(Hr(z1,n)),vn=n=>n.getWorldPosition(new z),ta=n=>n.getWorldQuaternion(new Ft),G1=(n,e)=>ta(n).invert().multiply(e);function Tc(n,e){let t=n.clone().normalize(),i=t.clone().cross(e).normalize();return new Ft().setFromRotationMatrix(new tt().makeBasis(t,i.clone().cross(t),i))}function ea(n,e,t=1){n.quaternion.slerp(G1(n.parent,e),t),n.updateMatrixWorld(!0)}function $o(n,e,t,i,s,r){let o=vn(n),a=e.position.length(),l=t.position.length(),c=i.clone().sub(o),u=ie(c.length(),xi(a-l)+1e-5,a+l-1e-4),h=c.normalize(),d=ie((u*u+a*a-l*l)/(2*u),-a,a),f=s.clone().addScaledVector(h,-s.dot(h)).normalize(),p=o.clone().addScaledVector(h,d).addScaledVector(f,k1(ir(0,a*a-d*d))),A=e.quaternion.clone(),m=(w,y,v)=>{let S=vn(w),_=vn(y).sub(S).normalize(),E=v.clone().sub(S).normalize();ea(w,new Ft().setFromUnitVectors(_,E).multiply(ta(w)))},g=n.quaternion.clone();m(n,e,p),m(e,t,i),r<1&&(n.quaternion.slerp(g,1-r),e.quaternion.slerp(A,1-r),n.updateMatrixWorld(!0))}function Fs(n,e){let t=n.s,i=n.l;for(let l=0;l<4;l++){let c=Me(t),u=pt(c,i),h=e.x-u.x,d=e.z-u.z;t+=(h*c.si-d*c.co)/ir(.6,1-c.k*i),i+=h*c.co+d*c.si}let s=Me(t),r=pt(s,i),o=pt(Me(t+.044),i).sub(pt(Me(t-.044),i)),a=pt(s,i+.044).sub(pt(s,i-.044));return{point:r,normal:a.cross(o).normalize(),l:i,s:t}}function Q1(n,e,t,i){let s={};n.traverse(u=>{u.isBone&&(s[u.name]=u)});let r=[-1,1].map(u=>{let h=u<0?"l":"r",d=C=>s[C+"_"+h],f=d("upperarm"),p=d("lowerarm"),A=d("hand"),m=d("index_01").position,g=d("pinky_01").position,w=m.clone().lerp(g,.5),y=m.clone().sub(g).cross(w).multiplyScalar(-u).normalize(),v=Tc(w,y).invert(),S=w.length()*.51,_=d("thumb_01"),E=d("thumb_02"),x=E.position.clone().add(d("thumb_03").position).normalize().cross(y).normalize(),b=[];for(let C of["index","middle","ring","pinky"])for(let M of["01","02","03"])b.push(d(C+"_"+M));return{i:h,n:u,shoulder:f,elbow:p,hand:A,handFrame:v,radius:S,fingers:b,thumbAxis:x,thumb:_,distal:E,palm:w.normalize(),length:p.position.length()+A.position.length()}}),o=[];n.traverse(u=>{u.morphTargetInfluences?.length&&o.push({node:u,original:u.morphTargetInfluences.slice(),release:u.userData.sewn==="flannel"?.87:u.userData.sewn==="tee"?.29:0})});function a(){for(let{node:u,original:h}of o)for(let d=0;d<h.length;d++)u.morphTargetInfluences[d]=h[d]}function l(u){let h=(1-.99*U(.08,.98,u.air))*(1-.64*U(0,.54,u.fall?.time||0))*(1-.86*(u.push?.blend??0));for(let{node:d,original:f,release:p}of o)for(let A=0;A<f.length;A++)f[A]=d.morphTargetInfluences[A],d.morphTargetInfluences[A]*=h*(1-u.reach*p)}function c(u,h){let{lateral:d,look:f,release:p,pace:A,steer:m,change:g,slip:w,entry:y,regrip:v,shoe:S,load:_,wash:E,feet:x}=h,b=u.air,C=u.handSide,M=u.reach,B=u.fall;l(u);let I=ta(t),P=ta(e),F=R=>R.applyQuaternion(I),N=(R,T,G)=>ea(s[R],I.clone().multiply(T),G),D=(R,T)=>{s.pelvis.position.lerp(R,T),s.pelvis.updateMatrixWorld(!0)},k=u.time,O=ie(d,-.56,.56),V=ie(u.flutter,0,1.3),H=-.74*O,ee=u.stream,te=.009*en(k*4.4+.68),$=C>0,oe=B?.time||0,K=B?U(.003,B.touch+.055,oe):0,q=B?U(.003,B.touch+.061,oe):0,J=B?U(B.touch+.04,B.touch+.52,oe):0,me=B?Math.exp(-(((oe-B.touch-.1)/.087)**2)):0,{hold:de,yaw:he,across:Ee,pressure:Ae,compact:Ie,breath:Pe,riding:Xe}=h,ut=.104*x.catchUp+.048*x.front,et=ye(ie(f+ut+h.gaze,-.78,.78),ie(-.88*he+.076*f,-.83,.83),de),ht=(R,T)=>{for(let[G,Q,Y,ce]of R)N(G,on(Q,Y,ce),T)},xt=-.143+.086*p+.012*en(2.07*k)*(1-x.active)-.031*(y+v)-.018*x.heave-.026*x.bias+.025*x.force+.055*Ie-.009*Pe;if(N("neck_01",on(-.81+.34*p-.026*x.bias+.052*Ie,-.62*et-.076*p+.064*Ie,H*.52+.52*x.roll-.043*x.catchUp+.063*Ie),.76),N("head",on(xt-.78*x.pitch,-et,H*.29+.026*g+.83*x.roll-.037*x.catchUp+.038*Ie),1),Ie){let R=Ie*(.216-.096*xi(x.lead));for(let{n:T,i:G}of r){let Q=s["clavicle_"+G],Y=on(0,-R,.021*Ie-.028*T*Pe),ce=G1(t,ta(Q));ea(Q,I.clone().multiply(Y).multiply(ce))}}if(de){let R=-Ee*(.342+.089*Ae)-.052*O,T=.57*he,G=.016*g*Ee-.041*v+.008*u.loadPulse;D(new z(Ee*(.171+.059*Ae)-.025+.021*O,.356-.014*Ee-.018*Ae+G,-.032*Ee-.031*Ae),de),ht([["pelvis",-.045,-.895+.099*Ee,R*.39],["spine_01",-.212,-.618+.39*T,R*.64],["spine_02",-.464,-.376+.76*T,R*.86],["spine_03",-.659-.037*Ae,-.182+T,R],["neck_01",-.457,-.08-.59*et,R*.54],["head",-.103-.019*Ae,-et,R*.25]],de);for(let{n:Q,i:Y}of r){let ce=Q*Ee;N("clavicle_"+Y,on(-.576,-.188+T,R-.078*Q*ce),de);let pe=.074*V*en(ee*2.7+Q);for(let j of["front","back"]){let ne=j==="back",ue="flannel_"+j+"_"+Y;N(ue+"1",on(ne?-.928:-.624,-.326+.84*T,R*.79+.067*Q),de),N(ue+"2",on((ne?-1.31:-1.087)+pe,-.17+.54*T+.26*u.flowAngle,R*.61+.076*Q),de)}}}de&&i(h);let nt=ir(U(.1,.96,p),de);if(nt>0){let R=Cc.clone().applyQuaternion(P),T=ie(1.38*d+.12*m,-1,1),G=.47*u.check+.51*w+.33*v;for(let Q of r){let{n:Y,shoulder:ce,elbow:pe,hand:j}=Q,ne=Y<0,ue=Y*T,we=Xe*nt*(1-nt),xe=nt-.27*Y*we,ve=(.024*en(3.21*k+1.84*Y)+.013*en(5.17*k-.68*Y))*(1-x.active)-.059*Y*x.lead-.037*Y*x.split+.024*x.heave-.017*x.bias,Be=(ne?.262:.347)-.047*ue+.082*G+.068*S+.031*xi(g)+.073*E+.028*xi(x.catchUp)-.037*Y*x.catchUp+Xe*(ne?-.021:.041)+.12*we,Le=(ne?-.306:-.253)-.131*ue+.196*G+.135*S+.075*Y*g+ve+.091*E-ue*(.052*_+.097*E)+.036*Y*Xe-.128*Y*we,He=(ne?-.129:.084)+.108*ue+.083*g*Y+.041*A+.044*Y*m-.22*u.sway+.087*Y*E+Y*(.07*x.lead+.042*x.spring+.058*Xe+.122*we),W=new z(Y*Be-.048*g,Le,He).clampLength(.32,Q.length-.027);if(de){let ze=.5+.5*Y*Ee,Re=new z(Y*(.428-.061*ze+.034*Ae),.049-.201*ze+.045*Ae+.46*ve-.052*v,-.163+.206*ze+.033*Y*g).clampLength(.32,Q.length-.021);Re.applyAxisAngle(Cc,.53*he),W.lerp(Re,de)}let _e=vn(ce).add(F(W)),le=R.dot(_e.clone().sub(e.position));le<.24&&_e.addScaledVector(R,.24-le);let be=F(new z(Y*.52,-.122-.16*G,.95));$o(ce,pe,j,_e,be,xe);let Te=.019*en(3.21*k+1.84*Y-.49)*(1-x.active)+.056*Y*x.spring,ge=(ne?.045:-.31)+.071*ue+.06*G+.091*E+Te+.118*de*Y*Ee;j.quaternion.slerp(on(ge-.17*we,(ne?.22:.07)-.085*Y*E,-Y*.24+.085*g+.097*ue*_),xe);for(let ze of Q.fingers)ze.quaternion.slerp(dh,nt*(.13+.25*G+.22*E+.16*de));j.updateMatrixWorld(!0)}}let Oe=(1-nt)*(1-M)*(1-b)*(1-(u.push?.blend??0));if(Oe>0&&!B){let R=Ie*(1-.63*E),T=ie(.5*x.lead+1.04*O,-1,1),G=I.clone().multiply(on(0,-.116-.31*T,.073-.64*O+.28*x.roll-.039*x.catchUp)),Q=z1.clone().applyQuaternion(G),Y=Cc.clone().applyQuaternion(G),ce=O1.clone().applyQuaternion(G),pe=vn(s.pelvis).addScaledVector(Q,.012-.006*x.spring-.045*T).addScaledVector(Y,.008+.021*x.force+.009*x.heave+.008*Pe).addScaledVector(ce,.168-.006*x.force+.006*x.bias);for(let{n:j,shoulder:ne,elbow:ue,hand:we,fingers:xe,handFrame:ve,thumb:Be,distal:Le,thumbAxis:He,palm:W}of r){let _e=.5-.5*j*h.edge,le=en(2.07*k+.53*j)*(1-x.active)+.55*x.heave-.24*x.bias-.41*j*x.split,be=E*(.54+.46*_e),Te=j*(.036*le+.064*_+.11*be)+.063*x.lead;if(be>.001||x.active){let Re=ir(0,j*x.catchUp),St=F(new z(j*(.074*be+.032*xi(x.lead)+.056*Re)-.015*x.lead-.013*x.spring,(.043+.065*_e)*be-.018*x.force+.011*x.heave-.022*j*x.lead,-.019*be+.019*x.bias+.016*j*x.catchUp)),Et=vn(ue).sub(vn(ne)).add(F(new z(.017*j*x.bias+.063*x.lead+.036*j*xi(x.lead)+.06*j*Re+.094*j*be,-.058*j*x.lead-.03*j*x.catchUp+.025*x.heave+.026*be,.024*j*x.split-.024*x.bias))),pn=vn(we).add(St);if(R){let tn=pe.clone().addScaledVector(Q,j*(.097+.009*xi(x.catchUp)+.079*be)).addScaledVector(Y,-.009*j+.023*be);pn.lerp(tn,R);let $n=ir(0,-j*x.lead);Et.addScaledVector(Y,(.012-.018*j+.068*$n)*R).addScaledVector(Q,(.136+.069*$n)*j*R)}if($o(ne,ue,we,pn,Et,Oe),R){let tn=Q.clone().multiplyScalar(-j).addScaledVector(ce,.106).addScaledVector(Y,-.092),$n=vn(we).sub(vn(ue)).normalize();tn.lerp($n,.18+.14*(1-U(.31,.77,tn.dot($n))));let zi=ce.clone().negate().addScaledVector(Y,.31+.047*j+.078*x.split);ea(we,Tc(tn,zi).multiply(ve),Oe*R)}}we.quaternion.multiply(on((.023*le+.037*x.heave)*Oe,(-.053*be+.046*x.catchUp)*Oe,Te*Oe));let ge=Oe*R*(1-be)*(.92+.048*le+.08*_),ze=Oe*ie(.023+.022*le+.24*be,0,.34);for(let Re=0;Re<xe.length;Re++){let St=(Re%3===0?.37:Re%3===1?.71:.58)+.044*Math.floor(Re/3);xe[Re].quaternion.slerp(dh,ze-ge*St)}Be.quaternion.multiply(Hr(W,-.165*j*ge)),Le.quaternion.multiply(Hr(He,.216*ge)),we.updateMatrixWorld(!0)}}if(u.push?.blend>0){let{phase:R,t:T,z:G,blend:Q,stroke:Y}=u.push,ce=R==="ready"||R==="prep"?1:Y===1&&R==="drive"?1-U(.02,.71,T):0,pe=u.idleTime||0,j=ce*en(1.87*pe),ne=ce*(.69*en(1.15*pe)+.31*en(2.24*pe)),ue=U(1.7,5.25,u.speed),we=.51*ue+(R==="drive"?en(Math.PI*T)*(1-.81*ue):0),xe=R==="return"?en(Math.PI*T)*(1-.46*ue):0,ve=ye(U(-.22,.34,G),.46,.65*ue),Be=2*ve-1,Le=m*(1+.59*(1-U(0,5,u.speed))),He=.82*u.roll-.23*O-.155*Le,W=.25+.248*we+.12*ve+.064*xe-.016*j,_e=-.025+.206*Be+.014*ne-.098*Le;D(new z(.074-.085*ve-.035*we-.054*xe-.75*en(u.roll)+.013*ne+.048*Le,.797-.079*we-.047*ve+.016*xe+.004*en(2.07*k)+.004*j,-.084-.065*we-.019*ve-.016*xe),Q),ht([["pelvis",-.045,-.148-.155*Be,He*.55],["spine_01",-.32*W,-.105+.029*Be,He*.65],["spine_02",-.73*W,-.059+.125*Be,He*.83],["spine_03",-W,_e,He+.055*Be],["neck_01",-.71*W,-.45*et+.025*Be,He*.62],["head",-.081-.042*we-.009*j,-et+.043*ne,He*.23-.012*ne]],Q);for(let le of r){let{i:be,n:Te,shoulder:ge,elbow:ze,hand:Re}=le;N("clavicle_"+be,on(-W*.79,_e,He+.075*Te),Q);for(let tn of["front","back"]){let $n=tn==="back",zi="flannel_"+tn+"_"+be;N(zi+"1",on(-W*.82-($n?.093:.013),.66*_e+.045*Te,He+.041*Te),Q),N(zi+"2",on(-W*.44-($n?.15:.04)-.27*V-.16*we,.32*_e+.081*Te,He*.56+.054*Te),Q)}let St=Te*Be*(1-.65*ce),Et=new z(Te*(.141+.081*we+.061*xe-.043*ce),-.411+.067*xi(St)+.069*we-.094*ce+.006*j-.061*Te*Le,-.065-.245*St+.054*Te*we-.013*Te*ne).clampLength(.32,le.length-.027),pn=vn(ge).add(F(Et));$o(ge,ze,Re,pn,F(new z(Te*.45,-.21,.88)),Q),Re.quaternion.slerp(on(-.082+.099*St+.026*j,.048,-.125*Te+.048*ne),Q),Re.updateMatrixWorld(!0)}}if(!b&&!M&&!B)return;function X(R){R.start=vn(R.hand),R.before=ta(R.hand);let T=vn(R.shoulder),G=vn(R.elbow).sub(T);R.startShoulder=T;let Q=R.start.clone().sub(T).normalize();R.startPole=G.addScaledVector(Q,-G.dot(Q)).normalize()}for(let R of r)X(R);if(b){let R=.29*O+.14*et;D(new z(-.026+.31*O,.817-.106*O*O+.007*en(3.2*k)-.011*V-.024*xi(g),.015-.031*u.loadPulse),b),ht([["pelvis",-.022,-.81,H*.41],["spine_01",-.073,-.58,H*.82],["spine_02",-.16,-.33,H],["spine_03",-.137+te,-.12-R,H],["neck_01",-.167,-.09-et*.43,H*.56],["head",-.058+te*.35,-et,H*.21]],b);for(let{n:T,i:G}of r){N("clavicle_"+G,on(-.07,-.09-R,H+.19*T),b);for(let Q of["front","back"]){let Y=Q==="back",ce="flannel_"+Q+"_"+G,pe=G==="l"?u.leftFill:u.rightFill,j=V*(.076*en(2.84*ee+T)+.045*en(ee*5.12-1.6*T));N(ce+"1",on(-.12-(Y?.172:.092)*V-.085*pe,-.26+T*.19+.16*u.flowAngle,H*.75+T*(.045+.08*pe)),b),N(ce+"2",on(-.11-(Y?.56:.41)*V+j-(Y?.234:.27)*pe,-.21+T*.24+.38*u.flowAngle,H*.53+T*(.11+.13*pe+j)),b)}}}if(M){let R=$?1:0,T=.014*u.check+.01*xi(u.lean)+.031*v+.017*y,G=de*(.028+.034*R+.013*Ae-.013*v),Q=ie(4.7*(u.pressure-.55),0,1);D(new z(C*(.231-.056*R+.056*xi(O)+.023*de),.229+.023*R-T+G,.053-.071*R-.018*u.check-.039*Q),M);let Y=en(Math.PI*M);s.pelvis.position.z+=($?.086:.028)*Y,s.pelvis.position.y+=.032*Y,s.pelvis.updateMatrixWorld(!0);let ce=ie(Math.atan2(u.v,ir(2,u.u)),-.34,.34),pe=ye(-.43*ce-.16*u.sway,.523*he,de),j=-C*(.68+.046*xi(O)+.043*de),ne=($?-.071:.059)*(.42+.58*Q);ht([["pelvis",-.06,-.93+.18*R,-C*.182],["spine_01",-.37,-.46-.18*R+.23*pe,j*.54],["spine_02",-.712+.6*ne,-.18-.26*R+.65*pe,j*.89],["spine_03",-1.046-.037*R+ne,-.015-.314*R+.9*pe,j],["neck_01",-.68,-.08-.21*R-.51*et+.37*pe,j*.69],["head",-.142,-.065*R-.91*et,j*.28]],M);for(let{n:ue,i:we}of r){let xe=ue===C;N("clavicle_"+we,on(-.82,-.19-(xe?.04*R:0)+pe,j-(xe?.15:.04)*C),M);for(let ve of["front","back"]){let Be=ve==="back",Le="flannel_"+ve+"_"+we,He=V*.08*en(ee*3.1+ue);N(Le+"1",on(Be?-1.07:-.75,-.24-.13*R+.64*pe,j*.7+.065*ue),M),N(Le+"2",on((Be?-1.395:-1.22)+He,-.14+.31*u.flowAngle+.38*pe,j*.44+.091*ue),M)}}}if(M&&i(h),B){let R=-B.side,T=ye(-1.08,-1.439,J)-.047*me;D(new z(R*(.122+.045*J),.121-.042*J-.024*me,.082+.04*J),K),ht([["pelvis",T*.83,-.23,-R*.24],["spine_01",T*.88,-.08,-R*.17],["spine_02",T*.95,.014,R*.07],["spine_03",T,.065*R,R*.133],["neck_01",T+.18,.15*R,R*.24],["head",T+.52,.35*R,R*.19]],K);for(let{i:G,n:Q}of r){N("clavicle_"+G,on(T,.093*Q,.06*Q),K);for(let Y of["front","back"])for(let ce of[1,2])N("flannel_"+Y+"_"+G+ce,on(T-.07,-.076,.084*Q),K)}}function Bt(R,T,G,Q=.68){ea(R.hand,T.multiply(R.handFrame),G);for(let Y of R.fingers)Y.quaternion.slerp(dh,Q*G);R.hand.updateMatrixWorld(!0)}function lt(R,T,G){let{n:Q,shoulder:Y,elbow:ce,hand:pe,radius:j,length:ne}=R,ue=vn(Y),we=G?new z(Q*(.32-.053*J),0,-.218-.038*Q*B.side):new z(Q*(Q<0?.224:.214),0,Q<0?-.035:-.116),xe=ue.clone().add(we.applyQuaternion(P)),ve,Be,Le,He=de*Ae,W=new z(Q*(G?.48:.84-.28*He),0,G?-.81:-.52-.31*He).applyQuaternion(P);for(let pn=0;pn<3;pn++){let tn=Fs(u,xe);Be=tn.normal,ve=W.clone().addScaledVector(Be,-Be.dot(W)).normalize(),Le=tn.point.clone().addScaledVector(Be,.04755).addScaledVector(ve,-j);let $n=Le.clone().sub(ue),zi=$n.dot(Be),ya=$n.addScaledVector(Be,-zi),lr=ya.length(),Hc=k1(ir(0,(ne-.008)**2-zi*zi));if(lr<Hc+1e-5)break;xe.addScaledVector(ya,(Hc-lr)/ir(lr,1e-4))}let _e=G?T:U(.035,.895,u.hand),le=U(.01,G?.78:.694,_e),be=new z(Q*(G?.53:.47),-.04,.82).applyQuaternion(P),Te=ue.clone().sub(R.startShoulder),ge=R.start.clone().addScaledVector(Te,G?1:.81).lerp(Le,_e),ze=en(Math.PI*_e),Re=G?0:.092*U(.015,.23,_e)*(1-U(.39,.75,_e));ge.addScaledVector(Be,(.057+Re)*ze),ge.addScaledVector(new z(Q*.105,0,-.061).applyQuaternion(P),ze);let St=R.startPole.clone().lerp(be,U(0,.68,_e));St.addScaledVector(new z(Q*.21,-.08,.12).applyQuaternion(P),ze),$o(Y,ce,pe,ge,St.normalize(),1);let Et=Tc(ve,Be).multiply(R.handFrame);ea(pe,R.before.clone().slerp(Et,le));for(let pn of R.fingers)pn.quaternion.slerp(dh,le);R.thumb.quaternion.slerp(Hr(R.thumbAxis,.422),le),R.distal.quaternion.slerp(Hr(R.thumbAxis,.132),le),R.thumb.updateMatrixWorld(!0)}for(let R of r){let{n:T,shoulder:G,elbow:Q,hand:Y}=R;if(b){let ce=.032*en(k*3.14+T)+.009*en(ee+T),pe=.089*V+.047*T+.058*T*g,j=new z(T*(.479+ce*.21),-.068+T*(.29*H+.062*g)+ce,pe),ne=vn(G).add(F(j.clampLength(0,R.length-.012)));$o(G,Q,Y,ne,F(new z(.12*T,-.63,.67)),b),Bt(R,Tc(F(new z(T,.049+ce,.081)),F(new z(0,.29,1))),b,.73)}if(M)if(b&&X(R),T===C)lt(R,U(.052,.98,M),!1);else{let ce=$?new z(-.33,-.286,.033):new z(.382,-.16,-.155);if(ce.y+=.028*en(3.6*k)+.132*u.check+.053*w-.047*v,ce.z+=.15*u.sway+.067*T*g,de){let ne=$?.027+.128*Ae:-.121+.059*Ae,ue=new z(.466*T,ne-.079*v,-.096+.049*Ae);ce.lerp(ue.applyAxisAngle(Cc,.76*he),de)}ce.clampLength(0,R.length-.025);let pe=vn(G).add(F(ce));$o(G,Q,Y,pe,F(new z(T,-.37,.69)),M);let j=vn(Y).sub(vn(Q)).normalize().add(F(new z(T*.109,-.256,-.064)));Bt(R,Tc(j,F(new z(0,1,.21))),U(.16,.96,M),.39)}q&&((M||b)&&X(R),lt(R,q,!0))}}return{restore:a,update:c}}var ui=z,sr=Ft,mh=tt,qf=new ui(1,0,0),ph=new ui(0,1,0),Jf=new ui(0,0,1),sa=.325,H1=.196,qn=.036,ia=.096,gh=.034*36/Math.hypot(36,33),jf=gh*33/36,{abs:ra,sin:fh,cos:na,atan2:IM,asin:PM}=Math,Bc=n=>-Math.sign(n)*.5*U(0,.271,ra(n)),oa=n=>1-U(.008,.268,ra(n));function W1(n,e){let t=-Bc(e)*n.twist,i=oa(e)*n.flex,s=(oa(e+5e-4)-oa(e-5e-4))*n.flex*1e3,r=new ui(0,ia,e),o=new sr().setFromAxisAngle(qf,Math.atan(s)).multiply(new sr().setFromAxisAngle(Jf,t)),a=r.clone().sub(r.applyQuaternion(o));return a.y-=i,new mh().makeRotationFromQuaternion(o).setPosition(a)}function FM(n){let e=n.find(l=>l.material.name.startsWith("Coarse")).geometry.attributes.position,t=n.find(l=>l.material.name.startsWith("Pine green")).geometry,i=n.find(l=>l.material.name.startsWith("Clear-coated maple")).geometry,s=t.attributes.position,r=i.attributes.position,o=r.count/10;function a(l,c,u){let h=ra(ra(l.getZ(c))-sa),d=.0067*U(.045,.071,ra(l.getX(c)))*(1-U(.037,.081,h));return Math.max(0,u-.013+d-l.getY(c))}for(let l=0;l<s.count;l++)s.setY(l,s.getY(l)+a(s,l,e.getY(l)));for(let l=0;l<o;l++){let c=a(r,l,r.getY(l+9*o)+68e-5);for(let u=l;u<5*o;u+=o)r.setY(u,r.getY(u)+c)}for(let l of[t,i])l.attributes.position.needsUpdate=!0,l.computeVertexNormals()}function LM(n){let e=n.getObjectByName("Deck").children;FM(e);for(let t of e){let i=t.geometry,s=i.attributes.position,r=new Float32Array(s.count*3),o=new Float32Array(s.count*3),a=new Float32Array(s.count*3),l=i.attributes.normal,c=new Float32Array(s.count*3),u=new Float32Array(s.count*3);for(let h=0;h<s.count;h++){let d=s.getX(h),f=s.getY(h)-ia,p=s.getZ(h),A=-Bc(p);r[3*h+1]=-.002*oa(p),o[3*h]=-.05*f*A,o[3*h+1]=.05*d*A,a[3*h]=-.00125*d*A*A,a[3*h+1]=-.00125*f*A*A;let m=l.getX(h),g=l.getY(h),w=1e3*(Bc(p-5e-4)-Bc(p+5e-4));c[3*h+2]=2*(oa(p+5e-4)-oa(p-5e-4))*g,u[3*h]=-.05*g*A,u[3*h+1]=.05*m*A,u[3*h+2]=.05*w*(m*f-g*d)}i.morphAttributes.position=[r,o,a].map(h=>new it(h,3)),i.morphAttributes.normal=[c,u,new Float32Array(s.count*3)].map(h=>new it(h,3)),i.morphTargetsRelative=!0,t.updateMorphTargets()}return t=>{let i=t.twist/.05;for(let s of e){let r=s.morphTargetInfluences;r[0]=t.flex/.002,r[1]=i,r[2]=i*i}}}function UM(n){let e=n.children.find(p=>p.material?.name.startsWith("Black powdercoat")),t=e.geometry.attributes.position,i=e.geometry.index.array,s=i.length;function r(p){let A=p-1;for(;s>0;){let m=i[s-3],g=i[s-2],w=i[s-1];if(Math.max(m,g,w)<A)break;A=Math.min(A,m,g,w),s-=3}return A}let o=r(t.count),a=r(o),l=new Float32Array(o-a);for(let p=a;p<o;p++){let A=(t.getY(p)*gh+t.getZ(p)*jf)/.034;l[p-a]=U(.012,.032,A)}e.geometry=e.geometry.clone();let c=e.geometry.attributes.position.setUsage(Bs),u=new sr,h=new ui,d=new ui,f=new ui(0,gh,jf);return(p,A)=>{u.copy(n.quaternion).invert(),h.copy(A).applyQuaternion(u),d.copy(f).applyMatrix4(p).sub(f),d.y-=qn,d.negate().applyQuaternion(u);for(let m=a;m<t.count;m++){let g=m<o?d:h,w=m<o?l[m-a]:1;c.setXYZ(m,t.getX(m)+g.x*w,t.getY(m)+g.y*w,t.getZ(m)+g.z*w)}c.clearUpdateRanges(),c.addUpdateRange(a*3,3*(t.count-a)),c.needsUpdate=!0}}function NM(n,e){let t=UM(e),i=n.children.find(d=>d.material?.name.startsWith("High-rebound")),s=i.geometry.attributes.position;i.geometry=i.geometry.clone();let r=i.geometry.attributes.position.setUsage(Bs),o=new Float32Array(r.count),a=-1/Math.hypot(1,.66),l=.66*a,c=new ui(0,a,l),u=new ui(0,.0758-qn,.006).addScaledVector(c,.032),h=new ui;for(let d=0;d<r.count;d++){let f=s.getX(d),p=s.getY(d)-.0758,A=s.getZ(d)-.006,m=a*p+l*A,g=Math.hypot(f,p*l-A*a),w=ie((m-.0118)/.0161,0,1)*ie((.05005-m)/.0139,0,1);o[d]=w*(.27+.73*U(.00465,.0119,g))}return d=>{h.copy(u).applyMatrix4(d).sub(u),h.y-=qn;let f=ie(c.dot(h),-.00475,.002);h.negate().addScaledVector(c,f),t(d,h);let p=d.elements,A=p[12]+h.x,m=p[13]+h.y-qn,g=p[14]+h.z;for(let w=0;w<r.count;w++){let y=o[w];if(!y)continue;let v=s.getX(w),S=s.getY(w)-qn,_=s.getZ(w);r.setXYZ(w,v+y*((p[0]-1)*v+p[4]*S+p[8]*_+A),S+qn+y*(p[1]*v+(p[5]-1)*S+p[9]*_+m),_+y*(p[2]*v+p[6]*S+(p[10]-1)*_+g))}r.needsUpdate=!0}}function kM(n){let e={value:1};function t(s,r,o){let a=s.onBeforeCompile;s.customProgramCacheKey=()=>r,s.onBeforeCompile=(l,c)=>{a.call(s,l,c),l.uniforms.deckInk=e;let u=`varying vec3 printCoord;
`;l.vertexShader=u+l.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 printCoord=position;`),l.fragmentShader=u+`uniform float deckInk;
`+l.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
`+o)}}let i=new Set;return n.traverse(s=>{let r=s.material;if(!r||i.has(r))return;i.add(r);let o=r.name;o.startsWith("Coarse downhill")?t(r,"maple-grip",`{
       float cut=printCoord.z-.385+.186*printCoord.x-.63*printCoord.x*printCoord.x;
       float px=max(.0004,.66*fwidth(cut));
       float band=1.-smoothstep(.0078-px,.0078+px,abs(cut));
       float pin=1.-smoothstep(.0029-px,.0029+px,abs(cut-.0155));
       float grit=clamp(.65+2.55*diffuseColor.g,.58,1.13);
       diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.76,.221,.044)*grit,band);
       diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.87,.75,.49)*grit,pin);
     }`):o.startsWith("Road-worn polyurethane")?t(r,"urethane-wall",`{
       float r=length(printCoord.yz);
       float px=max(.0005,.65*fwidth(r));
       float wall=smoothstep(.021,.026,printCoord.x);
       float ring=wall*(1.-smoothstep(.0041-px,.0041+px,abs(r-.026)));
       float lip=wall*(1.-smoothstep(.0012-px,.0012+px,abs(r-.0295)));
       float stamp=smoothstep(.016,.022,printCoord.y)*deckInk;
       vec3 dye=mix(vec3(.021,.132,.124),vec3(.91,.34,.075),max(stamp,lip));
       diffuseColor.rgb=mix(diffuseColor.rgb,dye,ring);
     }`):o.startsWith("Clear-coated maple")?(r.color.setRGB(1.39,1.16,.94),r.emissive.setRGB(.022,.008,.0018)):o.startsWith("High-rebound")?(r.color.setRGB(.68,.154,.021),r.roughness=.42):o.startsWith("Black powdercoat")?(r.color.setRGB(.075,.106,.114),r.metalness=.29):/^(Ground bearing|Satin 304|Blackened steel)/.test(o)&&(r.metalness=.47,r.roughness=.28)}),e}function zM(n,e,t){let i=n.fall.board,s=Me(i.s),r=pt(s,i.l+.1).sub(pt(s,i.l-.1)).normalize(),o=pt(Me(i.s+sa),i.l).sub(pt(Me(i.s-sa),i.l)).normalize(),a=r.clone().cross(o).normalize(),l=new sr().setFromRotationMatrix(new mh().makeBasis(o.clone().cross(a),a,o.negate()));l.multiply(new sr().setFromAxisAngle(ph,-(i.heading-s.a))),e.quaternion.copy(t.quaternion).invert().multiply(l),e.position.copy(t.worldToLocal(pt(s,i.l)))}function V1(n,e,t,i){n.rotation.set(t,0,-e,"XYZ"),n.position.set(0,-qn,0).applyQuaternion(n.quaternion),n.position.y+=qn-i,n.updateMatrix()}function K1({group:n,platform:e,vehicle:t,tilt:i,board:s,shadow:r}){let o={roll:0,drop:0,pitch:0,twist:0,flex:0},a=LM(s),l=kM(s),c=["Front_L","Front_R","Rear_L","Rear_R"].map(y=>{let v=s.getObjectByName("Wheel_"+y);return{wheel:v,rest:v.quaternion.clone(),sign:v.userData.rollingSign}}),u=["Front","Rear"].map((y,v)=>{let S=s.getObjectByName("Hanger_"+y),_=S.parent;return{hanger:S,truck:_,bush:NM(_,S),rest:_.quaternion.clone(),z:v?sa:-sa,x:0,y:qn,camber:0}}),h=new ui,d=new ui,f=new ui,p=new sr,A=new sr,m=new mh,g=new mh,w=new sr().setFromAxisAngle(qf,-Math.PI*.5);return y=>{y.fall?zM(y,t,n):(t.position.set(0,0,0),t.quaternion.identity()),t.updateWorldMatrix(!0,!1),d.copy(ph).transformDirection(t.matrixWorld);let v=y.fall?.board??y,S=y.fall?Math.exp(-14*y.fall.time):1,_=y.trucks;for(let b=0;b<2;b++){let C=u[b],M=y.deflect[b],B=na(M),I=fh(M),P=b?-1:1,F=.5*P*(_?.twist??0),N=qn+gh-ia;C.x=N*fh(F)*na(v.roll)+(ia-qn+N*na(F))*fh(v.roll)+P*jf*I;let D=0;for(let k=0;k<2;k++){let O=(k-.5)*H1;h.set(C.x+O*B,0,C.z+O*I).applyMatrix4(t.matrixWorld);let V=Fs(v,h),H=(qn+V.normal.dot(V.point.sub(h)))/V.normal.dot(d);k?(C.y=(D+H)*.5,C.camber=PM(ie((H-D)/H1,-.28,.28))):D=H;let ee=r.children[(b?2:4)+k];ee&&(ee.position.set(C.x+O*B,H-qn+.0021,C.z+O*I),ee.quaternion.setFromAxisAngle(ph,-M).multiply(w))}}let E=na(y.deflect[0])*u[0].camber,x=na(y.deflect[1])*u[1].camber;o.roll=v.roll-.5*(E+x),o.pitch=(_?.pitch??0)+IM(u[0].y-u[1].y,2*sa),o.drop=(_?.drop??0)+qn-.5*(u[0].y+u[1].y),o.twist=(_?.twist??0)-E+x,o.flex=S*(1-(y.push?.blend??0))*ie(.0011+.32*(_?.drop??0)+49e-5*ra(y.ay)/9.81,0,.002),V1(i,o.roll,o.pitch,o.drop),y.fall?V1(e,y.roll,0,0):(e.position.copy(i.position),e.quaternion.copy(i.quaternion)),a(o),l.value=1-U(1.6,6.2,y.speed);for(let b=0;b<2;b++){let{truck:C,hanger:M,rest:B,x:I,y:P,camber:F,z:N}=u[b],D=-Bc(N)*o.twist;C.position.set(ia*fh(D),ia*(1-na(D)),N),C.quaternion.setFromAxisAngle(Jf,D).multiply(B),C.updateMatrix(),p.setFromAxisAngle(ph,-y.deflect[b]).multiply(A.setFromAxisAngle(Jf,F)).multiply(B),m.makeRotationFromQuaternion(p).setPosition(f.set(I,P,N)),g.multiplyMatrices(i.matrix,C.matrix).invert().multiply(m),M.position.setFromMatrixPosition(g),M.quaternion.setFromRotationMatrix(g),u[b].bush(g)}for(let b=0;b<4;b++){let{wheel:C,rest:M,sign:B}=c[b];C.quaternion.copy(M).multiply(A.setFromAxisAngle(qf,B*y.wheels[b]))}return o}}var ss=(n,e)=>Ds-(n*n+e*e)/12742e3;function OM(n,e,t,i){let s=1-U(3580,4870,t);if(s)for(let r=0;r<i;r++){let o=e+r*3,a=n[o];if(a>=-330)break;if(a<-2360)continue;let l=n[o+1]-ss(a,-t),c=s*U(330,688,-a)*(1-U(1640,2360,-a))*U(55,210,l);if(!c)continue;let u=Ce(a*.0041,t*.0067+4.3),h=t+.24*a+51*u,d=Math.abs(Ce(h*.0091,7.4+a*.00225)),f=Ce(h*.0172-a*.0038,t*.0114+2.15),p=1-U(.04,.44,d+.122*f);n[o+1]+=c*(23*u+9.6*f+8-33*p)}}function q1(n,e,t){let i=t.length;for(let s=0;s<e.length;s++){let r=e[s],o=U(3680,4350,r);if(OM(n,3*s*i,r,i),!o)continue;let a=Math.log(r/4e3)*21,l=.5+.5*Ce(a*.72,9.43),c=390+.016*r+438*l,u=.045+.26*U(.08,.99,.5+.5*Ce(a*.94,7.19)),h=o*(91+.014*r)*(.91*Ce(a*.68,3.8)+.53*Ce(a*1.92,7.23));for(let d=i-1;d>=0;d--){let f=-t[d];if(f>=2800)break;let p=3*(s*i+d),A=n[p],m=ss(A,-r),g=n[p+1]-m,w=h*(1-U(215,2800,f));if(n[p]=A+w,n[p+1]+=ss(A+w,-r)-m,g<=0)continue;let y=u+.58*U(13,c,f)+(.42-u)*U(.59*c,1.69*c,f),v=f/(242+.025*r),S=$t(a*.52+.39*v,v*.43+7.61),_=Math.abs(Ce(a*.85+v*.29,v*.92+2.8)),E=ie(.992+.47*S+.18*(_-.4)-.16*(1-U(.05,.4,_)),.54,1.26);n[p+1]+=g*(y*E-1)*o*(1-U(890,2640,f))}}}var X1=[[672,3175,65,41,46,.57,.67],[647,3165,45,38,28,.32,.94],[716,3130,25,17,19,.74,.68],[756,3126,11,8,7,.14,1.04],[537,3260,17,21,11,-.22,.91],[563,3243,9,13,6,-.33,1.12],[2280,4328,149,91,112,.49,.65],[2188,4365,101,67,81,.16,.55],[2398,4290,77,59,43,.22,1.18],[2497,4253,28,21,23,-.21,.63],[2548,4235,21,13,9,.14,1.17],[1983,4418,59,44,37,.67,.91],[5775,5510,415,242,135,.33,1.13],[5294,5574,290,173,79,.14,.83],[6105,5360,411,191,67,.58,1.49],[6567,5150,146,101,38,.22,.93],[464,3494,55,40,25,.73,.68,-329],[427,3520,23,19,15,.41,.83],[393,3538,13,9,7,.16,.71],[515,3468,21,11,9,.44,.91],[538,3453,8,7,5,.02,.56],[423,3501,17,11,11,.74,.62],[425,3481,13,9,6,.46,.88],[424,3449,7,5,4,.86,.54],[462,3455,17,11,9,.58,.63],[483,3449,11,9,6,.27,.87],[497,3444,6,6,4,.88,.71],[622,3194,15,12,10,.64,.59],[606,3185,8,6,4,.12,.87],[637,3129,17,11,9,.59,.78],[609,3106,8,6,4,.57,.53]];function Y1(n,e,t=null){let i=new At;return i.setAttribute("position",new ct(n,3)),i.setIndex(e),t?i.setAttribute("uv",new ct(t,2)):i.computeVertexNormals(),i.computeBoundingSphere(),i}function J1(n,e,t=!1){let i=[],s=[],r=[],o=[],a=[];function l(h,d,f,p,A,m,g=!1){let w=r.length/3;for(let y of[-.19*A,A]){let v=h+y*f,S=d+y*p;r.push(v,ss(v,S),S),a.push(y,g?-A:A)}m&&o.push(w-2,w-1,w,w,w-1,w+1)}let c=n.attributes.position.array,u=!1;for(let h=0;h<c.length;h+=e*3){let d=c[h+2];if(-d>15100)break;let f=h+(e-1)*3;for(;f>h&&c[f+1]<ss(c[f],d);)f-=3;if(f===h||f===h+(e-1)*3){u=!1;continue}let p=c[f],A=c[f+1]-ss(p,d),m=ss(c[f+3],d)-c[f+4],g=p+(c[f+3]-p)*A/Math.max(1e-4,A+m),w=ie(74-d*.005+38*Ce(d*.006,8.52),39,177);l(g,d,1,0,w,u),u=!0}for(let h=0;h<X1.length;h++){let[d,f,p,A,m,g,w,y]=X1[h];if(t&&f>4e3)continue;let v=y!==void 0,S=m>40||v?32:m>17?20:12,_=m>40||v?11:m>17?6:4,E=h*17.513,x=Math.cos(g),b=Math.sin(g),C=i.length/3;i.push(d,y??ss(d,-f)+m*.93,-f);for(let B=1;B<=_;B++){let I=B/_,P=i.length/3;for(let F=0;F<S;F++){let N=F*2*Math.PI/S,D=Math.cos(N),k=Math.sin(N),O=.93+.18*Ce(D*2.06+E,k*2.06)+.069*Ce(D*6.5,k*6.5+E)+.081*Math.cos(3*N+E),V=v?(B-1)/(_-1):I,H=O*V+(v?14/Math.hypot(p*D,A*k)*(1-V):0),ee=p*D*H,te=A*k*H,$=d+ee*x-te*b,oe=-f+ee*b+te*x,K=$t(5.08*D*I+E+.64*k*I,2.13*k*I),q=Math.abs((D+.32*k)*I+.14*K-.33),me=(m>55?.68+.32*U(.026,.29,q):1)*Math.pow(1-I*I,w)*(.93+I*(.24*k-.43*D)+.47*K*U(0,.29,I)),de=ss($,oe)+m*me-1.42*I;v&&(de=y-(y-ss($,oe)+1.42)*Math.pow(V,1.32)+Math.sin(Math.PI*V)*(10.7*K-3.1*D+1.5*k)),i.push($,de,oe);let he=P+F,Ee=P+(F+1)%S;B===1?s.push(C,Ee,he):s.push(he-S,Ee-S,Ee,he-S,Ee,he)}}let M=i.length/3-S;for(let B=0;B<=S;B++){let I=3*(M+B%S),P=i[I],F=i[I+2],N=P-d,D=F+f,k=Math.max(1,Math.hypot(N,D));l(P,F,N/k,D/k,ie(k*1.14,12,251),B!==0,!0)}}return{reefs:Y1(i,s),breakers:Y1(r,o,a)}}var j1=[15984596,12008740,3227202,7828330,4085076,2704209,16766084,11354664,5325113,12499363,1976108],Z1="pgcADXQOPPYAABcOPPbJ/AYNPPa7+U0LPPb99gMJPPaz9EUGPPb68jcDPPbp8QAAPPaM8cn8PPbp8bv5PPb68v32PPaz9LP0PPb99vryPPa7+enxPPbJ/IzxPPYAAOnxPPY3A/ryPPZFBrP0PPYDCf32PPZNC7v5PPYGDcn8PPYXDgAAPPZ0DjcDPPYXDkUGPPYGDQMJPPZNC00LPPYDCQYNPPZFBhcOPPY3A0gNMgAAAPMMMgAL/fcLMgA9+mIKMgC490gIMgCe9cMFMgAJ9PUCMgAN8wAAMgC48gv9MgAN8z36MgAJ9Lj3MgCe9Z71MgC49wn0MgA9+g3zMgAL/bjyMgAAAA3zMgD1Agn0MgDDBZ71MgBICLj3MgBiCj36MgD3Cwv9MgDzDAAAMgBIDfUCMgDzDMMFMgD3C0gIMgBiCmIKMgBICPcLMgDDBfMMMgD1AmsNMgAAABUNMgAE/RcMMgAu+n4KMgCi914IMgCC9dIFMgDp8/wCMgDr8gAAMgCV8gT9MgDr8i76MgDp86L3MgCC9YL1MgCi9+nzMgAu+uvyMgAE/ZXyMgAAAOvyMgD8AunzMgDSBYL1MgBeCKL3MgB+Ci76MgAXDAT9MgAVDQAAMgBrDfwCMgAVDdIFMgAXDF4IMgB+Cn4KMgBeCBcMMgDSBRUNMgD8AmsN0gAAABUN0gAE/RcM0gAu+n4K0gCi914I0gCC9dIF0gDp8/wC0gDr8gAA0gCV8gT90gDr8i760gDp86L30gCC9YL10gCi9+nz0gAu+uvy0gAE/ZXy0gAAAOvy0gD8Aunz0gDSBYL10gBeCKL30gB+Ci760gAXDAT90gAVDQAA0gBrDfwC0gAVDdIF0gAXDF4I0gB+Cn4K0gBeCBcM0gDSBRUN0gD8AtgJ0gAAAJkJ0gDP/d4I0gC7+7IH0gDd+SMG0gBO+EUE0gAi9zEC0gBn9gAA0gAo9s/90gBn9rv70gAi99350gBO+E740gDd+SL30gC7+2f20gDP/Sj20gAAAGf20gAxAiL30gBFBE740gAjBt350gCyB7v70gDeCM/90gCZCQAA0gDYCTEC0gCZCUUE0gDeCCMG0gCyB7IH0gAjBt4I0gBFBJkJ0gAxAoMJ/QIAAEYJ/QLi/ZII/QLf+3AH/QIS+u4F/QKQ+CEE/QJu9x4C/QK69gAA/QJ99uL9/QK69t/7/QJu9xL6/QKQ+JD4/QIS+m73/QLf+7r2/QLi/X32/QIAALr2/QIeAm73/QIhBJD4/QLuBRL6/QJwB9/7/QKSCOL9/QJGCQAA/QKDCR4C/QJGCSEE/QKSCO4F/QJwB3AH/QLuBZII/QIhBEYJ/QIeAqEJ/QIAAGMJ/QLb/a0I/QLS+4cH/QL/+QEG/QJ5+C4E/QJT9yUC/QKd9gAA/QJf9tv9/QKd9tL7/QJT9//5/QJ5+Hn4/QL/+VP3/QLS+532/QLb/V/2/QIAAJ32/QIlAlP3/QIuBHn4/QIBBv/5/QKHB9L7/QKtCNv9/QJjCQAA/QKhCSUC/QJjCS4E/QKtCAEG/QKHB4cH/QIBBq0I/QIuBGMJ/QIlAu0IjgMAALQIjgME/gsIjgMh/PoGjgNv+pEFjgMG+d8DjgP19/wBjgNM9wAAjgMT9wT+jgNM9yH8jgP192/6jgMG+Qb5jgNv+vX3jgMh/Ez3jgME/hP3jgMAAEz3jgP8AfX3jgPfAwb5jgORBW/6jgP6BiH8jgMLCAT+jgO0CAAAjgPtCPwBjgO0CN8DjgMLCJEFjgP6BvoGjgORBQsIjgPfA7QIjgP8Ae0IjgMAALQIjgME/gsIjgMh/PoGjgNv+pEFjgMG+d8DjgP19/wBjgNM9wAAjgMT9wT+jgNM9yH8jgP192/6jgMG+Qb5jgNv+vX3jgMh/Ez3jgME/hP3jgMAAEz3jgP8AfX3jgPfAwb5jgORBW/6jgP6BiH8jgMLCAT+jgO0CAAAjgPtCPwBjgO0CN8DjgMLCJEFjgP6BvoGjgORBQsIjgPfA7QIjgP8AWwHyBQAADwHyBRZ/rAGyBTI/M0FyBRf+6EEyBQz+jgDyBRQ+acByBTE+AAAyBSU+Fn+yBTE+Mj8yBRQ+V/7yBQz+jP6yBRf+1D5yBTI/MT4yBRZ/pT4yBQAAMT4yBSnAVD5yBQ4AzP6yBShBF/7yBTNBcj8yBSwBln+yBQ8BwAAyBRsB6cByBQ8BzgDyBSwBqEEyBTNBc0FyBShBLAGyBQ4AzwHyBSnAWwHyBQAADwHyBRZ/rAGyBTI/M0FyBRf+6EEyBQz+jgDyBRQ+acByBTE+AAAyBSU+Fn+yBTE+Mj8yBRQ+V/7yBQz+jP6yBRf+1D5yBTI/MT4yBRZ/pT4yBQAAMT4yBSnAVD5yBQ4AzP6yBShBF/7yBTNBcj8yBSwBln+yBQ8BwAAyBRsB6cByBQ8BzgDyBSwBqEEyBTNBc0FyBShBLAGyBQ4AzwHyBSnAWMGvCAAADoGvCCU/sEFvCA7/f4EvCAF/PsDvCAC+8UCvCA/+mwBvCDG+QAAvCCd+ZT+vCDG+Tv9vCA/+gX8vCAC+wL7vCAF/D/6vCA7/cb5vCCU/p35vCAAAMb5vCBsAT/6vCDFAgL7vCD7AwX8vCD+BDv9vCDBBZT+vCA6BgAAvCBjBmwBvCA6BsUCvCDBBfsDvCD+BP4EvCD7A8EFvCDFAjoGvCBsAWMGvCAAADoGvCCU/sEFvCA7/f4EvCAF/PsDvCAC+8UCvCA/+mwBvCDG+QAAvCCd+ZT+vCDG+Tv9vCA/+gX8vCAC+wL7vCAF/D/6vCA7/cb5vCCU/p35vCAAAMb5vCBsAT/6vCDFAgL7vCD7AwX8vCD+BDv9vCDBBZT+vCA6BgAAvCBjBmwBvCA6BsUCvCDBBfsDvCD+BP4EvCD7A8EFvCDFAjoGvCBsATIFVC4AABEFVC7Y/q4EVC6//RAEVC7D/D0DVC7w+0ECVC5S+ygBVC7v+gAAVC7O+tj+VC7v+r/9VC5S+8P8VC7w+/D7VC7D/FL7VC6//e/6VC7Y/s76VC4AAO/6VC4oAVL7VC5BAvD7VC49A8P8VC4QBL/9VC6uBNj+VC4RBQAAVC4yBSgBVC4RBUECVC6uBD0DVC4QBBAEVC49A64EVC5BAhEFVC4oAUsFVC4AACkFVC7S/sUEVC60/SMEVC6z/E0DVC7d+0wCVC47+y4BVC7X+gAAVC61+tL+VC7X+rT9VC47+7P8VC7d+937VC6z/Dv7VC60/df6VC7S/rX6VC4AANf6VC4uATv7VC5MAt37VC5NA7P8VC4jBLT9VC7FBNL+VC4pBQAAVC5LBS4BVC4pBUwCVC7FBE0DVC4jBCMEVC5NA8UEVC5MAikFVC4uAUsFZy8AACkFZy/S/sUEZy+0/SMEZy+z/E0DZy/d+0wCZy87+y4BZy/X+gAAZy+1+tL+Zy/X+rT9Zy87+7P8Zy/d+937Zy+z/Dv7Zy+0/df6Zy/S/rX6Zy8AANf6Zy8uATv7Zy9MAt37Zy9NA7P8Zy8jBLT9Zy/FBNL+Zy8pBQAAZy9LBS4BZy8pBUwCZy/FBE0DZy8jBCMEZy9NA8UEZy9MAikFZy8uAWQFZy8AAEEFZy/N/tsEZy+p/TcEZy+k/FwDZy/J+1cCZy8l+zMBZy+/+gAAZy+c+s3+Zy+/+qn9Zy8l+6T8Zy/J+8n7Zy+k/CX7Zy+p/b/6Zy/N/pz6Zy8AAL/6Zy8zASX7Zy9XAsn7Zy9cA6T8Zy83BKn9Zy/bBM3+Zy9BBQAAZy9kBTMBZy9BBVcCZy/bBFwDZy83BDcEZy9cA9sEZy9XAkEFZy8zAbIHbzEAAIEHbzFK/u8GbzGp/AQGbzE0+8wEbzH8+VcDbzER+bYBbzF/+AAAbzFO+Er+bzF/+Kn8bzER+TT7bzH8+fz5bzE0+xH5bzGp/H/4bzFK/k74bzEAAH/4bzG2ARH5bzFXA/z5bzHMBDT7bzEEBqn8bzHvBkr+bzGBBwAAbzGyB7YBbzGBB1cDbzHvBswEbzEEBgQGbzHMBO8GbzFXA4EHbzG2ASAIbzEAAOwHbzEx/lIHbzF6/FoGbzHv+hEFbzGm+YYDbzGu+M8BbzEU+AAAbzHg9zH+bzEU+Hr8bzGu+O/6bzGm+ab5bzHv+q74bzF6/BT4bzEx/uD3bzEAABT4bzHPAa74bzGGA6b5bzERBe/6bzFaBnr8bzFSBzH+bzHsBwAAbzEgCM8BbzHsB4YDbzFSBxEFbzFaBloGbzERBVIHbzGGA+wHbzHPASAIFDIAAOwHFDIx/lIHFDJ6/FoGFDLv+hEFFDKm+YYDFDKu+M8BFDIU+AAAFDLg9zH+FDIU+Hr8FDKu+O/6FDKm+ab5FDLv+q74FDJ6/BT4FDIx/uD3FDIAABT4FDLPAa74FDKGA6b5FDIRBe/6FDJaBnr8FDJSBzH+FDLsBwAAFDIgCM8BFDLsB4YDFDJSBxEFFDJaBloGFDIRBVIHFDKGA+wHFDLPAasEFDIAAFAEFDI3/k0DFDKz/MkBFDKw+wAAFDJV+zf+FDKw+7P8FDKz/LD7FDI3/lX7FDIAALD7FDLJAbP8FDJNAzf+FDJQBAAAFDKrBMkBFDJQBE0DFDJNA1AEFDLJAYgEWDQAADAEWDRE/jQDWDTM/LwBWDTQ+wAAWDR4+0T+WDTQ+8z8WDTM/ND7WDRE/nj7WDQAAND7WDS8Acz8WDQ0A0T+WDQwBAAAWDSIBLwBWDQwBDQDWDQ0AzAEWDS8AfsEWDQAAJoEWDQY/oYDWDR6/OgBWDRm+wAAWDQF+xj+WDRm+3r8WDR6/Gb7WDQY/gX7WDQAAGb7WDToAXr8WDSGAxj+WDSaBAAAWDT7BOgBWDSaBIYDWDSGA5oEWDToAeIE1TQAAIME1TQi/nQD1TSM/N4B1TR9+wAA1TQe+yL+1TR9+4z81TSM/H371TQi/h771TQAAH371TTeAYz81TR0AyL+1TSDBAAA1TTiBN4B1TSDBHQD1TR0A4ME1TTeAUIE1TQAAO8D1TRf/gMD1TT9/KEB1TQR/AAA1TS++1/+1TQR/P381TT9/BH81TRf/r771TQAABH81TShAf381TQDA1/+1TTvAwAA1TRCBKEB1TTvAwMD1TQDA+8D1TShAUIEqDkAAO8DqDlf/gMDqDn9/KEBqDkR/AAAqDm++1/+qDkR/P38qDn9/BH8qDlf/r77qDkAABH8qDmhAf38qDkDA1/+qDnvAwAAqDlCBKEBqDnvAwMDqDkDA+8DqDmhAUwEEDYAAPgDEDZb/goDEDb2/KUBEDYI/AAAEDa0+1v+EDYI/Pb8EDb2/Aj8EDZb/rT7EDYAAAj8EDalAfb8EDYKA1v+EDb4AwAAEDZMBKUBEDb4AwoDEDYKA/gDEDalAUwEvTgAAPgDvThb/goDvTj2/KUBvTgI/AAAvTi0+1v+vTgI/Pb8vTj2/Aj8vThb/rT7vTgAAAj8vTilAfb8vTgKA1v+vTj4AwAAvThMBKUBvTj4AwoDvTgKA/gDvTilAewEqDkAAIwEqDke/nsDqDmF/OIBqDl0+wAAqDkU+x7+qDl0+4X8qDmF/HT7qDke/hT7qDkAAHT7qDniAYX8qDl7Ax7+qDmMBAAAqDnsBOIBqDmMBHsDqDl7A4wEqDniAewELzoAAIwELzoe/nsDLzqF/OIBLzp0+wAALzoU+x7+Lzp0+4X8LzqF/HT7Lzoe/hT7LzoAAHT7LzriAYX8Lzp7Ax7+LzqMBAAALzrsBOIBLzqMBHsDLzp7A4wELzriAUYFLzoAACQFLzrU/sAELzq2/R8ELzq2/EoDLzrh+0oCLzpA+ywBLzrc+gAALzq6+tT+Lzrc+rb9LzpA+7b8Lzrh++H7Lzq2/ED7Lzq2/dz6LzrU/rr6LzoAANz6LzosAUD7LzpKAuH7LzpKA7b8LzofBLb9LzrABNT+LzokBQAALzpGBSwBLzokBUoCLzrABEoDLzofBB8ELzpKA8AELzpKAiQFLzosAQAFsToAAOAEsTrj/oEEsTrV/ekDsTri/B4DsToX/CsCsTp/+x0BsTog+wAAsToA++P+sTog+9X9sTp/++L8sToX/Bf8sTri/H/7sTrV/SD7sTrj/gD7sToAACD7sTodAX/7sTorAhf8sToeA+L8sTrpA9X9sTqBBOP+sTrgBAAAsToABR0BsTrgBCsCsTqBBB4DsTrpA+kDsToeA4EEsTorAuAEsTodAQAFsToAAOAEsTrj/oEEsTrV/ekDsTri/B4DsToX/CsCsTp/+x0BsTog+wAAsToA++P+sTog+9X9sTp/++L8sToX/Bf8sTri/H/7sTrV/SD7sTrj/gD7sToAACD7sTodAX/7sTorAhf8sToeA+L8sTrpA9X9sTqBBOP+sTrgBAAAsToABR0BsTrgBCsCsTqBBB4DsTrpA+kDsToeA4EEsTorAuAEsTodAbEDNzwAAJkDNzwu/1MDNzxm/uMCNzyz/U0CNzwd/ZoBNzyt/NIANzxn/AAANzxP/C7/Nzxn/Gb+Nzyt/LP9Nzwd/R39Nzyz/a38Nzxm/mf8Nzwu/0/8NzwAAGf8NzzSAK38NzyaAR39NzxNArP9NzzjAmb+NzxTAy7/NzyZAwAANzyxA9IANzyZA5oBNzxTA00CNzzjAuMCNzxNAlMDNzyaAZkDNzzSALEDNzwAAJkDNzwu/1MDNzxm/uMCNzyz/U0CNzwd/ZoBNzyt/NIANzxn/AAANzxP/C7/Nzxn/Gb+Nzyt/LP9Nzwd/R39Nzyz/a38Nzxm/mf8Nzwu/0/8NzwAAGf8NzzSAK38NzyaAR39NzxNArP9NzzjAmb+NzxTAy7/NzyZAwAANzyxA9IANzyZA5oBNzxTA00CNzzjAuMCNzxNAlMDNzyaAZkDNzzSAJUBGD0AAIsBGD2m/20BGD1Q/z0BGD0D//0AGD3D/rAAGD2T/loAGD11/gAAGD1r/qb/GD11/lD/GD2T/gP/GD3D/sP+GD0D/5P+GD1Q/3X+GD2m/2v+GD0AAHX+GD1aAJP+GD2wAMP+GD39AAP/GD09AVD/GD1tAab/GD2LAQAAGD2VAVoAGD2LAbAAGD1tAf0AGD09AT0BGD39AG0BGD2wAIsBGD1aAA4BGD0AAOoAGD15/4cAGD0W/wAAGD3y/nn/GD0W/xb/GD15//L+GD0AABb/GD2HAHn/GD3qAAAAGD0OAYcAGD3qAOoAGD2HAA4BUz4AAOoAUz55/4cAUz4W/wAAUz7y/nn/Uz4W/xb/Uz55//L+Uz4AABb/Uz6HAHn/Uz7qAAAAUz4OAYcAUz7qAOoAUz6HAIYBUz4AAFIBUz49/8MAUz6u/gAAUz56/j3/Uz6u/q7+Uz49/3r+Uz4AAK7+Uz7DAD3/Uz5SAQAAUz6GAcMAUz5SAVIBUz7DACgA/T4AACMA/T7s/xQA/T7d/wAA/T7Y/+z//T7d/93//T7s/9j//T4AAN3//T4UAOz//T4jAAAA/T4oABQA/T4jACMA/T4UAB0A/T4AABQA/T7s/wAA/T7j/+z//T7s/+P//T4AAOz//T4UAAAA/T4dABQA/T4UABAAHUIAAAsAHUL1/wAAHULw//X/HUL1//D/HUIAAPX/HUILAAAAHUIQAAsAHUILACoEzTQhAGQEzTQhAGQEzTTf/yoEzTTf/yoEqjkhAGQEqjkhAGQEqjnf/yoEqjnf/80H+zEXAPsH+zEXAPsH+zHp/80H+zHp/80HXTQXAPsHXTQXAPsHXTTp/80HXTTp/9MH+DINAPsH+DIFAF0H+DLu/DUH+DL2/NMHGjMNAPsHGjMFAF0HGjPu/DUHGjP2/NMHPTQNAPsHPTQFAF0HPTTu/DUHPTT2/NMHXzQNAPsHXzQFAF0HXzTu/DUHXzT2/OYDzTSH/hsEzTRx/gIEzTQz/swDzTRJ/uYDqjmH/hsEqjlx/gIEqjkz/swDqjlJ/j4H+zEZ/WkH+zEH/VcH+zHd/CwH+zHv/D4HXTQZ/WkHXTQH/VcHXTTd/CwHXTTv/D8H+DIO/WEH+DL3/KEF+DJY+n8F+DJv+j8HGjMO/WEHGjP3/KEFGjNY+n8FGjNv+j8HPTQO/WEHPTT3/KEFPTRY+n8FPTRv+j8HXzQO/WEHXzT3/KEFXzRY+n8FXzRv+gkDzTQm/TIDzTT9/AMDzTTO/NoCzTT3/AkDqjkm/TIDqjn9/AMDqjnO/NoCqjn3/JQF+zGM+rUF+zFr+pUF+zFL+nQF+zFs+pQFXTSM+rUFXTRr+pUFXTRL+nQFXTRs+pEF+DKB+qgF+DJf+gkD+DKf+PIC+DLB+JEFGjOB+qgFGjNf+gkDGjOf+PICGjPB+JEFPTSB+qgFPTRf+gkDPTSf+PICPTTB+JEFXzSB+qgFXzRf+gkDXzSf+PICXzTB+LcBzTQ0/M0BzTT++48BzTTl+3kBzTQa/LcBqjk0/M0Bqjn++48Bqjnl+3kBqjka/BED+zHU+CMD+zGp+PkC+zGX+OcC+zHC+BEDXTTU+CMDXTSp+PkCXTSX+OcCXTTC+AoD+DLL+BID+DKj+Pv/+DIF+PP/+DIt+AoDGjPL+BIDGjOj+Pv/GjMF+PP/GjMt+AoDPTTL+BIDPTSj+Pv/PTQF+PP/PTQt+AoDXzTL+BIDXzSj+Pv/XzQF+PP/XzQt+CEAzTTW+yEAzTSc+9//zTSc+9//zTTW+yEAqjnW+yEAqjmc+9//qjmc+9//qjnW+xcA+zEz+BcA+zEF+On/+zEF+On/+zEz+BcAXTQz+BcAXTQF+On/XTQF+On/XTQz+A0A+DIt+AUA+DIF+O78+DKj+Pb8+DLL+A0AGjMt+AUAGjMF+O78GjOj+Pb8GjPL+A0APTQt+AUAPTQF+O78PTSj+Pb8PTTL+A0AXzQt+AUAXzQF+O78XzSj+Pb8XzTL+If+zTQa/HH+zTTl+zP+zTT++0n+zTQ0/If+qjka/HH+qjnl+zP+qjn++0n+qjk0/Bn9+zHC+Af9+zGX+N38+zGp+O/8+zHU+Bn9XTTC+Af9XTSX+N38XTSp+O/8XTTU+A79+DLB+Pf8+DKf+Fj6+DJf+m/6+DKB+g79GjPB+Pf8GjOf+Fj6GjNf+m/6GjOB+g79PTTB+Pf8PTSf+Fj6PTRf+m/6PTSB+g79XzTB+Pf8XzSf+Fj6XzRf+m/6XzSB+ib9zTT3/P38zTTO/M78zTT9/Pf8zTQm/Sb9qjn3/P38qjnO/M78qjn9/Pf8qjkm/Yz6+zFs+mv6+zFL+kv6+zFr+mz6+zGM+oz6XTRs+mv6XTRL+kv6XTRr+mz6XTSM+oH6+DJv+l/6+DJY+p/4+DL3/MH4+DIO/YH6GjNv+l/6GjNY+p/4GjP3/MH4GjMO/YH6PTRv+l/6PTRY+p/4PTT3/MH4PTQO/YH6XzRv+l/6XzRY+p/4XzT3/MH4XzQO/TT8zTRJ/v77zTQz/uX7zTRx/hr8zTSH/jT8qjlJ/v77qjkz/uX7qjlx/hr8qjmH/tT4+zHv/Kn4+zHd/Jf4+zEH/cL4+zEZ/dT4XTTv/Kn4XTTd/Jf4XTQH/cL4XTQZ/cv4+DL2/KP4+DLu/AX4+DIFAC34+DINAMv4GjP2/KP4GjPu/AX4GjMFAC34GjMNAMv4PTT2/KP4PTTu/AX4PTQFAC34PTQNAMv4XzT2/KP4XzTu/AX4XzQFAC34XzQNANb7zTTf/5z7zTTf/5z7zTQhANb7zTQhANb7qjnf/5z7qjnf/5z7qjkhANb7qjkhADP4+zHp/wX4+zHp/wX4+zEXADP4+zEXADP4XTTp/wX4XTTp/wX4XTQXADP4XTQXAC34+DLz/wX4+DL7/6P4+DISA8v4+DIKAy34GjPz/wX4GjP7/6P4GjMSA8v4GjMKAy34PTTz/wX4PTT7/6P4PTQSA8v4PTQKAy34XzTz/wX4XzT7/6P4XzQSA8v4XzQKAxr8zTR5AeX7zTSPAf77zTTNATT8zTS3ARr8qjl5AeX7qjmPAf77qjnNATT8qjm3AcL4+zHnApf4+zH5Aqn4+zEjA9T4+zERA8L4XTTnApf4XTT5Aqn4XTQjA9T4XTQRA8H4+DLyAp/4+DIJA1/6+DKoBYH6+DKRBcH4GjPyAp/4GjMJA1/6GjOoBYH6GjORBcH4PTTyAp/4PTQJA1/6PTSoBYH6PTSRBcH4XzTyAp/4XzQJA1/6XzSoBYH6XzSRBff8zTTaAs78zTQDA/38zTQyAyb9zTQJA/f8qjnaAs78qjkDA/38qjkyAyb9qjkJA2z6+zF0BUv6+zGVBWv6+zG1BYz6+zGUBWz6XTR0BUv6XTSVBWv6XTS1BYz6XTSUBW/6+DJ/BVj6+DKhBff8+DJhBw79+DI/B2/6GjN/BVj6GjOhBff8GjNhBw79GjM/B2/6PTR/BVj6PTShBff8PTRhBw79PTQ/B2/6XzR/BVj6XzShBff8XzRhBw79XzQ/B0n+zTTMAzP+zTQCBHH+zTQbBIf+zTTmA0n+qjnMAzP+qjkCBHH+qjkbBIf+qjnmA+/8+zEsB938+zFXBwf9+zFpBxn9+zE+B+/8XTQsB938XTRXBwf9XTRpBxn9XTQ+B/b8+DI1B+78+DJdBwUA+DL7Bw0A+DLTB/b8GjM1B+78GjNdBwUAGjP7Bw0AGjPTB/b8PTQ1B+78PTRdBwUAPTT7Bw0APTTTB/b8XzQ1B+78XzRdBwUAXzT7Bw0AXzTTB9//zTQqBN//zTRkBCEAzTRkBCEAzTQqBN//qjkqBN//qjlkBCEAqjlkBCEAqjkqBOn/+zHNB+n/+zH7BxcA+zH7BxcA+zHNB+n/XTTNB+n/XTT7BxcAXTT7BxcAXTTNB/P/+DLTB/v/+DL7BxID+DJdBwoD+DI1B/P/GjPTB/v/GjP7BxIDGjNdBwoDGjM1B/P/PTTTB/v/PTT7BxIDPTRdBwoDPTQ1B/P/XzTTB/v/XzT7BxIDXzRdBwoDXzQ1B3kBzTTmA48BzTQbBM0BzTQCBLcBzTTMA3kBqjnmA48BqjkbBM0BqjkCBLcBqjnMA+cC+zE+B/kC+zFpByMD+zFXBxED+zEsB+cCXTQ+B/kCXTRpByMDXTRXBxEDXTQsB/IC+DI/BwkD+DJhB6gF+DKhBZEF+DJ/BfICGjM/BwkDGjNhB6gFGjOhBZEFGjN/BfICPTQ/BwkDPTRhB6gFPTShBZEFPTR/BfICXzQ/BwkDXzRhB6gFXzShBZEFXzR/BdoCzTQJAwMDzTQyAzIDzTQDAwkDzTTaAtoCqjkJAwMDqjkyAzIDqjkDAwkDqjnaAnQF+zGUBZUF+zG1BbUF+zGVBZQF+zF0BXQFXTSUBZUFXTS1BbUFXTSVBZQFXTR0BX8F+DKRBaEF+DKoBWEH+DIJAz8H+DLyAn8FGjORBaEFGjOoBWEHGjMJAz8HGjPyAn8FPTSRBaEFPTSoBWEHPTQJAz8HPTTyAn8FXzSRBaEFXzSoBWEHXzQJAz8HXzTyAswDzTS3AQIEzTTNARsEzTSPAeYDzTR5AcwDqjm3AQIEqjnNARsEqjmPAeYDqjl5ASwH+zERA1cH+zEjA2kH+zH5Aj4H+zHnAiwHXTQRA1cHXTQjA2kHXTT5Aj4HXTTnAjUH+DIKA10H+DISA/sH+DL7/9MH+DLz/zUHGjMKA10HGjMSA/sHGjP7/9MHGjPz/zUHPTQKA10HPTQSA/sHPTT7/9MHPTTz/zUHXzQKA10HXzQSA/sHXzT7/9MHXzTz/8b44QVJBFD44QWuBD764QXqBrP64QWFBsb4IwpJBFD4IwquBD76IwrqBrP6IwqFBoj4LgbkBHL4Lgb3BPr5Lga+BhD6LgarBoj41QnkBHL41Qn3BPr51Qm+BhD61QmrBnf4VAjzBF74VAgJBeb5VAjPBv/5VAi6Bnf4ggjzBF74gggJBeb5ggjPBv/5ggi6BpD54w0YBBv54w19BIz64w0pBgH74w3EBZD5JRIYBBv5JRJ9BIz6JRIpBgH7JRLEBVP5MA6zBD35MA7GBEj6MA79BV76MA7qBVP52BGzBD352BHGBEj62BH9BV762BHqBUH5VhDCBCj5VhDYBDT6VhAOBk36VhD5BUH5hBDCBCj5hBDYBDT6hBAOBk36hBD5BUz67BiKA9b57BjvAzT77BiEBan77BgfBUz6Lh2KA9b5Lh3vAzT7Lh2EBan7Lh0fBQ76ORklBPj5ORk4BPD6ORlYBQb7ORlFBQ764BwlBPj54Bw4BPD64BxYBQb74BxFBf35Xxs0BOT5XxtKBNz6XxtqBfX6XxtUBf35jRs0BOT5jRtKBNz6jRtqBfX6jRtUBSD7vSTjAqv6vSRIA/j7vSTLBG38vSRlBCD7/yjjAqv6/yhIA/j7/yjLBG38/yhlBOP6CyV+A836CyWRA7X7CyWeBMv7CyWLBOP6sSh+A836sSiRA7X7sSieBMv7sSiLBNL6MCeNA7n6MCejA6D7MCewBLn7MCeaBNL6XieNA7n6XiejA6D7XiewBLn7XieaBEcE4QU7B60E4QWwB+kG4QXEBYQG4QVOBUcEIwo7B60EIwqwB+kGIwrEBYQGIwpOBeMELgZ5B/YELgaPB7wGLgYHBqkGLgbxBeME1Ql5B/YE1QmPB7wG1QkHBqkG1QnxBfIEVAiKBwcFVAijB84GVAgcBrgGVAgDBvIEggiKBwcFggijB84GgggcBrgGgggDBhcE4w1xBnwE4w3mBigG4w12BcMF4w0ABRcEJRJxBnwEJRLmBigGJRJ2BcMFJRIABbIEMA6uBsUEMA7EBvwFMA65BekFMA6jBbIE2BGuBsUE2BHEBvwF2BG5BekF2BGjBcEEVhDABtcEVhDZBg0GVhDNBfgFVhC0BcEEhBDABtcEhBDZBg0GhBDNBfgFhBC0BYkD7Bi1Be4D7BgqBoMF7BjNBB4F7BhYBIkDLh21Be4DLh0qBoMFLh3NBB4FLh1YBCQEORnzBTcEORkJBlcFORkRBUQFORn7BCQE4BzzBTcE4BwJBlcF4BwRBUQF4Bz7BDMEXxsEBkkEXxsdBmkFXxslBVMFXxsMBTMEjRsEBkkEjRsdBmkFjRslBVMFjRsMBeICvSTgBEcDvSRWBcoEvSQJBGUEvSSTA+IC/yjgBEcD/yhWBcoE/ygJBGUE/yiTA30DCyUeBZADCyU0BZ0ECyVMBIoECyU2BH0DsSgeBZADsSg0BZ0EsShMBIoEsSg2BIwDMCcvBaIDMCdIBa8EMCdhBJkEMCdIBIwDXicvBaIDXidIBa8EXidhBJkEXidIBDwH4QW6+7EH4QVV+8UF4QUY+VAF4QV9+TwHIwq6+7EHIwpV+8UFIwoY+VAFIwp9+XoHLgYf+5AHLgYM+wkGLgZF+fMFLgZY+XoH1Qkf+5AH1QkM+wkG1QlF+fMF1QlY+YsHVAgQ+6QHVAj6+h0GVAgz+QQGVAhJ+YsHgggQ+6QHggj6+h0Ggggz+QQGgghJ+XIG4w3r++cG4w2G+3cF4w3Z+QEF4w0++nIGJRLr++cGJRKG+3cFJRLZ+QEFJRI++q8GMA5P+8UGMA48+7oFMA4F+qQFMA4Y+q8G2BFP+8UG2BE8+7oF2BEF+qQF2BEY+sEGVhBA+9oGVhAr+88FVhD0+bYFVhAJ+sEGhBBA+9oGhBAr+88FhBD0+bYFhBAJ+rYF7Bh4/CsG7BgT/M4E7Bh++lkE7Bjj+rYFLh14/CsGLh0T/M4ELh1++lkELh3j+vMFORnd+wkGORnK+xIFORmq+vwEORm9+vMF4Bzd+wkG4BzK+xIF4Byq+vwE4By9+gUGXxvO+x4GXxu5+yYFXxuY+g0FXxuu+gUGjRvO+x4GjRu5+yYFjRuY+g0FjRuu+uEEvSQf/VYFvSS6/AoEvSQ3+5QDvSSc++EE/ygf/VYF/yi6/AoE/yg3+5QD/yic+x4FCyWE/DQFCyVx/E0ECyVk+zcECyV2+x4FsSiE/DQFsShx/E0EsShk+zcEsSh2+zAFMCd1/EkFMCdf/GIEMCdS+0kEMCdn+zAFXid1/EkFXidf/GIEXidS+0kEXidn+7v74QXD+Ff74QVO+Br54QU5+n/54QWv+rv7IwrD+Ff7IwpO+Br5Iwo5+n/5Iwqv+iD7LgaF+A37LgZv+Eb5Lgb2+Vn5LgYM+iD71QmF+A371Qlv+Eb51Qn2+Vn51QkM+hH7VAh0+Pz6VAhb+DX5VAji+Ur5VAj7+RH7ggh0+Pz6gghb+DX5ggji+Ur5ggj7+ez74w2N+Yf74w0Y+dr54w2I+j/64w39+uz7JRKN+Yf7JRIY+dr5JRKI+j/6JRL9+lH7MA5Q+T77MA46+Qf6MA5F+hr6MA5b+lH72BFQ+T772BE6+Qf62BFF+hr62BFb+kL7VhA++Sz7VhAl+fX5VhAw+gv6VhBJ+kL7hBA++Sz7hBAl+fX5hBAw+gv6hBBJ+nr87BhK+hX87BjU+X/67Bgw++T67Bim+3r8Lh1K+hX8Lh3U+X/6Lh0w++T6Lh2m+977ORkM+sv7ORn2+av6ORnt+r76ORkD+9774BwM+sv74Bz2+av64Bzt+r764BwD+8/7Xxv6+br7Xxvh+Zn6XxvZ+q/6Xxvy+s/7jRv6+br7jRvh+Zn6jRvZ+q/6jRvy+iD9vSQf+7v8vSSp+jj7vST1+537vSRr/CD9/ygf+7v8/yip+jj7/yj1+537/yhr/IX8CyXh+nL8CyXL+mT7CyWy+3f7CyXI+4X8sSjh+nL8sSjL+mT7sSiy+3f7sSjI+3b8MCfP+mD8MCe2+lP7MCed+2j7MCe3+3b8XifP+mD8Xie2+lP7Xied+2j7Xie3+7QCRPiaEAMTRPiaEAMTRPi+BbQCRPi+BbQCGAGaEAMTGAGaEAMTGAG+BbQCGAG+BSAD+ABWEJgS+ABWEJgS+AACBiAD+AACBiADXghWEJgSXghWEJgSXggCBiADXggCBgwDLwheEAwDLwj6BQwDmgssC6wSLwheEKwSLwj6BawSmgssC0QC7gcIEXQT7gcIEXQTpAssC0QCpAssC0QCUggIEXQTUggIEXQTCAwsC0QCCAwsC0QC7gdQBXQT7gdQBXQTpAssC0QCpAssC0QCUghQBXQTUghQBXQTCAwsC0QCCAwsC6gEygOOEL8GygOOEL8GygNCEKgEygNCEKgEzAaOEL8GzAaOEL8GzAZCEKgEzAZCEAgFFQSuEGEGFQSuEGEGFQSGEAgFFQSGEAgFgQauEGEGgQauEGEGgQaGEAgFgQaGEAkIygOOECAKygOOECAKygNCEAkIygNCEAkIzAaOECAKzAaOECAKzAZCEAkIzAZCEGgIFQSuEMEJFQSuEMEJFQSGEGgIFQSGEGgIgQauEMEJgQauEMEJgQaGEGgIgQaGEBwPygOOEDMRygOOEDMRygNCEBwPygNCEBwPzAaOEDMRzAaOEDMRzAZCEBwPzAZCEHsPFQSuENMQFQSuENMQFQSGEHsPFQSGEHsPgQauENMQgQauENMQgQaGEHsPgQaGEJcL8ACfEM0N8ACfEM0N8ABZEJcL8ABZEJcLDgafEM0NDgafEM0NDgZZEJcLDgZZEK0OLwgOCzkQLwgOCzkQLwiICa0OLwiICa0Okw0OCzkQkw0OCzkQkw2ICa0Okw2ICYEOLw1FC2YQLw1FC2YQLw1RCYEOLw1RCYEOsQ1FC2YQsQ1FC2YQsQ1RCYEOsQ1RCQAAGwAaAAMaABkAGAADGAAXABYAAxYAFQAUAAMUABMAEgADEgARABAAAxAADwAOAAMOAA0ADAADDAALAAoAAwoACQAIAAMIAAcABgADBgAFAAQAAwQAAwACAAMCAAEAAAADAAAaABgAAxgAFgAUAAMUABIAEAADEAAOAAwAAwwACgAIAAMIAAYABAADBAACAAAAAwAAGAAUAAMUABAADAADDAAIAAQAAwQAAAAUAAMUAAwABAADNwAcAB0AAx0AHgAfAAMfACAAIQADIQAiACMAAyMAJAAlAAMlACYAJwADJwAoACkAAykAKgArAAMrACwALQADLQAuAC8AAy8AMAAxAAMxADIAMwADMwA0ADUAAzUANgA3AAM3AB0AHwADHwAhACMAAyMAJQAnAAMnACkAKwADKwAtAC8AAy8AMQAzAAMzADUANwADNwAfACMAAyMAJwArAAMrAC8AMwADMwA3ACMAAyMAKwAzAAMAAAEAHQADAAAdABwAAwEAAgAeAAMBAB4AHQADAgADAB8AAwIAHwAeAAMDAAQAIAADAwAgAB8AAwQABQAhAAMEACEAIAADBQAGACIAAwUAIgAhAAMGAAcAIwADBgAjACIAAwcACAAkAAMHACQAIwADCAAJACUAAwgAJQAkAAMJAAoAJgADCQAmACUAAwoACwAnAAMKACcAJgADCwAMACgAAwsAKAAnAAMMAA0AKQADDAApACgAAw0ADgAqAAMNACoAKQADDgAPACsAAw4AKwAqAAMPABAALAADDwAsACsAAxAAEQAtAAMQAC0ALAADEQASAC4AAxEALgAtAAMSABMALwADEgAvAC4AAxMAFAAwAAMTADAALwADFAAVADEAAxQAMQAwAAMVABYAMgADFQAyADEAAxYAFwAzAAMWADMAMgADFwAYADQAAxcANAAzAAMYABkANQADGAA1ADQAAxkAGgA2AAMZADYANQADGgAbADcAAxoANwA2AAMbAAAAHAADGwAcADcAAzgAUwBSAAlSAFEAUAAJUABPAE4ACU4ATQBMAAlMAEsASgAJSgBJAEgACUgARwBGAAlGAEUARAAJRABDAEIACUIAQQBAAAlAAD8APgAJPgA9ADwACTwAOwA6AAk6ADkAOAAJOABSAFAACVAATgBMAAlMAEoASAAJSABGAEQACUQAQgBAAAlAAD4APAAJPAA6ADgACTgAUABMAAlMAEgARAAJRABAADwACTwAOABMAAlMAEQAPAAJbwBUAFUACVUAVgBXAAlXAFgAWQAJWQBaAFsACVsAXABdAAldAF4AXwAJXwBgAGEACWEAYgBjAAljAGQAZQAJZQBmAGcACWcAaABpAAlpAGoAawAJawBsAG0ACW0AbgBvAAlvAFUAVwAJVwBZAFsACVsAXQBfAAlfAGEAYwAJYwBlAGcACWcAaQBrAAlrAG0AbwAJbwBXAFsACVsAXwBjAAljAGcAawAJawBvAFsACVsAYwBrAAk4ADkAVQAJOABVAFQACTkAOgBWAAk5AFYAVQAJOgA7AFcACToAVwBWAAk7ADwAWAAJOwBYAFcACTwAPQBZAAk8AFkAWAAJPQA+AFoACT0AWgBZAAk+AD8AWwAJPgBbAFoACT8AQABcAAk/AFwAWwAJQABBAF0ACUAAXQBcAAlBAEIAXgAJQQBeAF0ACUIAQwBfAAlCAF8AXgAJQwBEAGAACUMAYABfAAlEAEUAYQAJRABhAGAACUUARgBiAAlFAGIAYQAJRgBHAGMACUYAYwBiAAlHAEgAZAAJRwBkAGMACUgASQBlAAlIAGUAZAAJSQBKAGYACUkAZgBlAAlKAEsAZwAJSgBnAGYACUsATABoAAlLAGgAZwAJTABNAGkACUwAaQBoAAlNAE4AagAJTQBqAGkACU4ATwBrAAlOAGsAagAJTwBQAGwACU8AbABrAAlQAFEAbQAJUABtAGwACVEAUgBuAAlRAG4AbQAJUgBTAG8ACVIAbwBuAAlTADgAVAAJUwBUAG8ACXAAiwCKAAOKAIkAiAADiACHAIYAA4YAhQCEAAOEAIMAggADggCBAIAAA4AAfwB+AAN+AH0AfAADfAB7AHoAA3oAeQB4AAN4AHcAdgADdgB1AHQAA3QAcwByAANyAHEAcAADcACKAIgAA4gAhgCEAAOEAIIAgAADgAB+AHwAA3wAegB4AAN4AHYAdAADdAByAHAAA3AAiACEAAOEAIAAfAADfAB4AHQAA3QAcACEAAOEAHwAdAADpwCMAI0AA40AjgCPAAOPAJAAkQADkQCSAJMAA5MAlACVAAOVAJYAlwADlwCYAJkAA5kAmgCbAAObAJwAnQADnQCeAJ8AA58AoAChAAOhAKIAowADowCkAKUAA6UApgCnAAOnAI0AjwADjwCRAJMAA5MAlQCXAAOXAJkAmwADmwCdAJ8AA58AoQCjAAOjAKUApwADpwCPAJMAA5MAlwCbAAObAJ8AowADowCnAJMAA5MAmwCjAANwAHEAjQADcACNAIwAA3EAcgCOAANxAI4AjQADcgBzAI8AA3IAjwCOAANzAHQAkAADcwCQAI8AA3QAdQCRAAN0AJEAkAADdQB2AJIAA3UAkgCRAAN2AHcAkwADdgCTAJIAA3cAeACUAAN3AJQAkwADeAB5AJUAA3gAlQCUAAN5AHoAlgADeQCWAJUAA3oAewCXAAN6AJcAlgADewB8AJgAA3sAmACXAAN8AH0AmQADfACZAJgAA30AfgCaAAN9AJoAmQADfgB/AJsAA34AmwCaAAN/AIAAnAADfwCcAJsAA4AAgQCdAAOAAJ0AnAADgQCCAJ4AA4EAngCdAAOCAIMAnwADggCfAJ4AA4MAhACgAAODAKAAnwADhACFAKEAA4QAoQCgAAOFAIYAogADhQCiAKEAA4YAhwCjAAOGAKMAogADhwCIAKQAA4cApACjAAOIAIkApQADiAClAKQAA4kAigCmAAOJAKYApQADigCLAKcAA4oApwCmAAOLAHAAjAADiwCMAKcAA6gAwwDCAAnCAMEAwAAJwAC/AL4ACb4AvQC8AAm8ALsAugAJugC5ALgACbgAtwC2AAm2ALUAtAAJtACzALIACbIAsQCwAAmwAK8ArgAJrgCtAKwACawAqwCqAAmqAKkAqAAJqADCAMAACcAAvgC8AAm8ALoAuAAJuAC2ALQACbQAsgCwAAmwAK4ArAAJrACqAKgACagAwAC8AAm8ALgAtAAJtACwAKwACawAqAC8AAm8ALQArAAJ3wDEAMUACcUAxgDHAAnHAMgAyQAJyQDKAMsACcsAzADNAAnNAM4AzwAJzwDQANEACdEA0gDTAAnTANQA1QAJ1QDWANcACdcA2ADZAAnZANoA2wAJ2wDcAN0ACd0A3gDfAAnfAMUAxwAJxwDJAMsACcsAzQDPAAnPANEA0wAJ0wDVANcACdcA2QDbAAnbAN0A3wAJ3wDHAMsACcsAzwDTAAnTANcA2wAJ2wDfAMsACcsA0wDbAAmoAKkAxQAJqADFAMQACakAqgDGAAmpAMYAxQAJqgCrAMcACaoAxwDGAAmrAKwAyAAJqwDIAMcACawArQDJAAmsAMkAyAAJrQCuAMoACa0AygDJAAmuAK8AywAJrgDLAMoACa8AsADMAAmvAMwAywAJsACxAM0ACbAAzQDMAAmxALIAzgAJsQDOAM0ACbIAswDPAAmyAM8AzgAJswC0ANAACbMA0ADPAAm0ALUA0QAJtADRANAACbUAtgDSAAm1ANIA0QAJtgC3ANMACbYA0wDSAAm3ALgA1AAJtwDUANMACbgAuQDVAAm4ANUA1AAJuQC6ANYACbkA1gDVAAm6ALsA1wAJugDXANYACbsAvADYAAm7ANgA1wAJvAC9ANkACbwA2QDYAAm9AL4A2gAJvQDaANkACb4AvwDbAAm+ANsA2gAJvwDAANwACb8A3ADbAAnAAMEA3QAJwADdANwACcEAwgDeAAnBAN4A3QAJwgDDAN8ACcIA3wDeAAnDAKgAxAAJwwDEAN8ACeAA+wD6AAD6APkA+AAA+AD3APYAAPYA9QD0AAD0APMA8gAA8gDxAPAAAPAA7wDuAADuAO0A7AAA7ADrAOoAAOoA6QDoAADoAOcA5gAA5gDlAOQAAOQA4wDiAADiAOEA4AAA4AD6APgAAPgA9gD0AAD0APIA8AAA8ADuAOwAAOwA6gDoAADoAOYA5AAA5ADiAOAAAOAA+AD0AAD0APAA7AAA7ADoAOQAAOQA4AD0AAD0AOwA5AAAFwH8AP0AAP0A/gD/AAD/AAABAQEAAQECAQMBAAMBBAEFAQAFAQYBBwEABwEIAQkBAAkBCgELAQALAQwBDQEADQEOAQ8BAA8BEAERAQARARIBEwEAEwEUARUBABUBFgEXAQAXAf0A/wAA/wABAQMBAAMBBQEHAQAHAQkBCwEACwENAQ8BAA8BEQETAQATARUBFwEAFwH/AAMBAAMBBwELAQALAQ8BEwEAEwEXAQMBAAMBCwETAQDgAOEA/QAA4AD9APwAAOEA4gD+AADhAP4A/QAA4gDjAP8AAOIA/wD+AADjAOQAAAEA4wAAAf8AAOQA5QABAQDkAAEBAAEA5QDmAAIBAOUAAgEBAQDmAOcAAwEA5gADAQIBAOcA6AAEAQDnAAQBAwEA6ADpAAUBAOgABQEEAQDpAOoABgEA6QAGAQUBAOoA6wAHAQDqAAcBBgEA6wDsAAgBAOsACAEHAQDsAO0ACQEA7AAJAQgBAO0A7gAKAQDtAAoBCQEA7gDvAAsBAO4ACwEKAQDvAPAADAEA7wAMAQsBAPAA8QANAQDwAA0BDAEA8QDyAA4BAPEADgENAQDyAPMADwEA8gAPAQ4BAPMA9AAQAQDzABABDwEA9AD1ABEBAPQAEQEQAQD1APYAEgEA9QASAREBAPYA9wATAQD2ABMBEgEA9wD4ABQBAPcAFAETAQD4APkAFQEA+AAVARQBAPkA+gAWAQD5ABYBFQEA+gD7ABcBAPoAFwEWAQD7AOAA/AAA+wD8ABcBABgBMwEyAQEyATEBMAEBMAEvAS4BAS4BLQEsAQEsASsBKgEBKgEpASgBASgBJwEmAQEmASUBJAEBJAEjASIBASIBIQEgAQEgAR8BHgEBHgEdARwBARwBGwEaAQEaARkBGAEBGAEyATABATABLgEsAQEsASoBKAEBKAEmASQBASQBIgEgAQEgAR4BHAEBHAEaARgBARgBMAEsAQEsASgBJAEBJAEgARwBARwBGAEsAQEsASQBHAEBTwE0ATUBATUBNgE3AQE3ATgBOQEBOQE6ATsBATsBPAE9AQE9AT4BPwEBPwFAAUEBAUEBQgFDAQFDAUQBRQEBRQFGAUcBAUcBSAFJAQFJAUoBSwEBSwFMAU0BAU0BTgFPAQFPATUBNwEBNwE5ATsBATsBPQE/AQE/AUEBQwEBQwFFAUcBAUcBSQFLAQFLAU0BTwEBTwE3ATsBATsBPwFDAQFDAUcBSwEBSwFPATsBATsBQwFLAQEYARkBNQEBGAE1ATQBARkBGgE2AQEZATYBNQEBGgEbATcBARoBNwE2AQEbARwBOAEBGwE4ATcBARwBHQE5AQEcATkBOAEBHQEeAToBAR0BOgE5AQEeAR8BOwEBHgE7AToBAR8BIAE8AQEfATwBOwEBIAEhAT0BASABPQE8AQEhASIBPgEBIQE+AT0BASIBIwE/AQEiAT8BPgEBIwEkAUABASMBQAE/AQEkASUBQQEBJAFBAUABASUBJgFCAQElAUIBQQEBJgEnAUMBASYBQwFCAQEnASgBRAEBJwFEAUMBASgBKQFFAQEoAUUBRAEBKQEqAUYBASkBRgFFAQEqASsBRwEBKgFHAUYBASsBLAFIAQErAUgBRwEBLAEtAUkBASwBSQFIAQEtAS4BSgEBLQFKAUkBAS4BLwFLAQEuAUsBSgEBLwEwAUwBAS8BTAFLAQEwATEBTQEBMAFNAUwBATEBMgFOAQExAU4BTQEBMgEzAU8BATIBTwFOAQEzARgBNAEBMwE0AU8BAVABawFqAQBqAWkBaAEAaAFnAWYBAGYBZQFkAQBkAWMBYgEAYgFhAWABAGABXwFeAQBeAV0BXAEAXAFbAVoBAFoBWQFYAQBYAVcBVgEAVgFVAVQBAFQBUwFSAQBSAVEBUAEAUAFqAWgBAGgBZgFkAQBkAWIBYAEAYAFeAVwBAFwBWgFYAQBYAVYBVAEAVAFSAVABAFABaAFkAQBkAWABXAEAXAFYAVQBAFQBUAFkAQBkAVwBVAEAhwFsAW0BAG0BbgFvAQBvAXABcQEAcQFyAXMBAHMBdAF1AQB1AXYBdwEAdwF4AXkBAHkBegF7AQB7AXwBfQEAfQF+AX8BAH8BgAGBAQCBAYIBgwEAgwGEAYUBAIUBhgGHAQCHAW0BbwEAbwFxAXMBAHMBdQF3AQB3AXkBewEAewF9AX8BAH8BgQGDAQCDAYUBhwEAhwFvAXMBAHMBdwF7AQB7AX8BgwEAgwGHAXMBAHMBewGDAQBQAVEBbQEAUAFtAWwBAFEBUgFuAQBRAW4BbQEAUgFTAW8BAFIBbwFuAQBTAVQBcAEAUwFwAW8BAFQBVQFxAQBUAXEBcAEAVQFWAXIBAFUBcgFxAQBWAVcBcwEAVgFzAXIBAFcBWAF0AQBXAXQBcwEAWAFZAXUBAFgBdQF0AQBZAVoBdgEAWQF2AXUBAFoBWwF3AQBaAXcBdgEAWwFcAXgBAFsBeAF3AQBcAV0BeQEAXAF5AXgBAF0BXgF6AQBdAXoBeQEAXgFfAXsBAF4BewF6AQBfAWABfAEAXwF8AXsBAGABYQF9AQBgAX0BfAEAYQFiAX4BAGEBfgF9AQBiAWMBfwEAYgF/AX4BAGMBZAGAAQBjAYABfwEAZAFlAYEBAGQBgQGAAQBlAWYBggEAZQGCAYEBAGYBZwGDAQBmAYMBggEAZwFoAYQBAGcBhAGDAQBoAWkBhQEAaAGFAYQBAGkBagGGAQBpAYYBhQEAagFrAYcBAGoBhwGGAQBrAVABbAEAawFsAYcBAIgBowGiAQmiAaEBoAEJoAGfAZ4BCZ4BnQGcAQmcAZsBmgEJmgGZAZgBCZgBlwGWAQmWAZUBlAEJlAGTAZIBCZIBkQGQAQmQAY8BjgEJjgGNAYwBCYwBiwGKAQmKAYkBiAEJiAGiAaABCaABngGcAQmcAZoBmAEJmAGWAZQBCZQBkgGQAQmQAY4BjAEJjAGKAYgBCYgBoAGcAQmcAZgBlAEJlAGQAYwBCYwBiAGcAQmcAZQBjAEJvwGkAaUBCaUBpgGnAQmnAagBqQEJqQGqAasBCasBrAGtAQmtAa4BrwEJrwGwAbEBCbEBsgGzAQmzAbQBtQEJtQG2AbcBCbcBuAG5AQm5AboBuwEJuwG8Ab0BCb0BvgG/AQm/AaUBpwEJpwGpAasBCasBrQGvAQmvAbEBswEJswG1AbcBCbcBuQG7AQm7Ab0BvwEJvwGnAasBCasBrwGzAQmzAbcBuwEJuwG/AasBCasBswG7AQmIAYkBpQEJiAGlAaQBCYkBigGmAQmJAaYBpQEJigGLAacBCYoBpwGmAQmLAYwBqAEJiwGoAacBCYwBjQGpAQmMAakBqAEJjQGOAaoBCY0BqgGpAQmOAY8BqwEJjgGrAaoBCY8BkAGsAQmPAawBqwEJkAGRAa0BCZABrQGsAQmRAZIBrgEJkQGuAa0BCZIBkwGvAQmSAa8BrgEJkwGUAbABCZMBsAGvAQmUAZUBsQEJlAGxAbABCZUBlgGyAQmVAbIBsQEJlgGXAbMBCZYBswGyAQmXAZgBtAEJlwG0AbMBCZgBmQG1AQmYAbUBtAEJmQGaAbYBCZkBtgG1AQmaAZsBtwEJmgG3AbYBCZsBnAG4AQmbAbgBtwEJnAGdAbkBCZwBuQG4AQmdAZ4BugEJnQG6AbkBCZ4BnwG7AQmeAbsBugEJnwGgAbwBCZ8BvAG7AQmgAaEBvQEJoAG9AbwBCaEBogG+AQmhAb4BvQEJogGjAb8BCaIBvwG+AQmjAYgBpAEJowGkAb8BCcAB2wHaAQDaAdkB2AEA2AHXAdYBANYB1QHUAQDUAdMB0gEA0gHRAdABANABzwHOAQDOAc0BzAEAzAHLAcoBAMoByQHIAQDIAccBxgEAxgHFAcQBAMQBwwHCAQDCAcEBwAEAwAHaAdgBANgB1gHUAQDUAdIB0AEA0AHOAcwBAMwBygHIAQDIAcYBxAEAxAHCAcABAMAB2AHUAQDUAdABzAEAzAHIAcQBAMQBwAHUAQDUAcwBxAEA9wHcAd0BAN0B3gHfAQDfAeAB4QEA4QHiAeMBAOMB5AHlAQDlAeYB5wEA5wHoAekBAOkB6gHrAQDrAewB7QEA7QHuAe8BAO8B8AHxAQDxAfIB8wEA8wH0AfUBAPUB9gH3AQD3Ad0B3wEA3wHhAeMBAOMB5QHnAQDnAekB6wEA6wHtAe8BAO8B8QHzAQDzAfUB9wEA9wHfAeMBAOMB5wHrAQDrAe8B8wEA8wH3AeMBAOMB6wHzAQDAAcEB3QEAwAHdAdwBAMEBwgHeAQDBAd4B3QEAwgHDAd8BAMIB3wHeAQDDAcQB4AEAwwHgAd8BAMQBxQHhAQDEAeEB4AEAxQHGAeIBAMUB4gHhAQDGAccB4wEAxgHjAeIBAMcByAHkAQDHAeQB4wEAyAHJAeUBAMgB5QHkAQDJAcoB5gEAyQHmAeUBAMoBywHnAQDKAecB5gEAywHMAegBAMsB6AHnAQDMAc0B6QEAzAHpAegBAM0BzgHqAQDNAeoB6QEAzgHPAesBAM4B6wHqAQDPAdAB7AEAzwHsAesBANAB0QHtAQDQAe0B7AEA0QHSAe4BANEB7gHtAQDSAdMB7wEA0gHvAe4BANMB1AHwAQDTAfAB7wEA1AHVAfEBANQB8QHwAQDVAdYB8gEA1QHyAfEBANYB1wHzAQDWAfMB8gEA1wHYAfQBANcB9AHzAQDYAdkB9QEA2AH1AfQBANkB2gH2AQDZAfYB9QEA2gHbAfcBANoB9wH2AQDbAcAB3AEA2wHcAfcBAPgBEwISAgISAhECEAICEAIPAg4CAg4CDQIMAgIMAgsCCgICCgIJAggCAggCBwIGAgIGAgUCBAICBAIDAgICAgICAQIAAgIAAv8B/gEC/gH9AfwBAvwB+wH6AQL6AfkB+AEC+AESAhACAhACDgIMAgIMAgoCCAICCAIGAgQCAgQCAgIAAgIAAv4B/AEC/AH6AfgBAvgBEAIMAgIMAggCBAICBAIAAvwBAvwB+AEMAgIMAgQC/AECLwIUAhUCAhUCFgIXAgIXAhgCGQICGQIaAhsCAhsCHAIdAgIdAh4CHwICHwIgAiECAiECIgIjAgIjAiQCJQICJQImAicCAicCKAIpAgIpAioCKwICKwIsAi0CAi0CLgIvAgIvAhUCFwICFwIZAhsCAhsCHQIfAgIfAiECIwICIwIlAicCAicCKQIrAgIrAi0CLwICLwIXAhsCAhsCHwIjAgIjAicCKwICKwIvAhsCAhsCIwIrAgL4AfkBFQIC+AEVAhQCAvkB+gEWAgL5ARYCFQIC+gH7ARcCAvoBFwIWAgL7AfwBGAIC+wEYAhcCAvwB/QEZAgL8ARkCGAIC/QH+ARoCAv0BGgIZAgL+Af8BGwIC/gEbAhoCAv8BAAIcAgL/ARwCGwICAAIBAh0CAgACHQIcAgIBAgICHgICAQIeAh0CAgICAwIfAgICAh8CHgICAwIEAiACAgMCIAIfAgIEAgUCIQICBAIhAiACAgUCBgIiAgIFAiICIQICBgIHAiMCAgYCIwIiAgIHAggCJAICBwIkAiMCAggCCQIlAgIIAiUCJAICCQIKAiYCAgkCJgIlAgIKAgsCJwICCgInAiYCAgsCDAIoAgILAigCJwICDAINAikCAgwCKQIoAgINAg4CKgICDQIqAikCAg4CDwIrAgIOAisCKgICDwIQAiwCAg8CLAIrAgIQAhECLQICEAItAiwCAhECEgIuAgIRAi4CLQICEgITAi8CAhICLwIuAgITAvgBFAICEwIUAi8CAjACPwI+AgE+Aj0CPAIBPAI7AjoCAToCOQI4AgE4AjcCNgIBNgI1AjQCATQCMwIyAgEyAjECMAIBMAI+AjwCATwCOgI4AgE4AjYCNAIBNAIyAjACATACPAI4AgE4AjQCMAIBTwJAAkECAUECQgJDAgFDAkQCRQIBRQJGAkcCAUcCSAJJAgFJAkoCSwIBSwJMAk0CAU0CTgJPAgFPAkECQwIBQwJFAkcCAUcCSQJLAgFLAk0CTwIBTwJDAkcCAUcCSwJPAgEwAjECQQIBMAJBAkACATECMgJCAgExAkICQQIBMgIzAkMCATICQwJCAgEzAjQCRAIBMwJEAkMCATQCNQJFAgE0AkUCRAIBNQI2AkYCATUCRgJFAgE2AjcCRwIBNgJHAkYCATcCOAJIAgE3AkgCRwIBOAI5AkkCATgCSQJIAgE5AjoCSgIBOQJKAkkCAToCOwJLAgE6AksCSgIBOwI8AkwCATsCTAJLAgE8Aj0CTQIBPAJNAkwCAT0CPgJOAgE9Ak4CTQIBPgI/Ak8CAT4CTwJOAgE/AjACQAIBPwJAAk8CAVACXwJeAgpeAl0CXAIKXAJbAloCCloCWQJYAgpYAlcCVgIKVgJVAlQCClQCUwJSAgpSAlECUAIKUAJeAlwCClwCWgJYAgpYAlYCVAIKVAJSAlACClACXAJYAgpYAlQCUAIKbwJgAmECCmECYgJjAgpjAmQCZQIKZQJmAmcCCmcCaAJpAgppAmoCawIKawJsAm0CCm0CbgJvAgpvAmECYwIKYwJlAmcCCmcCaQJrAgprAm0CbwIKbwJjAmcCCmcCawJvAgpQAlECYQIKUAJhAmACClECUgJiAgpRAmICYQIKUgJTAmMCClICYwJiAgpTAlQCZAIKUwJkAmMCClQCVQJlAgpUAmUCZAIKVQJWAmYCClUCZgJlAgpWAlcCZwIKVgJnAmYCClcCWAJoAgpXAmgCZwIKWAJZAmkCClgCaQJoAgpZAloCagIKWQJqAmkCCloCWwJrAgpaAmsCagIKWwJcAmwCClsCbAJrAgpcAl0CbQIKXAJtAmwCCl0CXgJuAgpdAm4CbQIKXgJfAm8CCl4CbwJuAgpfAlACYAIKXwJgAm8CCnACfwJ+AgV+An0CfAIFfAJ7AnoCBXoCeQJ4AgV4AncCdgIFdgJ1AnQCBXQCcwJyAgVyAnECcAIFcAJ+AnwCBXwCegJ4AgV4AnYCdAIFdAJyAnACBXACfAJ4AgV4AnQCcAIFjwKAAoECBYECggKDAgWDAoQChQIFhQKGAocCBYcCiAKJAgWJAooCiwIFiwKMAo0CBY0CjgKPAgWPAoECgwIFgwKFAocCBYcCiQKLAgWLAo0CjwIFjwKDAocCBYcCiwKPAgVwAnECgQIFcAKBAoACBXECcgKCAgVxAoICgQIFcgJzAoMCBXICgwKCAgVzAnQChAIFcwKEAoMCBXQCdQKFAgV0AoUChAIFdQJ2AoYCBXUChgKFAgV2AncChwIFdgKHAoYCBXcCeAKIAgV3AogChwIFeAJ5AokCBXgCiQKIAgV5AnoCigIFeQKKAokCBXoCewKLAgV6AosCigIFewJ8AowCBXsCjAKLAgV8An0CjQIFfAKNAowCBX0CfgKOAgV9Ao4CjQIFfgJ/Ao8CBX4CjwKOAgV/AnACgAIFfwKAAo8CBZACnwKeAgaeAp0CnAIGnAKbApoCBpoCmQKYAgaYApcClgIGlgKVApQCBpQCkwKSAgaSApECkAIGkAKeApwCBpwCmgKYAgaYApYClAIGlAKSApACBpACnAKYAgaYApQCkAIGrwKgAqECBqECogKjAgajAqQCpQIGpQKmAqcCBqcCqAKpAgapAqoCqwIGqwKsAq0CBq0CrgKvAgavAqECowIGowKlAqcCBqcCqQKrAgarAq0CrwIGrwKjAqcCBqcCqwKvAgaQApECoQIGkAKhAqACBpECkgKiAgaRAqICoQIGkgKTAqMCBpICowKiAgaTApQCpAIGkwKkAqMCBpQClQKlAgaUAqUCpAIGlQKWAqYCBpUCpgKlAgaWApcCpwIGlgKnAqYCBpcCmAKoAgaXAqgCpwIGmAKZAqkCBpgCqQKoAgaZApoCqgIGmQKqAqkCBpoCmwKrAgaaAqsCqgIGmwKcAqwCBpsCrAKrAgacAp0CrQIGnAKtAqwCBp0CngKuAgadAq4CrQIGngKfAq8CBp4CrwKuAgafApACoAIGnwKgAq8CBrACvwK+AgK+Ar0CvAICvAK7AroCAroCuQK4AgK4ArcCtgICtgK1ArQCArQCswKyAgKyArECsAICsAK+ArwCArwCugK4AgK4ArYCtAICtAKyArACArACvAK4AgK4ArQCsAICzwLAAsECAsECwgLDAgLDAsQCxQICxQLGAscCAscCyALJAgLJAsoCywICywLMAs0CAs0CzgLPAgLPAsECwwICwwLFAscCAscCyQLLAgLLAs0CzwICzwLDAscCAscCywLPAgKwArECwQICsALBAsACArECsgLCAgKxAsICwQICsgKzAsMCArICwwLCAgKzArQCxAICswLEAsMCArQCtQLFAgK0AsUCxAICtQK2AsYCArUCxgLFAgK2ArcCxwICtgLHAsYCArcCuALIAgK3AsgCxwICuAK5AskCArgCyQLIAgK5AroCygICuQLKAskCAroCuwLLAgK6AssCygICuwK8AswCArsCzALLAgK8Ar0CzQICvALNAswCAr0CvgLOAgK9As4CzQICvgK/As8CAr4CzwLOAgK/ArACwAICvwLAAs8CAtAC6wLqAgTqAukC6AIE6ALnAuYCBOYC5QLkAgTkAuMC4gIE4gLhAuACBOAC3wLeAgTeAt0C3AIE3ALbAtoCBNoC2QLYAgTYAtcC1gIE1gLVAtQCBNQC0wLSAgTSAtEC0AIE0ALqAugCBOgC5gLkAgTkAuIC4AIE4ALeAtwCBNwC2gLYAgTYAtYC1AIE1ALSAtACBNAC6ALkAgTkAuAC3AIE3ALYAtQCBNQC0ALkAgTkAtwC1AIEBwPsAu0CBO0C7gLvAgTvAvAC8QIE8QLyAvMCBPMC9AL1AgT1AvYC9wIE9wL4AvkCBPkC+gL7AgT7AvwC/QIE/QL+Av8CBP8CAAMBAwQBAwIDAwMEAwMEAwUDBAUDBgMHAwQHA+0C7wIE7wLxAvMCBPMC9QL3AgT3AvkC+wIE+wL9Av8CBP8CAQMDAwQDAwUDBwMEBwPvAvMCBPMC9wL7AgT7Av8CAwMEAwMHA/MCBPMC+wIDAwTQAtEC7QIE0ALtAuwCBNEC0gLuAgTRAu4C7QIE0gLTAu8CBNIC7wLuAgTTAtQC8AIE0wLwAu8CBNQC1QLxAgTUAvEC8AIE1QLWAvICBNUC8gLxAgTWAtcC8wIE1gLzAvICBNcC2AL0AgTXAvQC8wIE2ALZAvUCBNgC9QL0AgTZAtoC9gIE2QL2AvUCBNoC2wL3AgTaAvcC9gIE2wLcAvgCBNsC+AL3AgTcAt0C+QIE3AL5AvgCBN0C3gL6AgTdAvoC+QIE3gLfAvsCBN4C+wL6AgTfAuAC/AIE3wL8AvsCBOAC4QL9AgTgAv0C/AIE4QLiAv4CBOEC/gL9AgTiAuMC/wIE4gL/Av4CBOMC5AIAAwTjAgAD/wIE5ALlAgEDBOQCAQMAAwTlAuYCAgME5QICAwEDBOYC5wIDAwTmAgMDAgME5wLoAgQDBOcCBAMDAwToAukCBQME6AIFAwQDBOkC6gIGAwTpAgYDBQME6gLrAgcDBOoCBwMGAwTrAtAC7AIE6wLsAgcDBAgDIwMiAwQiAyEDIAMEIAMfAx4DBB4DHQMcAwQcAxsDGgMEGgMZAxgDBBgDFwMWAwQWAxUDFAMEFAMTAxIDBBIDEQMQAwQQAw8DDgMEDgMNAwwDBAwDCwMKAwQKAwkDCAMECAMiAyADBCADHgMcAwQcAxoDGAMEGAMWAxQDBBQDEgMQAwQQAw4DDAMEDAMKAwgDBAgDIAMcAwQcAxgDFAMEFAMQAwwDBAwDCAMcAwQcAxQDDAMEPwMkAyUDBCUDJgMnAwQnAygDKQMEKQMqAysDBCsDLAMtAwQtAy4DLwMELwMwAzEDBDEDMgMzAwQzAzQDNQMENQM2AzcDBDcDOAM5AwQ5AzoDOwMEOwM8Az0DBD0DPgM/AwQ/AyUDJwMEJwMpAysDBCsDLQMvAwQvAzEDMwMEMwM1AzcDBDcDOQM7AwQ7Az0DPwMEPwMnAysDBCsDLwMzAwQzAzcDOwMEOwM/AysDBCsDMwM7AwQIAwkDJQMECAMlAyQDBAkDCgMmAwQJAyYDJQMECgMLAycDBAoDJwMmAwQLAwwDKAMECwMoAycDBAwDDQMpAwQMAykDKAMEDQMOAyoDBA0DKgMpAwQOAw8DKwMEDgMrAyoDBA8DEAMsAwQPAywDKwMEEAMRAy0DBBADLQMsAwQRAxIDLgMEEQMuAy0DBBIDEwMvAwQSAy8DLgMEEwMUAzADBBMDMAMvAwQUAxUDMQMEFAMxAzADBBUDFgMyAwQVAzIDMQMEFgMXAzMDBBYDMwMyAwQXAxgDNAMEFwM0AzMDBBgDGQM1AwQYAzUDNAMEGQMaAzYDBBkDNgM1AwQaAxsDNwMEGgM3AzYDBBsDHAM4AwQbAzgDNwMEHAMdAzkDBBwDOQM4AwQdAx4DOgMEHQM6AzkDBB4DHwM7AwQeAzsDOgMEHwMgAzwDBB8DPAM7AwQgAyEDPQMEIAM9AzwDBCEDIgM+AwQhAz4DPQMEIgMjAz8DBCIDPwM+AwQjAwgDJAMEIwMkAz8DBEADWwNaAwRaA1kDWAMEWANXA1YDBFYDVQNUAwRUA1MDUgMEUgNRA1ADBFADTwNOAwROA00DTAMETANLA0oDBEoDSQNIAwRIA0cDRgMERgNFA0QDBEQDQwNCAwRCA0EDQAMEQANaA1gDBFgDVgNUAwRUA1IDUAMEUANOA0wDBEwDSgNIAwRIA0YDRAMERANCA0ADBEADWANUAwRUA1ADTAMETANIA0QDBEQDQANUAwRUA0wDRAMEdwNcA10DBF0DXgNfAwRfA2ADYQMEYQNiA2MDBGMDZANlAwRlA2YDZwMEZwNoA2kDBGkDagNrAwRrA2wDbQMEbQNuA28DBG8DcANxAwRxA3IDcwMEcwN0A3UDBHUDdgN3AwR3A10DXwMEXwNhA2MDBGMDZQNnAwRnA2kDawMEawNtA28DBG8DcQNzAwRzA3UDdwMEdwNfA2MDBGMDZwNrAwRrA28DcwMEcwN3A2MDBGMDawNzAwRAA0EDXQMEQANdA1wDBEEDQgNeAwRBA14DXQMEQgNDA18DBEIDXwNeAwRDA0QDYAMEQwNgA18DBEQDRQNhAwREA2EDYAMERQNGA2IDBEUDYgNhAwRGA0cDYwMERgNjA2IDBEcDSANkAwRHA2QDYwMESANJA2UDBEgDZQNkAwRJA0oDZgMESQNmA2UDBEoDSwNnAwRKA2cDZgMESwNMA2gDBEsDaANnAwRMA00DaQMETANpA2gDBE0DTgNqAwRNA2oDaQMETgNPA2sDBE4DawNqAwRPA1ADbAMETwNsA2sDBFADUQNtAwRQA20DbAMEUQNSA24DBFEDbgNtAwRSA1MDbwMEUgNvA24DBFMDVANwAwRTA3ADbwMEVANVA3EDBFQDcQNwAwRVA1YDcgMEVQNyA3EDBFYDVwNzAwRWA3MDcgMEVwNYA3QDBFcDdANzAwRYA1kDdQMEWAN1A3QDBFkDWgN2AwRZA3YDdQMEWgNbA3cDBFoDdwN2AwRbA0ADXAMEWwNcA3cDBHgDgwOCAwqCA4EDgAMKgAN/A34DCn4DfQN8Awp8A3sDegMKegN5A3gDCngDggOAAwqAA34DfAMKfAN6A3gDCoADfAN4AwqPA4QDhQMKhQOGA4cDCocDiAOJAwqJA4oDiwMKiwOMA40DCo0DjgOPAwqPA4UDhwMKhwOJA4sDCosDjQOPAwqHA4sDjwMKeAN5A4UDCngDhQOEAwp5A3oDhgMKeQOGA4UDCnoDewOHAwp6A4cDhgMKewN8A4gDCnsDiAOHAwp8A30DiQMKfAOJA4gDCn0DfgOKAwp9A4oDiQMKfgN/A4sDCn4DiwOKAwp/A4ADjAMKfwOMA4sDCoADgQONAwqAA40DjAMKgQOCA44DCoEDjgONAwqCA4MDjwMKggOPA44DCoMDeAOEAwqDA4QDjwMKkAObA5oDBJoDmQOYAwSYA5cDlgMElgOVA5QDBJQDkwOSAwSSA5EDkAMEkAOaA5gDBJgDlgOUAwSUA5IDkAMEmAOUA5ADBKcDnAOdAwSdA54DnwMEnwOgA6EDBKEDogOjAwSjA6QDpQMEpQOmA6cDBKcDnQOfAwSfA6EDowMEowOlA6cDBJ8DowOnAwSQA5EDnQMEkAOdA5wDBJEDkgOeAwSRA54DnQMEkgOTA58DBJIDnwOeAwSTA5QDoAMEkwOgA58DBJQDlQOhAwSUA6EDoAMElQOWA6IDBJUDogOhAwSWA5cDowMElgOjA6IDBJcDmAOkAwSXA6QDowMEmAOZA6UDBJgDpQOkAwSZA5oDpgMEmQOmA6UDBJoDmwOnAwSaA6cDpgMEmwOQA5wDBJsDnAOnAwSoA68DrgMCrgOtA6wDAqwDqwOqAwKqA6kDqAMCqAOuA6wDAqwDqgOoAwK3A7ADsQMCsQOyA7MDArMDtAO1AwK1A7YDtwMCtwOxA7MDArMDtQO3AwKoA6kDsQMCqAOxA7ADAqkDqgOyAwKpA7IDsQMCqgOrA7MDAqoDswOyAwKrA6wDtAMCqwO0A7MDAqwDrQO1AwKsA7UDtAMCrQOuA7YDAq0DtgO1AwKuA68DtwMCrgO3A7YDAq8DqAOwAwKvA7ADtwMCuwO6A7kDArsDuQO4AwK8A70DvgMCvAO+A78DArgDuQO9AwK4A70DvAMCuQO6A74DArkDvgO9AwK6A7sDvwMCugO/A74DArsDuAO8AwK7A7wDvwMCwwPCA8EDCsMDwQPAAwrEA8UDxgMKxAPGA8cDCsADwQPFAwrAA8UDxAMKwQPCA8YDCsEDxgPFAwrCA8MDxwMKwgPHA8YDCsMDwAPEAwrDA8QDxwMKywPKA8kDCssDyQPIAwrMA80DzgMKzAPOA88DCsgDyQPNAwrIA80DzAMKyQPKA84DCskDzgPNAwrKA8sDzwMKygPPA84DCssDyAPMAwrLA8wDzwMK0wPSA9EDCtMD0QPQAwrUA9UD1gMK1APWA9cDCtAD0QPVAwrQA9UD1AMK0QPSA9YDCtED1gPVAwrSA9MD1wMK0gPXA9YDCtMD0APUAwrTA9QD1wMK2wPaA9kDAtsD2QPYAwLcA90D3gMC3APeA98DAtgD2QPdAwLYA90D3AMC2QPaA94DAtkD3gPdAwLaA9sD3wMC2gPfA94DAtsD2APcAwLbA9wD3wMC4wPiA+EDCuMD4QPgAwrkA+UD5gMK5APmA+cDCuAD4QPlAwrgA+UD5AMK4QPiA+YDCuED5gPlAwriA+MD5wMK4gPnA+YDCuMD4APkAwrjA+QD5wMK6wPqA+kDCusD6QPoAwrsA+0D7gMK7APuA+8DCugD6QPtAwroA+0D7AMK6QPqA+4DCukD7gPtAwrqA+sD7wMK6gPvA+4DCusD6APsAwrrA+wD7wMK8wPyA/EDCvMD8QPwAwr0A/UD9gMK9AP2A/cDCvAD8QP1AwrwA/UD9AMK8QPyA/YDCvED9gP1AwryA/MD9wMK8gP3A/YDCvMD8AP0AwrzA/QD9wMK+wP6A/kDAvsD+QP4AwL8A/0D/gMC/AP+A/8DAvgD+QP9AwL4A/0D/AMC+QP6A/4DAvkD/gP9AwL6A/sD/wMC+gP/A/4DAvsD+AP8AwL7A/wD/wMCAwQCBAEECgMEAQQABAoEBAUEBgQKBAQGBAcECgAEAQQFBAoABAUEBAQKAQQCBAYECgEEBgQFBAoCBAMEBwQKAgQHBAYECgMEAAQEBAoDBAQEBwQKCwQKBAkECgsECQQIBAoMBA0EDgQKDAQOBA8ECggECQQNBAoIBA0EDAQKCQQKBA4ECgkEDgQNBAoKBAsEDwQKCgQPBA4ECgsECAQMBAoLBAwEDwQKEwQSBBEEChMEEQQQBAoUBBUEFgQKFAQWBBcEChAEEQQVBAoQBBUEFAQKEQQSBBYEChEEFgQVBAoSBBMEFwQKEgQXBBYEChMEEAQUBAoTBBQEFwQKGwQaBBkEAhsEGQQYBAIcBB0EHgQCHAQeBB8EAhgEGQQdBAIYBB0EHAQCGQQaBB4EAhkEHgQdBAIaBBsEHwQCGgQfBB4EAhsEGAQcBAIbBBwEHwQCIwQiBCEECiMEIQQgBAokBCUEJgQKJAQmBCcECiAEIQQlBAogBCUEJAQKIQQiBCYECiEEJgQlBAoiBCMEJwQKIgQnBCYECiMEIAQkBAojBCQEJwQKKwQqBCkECisEKQQoBAosBC0ELgQKLAQuBC8ECigEKQQtBAooBC0ELAQKKQQqBC4ECikELgQtBAoqBCsELwQKKgQvBC4ECisEKAQsBAorBCwELwQKMwQyBDEECjMEMQQwBAo0BDUENgQKNAQ2BDcECjAEMQQ1BAowBDUENAQKMQQyBDYECjEENgQ1BAoyBDMENwQKMgQ3BDYECjMEMAQ0BAozBDQENwQKOwQ6BDkEAjsEOQQ4BAI8BD0EPgQCPAQ+BD8EAjgEOQQ9BAI4BD0EPAQCOQQ6BD4EAjkEPgQ9BAI6BDsEPwQCOgQ/BD4EAjsEOAQ8BAI7BDwEPwQCQwRCBEEECkMEQQRABApEBEUERgQKRARGBEcECkAEQQRFBApABEUERAQKQQRCBEYECkEERgRFBApCBEMERwQKQgRHBEYECkMEQAREBApDBEQERwQKSwRKBEkECksESQRIBApMBE0ETgQKTAROBE8ECkgESQRNBApIBE0ETAQKSQRKBE4ECkkETgRNBApKBEsETwQKSgRPBE4ECksESARMBApLBEwETwQKUwRSBFEEClMEUQRQBApUBFUEVgQKVARWBFcEClAEUQRVBApQBFUEVAQKUQRSBFYEClEEVgRVBApSBFMEVwQKUgRXBFYEClMEUARUBApTBFQEVwQKWwRaBFkEAlsEWQRYBAJcBF0EXgQCXAReBF8EAlgEWQRdBAJYBF0EXAQCWQRaBF4EAlkEXgRdBAJaBFsEXwQCWgRfBF4EAlsEWARcBAJbBFwEXwQCYwRiBGEECmMEYQRgBApkBGUEZgQKZARmBGcECmAEYQRlBApgBGUEZAQKYQRiBGYECmEEZgRlBApiBGMEZwQKYgRnBGYECmMEYARkBApjBGQEZwQKawRqBGkECmsEaQRoBApsBG0EbgQKbARuBG8ECmgEaQRtBApoBG0EbAQKaQRqBG4ECmkEbgRtBApqBGsEbwQKagRvBG4ECmsEaARsBAprBGwEbwQKcwRyBHEECnMEcQRwBAp0BHUEdgQKdAR2BHcECnAEcQR1BApwBHUEdAQKcQRyBHYECnEEdgR1BApyBHMEdwQKcgR3BHYECnMEcAR0BApzBHQEdwQKewR6BHkEAnsEeQR4BAJ8BH0EfgQCfAR+BH8EAngEeQR9BAJ4BH0EfAQCeQR6BH4EAnkEfgR9BAJ6BHsEfwQCegR/BH4EAnsEeAR8BAJ7BHwEfwQCgwSCBIEECoMEgQSABAqEBIUEhgQKhASGBIcECoAEgQSFBAqABIUEhAQKgQSCBIYECoEEhgSFBAqCBIMEhwQKggSHBIYECoMEgASEBAqDBIQEhwQKiwSKBIkECosEiQSIBAqMBI0EjgQKjASOBI8ECogEiQSNBAqIBI0EjAQKiQSKBI4ECokEjgSNBAqKBIsEjwQKigSPBI4ECosEiASMBAqLBIwEjwQKkwSSBJEECpMEkQSQBAqUBJUElgQKlASWBJcECpAEkQSVBAqQBJUElAQKkQSSBJYECpEElgSVBAqSBJMElwQKkgSXBJYECpMEkASUBAqTBJQElwQKmwSaBJkEApsEmQSYBAKcBJ0EngQCnASeBJ8EApgEmQSdBAKYBJ0EnAQCmQSaBJ4EApkEngSdBAKaBJsEnwQCmgSfBJ4EApsEmAScBAKbBJwEnwQCowSiBKEECqMEoQSgBAqkBKUEpgQKpASmBKcECqAEoQSlBAqgBKUEpAQKoQSiBKYECqEEpgSlBAqiBKMEpwQKogSnBKYECqMEoASkBAqjBKQEpwQKqwSqBKkECqsEqQSoBAqsBK0ErgQKrASuBK8ECqgEqQStBAqoBK0ErAQKqQSqBK4ECqkErgStBAqqBKsErwQKqgSvBK4ECqsEqASsBAqrBKwErwQKswSyBLEECrMEsQSwBAq0BLUEtgQKtAS2BLcECrAEsQS1BAqwBLUEtAQKsQSyBLYECrEEtgS1BAqyBLMEtwQKsgS3BLYECrMEsAS0BAqzBLQEtwQKuwS6BLkEArsEuQS4BAK8BL0EvgQCvAS+BL8EArgEuQS9BAK4BL0EvAQCuQS6BL4EArkEvgS9BAK6BLsEvwQCugS/BL4EArsEuAS8BAK7BLwEvwQCwwTCBMEECsMEwQTABArEBMUExgQKxATGBMcECsAEwQTFBArABMUExAQKwQTCBMYECsEExgTFBArCBMMExwQKwgTHBMYECsMEwATEBArDBMQExwQKywTKBMkECssEyQTIBArMBM0EzgQKzATOBM8ECsgEyQTNBArIBM0EzAQKyQTKBM4ECskEzgTNBArKBMsEzwQKygTPBM4ECssEyATMBArLBMwEzwQK0wTSBNEECtME0QTQBArUBNUE1gQK1ATWBNcECtAE0QTVBArQBNUE1AQK0QTSBNYECtEE1gTVBArSBNME1wQK0gTXBNYECtME0ATUBArTBNQE1wQK2wTaBNkEAtsE2QTYBALcBN0E3gQC3ATeBN8EAtgE2QTdBALYBN0E3AQC2QTaBN4EAtkE3gTdBALaBNsE3wQC2gTfBN4EAtsE2ATcBALbBNwE3wQC4wTiBOEECuME4QTgBArkBOUE5gQK5ATmBOcECuAE4QTlBArgBOUE5AQK4QTiBOYECuEE5gTlBAriBOME5wQK4gTnBOYECuME4ATkBArjBOQE5wQK6wTqBOkECusE6QToBArsBO0E7gQK7ATuBO8ECugE6QTtBAroBO0E7AQK6QTqBO4ECukE7gTtBArqBOsE7wQK6gTvBO4ECusE6ATsBArrBOwE7wQK8wTyBPEECvME8QTwBAr0BPUE9gQK9AT2BPcECvAE8QT1BArwBPUE9AQK8QTyBPYECvEE9gT1BAryBPME9wQK8gT3BPYECvME8AT0BArzBPQE9wQK+wT6BPkEAvsE+QT4BAL8BP0E/gQC/AT+BP8EAvgE+QT9BAL4BP0E/AQC+QT6BP4EAvkE/gT9BAL6BPsE/wQC+gT/BP4EAvsE+AT8BAL7BPwE/wQCAwUCBQEFCgMFAQUABQoEBQUFBgUKBAUGBQcFCgAFAQUFBQoABQUFBAUKAQUCBQYFCgEFBgUFBQoCBQMFBwUKAgUHBQYFCgMFAAUEBQoDBQQFBwUKCwUKBQkFCgsFCQUIBQoMBQ0FDgUKDAUOBQ8FCggFCQUNBQoIBQ0FDAUKCQUKBQ4FCgkFDgUNBQoKBQsFDwUKCgUPBQ4FCgsFCAUMBQoLBQwFDwUKEwUSBREFChMFEQUQBQoUBRUFFgUKFAUWBRcFChAFEQUVBQoQBRUFFAUKEQUSBRYFChEFFgUVBQoSBRMFFwUKEgUXBRYFChMFEAUUBQoTBRQFFwUKGwUaBRkFAhsFGQUYBQIcBR0FHgUCHAUeBR8FAhgFGQUdBQIYBR0FHAUCGQUaBR4FAhkFHgUdBQIaBRsFHwUCGgUfBR4FAhsFGAUcBQIbBRwFHwUCIwUiBSEFCiMFIQUgBQokBSUFJgUKJAUmBScFCiAFIQUlBQogBSUFJAUKIQUiBSYFCiEFJgUlBQoiBSMFJwUKIgUnBSYFCiMFIAUkBQojBSQFJwUKKwUqBSkFCisFKQUoBQosBS0FLgUKLAUuBS8FCigFKQUtBQooBS0FLAUKKQUqBS4FCikFLgUtBQoqBSsFLwUKKgUvBS4FCisFKAUsBQorBSwFLwUKMwUyBTEFCjMFMQUwBQo0BTUFNgUKNAU2BTcFCjAFMQU1BQowBTUFNAUKMQUyBTYFCjEFNgU1BQoyBTMFNwUKMgU3BTYFCjMFMAU0BQozBTQFNwUKOwU6BTkFAjsFOQU4BQI8BT0FPgUCPAU+BT8FAjgFOQU9BQI4BT0FPAUCOQU6BT4FAjkFPgU9BQI6BTsFPwUCOgU/BT4FAjsFOAU8BQI7BTwFPwUCQwVCBUEFCkMFQQVABQpEBUUFRgUKRAVGBUcFCkAFQQVFBQpABUUFRAUKQQVCBUYFCkEFRgVFBQpCBUMFRwUKQgVHBUYFCkMFQAVEBQpDBUQFRwUKSwVKBUkFCksFSQVIBQpMBU0FTgUKTAVOBU8FCkgFSQVNBQpIBU0FTAUKSQVKBU4FCkkFTgVNBQpKBUsFTwUKSgVPBU4FCksFSAVMBQpLBUwFTwUKUwVSBVEFClMFUQVQBQpUBVUFVgUKVAVWBVcFClAFUQVVBQpQBVUFVAUKUQVSBVYFClEFVgVVBQpSBVMFVwUKUgVXBVYFClMFUAVUBQpTBVQFVwUKWwVaBVkFAlsFWQVYBQJcBV0FXgUCXAVeBV8FAlgFWQVdBQJYBV0FXAUCWQVaBV4FAlkFXgVdBQJaBVsFXwUCWgVfBV4FAlsFWAVcBQJbBVwFXwUCYwViBWEFCmMFYQVgBQpkBWUFZgUKZAVmBWcFCmAFYQVlBQpgBWUFZAUKYQViBWYFCmEFZgVlBQpiBWMFZwUKYgVnBWYFCmMFYAVkBQpjBWQFZwUKawVqBWkFCmsFaQVoBQpsBW0FbgUKbAVuBW8FCmgFaQVtBQpoBW0FbAUKaQVqBW4FCmkFbgVtBQpqBWsFbwUKagVvBW4FCmsFaAVsBQprBWwFbwUKcwVyBXEFCnMFcQVwBQp0BXUFdgUKdAV2BXcFCnAFcQV1BQpwBXUFdAUKcQVyBXYFCnEFdgV1BQpyBXMFdwUKcgV3BXYFCnMFcAV0BQpzBXQFdwUKewV6BXkFAnsFeQV4BQJ8BX0FfgUCfAV+BX8FAngFeQV9BQJ4BX0FfAUCeQV6BX4FAnkFfgV9BQJ6BXsFfwUCegV/BX4FAnsFeAV8BQJ7BXwFfwUCgwWCBYEFCoMFgQWABQqEBYUFhgUKhAWGBYcFCoAFgQWFBQqABYUFhAUKgQWCBYYFCoEFhgWFBQqCBYMFhwUKggWHBYYFCoMFgAWEBQqDBYQFhwUKiwWKBYkFCosFiQWIBQqMBY0FjgUKjAWOBY8FCogFiQWNBQqIBY0FjAUKiQWKBY4FCokFjgWNBQqKBYsFjwUKigWPBY4FCosFiAWMBQqLBYwFjwUKkwWSBZEFCpMFkQWQBQqUBZUFlgUKlAWWBZcFCpAFkQWVBQqQBZUFlAUKkQWSBZYFCpEFlgWVBQqSBZMFlwUKkgWXBZYFCpMFkAWUBQqTBZQFlwUKmwWaBZkFApsFmQWYBQKcBZ0FngUCnAWeBZ8FApgFmQWdBQKYBZ0FnAUCmQWaBZ4FApkFngWdBQKaBZsFnwUCmgWfBZ4FApsFmAWcBQKbBZwFnwUCowWiBaEFCqMFoQWgBQqkBaUFpgUKpAWmBacFCqAFoQWlBQqgBaUFpAUKoQWiBaYFCqEFpgWlBQqiBaMFpwUKogWnBaYFCqMFoAWkBQqjBaQFpwUKqwWqBakFCqsFqQWoBQqsBa0FrgUKrAWuBa8FCqgFqQWtBQqoBa0FrAUKqQWqBa4FCqkFrgWtBQqqBasFrwUKqgWvBa4FCqsFqAWsBQqrBawFrwUKswWyBbEFCrMFsQWwBQq0BbUFtgUKtAW2BbcFCrAFsQW1BQqwBbUFtAUKsQWyBbYFCrEFtgW1BQqyBbMFtwUKsgW3BbYFCrMFsAW0BQqzBbQFtwUKuwW6BbkFCbsFuQW4BQm8Bb0FvgUJvAW+Bb8FCbgFuQW9BQm4Bb0FvAUJuQW6Bb4FCbkFvgW9BQm6BbsFvwUJugW/Bb4FCbsFuAW8BQm7BbwFvwUJwwXCBcEFCsMFwQXABQrEBcUFxgUKxAXGBccFCsAFwQXFBQrABcUFxAUKwQXCBcYFCsEFxgXFBQrCBcMFxwUKwgXHBcYFCsMFwAXEBQrDBcQFxwUKywXKBckFAMsFyQXIBQDMBc0FzgUAzAXOBc8FAMgFyQXNBQDIBc0FzAUAyQXKBc4FAMkFzgXNBQDKBcsFzwUAygXPBc4FAMsFyAXMBQDLBcwFzwUA0wXSBdEFCdMF0QXQBQnUBdUF1gUJ1AXWBdcFCdAF0QXVBQnQBdUF1AUJ0QXSBdYFCdEF1gXVBQnSBdMF1wUJ0gXXBdYFCdMF0AXUBQnTBdQF1wUJ2wXaBdkFCtsF2QXYBQrcBd0F3gUK3AXeBd8FCtgF2QXdBQrYBd0F3AUK2QXaBd4FCtkF3gXdBQraBdsF3wUK2gXfBd4FCtsF2AXcBQrbBdwF3wUK4wXiBeEFAOMF4QXgBQDkBeUF5gUA5AXmBecFAOAF4QXlBQDgBeUF5AUA4QXiBeYFAOEF5gXlBQDiBeMF5wUA4gXnBeYFAOMF4AXkBQDjBeQF5wUA6wXqBekFCesF6QXoBQnsBe0F7gUJ7AXuBe8FCegF6QXtBQnoBe0F7AUJ6QXqBe4FCekF7gXtBQnqBesF7wUJ6gXvBe4FCesF6AXsBQnrBewF7wUJ8wXyBfEFCvMF8QXwBQr0BfUF9gUK9AX2BfcFCvAF8QX1BQrwBfUF9AUK8QXyBfYFCvEF9gX1BQryBfMF9wUK8gX3BfYFCvMF8AX0BQrzBfQF9wUK+wX6BfkFAPsF+QX4BQD8Bf0F/gUA/AX+Bf8FAPgF+QX9BQD4Bf0F/AUA+QX6Bf4FAPkF/gX9BQD6BfsF/wUA+gX/Bf4FAPsF+AX8BQD7BfwF/wUAAwYCBgEGCQMGAQYABgkEBgUGBgYJBAYGBgcGCQAGAQYFBgkABgUGBAYJAQYCBgYGCQEGBgYFBgkCBgMGBwYJAgYHBgYGCQMGAAYEBgkDBgQGBwYJCwYKBgkGCgsGCQYIBgoMBg0GDgYKDAYOBg8GCggGCQYNBgoIBg0GDAYKCQYKBg4GCgkGDgYNBgoKBgsGDwYKCgYPBg4GCgsGCAYMBgoLBgwGDwYKEwYSBhEGABMGEQYQBgAUBhUGFgYAFAYWBhcGABAGEQYVBgAQBhUGFAYAEQYSBhYGABEGFgYVBgASBhMGFwYAEgYXBhYGABMGEAYUBgATBhQGFwYAGwYaBhkGCRsGGQYYBgkcBh0GHgYJHAYeBh8GCRgGGQYdBgkYBh0GHAYJGQYaBh4GCRkGHgYdBgkaBhsGHwYJGgYfBh4GCRsGGAYcBgkbBhwGHwYJIwYiBiEGCiMGIQYgBgokBiUGJgYKJAYmBicGCiAGIQYlBgogBiUGJAYKIQYiBiYGCiEGJgYlBgoiBiMGJwYKIgYnBiYGCiMGIAYkBgojBiQGJwYKKwYqBikGACsGKQYoBgAsBi0GLgYALAYuBi8GACgGKQYtBgAoBi0GLAYAKQYqBi4GACkGLgYtBgAqBisGLwYAKgYvBi4GACsGKAYsBgArBiwGLwYAMwYyBjEGCTMGMQYwBgk0BjUGNgYJNAY2BjcGCTAGMQY1BgkwBjUGNAYJMQYyBjYGCTEGNgY1BgkyBjMGNwYJMgY3BjYGCTMGMAY0BgkzBjQGNwYJOwY6BjkGCjsGOQY4Bgo8Bj0GPgYKPAY+Bj8GCjgGOQY9Bgo4Bj0GPAYKOQY6Bj4GCjkGPgY9Bgo6BjsGPwYKOgY/Bj4GCjsGOAY8Bgo7BjwGPwYKQwZCBkEGAEMGQQZABgBEBkUGRgYARAZGBkcGAEAGQQZFBgBABkUGRAYAQQZCBkYGAEEGRgZFBgBCBkMGRwYAQgZHBkYGAEMGQAZEBgBDBkQGRwYASwZKBkkGCUsGSQZIBglMBk0GTgYJTAZOBk8GCUgGSQZNBglIBk0GTAYJSQZKBk4GCUkGTgZNBglKBksGTwYJSgZPBk4GCUsGSAZMBglLBkwGTwYJUwZSBlEGClMGUQZQBgpUBlUGVgYKVAZWBlcGClAGUQZVBgpQBlUGVAYKUQZSBlYGClEGVgZVBgpSBlMGVwYKUgZXBlYGClMGUAZUBgpTBlQGVwYKWwZaBlkGAFsGWQZYBgBcBl0GXgYAXAZeBl8GAFgGWQZdBgBYBl0GXAYAWQZaBl4GAFkGXgZdBgBaBlsGXwYAWgZfBl4GAFsGWAZcBgBbBlwGXwYAYwZiBmEGCWMGYQZgBglkBmUGZgYJZAZmBmcGCWAGYQZlBglgBmUGZAYJYQZiBmYGCWEGZgZlBgliBmMGZwYJYgZnBmYGCWMGYAZkBgljBmQGZwYJawZqBmkGCmsGaQZoBgpsBm0GbgYKbAZuBm8GCmgGaQZtBgpoBm0GbAYKaQZqBm4GCmkGbgZtBgpqBmsGbwYKagZvBm4GCmsGaAZsBgprBmwGbwYKcwZyBnEGAHMGcQZwBgB0BnUGdgYAdAZ2BncGAHAGcQZ1BgBwBnUGdAYAcQZyBnYGAHEGdgZ1BgByBnMGdwYAcgZ3BnYGAHMGcAZ0BgBzBnQGdwYAewZ6BnkGCXsGeQZ4Bgl8Bn0GfgYJfAZ+Bn8GCXgGeQZ9Bgl4Bn0GfAYJeQZ6Bn4GCXkGfgZ9Bgl6BnsGfwYJegZ/Bn4GCXsGeAZ8Bgl7BnwGfwYJgwaCBoEGCoMGgQaABgqEBoUGhgYKhAaGBocGCoAGgQaFBgqABoUGhAYKgQaCBoYGCoEGhgaFBgqCBoMGhwYKggaHBoYGCoMGgAaEBgqDBoQGhwYKiwaKBokGAIsGiQaIBgCMBo0GjgYAjAaOBo8GAIgGiQaNBgCIBo0GjAYAiQaKBo4GAIkGjgaNBgCKBosGjwYAigaPBo4GAIsGiAaMBgCLBowGjwYAkwaSBpEGCZMGkQaQBgmUBpUGlgYJlAaWBpcGCZAGkQaVBgmQBpUGlAYJkQaSBpYGCZEGlgaVBgmSBpMGlwYJkgaXBpYGCZMGkAaUBgmTBpQGlwYJmwaaBpkGCpsGmQaYBgqcBp0GngYKnAaeBp8GCpgGmQadBgqYBp0GnAYKmQaaBp4GCpkGngadBgqaBpsGnwYKmgafBp4GCpsGmAacBgqbBpwGnwYKowaiBqEGAKMGoQagBgCkBqUGpgYApAamBqcGAKAGoQalBgCgBqUGpAYAoQaiBqYGAKEGpgalBgCiBqMGpwYAoganBqYGAKMGoAakBgCjBqQGpwYAqwaqBqkGCasGqQaoBgmsBq0GrgYJrAauBq8GCagGqQatBgmoBq0GrAYJqQaqBq4GCakGrgatBgmqBqsGrwYJqgavBq4GCasGqAasBgmrBqwGrwYJswayBrEGCrMGsQawBgq0BrUGtgYKtAa2BrcGCrAGsQa1BgqwBrUGtAYKsQayBrYGCrEGtga1BgqyBrMGtwYKsga3BrYGCrMGsAa0BgqzBrQGtwYKuwa6BrkGALsGuQa4BgC8Br0GvgYAvAa+Br8GALgGuQa9BgC4Br0GvAYAuQa6Br4GALkGvga9BgC6BrsGvwYAuga/Br4GALsGuAa8BgC7BrwGvwYAwwbCBsEGCcMGwQbABgnEBsUGxgYJxAbGBscGCcAGwQbFBgnABsUGxAYJwQbCBsYGCcEGxgbFBgnCBsMGxwYJwgbHBsYGCcMGwAbEBgnDBsQGxwYJywbKBskGCssGyQbIBgrMBs0GzgYKzAbOBs8GCsgGyQbNBgrIBs0GzAYKyQbKBs4GCskGzgbNBgrKBssGzwYKygbPBs4GCssGyAbMBgrLBswGzwYK0wbSBtEGANMG0QbQBgDUBtUG1gYA1AbWBtcGANAG0QbVBgDQBtUG1AYA0QbSBtYGANEG1gbVBgDSBtMG1wYA0gbXBtYGANMG0AbUBgDTBtQG1wYA2wbaBtkGCdsG2QbYBgncBt0G3gYJ3AbeBt8GCdgG2QbdBgnYBt0G3AYJ2QbaBt4GCdkG3gbdBgnaBtsG3wYJ2gbfBt4GCdsG2AbcBgnbBtwG3wYJ4wbiBuEGCuMG4QbgBgrkBuUG5gYK5AbmBucGCuAG4QblBgrgBuUG5AYK4QbiBuYGCuEG5gblBgriBuMG5wYK4gbnBuYGCuMG4AbkBgrjBuQG5wYK6wbqBukGAOsG6QboBgDsBu0G7gYA7AbuBu8GAOgG6QbtBgDoBu0G7AYA6QbqBu4GAOkG7gbtBgDqBusG7wYA6gbvBu4GAOsG6AbsBgDrBuwG7wYA8wbyBvEGCfMG8QbwBgn0BvUG9gYJ9Ab2BvcGCfAG8Qb1BgnwBvUG9AYJ8QbyBvYGCfEG9gb1BgnyBvMG9wYJ8gb3BvYGCfMG8Ab0BgnzBvQG9wYJ+wb6BvkGCvsG+Qb4Bgr8Bv0G/gYK/Ab+Bv8GCvgG+Qb9Bgr4Bv0G/AYK+Qb6Bv4GCvkG/gb9Bgr6BvsG/wYK+gb/Bv4GCvsG+Ab8Bgr7BvwG/wYKAwcCBwEHAAMHAQcABwAEBwUHBgcABAcGBwcHAAAHAQcFBwAABwUHBAcAAQcCBwYHAAEHBgcFBwACBwMHBwcAAgcHBwYHAAMHAAcEBwADBwQHBwcACwcKBwkHCQsHCQcIBwkMBw0HDgcJDAcOBw8HCQgHCQcNBwkIBw0HDAcJCQcKBw4HCQkHDgcNBwkKBwsHDwcJCgcPBw4HCQsHCAcMBwkLBwwHDwcJEwcSBxEHChMHEQcQBwoUBxUHFgcKFAcWBxcHChAHEQcVBwoQBxUHFAcKEQcSBxYHChEHFgcVBwoSBxMHFwcKEgcXBxYHChMHEAcUBwoTBxQHFwcKGwcaBxkHABsHGQcYBwAcBx0HHgcAHAceBx8HABgHGQcdBwAYBx0HHAcAGQcaBx4HABkHHgcdBwAaBxsHHwcAGgcfBx4HABsHGAccBwAbBxwHHwcAIwciByEHCSMHIQcgBwkkByUHJgcJJAcmBycHCSAHIQclBwkgByUHJAcJIQciByYHCSEHJgclBwkiByMHJwcJIgcnByYHCSMHIAckBwkjByQHJwcJKwcqBykHCisHKQcoBwosBy0HLgcKLAcuBy8HCigHKQctBwooBy0HLAcKKQcqBy4HCikHLgctBwoqBysHLwcKKgcvBy4HCisHKAcsBworBywHLwcKMwcyBzEHADMHMQcwBwA0BzUHNgcANAc2BzcHADAHMQc1BwAwBzUHNAcAMQcyBzYHADEHNgc1BwAyBzMHNwcAMgc3BzYHADMHMAc0BwAzBzQHNwcAOwc6BzkHAzsHOQc4BwM8Bz0HPgcDPAc+Bz8HAzgHOQc9BwM4Bz0HPAcDOQc6Bz4HAzkHPgc9BwM6BzsHPwcDOgc/Bz4HAzsHOAc8BwM7BzwHPwcDQwdCB0EHAEMHQQdABwBEB0UHRgcARAdGB0cHAEAHQQdFBwBAB0UHRAcAQQdCB0YHAEEHRgdFBwBCB0MHRwcAQgdHB0YHAEMHQAdEBwBDB0QHRwcASAdKB0kHAE0HSwdMBwBIB0kHTAcASAdMB0sHAEkHSgdNBwBJB00HTAcASgdIB0sHAEoHSwdNBwBOB1EHUAcHTgdQB08HB1UHUgdTBwdVB1MHVAcHTgdPB1MHB04HUwdSBwdPB1AHVAcHTwdUB1MHB1AHUQdVBwdQB1UHVAcHUQdOB1IHB1EHUgdVBwdWB1cHWAcHVgdYB1kHB10HXAdbBwddB1sHWgcHVgdaB1sHB1YHWwdXBwdXB1sHXAcHVwdcB1gHB1gHXAddBwdYB10HWQcHWQddB1oHB1kHWgdWBwdhB2AHXwcIYQdfB14HCGIHYwdkBwhiB2QHZQcIXgdfB2MHCF4HYwdiBwhfB2AHZAcIXwdkB2MHCGAHYQdlBwhgB2UHZAcIYQdeB2IHCGEHYgdlBwhpB2gHZwcFaQdnB2YHBWoHawdsBwVqB2wHbQcFZgdnB2sHBWYHawdqBwVnB2gHbAcFZwdsB2sHBWgHaQdtBwVoB20HbAcFaQdmB2oHBWkHagdtBwVxB3AHbwcIcQdvB24HCHIHcwd0BwhyB3QHdQcIbgdvB3MHCG4HcwdyBwhvB3AHdAcIbwd0B3MHCHAHcQd1BwhwB3UHdAcIcQduB3IHCHEHcgd1Bwh5B3gHdwcFeQd3B3YHBXoHewd8BwV6B3wHfQcFdgd3B3sHBXYHewd6BwV3B3gHfAcFdwd8B3sHBXgHeQd9BwV4B30HfAcFeQd2B3oHBXkHegd9BwWBB4AHfwcIgQd/B34HCIIHgweEBwiCB4QHhQcIfgd/B4MHCH4HgweCBwh/B4AHhAcIfweEB4MHCIAHgQeFBwiAB4UHhAcIgQd+B4IHCIEHggeFBwiJB4gHhwcFiQeHB4YHBYoHiweMBwWKB4wHjQcFhgeHB4sHBYYHiweKBwWHB4gHjAcFhweMB4sHBYgHiQeNBwWIB40HjAcFiQeGB4oHBYkHigeNBwWRB5AHjwcBkQePB44HAZIHkweUBwGSB5QHlQcBjgePB5MHAY4HkweSBwGPB5AHlAcBjweUB5MHAZAHkQeVBwGQB5UHlAcBkQeOB5IHAZEHkgeVBwGZB5gHlwcAmQeXB5YHAJoHmwecBwCaB5wHnQcAlgeXB5sHAJYHmweaBwCXB5gHnAcAlwecB5sHAJgHmQedBwCYB50HnAcAmQeWB5oHAJkHmgedBwChB6AHnwcHoQefB54HB6IHowekBweiB6QHpQcHngefB6MHB54HoweiBwefB6AHpAcHnwekB6MHB6AHoQelBwegB6UHpAcHoQeeB6IHB6EHogelBwc=";function $1(n,e){let t=new z(464,-329,-3494),i=Uint8Array.from(atob(Z1),w=>w.charCodeAt(0)),s=new DataView(i.buffer),r=s.getUint16(0,!0),o=s.getUint16(2,!0),a=new Float32Array(r*3);for(let w=0;w<a.length;w++)a[w]=s.getInt16(4+2*w,!0)*.002;let l=j1.map(w=>new Ge(w)),c=new Float32Array(o*9),u=new Float32Array(o*9),h=new Float32Array(o*3);for(let w=0;w<o;w++){let y=4+6*r+7*w,v=s.getUint8(y+6);for(let S=0;S<3;S++){let _=s.getUint16(y+S*2,!0),E=w*9+S*3;for(let x=0;x<3;x++)c[E+x]=a[_*3+x];l[v].toArray(u,E),h[w*3+S]=v===6?1:0}}let d=new At;for(let[w,y,v]of[["position",c,3],["pigment",u,3],["bulb",h,1]])d.setAttribute(w,new it(y,v));d.computeVertexNormals(),d.computeBoundingSphere();let f={seconds:n,sunlight:{value:e},origin:{value:t}},p=`
   uniform float seconds;
   uniform vec3 origin;
   float pulse(){
     vec2 q=normalize(cameraPosition.xz-origin.xz);
     float phase=seconds*.887+1.91;
     float alignment=dot(q,vec2(cos(phase),sin(phase)));
     return pow(max(0.,alignment),33.);
   }
 `,A=new Mt({uniforms:f,transparent:!0,depthWrite:!0,toneMapped:!1,vertexShader:`
    attribute vec3 pigment;attribute float bulb;
    varying vec3 n,tint;varying float lamp,h;
    void main(){
       n=normal;h=position.y;tint=pigment;lamp=bulb;
       gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
    }`,fragmentShader:p+`
    varying vec3 n,tint; varying float lamp,h;
    uniform vec3 sunlight;
    void main(){
       float d=distance(cameraPosition,origin);
       float sun=max(0.,dot(normalize(n),sunlight));
       vec3 sky=vec3(.39,.448,.523)*(.84+.23*max(0.,n.y)+.11*smoothstep(.1,6.,h));
       vec3 albedo=tint*(sky+sun*vec3(2.71,1.66,.794));
       albedo=mix(albedo,(.9+5.9*pulse())*vec3(1.,.668,.257),lamp);
       float mist=1.-exp(-d*.00017);
       gl_FragColor=vec4(mix(albedo,vec3(.27,.29,.327),mist),1.);
    }`}),m=new st(d,A);m.position.copy(t),m.name="\u041C\u0430\u044F\u043A \u043D\u0430 \u0440\u0438\u0444\u0435",m.renderOrder=-1860;let g=new st(new _n(18,18),new Mt({uniforms:f,transparent:!0,toneMapped:!1,depthWrite:!1,blending:ic,vertexShader:`
      varying vec2 rel;
      void main(){
        rel=uv-.5;
        vec4 p=modelViewMatrix*vec4(0.,28.36,0.,1.);
        p.z+=2.63;
        gl_Position=projectionMatrix*(p+vec4(position.xy,0.,0.));
      }`,fragmentShader:p+`
      varying vec2 rel;
      void main(){
        float r=length(rel);
        float extent=1.-smoothstep(.26,.49,r);
        float beam=(.24+2.35*pulse())*exp(-r*9.5)*extent;
        gl_FragColor=vec4(vec3(1.,.51,.18)*beam,1.);
      }`}));return g.frustumCulled=!1,g.renderOrder=-1850,g.name="\u041E\u0433\u043E\u043D\u044C",m.add(g),m}function eA(n,e){let t=[],i=[];function s(u,h,d,f=1){t.push(...u,...h,...d),i.push(f,f,f)}function r(u,h,d,f,p=1){s(u,h,d,p),s(u,d,f,p)}for(let u of[-1,1]){let h=[[.022,.018,-.133,.126],[.168,.062,-.148,.125],[.33,.11,-.19,.056],[.462,.117,-.135,.059],[.602,.086,-.057,.103],[.72,.05,.06,.12],[.798,.027,.154,.155]],d=(m,g)=>[u*m[0],m[1],m[g]];for(let m=1;m<h.length;m++){let g=h[m-1],w=h[m];r(d(g,2),d(w,2),d(w,3),d(g,3),m>4?.138:m>3?.72:.91)}let f=[0,.074,-.163],p=[u*.077,0,-.061],A=[0,.007,.21];s(f,p,A,.86),s([0,-.071,-.116],p,A,.75),s([0,.045,-.331],f,p,.97),s([0,.045,-.331],[0,-.071,-.116],p,.87),s(p,[u*.115,-.012,.29],[0,-.002,.302],.64)}let o=[[79,4,-128,23,3.55],[85,8,-130,28,3.87],[95,3,-143,32,4.14],[95,-46,-598,29,1.3],[110,-42,-609,32,1.72],[107,-123,-1146,45,.4],[91,-119,-1152,29,.9],[91,-211,-2131,35,-1.9],[102,-216,-2133,36,-1.56],[88,-218,-2116,31,-1.37],[93,-303,-2967,29,2.14],[99,-299,-2983,37,2.44],[126,-320,-3205,38,5.25],[140,-315,-3216,35,5.71]],a=new Br;a.setAttribute("position",new ct(t,3)),a.setAttribute("pigment",new ct(i,1)),a.setAttribute("roost",new Wn(new Float32Array(o.flatMap(u=>u.slice(0,4))),4)),a.setAttribute("phase",new Wn(new Float32Array(o.map(u=>u[4])),1)),a.instanceCount=o.length;let l=new Mt({uniforms:{clock:n,sunlight:{value:e}},side:rt,transparent:!0,forceSinglePass:!0,toneMapped:!1,vertexShader:`
    uniform float clock;
    attribute float phase,pigment;
    attribute vec4 roost;
    varying float alpha,k;
    varying vec3 pos;
    void main(){
       float theta=phase+clock*8.46/roost.w;
       float a=sin(theta),b=cos(theta);
       vec3 centre=roost.xyz+vec3(b*roost.w,4.1*sin(1.7*theta+phase),a*roost.w*1.12);
       vec3 heading=normalize(vec3(-a,.172*cos(1.7*theta+phase),b*1.12));
       vec3 right=normalize(cross(heading,vec3(0.,1.,0.)));
       vec3 normal=cross(right,heading);
       vec3 vertex=position;
       float bank=.175+.112*sin(theta*2.35);
       float beat=smoothstep(.4,.96,sin(clock*.71+phase*6.1));
       float wing=beat*sin(15.7*clock+phase*9.3-1.42*abs(vertex.x));
       vertex.y+=abs(vertex.x)*(.046*cos(3.1*theta)+.37*wing)-vertex.x*bank;
       vertex.x*=1.-.076*wing*wing;
       pos=centre+right*vertex.x+normal*vertex.y-heading*vertex.z;
       float d=distance(cameraPosition,centre);
       alpha=1.-smoothstep(148.,328.,d);
       k=pigment;
       gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);
    }`,fragmentShader:`
    uniform vec3 sunlight;
    varying float alpha,k;
    varying vec3 pos;
    void main(){
      if(alpha<.016)discard;
      vec3 n=normalize(cross(dFdx(pos),dFdy(pos)));
      float sunlightRatio=max(0.,dot(n,sunlight));
      vec3 albedo=k*(vec3(.113,.147,.194)+vec3(1.08,.67,.324)*sunlightRatio);
      gl_FragColor=vec4(albedo,alpha);
    }`}),c=new st(a,l);return c.renderOrder=-1760,c.frustumCulled=!1,c.name="\u0427\u0430\u0439\u043A\u0438 \u043D\u0430\u0434 \u043C\u044B\u0441\u0430\u043C\u0438",c}var aa=[[-1400,217],[-440,146],[210,178],[634,173],[801,245],[946,298],[1011,489],[1078,615],[1107,750],[1169,993],[1233,1014],[1318,1062],[1449,935],[1578,638],[1654,328],[1840,172],[1994,238],[2139,375],[2205,780],[2271,907],[2330,1255],[2345,1397],[2436,1850],[2525,1764],[2672,918],[2810,273],[3050,165],[3470,154],[3700,187],[3970,265],[4140,410],[4460,1290],[4590,1500],[4750,2180],[4870,2280],[5010,3320],[5140,3610],[5520,3090],[5910,2120],[6180,2810],[6720,5720],[6930,5940],[7250,3990],[7690,3520],[8100,7560],[8620,7810],[9140,4780],[9990,6270],[11060,9580],[11900,11780],[13500,7890],[15500,11120],[18500,10620]],Zf=[[779,1260,158,266,4],[1010,2479,144,336,3]],GM=(n,e,t,i,s,r)=>{let o=n-t,a=e-i+.26*o,l=Math.max(Math.abs(o)-s*.5,Math.abs(a)-44);return[1-U(7,84,l),r+.28*a-.14*o]};function tA(n,e,t,i){let s=[0];for(let a=1;a<aa.length;a++){let[l,c]=aa[a],[u,h]=aa[a-1],d=Math.hypot(l-u,.62*(c-h));s.push(s[a-1]+d/(1+Math.max(0,l-2560)*52e-5))}let r=Float32Array.from({length:t},(a,l)=>{let c=1-l/(t-1);return c*(625+c*(3550+c*c*c*12500))-21}),o=1;for(let a=0;a<e;a++){let l=s.at(-1)*a/(e-1);for(;o+1<aa.length&&s[o]<l;)o++;let c=(l-s[o-1])/(s[o]-s[o-1]),[u,h]=aa[o-1],[d,f]=aa[o],p=ye(u,d,c),A=U(3650,4480,p),m=Ce(p*.012,7.13)+.68*Ce(p*.034,1.8)+.22*Ce(p*.081,4.52),g=ye(h,f,ye(c,U(0,1,c),.21))+(18+39*A)*m,w=29+202*U(797,1190,p)*(1-U(1307,1665,p))+274*U(1930,2410,p)*(1-U(2570,2900,p)),y=ie(275-.088*p,6,232),v=1-U(8400,18e3,p),S=p<1730?Zf[0]:Zf[1];for(let _=0;_<t;_++){let E=3*(a*t+_),x=g-r[_],b=r[_],C=Ds-(x*x+p*p)/12742e3;if(n[E]=x,n[E+2]=-p,b<0){n[E+1]=C-6+1.6*b;continue}let M=U(230,1620,-x),B=Ce(x*.00161,p*.00125+12.6),I=(x-.38*p+131*B)*.00334,P=(p+.27*x+69*B)*.00378,F=Ce(I*.6-2.21,P*.61),N=Math.abs(Ce(I,P*.63)),D=Ce(2.4*I-5.3,P*1.56),k=Ce(6.14*I,3.8*P+3.01),O=Ce(11.9*I+5.25,P*8.6),V=1-U(.015,.228,N+.066*D),H=52*F-67*V+23*D+14*k+6*O,ee=x-.35*(p-5300)+185*B,te=1170-264*U(1080,1710,ee)-285*U(2100,2770,ee)-276*U(3050,3670,ee),$=U(4060,5280+343*B,p)*(1-U(5460,6320,p)),oe=145+591*U(5320,7320,p),K=ye(oe,te,$)+62*B,q=y+M*(327+126*B+.28*y+63*F),J=w*(.69+.38*U(53,216,b))*(1-.39*U(1030,1740,x)),me=Math.max(U(91,661,b),M),de=146+145*Ce(I*.27,P*.38),he=ye(J,de,A),Ee=ye(ye(q,J,U(161,765,x)),K,A),Ae=ye(he,Ee,me),Ie=26+43*A+14*B,Pe=U(3,Ie+19,b+.45*H),Xe=.3*(1-Math.exp(-b/28))+.7*Pe,ut=ie(Ae/186,.072,1);if(Ae=(Ae+ut*H*(1.12-.54*$))*Xe,Ae*=.46+.54*v,Math.abs(p-S[1])<210&&Math.abs(x-S[0])<230){let[xt,nt]=GM(x,p,...S);Ae=ye(Ae,nt+1.6*O,xt*U(26,95,b))}let et=U(102,263,x),ht=(1-A)*(1-et)*(1-U(95,258,-x));Ae-=Math.max(0,Ae-y)*ht,n[E+1]=C+Ae-3}}if(i)for(let a=1;a<e;a++){let l=(a-1)*t;if(-n[3*l+2]<3570)continue;let c=l+t-1-10,u=l,h=l+t,d=(a-1)*(t-1)*6;for(;u<c||h<c+t;){let f=h===c+t||u<c&&n[3*u]+n[3*u+3]<n[3*h]+n[3*h+3];i[d++]=u,i[d++]=f?u+1:h+1,i[d++]=h,f?u++:h++}}}function nA(n,e,t){let i=n.attributes.position.array,s=n.attributes.normal.array,r=8192,o=new Uint8Array(n.attributes.position.count*2),a=new Float32Array(r).fill(-1e6),l=t.x/-t.z,c=t.y/-t.z,u=3*e,h=[3,-3,u,-u];for(let d=i.length-u;d>=0;d-=u){let f=i[d+2],p=r*.5+f*l*.125,A=f*c;for(let y=0;y<e;y++){let v=d+y*3,S=i[v],_=i[v+1],E=p+S*.125,x=Math.floor(E),b=ye(a[x],a[x+1],E-x),C=U(-17,1.5,_+A-b),M=0;if(y&&y<e-1&&d&&d+u<i.length)for(let I=0;I<4;I++){let P=v+h[I],F=i[P]-S,N=i[P+1]-_,D=i[P+2]-f;M+=(F*s[v]+N*s[v+1]+D*s[v+2])/Math.sqrt(F*F+N*N+D*D)}let B=2*(v/3);o[B]=Math.round(255*C),o[B+1]=Math.round(255*ie(.5-.407*M,0,1))}let m=p+i[d]*.125,g=A+i[d+1],w=Math.ceil(m);for(let y=d+3;y<d+u;y+=3){let v=p+i[y]*.125,S=A+i[y+1];if(w<=v){let _=(S-g)/(v-m);for(;w<=v;w++)a[w]=Math.max(a[w],g+_*(w-m))}m=v,g=S}}return new it(o,2,!0)}function QM(n,e){let t=n.attributes.position.array;return(i,s)=>{let r=0,o=t.length/(e*3)-1;for(;o-r>1;){let p=r+o>>1;-t[3*p*e+2]<s?r=p:o=p}let a=3*r*e,l=a+3*e,c=(s+t[a+2])/(t[a+2]-t[l+2]);r=0,o=e-1;let u=p=>ye(t[a+3*p],t[l+3*p],c);for(;o-r>1;){let p=r+o>>1;u(p)<i?r=p:o=p}let h=ie((i-u(r))/(u(o)-u(r)),0,1),d=a+3*r+1,f=l+3*o+1;return t[d]*(1-Math.max(h,c))+t[f]*Math.min(h,c)+(h>=c?t[d+3]:t[f-3])*Math.abs(h-c)}}function iA(n,e){let t=QM(n,e),i=[],s=[],{rand:r,rng:o}=It(109,120),a=(u,h,...d)=>{for(let f=2;f<d.length;f++)for(let p of[d[0],d[f-1],d[f]])i.push(...p),s.push(u[0]*h,u[1]*h,u[2]*h)};function l(u,h,d,f,p,A,m=!1){let g=Math.cos(p),w=Math.sin(p),y=(D,k)=>[u+g*D-w*k,h+w*D+g*k],v=[y(-d,-f),y(d,-f),y(d,f),y(-d,f)],S=v.map(D=>t(...D)),_=Math.min(...S)-1,E=Math.max(...S)+A;if(E-A-_>10)return;let x=m?[.86,.815,.751]:[.557,.546,.502],b=o()<.21?[.148,.104,.091]:[.482,.105,.034],C=r(.49,.97),M=([D,k],O)=>[D,O,-k],B=v.map(D=>M(D,_)),I=v.map(D=>M(D,E));for(let D=0;D<4;D++){let k=(D+1)%4;a(x,[.89,1.12,.62,.47][D]*C,B[D],B[k],I[k],I[D])}let P=M(y(-d,0),E+.63*f),F=M(y(d,0),E+.63*f);a(x,.56,I[0],P,I[3]),a(x,.96,I[1],F,I[2]),a(b,.82*C,I[0],I[1],F,P),a(b,1.34*C,I[2],I[3],P,F);let N=[.025,.036,.048];if(d>5)for(let D of[-.54,.18,.63]){let k=y(D*d-1,-f-.09),O=y(D*d+1,-f-.09);a(N,1,M(k,E-3),M(O,E-3),M(O,E-1.1),M(k,E-1.1))}if(m){let D=y(-d*.36,-f-.14),k=y(d*.36,-f-.14);a(N,1,M(D,E-6),M(k,E-6),M(k,E-2),M(D,E-2))}}for(let[u,h,d,,f]of Zf){for(let p=0;p<f;p++)for(let A=-4;A<=4;A++){if(p===1&&Math.abs(A)<=1||o()<.22)continue;let m=u+A*(d*.111)+r(-2.6,2.6)+(p%2?.041*d:0),g=h+(p-(f-1)*.5)*21-.26*(m-u)+r(-4,4);l(m,g,r(4.4,6.1),r(3.2,4.6),r(-.47,.12),r(3.5,6.2))}l(u,h-11,9,5.4,-.23,7),l(u-11,h-14,2.9,3.1,-.23,15,!0)}let c=new At;return c.setAttribute("position",new ct(i,3)),c.setAttribute("color",new ct(s,3)),c.computeBoundingSphere(),c}var Ah=`
  vec3 cloudShaft(vec3 ray,vec3 sun,float rangeM){
    float toward=max(.0,dot(ray,sun));
    float gap=dot(ray.xz,vec2(-sun.z,sun.x));
    float drop=max(0.,sun.y*toward-ray.y);
    float band=1.-smoothstep(.014,.059+.73*drop,abs(gap+.57*drop));
    float phase=toward*toward;
    phase*=phase;
    phase*=phase;
    return vec3(.152,.091,.036)*phase*(.075+.925*band*band)*rangeM/(945.+rangeM);
  }
`,sA=`
  float sunDist=length(d-lightDir);
  // This equirectangular cloud bank has the ocean horizon 58% from the
  // top and the gap in the clouds at 43%. Keep the glint under that gap.
  float drift=oceanTime*.000057*smoothstep(.03,.24,sunDist);
  float heading=yaw-atan(lightDir.x,-lightDir.z)+drift;
  vec2 uv=vec2(fract(.5+.15915494*heading),clamp(.427+.543*pitch,.427,.996));
  float lod=max(0.,log2(pixel*318.));
  vec3 sky=textureLod(pano,uv,lod).rgb;
  vec3 broad=textureLod(pano,uv,lod+2.17).rgb;
  float daylight=smoothstep(.016,.372,pitch);
  sky=max(vec3(.001),sky+.178*(sky-broad));
  sky*=mix(vec3(.82,.906,.98),vec3(.923,1.012,1.078),daylight);
  float edge=smoothstep(.49,.954,luma(sky));
  sky*=1.+.69*edge;
  float glow=exp(-sunDist*8.46);
  sky+=vec3(1.,.784,.489)*(.89*glow+3.46*exp(-sunDist*43.))*edge;
  sky+=cloudShaft(d,lightDir,12000.)*.72;
  return sky;
`,rA=`
  // Large patches of open sky sit between darker wind shadows. Avoid
  // reflecting the warm horizon from the original sunset panorama.
  float deep=smoothstep(710.,5760.,range);
  float shoal=clamp(.19+.49*large+.36*lightGap-.56*deep,0.,1.);
  vec3 water=mix(deepWater,shallowWater,shoal);
  vec3 reflection=mix(vec3(.069,.179,.331),vec3(.54,.739,.871),lightGap);
  water=mix(water,reflection,(.072+.25*deep)*(.73+.52*swell));
  water*=.52+.87*wave+.15*ripple+.083*foam;
  float crest=smoothstep(.674,.891,.48*chops+.32*foam+.20*shortSea);
  water+=vec3(.384,.551,.604)*crest*(1.-smoothstep(12.,102.,span));
  float facing=max(0.,dot(normalize(d.xz),normalize(lightDir.xz)));
  float shot=exp(-max(0.,1.-facing)*69.)*exp(-5.4*abs(slope-lightDir.y));
  float sparkle=clamp((wave-.493)*3.04,0.,1.);
  water+=vec3(1.,.882,.682)*shot*(.129+1.79*sparkle*sparkle)*(.55+.55*lightGap);
  float hazeT=1.-exp(-range*.000069);
  return mix(water,haze(d,hazeT)*vec3(.91,.97,.99),hazeT*.82)+cloudShaft(d,lightDir,range);
`,oA=`
  #include <fog_fragment>
  float basaltMix=smoothstep(98.,287.,toHill);
  if(basaltMix>.001){
    vec3 n=normalize(inverseTransformDirection(normal,viewMatrix));
    vec3 ray=(loc-cameraPosition)/toHill;
    vec2 crownUV=vec2(.858*loc.x-.514*loc.z,.73*loc.y-.39*loc.z-.24*loc.x);
    float crown=textureLod(soilField,(1.41*crownUV+brush+.47*bed)/256.,log2(max(1.,1.16*footprint))).r;
    float spur=.51*bed+.26*swale+.23*brush;
    float grove=smoothstep(.22,.80,.52*brush+.28*crown+.34*swale-.12*bed);
    float scarp=1.-smoothstep(.405,.854,n.y);
    float lava=smoothstep(.32,.75,.49*scarp+.37*spur+.31*(1.-swale)-.24*grove);
    vec3 wall=vec3(.074,.073,.077)*(.36+1.32*spur)*(.64+.62*crown+.69*chips);
    vec3 foliage=mix(vec3(.013,.031,.013),vec3(.061,.108,.028),grove)*(.54+.84*crown+.17*brush);
    vec3 stoneBank=mix(foliage,wall,lava);
    float skyPass=smoothstep(-.18,1.,n.y+.35*(spur-.5));
    float lit=smoothstep(-.14,.47,dot(n,coastKey))*(.36+.73*swale);
    vec3 skylight=mix(vec3(.37,.53,.74),vec3(.87,.981,1.08),skyPass);
    stoneBank*=skylight+lit*vec3(2.42,1.85,.96);
    float damp=.066+.257*smoothstep(77.,575.,toHill);
    vec3 spray=mix(vec3(.073,.135,.205),vec3(.111,.179,.235),smoothstep(-.045,.39,-ray.y));
    stoneBank=mix(stoneBank,spray,damp)+cloudShaft(ray,coastKey,toHill);
    gl_FragColor.rgb=mix(gl_FragColor.rgb,stoneBank,basaltMix);
  }
`,aA=`
  // The mapped basalt and the vertical drainage network are evaluated
  // in different bases, so the grain survives on nearly vertical walls.
  vec2 slab=vec2(.807*posW.x-.59*posW.z-.12*posW.y,posW.y-.195*posW.x-.266*posW.z);
  float spurs=fieldAt(slab*vec2(.036,.012)+.576*rosette,lod-4.90);
  float rills=fieldAt(slab*vec2(.136,.05)+.95*spurs+.61*terraces,lod-2.95);
  // Use the same three image samples as the old planar blend, but carry
  // the grain across the east/west and high-angle faces without smearing.
  vec3 axes=n*n;
  axes*=axes;
  axes/=max(.0001,dot(axes,vec3(1.)));
  // Slip the strata with the large drainage basins. Distortion stays in
  // metres and never changes with the camera, even at grazing incidence.
  vec3 bedrock=posW+vec3(43.*rosette+57.*belt,42.*belt-27.*rosette+8.*terraces,41.*rosette-49.*belt);
  float grain=texture2D(rocks,mat2(.0064,.0028,-.0028,.0064)*bedrock.zy).g*axes.x
             +texture2D(rocks,mat2(.0051,.0049,-.0049,.0051)*bedrock.xz).g*axes.y
             +texture2D(rocks,mat2(.0055,-.0023,.0023,.0055)*bedrock.xy).g*axes.z;
  float cracks=clamp(6.7*(grain-.139)+.54*(wash-.47)+.42*(seams-.51),-.79,1.29);
  float folds=.29*rosette+.24*terraces+.22*swell+.25*spurs;
  float wall=1.-smoothstep(.36,.86,n.y);
  float escarpment=smoothstep(.30,.70,.49*wall+.18*seams+.15*terraces+.23*rills+.117*cracks);
  float woodland=smoothstep(.198,.67,folds-.11*wall+.168*seams+.14*cracks);
  // Differentiate only the resolved, metre-scale relief. Bound the
  // perturbation on steep faces and near silhouettes.
  float heightM=3.0*spurs+1.06*rills+.36*seams;
  vec3 du=dFdx(posW),dv=dFdy(posW),rx=cross(dv,n),ry=cross(n,du);
  float det=dot(du,rx);
  vec3 gradient=sign(det)*(dFdx(heightM)*rx+dFdy(heightM)*ry);
  vec3 facet=normalize(n-gradient/max(.0001,sqrt(det*det+4.4*dot(gradient,gradient))));
  // Exposed columnar rock breaks through the laurel forest. The narrow
  // dry ledges receive direct sunlight above the darker, humid gullies.
  vec3 stone=basalt*(.54+.51*seams+.56*rills)*(.64+.59*folds)*(1.+.54*cracks);
  vec3 trees=mix(vec3(.089,.108,.034),forest,woodland)*(.43+.83*swell+.41*rills)*(1.+.47*cracks);
  vec3 c=mix(trees,stone,escarpment);
  float sky=smoothstep(-.28,.86,facet.y*.87+.25*folds);
  float cloudBreak=smoothstep(.21,.76,.53*belt+.33*rosette+.14*terraces);
  float sun=smoothstep(-.102,.473,dot(facet,lightDir));
  float gap=(.32+.87*cloudBreak)*smoothstep(-.44,.224,dot(n,lightDir));
  vec3 exposure=mix(vec3(.34,.45,.57),vec3(.97,1.04,1.14),sky);
  exposure+=vec3(3.98,3.17,1.99)*gap*sun*(.247+.81*inSun.x);
  exposure*=.53+.89*inSun.y;
  exposure*=.57+.56*smoothstep(.14,.66,.47*spurs+.53*rills);
  // Cultivated terraces follow the actual contour above the two coves.
  // Suppress individual terrace risers once they are less than a pixel.
  float farm=1.-smoothstep(104.,319.,min(length(posW.xz-vec2(768.,-1242.)),length(posW.xz-vec2(1010.,-2479.))));
  farm*=smoothstep(.51,.91,n.y)*smoothstep(105.,189.,height);
  farm*=smoothstep(.266,.573,.66*rosette+.34*terraces+.14*(spurs-.4));
  float course=(height+9.1*rosette+.109*posW.x+4.3*spurs)/10.7;
  float edge=min(.485,.014+stepM*.067);
  float row=smoothstep(.08-edge,.08+edge,fract(course))*(1.-smoothstep(.88-edge,.88+edge,fract(course)));
  float hedge=mix(row,.775,smoothstep(2.4,8.7,stepM));
  vec3 beds=mix(vec3(.044,.067,.017),vec3(.173,.186,.047),hedge*(.31+.69*rosette));
  c=mix(c,beds*(1.+.4*cracks),farm*(.47+.35*terraces));
  c*=mix(exposure,vec3(1.94,1.81,1.24),.56*farm);
  c*=.81+.40*smoothstep(.26,.65,folds);
  float foam=1.-smoothstep(-.85,4.+5.7*rosette+5.1*breaker,worn);
  c=mix(c,vec3(.72,.888,.981),foam*(.38+.53*breaker));
  // Marine layers thin out above the peaks. The warm cloud cap spills
  // into individual ravines as the cool mist below it trails offshore.
  float air=1.-exp(-distanceM*hazeDensity*(1.-.39*smoothstep(276.,1260.,height)));
  float toward=pow(max(0.,dot(d,lightDir)),13.);
  float billows=valueNoise(vec2(posW.z*.003+posW.x*.0058+oceanTime*.0023,height*.0097+rosette*.51));
  float mist=(height-cloudBase-322.*(belt-.5)-195.*(billows-.5))/cloudDepth;
  float pockets=smoothstep(.361,.735,.60*billows+.23*belt+.17*rosette);
  float layer=(1.-smoothstep(.04,1.22,abs(mist)))*smoothstep(490.,1790.,distanceM);
  float spray=(1.-smoothstep(23.,174.,height))*smoothstep(270.,3130.,distanceM);
  c=mix(c,haze(d,air)*vec3(.73,.815,.888),air+(1.-air)*(.048+.113*billows)*spray);
  vec3 cloud=mix(vec3(.194,.265,.334),vec3(.679,.703,.748),smoothstep(-.77,.76,mist));
  cloud+=toward*vec3(.178,.135,.093);
  c=mix(c,cloud,layer*(.021+.392*pockets)*(1.-air*.68));
  float scatter=.69+.39*billows+.14*inSun.x;
  gl_FragColor=vec4(c+cloudShaft(d,lightDir,distanceM)*scatter,coverage);
`;var cA=new Uint16Array([467,467,465,463,459,461,459,459,455,455,455,454,452,451,450,453,449,444,441,431,424,420,416,409,404,401,396,394,390,388,387,388,388,392,393,394,393,395,387,385,378,375,375,377,383,382,378,377,375,368,362,358,363,357,358,360,360,357,356,356,358,363,365,367,367,364,363,362,361,361,360,358,360,360,362,360,352,348,347,350,345,340,336,335,334,329,326,324,322,322,324,326,327,326,326,325,327,324,314,308,299,286,283,280,276,275,276,278,282,281,275,272,268,263,258,256,253,248,245,240,237,235,235,237,241,251,249,242,232,228,223,219,217,214,211,210,210,211,213,218,231,233,235,244,250,249,243,239,239,243,246,248,252,252,253,250,250,247,243,235,231,229,230,236,237,237,236,233,232,227,225,222,221,222,225,226,230,237,241,242,241,239,237,235,235,235,226,220,215,210,211,212,205,189,182,178,177,175,174,174,175,176,178,182,190,196,200,202,206,203,199,193,190,190,192,193,193,197,204,205,204,200,201,208,211,209,209,210,217,227,227,227,228,226,218,213,207,202,202,209,220,218,215,211,207,201,194,191,189,189,190,192,194,193,190,181,170,168,166,165,164,164,164,164,164,163,163,164,165,166,167,168,170,175,180,181,188,190,189,185,184,181,179,174,167,164,162,160,160,159,160,161,162,164,167,170,176,180,183,183,182,181,177,173,167,164,161,158,156,155,148,145,143,135,132,131,131,132,133,133,134,135,125,116,113,111,108,108,106,105,105,104,105,103,102,102,103,103,103,104,104,102,101,100,98,95,92,90,88,88,87,86,85,84,83,82,83,83,83,83,83,82,83,85,84,85,84,84,83,83,83,83,85,86,86,87,86,85,85,86,87,88,90,91,92,92,92,87,85,85,85,85,85,85,83,81,79,79,79,80,80,79,79,79,79,79,80,79,80,80,80,81,82,83,84,85,87,90,91,91,91,92,92,93,94,95,97,99,102,110,122,121,119,118,118,118,119,119,120,121,124,126,129,135,138,147,146,146,146,145,145,143,141,138,137,137,136,136,135,134,134,132,133,133,134,134,135,136,137,139,144,146,147,146,146,139,132,130,128,127,127,127,128,130,132,134,143,153,162,164,166,165,164,167,173,174,174,171,166,161,158,156,154,153,152,151,150,151,152,153,156,158,165,181,182,184,194,195,196,200,204,204,200,198,199,199,200,198,193,183,176,173,171,170,170,171,173,174,180,181,186,190,188,190,191,192,195,196,198,197,196,194,193,191,192,193,194,199,202,216,218,221,224,230,232,237,244,245,244,244,245,246,248,246,247,249,253,255,257,257,258,262,262,263,265,268,274,277,278,279,280,283,287,288,290,291,289,287,287,288,288,288,286,286,284,284,283,282,281,281,281,283,285,286,286,285,285,285,284,283,282,282,281,280,279,277,276,276,273,271,267,267,266,266,268,264,264,263,261,258,257,255,253,251,249,249,248,247,246,245,244,244,244,244,245,247,249,249,246,246,247,248,246,244,243,241,240,238,235,235,234,234,233,232,232,231,231,232,234,235,238,240,241,241,238,235,233,231,230,230,230,228,227,227,227,227,229,231,231,231,231,232,235,239,240,239,239,238,238,237,233,229,226,223,222,220,219,219,220,220,220,219,219,217,216,213,210,209,208,207,207,208,207,207,205,204,202,201,201,200,200,198,194,192,190,189,189,188,188,187,186,186,186,186,186,187,187,188,189,191,194,194,194,194,193,192,191,190,187,186,185,185,184,183,183,183,183,183,182,182,183,184,185,186,187,187,188,192,195,196,196,196,196,197,198,199,200,203,203,205,206,209,211,213,214,216,218,220,221,222,223,224,225,226,226,226,226,228,229,232,232,236,242,242,241,240,240,240,239,239,240,241,242,245,250,249,248,247,243,238,235,233,232,232,231,231,233,234,236,237,243,251,252,252,254,257,265,281,282,285,289,291,292,294,296,297,297,298,297,297,297,300,302,304,306,306,306,304,303,301,301,302,302,301,298,295,292,290,290,289,290,291,295,296,296,295,295,297,299,303,308,310,311,310,309,308,307,306,299,290,284,281,279,278,278,280,284,293,303,302,301,298,296,294,294,295,299,301,300,308,308,310,311,315,326,333,339,337,339,339,338,335,331,328,324,324,325,328,336,342,350,346,345,345,346,347,346,346,347,348,348,346,347,347,346,346,345,344,343,344,344,345,347,347,346,346,347,348,348,349,350,348,348,347,351,349,347,346,345,345,344,345,341,341,342,343,342,343,344,346,348,347,347,347,347,346,344,345,343,342,341,343,339,340,340,341,343,342,343,343,346,344,345,344,345,348,346,346,344,343,343,343,344,345,346,347,347,349,350,350,350,351,351,351,351,350,350,349,348,348,349,350,350,352,352,352,352,352,353,354,354,354,353,353,354,354,352,352,351,350,350,351,351,350,352,353,353,353,353,352,352,352,350,349,349,349,349]),$f=new Uint16Array([244,244,244,243,243,241,214,209,205,202,201,202,201,190,178,174,174,174,168,166,164,163,163,164,164,164,166,171,170,169,175,175,175,174,171,169,167,165,165,163,158,148,132,130,124,123,121,120,120,122,122,123,126,130,131,128,130,134,136,152,161,159,153,142,138,133,131,129,126,120,103,100,97,96,94,93,92,92,91,91,92,94,95,96,100,106,104,103,101,101,99,99,98,99,99,99,100,101,104,107,114,117,132,170,193,195,196,194,191,189,188,189,191,196,200,199,197,196,190,184,183,183,183,181,180,178,176,175,176,177,179,180,184,193,195,194,191,190,191,192,194,198,205,206,205,204,204,206,208,214,220,221,220,219,220,220,224,227,247,251,257,256,256,254,253,249,246,246,246,247,247,244,243,241,240,240,240,240,242,241,241,242,246,255,256,256,256,256,257,255,254,252,252,253,256,263,290,292,296,298,300,301,301,299,299,298,297,295,292,293,295,295,298,301,297,297,300,299,299,298,297,295,294,297,291,292,294,295,298,302,302,301,303,306,305,306,305,304,303,304,306,307,308,307,307,305,303,302,302,304,304,306,306,304,305,307,303,301,301,299,298,300,299,301,299,301,302,300,298,297,298,300,295,293,293,292,294,297,295,296,299,300,303,304,300,301,301,303,302,302,301,302,296,295,294,296,291,291,294,293,292,295,296,293,294,293,291,289,286,285,284,283,285,287,289,293,294,292,294,296,296,296,298,297,295,295,292,292,288,287,286,287,288,289,288,288,290,291,289,287,286,284,283,282,284,286,284,283,283,281,281,278,277,276,274,275,272,270,271,273,275,275,275,276,277,276,278,283,282,282,283,282,283,283,282,282,282,281,280,287,285,281,277,276,275,275,275,273,272,272,274,275,277,277,280,281,283,284,284,284,285,284,286,283,285,287,289,293,293,295,292,295,296,294,292,292,291,294,294,297,297,299,300,299,299,301,302,296,300,297,295,297,298,299,301,301,301,303,302,305,302,302,301,302,299,298,297,296,298,296,293,295,297,299,297,296,296,295,295,295,297,299,301,303,304,306,304,305,307,306,306,306,306,304,303,303,304,304,306,307,307,311,306,309,308,306,305,302,303,304,303,302,300,298,298,300,300,298,296,293,291,291,292,293,296,298,300,299,298,299,301,302,302,302,303,304,302,301,302,301,297,296,296,299,297,299,302,304,302,300,300,303,307,303,302,300,297,297,296,295,297,297,297,301,301,300,300,302,301,298,302,296,297,293,293,296,297,300,301,302,301,302,301,298,299,300,300,301,300,302,301,296,293,292,283,281,280,280,281,283,285,282,282,279,276,275,274,274,274,275,277,277,280,282,283,283,282,280,281,282,283,282,280,282,282,282,283,284,284,281,279,278,277,277,278,278,279,277,277,276,276,276,274,271,269,268,267,267,268,270,271,273,278,278,278,280,281,281,281,281,280,279,277,277,277,278,278,277,277,277,278,280,281,280,280,281,283,286,289,290,291,292,290,290,295,291,291,292,292,292,293,295,290,286,283,281,280,281,283,285,287,288,290,289,288,287,284,285,285,285,285,284,283,283,283,284,284,285,284,282,280,280,279,278,278,279,280,281,280,281,283,284,287,289,291,293,294,294,294,294,293,293,293,292,293]);var lA=Math.PI/180,HM=-950;function ep(n,e,t){let i=n*e,s=new Float32Array(i*3),r=new Float32Array(i*2),o=i>65535?new Uint32Array(6*(n-1)*(e-1)):new Uint16Array(6*(n-1)*(e-1)),a=0;for(let c=0;c<e;c++)for(let u=0;u<n;u++){let h=c*n+u;if(t(u,c,s,r,h),!u||!c)continue;let d=h-n-1;o[a++]=d,o[a++]=d+1,o[a++]=h,o[a++]=d,o[a++]=h,o[a++]=h-1}let l=new At;return l.setAttribute("position",new it(s,3)),l.setAttribute("uv",new it(r,2)),l.setIndex(new it(o,1)),l.computeVertexNormals(),l.computeBoundingSphere(),l}function VM(n,e,t){let i=new Mt({depthTest:!1,depthWrite:!1,toneMapped:!1,uniforms:{inv:{value:n.projectionMatrixInverse},rot:{value:n.matrixWorld},sun:{value:e},field:t},vertexShader:`
     varying vec3 ray;
     uniform mat4 inv,rot;
     void main(){
       vec4 v=inv*vec4(position.xy,1.,1.);
       ray=mat3(rot)*v.xyz;
       gl_Position=vec4(position.xy,1.,1.);
     }`,fragmentShader:`
     varying vec3 ray;
     uniform vec3 sun;
     uniform sampler2D field;
     float cloud(vec2 q){
       vec2 f=fract(q);
       return textureLod(field,(floor(q)+f*f*(3.-2.*f)+.5)/256.,0.).r;
     }
     void main(){
        vec3 d=normalize(ray);
        float h=max(.0,d.y+.025);
        float air=exp(-h*12.18);
        float towards=max(0.,dot(d,sun));
        vec3 sky=mix(vec3(.021,.162,.491),vec3(.423,.673,.951),air);
        sky*=.84+.27*towards;
        // A few very thin, wind-stretched filaments above the saddle.
        // Leave the broad blue sky over the main towers clear.
        if(d.y>.026){
           float yaw=atan(d.x,-d.z);
           vec2 q=vec2(8.13*yaw+.87*d.y,d.y*27.-yaw*2.6+1.86*sin(yaw*1.28));
           float streamer=cloud(q*.448);
           vec2 drift=vec2(.73*streamer,.68*cloud(q*.81+31.71));
           float filament=cloud(q*vec2(4.85,4.21)+3.27*drift);
           float wisp=.428*streamer+.389*cloud(q+drift)+.183*filament;
           float veil=smoothstep(.494,.79,wisp)*smoothstep(.036,.16,d.y);
           sky+=vec3(.063,.054,.035)*veil*(.67+.55*filament);
        }
        float r=length(d-sun),pixel=length(fwidth(d));
        float disk=1.-smoothstep(.0041-.48*pixel,.0048+.48*pixel,r);
        sky+=vec3(1.,.845,.579)*(.158*pow(towards,17.)+.68*exp(-r*9.3)+2.96*exp(-r*49.)+11.*disk);
        gl_FragColor=vec4(sky,1.);
     }`}),s=new st(new _n(2,2),i);return s.name="\u0412\u044B\u0441\u043E\u043A\u043E\u0433\u043E\u0440\u043D\u043E\u0435 \u043D\u0435\u0431\u043E",s.renderOrder=-3e3,s.frustumCulled=!1,s}var WM=[[0,10420],[170,8730],[257,6470],[329,6940],[391,6320],[460,6770],[532,6170],[596,6760],[701,7140],[812,7290],[888,7660],[957,6610],[1023,7160],[1118,7660],[1208,8650],[1304,7740],[1444,7080],[1519,6810],[1636,7340],[1746,6920],[1824,7410],[1938,8920],[2172,10940]],KM=[[0,7150],[118,4740],[233,4530],[314,5150],[402,4930],[525,5790],[589,6790],[723,9210],[910,12650],[1113,14910],[1327,12820],[1478,10150],[1654,7420],[1715,6070],[1814,5680],[1932,6170],[2060,6440],[2172,7080]];function uA(n,e){let t=1;for(;n[t][0]<e;)t++;let[i,s]=n[t-1],[r,o]=n[t];return ye(s,o,U(i,r,e))}function Dc(n,e,t,i,s){return U(e,t,n)*(1-U(i,s,n))}function XM(n,e,t,i){let s=Dc(n,284,654,985,1285),r=478-.384*n+8*t,o=Dc(n,242,621,653,814)*U(r-49,r+82,e)+Dc(n,684,843,981,1138)*U(154,386,e),a=Dc(n,989,1164,1276,1494);return s*(513*(1-U(159,335,e))-628*U(315,535,e)+25*t+7*i)-698*o+522*a*(1-U(310,503,e))}function YM(n=!1){let e=n?$f:cA,t=(n?84:96)*lA,i=(n?-115:-43)*lA,s=t/2172,r=n?361:273,o=n?38:47,a=n?-1420:0,l=Array.from(e,(c,u)=>{let h=Math.min(2171,u*(n?3:2))+.5,d=i+h*s,f=h/2172,p=(n?U(0,.044,f):1)*(1-U(.944,1,f)),A=n?uA(KM,h):8420+.35*(uA(WM,h)-7e3),m=ye(503,c+1.65,p),g=n?0:127*Dc(h,232,559,941,1232),w=Math.min(691,Math.max(m+36,Math.min(631,r+Math.atan(1640/(A-1100))/s))+g);return{x:h,u:f,top:m,toe:w,lip:A,apron:g,sin:Math.sin(d),cos:Math.cos(d)}});return ep(e.length,o,(c,u,h,d,f)=>{let{x:p,u:A,top:m,toe:g,lip:w,apron:y,sin:v,cos:S}=l[c],_=u/(o-1),E=ye(m,g,_),x=Ce(p*.0161+E*.0028,7.67+E*.0055),b=Ce(p*.051+x*.47,E*.0087),C=Ce(p*.137+E*.017,E*.042),M=29*x+13*b+4*C,B=U(326,604,E),I=n?U(545,1e3,p)*(1-U(1120,1750,p)):0,P=w+M-114*_-930*B-1040*I*B,F=n?ye(7100,P,.337)+2550*U(1390,1870,p):ye(8300,P,.837)+XM(p,E,x,b),N=(r-E+y*U(105,570,E))*s;h[f*3]=v*F,h[f*3+1]=Math.tan(N)*F,h[f*3+2]=a-S*F,d[f*2]=A,d[f*2+1]=1-E/724})}var tp=`
 varying vec3 posW,face;
 varying vec2 st;
 void main(){
   posW=position;face=normal;st=uv;
   gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
 }`;function hA(n,e,t){let i=new Mt({uniforms:{cliff:{value:t?n.western:n.massif},dolomite:{value:n.limestone},sun:{value:e},origin:{value:new z(0,0,t?-1420:0)}},side:rt,toneMapped:!1,vertexShader:tp,fragmentShader:`
    varying vec3 posW,face;
    varying vec2 st;
    uniform sampler2D cliff,dolomite;
    uniform vec3 sun,origin;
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
       float air=1.-exp(-distanceM*(.000007+.000010*(1.-high)+.000026*toe+.000011*depth));
       vec3 haze=mix(vec3(.104,.179,.291),vec3(.207,.31,.464),high);
       haze+=toe*vec3(.025,.037,.046);
       gl_FragColor=vec4(mix(albedo,haze,air),1.);
    }`}),s=new st(YM(t),i);return s.name=t?"\u0417\u0430\u043F\u0430\u0434\u043D\u0430\u044F \u0434\u043E\u043B\u0438\u043D\u0430":"\u0414\u043E\u043B\u043E\u043C\u0438\u0442\u043E\u0432\u044B\u0435 \u0431\u0430\u0448\u043D\u0438",s.renderOrder=-2710,s}function qM(n){let i=ep(677,12,(o,a,l,c,u)=>{let h=(o/676-.5)*Math.PI*2,f=666+894*(Math.acos(Math.cos(3*h+.53))/Math.PI),p=$f[Math.round(f/3)]+1.5,A=241+399*Ce(4*Math.sin(h),6*Math.cos(h))+76*Ce(25*Math.sin(h),25*Math.cos(h)),m=a/11,g=15500+2180*Ce(Math.cos(h)*8,Math.sin(h)*6)-1750*m;l[u*3]=Math.sin(h)*g,l[u*3+1]=A+(310-p)*8.71-2200*m,l[u*3+2]=-1800-Math.cos(h)*g,c[u*2]=f/2172,c[u*2+1]=1-(p+194*m)/724}),s=new Mt({uniforms:{range:{value:n.western}},vertexShader:tp,side:rt,toneMapped:!1,fragmentShader:`varying vec2 st;uniform sampler2D range;
     void main(){gl_FragColor=vec4(mix(texture2D(range,st).rgb,vec3(.234,.363,.523),.33),1.);}`}),r=new st(i,s);return r.name="\u0414\u0430\u043B\u044C\u043D\u0438\u0439 \u0432\u043E\u0434\u043E\u0440\u0430\u0437\u0434\u0435\u043B",r.renderOrder=-2750,r}function JM(){let n=[],e=[];for(let s=-1620;s<-60;s+=65)n.push(s);for(let s=-60;s<ft+140;s+=13)n.push(s);for(let s=ft+140;s<8330;s+=66)n.push(s);for(let s=72;s>0;s--){let r=s/72;e.push(-r*(334+r*(1660+3520*r)))}for(let s=0;s<=62;s++){let r=s/62,o=r*(265+r*(1410+2270*r));s>=42&&s<=59&&e.push(.5*(o+e[e.length-1])),e.push(o)}let t=n.map(s=>{let r=Me(ie(s,0,ft+78)),o=s-r.s,a=r.x+.21*o*(1-U(10,1100,Math.abs(o))),l=r.z-o,c=o<0?r.y-.052*o:ye(r.y,-844,U(0,2720,o)),u=1640+219*Ce(87e-5*l,-5.24)+93*Ce(.0027*l,17.4);return{x:a,z:l,altitude:c,valley:u,axis:53+66*Ce(.00182*l,5.2)}});return{g:ep(e.length,n.length,(s,r,o,a,l)=>{let{x:c,z:u,altitude:h,valley:d,axis:f}=t[r],p=e[s],A=Math.abs(p),m=p+ye(c,f,U(98,751,A)),g=Ce(u*.00152,m*.00104+7.13),w=.0038*m+.0017*u,y=.0042*u-.0019*m+.78*g,v=Ce(w,y),S=1-U(.006,.45,Math.abs(Ce(.31*w+3.1,.71*y))),_=Ce(2.46*w,2.95*y),E=Ce(.041*m,.054*u),x=98*g+42*v-44*S+16*_+6.6*E,b;if(p<0){let C=HM+17+39*U(-6300,-2100,u),M=ie((A-110)/(d-110),0,1),B=M*(1.28-.28*M),I=ye(h-60,C,B),P=U(d-80,d+1380,A),F=(1-U(.73,.99,M))*U(109,590,A);b=(A<110?h-10-.455*A:I)+x*F,b+=P*(235+1.19*x+78*Ce(.00138*m,.00166*u)),b+=U(2240,4160,A)*(41+76*g),b-=206*U(1710,3430,A)*U(2670,5650,-u),b+=U(3670,5650,-u)*U(460,1330,A)*(33+71*g+27*v-32*S+11*_),b-=292*U(4200,5510,A)}else{let C=ie((A-84)/1440,0,1),M=h+29+C*(648-168*C);if(b=(A<84?h-10+.464*A:M)+x*U(86,322,A)*(1+U(344,1700,A)),b+=U(1260,3590,A)*(118+186*Ce(u*.0017,m*9e-4)),A>470){let B=1.1*g+.00142*m+.0071*u,I=Ce(.0023*m+.63*v,.00316*u),P=Math.abs(Ce(.00194*m,B+.23*I)),F=1-U(.007,.32,P),N=U(.12,.49,P)*(1-U(3130,3710,A)),D=1-Math.abs(Ce(.0084*m,B*3.1+.36*v));b+=U(470,1350,A)*(41*I+68*N-44*F+D*(14+23*N)-38)}b-=744*U(3170,3945,A)}b+=U(6,54,A)*(1-U(161,293,A))*(7.5*E+12.6*_+16.1*v),o[3*l]=m,o[3*l+1]=b,o[3*l+2]=u,a[2*l]=p,a[2*l+1]=d}),width:e.length}}var np=`
 vec3 passSlope(vec3 w,vec3 normalW,vec3 key,float metres,sampler2D gusts,sampler2D rockMap,sampler2D groundMap){
    vec3 n=normalW*(normalW.y<0.?-1.:1.);
    vec3 weights=n*n;
    weights*=weights;
    weights/=max(.001,dot(weights,vec3(1.)));
    vec3 s=vec3(.852*w.x+.523*w.z,w.y+.14*w.x,w.z*.852-.523*w.x);
    vec2 bedding=vec2(.65*w.x+.73*w.z+.22*w.y,w.y-.27*w.x+.11*w.z);
    float ridge=texture2D(gusts,(.0241*w.xz+.0127*w.y+.5)/256.).r;
    float bed=texture2D(gusts,(bedding*vec2(.072,.164)+.52*ridge)/256.).r;
    float tips=texture2D(gusts,(bedding*.34+bed+.27*ridge)/256.).r;
    vec3 rock=texture2D(rockMap,w.zy*.021).rgb*weights.x
       +texture2D(rockMap,w.xz*.023).rgb*weights.y
       +texture2D(rockMap,w.xy*.021).rgb*weights.z;
    float soil=texture2D(groundMap,s.xz*.033+.011*s.y).g;
    float outcrop=1.-smoothstep(.41,.844,n.y+.193*(ridge-.5));
    float wood=smoothstep(.22,.694,.47*ridge+.36*bed+.17*tips);
    vec3 scrub=mix(vec3(.169,.117,.048),vec3(.038,.061,.028),wood);
    scrub*=.286+.64*tips+1.79*soil;
    vec3 c=mix(scrub,rock*(.165+.284*bed),.88*outcrop);
    float light=smoothstep(.01,.956,dot(n,key));
    c*=vec3(.537,.707,.951)+vec3(1.69,1.21,.56)*light*(.57+.51*ridge);
    float haze=1.-exp(-.000557*metres);
    return mix(c,vec3(.079,.132,.209),haze);
 }
`;function jM(n,e,t,i){let s=new Mt({uniforms:{sun:{value:t},field:i,limestone:{value:e.limestone},soil:{value:e.soil},groves:{value:e.western}},side:rt,toneMapped:!1,vertexShader:tp,fragmentShader:`
     varying vec3 posW,face;
     varying vec2 st;
     uniform sampler2D field,limestone,soil,groves;
     uniform vec3 sun;
     ${np}
     float sampleField(vec2 p){return texture2D(field,(p+.5)/256.).r;}
     void main(){
        vec3 n=normalize(face);
        vec3 path=posW-cameraPosition;
        float distanceM=length(path);
        float bank=1.-smoothstep(97.,231.,abs(st.x));
        if(bank>=.9999){
           gl_FragColor=vec4(passSlope(posW,n,sun,distanceM,field,limestone,soil),1.);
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
        vec3 pasture=mix(grass,spruce,smoothstep(.15,.83,wood))*undergrowth;
        float ledge=smoothstep(.15,.83,.44*stand+.25*meadow+.21*trees+.10*grove);
        float exposed=clamp(rocky+(.61+.28*flank)*(1.-low)+flank*(.62-.63*ledge),0.,1.);
        vec3 c=mix(pasture,strata*(.278+.416*stand),exposed);
        float sky=smoothstep(.09,.9,n.y);
        float lit=smoothstep(-.046,.85,dot(n,sun));
        float sunPatch=smoothstep(.25,.74,.62*grove+.23*stand+.15*meadow);
        vec3 exposure=mix(vec3(.218,.349,.594),vec3(.649,.772,.965),sky);
        exposure+=vec3(2.59,1.74,.772)*lit*(.24+.88*sunPatch);
        c*=exposure*(.662+.607*trees)*(.752+.441*trees);
        if(opposite>.001){
           // Keep the large forest stands upright in the valley. The
           // finer canopy follows the ground, giving each crest its own
           // pattern of light as it turns towards the sun.
           vec3 aspect=normalize(posW-vec3(12.,-110.,-1070.));
           vec2 survey=vec2(.833+.369*dot(aspect.xz,vec2(.762,-.647)),.465+1.97*aspect.y);
           survey+=vec2(.0021*grove+.0014*stand,.0041*stand+.0011*meadow);
           vec2 crop=1.-abs(fract((survey-vec2(.651,.071))/vec2(.646,.494))*2.-1.);
           vec2 standUV=vec2(dot(posW.xz,vec2(.854,-.527)),dot(posW.xz,vec2(.481,.783))+.86*posW.y);
           standUV+=vec2(43.*grove+9.*stand,27.*stand+3.1*meadow);
           vec2 local=abs(fract(standUV/vec2(2350.,664.))*2.-1.);
           vec3 woodland=texture2D(groves,vec2(.651,.071)+crop*vec2(.323,.247),-.32).rgb;
           vec3 needles=texture2D(groves,vec2(.729,.177)+local*vec2(.226,.146),-.21).rgb;
           float tips=smoothstep(.026,.154,needles.g);
           float band=smoothstep(.33,.75,.55*lit+.25*grove+.20*stand);
           vec3 coverLight=mix(vec3(.81,.784,.687),vec3(1.51,1.15,.85),band);
           woodland=mix(woodland,needles,.31)*coverLight*(.72+.29*meadow+.52*tips);
           woodland+=vec3(.167,.081,.017)*tips*band*sunPatch;
           c=mix(c,woodland,opposite*(.655+.274*wood));
        }
        float bottom=1.-smoothstep(-912.,-302.,posW.y);
        float haze=1.-exp(-distanceM*(.000093+.000049*bottom)*(1.-.56*opposite));
        vec3 blue=mix(vec3(.076,.124,.222),vec3(.109,.178,.264),bottom);
        c=mix(c,blue,haze);
        if(bank>.001){
           vec3 terrain=passSlope(posW,n,sun,distanceM,field,limestone,soil);
           c=mix(c,terrain,bank);
        }
        gl_FragColor=vec4(c,1.);
     }`}),r=new st(n,s);return r.name="\u041B\u0443\u0433\u0430 \u0438 \u043B\u0435\u0441\u043D\u044B\u0435 \u043E\u0442\u0440\u043E\u0433\u0438",r.renderOrder=-2610,r}function ZM(n,e,t,i){let{rand:s,rng:r}=It(1782,14017),o=n.attributes.position.array,a=n.attributes.uv.array,l=[],c=[],u=n.attributes.position.count/e;for(let h=1;h<u;h++)for(let d=1;d<e;d++){let f=h*e+d,p=f-e-1,A=Math.abs(a[p*2]),m=a[p*2]<-1430;if(A<8||A>4270||!m&&A>1420)continue;let g=o[3*p],w=o[3*p+2],y=o[3*p+1];if(y>382||w>310||w<(m?-6480:-4640)||n.attributes.normal.getY(p)<.48)continue;let v=Ce(g*.011,w*.012)+.5*Ce(g*.037,w*.027),S=m?U(1610,2310,A)*(1-U(4030,4270,A)):1-U(361,1410,A),_=w<-419&&w>-910&&A<181,E=Math.max(_?.73:0,U(-.26,.59,v)*S*(1-U(144,392,y)));if(E<.027)continue;let x=Math.floor((_?5.15:m?1.22:2.42)*E+r()),b=Ce(g*.004+.41,w*.0063-4.1),C=ie(.24+1.23*(n.attributes.normal.getX(p)*i.x+n.attributes.normal.getY(p)*i.y+n.attributes.normal.getZ(p)*i.z),.27,1.17);for(let M=0;M<x;M++){let B=r(),I=r(),P=B>I?p+1:p+e,F=(m?s(13,24):s(7.5,18.3))*(.87+.22*E);for(let k=0;k<3;k++){let O=o[3*p+k]*(1-Math.max(B,I))+o[3*P+k]*Math.abs(B-I)+o[3*f+k]*Math.min(B,I);l.push(O-(k===1?.103*F:0))}let D=r()<(m?.044:.31)+.39*b*(m?.28:1)*C?r()<.54?0:2:r()<.71?1:3;c.push(A<115?-F:F,F*s(.34,.52)*(r()>.5?1:-1),C*s(.68,1.22),D)}}return dA(l,c,t,i,!1)}function dA(n,e,t,i,s){let r=new Br;r.setAttribute("position",new ct([-.5,0,0,.5,0,0,.5,1,0,-.5,1,0],3)),r.setIndex([0,1,2,0,2,3]),r.setAttribute("foot",new Wn(new Float32Array(n),3)),r.setAttribute("shape",new Wn(new Float32Array(e),4)),r.instanceCount=n.length/3;let o=new Mt({uniforms:{canopy:{value:t.treeline},sun:{value:i}},side:rt,toneMapped:!1,alphaToCoverage:!0,vertexShader:`
     attribute vec3 foot;
     attribute vec4 shape;
     uniform vec3 sun;
     varying vec2 uvTree;
     varying vec4 colour;
     varying vec4 air;
     void main(){
        vec3 view=cameraPosition-foot;
        float dist=length(view);
        float visible=${s?"1.-smoothstep(372.,452.,dist)":"shape.x<0.?smoothstep(261.,362.,dist):1."};
        visible*=1.-smoothstep(1520.,2910.,dist);
        if(visible<.005){
          gl_Position=vec4(3.,3.,3.,1.);
          return;
        }
        vec3 across=normalize(vec3(view.z,0.,-view.x));
        // Horizontal cell extents and actual trunk axis in atlas pixels.
        // Re-anchor the crooked trees before mirroring their crowns.
        vec3 extent=shape.w<.5?vec3(5.,344.,189.):shape.w<1.5?vec3(352.,719.,545.):
                    shape.w<2.5?vec3(727.,1146.,909.):vec3(1156.,1531.,1278.);
        float s=mix(extent.x,extent.y,position.x+.5);
        float lateral=(s-extent.z)/(extent.y-extent.x)*sign(shape.y);
        vec3 p=foot+across*(lateral*abs(shape.y));
        p.y+=position.y*abs(shape.x)*(.87+.13*visible);
        uvTree=vec2(s/1536.,.017+.979*position.y);
        float gold=1.-mod(shape.w,2.);
        float rim=.76+.64*lateral*dot(across,sun);
        float shade=(.37+.90*position.y)*rim*shape.z;
        colour=vec4(mix(vec3(.74,1.07,1.16),vec3(1.09,.922,.693),gold)*shade,gold);
        float vapour=1.-exp(-dist*mix(.00062,.00032,smoothstep(352.,1000.,dist)));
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
        c+=sky*(.56+.58*lit)+vec3(.012,.017,.024)*(.81-.52*lit);
        c=mix(c,vec3(.082,.131,.207),air.x);
        gl_FragColor=vec4(c,mask);
     }`}),a=new st(r,o);return a.name=s?"\u041B\u0438\u0441\u0442\u0432\u0435\u043D\u043D\u0438\u0446\u044B \u043D\u0430\u0434 \u0442\u0440\u0430\u0441\u0441\u043E\u0439":"\u041B\u0435\u0441 \u043D\u0430 \u0441\u043A\u043B\u043E\u043D\u0435",a.renderOrder=s?23:-2590,a.frustumCulled=!1,a}function fA(n,e,t,i){let{g:s,width:r}=JM();return[VM(e,t,i),qM(n),hA(n,t,!1),hA(n,t,!0),jM(s,n,t,i),ZM(s,r,n,t)]}function $M(n,e,t,i){let s=0,r=i.length-1;for(;r-s>1;){let p=r+s>>1;e<i[p]?r=p:s=p}let o=Math.floor(n*2)*.5,a=Me(t===1?o:o+.5),l=Me(t===1?o+.5:o),c=(n-a.s)*2*t,u=(e-i[s])/(i[r]-i[s]),h=qt(a,t*i[s]),d=qt(l,t*i[r]),f=c>u?qt(l,t*i[s]):qt(a,t*i[r]);return h.multiplyScalar(1-Math.max(c,u)).addScaledVector(f,Math.abs(c-u)).addScaledVector(d,Math.min(c,u))}function eb(n,e){let t=e.findIndex(i=>i>=9);return({p:i},s,r)=>{let o=i.length/r,a=(r-1)/32,l=new Uint8Array(i.length/3);for(let{at:c,side:u,root:h,height:d,span:f}of n.get(s)||[]){let p=Math.max(0,Math.ceil((c-s-21)*a)),A=Math.min(r-1,Math.floor((c-s+21)*a)),m=1.77+.457*f,g=1/(m*m),w=.692*d;for(let y=p;y<=A;y++){let v=y*o+(u>0?o*.5:0),S=v+o*.5;for(let _=v+3*t;_<S;_+=3){let E=i[_]-h.x;if(E*u<-(m+(u<0?w:0)))continue;if(E*u>m+(u>0?w:0))break;let x=i[_+1]-h.y,b=i[_+2]-h.z,C=ie((.913*E+.407*b)/w,0,1),M=E-.913*w*C,B=b-.407*w*C,I=1-(M*M+B*B+.24*x*x)*g;if(I<=0)continue;let P=Math.max(0,1-(E*E+b*b+.44*x*x)*g),F=Math.min(.92,.537*I*I*(1-C*C)+.43*P*P),N=_/3;l[N]=Math.round(l[N]+(255-l[N])*F)}}}return new it(l,1,!0)}}function pA(n,e){let t=[],i=[],s=new Map,{rand:r,rng:o}=It(4,10725);for(let l=-22;l<ft+324;l+=.84)for(let c of[-1,1]){let u=l<215&&c<0;for(let h=0;h<2;h++){let d=h?r(48,c<0?108:84):r(l>ft?13.5:24.6,52),f=.71*Ce(.028*l,d*.025+17*c)+.44*Ce(.069*l,d*.117+11*c),p=l>354&&l<716&&d>36||l>ft+38&&c>0;if(f<(u?-.48:p?-.51:h?-.23:-.087)||o()<.076||l<157&&c>0&&d<39)continue;let m=$M(l,d,c,e),g=r(7.7,17.1)*(.76+.23*U(24,61,d)+.25*f),w=.54+.67*U(-.47,.56,Ce(l*.027,d*.037)),y=u?.73:.45+.37*Ce(.012*l,9.3+c),S=o()<y?o()<.45?0:2:o()<.62?1:3,_=g*r(.32,.54);t.push(m.x,m.y-.061*g,m.z),i.push(g,_*(o()<.5?1:-1),w*r(.84,1.33),S);let E={at:l,side:c,root:m,height:g,span:_};for(let x=32*Math.floor((l-21)/32);x<=l+21;x+=32)s.has(x)||s.set(x,[]),s.get(x).push(E)}}let a=dA(t,i,n,new z(-.869,.309,-.387),!0);return a.userData.shade=eb(s,e),a}var sp={azimuth:34.38,elevation:2.59,lowSky:[1.15,.945,.764],highSky:[.914,1.012,1.054],deepWater:[.019,.051,.081],shallowWater:[.048,.116,.147],fogNear:[.118,.195,.305],fogFar:[.357,.401,.478],hazeDensity:105e-6,cloudBase:215,cloudThickness:39,marineShade:[.073,.106,.161],marineSun:[.124,.161,.219],sandstone:[.111,.098,.081],straw:[.141,.106,.063],scrub:[.059,.064,.037]},tb={azimuth:17,elevation:15,deepWater:[.002,.073,.131],shallowWater:[.009,.257,.293],fogNear:[.098,.177,.263],fogFar:[.414,.58,.77],hazeDensity:81e-6,cloudBase:863,cloudThickness:122,marineShade:[.066,.118,.181],marineSun:[.117,.179,.244],sandstone:[.061,.063,.065],straw:[.053,.066,.029],scrub:[.027,.049,.017]},nb={azimuth:-66,elevation:18,marineShade:[.078,.119,.192],marineSun:[.124,.183,.263],sandstone:[.166,.152,.136],straw:[.164,.111,.046],scrub:[.047,.062,.025]},Kt=Object.freeze(De?nb:ke?tb:sp),mA=Kt.azimuth*Math.PI/180,ip=Kt.elevation*Math.PI/180,an=new z(Math.sin(mA)*Math.cos(ip),Math.sin(ip),-Math.cos(mA)*Math.cos(ip)),ib=new _n(2,2);function sb(){let e=new Uint8Array(65536),t=1477127;for(let s=0;s<e.length;s++)t=Math.imul(t,1664525)+1013904223>>>0,e[s]=t>>>24;let i=new qs(e,256,256,ko);return i.wrapS=i.wrapT=gi,i.magFilter=jt,i.minFilter=ri,i.generateMipmaps=!0,i.needsUpdate=!0,i}var Ui=sb(),rp=`
 uniform vec3 lightDir;
 uniform sampler2D field;
 uniform float oceanTime;
 uniform sampler2D rocks;
 uniform sampler2D dry;
 ${ke?Ah:""}
 float luma(vec3 x){return dot(x,vec3(.2126,.7152,.0722));}
 float fieldAt(vec2 xy,float lod){
   return textureLod(field,(xy+.5)/256.,max(0.,lod)).r;
 }
 float valueNoise(vec2 p){
   vec2 f=fract(p);
   return fieldAt(floor(p)+f*f*(3.-2.*f),0.);
 }
 vec3 haze(vec3 dir,float optical){
    float facing=max(dot(dir,lightDir),0.);
    float forward=pow(facing,12.);
    vec3 c=mix(vec3(${Kt.fogNear??sp.fogNear}),vec3(${Kt.fogFar??sp.fogFar}),optical);
    ${ke?"c+=forward*mix(vec3(.063,.054,.037),vec3(.184,.117,.094),optical*optical);":"c+=forward*mix(vec3(.081,.042,.013),vec3(.405,.183,.053),optical*optical);"}
    return c;
 }
`;function rb(n,e,t,i){let s=new Mt({uniforms:{pano:{value:ke?n.cloudbank:n.horizon},field:i,inv:{value:e.projectionMatrixInverse},rot:{value:e.matrixWorld},lightDir:{value:an},oceanTime:t},depthWrite:!1,depthTest:!1,toneMapped:!1,vertexShader:`
    uniform mat4 inv;uniform mat4 rot;varying vec3 dir;
    void main(){vec4 ray=inv*vec4(position.xy,1.,1.);dir=mat3(rot)*ray.xyz;gl_Position=vec4(position.xy,1.,1.);}`,fragmentShader:rp+`
    varying vec3 dir;
    uniform sampler2D pano;
    const float EARTH=6371000.;
    const float SEA=${Ds.toFixed(1)};
    vec2 panoUV(float yaw,float pitch){
       float x=.5+yaw/4.4680429;
       float y=(pitch+.06981317)/.55850536;
       return clamp(vec2(x,y),.0004,.9996);
    }
    vec3 cloudLight(vec3 d,float yaw,float pitch,float pixel){
       ${ke?sA:`
       float sunDist=length(d-lightDir);
       float drift=smoothstep(.047,.19,pitch)*oceanTime*.000076;
       vec2 uv=panoUV(yaw+drift,pitch);
       vec3 base=textureLod(pano,uv,max(0.,log2(pixel*916.))).rgb;
       vec3 broad=textureLod(pano,uv,3.7).rgb;
       float lum=luma(base);
       float density=smoothstep(.027,.163,pitch);
       float facing=exp(-sunDist*1.85);
       float gap=.29+.71*smoothstep(.18,.77,lum);
       vec3 sky=max(vec3(.0),base+.29*(base-broad));
       sky*=mix(vec3(${Kt.lowSky}),vec3(${Kt.highSky}),density);
       // Blue skylight illuminates the cloud tops. Thin edges transmit
       // the low sun even when most of the cloud underside stays dark.
       sky+=vec3(.023,.031,.047)*(1.-smoothstep(.041,.37,lum));
       vec2 weather=vec2((yaw+drift)*39.8,pitch*126.);
       float tufts=valueNoise(weather+vec2(2.4,-3.1));
       float wisp=valueNoise(weather*vec2(2.49,2.13)+tufts);
       float fringe=smoothstep(.124,.46,lum)*(1.-smoothstep(.46,.79,lum));
       sky*=1.+(.085+.23*fringe)*(tufts-.5)+.113*(wisp-.5);
       float silver=max(0.,lum-luma(broad))*(1.-smoothstep(.092,.285,pitch));
       sky+=vec3(1.,.46,.13)*silver*(.32+1.55*facing);
       sky*=1.+.72*smoothstep(.48,.97,lum);
       if(pitch<.129){
          // A shallow, cool layer drifts below the high cloud ceiling.
          // The warm, thin edge stays transmissive in front of the sun.
          vec2 pos=vec2(yaw*12.7-oceanTime*.0024,pitch*83.+.17*tufts);
          float layer=.60*valueNoise(pos)+.27*valueNoise(pos*vec2(3.2,2.53)+4.67)+.13*wisp;
          float lowDeck=1.-smoothstep(.012,.066,abs(pitch-.057));
          float bank=smoothstep(.427,.771,layer)*lowDeck;
          float sunlit=1.-smoothstep(.38,.72,layer);
          vec3 cloud=vec3(.184,.223,.275)+vec3(.431,.155,.037)*facing;
          cloud+=vec3(.32,.204,.117)*sunlit;
          sky=mix(sky,cloud,bank*(.72-.43*facing));
          sky+=vec3(.106,.066,.037)*(1.-smoothstep(-.007,.033,pitch));
       }
       float glow=exp(-sunDist*10.4),soft=exp(-sunDist*63.);
       float disk=1.-smoothstep(.0045-pixel,.0049+pixel,sunDist);
       sky+=(.472*glow+1.84*soft)*vec3(1.,.489,.117)*gap;
       sky+=vec3(15.7,10.05,4.27)*disk*gap;
       return sky;
       `}
    }
    // A ray intersects a spherical sea. Wave scales are in metres in world
    // space, so highlights move across the surface and never follow the lens.
    vec3 sea(vec3 d,float yaw,float h,float incidence,float disc,float pixel){
       float range=2.*h/(max(.0001,-incidence)+sqrt(max(disc,0.)));
       range=clamp(range,13.,72000.);
       vec2 p=cameraPosition.xz+d.xz*range;
       float t=oceanTime;
       float slope=sqrt(max(disc,0.));
       float rangeFade=smoothstep(3100.,26700.,range);
       float span=clamp(range*pixel/max(.001,slope),.1,2000.);
       float transverse=log2(max(.001,range*pixel));
       float footprint=mix(transverse,log2(span),.67);
       vec2 wind=mat2(.904,.427,.427,-.904)*p;
       float large=fieldAt(wind*vec2(.0027,.0068)+vec2(.006,.013)*t,max(footprint-8.,log2(span)-7.56));
       float lightGap=smoothstep(.24,.81,fieldAt(wind*vec2(.00091,.00127)+vec2(.0013,.0009)*t+.12*large,footprint-10.));
       float swell=fieldAt(wind*vec2(.012,.029)+vec2(.019,.053)*t,footprint-6.15);
       float foam=fieldAt(wind*vec2(.024,.068)+vec2(.074,.141)*t+1.41*swell,footprint-5.3);
       float chops=fieldAt(wind*vec2(.086,.192)-vec2(.18,.27)*t+foam,footprint-3.68);
       // At grazing angles one vertical pixel may span several wave crests.
       // Integrate the crossing chop over part of that length to stop the
       // distant sun path breaking up as the camera pitches.
       float glintMip=mix(transverse,footprint,.302);
       float shortSea=fieldAt(p*vec2(.108,.081)+vec2(.13,.089)*t+swell,glintMip-3.1);
       vec2 chopUV=mat2(.215,-.119,.119,.215)*p+vec2(-.196,.237)*t;
       float facets=fieldAt(chopUV+.41*foam,glintMip-2.15);
       float ripple=(.59*shortSea+.41*facets-.5)*(1.-.68*rangeFade);
       float wave=.24*foam+.18*chops+.33*swell+.25*large+.47*ripple;
       ${ke?`
       const vec3 deepWater=vec3(${Kt.deepWater}),shallowWater=vec3(${Kt.shallowWater});
       ${rA}
       `:`
       vec2 uv=panoUV(yaw+.027*(swell-.5),clamp(slope+.092+.137*(foam-.5),.038,.386));
       vec3 reflection=textureLod(pano,uv,4.4).rgb;
       vec3 tint=mix(vec3(${Kt.deepWater}),vec3(${Kt.shallowWater}),large);
       vec3 water=tint+min(vec3(.255,.255,.278),reflection)*(.18+.245*(1.-slope));
       water*=(.532+.763*wave+.131*large+.123*ripple)*(.793+.391*lightGap);
       float caps=smoothstep(.748,.90,.48*foam+.52*chops)*(1.-smoothstep(6.,33.,span));
       water+=vec3(.15,.199,.223)*caps;
       float facing=max(0.,dot(normalize(d.xz),normalize(lightDir.xz)));
       float mid=(.027+.165*slope)*(.78+.46*large);
       float spread=exp(-max(0.,1.-facing)/(mid*mid));
       float longPath=exp(-6.8*abs(slope-lightDir.y));
       float glint=pow(max(0.,(wave-.322)*2.55),3.48);
       float windBands=smoothstep(.31,.78,.62*large+.38*foam);
       float sparkle=clamp(.132+1.99*glint+.28*windBands+.27*ripple,0.,4.7);
       float hazeT=1.-exp(-range*.000052);
       water=mix(water,haze(d,hazeT)*vec3(.86,.939,1.01),hazeT*.77);
       water+=vec3(1.,.542,.196)*longPath*(.052*pow(facing,21.)+spread*sparkle*(1.29-.73*rangeFade)*(.79+.4*lightGap));
       return water;
       `}
    }
    void main(){
       vec3 d=normalize(dir);float yaw=atan(d.x,-d.z);float pitch=asin(d.y);
       float pixel=max(.00001,max(length(dFdx(d)),length(dFdy(d))));
       vec3 c=vec3(0.);
       // The water and the shoreline geometry use the same fixed centre
       // of curvature. A changing eye position must not move any shoals.
       float altitude=max(8.,cameraPosition.y-SEA)+dot(cameraPosition.xz,cameraPosition.xz)/(2.*EARTH);
       float incidence=d.y+dot(d.xz,cameraPosition.xz)/EARTH;
       float optical=2.*altitude/EARTH;
       float limb=-sqrt(optical);
       if(incidence>limb-.0019)c=cloudLight(d,yaw,pitch,pixel);
       if(incidence<limb+.0019){
          vec3 ocean=sea(d,yaw,altitude,incidence,incidence*incidence-optical,pixel);
          float marine=smoothstep(limb-.0019,limb+.0019,incidence);
          c=mix(ocean,c,marine);
       }
       gl_FragColor=vec4(c,1.);
    }`}),r=new st(ib,s);return r.renderOrder=-3e3,r.frustumCulled=!1,r.name="\u0421\u043B\u043E\u0438\u0441\u0442\u044B\u0439 \u0444\u0440\u043E\u043D\u0442 \u0438 \u043E\u0442\u043A\u0440\u044B\u0442\u044B\u0439 \u043E\u043A\u0435\u0430\u043D",r}function ob(n){let e=new DataView(n);if(e.getUint32(0)!==1111578929)throw Error("Unknown terrain");let t=e.getUint32(4,!0),i=e.getUint32(8,!0);if(t>4096||i>1024||t*i<1e3||n.byteLength!==12+4*(t+t+i)+2*t*i)throw Error("Invalid terrain");let s=new Float32Array(n,12,t),r=new Float32Array(n,12+t*4,t),o=new Float32Array(n,12+t*8,i),a=new Int16Array(n,12+t*8+i*4,t*i),l=new Float32Array(3*t*i),c=new Uint32Array(6*(i-1)*(t-1)),u=0;for(let d=0;d<t;d++)for(let f=0;f<i;f++){let p=d*i+f;if(l[3*p]=r[d]+o[f],l[3*p+1]=a[p]/32,l[3*p+2]=-s[d],d&&f){let A=p-i-1;c[u++]=A,c[u++]=A+1,c[u++]=p,c[u++]=A,c[u++]=p,c[u++]=p-1}}ke?tA(l,t,i,c):q1(l,s,o);let h=new At;return h.setAttribute("position",new it(l,3)),h.setIndex(new it(c,1)),h.computeVertexNormals(),h.computeBoundingSphere(),h}function ab(n,e,t){let i=new Mt({uniforms:{lightDir:{value:an},oceanTime:e,field:t},side:rt,toneMapped:!1,transparent:!0,forceSinglePass:!0,depthWrite:!1,vertexShader:`
     varying vec3 posW; varying vec2 run;
     void main(){posW=position;run=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:rp+`
     varying vec3 posW; varying vec2 run;
     void main(){
        vec3 delta=posW-cameraPosition;
        float distanceM=length(delta);
        float d=run.x,reach=abs(run.y),island=step(0.,-run.y);
        float t=oceanTime;
        float filterWidth=log2(max(.05,length(fwidth(posW.xz))*.58));
        float wind=valueNoise(posW.xz*.023);
        float churn=fieldAt(posW.xz*.107+vec2(.16,.11)*t+wind,filterWidth-2.94);
        float cap=fieldAt(posW.xz*.235+churn-vec2(.17,.18)*t,filterWidth-1.61);
        float phase=.5+.5*sin(.92*t+wind*5.+posW.z*.036);
        float waveFront=4.+.122*reach*(.54+phase)+5.*(churn-.5);
        float px=clamp(fwidth(d),.45,55.);
        float froth=1.-smoothstep(.2,3.8+1.8*cap+.49*px,abs(d-waveFront));
        float wash=1.-smoothstep(.0,11.+.16*reach+.51*px,abs(d-1.6*wind));
        // A broken second crest reaches the ledges before the first
        // drains back. It reveals blue water between the two lines.
        float returning=abs(d-(10.+.42*reach+4.3*phase-6.*wind));
        float lip=1.-smoothstep(.52,3.8+.28*px,returning);
        float flecks=smoothstep(.22,.82,.59*churn+.41*cap);
        float lace=clamp((.67*froth+.59*wash+.49*lip)*(.22+1.12*flecks),0.,1.);
        float shallows=1.-smoothstep(0.,1.,d/reach);
        vec3 pool=mix(${ke?"vec3(.004,.386,.391)":"vec3(.021,.235,.259)"},vec3(.009,.051,.075),island);
        pool+=vec3(.007,.046,.054)*island*(.5+wind)*flecks;
        ${ke?`
        lace=clamp(1.38*lace+.28*wash*shallows+.175*flecks*shallows,0.,1.);
        vec3 color=mix(pool,vec3(.937,1.094,1.154),lace);
        `:"vec3 color=mix(pool,vec3(.69,.773,.761),lace);"}
        float air=1.-exp(-distanceM*.00013);
        color=mix(color,haze(delta/distanceM,air),air*.68);
        float alpha=((.19+.23*island)*shallows+lace*.54)*(1.-smoothstep(2300.,12100.,distanceM));
        ${ke?"alpha=min(1.,1.43*alpha);":""}
        alpha*=smoothstep(-.19*reach,-.035*reach,d)*(1.-smoothstep(.82*reach,reach,d));
        gl_FragColor=vec4(color,alpha);
     }`}),s=new st(n,i);return s.name="\u041A\u0440\u043E\u043C\u043A\u0430 \u043F\u0440\u0438\u0431\u043E\u044F",s.renderOrder=-2150,s}function cb(n,e,t,i){let s=`float fleck=texture2D(rocks,stoneUV*.0096).g;
              float fleck2=texture2D(dry,posW.xz*.032+posW.y*.007).r;`,r=new Mt({uniforms:{lightDir:{value:an},rocks:{value:n.stone},dry:{value:n.dirt},oceanTime:t,field:i},side:rt,toneMapped:!1,transparent:!0,forceSinglePass:!0,vertexShader:`
    varying vec3 posW; varying vec3 hillN;
    attribute float stack; varying float island;
    ${ke?"attribute vec2 exposureMap;varying vec2 inSun;":""}
    void main(){
      ${ke?"inSun=exposureMap;":""}
      island=stack;posW=position;hillN=normal;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
    }`,fragmentShader:rp+`
    varying vec3 posW;varying vec3 hillN;varying float island;
    ${ke?"varying vec2 inSun;":""}
    void main(){
       vec3 v=posW-cameraPosition;
       float distanceM=length(v);
       vec3 d=v/distanceM;
       float earthDrop=dot(posW.xz,posW.xz)/12742000.;
       float height=posW.y-(${Ds.toFixed(1)})+earthDrop;
       // Tidal channels cut across the first coves. Narrow foam strips break
       // up at the headlands, where small breakers no longer resolve separately.
       float lod=log2(max(.05,length(fwidth(posW))*.59));
       float swell=fieldAt(posW.xz*.067,lod-3.85);
       float terraces=valueNoise(posW.xz*.029+vec2(.67*swell,.2));
       float wash=fieldAt(posW.xz*.193+terraces,lod-2.25);
       float breaker=height<40.?fieldAt(posW.xz*.21+wash+oceanTime*.21,lod-2.18):wash;
       float belt=valueNoise(posW.xz*.0033);
       float outer=smoothstep(3560.,12600.,-posW.z)*(1.-island);
       float worn=height-((swell-.46)*3.1+(terraces-.5)*5.1)*(1.-.69*island)-belt*outer*5.8;
       // Shallow shelves and breakers gradually disappear in sea spray.
       // Fade over the pixel footprint so the bays do not form hard steps.
       float stepM=fwidth(height);
       float shoreWidth=clamp(.46*stepM+distanceM*.00075,.6,19.)*(1.-.58*island);
       float coverage=smoothstep(-shoreWidth,1.47*shoreWidth,worn+breaker);
       if(coverage<=.001)discard;
       vec3 n=normalize(hillN);
       float slope=smoothstep(.68,.976,n.y);
       vec3 windCut=normalize(n+vec3(.132*(swell-.5),.09*(terraces-.5),.124*(wash-.4)));
       float lit=smoothstep(-.08,.67,dot(windCut,lightDir));
       vec2 stoneUV=${ke?"vec2(.954*posW.x-.30*posW.z+.09*posW.y,.98*posW.y-.104*posW.x-.14*posW.z)":"vec2(posW.z*.82+posW.x*.57,posW.y*.86+.09*posW.x+.14*posW.z)"};
       float seams=fieldAt(stoneUV*vec2(.024,.131)+.43*terraces,lod-2.85);
       ${ke?"":s}
       float rosette=valueNoise(posW.xz*.011+posW.y*.004);
       if(island>.5){
          ${ke?s:""}
          // On the last bend a metre of rock covers several pixels. Carry
          // the cliff scan and its fractures down every face, including
          // the vertical side of the light station's granite shelf.
          vec3 weight=n*n;
          weight*=weight;
          weight/=max(.0001,dot(weight,vec3(1.)));
          mat2 beds=mat2(.0233,.0058,-.0058,.0233);
          vec3 stone=texture2D(rocks,beds*posW.zy).rgb*weight.x
                    +texture2D(rocks,beds*posW.xz).rgb*weight.y
                    +texture2D(rocks,beds*posW.xy).rgb*weight.z;
          float aggregate=clamp(7.5*(stone.g-.141)+4.8*(fleck2-.153),-.69,1.27);
          float relief=.61*seams+.96*aggregate+.29*wash;
          vec3 U=dFdx(posW),V=dFdy(posW);
          vec3 xAxis=cross(V,n),yAxis=cross(n,U);
          float det=dot(U,xAxis);
          vec3 gradient=sign(det)*(dFdx(relief)*xAxis+dFdy(relief)*yAxis);
          vec3 facet=normalize(n-gradient/max(.0001,sqrt(det*det+dot(gradient,gradient))));
          float sun=smoothstep(-.075,.65,dot(facet,lightDir));
          float block=valueNoise(stoneUV*vec2(.056,.026)+.29*seams);
          float cut=smoothstep(.22,.88,.52*block+.31*seams+.59*fleck+.22*aggregate);
          float film=1.-smoothstep(.4,6.+4.*terraces,height-aggregate);
          vec3 reef=mix(vec3(.036,.039,.037),vec3(.182,.155,.122),cut);
          vec3 sky=mix(vec3(.43,.58,.78),vec3(.89,.97,1.06),smoothstep(.07,.97,facet.y));
          reef*=sky+sun*vec3(1.85,.99,.33);
          reef*=(.81+.21*slope+.23*rosette)*(1.+.82*aggregate)*(1.-.49*film);
          // Spray reaches higher in gullies. Sharpen the contact edge at
          // close range while preserving a thin distant line of breakers.
          float ebb=.5+.5*sin(oceanTime*1.44+terraces*4.2+posW.z*.14);
          float splash=smoothstep(.22,.85,.58*breaker+.42*wash);
          float spray=.14+(.76+2.6*ebb)*splash-.76*aggregate;
          float blur=clamp(.65*stepM,.23,5.1);
          float foam=1.-smoothstep(spray-blur,spray+blur,worn);
          reef=mix(reef,vec3(.594,.709,.743),foam*(.28+.61*splash));
          float air=1.-exp(-distanceM*.000052);
          vec3 veil=mix(vec3(.109,.192,.286),vec3(.208,.248,.322),air);
          gl_FragColor=vec4(mix(reef,veil,air),coverage);
          return;
       }
       ${ke?`
       const vec3 basalt=vec3(${Kt.sandstone}),forest=vec3(${Kt.scrub});
       const float cloudBase=${Kt.cloudBase.toFixed(1)},cloudDepth=${Kt.cloudThickness.toFixed(1)};
       const float hazeDensity=${Kt.hazeDensity};
       ${aA}
       `:`
       // Gullies fill with dark scrub, leaving the serrated ribs of the
       // headland exposed to long, low patches of direct light.
       float folds=.52*rosette+.32*terraces+.16*swell;
       float shelter=smoothstep(.24,.76,.53*folds+.47*belt);
       float cover=smoothstep(.23,.89,.73*slope+.65*shelter+.13*folds-.21*seams);
       vec3 rock=vec3(${Kt.sandstone})*(.39+fleck*2.08+.54*seams);
       vec3 chaparral=vec3(${Kt.scrub})*(.24+.56*folds+1.09*fleck2);
       vec3 c=mix(rock,chaparral,cover);
       float clearSky=.36+.64*smoothstep(.19,.81,1.-shelter+.32*(folds-.5));
       c*=mix(vec3(.39,.553,.93),vec3(2.28,1.53,.945),lit*clearSky);
       c*=.81+.38*smoothstep(.28,.65,folds);
       float foam=1.-smoothstep(-1.5,2.7+4.4*rosette+3.1*breaker,worn);
       c*=mix(.91+.42*swell,.73+.52*wash,1.-slope);
       c=mix(c,vec3(.41,.534,.553),foam*(.16+.42*breaker));
       float air=1.-exp(-distanceM*${Kt.hazeDensity}-.078*(1.-exp(-distanceM*.0034)));
       // A layer of marine stratus sits across the successive headlands.
       // In the gullies the top is lit, while the underside receives cooler
       // light from the ocean. The height is shared across the whole bay.
       float billows=valueNoise(vec2(posW.z*.0036+posW.x*.0021+oceanTime*.00093,height*.012+rosette*.35));
       float mist=height-${Kt.cloudBase.toFixed(1)}-32.*(belt-.5)-19.*(billows-.5);
       float thickness=${Kt.cloudThickness.toFixed(1)}*(.66+.78*billows)+.48*min(36.,stepM);
       float layer=(1.-smoothstep(2.,thickness,abs(mist)))*smoothstep(460.,1720.,distanceM);
       float pockets=smoothstep(.22,.74,.61*billows+.27*belt+.12*rosette);
       float spray=(1.-smoothstep(8.,96.,height))*smoothstep(550.,3170.,distanceM);
       float phase=pow(max(dot(d,lightDir),0.),11.);
       vec3 scatter=haze(d,air)*vec3(.78,.89,1.0);
       c=mix(c,scatter,air+(1.-air)*(.11+.18*billows)*spray);
       vec3 plume=mix(vec3(.152,.192,.25),vec3(.394,.423,.451),smoothstep(-.62,.45,mist/thickness));
       plume+=phase*vec3(.247,.108,.031);
       c=mix(c,plume,layer*(.11+.53*pockets)*(1.-air*air));
       c+=vec3(.041,.024,.01)*phase*smoothstep(1400.,6800.,distanceM);
       gl_FragColor=vec4(c,coverage);
       `}
    }`}),o=ob(e),a=new DataView(e).getUint32(8,!0),{reefs:l,breakers:c}=J1(o,a,ke);ke&&(o.setAttribute("exposureMap",nA(o,a,an)),l.setAttribute("exposureMap",new it(new Uint8Array(l.attributes.position.count*2),2,!0))),o.setAttribute("stack",new it(new Uint8Array(o.attributes.position.count),1)),l.setAttribute("stack",new it(new Uint8Array(l.attributes.position.count).fill(1),1));let u=new st(o,r),h=new st(l,r);u.name="\u0414\u0432\u0430\u0434\u0446\u0430\u0442\u044C \u0447\u0435\u0442\u044B\u0440\u0435 \u043A\u0438\u043B\u043E\u043C\u0435\u0442\u0440\u0430 \u0431\u0435\u0440\u0435\u0433\u0430 \u2022 Blender",u.renderOrder=-2e3,h.name="\u0421\u043A\u0430\u043B\u044C\u043D\u044B\u0435 \u043E\u0441\u0442\u0430\u043D\u0446\u044B",h.renderOrder=-1900;let d=[ab(c,t,i),u,h];if(ke){let f=new st(iA(o,a),new Mt({side:rt,transparent:!0,forceSinglePass:!0,toneMapped:!1,vertexColors:!0,vertexShader:`
        varying vec3 facade;
        void main(){
          float air=1.-exp(-.000105*distance(position,cameraPosition));
          facade=mix(color,vec3(.16,.231,.318),air);
          gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
        }`,fragmentShader:"varying vec3 facade;void main(){gl_FragColor=vec4(facade,1.);}"}));f.name="\u0411\u0435\u043B\u044B\u0435 \u0434\u043E\u043C\u0430 \u043D\u0430 \u0442\u0435\u0440\u0440\u0430\u0441\u0430\u0445",f.renderOrder=-1890,d.push(f)}return d}function gA(n,e){let t=new ws,i=new sn,s={value:0},r={value:Ui};return De?t.add(...fA(n,i,an,r)):t.add(rb(n,i,s,r),...cb(n,e,s,r),$1(s,an),eA(s,an)),(o,a,l)=>{s.value=l,i.position.copy(a.position),i.quaternion.copy(a.quaternion),i.fov=a.fov,i.aspect=a.aspect,i.near=7,i.far=54e3,i.updateProjectionMatrix(),i.updateMatrixWorld(!0),o.render(t,i)}}async function op(n,e=()=>{},t=()=>{}){let i=new Tr,s={},r=0,o=async([c,u])=>{let h,d=c==="horizon"||c==="cloudbank"||c==="massif"||c==="western",f=c==="veg"||c==="laurel"||c==="needles"||c==="treeline";h=await i.loadAsync(u),h.colorSpace=c.endsWith("N")?Pi:Xt,h.anisotropy=d?2:8,h.wrapS=h.wrapT=d||f?Qn:gi,s[c]=h,e(++r,a.length,u)},a=Object.entries(n).filter(([c])=>c==="massif"||c==="western"||c==="limestone"||c==="needles"||c==="treeline"?De:c==="cloudbank"||c==="laurel"?ke:c==="horizon"?!ke&&!De:c==="bank"||c==="bankN"||c==="pebble"?!De:!0);t(a.map(c=>c[1]));let l=6;for(let c=0;c<a.length;c+=l)await Promise.all(a.slice(c,c+l).map(o));return s}function AA(n,e,t,i){let s=De?{key:[16766615,7.82],bounce:[16768423,.54],rim:[12836863,.81],sky:[12770559,11575412,2.38],fog:[8560324,915e-6]}:ke?{key:[16770758,7.7],bounce:[14998986,.43],rim:[14215423,.72],sky:[12179440,7631443,2.45],fog:[8957902,.00124]}:{key:[16760445,9.45],bounce:[16766383,.72],rim:[12377343,.74],sky:[13689855,13935743,2.23],fog:[7835563,.00105]},r=new Ts(...s.key);r.castShadow=!0;let o=(n.domElement.clientHeight||globalThis.innerHeight||720)<560?1024:2048;r.shadow.mapSize.set(o,o),Object.assign(r.shadow.camera,{left:-21,right:21,top:12,bottom:-12,near:.5,far:146}),r.shadow.camera.updateProjectionMatrix(),r.shadow.bias=-108e-6,r.shadow.normalBias=.0095,r.shadow.radius=1.24,e.add(r,r.target);let a=new Ts(...s.bounce);a.position.set(-5.3,2.2,6.1);let l=new Ts(...s.rim);l.position.set(-4.4,2.1,-3.3);let c=new ja(...s.sky);e.add(a,l,c),e.fog=new Ua(...s.fog);let u=new z(an.z,0,-an.x).normalize(),h=new z().crossVectors(an,u);function d(f){let p=r.target.position.copy(f),{camera:A,mapSize:m}=r.shadow,g=(A.right-A.left)/m.x,w=(A.top-A.bottom)/m.y,y=f.dot(u),v=f.dot(h);p.addScaledVector(u,Math.round(y/g)*g-y),p.addScaledVector(h,Math.round(v/w)*w-v),r.position.copy(p).addScaledVector(an,65)}return d(new z),{sun:r,hemi:c,aim:d}}var lb=`
varying vec3 loc;
uniform vec3 coastKey;
float weather(vec3 w){
 // Broad gaps between clouds, stretched along the direction of the sun.
 float x=dot(w.xz,vec2(.825,.565));
 float y=dot(w.xz,vec2(.565,-.825))*.32-w.y*1.14;
 float s=x*.81-y*.55+5.8;
 float g=.48*sin(s*.157+1.3)+.36*sin(y*.164+x*.027-1.22)
        +.19*sin(x*.057+y*.295+.59)+.13*sin(x*.225-y*.735+1.1)+.09*sin(x*.74-y*.45);
 return ${De?"mix(.48,1.12,smoothstep(-.36,.41,g))":ke?"mix(.19,1.08,smoothstep(-.237,.495,g))":"mix(.22,1.18,smoothstep(-.285,.465,g))"};
}
`,ub=gt.lights_fragment_begin.replace(/(getDirectionalLightInfo\([^\n]*[\s\S]*?)(RE_Direct\()/,`$1
  #if UNROLLED_LOOP_INDEX == 0
    sunPass=clamp(directLight.color.r/max(.001,directionalLight.color.r),0.,1.);
    directLight.color*=exposurePool;
  #endif
  $2`),hb=n=>`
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
   float weave=fringe*fringe*fringe*edgeLight*mix(.32,.85,dye)*(.19+.81*sunPass)*exposurePool;
   reflectedLight.indirectSpecular*=.68+.32*dye;
   `:`
   float edgeLight=smoothstep(-.33,.42,dot(normal,toKey));
   float weave=pow(fringe,1.62)*edgeLight*(.19+.81*sunPass)*exposurePool;
   `}
   reflectedLight.indirectSpecular+=vec3(.76,.349,.112)*weave*(.36+.64*backlight);
 }
`,db=`
 {
   float toward=max(0.,dot(-normalize(vViewPosition),mat3(viewMatrix)*coastKey));
   float amber=toward*toward*toward*sunPass*exposurePool;
   reflectedLight.indirectDiffuse+=diffuseColor.rgb*vec3(.50,.296,.091)*amber;
 }
`,fb=`
 {
   vec3 eyeRay=normalize(vViewPosition);
   vec3 r=inverseTransformDirection(reflect(-eyeRay,normal),viewMatrix);
   float fresnel=1.-clamp(dot(normal,eyeRay),0.,1.);
   float spec=.035+.47*pow(fresnel,4.);
   vec3 sky=mix(vec3(.055,.042,.032),vec3(.265,.385,.555),smoothstep(-.18,.54,r.y));
   sky+=vec3(1.09,.539,.186)*pow(max(0.,dot(r,coastKey)),22.)*exposurePool*sunPass;
   reflectedLight.indirectSpecular+=sky*spec;
 }
`,pb=`
 #include <project_vertex>
 vec4 location=vec4(transformed,1.);
 #ifdef USE_INSTANCING
   location=instanceMatrix*location;
 #endif
 loc=(modelMatrix*location).xyz;
`,mb=`
 {
   vec3 path=loc-cameraPosition;
   float rangeM=max(.001,length(path));
   vec3 ray=path/rangeM;
   float exposed=smoothstep(17.,94.,rangeM);
   float inlet=1.-smoothstep(-.28,.19,ray.y);
   float vapour=${De?"(.061*exposed+.214*smoothstep(76.,361.,rangeM))":"(.113*exposed+.414*smoothstep(58.,296.,rangeM))"}*(.90+.23*inlet);
   float sunward=max(0.,dot(ray,coastKey));
   float spray=sunward*sunward*sunward;
   vec3 air=mix(vec3(${Kt.marineShade}),vec3(${Kt.marineSun}),inlet);
   air+=vec3(.069,.031,.009)*spray*spray;
   reflectedLight.directDiffuse*=mix(vec3(1.),vec3(.71,.81,.94),exposed)*(1.-vapour);
   reflectedLight.directSpecular*=1.-.91*exposed;
   reflectedLight.indirectDiffuse=mix(reflectedLight.indirectDiffuse,air,vapour);
 }
`;function Ct(n,e="generic",t={},i="",s="",r=""){let o=["suit","trim","head"].includes(e),a=["oats","grass","coastal_scrub"].includes(e),l=e==="head"&&n.name==="Matte pine shell",c=["dust","grass","boulders","cypress","bark","coastal_scrub","sandstone","talus","fronds","lava"].includes(e);return n.customProgramCacheKey=()=>l?"shell":e,n.onBeforeCompile=u=>{let h=ke&&e==="road",d=De&&e==="dust",f=ke&&e==="dust",p=h?t1:d?np:f?Ah:"";u.uniforms.coastKey={value:an};for(let[A,m]of Object.entries(t))p+="uniform sampler2D "+A+`;
`,u.uniforms[A]={value:m};u.vertexShader=`varying vec3 loc;
`+u.vertexShader.replace("#include <project_vertex>",pb),u.fragmentShader=lb+p+u.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
`+i).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
`+s).replace("#include <lights_fragment_begin>",`
    float exposurePool=weather(loc);
    float sunPass=1.;
    ${ub}
   `).replace("#include <aomap_fragment>",`
    #include <aomap_fragment>
    ${r}
    ${o?hb(e==="suit"):a?db:""}
    ${l?fb:""}
    ${c?mb:""}
   `),f&&(u.fragmentShader=u.fragmentShader.replace("#include <fog_fragment>",oA)),d&&(u.vertexShader=`attribute float pineShadow; varying float treeShade;
`+u.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
 treeShade=pineShadow;`),u.fragmentShader=`varying float treeShade;
`+u.fragmentShader.replace("#include <fog_fragment>",`
   #include <fog_fragment>
   float valleyMix=smoothstep(119.,309.,toHill);
   if(valleyMix>.001){
      vec3 n=normalize(inverseTransformDirection(normal,viewMatrix));
      vec3 bank=passSlope(loc,n,coastKey,toHill,soilField,stone,soil);
      gl_FragColor.rgb=mix(gl_FragColor.rgb,bank,valleyMix);
   }
   gl_FragColor.rgb*=1.-treeShade*vec3(.846,.728,.532)*(1.-smoothstep(281.,431.,toHill));
 `)),(o||e==="board")&&(u.fragmentShader=u.fragmentShader.replace("#include <opaque_fragment>",`#include <opaque_fragment>
 gl_FragColor.a=0.;`)),h&&(u.fragmentShader=u.fragmentShader.replace("#include <opaque_fragment>",`#include <opaque_fragment>
 gl_FragColor.a=1.-.18*wetRoad;`))},n}function xA(n){let e=(l,c={})=>new Rt({color:l,...c}),t=Ct(e(14405041,{map:n.dirt,roughness:.94,side:rt,vertexColors:!0}),"dust",{stone:De?n.limestone??n.stone:n.stone,soil:n.soil,stoneN:n.stoneN,soilField:Ui},`
   // Blend independent rock projections on all three planes. The large
   // coastal cliffs run at every angle to the road, including vertical.
   vec3 sx=dFdx(loc),sy=dFdy(loc);
   float footprint=sqrt(max(dot(sx,sx),dot(sy,sy)));
   float toHill=distance(cameraPosition,loc);
   float inland=${De?"smoothstep(7.5,23.,abs(vMapUv.x))":"smoothstep(4.6,13.7,-vMapUv.x)"}*smoothstep(11.,42.,toHill);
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
   ${De?"detail*=vec3(.449,.466,.517);":""}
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
   vec3 scrub=vec3(${Kt.scrub})*(.60+.80*brush);
   vec3 straw=vec3(${Kt.straw})*(.68+.64*swale);
   vec3 beds=vec3(${Kt.sandstone})*(.63+.74*bed);
   beds+=clamp(detail-vec3(.161,.143,.127),vec3(-.07),vec3(.086))*(.21+.34*micro);
   vec3 highland=mix(mix(straw,scrub,cover),beds,rockWall);
   highland*=(.83+.28*brush)*(1.+chips*(.23+.46*micro));
   if(loc.y<${De?"-954.0":Ds.toFixed(1)})discard;
   ${De?`
   // Blonde grass has a cooler, thinner cover on exposed limestone.
   // Keep the rock outcrops in the same orientation as the high ridges.
   float coverEdge=.36*bed+.46*brush+.18*swale+.083*chips;
   float cliff=1.-smoothstep(.52,.868,cliffN.y);
   float outcrop=smoothstep(.287,.664,.64*cliff+.42*coverEdge+.097*chips);
   vec3 chalk=detail*vec3(.758,.880,1.113)*(.46+3.19*veins);
   float strataLight=smoothstep(.18,.787,.38*brush+.43*bed+.19*swale+.126*chips);
   chalk*=.60+.56*strataLight;
   vec3 grass=diffuseColor.rgb*mix(vec3(.74,.87,1.37),vec3(.98,.992,1.12),smoothstep(.19,.79,coverEdge));
   grass*=.615+1.23*patches;
   grass=mix(grass,vec3(.085,.088,.034)*(.57+.82*brush),.47*cover*smoothstep(.11,.43,swale));
   diffuseColor.rgb=mix(grass,chalk,outcrop);
   highland=mix(highland,grass,.52*(1.-outcrop));
   highland=mix(highland,chalk,.71*outcrop);
   highland*=.53+.54*strataLight+.17*brush;
   `:ke?`
   // Rain leaves blue-black basalt in the runnels. Moss gathers on the
   // shelves either side, with a warmer edge where the rock begins to dry.
   float watercourse=smoothstep(.31,.77,.71*swale+.19*bed+.10*brush);
   float moss=smoothstep(.20,.58,.47*brush+.51*swale+.52*patches-.39*onSlope+.18*bed);
   float fern=smoothstep(.38,.81,.56*brush+.34*bed+.21*swale);
   vec3 basalt=vec3(.043,.047,.052)*(.66+1.84*veins+.12*bed);
   basalt*=1.+(.74*micro+.24)*chips;
   basalt*=1.-.49*watercourse;
   vec3 heath=mix(vec3(.026,.045,.009),vec3(.102,.13,.021),fern)*(1.+chips*.81);
   vec3 mulch=mix(vec3(.076,.058,.035),vec3(.033,.039,.022),watercourse);
   mulch*=.48+2.35*grit.g+1.2*detail.g;
   diffuseColor.rgb=mix(mix(mulch,basalt,smoothstep(.04,.63,onSlope)),heath,moss);
   highland=mix(highland,heath,.49*moss);
   highland*=.80+.35*bed+.16*fern;
   `:`
   vec3 feldspar=detail*vec3(1.14,.984,.89)*(.69+1.44*veins);
   diffuseColor.rgb=mix(diffuseColor.rgb,feldspar,.91*onSlope);
   diffuseColor.rgb*=.64+1.04*patches;
   diffuseColor.rgb*=mix(vec3(1.),mix(vec3(.64,.81,.87),vec3(1.04,.98,.91),
                           smoothstep(.074,.236,patches+.31*veins)),hill);
   `}
  `,`
   vec3 dmap=texture2D(stoneN,st).rgb*2.-1.;
   // A screen-space derivative of a high-contrast rock chip can otherwise
   // turn a single pixel towards the low sun. Resolve only the broad relief
   // at a distance, and bound the local normal on grazing surfaces.
   float bump=.55*swale+.152*bed+.048*brush+.024*chips*micro;
   vec3 dx=-dFdx(vViewPosition),dy=-dFdy(vViewPosition);
   vec3 r1=cross(dy,normal),r2=cross(normal,dx);
   float det=dot(dx,r1);
   vec3 slopeBump=sign(det)*(dFdx(bump)*r1+dFdy(bump)*r2);
   float norm=sqrt(det*det+8.8*dot(slopeBump,slopeBump));
   normal=normalize(normal-slopeBump*inland*(.32+.68*micro)/max(.00001,norm));
   normal=normalize(normal+mat3(viewMatrix)*vec3(dmap.x,0.,dmap.y)*(.094+.28*micro)*(1.-inland));
   diffuseColor.rgb=mix(diffuseColor.rgb,highland,inland);
   ${ke?"roughnessFactor=mix(.81,.344,(1.-moss)*watercourse*micro);":""}
  `,`
   // A warm wash reaches the bare ledges. Between them only broad,
   // cool skylight remains visible on the shaded face of the mountain.
   float shelter=smoothstep(.19,.82,.59*swale+.41*(1.-bed));
   float openLight=mix(.87,.41,shelter)*(1.-.35*hill);
   reflectedLight.directDiffuse*=mix(vec3(1.),openLight*vec3(.92,.97,1.),inland);
   reflectedLight.directSpecular*=${ke?".79":".37"}*(1.-.96*inland);
   reflectedLight.indirectDiffuse*=mix(vec3(1.),vec3(.74,.87,1.08),inland);
   ${De?`
   float wallShadow=1.-.39*(1.-strataLight)*outcrop;
   reflectedLight.directDiffuse*=wallShadow*mix(vec3(1.),vec3(.816,.926,1.052),outcrop);
   reflectedLight.indirectDiffuse*=mix(vec3(1.),vec3(.73,.827,.952),outcrop);
   `:""}
  `),i=Ct(e(16777215,{roughness:.85,map:n.asphalt,normalMap:n.roadN,normalScale:new Je(.76,.76)}),"road",{smoothTex:n.clean,overlay:n.aero,grainMap:Ui},`
  vec2 tuv=vMapUv;
  float roadX=tuv.x;
  vec3 smoothBits=texture2D(smoothTex,tuv*1.17).rgb;
  vec3 overlayBits=texture2D(overlay,tuv*.076+vec2(.375,.1)).rgb;
  float crack=texture2D(overlay,vec2(tuv.x*.126+tuv.y*.022,tuv.y*.099)).r;
  float roadDirt=smoothstep(.074,.21,overlayBits.r)*.15;
  float gray=dot(diffuseColor.rgb,vec3(.25,.65,.1));
  float chip=mix(.40,1.,smoothstep(.024,.077,crack));
  float lane=abs(abs(roadX*3.48)-1.81);
  float polished=1.-smoothstep(.075,.49,abs(lane-.76+.042*sin(tuv.y*.64)));
  float streak=texture2D(smoothTex,tuv*vec2(.55,.042)).g;
  float smallspot=texture2D(overlay,tuv*.036).r;
  float micro=texture2D(smoothTex,tuv*1.94).g;
  float spots=smoothstep(.078,.158,smallspot);
  // Fine, unmoving aggregate, larger patches of repair and two darker
  // wheel paths per lane. The dry grit breaks up the sun's reflection.
  float grit=.43*(gray-.137)+.89*(smoothBits.r-.061)+.5*(micro-.061);
  float aggregate=texture2D(grainMap,tuv*1.91).r-.5;
  float repairs=texture2D(grainMap,tuv*vec2(.055,.014)).r;
  float mottling=texture2D(grainMap,tuv*vec2(.008,.0038)).r;
  float roadLuma=clamp(.102+1.23*grit+.39*(streak-.062)+.049*aggregate,.028,.214);
  diffuseColor.rgb=vec3(1.015,1.,.993)*roadLuma*(.80+overlayBits.r*.84+roadDirt*.46)
                   *chip*(1.015-.123*polished)*(.90+.135*spots);
  diffuseColor.rgb*=.91+.15*mottling+.055*repairs;
  float shoulder=smoothstep(3.12,3.8,abs(roadX*3.48));
  diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(1.46,1.31,1.12),shoulder);
  // Worn road marking pigment follows the same fine aggregate as the surface.
  float ax=abs(roadX*3.48);
  float oldSeam=abs(roadX*3.48+1.6-.41*sin(.58*tuv.y+1.)-.31*sin(1.85*tuv.y)-.17*sin(6.6*tuv.y)-.028*sin(44.*tuv.y)-.014*sin(81.*tuv.y));
  float width=max(.015,1.7*fwidth(oldSeam));float seam=(1.-smoothstep(.0,width,oldSeam))*(.016/width);
  diffuseColor.rgb*=1.-seam*.53*smoothstep(-.27,.20,sin(.41*tuv.y+1.1));
  float arc=abs(roadX*3.48-.94-.93*sin(tuv.y*1.+.8)-.051*sin(4.3*tuv.y));
  float arc2=abs(arc-.116);
  diffuseColor.rgb*=1.-.16*smoothstep(-.2,.7,sin(.66*tuv.y))*(1.-smoothstep(.006,.052+fwidth(arc),arc2));
  
  float station=tuv.y*3.48;
  float across=roadX*3.48;
  // Fine grit chips the paint. Narrow tar seals and construction joints
  // stay in road coordinates, so the marks never skate under the wheels.
  float tar=abs(across+.31+.034*(repairs-.5)+.055*sin(.51*station)+.071*sin(.19*station));
  float mended=1.-smoothstep(.004,.012+fwidth(across),tar);
  float joints=mended*smoothstep(.35,.68,mottling)*clamp(.016/max(.003,fwidth(across)),0.,1.);
  diffuseColor.rgb*=1.-.53*joints;
  float bandDist=${ke||De?"ax-.052":"abs(ax-.104)-.05"};
   float boundary=${De?"abs(ax-3.439)-.055":"abs(ax-3.316)-.048"};
  float e=max(fwidth(ax)*.59,.001);
  float pigmentNoise=clamp(.085*grit+.009*(repairs-.5)+.009*aggregate,-.011,.012);
  float mask=(1.-smoothstep(-e,e,min(bandDist,boundary)-pigmentNoise))*min(1.,.102/e);
  ${ke||De?`
  float stroke=abs(mod(station+.52,5.75)-2.875);
  float fw=max(.003,fwidth(station)*.6);
  float dash=mix(1.-smoothstep(.914-fw,.914+fw,stroke-pigmentNoise),.318,smoothstep(.47,2.7,fw));
   mask*=${De?"ax<1.?dash*(.315+.39*smoothstep(.25,.68,mottling)):.743+.179*smoothstep(.46,.79,mottling)":"ax<1.?dash:(.11+.32*smoothstep(.45,.72,mottling))"};
  vec3 lineColor=vec3(.75,.742,.695);
  `:`
  vec3 lineColor=mix(vec3(.683,.408,.092),vec3(.69,.672,.61),step(1.,ax));
  `}
  float speck=clamp(.18+.64*repairs+1.5*grit+.52*aggregate,.0,1.);
  float ink=clamp(.46+gray*1.84+smoothBits.r*.49-2.*max(.0,.109-crack)+.29*speck,.21,1.);
  float worn=.72+.27*smoothstep(.035,.48,speck+.26*mottling-.14);
  diffuseColor.rgb=mix(diffuseColor.rgb,lineColor*ink,mask*.84*chip*worn);
  ${ke?`
  // Uneven drying is strongest between the tyre tracks. Standing water
  // survives along the cliff and on the six mineral runoff channels.
  float damp=dampRoad(station,across);
  float wetRoad=smoothstep(.038,.84,damp*(.76+.41*mottling+.18*repairs)
              +.095*(repairs-.5)+.062*aggregate-.062*polished);
  wetRoad=clamp(wetRoad+.26*damp+.038,0.,1.);
  diffuseColor.rgb*=mix(vec3(.76,.795,.809),vec3(.31,.348,.372),wetRoad);
  `:""}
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
  roughnessFactor=clamp(roughnessFactor-.072*polished-.043*mask-.53*grit-.24*joints,.52,.94);
  ${ke?`
  roughnessFactor=mix(roughnessFactor*.84,clamp(.248+.13*aggregate+.069*repairs,.215,.47),wetRoad);
  normal=normalize(mix(normal,nonPerturbedNormal,.57*wetRoad));
  `:""}
  `,`
  reflectedLight.indirectSpecular*=.40;
  reflectedLight.directSpecular*=clamp(.72+3.1*grit+.14*polished+.16*repairs,.28,1.08)*chip;
  ${ke?`
  vec3 skyRay=inverseTransformDirection(reflect(-normalize(vViewPosition),normal),viewMatrix);
  float sheen=pow(max(0.,1.-dot(normal,normalize(vViewPosition))),3.5);
  vec3 skyDome=mix(vec3(.082,.109,.117),vec3(.29,.446,.575),smoothstep(.028,.72,skyRay.y));
  reflectedLight.indirectSpecular+=skyDome*(.027+.165*sheen)*(.077+wetRoad)*(.45+.44*exposurePool);
  reflectedLight.directSpecular*=.54+.43*wetRoad;
  `:""}
  `),s=Ct(e(8881539,{metalness:.73,roughness:.36,side:rt}),"metal",{grime:n.aero},`
   float spots=texture2D(grime,loc.zy*.17).r;
   diffuseColor.rgb*=.72+min(.77,spots*1.73);`,"",`
   vec3 eyeRay=normalize(vViewPosition);
   vec3 r=inverseTransformDirection(reflect(-eyeRay,normal),viewMatrix);
   float stripe=exp(-abs(r.y)*10.);
   float flash=pow(max(0.,dot(r,coastKey)),26.);
   vec3 zinc=mix(vec3(.025,.021,.017),vec3(.106,.152,.213),smoothstep(-.15,.22,r.y));
   zinc+=vec3(.135,.095,.075)*stripe+vec3(.49,.247,.081)*flash*sunPass*exposurePool;
   reflectedLight.indirectSpecular+=zinc*(.67+spots);
   reflectedLight.directSpecular*=.64;
  `),r=Ct(e(6711138,{metalness:.4,roughness:.64})),o=Ct(e(ke?7305075:De?15592679:12103589,{map:De?n.limestone:n.stone,normalMap:n.stoneN,normalScale:new Je(.64,.64),roughness:ke?.7:.97,vertexColors:!0}),"boulders"),a=Ct(e(16777215,{map:n.veg,roughness:1,alphaTest:.57,alphaToCoverage:!0,side:rt,vertexColors:!0}),"grass",{},"",`
  normal=normalize(mix(normal,mat3(viewMatrix)*vec3(0.,1.,0.),.65));
 `,`
  reflectedLight.directDiffuse*=.54;reflectedLight.directSpecular*=.051;
  reflectedLight.indirectSpecular*=.045;
  reflectedLight.directDiffuse+=diffuseColor.rgb*vec3(.064,.037,.016)*exposurePool;
 `);return{dirt:t,asphalt:i,metal:s,post:r,rock:o,veg:a,stud:Ct(e(14788167,{roughness:.43})),bolt:Ct(e(8223347,{roughness:.41,metalness:.54}))}}function gb(n){let{position:e,normal:t}=n.attributes,i=n.index.array,s=e.count,r=new Float32Array(s),o=new Uint16Array(s),a=new Float32Array(s),l=(c,u)=>{let h=e.getX(c)-e.getX(u),d=e.getY(c)-e.getY(u),f=e.getZ(c)-e.getZ(u),p=(h*t.getX(c)+d*t.getY(c)+f*t.getZ(c))/Math.sqrt(h*h+d*d+f*f+1e-8);r[c]+=ie(p,-.45,.45),o[c]++};for(let c=0;c<i.length;c+=3){let u=i[c],h=i[c+1],d=i[c+2];l(u,h),l(u,d),l(h,u),l(h,d),l(d,u),l(d,h)}for(let c=0;c<s;c++)r[c]/=o[c]||1;for(let c=0;c<i.length;c+=3){let u=i[c],h=i[c+1],d=i[c+2];a[u]+=r[h]+r[d],a[h]+=r[u]+r[d],a[d]+=r[u]+r[h]}for(let c=0;c<s;c++)a[c]=.45*r[c]+.55*a[c]/(o[c]||1);return a}var{abs:vA,sin:yA}=Math;function Ab(n,e){let{position:t,color:i}=n.attributes;if(!i||!n.index)return;let s=gb(n);for(let r=0;r<t.count;r++){let o=t.getX(r),a=t.getY(r),l=t.getZ(r),c=vA(o),u=U(.004,.139,s[r]),h=1-U(-.107,.023,s[r]),d=1,f=1,p=1;if(e==="Charcoal denim"){let A=1-U(.027,.168,vA(a-.51)),m=1-U(.091,.236,a),g=U(.59,.83,a)*(1-U(.89,1.016,a)),w=yA(79*a+17*c+13*l+.66*yA(27*c+34*a)),y=.27*A+.22*m+g*(.19+.075*w)+.38*u,v=(1-.31*h)*(1-.18*U(.873,.986,a));d=v*(1.07+y*1.25),f=v*(1.12+y*1.02),p=v*(1.09+y*.83)}else if(e==="Pacific navy plaid"){let A=1-U(.856,1.062,a),m=U(.27,.44,c),w=(1+.088*A+.066*m)*(1-.225*h+.153*u);d=.985*w,f=1.073*w,p=1.124*w}else if(e==="Graphite jersey"){let A=.27*U(.125,.22,c)*U(1.05,1.25,a)+.38*U(.941,1.21,a)*U(-.02,.08,l),m=(1-.19*h+.083*u)*(1-A);d=.885*m,f=.954*m,p=1.007*m}else{let A=U(.22,.31,c),m=U(1.218,1.31,a),g=1-A*(.17*m+.12*h);d=g,f=g*(1-.034*A),p=g*(1-.061*A)}i.setXYZ(r,i.getX(r)*d,i.getY(r)*f,i.getZ(r)*p)}i.needsUpdate=!0}var xb=`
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
`,vb=/hair|fibres|sunlit chestnut/i;function wA(n,e){let t=n.material,i=t.name;return["Charcoal denim","Pacific navy plaid","Graphite jersey","Warm weathered skin"].includes(i)&&Ab(n.geometry,i),e&&(i==="Matte pine shell"?(t.roughness=.475,t.color.setRGB(.018,.138,.101)):i==="Heel rubber"?t.color.setRGB(.266,.063,.021):i==="Glove leather"?t.color.multiplyScalar(1.24):i==="Denim seam"?t.color.multiplyScalar(.84):i==="Black canvas"?t.color.multiplyScalar(1.22):i==="Topstitching"?t.color.setRGB(.55,.245,.085):i==="White UHMWPE"?(t.color.setRGB(.37,.217,.092),t.roughness=.69):vb.test(i)&&t.color.multiplyScalar(.88)),i==="Matte pine shell"?xb:""}function _A(n){let e=n.onBeforeCompile;n.onBeforeCompile=(t,i)=>{e.call(n,t,i);let s=`varying vec3 vShellRest;
`;t.vertexShader=s+t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vShellRest=position;`),t.fragmentShader=s+t.fragmentShader}}function ap(n,e){if(e===Qd)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),n;if(e===zo||e===dc){let t=n.getIndex();if(t===null){let o=[],a=n.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);n.setIndex(o),t=n.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),n}let i=t.count-2,s=[];if(e===zo)for(let o=1;o<=i;o++)s.push(t.getX(0)),s.push(t.getX(o)),s.push(t.getX(o+1));else for(let o=0;o<i;o++)o%2===0?(s.push(t.getX(o)),s.push(t.getX(o+1)),s.push(t.getX(o+2))):(s.push(t.getX(o+2)),s.push(t.getX(o+1)),s.push(t.getX(o)));s.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=n.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),n}function MA(n){let e=new Map,t=new Map,i=n.clone();return bA(n,i,function(s,r){e.set(r,s),t.set(s,r)}),i.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,o=e.get(s),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),i}function bA(n,e,t){t(n,e);for(let i=0;i<n.children.length;i++)bA(n.children[i],e.children[i],t)}var xh=class extends qi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new pp(t)}),this.register(function(t){return new mp(t)}),this.register(function(t){return new bp(t)}),this.register(function(t){return new Sp(t)}),this.register(function(t){return new Ep(t)}),this.register(function(t){return new Ap(t)}),this.register(function(t){return new xp(t)}),this.register(function(t){return new vp(t)}),this.register(function(t){return new yp(t)}),this.register(function(t){return new fp(t)}),this.register(function(t){return new wp(t)}),this.register(function(t){return new gp(t)}),this.register(function(t){return new Mp(t)}),this.register(function(t){return new _p(t)}),this.register(function(t){return new hp(t)}),this.register(function(t){return new vh(t,_t.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new vh(t,_t.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Tp(t)})}load(e,t,i,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=Cs.extractUrlBase(e);o=Cs.resolveURL(c,this.path)}else o=Cs.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new js(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},i,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,i,s){let r,o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===BA){try{o[_t.KHR_BINARY_GLTF]=new Cp(e)}catch(h){s&&s(h);return}r=JSON.parse(o[_t.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Lp(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](c);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[h.name]=h,o[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let h=r.extensionsUsed[u],d=r.extensionsRequired||[];switch(h){case _t.KHR_MATERIALS_UNLIT:o[h]=new dp;break;case _t.KHR_DRACO_MESH_COMPRESSION:o[h]=new Bp(r,this.dracoLoader);break;case _t.KHR_TEXTURE_TRANSFORM:o[h]=new Dp;break;case _t.KHR_MESH_QUANTIZATION:o[h]=new Rp;break;default:d.indexOf(h)>=0&&a[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(i,s)}parseAsync(e,t){let i=this;return new Promise(function(s,r){i.parse(e,t,s,r)})}};function yb(){let n={};return{get:function(e){return n[e]},add:function(e,t){n[e]=t},remove:function(e){delete n[e]},removeAll:function(){n={}}}}function fn(n,e,t){let i=n.json.materials[e];return i.extensions&&i.extensions[t]?i.extensions[t]:null}var _t={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},hp=class{constructor(e){this.parser=e,this.name=_t.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let i=0,s=t.length;i<s;i++){let r=t[i];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,i="light:"+e,s=t.cache.get(i);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,u=new Ge(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],Pn);let h=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Ts(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new tc(u),c.distance=h;break;case"spot":c=new ec(u),c.distance=h,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),rs(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(i,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,i=this.parser,r=i.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return i._getNodeRef(t.cache,a,l)})}},dp=class{constructor(){this.name=_t.KHR_MATERIALS_UNLIT}getMaterialType(){return si}extendParams(e,t,i){let s=[];e.color=new Ge(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Pn),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(i.assignTexture(e,"map",r.baseColorTexture,Xt))}return Promise.all(s)}},fp=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=fn(this.parser,e,this.name);return i===null||i.emissiveStrength!==void 0&&(t.emissiveIntensity=i.emissiveStrength),Promise.resolve()}},pp=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return fn(this.parser,e,this.name)!==null?Kn:null}extendMaterialParams(e,t){let i=fn(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];if(i.clearcoatFactor!==void 0&&(t.clearcoat=i.clearcoatFactor),i.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",i.clearcoatTexture)),i.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=i.clearcoatRoughnessFactor),i.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",i.clearcoatRoughnessTexture)),i.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",i.clearcoatNormalTexture)),i.clearcoatNormalTexture.scale!==void 0)){let r=i.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Je(r,r)}return Promise.all(s)}},mp=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_DISPERSION}getMaterialType(e){return fn(this.parser,e,this.name)!==null?Kn:null}extendMaterialParams(e,t){let i=fn(this.parser,e,this.name);return i===null||(t.dispersion=i.dispersion!==void 0?i.dispersion:0),Promise.resolve()}},gp=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return fn(this.parser,e,this.name)!==null?Kn:null}extendMaterialParams(e,t){let i=fn(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];return i.iridescenceFactor!==void 0&&(t.iridescence=i.iridescenceFactor),i.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",i.iridescenceTexture)),i.iridescenceIor!==void 0&&(t.iridescenceIOR=i.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),i.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=i.iridescenceThicknessMinimum),i.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=i.iridescenceThicknessMaximum),i.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",i.iridescenceThicknessTexture)),Promise.all(s)}},Ap=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_SHEEN}getMaterialType(e){return fn(this.parser,e,this.name)!==null?Kn:null}extendMaterialParams(e,t){let i=fn(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];if(t.sheenColor=new Ge(0,0,0),t.sheenRoughness=0,t.sheen=1,i.sheenColorFactor!==void 0){let r=i.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],Pn)}return i.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=i.sheenRoughnessFactor),i.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",i.sheenColorTexture,Xt)),i.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",i.sheenRoughnessTexture)),Promise.all(s)}},xp=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return fn(this.parser,e,this.name)!==null?Kn:null}extendMaterialParams(e,t){let i=fn(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];return i.transmissionFactor!==void 0&&(t.transmission=i.transmissionFactor),i.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",i.transmissionTexture)),Promise.all(s)}},vp=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_VOLUME}getMaterialType(e){return fn(this.parser,e,this.name)!==null?Kn:null}extendMaterialParams(e,t){let i=fn(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];t.thickness=i.thicknessFactor!==void 0?i.thicknessFactor:0,i.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",i.thicknessTexture)),t.attenuationDistance=i.attenuationDistance||1/0;let r=i.attenuationColor||[1,1,1];return t.attenuationColor=new Ge().setRGB(r[0],r[1],r[2],Pn),Promise.all(s)}},yp=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_IOR}getMaterialType(e){return fn(this.parser,e,this.name)!==null?Kn:null}extendMaterialParams(e,t){let i=fn(this.parser,e,this.name);return i===null||(t.ior=i.ior!==void 0?i.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},wp=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_SPECULAR}getMaterialType(e){return fn(this.parser,e,this.name)!==null?Kn:null}extendMaterialParams(e,t){let i=fn(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];t.specularIntensity=i.specularFactor!==void 0?i.specularFactor:1,i.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",i.specularTexture));let r=i.specularColorFactor||[1,1,1];return t.specularColor=new Ge().setRGB(r[0],r[1],r[2],Pn),i.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",i.specularColorTexture,Xt)),Promise.all(s)}},_p=class{constructor(e){this.parser=e,this.name=_t.EXT_MATERIALS_BUMP}getMaterialType(e){return fn(this.parser,e,this.name)!==null?Kn:null}extendMaterialParams(e,t){let i=fn(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];return t.bumpScale=i.bumpFactor!==void 0?i.bumpFactor:1,i.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",i.bumpTexture)),Promise.all(s)}},Mp=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return fn(this.parser,e,this.name)!==null?Kn:null}extendMaterialParams(e,t){let i=fn(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];return i.anisotropyStrength!==void 0&&(t.anisotropy=i.anisotropyStrength),i.anisotropyRotation!==void 0&&(t.anisotropyRotation=i.anisotropyRotation),i.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",i.anisotropyTexture)),Promise.all(s)}},bp=class{constructor(e){this.parser=e,this.name=_t.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,i=t.json,s=i.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},Sp=class{constructor(e){this.parser=e,this.name=_t.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,i=this.parser,s=i.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=i.textureLoader;if(a.uri){let c=i.options.manager.getHandler(a.uri);c!==null&&(l=c)}return i.loadTextureImage(e,o.source,l)}},Ep=class{constructor(e){this.parser=e,this.name=_t.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,i=this.parser,s=i.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=i.textureLoader;if(a.uri){let c=i.options.manager.getHandler(a.uri);c!==null&&(l=c)}return i.loadTextureImage(e,o.source,l)}},vh=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,i=t.bufferViews[e];if(i.extensions&&i.extensions[this.name]){let s=i.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=s.byteOffset||0,c=s.byteLength||0,u=s.count,h=s.byteStride,d=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,h,d,s.mode,s.filter).then(function(f){return f.buffer}):o.ready.then(function(){let f=new ArrayBuffer(u*h);return o.decodeGltfBuffer(new Uint8Array(f),u,h,d,s.mode,s.filter),f})})}else return null}},Tp=class{constructor(e){this.name=_t.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,i=t.nodes[e];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;let s=t.meshes[i.mesh];for(let c of s.primitives)if(c.mode!==vi.TRIANGLES&&c.mode!==vi.TRIANGLE_STRIP&&c.mode!==vi.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=i.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(u=>(l[c]=u,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let u=c.pop(),h=u.isGroup?u.children:[u],d=c[0].count,f=[];for(let p of h){let A=new tt,m=new z,g=new Ft,w=new z(1,1,1),y=new _s(p.geometry,p.material,d);for(let v=0;v<d;v++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,v),l.ROTATION&&g.fromBufferAttribute(l.ROTATION,v),l.SCALE&&w.fromBufferAttribute(l.SCALE,v),y.setMatrixAt(v,A.compose(m,g,w));for(let v in l)if(v==="_COLOR_0"){let S=l[v];y.instanceColor=new Wn(S.array,S.itemSize,S.normalized)}else v!=="TRANSLATION"&&v!=="ROTATION"&&v!=="SCALE"&&p.geometry.setAttribute(v,l[v]);Ot.prototype.copy.call(y,p),this.parser.assignFinalMaterial(y),f.push(y)}return u.isGroup?(u.clear(),u.add(...f),u):f[0]}))}},BA="glTF",Rc=12,SA={JSON:1313821514,BIN:5130562},Cp=class{constructor(e){this.name=_t.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Rc),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==BA)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Rc,r=new DataView(e,Rc),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===SA.JSON){let c=new Uint8Array(e,Rc+o,a);this.content=i.decode(c)}else if(l===SA.BIN){let c=Rc+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Bp=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=_t.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let i=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let u in o){let h=Pp[u]||u.toLowerCase();a[h]=o[u]}for(let u in e.attributes){let h=Pp[u]||u.toLowerCase();if(o[u]!==void 0){let d=i.accessors[e.attributes[u]],f=ca[d.componentType];c[h]=f.name,l[h]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,d){s.decodeDracoFile(u,function(f){for(let p in f.attributes){let A=f.attributes[p],m=l[p];m!==void 0&&(A.normalized=m)}h(f)},a,c,Pn,d)})})}},Dp=class{constructor(){this.name=_t.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Rp=class{constructor(){this.name=_t.KHR_MESH_QUANTIZATION}},yh=class extends Xi{constructor(e,t,i,s){super(e,t,i,s)}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=i[r+o];return t}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,u=s-t,h=(i-t)/u,d=h*h,f=d*h,p=e*c,A=p-c,m=-2*f+3*d,g=f-d,w=1-m,y=g-d+h;for(let v=0;v!==a;v++){let S=o[A+v+a],_=o[A+v+l]*u,E=o[p+v+a],x=o[p+v]*u;r[v]=w*S+y*_+m*E+g*x}return r}},wb=new Ft,Ip=class extends yh{interpolate_(e,t,i,s){let r=super.interpolate_(e,t,i,s);return wb.fromArray(r).normalize().toArray(r),r}},vi={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},ca={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},EA={9728:dn,9729:jt,9984:Zl,9985:Lo,9986:Ir,9987:ri},TA={33071:Qn,33648:wo,10497:gi},cp={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Pp={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},rr={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},_b={CUBICSPLINE:void 0,LINEAR:_r,STEP:wr},lp={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Mb(n){return n.DefaultMaterial===void 0&&(n.DefaultMaterial=new Rt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Bi})),n.DefaultMaterial}function Vr(n,e,t){for(let i in t.extensions)n[i]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[i]=t.extensions[i])}function rs(n,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(n.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function bb(n,e,t){let i=!1,s=!1,r=!1;for(let c=0,u=e.length;c<u;c++){let h=e[c];if(h.POSITION!==void 0&&(i=!0),h.NORMAL!==void 0&&(s=!0),h.COLOR_0!==void 0&&(r=!0),i&&s&&r)break}if(!i&&!s&&!r)return Promise.resolve(n);let o=[],a=[],l=[];for(let c=0,u=e.length;c<u;c++){let h=e[c];if(i){let d=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):n.attributes.position;o.push(d)}if(s){let d=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):n.attributes.normal;a.push(d)}if(r){let d=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):n.attributes.color;l.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let u=c[0],h=c[1],d=c[2];return i&&(n.morphAttributes.position=u),s&&(n.morphAttributes.normal=h),r&&(n.morphAttributes.color=d),n.morphTargetsRelative=!0,n})}function Sb(n,e){if(n.updateMorphTargets(),e.weights!==void 0)for(let t=0,i=e.weights.length;t<i;t++)n.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(n.morphTargetInfluences.length===t.length){n.morphTargetDictionary={};for(let i=0,s=t.length;i<s;i++)n.morphTargetDictionary[t[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Eb(n){let e,t=n.extensions&&n.extensions[_t.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+up(t.attributes):e=n.indices+":"+up(n.attributes)+":"+n.mode,n.targets!==void 0)for(let i=0,s=n.targets.length;i<s;i++)e+=":"+up(n.targets[i]);return e}function up(n){let e="",t=Object.keys(n).sort();for(let i=0,s=t.length;i<s;i++)e+=t[i]+":"+n[t[i]]+";";return e}function Fp(n){switch(n){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Tb(n){return n.search(/\.jpe?g($|\?)/i)>0||n.search(/^data\:image\/jpeg/)===0?"image/jpeg":n.search(/\.webp($|\?)/i)>0||n.search(/^data\:image\/webp/)===0?"image/webp":n.search(/\.ktx2($|\?)/i)>0||n.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var Cb=new tt,Lp=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new yb,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let i=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let a=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);s=i&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||i&&s<17||r&&o<98?this.textureLoader=new Tr(this.options.manager):this.textureLoader=new nc(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new js(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let i=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:i,userData:{}};return Vr(r,a,s),rs(a,s),Promise.all(i._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],i=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(i[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,i){if(e.refs[t]<=1)return i;let s=i.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,u]of o.children.entries())r(u,a.children[c])};return r(i,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let i=0;i<t.length;i++){let s=e(t[i]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let i=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&i.push(r)}return i}getDependency(e,t){let i=e+":"+t,s=this.cache.get(i);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(i,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let i=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return i.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],i=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[_t.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){i.load(Cs.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(i){let s=t.byteLength||0,r=t.byteOffset||0;return i.slice(r,r+s)})}loadAccessor(e){let t=this,i=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=cp[s.type],a=ca[s.componentType],l=s.normalized===!0,c=new a(s.count*o);return Promise.resolve(new it(c,o,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=cp[s.type],c=ca[s.componentType],u=c.BYTES_PER_ELEMENT,h=u*l,d=s.byteOffset||0,f=s.bufferView!==void 0?i.bufferViews[s.bufferView].byteStride:void 0,p=s.normalized===!0,A,m;if(f&&f!==h){let g=Math.floor(d/f),w="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+g+":"+s.count,y=t.cache.get(w);y||(A=new c(a,g*f,s.count*f/u),y=new To(A,f/u),t.cache.add(w,y)),m=new Co(y,l,d%f/u,p)}else a===null?A=new c(s.count*l):A=new c(a,d,s.count*l),m=new it(A,l,p);if(s.sparse!==void 0){let g=cp.SCALAR,w=ca[s.sparse.indices.componentType],y=s.sparse.indices.byteOffset||0,v=s.sparse.values.byteOffset||0,S=new w(o[1],y,s.sparse.count*g),_=new c(o[2],v,s.sparse.count*l);a!==null&&(m=new it(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let E=0,x=S.length;E<x;E++){let b=S[E];if(m.setX(b,_[E*l]),l>=2&&m.setY(b,_[E*l+1]),l>=3&&m.setZ(b,_[E*l+2]),l>=4&&m.setW(b,_[E*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=p}return m})}loadTexture(e){let t=this.json,i=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let l=i.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,i){let s=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,i).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);let d=(r.samplers||{})[o.sampler]||{};return u.magFilter=EA[d.magFilter]||jt,u.minFilter=EA[d.minFilter]||ri,u.wrapS=TA[d.wrapS]||gi,u.wrapT=TA[d.wrapT]||gi,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==dn&&u.minFilter!==jt,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let i=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());let o=s.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=i.getDependency("bufferView",o.bufferView).then(function(h){c=!0;let d=new Blob([h],{type:o.mimeType});return l=a.createObjectURL(d),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let u=Promise.resolve(l).then(function(h){return new Promise(function(d,f){let p=d;t.isImageBitmapLoader===!0&&(p=function(A){let m=new gn(A);m.needsUpdate=!0,d(m)}),t.load(Cs.resolveURL(h,r.path),p,void 0,f)})}).then(function(h){return c===!0&&a.revokeObjectURL(l),rs(h,o),h.userData.mimeType=o.mimeType||Tb(o.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),h});return this.sourceCache[e]=u,u}assignTexture(e,t,i,s){let r=this;return this.getDependency("texture",i.index).then(function(o){if(!o)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(o=o.clone(),o.channel=i.texCoord),r.extensions[_t.KHR_TEXTURE_TRANSFORM]){let a=i.extensions!==void 0?i.extensions[_t.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[_t.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,i=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+i.uuid,l=this.cache.get(a);l||(l=new Io,Vn.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,l.sizeAttenuation=!1,this.cache.add(a,l)),i=l}else if(e.isLine){let a="LineBasicMaterial:"+i.uuid,l=this.cache.get(a);l||(l=new Ro,Vn.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,this.cache.add(a,l)),i=l}if(s||r||o){let a="ClonedMaterial:"+i.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=i.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(i))),i=l}e.material=i}getMaterialType(){return Rt}loadMaterial(e){let t=this,i=this.json,s=this.extensions,r=i.materials[e],o,a={},l=r.extensions||{},c=[];if(l[_t.KHR_MATERIALS_UNLIT]){let h=s[_t.KHR_MATERIALS_UNLIT];o=h.getMaterialType(),c.push(h.extendParams(a,r,t))}else{let h=r.pbrMetallicRoughness||{};if(a.color=new Ge(1,1,1),a.opacity=1,Array.isArray(h.baseColorFactor)){let d=h.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],Pn),a.opacity=d[3]}h.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",h.baseColorTexture,Xt)),a.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,a.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",h.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",h.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=rt);let u=r.alphaMode||lp.OPAQUE;if(u===lp.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===lp.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==si&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new Je(1,1),r.normalTexture.scale!==void 0)){let h=r.normalTexture.scale;a.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&o!==si&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==si){let h=r.emissiveFactor;a.emissive=new Ge().setRGB(h[0],h[1],h[2],Pn)}return r.emissiveTexture!==void 0&&o!==si&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Xt)),Promise.all(c).then(function(){let h=new o(a);return r.name&&(h.name=r.name),rs(h,r),t.associations.set(h,{materials:e}),r.extensions&&Vr(s,h,r),h})}createUniqueName(e){let t=zt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,i=this.extensions,s=this.primitiveCache;function r(a){return i[_t.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return CA(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],u=Eb(c),h=s[u];if(h)o.push(h.promise);else{let d;c.extensions&&c.extensions[_t.KHR_DRACO_MESH_COMPRESSION]?d=r(c):d=CA(new At,c,t),s[u]={primitive:c,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(e){let t=this,i=this.json,s=this.extensions,r=i.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let u=o[l].material===void 0?Mb(this.cache):this.getDependency("material",o[l].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(l){let c=l.slice(0,l.length-1),u=l[l.length-1],h=[];for(let f=0,p=u.length;f<p;f++){let A=u[f],m=o[f],g,w=c[f];if(m.mode===vi.TRIANGLES||m.mode===vi.TRIANGLE_STRIP||m.mode===vi.TRIANGLE_FAN||m.mode===void 0)g=r.isSkinnedMesh===!0?new za(A,w):new st(A,w),g.isSkinnedMesh===!0&&g.normalizeSkinWeights(),m.mode===vi.TRIANGLE_STRIP?g.geometry=ap(g.geometry,dc):m.mode===vi.TRIANGLE_FAN&&(g.geometry=ap(g.geometry,zo));else if(m.mode===vi.LINES)g=new Ga(A,w);else if(m.mode===vi.LINE_STRIP)g=new Sr(A,w);else if(m.mode===vi.LINE_LOOP)g=new Qa(A,w);else if(m.mode===vi.POINTS)g=new Ha(A,w);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(g.geometry.morphAttributes).length>0&&Sb(g,r),g.name=t.createUniqueName(r.name||"mesh_"+e),rs(g,r),m.extensions&&Vr(s,g,m),t.assignFinalMaterial(g),h.push(g)}for(let f=0,p=h.length;f<p;f++)t.associations.set(h[f],{meshes:e,primitives:f});if(h.length===1)return r.extensions&&Vr(s,h[0],r),h[0];let d=new Yt;r.extensions&&Vr(s,d,r),t.associations.set(d,{meshes:e});for(let f=0,p=h.length;f<p;f++)d.add(h[f]);return d})}loadCamera(e){let t,i=this.json.cameras[e],s=i[i.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?t=new sn(Fi.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):i.type==="orthographic"&&(t=new Ji(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),i.name&&(t.name=this.createUniqueName(i.name)),rs(t,i),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],i=[];for(let s=0,r=t.joints.length;s<r;s++)i.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",t.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(s){let r=s.pop(),o=s,a=[],l=[];for(let c=0,u=o.length;c<u;c++){let h=o[c];if(h){a.push(h);let d=new tt;r!==null&&d.fromArray(r.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Oa(a,l)})}loadAnimation(e){let t=this.json,i=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],l=[],c=[],u=[];for(let h=0,d=s.channels.length;h<d;h++){let f=s.channels[h],p=s.samplers[f.sampler],A=f.target,m=A.node,g=s.parameters!==void 0?s.parameters[p.input]:p.input,w=s.parameters!==void 0?s.parameters[p.output]:p.output;A.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",g)),l.push(this.getDependency("accessor",w)),c.push(p),u.push(A))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(h){let d=h[0],f=h[1],p=h[2],A=h[3],m=h[4],g=[];for(let y=0,v=d.length;y<v;y++){let S=d[y],_=f[y],E=p[y],x=A[y],b=m[y];if(S===void 0)continue;S.updateMatrix&&S.updateMatrix();let C=i._createAnimationTracks(S,_,E,x,b);if(C)for(let M=0;M<C.length;M++)g.push(C[M])}let w=new Js(r,void 0,g);return rs(w,s),w})}createNodeMesh(e){let t=this.json,i=this,s=t.nodes[e];return s.mesh===void 0?null:i.getDependency("mesh",s.mesh).then(function(r){let o=i._getNodeRef(i.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=s.weights.length;l<c;l++)a.morphTargetInfluences[l]=s.weights[l]}),o})}loadNode(e){let t=this.json,i=this,s=t.nodes[e],r=i._loadNodeShallow(e),o=[],a=s.children||[];for(let c=0,u=a.length;c<u;c++)o.push(i.getDependency("node",a[c]));let l=s.skin===void 0?Promise.resolve(null):i.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let u=c[0],h=c[1],d=c[2];d!==null&&u.traverse(function(f){f.isSkinnedMesh&&f.bind(d,Cb)});for(let f=0,p=h.length;f<p;f++)u.add(h[f]);if(u.userData.pivot!==void 0&&h.length>0){let f=u.userData.pivot,p=h[0];u.pivot=new z().fromArray(f),u.position.x-=f[0],u.position.y-=f[1],u.position.z-=f[2],p.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){let t=this.json,i=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let u;if(r.isBone===!0?u=new Bo:c.length>1?u=new Yt:c.length===1?u=c[0]:u=new Ot,u!==c[0])for(let h=0,d=c.length;h<d;h++)u.add(c[h]);if(r.name&&(u.userData.name=r.name,u.name=o),rs(u,r),r.extensions&&Vr(i,u,r),r.matrix!==void 0){let h=new tt;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let h=s.associations.get(u);s.associations.set(u,{...h})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,i=this.json.scenes[e],s=this,r=new Yt;i.name&&(r.name=s.createUniqueName(i.name)),rs(r,i),i.extensions&&Vr(t,r,i);let o=i.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(s.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let u=0,h=l.length;u<h;u++){let d=l[u];d.parent!==null?r.add(MA(d)):r.add(d)}let c=u=>{let h=new Map;for(let[d,f]of s.associations)(d instanceof Vn||d instanceof gn)&&h.set(d,f);return u.traverse(d=>{let f=s.associations.get(d);f!=null&&h.set(d,f)}),h};return s.associations=c(r),r})}_createAnimationTracks(e,t,i,s,r){let o=[],a=e.name?e.name:e.uuid,l=[];function c(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}rr[r.path]===rr.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(a);let u;switch(rr[r.path]){case rr.weights:u=bs;break;case rr.rotation:u=Yi;break;case rr.translation:case rr.scale:u=Es;break;default:i.itemSize===1?u=bs:u=Es;break}let h=s.interpolation!==void 0?_b[s.interpolation]:_r,d=this._getArrayFromAccessor(i);for(let f=0,p=l.length;f<p;f++){let A=new u(l[f]+"."+rr[r.path],t.array,d,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(A),o.push(A)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let i=Fp(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*i;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(i){let s=this instanceof Yi?Ip:yh;return new s(this.times,this.values,this.getValueSize()/3,i)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Bb(n,e,t){let i=e.attributes,s=new ii;if(i.POSITION!==void 0){let a=t.json.accessors[i.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(s.set(new z(l[0],l[1],l[2]),new z(c[0],c[1],c[2])),a.normalized){let u=Fp(ca[a.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new z,l=new z;for(let c=0,u=r.length;c<u;c++){let h=r[c];if(h.POSITION!==void 0){let d=t.json.accessors[h.POSITION],f=d.min,p=d.max;if(f!==void 0&&p!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(p[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(p[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(p[2]))),d.normalized){let A=Fp(ca[d.componentType]);l.multiplyScalar(A)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}n.boundingBox=s;let o=new Hn;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,n.boundingSphere=o}function CA(n,e,t){let i=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){n.setAttribute(a,l)})}for(let o in i){let a=Pp[o]||o.toLowerCase();a in n.attributes||s.push(r(i[o],a))}if(e.indices!==void 0&&!n.index){let o=t.getDependency("accessor",e.indices).then(function(a){n.setIndex(a)});s.push(o)}return yt.workingColorSpace!==Pn&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${yt.workingColorSpace}" not supported.`),rs(n,e),Bb(n,e,t),Promise.all(s).then(function(){return e.targets!==void 0?bb(n,e.targets,t):n})}function Db(n){let e=atob(n.slice(n.indexOf(",")+1)),t=new Uint8Array(e.length);for(let i=0;i<e.length;i++)t[i]=e.charCodeAt(i);return t.buffer}function Rb(){let n=document.createElement("canvas");n.width=n.height=128;let e=n.getContext("2d"),t=e.createRadialGradient(64,64,0,64,64,64);t.addColorStop(0,"rgba(9,8,7,.99)"),t.addColorStop(.24,"rgba(9,8,7,.76)"),t.addColorStop(.6,"rgba(8,7,5,.25)"),t.addColorStop(1,"rgba(5,6,6,0)"),e.fillStyle=t,e.fillRect(0,0,128,128);let i=new Er(n);return i.colorSpace=Xt,i}async function DA(n,e){if(!e.rider)return null;let t=new xh,i=[];for(let f of[e.board,e.rider]){let p=f instanceof ArrayBuffer?f:f.startsWith("data:")?Db(f):null;i.push(p?await t.parseAsync(p,""):await t.loadAsync(f))}let s=new Yt;s.name="\u0421\u043A\u043E\u0440\u043E\u0441\u0442\u043D\u0430\u044F \u0441\u0442\u043E\u0439\u043A\u0430";let[r,o]=i.map(f=>f.scene),a=new Yt,l=Rb();for(let[f,p,A,m,g]of[[0,0,.84,1.36,.71],[0,0,.45,1.08,.54],...[1,-1].flatMap(w=>[[-.098,w*.325,.152,.162,.99],[.098,w*.325,.152,.162,.99]])]){let w=new st(new _n(A,m),new si({map:l,transparent:!0,opacity:g,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}));w.rotation.x=-Math.PI*.5,w.position.set(f,.004,p),a.add(w)}s.add(r,o,a),n.add(s);let c=new Set;for(let f of[r,o])f.traverse(p=>{if(p.isMesh&&(p.frustumCulled=!1,p.receiveShadow=!0,p.castShadow=!0,p.material?.map&&(p.material.map.anisotropy=8),p.material?.isMeshStandardMaterial)){let A=f===o,m=/glove|skin|EPS|UHMWPE|Fo[x]|Rubber|webbing|Worn|lace|glue/i.test(p.material.name),g=/denim|flannel|navy|jersey|hair|glov|fabric|canvas|seam|facing|suede|fibres|sunlit chestnut/i.test(p.material.name),w=!c.has(p.material),y=A?wA(p,w):"";w&&/flannel|navy plaid/i.test(p.material.name)&&p.material.color.multiplyScalar(1.34),c.add(p.material);let v=A?g?"suit":m?"trim":"head":"board";Ct(p.material,v,{},y,"",`
        float rim=pow(1.-max(0.,dot(normal,normalize(vViewPosition))),3.);
        vec3 wn=inverseTransformDirection(normal,viewMatrix);
        float sideLight=clamp(wn.x*.7-wn.z*.47+wn.y*.25,0.,1.);
        reflectedLight.directSpecular*=${v==="head"?".39":g?".163":".105"};
        reflectedLight.directDiffuse*=${A?".91":".84"};
        reflectedLight.indirectDiffuse*=${g?"1.66":"1."};
        reflectedLight.indirectSpecular*=${A?"1.1":".62"};
        ${A?`
          // Cool sky fill in shadow. Very dark dye absorbs more of it than
          // the high spots, so the weave remains visible on a shaded back.
          float pigment=smoothstep(.002,.059,dot(diffuseColor.rgb,vec3(.213,.715,.072)));
          reflectedLight.indirectDiffuse+=mix(vec3(.006,.007,.010),vec3(.018,.021,.027),pigment)*(.72+.28*wn.y);
          reflectedLight.indirectSpecular+=(.08+sideLight)*vec3(.118,.071,.032)*rim*(.76+.74*exposurePool);
        `:""}
      `),y&&_A(p.material)}});o.position.y=.102;let u=new Po(o),h=i[1].animations.map(f=>u.clipAction(f));h.length&&(h[0].play(),u.update(.25));let d=new Yt;return s.add(d),d.add(o),{group:s,athlete:o,lean:d,board:r,shadow:a,mixer:u,acts:h,setPose(f){h.length&&(u.stopAllAction(),h[f%h.length].play(),u.update(.23))},put(f,p=1.35){let A=Me(f),{right:m,along:g,normal:w}=Ju(A);s.position.copy(pt(A,p)),s.position.y+=.0013,s.quaternion.setFromRotationMatrix(new tt().makeBasis(m,w,g.negate())),s.updateMatrixWorld(!0)}}}var Ut=z,os=Ft,Jn=new Ut(1,0,0),bn=new Ut(0,1,0),Ic=new Ut(0,0,1),PA=new Ut(0,.3,1).normalize(),{sin:kn,abs:hi,sqrt:Wr}=Math;function Gt(n,e){return new os().setFromAxisAngle(n,e)}function yi(n){return n.getWorldQuaternion(new os)}function Rn(n){return n.getWorldPosition(new Ut)}function RA(n){return n.clone().normalize()}function Up(n,e,t){return n.clone().lerp(e,t)}function Np(n,e,t){return n.clone().slerp(e,t)}function Ib(n,e,t,i,s){let r=n.trucks,o=!r||n.fall?0:U(1.2,7,n.speed)*(1-n.reach)*(1-n.air)*(1-n.shoe)*(1-(n.push?.blend??0))*(1-s)*(1-.68*n.check),a=0,l=0,c=0,u=0,h=0,d=0,f=0;if(o){let[w,y,v,S]=r.loads,_=w+y,E=v+S,x=(M,B,I)=>ie(.46*r.torque[M]/12+.37*r.roll[M]/.19+.17*(I-B)/Math.max(.09,.42*(I+B)),-1,1)*o;a=x(0,w,y),l=x(1,v,S);let C=_/Math.max(.18,_+E)-(.53+.092*n.tuck);c=o*ie(5.3*C+92*(r.compression[0]-r.compression[1]),-1,1),u=o*ie(245*r.drop+6.3*r.heave,-1,1),h=o*ie(.24*r.rate[0]+.12*r.rate[1],-1,1),d=o*n.roll,f=o*r.pitch}let p=o*ie(.65*e+.34*a+.23*t+.14*i,-1,1),A=o*ie(.63*(e-1.42*t)+.31*i+.18*h,-1,1),m=ie(1.47*(a-l)+.31*h,-1,1),g=hi(.52*a+.48*l);return{active:o,front:a,rear:l,bias:c,heave:u,spring:h,roll:d,pitch:f,lead:p,catchUp:A,split:m,force:g}}function Pb(n,e){let t=U(5,26,n.speed),i=U(0,.72,n.shoe),s=ie(.76*n.bodyRoll+.24*n.lean,-.65,.65)*(1-.43*i),r=ie(.32*n.bodyRollRate,-1,1),o=n.steerIntent??ie(1.4*n.lean,-1,1),a=U(.045,.65,hi(s)),l=ie(.78*n.speed,6,19),c=ye(Me(n.s+l*.61).a,Me(n.s+l).a,.72)-n.heading,u=n.fall?0:U(4,11,n.speed)*(1-n.reach)*(1-n.air)*(1-i)*(1-(n.push?.blend??0)),h=u*U(.026,.85,n.wash??0),d=n.race?n.grip:hi(n.ay)/9.81,f=u*U(.42,1.02,d)*(.32+.68*a)*(1-.69*h),p=ie(1.47*s+.31*o,-1,1),A=ie(.84*c+(.16+.48*h)*n.sway+.117*o+.068*n.bodyRoll+.039*p*f,-.58,.58),m=1-e,g=U(.032,.221,hi(n.sway)),w=Yf(n)*(1-n.air)*(1-i)*(1-(n.push?.blend??0)),y=ie(n.slideAngle??-n.sway,-.96,.96),v=ie(y/.235,-1,1),S=U(.08,.72,hi(y)),_=Math.exp(-(((n.kick-.089)/.056)**2))*U(0,.081,n.kick)*U(2,6,n.speed),E=n.regrip,x=.176*i+.031*n.check+.03*g-.02*n.loadPulse+.107*(n.pressure-.53)+.017*f+.024*h,b=.062*_-.041*g+.068*E+.03*f-.016*h,C=Ib(n,o,s,r,w);C.toeLift=n.handSide>0?n.reach*(.083+.072*S+.032*n.check):0;let M=C.active*(1-n.check)*(1-i)*(1-2*h/3),B=M*e*(.6+.4*t),I=ie(.65+2.2*(n.pressure-.6)+.22*C.bias-.16*C.spring,.18,1),P=U(.089,.49,hi(n.lean-n.bodyRoll)),F=B*(1-P),N=n.fall?0:1-U(.02,.58,n.air+i+(n.push?.blend??0)),D=.153+.015*C.rear+.011*C.spring+.048*m*(1-w*U(0,.72,-v))+(n.handSide>0?.019*n.reach:0),k=M*(1-.63*f)*kn(1.97*n.phase+.28*kn(.81*n.phase)),O=ie(Me(n.s+l*1.58).a-n.heading,-.72,.72),V=M*(.24*(O-ie(c,-.72,.72))+.055*C.lead-.038*C.spring),H=(.006*kn(2.07*n.time+.57)+.003*kn(4.3*n.time))*(1-C.active),ee=ie(.055*n.speed,.28,1.35),te=.5*(Ln(Me(n.s-ee),n.l)+Ln(Me(n.s+ee),n.l)),$=ie(.84*(te-Ln(Me(n.s),n.l)),-.009,.009),oe=(.159-.055*t-.098*a)*(1-.96*i)*m-(.057+.035*a)*e+(.333-.015*t)*i-.027*n.brake-b+H+$-M*m*(.025+.027*t)-F*(.027+.024*I)*(1-.6*a);return{pace:t,lateral:s,change:r,steer:o,corner:a,shoe:i,look:A,release:m,slip:g,entry:_,regrip:E,shift:x,height:oe,load:f,wash:h,edge:p,hold:w,yaw:y,across:v,pressure:S,feet:C,compact:B,nose:I,breath:k,gaze:V,riding:M,seat:F,guard:N,room:D}}function IA(n,e){return ie((.037+.071*e)*n.active-(.061+.091*e)*n.rear+.024*n.bias-.026*n.heave,-.065,.104+.183*e)-n.toeLift}function Fb(n,e){let[t,i,s,r]=["thigh","calf","foot","ball"].map(y=>n.getObjectByName(y+"_"+e)),o=e==="r"&&n.getObjectByName("foot_l"),a=i.position.length(),l=s.position.length();function c(){return{p:Rn(s),pivot:Rn(r),k:Rn(i),rot:yi(s),toe:yi(r)}}function u(y,v,S){let _=r.position.clone().applyQuaternion(v);v.multiply(Gt(Jn,S)),y.add(_).sub(r.position.clone().applyQuaternion(v))}function h(y,v,S,_,E){let x=Up(y.p,v.p,S);(_.feet.active||_.feet.toeLift)&&u(x,Np(y.rot,v.rot,S),IA(_.feet,S));let b=E+_.room,C=.205+.021*(1-S),M=x.z-Wr(Math.max(0,l*l-(x.x-b)**2-(x.y-C)**2));return new Ut(b,C,M)}function d(y,v){let S=v.worldToLocal(Rn(t)).sub(y.kneeLimit),_=a*a-S.lengthSq();if(_<=0)return 0;let E=PA.dot(S);return y.guard*(Wr(E*E+_)-E)}function f(y,v,S){let _=Rn(y),E=RA(Rn(v).sub(_)),x=RA(S.clone().sub(_)),b=new os().setFromUnitVectors(E,x);y.quaternion.copy(yi(y.parent).invert().multiply(b).multiply(yi(y))),y.updateMatrixWorld(!0)}let p,A=[];for(let y of["Gum_outsole","Skate_shoes","Vulcanized_rubber_midsoles"]){let v=n.getObjectByName(y),S=v.geometry,_=v.skeleton.bones.indexOf(s);for(let E=0;E<S.attributes.position.count;E+=3)S.attributes.position.getX(E)<0==(e==="l")&&A.push(new Ut().fromBufferAttribute(S.attributes.position,E).applyMatrix4(v.bindMatrix).applyMatrix4(v.skeleton.boneInverses[_]))}function m(y,v){let S=v.clone().applyQuaternion(y.clone().invert()),_=0;for(let E of A)_=Math.min(_,S.dot(E));return-_}function g(y,v,S){let _=y.fall,E=e==="l"?-1:1,x=E===-_.side,b=x?0:.047,C=U(.012+b,_.touch+.34+b,_.time),M=U(_.touch+.1,_.touch+.78,_.time),B=new Ut(E*(x?.782:.51),-.034,.669).normalize(),I=new Ut(E*(x?.395:.206),-.25,.965).normalize(),P=B.lerp(I,M).normalize(),F=new os().setFromRotationMatrix(S),N=bn.clone().applyQuaternion(F),D=(q,J,me,de)=>{let he=q.clone().addScaledVector(J,me),Ee=Fs(y,he),Ae=Ee.normal,Ie=ie((de-Ae.dot(q.clone().sub(Ee.point)))/me,-.999,.999);return J.dot(Ae)<Ie&&(J.addScaledVector(Ae,-J.dot(Ae)).normalize().multiplyScalar(Wr(1-Ie*Ie)).addScaledVector(Ae,Ie),he.copy(q).addScaledVector(J,me)),he},k=(q,J,me,de)=>{let he=q.clone().lerp(J,me),Ee=kn(Math.PI*me)*de;return he.x+=E*Ee,he.y+=.23*Ee,he.normalize().applyQuaternion(F)},O=D(v,k(p.hip,P,C,.95),a,.117+.002*M),V=new Ut(E*(.204-.14*M),.14-.41*M,1).normalize(),H=U(.02+b,_.touch+.47+b,_.time),ee=Gt(bn,-E*.36).multiply(Gt(Jn,-1.81-.674*M)).multiply(Gt(Ic,.22*E)),te=F.clone().multiply(p.ankle.clone().slerp(ee,H)),$=F.clone().multiply(p.toe.clone().slerp(ee,H)),oe=k(p.lower,V,H,.26),K=D(O,oe,l,Math.max(.112,m(te,N)+.005));return f(t,i,O),f(i,s,K),s.quaternion.copy(yi(i).invert().multiply(te)),r.quaternion.copy(yi(s).invert().multiply($)),s.updateMatrixWorld(!0),0}function w(y,v,S,_,E,x,b,C,M){let B=Rn(t);if(M.fall)return g(M,B,b);let I=e==="l";if(_.deck.twist||_.deck.flex){let q=ye(ye(y.p.z,v.p.z,S),ye(y.pivot.z,v.pivot.z,S),I?.42:.68),J=W1(_.deck,q);E=E.clone().multiply(J),x=x.clone().multiply(new os().setFromRotationMatrix(J))}let P=Up(y.p,v.p,S).applyMatrix4(E);!I&&S>0&&S<1&&P.addScaledVector(bn.clone().applyQuaternion(x),.00436*S*(1-S));let F=Up(y.k,v.k,S);F.x+=_.lateral*(I?.091:.132)+_.edge*_.load*(I?.035:.024),F.z-=_.load*(I?.019:.035)+_.wash*(I?0:.032),F.x+=_.compact*(I?.009:.042);let N=x.clone().multiply(Np(y.rot,v.rot,S)),D=x.clone().multiply(Np(y.toe,v.toe,S)),k=_.feet;if(k.active||k.toeLift){let q=I?-.026*U(.62,1,S)*Math.max(0,k.front):IA(k,S);u(P,N,q);let J=I?k.front:k.rear;F.z-=I?.028*hi(J)+.021*k.bias:.019*hi(J)-.029*k.bias,F.y-=I?.015*k.heave+.026*k.bias:.021*k.heave-.019*k.bias}if(M.push?.blend>0){let{z:q,lift:J,toe:me,blend:de}=M.push;if(e==="l"){let he=y.pivot.clone().applyMatrix4(E),Ee=bn.clone().applyQuaternion(x),Ae=Gt(Ee,.33*de);P.sub(he).applyQuaternion(Ae).add(he).addScaledVector(Ee,-.002*de),N.premultiply(Ae),D.premultiply(Ae),F.lerp(new Ut(.017,.554,-.443),de)}else{let he=bn.clone().transformDirection(b),Ee=Fs(M,new Ut(.23,0,q).applyMatrix4(b)),Ae=new os().setFromUnitVectors(he,Ee.normal).multiply(new os().setFromRotationMatrix(b)).multiply(Gt(bn,-.035)).multiply(Gt(Jn,me)),Ie=m(Ae,Ee.normal)+27e-5,Pe=Ee.point.addScaledVector(Ee.normal,Ie+J);P.lerp(Pe,de).addScaledVector(he,.047*kn(Math.PI*de)),N.slerp(Ae,de),D.slerp(Ae,de),F.lerp(new Ut(.262,.493,-.395+.265*U(-.22,.34,q)),de)}}else if(e==="r"&&C>0){let q=U(.05,.61,C),J=U(.41,.78,C),me=new Ut(0,1,0).transformDirection(b),de=new Ut(.236,.097,.083+.073*M.brake).applyMatrix4(b),he=Fs(M,de),Ee=new os().setFromUnitVectors(me,he.normal).multiply(new os().setFromRotationMatrix(b)).multiply(Gt(bn,-.078)).multiply(Gt(Jn,.117-.081*M.brake));de.copy(he.point).addScaledVector(he.normal,m(Ee,he.normal)+12e-5);let Ae=U(.03,.714,C),Ie=de.clone().sub(P),Pe=Ie.dot(me);P.addScaledVector(Ie,q),P.addScaledVector(me,(J-q)*Pe+.054*U(.012,.23,C)*(1-U(.32,.748,C))),N.slerp(Ee,Ae),D.slerp(Ee,Ae),F.lerp(new Ut(.268,.436,-.079),q)}if(_.hold){let q=_.across,J=I?new Ut(.015+.164*q,.47-.037*q,-.455-.025*_.pressure):new Ut(.244+.079*q,.365-.022*q,-.109-.029*_.pressure);F.lerp(J,_.hold)}if(M.air&&F.lerp(e==="l"?new Ut(.11,.494,-.381):new Ut(.213,.51,-.015),M.air),M.reach){let q=M.handSide>0,J=e==="l"?q?new Ut(.277,.451,-.47):new Ut(-.121,.47,-.441):q?new Ut(.468,.398,-.149):new Ut(.076,.3,-.138);F.lerp(J,M.reach)}F.applyMatrix4(E);let O=P.clone().sub(B),V=ie(O.length(),hi(a-l)+1e-5,a+l-1e-5);O.normalize();let H=F.sub(B);if(e==="r"){let q=(.34*_.wash+.12*_.load)*(1-_.hold);q&&H.lerp(new Ut(.38,.08,-.92).applyQuaternion(x),q);let J=new Ut(.56-.27*M.reach,.19+.14*M.reach,-.85).applyQuaternion(x);H.lerp(J,.76*U(0,.37,M.reach));let me=.62*U(0,.52,_.hold)*U(.02,.61,_.across)*(1-M.reach);me&&H.lerp(new Ut(.16,.18,-.962).applyQuaternion(x),me)}if(H.addScaledVector(O,-H.dot(O)).normalize(),k.active){let q=I?.155*k.front+.071*k.catchUp+.048*k.split:.101*k.rear-.087*k.split-.043*k.catchUp;H.applyAxisAngle(O,q)}let ee=(V*V+a*a-l*l)/(2*V),te=B.clone().addScaledVector(O,ee),$=Wr(Math.max(0,a*a-ee*ee));if(o&&_.guard){let q=Jn.clone().applyQuaternion(x),J=_.room+Rn(o).sub(te).dot(q);q.addScaledVector(O,-q.dot(O));let me=$*q.length();if(me>1e-4&&$*H.dot(q)<J){let de=ie(J/me,-1,.995),he=q.clone().cross(O).normalize(),Ee=q.normalize().multiplyScalar(de).addScaledVector(he,Wr(1-de*de));H.lerp(Ee,_.guard).normalize()}}if(o&&M.handSide<0&&M.reach&&$>.001){let q=U(.22,.96,M.reach)*U(.28,.86,O.dot(Jn.clone().transformDirection(b)));if(q){let J=bn.clone().transformDirection(b),me=J.dot(te.clone().sub(new Ut().setFromMatrixPosition(b)));J.addScaledVector(O,-J.dot(O));let de=ie((.418-.032*_.pressure-me)/($*J.length()),-.97,.97),he=J.clone().cross(O).normalize(),Ee=J.normalize().multiplyScalar(de).addScaledVector(he,Wr(1-de*de));H.lerp(Ee,q).normalize()}}let oe=te.clone().addScaledVector(H,$);if(M.reach||e==="r"){let q=U(.01,.48,M.reach),J=bn.clone().applyQuaternion(x),me=new Ut().setFromMatrixPosition(E);if(q){let Ae=Fs(M,oe);J.lerp(Ae.normal,q).normalize(),me.lerp(Ae.point,q)}let de=.196+.02*q,he=J.clone().addScaledVector(O,-J.dot(O)),Ee=he.length();if(Ee>1e-5&&$>1e-4){he.normalize();let Ae=Math.min(.99999,(de-J.dot(te.clone().sub(me)))/($*Ee));if(H.dot(he)<Ae){let Ie=H.clone().addScaledVector(he,-H.dot(he)).normalize();oe.copy(te).addScaledVector(Ie,$*Wr(1-Ae*Ae)).addScaledVector(he,$*Ae)}}}f(t,i,oe),f(i,s,P),s.quaternion.copy(yi(i).invert().multiply(N)),r.quaternion.copy(yi(s).invert().multiply(D)),s.updateMatrixWorld(!0);let K=new os().setFromRotationMatrix(b).invert();return p={hip:Rn(i).sub(B).normalize().applyQuaternion(K),lower:Rn(s).sub(Rn(i)).normalize().applyQuaternion(K),ankle:K.clone().multiply(N),toe:K.clone().multiply(D)},Rn(s).distanceTo(P)}return{snapshot:c,kneeLimit:h,seatOffset:d,solve:w}}function Lb(n,e,t){let i=new _n(1,1),s=Gt(Jn,-Math.PI*.5);function r(a,l,c,u,h,d){let f=new st(i,t.children[0].material.clone());f.name="Contact_"+l,f.visible=!1,n.add(f);let p=e.getObjectByName(l),A=e.getObjectByName(c);return{side:a,base:p,tip:A,width:u,length:h,height:d,node:f}}let o=[r(0,"foot_r","ball_r",.213,.403,.073),r(-1,"hand_l","middle_01_l",.166,.177,.047),r(1,"hand_r","middle_01_r",.166,.177,.047)];return a=>{for(let{side:l,base:c,tip:u,width:h,length:d,height:f,node:p}of o){p.visible=!1;let A=!l&&a.push,m=A?a.push.planted&&a.push.lift<=0:a.shoe>=.4;if(!(l?a.fall||a.handSide===l&&a.reach>=.17:!a.fall&&m))continue;let w=A?U(.015,.39,-a.push.toe):0,y=Rn(c).lerp(Rn(u),l?.51:A?.62+.92*w:.45),{point:v,normal:S}=Fs(a,y),_=A?0:S.dot(y.sub(v))-f,E=1-U(.002,.124,_);if(E<.01)continue;p.visible=!0,p.material.opacity=.79*E;let x=1+.39*(1-E);p.scale.set(h*x,d*x*(1-.46*w),1),p.position.copy(n.worldToLocal(v.addScaledVector(S,.0035))),p.quaternion.setFromUnitVectors(bn,S.applyQuaternion(yi(n).invert())).multiply(s)}}}async function FA(n,e){let t=await DA(n,e),{group:i,athlete:s,board:r,lean:o,mixer:a,acts:l}=t,c=Object.fromEntries(["pelvis","spine_01","spine_02","spine_03","head","hair_l","hair_r","hair_back"].map(D=>[D,s.getObjectByName(D)]));for(let D of["front_l","front_r","back_l","back_r"]){let k="flannel_"+D+"2";c[k]=s.getObjectByName(k)}let u=["l","r"].map(D=>Fb(s,D)),h=l.find(D=>D.getClip().name==="Tuck"),d=l.find(D=>D.getClip().name==="LowCarve"),f=s.getObjectByName("Root"),p=new Yt;p.name="\u041E\u0441\u0438 \u2022 \u043D\u0430\u043A\u043B\u043E\u043D";let A=new Yt,m=new Yt;i.add(p,A),p.add(o),A.add(m,t.shadow),m.add(r);let g=N1(s),w=Q1(s,i,o,y);function y(D){if(!D.kneeLimit)return;let k=u[1].seatOffset(D,o);k>0&&(c.pelvis.position.addScaledVector(PA,k),c.pelvis.updateMatrixWorld(!0))}let v=Lb(i,s,t.shadow),S=D=>(a.stopAllAction(),D.play(),a.setTime(0),i.updateMatrixWorld(!0),u.map(k=>k.snapshot())),_=s.getObjectByName("hand_r"),E=S(d),x=_.quaternion.clone(),b=S(h),C=_.quaternion.clone();a.stopAllAction(),d.play(),h.play();let M=K1({group:i,platform:p,vehicle:A,tilt:m,board:r,shadow:t.shadow});function B(D,k){let O=c[D],V=yi(O.parent).invert().multiply(yi(s));O.quaternion.premultiply(V.clone().multiply(k).multiply(V.invert())),O.updateMatrixWorld(!0)}let I=[];s.traverse(D=>{D.isBone&&I.push({bone:D,q:D.quaternion.clone(),p:D.position.clone()})});let P=0,F=null;function N(D){if(D.fall&&D.fall!==F){let ne=D.fall;N({...D,fall:null,tuck:D.tuck,s:ne.startS,l:ne.startL,angle:ne.angle,roll:ne.roll,heading:ne.heading}),F=ne}let k=Me(D.s),O=pt(Me(D.s+.325),D.l+.325*kn(D.angle)),V=pt(Me(D.s-.325),D.l-.325*kn(D.angle)),H=pt(k,D.l+.098).sub(pt(k,D.l-.098)).normalize(),ee=pt(Me(D.s+.325),D.l).sub(pt(Me(D.s-.325),D.l)).normalize(),te=H.clone().cross(ee).normalize(),$=ee.clone().cross(te).normalize();i.position.copy(O).lerp(V,.5).addScaledVector(te,24e-5),i.quaternion.setFromRotationMatrix(new tt().makeBasis($,te,ee.clone().negate())),i.rotateY(-D.angle);let oe=M(D),K=D.tuck*D.tuck*(3-2*D.tuck)*(1-(D.push?.blend??0));d.setEffectiveWeight(1-K),h.setEffectiveWeight(K);for(let{bone:ne,q:ue,p:we}of I)ne.quaternion.copy(ue),ne.position.copy(we);w.restore(),a.setTime(D.phase*1.6);for(let{bone:ne,q:ue,p:we}of I)ue.copy(ne.quaternion),we.copy(ne.position);_.quaternion.slerpQuaternions(x,C,K);let q=Pb(D,K);q.deck=oe;let{lateral:J,change:me,steer:de,corner:he,shoe:Ee,look:Ae,release:Ie,slip:Pe,entry:Xe,regrip:ut,pace:et,load:ht,wash:xt,edge:nt,feet:Oe,compact:X,nose:Bt,breath:lt}=q,R=Xf(D);c.pelvis.position.z-=q.shift+.023*et,c.pelvis.position.x+=J*.31+.041*Ie+.026*me+(.058-.68*kn(D.roll))*Ee+.091*D.sway,c.pelvis.position.x+=nt*(.025*ht-.041*xt),c.pelvis.position.y+=q.height,c.pelvis.position.x+=.039*Oe.rear-.205*Oe.roll-.023*Oe.catchUp,c.pelvis.position.x-=.106*Oe.active*ie(D.lean-D.bodyRoll,-.62,.62),c.pelvis.position.y-=(.018+.018*K)*Oe.force+.018*hi(Oe.catchUp)+.014*Oe.heave,c.pelvis.position.z-=.023*Oe.bias+.008*Oe.force+.007*Oe.spring,c.pelvis.position.z+=.049*K*U(.08,.72,-Oe.rear),c.pelvis.position.z-=q.seat*(.012+.019*Bt)*(1-.59*he),c.pelvis.position.x-=X*(.017-.011*Oe.front),i.updateMatrixWorld(!0);let T=ie(.148*Ie-(.53+.27*xt)*D.sway-.39*Ae-.16*J-.069*de-.052*nt*ht,-.57,.63),G=Ie*(.18-.109*et-.16*he+.12*Ee)-.039*K-.078*Xe+.041*Pe-.064*ut+.029*D.loadPulse,Q=.046*Oe.bias+.022*Oe.heave+.027*hi(Oe.catchUp),Y=X*(.091+.058*Bt)*(1-.56*he),ce=X*(.154-.063*he+.033*Oe.split);if(B("pelvis",Gt(Ic,-.533*J+.31*Oe.roll-.037*Oe.rear).multiply(Gt(bn,-.049*me+.061*Oe.rear-.038*Oe.split)).multiply(Gt(Jn,-.61*Y))),q.guard){let ne=ye(E[0].p.x,b[0].p.x,K);q.kneeLimit=u[1].kneeLimit(E[1],b[1],K,q,ne),y(q)}B("spine_01",Gt(Ic,-.323*J+.079*me+.15*Oe.roll+.68*ce).multiply(Gt(bn,T*.28-.036*Oe.lead)).multiply(Gt(Jn,G*.37-.31*Q-.39*Y))),B("spine_02",Gt(bn,.36*T-.067*Oe.lead).multiply(Gt(Ic,-.048*Oe.lead+.32*ce)).multiply(Gt(Jn,G*.36-.43*Q+.013*lt))),B("spine_03",Gt(bn,.36*T-.068*Oe.lead-.044*Oe.catchUp).multiply(Gt(Ic,.19*J+.058*me+.069*nt*xt-.056*Oe.lead-.053*Oe.catchUp)).multiply(Gt(Jn,.27*G+.046*xt-.26*Q+.024*Oe.force)));for(let[ne,ue]of[["l",1],["r",-1]]){let we=D.stream,xe=D.flutter*(.043*kn(1.63*we+.67*ue)+.023*kn(3.1*we+2.23*ue)+.058*kn(.73*we+1.12*ue)),ve=.062*D.flutter+xe,Be=.42*D.flowAngle-.117*J,Le=.124+.132*K+.046*he;B("flannel_back_"+ne+"2",Gt(Jn,Le-ve).multiply(Gt(bn,Be*.57))),B("flannel_front_"+ne+"2",Gt(Jn,-ve*.38*(1-.56*K)).multiply(Gt(bn,Be*.25)))}w.update(D,q);let pe=R.flow*(1-U(0,.36,D.fall?.time||0));for(let[ne,ue]of[["l",-1],["back",0],["r",1]]){let we=R.stream-.28*(1-hi(ue))+.37*ue,xe=.049*kn(we*2.35+ue*1.97)+.021*kn(3.21*we-1.6*ue),ve=.62+.38*(1-hi(ue)),Be=.43*R.yaw+.11*xt*nt+xe,Le=ve*(-.126+.054*kn(1.21*we)+xe);B("hair_"+ne,Gt(bn,Be*pe).multiply(Gt(Jn,Le*pe)))}g(D,R),f.updateMatrixWorld(!0);let j=yi(o);for(let ne=0;ne<u.length;ne++){let ue=u[ne].solve(E[ne],b[ne],K,q,o.matrixWorld,j,i.matrixWorld,D.shoe,D);D.fall||(P=Math.max(P,ue))}return v(D),{head:Rn(c.head).toArray(),hip:Rn(c.pelvis).toArray(),footMm:P*1e3,blend:K,wheelAngle:D.wheels[0],root:i.position}}return{group:i,place:N}}var LA=z,{sin:Kr,cos:UA,atan2:kp,exp:Ub}=Math,NA=[[2.91,-.26,1.31,41,10.6,"\u041F\u043E\u0433\u043E\u043D\u044F",.7,.226,17.8],[3.39,-1.62,1.56,39,10.7,"\u041F\u0430\u043D\u043E\u0440\u0430\u043C\u0430",.58,.22,14.4],[2.37,.31,.818,39,3.8,"\u0423 \u043A\u043E\u043B\u0451\u0441",.52,.244,17.7],[0,0,1.16,62,7.8,"\u0428\u043B\u0435\u043C",0,0,12]],wh=NA.map(n=>n[5]),Nb=(n,e,t,i)=>n+(e-n)*(1-Ub(-i*t));function kA(n){let e=0,t=0,i=0,s=0,r=0,o=0,a=0,l=0,c=0,u=0,h=0,d=0,f=0,p=0,A=0,m=0,g=0,w=0,y=0,v=0,S=0,_=0,E=new LA,x=new LA;function b(M,B,I=!1){let P=(me,de,he)=>I?de:Nb(me,de,he,B),F=M.heading+kp(M.v,Math.max(1.5,M.u));e=P(e,F,7.3),o=P(o,U(M.race?4:6,M.race?27.7:26.8,M.speed),4.4),h=P(h,M.push?.blend??0,4.7);let N=Me(M.s+5.8+6*o),D=ie(N.a-e,-.34,.34),k=Me(M.s),O=Me(M.s+4+.31*M.speed),V=Me(M.s+7+.84*M.speed),H=ie(.42*(O.a-k.a)+.58*(V.a-k.a),-.4,.4),ee=ie(.8*H+.2*D,-.32,.32);v=P(v,Math.tanh(5.4*ee)*U(.25,7,M.speed),4.8),S=P(S,ie(.32*H+.108*D+.046*M.steerIntent,-.196,.196),5.9),_=P(_,ie(M.bodyRoll*1.04,-.58,.58),7.1),t=P(t,ie(.224*D+.056*M.lean,-.094,.094),6.3),i=P(i,ie(-M.ay*.049-.29*M.sway,-.34,.34),4.9),s=P(s,ts(M.s),4.4),a=P(a,ie(.038*M.lean+.064*D,-.047,.047),5.4),l=P(l,M.tuck*(.42+.58*o),6.1),c=P(c,ie(M.loadPulse,-.72,.35),5.2),u=P(u,ie(M.regrip+.52*M.check,0,1),10);let te=M.fall?0:(M.slideHold||0)*U(.14,.81,Math.abs(M.slideAngle||0));m=P(m,te,te>m?7.2:5.7),g=P(g,te*Math.sign(M.slideAngle||0),5.4);let $=M.race&&!M.fall?U(4,14,M.speed):0,oe=$*U(.32,.98,M.grip||0);d=P(d,$*ie(.42*M.steerIntent+.58*M.bodyRoll,-1,1),5.6),f=P(f,$*(M.wash||0),10.7),p=P(p,ie(.058*oe+.024*f-.027*$*M.brake,0,.082),7.4),A=P(A,$*U(13,24,M.speed)*(.43+.57*M.tuck),4.1);let K=M.fall?0:U(2,12,M.speed);y=P(y,K*ie(M.rollRate||0,-1.7,1.7),7.6),w=P(w,K*ie((M.trucks?.drop||0)*6+(M.trucks?.heave||0)*.32,-.018,.018),12);let q=.006*Kr(M.distance*1.12)+.0034*Kr(M.distance*2.35+1.6)+.005*Kr(M.time*6.2),J=f*(.0054*Kr(M.distance*2.7)+.0097*Kr(M.distance*4.4+.28));r=P(r,q*U(1,11,M.speed)+J,19)}function C(M,B){B===3&&M.fall&&(B=0);let[I,P,F,N,D,,k,O,V]=NA[B],H=Me(M.s),ee=pt(H,M.l);E.set(Kr(e),0,-UA(e)),x.set(UA(e),0,Kr(e));let te=B===2,$=B===1;if(B===3){let R=.196+.264*l-.16*m,T=1.27+.411*h+.285*M.air+.13*M.shoe-.222*l-.22*M.reach-.2*m-.076*u+.58*r-.027*A-.42*w;return n.position.copy(ee).addScaledVector(x,.63*_-.045).addScaledVector(E,R),n.position.y+=T-s*R,n.rotation.set(-Math.atan(s)-.041+.029*l-.017*u+.086*r,-e-S,-.076*_+.28*a,"YXZ"),n.fov=(N+V*o+1.6*u)*ie(1.25/n.aspect,1,1.52),n.updateProjectionMatrix(),n.updateMatrixWorld(!0),{pan:0,dist:1.04,helmet:!0}}let oe=M.fall?U(0,.54,M.fall.time):0,K=M.air*(1-oe),q=o*(1-.5*K)*(1-.83*oe),J=l*(1-oe),me=h*(1-oe),de=(1-me)*(1-m)*(1-oe)*(.48*q+.52*J),he=U(.072,.215,s),Ee=!te&&!$,Ae=Ee?(1-oe)*(1-.49*m):0,Ie=Ee?m*U(.095,.255,s):0,Pe=I+.52*K+.92*oe-k*q-(te?.08:.148)*J+.066*c+.048*u+(te?.39:.15)*M.shoe+(te?.63:.26)*me-.071*A+.104*f+(te?.2:.108)*m-(te?.23:$?.06:.235)*de+($?.99+.31*q:0)+Ae*(.4+.1*J+.13*q)-.06*Ie,Xe=P+i*($?1.32:Ee?.18:.92)+.14*M.gesture*(1-oe)+(te?.53:0)*me-.087*d-.074*f*Math.sign(M.sway)*U(.025,.18,Math.abs(M.sway))+($?.16:.26)*g-P*($?.08:.46)*m-.043*y+Ae*(-.87-.14*J-.14*me+.091*v)-.51*Ie,ut=Me(M.s-Pe),et=ee.x-E.x*Pe-ut.x,ht=ee.z-E.z*Pe-ut.z,xt=et*ut.co+ht*ut.si,nt=ie(Xe,-3.61-xt,3.57-xt),Oe=Ee?U(.035,.83,nt-Xe):0,X=ie(1.305/n.aspect,1,1.62);n.position.copy(ee).addScaledVector(x,nt).addScaledVector(E,-Pe),n.position.y+=F+.34*s+r-O*q+K*(te?.48:.31)-oe*(te?.024:.214)-(te?.059:.145)*J+.042*c-.028*u+.145*M.shoe+(te?.26:.03)*me-(te?.45:1)*(p+.039*A)-w*(te?1.12:.45)+(te?.102*he:$?0:-.072*de)+($?.54+.158*q:Ae*(.358+.112*J+.131*q))+.39*Oe+(Ee?.45*m:0)+.35*Ie;let Bt=Ee?e-kp(nt*.24,Pe)+t*.8+.038*v+.013*d-.009:e-kp(nt,Pe)+t*(te?.68:1)-(te?.017:.034)+me*(te?.225:-.093)+.019*d,lt=D+oe*.38-(te?.24:1.55)*K-.92*q-(te?1.75:1.26)*J-.73*M.shoe+.43*u-1.42*me+(te?6.48*he+1.04*de:$?0:1.43*de+.52*he)+($?4.7+1.24*q:Ae*(1.1+1.07*J+2.65*q+1.32*he))+(Ee?3.2:.4)*m+6.6*Oe+4*Ie;return n.rotation.set(-Fi.degToRad(lt)+r*.061+.24*p,-Bt,(a+.018*d)*($?.44:te?.68:1)*(1-oe),"YXZ"),n.fov=(N+V*q+K*(te?12.4:7)+3.1*oe+1.6*M.reach+2.35*M.shoe+2.2*J+.84*u+(te?8.3:2.4)*me+1.38*A+.7*f+1.25*m+(Ee?4.05-2.6*q:$?2:0))*X,n.updateProjectionMatrix(),n.updateMatrixWorld(!0),{pan:ie(-nt/Pe,-.55,.55),dist:n.position.distanceTo(ee)}}return{tick:b,view:C}}function kb(n,e){let t=0,i=n.length-1;for(;i-t>1;){let s=t+i>>1;n[s]<=e?t=s:i=s}return t}function GA(n){let e=new DataView(n);if(e.getUint32(0)!==1129665586)throw Error("\u041D\u0435\u0432\u0435\u0440\u043D\u044B\u0439 \u0444\u043E\u0440\u043C\u0430\u0442 \u0441\u043A\u043B\u043E\u043D\u0430");let t=e.getUint32(4,!0),i=e.getUint32(8,!0),s=e.getUint32(12,!0);if(t>24576||i>512||s>80||t*i<32768)throw Error("\u041E\u0448\u0438\u0431\u043A\u0430 \u0440\u0430\u0437\u043C\u0435\u0440\u043E\u0432 \u0440\u0435\u043B\u044C\u0435\u0444\u0430");let r=16;function o(p,A){let m=new p(n,r,A);return r+=p.BYTES_PER_ELEMENT*A,m}let a=o(Float32Array,t),l=o(Float32Array,i),c=o(Int16Array,i*t),u=o(Int16Array,i*t),h=1/(a[1]-a[0]),d={};for(let p=0;p<s;p++){let[A,m,g]=o(Uint32Array,3),w=o(Float32Array,3),y=o(Float32Array,3);if(!m||m>65535||g%3||g>=65536*10)throw Error("\u041F\u043E\u0432\u0440\u0435\u0436\u0434\u0435\u043D\u0430 \u043C\u043E\u0434\u0435\u043B\u044C \u0441\u043A\u043B\u043E\u043D\u0430");let v=o(Uint16Array,m*3),S=new Float32Array(v.length),_=new At;for(let x=0;x<S.length;x++)S[x]=w[x%3]+y[x%3]*v[x]/65535;if(_.setAttribute("position",new it(S,3)),A<10){let x=o(Uint8Array,4*m),b=new Float32Array(m*3),C=new Uint8Array(m);for(let M=0;M<m;M++){for(let B=0;B<3;B++)b[3*M+B]=(x[4*M+B]/255)**2;C[M]=x[M*4+3]}_.setAttribute("color",new it(b,3)),_.setAttribute("tip",new it(C,1,!0))}else _.setAttribute("uv",new it(o(Uint16Array,m*2),2,!0));let E=o(Uint16Array,g);_.setIndex(new it(E,1)),_.computeVertexNormals(),_.computeBoundingBox(),_.computeBoundingSphere(),(d[A]??=[]).push(_),r=r+3&-4}if(r!==n.byteLength)throw Error("\u041D\u0435\u043F\u043E\u043B\u043D\u0430\u044F \u043C\u043E\u0434\u0435\u043B\u044C \u0441\u043A\u043B\u043E\u043D\u0430");function f(p,A){let m=Math.abs(A),g=A<0?-1:1,w=Math.min(m,6.5)+3.6*(1-Math.exp(-Math.max(0,m-6.5)/3.6)),y=p.x+g*(w*p.co+m-w),v=p.z+g*w*p.si,S=ie((p.s-a[0])*h,0,t-1),_=Math.min(t-2,S|0),E=kb(l,m),x=_*i+E,b=ie((m-l[E])/(l[E+1]-l[E]),0,1),C=A<0?c:u,M=Ln(p,0)+ye(ye(C[x],C[x+1],b),ye(C[x+i],C[x+i+1],b),S-_)/80;if(m>=l[0])return new z(y,M,v);let B=Ln(p,A)-.025-.015*U(3.66,3.98,m);return new z(y,ye(B,M,U(3.71,l[0],m)),v)}return{models:d,sample:f,stations:a,offset:l}}function zA(n,e){let{position:t,normal:i,uv:s}=n.attributes,r=n.boundingBox.min,o=new Map,a=new Array(t.count),l=[],c=[],u=[],h=[],d=n.index.array;for(let A=0;A<t.count;A++){let m=t.getX(A),g=t.getY(A),w=t.getZ(A),y=Math.floor((m-r.x)/e)+256*(Math.floor((g-r.y)/e)+256*Math.floor((w-r.z)/e)),v=o.get(y);v||(v={x:0,y:0,z:0,n:0,charts:[]},o.set(y,v)),v.x+=m,v.y+=g,v.z+=w,v.n++,a[A]=v}function f(A){let m=a[A],g=s.getX(A),w=s.getY(A);for(let v of m.charts)if(Math.abs(u[2*v]-g)+Math.abs(u[2*v+1]-w)<.105)return v;let y=l.length/3;return l.push(m.x/m.n,m.y/m.n,m.z/m.n),c.push(i.getX(A),i.getY(A),i.getZ(A)),u.push(g,w),m.charts.push(y),y}for(let A=0;A<d.length;A+=3){let m=d[A],g=d[A+1],w=d[A+2];a[m]!==a[g]&&a[g]!==a[w]&&a[w]!==a[m]&&h.push(f(m),f(g),f(w))}let p=new At;return p.setAttribute("position",new ct(l,3)),p.setAttribute("normal",new ct(c,3)),p.setAttribute("uv",new ct(u,2)),p.setIndex(h),p.computeBoundingSphere(),p}var zb=`
   uniform float windTime;
   attribute float tip;
   vec3 windNow(vec3 p){
     vec3 foot=instanceMatrix[3].xyz;
     float f=sin(foot.x*.54-foot.z*.315-1.6*windTime)
            +.45*sin(foot.z*.741+foot.x*.59-2.37*windTime)
            +.16*sin(p.x*11.+foot.z*1.3-5.67*windTime);
     float flex=max(p.y,0.)*(.46+.54*tip)*f;
     return vec3(-.052*flex,-.008*abs(flex),.014*flex);
   }
`;function OA(n,e=!1){let t=e?new Ki({side:rt,depthPacking:Pr}):Ct(new Rt({roughness:.985,vertexColors:!0,side:rt}),"coastal_scrub",{},"",`
      vec3 upW=mat3(viewMatrix)*vec3(0.,1.,0.);
      normal=normalize(normal+.57*upW);
    `,`
      ${ke?`
      reflectedLight.directDiffuse*=vec3(.48,.81,.62);
      reflectedLight.indirectDiffuse*=vec3(.34,.81,.65);
      `:""}
      reflectedLight.directSpecular*=.031;
      reflectedLight.indirectSpecular*=.05;
      reflectedLight.directDiffuse*=.62;
      vec3 lightAxis=normalize(mat3(viewMatrix)*vec3(.564,.0452,-.824));
      float trans=pow(max(0.,dot(normalize(vViewPosition),-lightAxis)),5.);
      reflectedLight.indirectDiffuse+=diffuseColor.rgb*exposurePool*vec3(.11,.065,.037)*(.4+trans);
    `),i=t.onBeforeCompile;return t.customProgramCacheKey=()=>e?"chaparralDepth":"chaparral",t.onBeforeCompile=(s,r)=>{e||i.call(t,s,r),s.uniforms.windTime=n,s.vertexShader=zb+s.vertexShader.replace("#include <project_vertex>",`
     transformed+=windNow(transformed);
     #include <project_vertex>
   `)},t}function Ob(n,e,t,i,s,r,o,a,l){let c=(r+o+3)*24,u=new _s(e,t,c);u.instanceMatrix.setUsage(Bs),u.name=i,u.frustumCulled=!1,u.receiveShadow=!0,u.castShadow=a,l&&(u.customDepthMaterial=l),n.add(u);let h=-100;return d=>{if(Math.abs(d-h)<.43)return;h=d;let f=0,p=0;for(;f<s.length&&s[f].s<d-r;)f++;for(let A=f;A<s.length&&s[A].s<d+o;A++){let m=s[A];!a&&Math.abs(m.s-d)<m.dense||u.setMatrixAt(p++,m.matrix)}u.visible=p>0,u.count=p,p&&(u.instanceMatrix.clearUpdateRanges(),u.instanceMatrix.addUpdateRange(0,p*16),u.instanceMatrix.needsUpdate=!0)}}function QA(n,e){let t=new Yt;t.name="\u041F\u0440\u0438\u0431\u0440\u0435\u0436\u043D\u0430\u044F \u0440\u0430\u0441\u0442\u0438\u0442\u0435\u043B\u044C\u043D\u043E\u0441\u0442\u044C \u0438 \u043F\u0435\u0441\u0447\u0430\u043D\u0438\u043A";let{models:i}=e,s={value:0},r=OA(s),o=OA(s,!0),a=Ct(new Rt({map:n.bank,normalMap:n.bankN,normalScale:new Je(.71,.71),side:rt,roughness:.974,color:16770758}),"sandstone",{},`
      diffuseColor.rgb*=vec3(1.,.949,.917)*(.78+.14*sin(loc.y*1.54+loc.x*.41+loc.z*.44));
    `,"","reflectedLight.directSpecular*=.14;"),l=Ct(new Rt({map:n.pebble,roughness:.963,color:ke?6382434:13216140}),"talus",{},`
     diffuseColor.rgb*=.78+.21*smoothstep(-.71,.86,normalize(cross(dFdx(loc),dFdy(loc))).y);
    `,"","reflectedLight.directSpecular*=.15;"),c=new Yt;c.name="\u0420\u0430\u0437\u0440\u0435\u0437 \u0432\u0434\u043E\u043B\u044C \u0434\u043E\u0440\u043E\u0433\u0438";for(let y of i[10]){let v=new st(zA(y,.087),a);v.name="\u041F\u043B\u0430\u0441\u0442 \u043F\u0435\u0441\u0447\u0430\u043D\u0438\u043A\u0430",v.castShadow=!0,v.receiveShadow=!0,c.add(v)}t.add(c);let u=Object.fromEntries([1,2,3,4,11].map(y=>[y,i[y].map(()=>[])])),h=new Ot;function d(y,v,S,_,E,x,b,C,M,B,I=0){h.position.copy(_),h.rotation.set(M,E,B,"YXZ"),h.scale.set(x,b,C),h.updateMatrix(),u[y][S].push({s:v,matrix:h.matrix.clone(),dense:I})}let f=Object.values(u).flat(),p=1/0,A=-1/0;function m(y,v){for(let S=y;S<v;S++){let{rng:_,rand:E}=It(S,411707);for(let x of[-1,1])for(let b=0;b<(ke?5:12);b++){let C=S+_(),M=Me(C),B=3.96+.12+Math.pow(_(),1.72)*(x<0?4.6:5.7),I=x*B,P=qt(M,I),F=$t(C*.16+.8,I*.87),N=(qt(M,I+.19).y-qt(M,I-.19).y)/.38;if(b<2&&B>4.5&&_()>.63){let D=E(.079,.386)*(x<0?1.13:.77);P.y-=.2*D,d(11,C,0,P,E(0,Jt*2),1.21*D,.85*D,E(.75,1.46)*D,E(-.8,.8),E(-.99,.99))}else if(F>-.16-_()*.26&&Math.abs(N)<2.13){let D=b===2&&B>4.8&&_()<.89,k=(D?E(.62,1.58):E(.64,1.22))*ie(1+.54*F,.68,1.38);P.y-=D?.06:.014;let O=_()*3|0,V=[C,O,P,E(0,2*Jt),k*E(.79,1.18),k,k*E(.85,1.21),E(-.13,.19),ie(.27*N,-.49,.49)],H=B<6.48&&(D||b<3);H&&d(D?3:1,...V),d(D?4:2,...V,H?D?10:8:0)}}}for(let S of f)S.sort((_,E)=>_.s-E.s)}function g(y){if(y-11<p||y+64>=A){let v=Math.max(-32,Math.floor(y)-20);if(y-11<p||y-16>=A){for(let _ of f)_.length=0;A=v}else for(let _ of f){let E=0;for(;E<_.length&&_[E].s<v;)E++;E&&_.splice(0,E)}p=v;let S=Math.floor(y)+75;m(A,S),A=S}}let w=[];for(let y of[1,2,3,4,11]){let v=y===1||y===3||y===11,S=[0,8,36,10,52][y]??20,_=v?4:5;for(let E=0;E<i[y].length;E++){let x=y===11?zA(i[y][E],.127):i[y][E];w.push(Ob(t,x,y===11?l:r,y===11?"\u0420\u043E\u0441\u0441\u044B\u043F\u044C":y<3?"\u041E\u0432\u0441\u044F\u043D\u0438\u0446\u0430":"\u0427\u0430\u043F\u0430\u0440\u0430\u043B\u044C",u[y][E],_,S,v,y===11?null:o))}}return{root:t,update(y,v){s.value=v,c.visible=!ke&&y<70,g(y);for(let S of w)S(y)}}}var{abs:Gb,min:HA,max:ua,sin:Qb,cos:Hb}=Math,Pc=z,_h=Ge,la=(n,e,t,i,s)=>U(e,t,n)*(1-U(i,s,n));function as(n){return la(n,249,343,391,458)+la(n,518,560,674,757)+la(n,1115,1190,1360,1530)+la(n,1582,1630,1710,1810)+la(n,2420,2570,2663,2820)+la(n,3041,3180,3420,3520)}function zp(n,e){let t=n.s,i=Math.sign(e),s=Gb(e),r=HA(s,8)+5*(1-Math.exp(-ua(0,s-8)*.2)),o=n.x+i*(r*n.co+s-r),a=n.z+i*r*n.si,l=ua(0,s-Mn),c=Ln(n,i*HA(Mn,s))-.026;if(l<.015)return new Pc(o,c,a);let u=.125*Ce(t*.78+7,e*1.63)+.25*Ce(t*.38,e*.62),h=$t(.05*t,.077*e),d=$t(o*.014-8.1,a*.021+1.3),f=U(.31,2.1,l),p=c-.049*U(.08,.51,l)+u*U(.39,2.15,l);if(i<0){let A=.44+.24*U(3,14,l)+.18*Ce(.028*t,4.2);p-=ua(0,l-1.11)*A*U(.96,4.6,l),p+=f*(.81*h+.67*Ce(.056*t,9.3)+l*(.21*d+.047*h)),p-=U(109,147,s)*48}else{let A=as(t),m=.31+.23*U(6,41,l)+.115*Ce(.033*t,.516);p+=m*ua(0,l-.45)*f;let g=4.49+.54*h,w=8.93+1.08*Ce(.058*t,13),y=.56*U(g,w,s)+.44*ie((s-g)/(w-g),0,1);p+=A*(7.74+1.79*Ce(.073*t,4)+2.82*h)*y*(1-U(16,54,s)),p+=f*(1.17*h+l*(.19*d+.096*h))+.32*U(.41,2,l)*Ce(t*.19,e*.36),p-=U(78,139,s)*97}return new Pc(o,p,a)}function VA(n){return{rock:Ct(new Rt({map:n.limestone,vertexColors:!0,side:rt,roughness:.93,normalMap:n.stoneN,normalScale:new Je(.29,.29)}),"limestonePosts",{vein:Ui},`
     float dust=texture2D(vein,loc.xz*.036-vec2(.042,.021)*loc.y).r;
     diffuseColor.rgb*=mix(vec3(.79,.71,.62),vec3(.89,.86,.814),dust);
     diffuseColor.rgb*=.71+.56*dust;
   `,"","reflectedLight.directSpecular*=.20;")}}function Vb(n,e,t){if(as(n+16)<.018&&as(n)<.018&&as(e)<.018)return;let{rand:i,rng:s}=It(n,44221),{rand:r}=It(n,44722);function o(l,c,u,h,d,f){let p=i(-.154,.154),A=i(-.22,.19),m=i(.77,1.14)*(.86+.235*Ce(.073*l,3.8)),g=new _h(.691,.739,.807).multiplyScalar(m),w=[[i(.08,.27),i(-.067,.095)],[-.012,i(.19,.53)],[i(.007,.21),i(.74,.97)],[i(.29,.64),i(.94,1.09)],[i(.76,.985),i(.82,1.02)],[i(.94,1.06),i(.32,.68)],[i(.736,.949),i(.012,.19)],[i(.32,.52),i(-.14,.015)]];function y(C,M){let B=C+f*(M-.5),I=l+(B-.5)*c,P=Me(I),F=ie(u+h*(M+p*(C-.5)),4.69,9.92),N=zp(P,F),D=Ce(I*.39,F*1.41),k=.71+.27*D+.14*Ce(.1*I,4.7),O=ie(d*k+h*A*(C-.5)+.179*i(-1,1),-.034,F-4.47),V=ie(1.055-.296*(1-M)+.089*D,.46,1.19),H=(K,q,J)=>{let me=N.clone();return me.x-=K*P.co,me.z-=K*P.si,me.y+=q,{p:me,s:I,d:F-K,c:g.clone().multiplyScalar(V*J)}},ee=i(-.054,.084),te=H(-.5,-.51,.49),$=H(O*r(.54,.91)-.047,ee+(M-.55)*r(.1,.51),.83+D*.17),oe=(C-.51)*c*r(.024,.219);return $.p.x+=P.si*oe,$.p.z-=P.co*oe,$.s+=oe,[H(O,ee,1),$,te]}let v=w.map(([C,M])=>y(C,M)),S=y(.51,.505)[0],_=(C,M,B,I)=>t.add(C.p,M*.173+C.p.y*.024,B*.182+C.s*.012,C.c.clone().multiplyScalar(I)),E=C=>_(C,C.s,C.p.y-.072*C.d,1),x=E(S),b=v.map(C=>E(C[0]));for(let C=0;C<v.length;C++){let M=(C+1)%v.length;t.idx.push(x,b[C],b[M]);let[B,I,P]=v[C],[F,N,D]=v[M],k=Math.abs(B.s-F.s)>Math.abs(B.p.y-F.p.y)*.86,O=k?C===2||C===3?1.18:.57:i(.7,1.01),V=H=>_(H,k?H.s:H.d,k?H.d:H.p.y,O);t.face(E(B),E(I),E(N),E(F)),t.face(V(I),V(P),V(D),V(N))}}let a=Ce(.034*n,41.07);for(let l=0;l<3;l++)for(let c=n;c<e;){let u=i(1.36,5.77)*(l===0?.77:1.13),h=c+u*.5;c+=u*i(.63,.99);let d=as(h);if(d<.146||s()<.1+.22*(1-d))continue;let f=4.94+l*1.23+i(-.35,.39)+.22*Ce(.123*h,5.08),p=i(.94,2.1)*(.68+.48*U(.24,.74,d)),A=(.299+l*.181)*i(.37,1.43)*U(.061,.61,d),m=i(-.21,.23)+.32*a;o(h,u,f,p,A,m)}}function WA(n,e,t,i,s=!0){let r=new t,{rand:o,rng:a}=It(n,1225);s&&Vb(n,e,r);for(let l=n;l<e;l+=8){let c=Me(l+.645),u=pt(c,-4.075-o(0,.14)),h=o(.49,.65),d=o(.68,1.27),f=o(.139,.176),p=o(.166,.233),A=o(-.061,.024),m=o(-.015,.009),g=a(),w=a(),y=[[-1,-.7],[-.67,-1],[.67,-1],[1,-.67],[1,.7],[.72,1],[-.72,1],[-1,.7]];for(let[v,S,_]of[[-.27,1.43,.27],[.085,1.21,.66],[h-.038,.93,1],[h,.765,1.23]]){let E=new _h(.92,.9,.91).multiplyScalar(_*d);for(let x=0;x<=y.length;x++){let[b,C]=y[x%8],M=b*f*S+A*v,B=C*p*S+m*v,I=new Pc(u.x+M*c.co-B*c.si,u.y+v+.014*b+.005*C,u.z+M*c.si+B*c.co),P=r.add(I,g+x*.066+M*.11,w+v*.56+B*.071,E);x&&v>0&&r.link(P,9),v===h&&x>1&&x<y.length&&r.idx.push(P-x,P-1,P)}}}return r.bake(i,"\u041A\u0430\u043C\u043D\u0438 \u0443 \u043E\u0431\u0440\u044B\u0432\u0430",!0)}function*KA(n,e,t,i){let{rand:s,rng:r}=It(n,4081),o=new t,a=[],{ground:l}=i;for(let c of[-1,1])for(let u=0;u<576;u++){u%52||(yield);let h=s(n,e),d=.19+r()**1.54*(c<0?8.7:23),f=Me(h),p=c*(d+Mn),A=l(f,p),m=$t(.113*h+p*.018,.175*p);if(c>0&&as(h)>.36&&p>4.8&&p<10.3)continue;if(u<83&&d>.45&&(m<-.22||r()<.35)){let _=c>0&&d>3.7&&r()<.15?s(.75,2.85):s(.038,.34);A.y-=.26*_,a.push([A,s(-3.14,3.14),_*s(.97,1.54),_*s(.57,1.15),_,s(-.46,.63),s(-.57,.57)]);continue}if(m<-.27&&r()<.63)continue;let w=s(.244,.66)*(.88+.42*m)*U(.17,1.13,d),y=w*s(.94,1.74),v=new _h(16774879).lerp(new _h(11777169),r()).multiplyScalar(s(.86,1.36));for(let S=0;S<2;S++){let _=u*2.39+S*1.57,E=Hb(_)*y,x=Qb(_)*y,b=r()<.5?.009:.507;for(let C=0;C<2;C++){let M=v.clone().multiplyScalar(C?1.34:.6),B=A.x-.061*C,I=A.z+.026*C,P=A.y+w*(C-.19),F=o.add(new Pc(B-E*.5,P,I-x*.5),b,.513+.474*C,M),N=o.add(new Pc(B+E*.5,P,I+x*.5),b+.479,.513+.474*C,M);C&&o.link(N,2)}}}if(ua(as(n),as(n+16),as(e))>.19){let{rand:c,rng:u}=It(n,728);for(let h=0;h<7;h++){let d=c(n,e);if(as(d)<.22)continue;let f=c(.38,1.56);for(let p=0;p<8;p++){let A=d+c(-f,f),m=p===0?c(.19,.42):.042+.149*u()**2,g=ua(4.04+1.6*m,c(4.23,5.26)),w=l(Me(A),g);w.y-=.245*m,a.push([w,c(-3.14,3.14),m*c(.66,1.16),m*c(.52,.98),m*c(.63,1.18),c(-.5,.5),c(-.5,.5)])}}}return{straw:o,scree:a}}var{sin:Ni,cos:or}=Math,cs=z,Yr=Ge,XA=[[31,25,5.6],[35,24,6.1],[36,20,7.8],[40,24,7.8,1],[46,18,8.5],[53,14.4,8.6],[58,17.4,7],[64,9.1,10.4],[68,23,11],[81,8,7.3],[84,14,9.3,1],[87,19,13.7],[95,16,10.4],[33,-24,6.3],[47,-21,7.4],[54,-23,8.7],[101,-19,7.5],[108,-22,5.9,1],[117,21,9],[121,17,13],[148,10,10],[151,16,13.6],[156,21,10,1],[165,19,9.1],[178,-16,8.2],[182,-19,9.1],[187,-23,10,1],[202,16,8.7],[205,21,12],[211,11,8.8],[232,18,8.3],[240,24,11.3],[246,-18,8.2],[251,-16,7.9],[263,8,10.7],[269,13,7.8,1],[278,17,10.4],[300,22,12.9],[307,17,11.2],[311,21,9.8]],Wb=[[31,-21,7,9],[43,-19,8,11],[53,-23,10,12],[71,-18,9,10],[88,-21,11,9],[105,-18,10,12],[123,-19,11,9],[139,-16,10,14],[146,-22,13,9],[176,-16,10,12],[189,-21,11,10],[212,-20,13,11],[222,-15,9,8],[246,-17,9,12],[258,-23,13,9],[287,-22,12,10],[302,-15,10,9],[38,20,6,6],[51,17,7,7],[79,16,8,5],[95,21,9,7],[119,18,8,9],[148,13,8,9],[162,20,11,8],[182,17,8,5],[202,20,9,11],[211,11,8,8],[227,19,10,13],[238,17,8,14],[261,12,9,9],[273,18,9,10],[281,22,10,7],[299,22,11,16],[309,16,9,12],[320,23,11,8],[361,-14,11,9],[443,-18,13,10],[555,-17,11,12],[678,-20,14,9],[753,-19,10,8],[823,19,9,10],[890,-15,11,13],[1004,17,10,12],[1091,-18,10,10],[1150,18,9,9],[1210,-14,11,9],[1543,-13,11,9],[1810,17,10,6],[1933,-19,12,10],[2103,15,9,8],[2342,-16,10,9],[2472,-19,13,13],[3174,18,10,10],[3426,-17,12,8],[3501,15,9,12],[3575,-16,11,10],[3743,-18,11,10],[3789,-15,10,9],[3800,19,10,12],[3865,16,11,9],[3969,-16,10,8],[4115,17,8,6]];function Kb(n,e,t){for(let[i,s,r,o]of Wb){let{rng:a,rand:l}=It(i,7116),c=l(0,2*Jt);for(let u=0;u<o;u++){let h=c+2.4*u+l(-.48,.48),d=l(.23,1.08),f=i+Ni(h)*d*(5+.53*o),p=s+or(h)*d*(4+.18*o);if(Math.abs(p)>25.9||Math.abs(p)<7.8||e(f,p,4.4)||!t(f,p))continue;let A=Me(f),m=r*l(.52,1.06);if(p<0){let g=A.y-qt(A,p).y,w=f<115?l(.07,1.82):l(.65,3.8);m=ie(.53*m+.47*(g+w),3.7,Math.min(14.2,g+w+.55)),m*=.89+.11*U(46,86,f)}n([f,p,m,a()<.21,!0])}}}function Xb(){let n=[],e=new Map;function t(a){let l=Math.floor(a[0]/4);e.has(l)||e.set(l,[]),e.get(l).push(a),n.push(a)}function i(a,l,c){let u=Math.floor(a/4);for(let h=u-1;h<=u+1;h++){let d=e.get(h);if(d&&d.some(([f,p])=>(f-a)**2+(p-l)**2<c))return!0}return!1}XA.forEach(t);function s(a,l,c,u,h,d,f=25.8){let{rng:p,rand:A}=It(a,58841+c);for(let m=a+A(0,u*.6);m<l;m+=A(.68,1.48)*u){let g=Math.round(A(.55,1.4)*h),w=A(d,f),y=A(9.4,16.3),v=p()<.17;for(let S=0;S<g;S++){let _=m+A(-2.2,2.2)+S*A(1.6,4.2),E=c*ie(w+A(-8.1,7.4),d+A(0,1.8),f-A(0,1.8)),x=y*(S?A(.46,1.06):1);i(_,E,15)||t([_,E,x,p()<(v?.64:.13)])}}}for(let[a,l]of[[350,685],[2487,3143]])s(a,l,1,16,4.7,5.6),s(a,l,-1,23,3.8,6.1);for(let[a,l]of[[1192,1773],[3156,3467]])s(a,l,1,32,4,6.8),s(a,l,-1,55,2.5,10);for(let[a,l]of[[703,1170],[1787,2166],[2198,2450],[3494,4215]])s(a,l,1,62,3.3,8.4),s(a,l,-1,106,2.6,16.6);function r(a,l){let c=Me(a),u=qt(c,l),h=qt(Me(a+.24),l),d=qt(c,l+.24),f=h.sub(u).cross(d.sub(u));return f.y*f.y>.31*f.lengthSq()}function o(a,l){if(r(a,l))return l;for(let c=1;c<=8;c++)for(let u of[1,-1]){let h=l+Math.sign(l)*u*c*2.33;if(!(h*Math.sign(l)<5.6||Math.abs(h)>26)&&!i(a,h,12)&&r(a,h))return h}return l}for(let a=XA.length;a<n.length;a++)n[a][1]=o(n[a][0],n[a][1]);return Kb(t,i,r),n.sort((a,l)=>a[0]-l[0])}var Yb;function JA(){return Yb??=Xb()}function jA(n,e,t=65){let{p:i,c:s}=n,r=i.length/t,o=(t-1)/32;for(let a of JA()){let l=a[0];if(l<e-6)continue;if(l>e+38)break;let c=a[1],u=Math.sign(c),h=qt(Me(l),c),d=.98+.128*a[2],f=1/(d*d),p=Math.max(0,Math.ceil((l-e-6)*o)),A=Math.min(t-1,Math.floor((l-e+6)*o));for(let m=p;m<=A;m++){let g=m*r+(u>0?r*.5:0),w=g+r*.5;for(let y=g;y<w;y+=3){let v=u*(i[y]-h.x);if(v<-d)continue;if(v>d)break;let S=i[y+1]-h.y,_=i[y+2]-h.z,E=Math.max(0,v*an.x+_*an.z),x=1-(v*v+.39*S*S+_*_+.57*E*E)*f;if(x<=0)continue;let b=x*x,C=b*(.49+.42*b*b);s[y]*=1-C,s[y+1]*=1-.95*C,s[y+2]*=1-.82*C}}}}function YA(n,e){let t=n.onBeforeCompile;return n.onBeforeCompile=i=>{t.call(n,i),i.uniforms.larchTime=e,i.vertexShader=`uniform float larchTime; attribute float flex;
`+i.vertexShader.replace("#include <begin_vertex>",`
     #include <begin_vertex>
     float ridge=dot(position.xz,vec2(.31,-.18))+.24*position.y;
     float gust=sin(ridge-1.83*larchTime);
     float ripple=sin(3.21*ridge+position.y*1.1-4.9*larchTime);
     transformed+=flex*vec3(.76*gust+.16*ripple,.27*ripple-.13*gust,.43*gust-.08*ripple);
   `)},n}function ZA(n,e){let t=Ct(new Rt({map:n.stone,normalMap:n.stoneN,normalScale:new Je(.78,.32),vertexColors:!0,roughness:.97,side:rt}),"larchBark",{},`
    // Wide splits survive mip filtering at speed. Suppress the small
    // ridges as soon as the stem spans only a few pixels.
    float barkRing=vMapUv.x*31.416+.51*sin(9.*vMapUv.y+18.85*vMapUv.x);
    float split=abs(sin(barkRing+.77*sin(12.566*vMapUv.x+2.6*vMapUv.y)));
    diffuseColor.rgb*=.99-.55*(1.-smoothstep(.03,.54,split))*(1.-smoothstep(.46,2.,fwidth(barkRing)));
 `,"","reflectedLight.directSpecular*=.073;"),i={map:n.needles,alphaTest:.35,side:rt},s=Ct(new Rt({...i,vertexColors:!0,roughness:.96,alphaToCoverage:!0}),"larchSprays",{},`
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
 `),r=new Ki({...i,depthPacking:Pr});return r.customProgramCacheKey=()=>"larchShadow",{bark:t,needles:YA(s,e),depth:YA(r,e),trees:JA()}}function Mh(n,e,t,i,s,r,o=!1){let a=new cs,l=new cs,c=new cs,u=new cs,h=new Yr,d=0;for(let f=0;f<e.length;f++){let p=e[f];f&&(d+=p.distanceTo(e[f-1])),c.subVectors(e[Math.min(f+1,e.length-1)],e[Math.max(f-1,0)]).normalize(),o?a.set(c.y,-c.x,0):a.set(c.z,0,-c.x),a.normalize(),l.crossVectors(c,a);for(let A=0;A<=i;A++){let m=r+2*Jt*A/i,g=o?Ni(m*5+d*.43)+.58*Ni(m*3+d*.92):0,w=t[f]*(1+g*(f<3?.162:.062));if(u.copy(p).addScaledVector(a,w*or(m)).addScaledVector(l,w*Ni(m)),h.copy(s),o){let v=U(.52,1.44,d),S=.39+.61*v-.29*U(1.9,4.6,d);h.multiplyScalar(S*(1+.235*g)),h.r*=.76+.24*v}let y=n.add(u,A/i,d*.35,h);f&&A&&n.link(y,i+1)}}}var ha=[.49,.007,.506,.868,.992],Op=[.992,.504,.569,.842,.933],Xr=[.499,.007,.08,.356,.418],qA=[new Yr(.82,1.04,.82),new Yr(.76,.815,.69),new Yr(.83,1.195,.91)],qb=new Yr(.61,.74,1.21);function Jb([n,e,t,i,s],r,o,a,l){let{rand:c,rng:u}=It(Math.floor(n*100),18513),h=Me(n),d=qt(h,e),f=!s&&Math.abs(e)<15.7,p=c(0,2*Jt),A=c(-.05,.019),m=c(-.039,.042),g=c(-.027,.027),w=c(-.023,.022),y=t*c(.009,.014),v=t*(s?c(.187,.252):c(.17,.232)),S=Math.min(v,.69*(Math.abs(e)-4.08)),_=s||i?c(.073,.159):c(.104,.245),E=(i?qb:qA[Math.floor(u()*qA.length)]).clone().multiplyScalar(c(.83,1.1)),x=new Yr(.57,.51,.47).multiplyScalar(c(.63,.94)),b=x.clone().multiplyScalar(.62);function C(te){let $=Ni(te*Jt);return new cs(d.x+t*(A*te+g*$),d.y+t*te,d.z+t*(m*te+w*$+.003*te*Ni(te*15+p)))}let M=s?[-.48/t,0,.04,.16,.41,.69,.86,1]:[-.48/t,0,.026,.067,.135,.245,.37,.49,.59,.67,.758,.84,.91,.965,1];if(Mh(r,M.map(C),M.map((te,$)=>y*($<3?[2.27,1.93,1.24][$]:1.035-te)),s?5:f?11:8,x,p,!0),f)for(let te=0;te<5;te++){let $=p+te*2*Jt/5+c(-.21,.21),oe=or($),K=Ni($),q=d.clone().add(new cs(oe*y*3.4,-y*4.6-.23,K*y*3.4));Mh(r,[C(.026),d.clone().add(new cs(oe*y*1.66,.015,K*y*1.66)),q],[y*.43,y*.39,y*.1],4,x,$)}if(!s)for(let te=0;te<6;te++){let $=c(.056,_),oe=p+te*2.4,K=C($),q=y*c(1.9,5.3),J=K.clone().add(new cs(or(oe)*q,c(-.16,.41)*q,Ni(oe)*q));Mh(r,[K,J],[y*.14,y*.039],3,b,oe)}let B=new cs,I=new Yr,P=s?1:f?3:2;function F(te,$,oe,K,q,J,me,de,he,Ee){let[Ae,Ie,Pe,Xe,ut]=he,et=or($),ht=Ni($),xt=Ni(J),nt=or(J)*me,Oe=xt*me,X=Ee??c(-.17,.17),Bt=oe*c(.033,.061),lt=Ee===void 0&&oe<.134*t?Math.max(1,P-1):P,R=ie((te.y-d.y)/t,0,1),T=de*(.94+.14*(et*an.x+ht*an.z));for(let G=0;G<=lt;G++){let Q=G/lt,Y=Q*(1-Q)*4,ce=te.y+K*Y+q*Q,pe=X*oe*Y,j=T*(.208+.129*R+.737*Q+.087*Y),ne=Ee===void 0?Q:U(2/3,1,Q);for(let ue=0;ue<3;ue++){let we=ue===0?Pe:ue===1?Xe:ut,xe=(we-Xe)/(ut-Pe),ve=xe*(.81+.29*Y),Be=Oe*ve+pe;B.set(te.x+oe*Q*et-Be*ht,ce+nt*ve-me*.16*Math.abs(xe)*Y,te.z+oe*Q*ht+Be*et),I.copy(E).multiplyScalar(j*(1+.405*xe)),i||(I.r*=.86+.14*Q+.042*R,I.g*=.93+.073*R+.084*xe);let Le=o.add(B,ye(Ae,Ie,Q),we,I);a.push(Bt*(.81*ne+.45*Math.abs(xe)));let He=.47+.36*Q,W=xe*xt+.43*X*(1-2*Q);l.push(He*et-W*ht,.41+.36*Q+.86*xe,He*ht+W*et),G&&ue&&o.link(Le,3)}}}let N=Math.round(s?6+.22*t:(f?9:8)+.38*t),D=(1-_)/N,k=c(0,Jt*2),O=c(.09,.27),V=c(.18,.37),H=p;for(let te=0;te<N;te++){let $=(te+c(.02,.72))/N,oe=_+(1-_)*$,K=c(.79,1.13),q=c(.79,1.07),J=(.81+.19*U(0,V,$))*(1-.87*U(V*.86,1.12,$)),me=s?Math.floor(c(3,4.6)):Math.floor(c(3.1,5.6))+(i?1:0);H+=c(1.8,2.95);for(let de=0;de<me;de++){let R=function(G){let Q=4*G*(1-G),Y=X*Pe*Q;return new cs(Ae.x+G*Pe*Bt-Y*lt,Ae.y+G*ut+Xe*Q,Ae.z+G*Pe*lt+Y*Bt)},he=H+2*Jt*de/me+c(-.41,.41),Ee=oe+D*c(-.41,.39),Ae=C(Ee),Pe=ye(S,v,U(2.8,6.1,Ae.y-h.y))*J*K*c(.75,1.16)*(1+O*or(he-k)),Xe=-Pe*c(.079,.193),ut=Pe*(c(-.21,.17)+.54*$*$),et=q*c(.82,1.14)*(.65+.45*Ee),ht=(s?c(.69,.98):c(.48,.73))*Pe+.016*t*$*$;if(s){let G=u()<.5?1:-1;F(Ae,he,Pe,0,ut,G*c(.02,.51),ht,et*.91,i?Xr:ha),F(Ae,he+G*c(.27,.69),Pe*.96,0,ut+.07*Pe,-G*c(.79,1.48),ht,et,i?Xr:(te+de)%3?ha:Op);continue}let xt=y*(1-.83*Ee)*c(.13,.21),nt=u()<.5?1:-1,Oe=nt*c(.02,.47),X=c(-.17,.17),Bt=or(he),lt=Ni(he),T=R(1/P);(f||te<N-3)&&Mh(r,[Ae,T,R(f?2/3:.78)],[xt,xt*.57,xt*.13],f?4:3,b,he),F(Ae,he,Pe,Xe,ut,Oe,ht,et,i?Xr:(te+de)%5?ha:Op,X),F(Ae,he+nt*c(.19,.57),Pe*c(.75,1.05),Xe*.74,ut+.097*Pe,nt*c(.78,1.39),ht*1.12,et*1.09,i?Xr:ha),(f||u()<.54)&&F(T,he-nt*c(.46,.93),Pe*c(.45,.73),Xe*.45,ut*.48+Pe*.056,-nt*c(.22,1.07),ht*.93,et*1.07,i?Xr:Op)}}let ee=Math.round(N*(s?2.16:i?1.95:1.55));for(let te=0;te<ee;te++){let $=(te+u())/ee,oe=p+2.4*te+c(-.29,.29),K=t*ye(.094,.036,$)*(s?1.28:1);F(C(ye(_+.034,.967,$)),oe,K*c(.58,1.15),-K*.1,t*c(.036,.073)*(s?1.3:1),c(-1.04,1.04),K*1.14,c(.65,1.05),i?Xr:ha)}for(let te=0;te<5;te++){let $=p+te*2.4;F(C(c(.935,.978)),$,t*c(.012,.036),-.006*t,c(.048,.084)*t,c(-1.1,1.1),t*.026,1.15,i?Xr:ha)}}function*$A(n,e,t,i){let s=new t,r=new t,o=[],a=[];for(let h of i.trees){if(h[0]>=e)break;h[0]<n||(Jb(h,s,r,o,a),yield)}if(!s.idx.length)return[];let l=s.bake(i.bark,"\u0421\u0442\u0432\u043E\u043B\u044B",!0);yield;let c=new At;for(let[h,d,f]of[["position",r.p,3],["uv",r.t,2],["color",r.c,3],["normal",a,3],["flex",o,1]])c.setAttribute(h,new ct(d,f));c.setIndex(r.idx),c.computeBoundingSphere();let u=new st(c,i.needles);return u.name="\u041A\u0440\u043E\u043D\u044B",u.castShadow=u.receiveShadow=!0,u.customDepthMaterial=i.depth,[l,u]}var jb=z,Fc=Ge,{abs:e2,min:Gp,max:Lc}=Math;function t2(n){let e=0;for(let[t,i]of Xo)e=Lc(e,(1-U(2,27,e2(n-t)))*Gp(1.11,i/5));return e}function Zb(n){let e=.55+.47*rn(.014*n-.65)+.27*rn(.047*n-.34)+.18*Ce(.061*n,35);return ie(Lc(e,t2(n),1-U(8,41,n)),0,1)}function $b(n){return ie(Lc(.31+.3*rn(.024*n-1.42)+.46*Ce(.019*n,4.7)+.21*Ce(n*.054,9),t2(n)),0,1.1)}function n2(n){return(e,t)=>{let i=n(e,t),s=e2(t);if(s<4.4)return i;if(t>0)return i.y-=(1.08+.39*rn(e.s*.015))*Lc(0,s-5)*U(4.5,15,s),i;let r=e.s,o=$b(r),a=4.48+.38*Ce(.49*r,7.1)+.09*rn(1.77*r),l=U(a,a+1.6+.41*Ce(.15*r,2),s),c=$t(.257*r,.77*s),u=U(4.44,6,s);if(i.y+=o*(l*(6.35+1.4*Ce(.126*r,5)+2.05*c)+u*Gp(9,Lc(0,s-6))*.47)*(1-.78*U(12,48,s)),s<23){let d=o*u*(1-U(12,23,s))*(.55*Ce(r*.45,s*.63)+.25*rn(.66*r+s*1.67)+.23*c);i.x+=e.co*d,i.z+=e.si*d}return i}}function Qp(n){let e=Math.floor(n/32);return e<5||e>=9&&e<20||e>=27&&e<35||e>=42&&e<62||e>=74&&e<84||e>=92&&e<106}function i2(n,e){let t=o=>new Rt({side:rt,vertexColors:!0,...o}),i=Ct(t({map:n.bank,normalMap:n.bankN,normalScale:new Je(.47,.47),roughness:.72}),"lava",{grit:Ui},`
   float grain=texture2D(grit,loc.xz*.19).r;
   float chip=texture2D(grit,(loc.xz-vec2(loc.y*.53))*.047).r;
   float moss=smoothstep(.42,.79,.53*chip+.47*grain+.084*sin(loc.y*1.3));
   float lithic=dot(diffuseColor.rgb,vec3(.31,.58,.11));
   diffuseColor.rgb=mix(vec3(.77,.824,.91),vec3(.65,.94,.331),moss)*lithic*(.53+.76*chip);
 `,"","reflectedLight.directSpecular*=.40;"),s=Ct(t({map:n.laurel,roughness:.67,alphaTest:.39,alphaToCoverage:!0}),"fronds",{humidity:Ui},`
    float moisture=texture2D(humidity,vec2(loc.x-loc.y,loc.z+loc.y)*.048).r;
    diffuseColor.rgb*=vec3(.69,.85,.82)*(.73+.49*moisture);
  `,`
    normal=normalize(.63*normal+mat3(viewMatrix)*vec3(0.,.61,0.));
  `,`
    vec3 incoming=mat3(viewMatrix)*coastKey;
    float trans=pow(max(0.,dot(-normalize(vViewPosition),incoming)),2.6);
    reflectedLight.indirectDiffuse+=diffuseColor.rgb*(vec3(.046,.089,.025)+trans*sunPass*exposurePool*vec3(1.77,1.48,.65));
    reflectedLight.directSpecular*=.27+.33*moisture;
  `),r=s.onBeforeCompile;return s.onBeforeCompile=(o,a)=>{r(o,a),o.uniforms.seconds=e,o.vertexShader=`uniform float seconds;
`+o.vertexShader.replace("#include <project_vertex>",`
     float reach=mod(uv.y*2.,1.);
     if(uv.x>.5&&uv.y<.5)reach=1.-reach;
     float breeze=.018*sin(dot(position.xz,vec2(.73,.56))-2.28*seconds)+.008*sin(position.y*1.75+3.46*seconds);
     transformed.xz+=vec2(.8,-.4)*reach*reach*breeze;
     #include <project_vertex>
   `)},{lava:i,liana:s}}function*s2(n,e,t,i,s){let r=new t,{rand:o,rng:a}=It(n,14297),l=(u,h,d)=>{let f=Me(u),p=pt(f,h);return p.y+=d,p};function c(u,h,d,f,p,A,m=!1){let g=new Fc(A,A,A),w=o(0,2),y=o(.1,.77),v=s?0:o(.015,.033),S=m?.05:.013,_=3.925-S+p,E=4.321+S,x=s?[[_,d],[_,d+f],[E,d+f],[E,d]]:[[_+.024,d],[_,d+.021],[_-.004,d+f-v],[_+.022,d+f],[E-.02,d+f],[E,d+f-.025],[E,d]],b=[],C=[];for(let M=0;M<x.length;M++){let[B,I]=x[M],P=s?.84:[.39,.68,.96,1.18,1.08,.88,.34][M],F=g.clone().multiplyScalar(P),N=M===0||M===x.length-1?.004:0,D=y+I*.73+(B-_)*.63;b.push(r.add(l(u+N,B,I),w,D,F)),C.push(r.add(l(h-N,B+(B<4?.006*a():0),I),w+(h-u)*.86,D+o(-.004,.003),F)),M&&r.face(b[M-1],C[M-1],C[M],b[M])}if(!s)for(let M=2;M<x.length;M++)r.idx.push(b[0],b[M-1],b[M],C[0],C[M],C[M-1])}for(let u=n;u<e;u+=2){if((u-n)%4===0&&(yield),s){c(u,u+2,-.37,1.015,0,.49);continue}for(let h=0;h<4;h++)c(u+h*.5,u+(h+1)*.5,-.35,.91,.068,.094)}if(!s)for(let[u,h,d,f]of[[-.19,.338,.555,!1],[.151,.178,.43,!1],[.332,.184,.546,!1],[.52,.118,.89,!0]]){for(let p=n;p<e-.001;){let A=Gp(e,p+d*o(.66,1.42)),m=e-A<d*.48?e:A;c(p+.002,m-.002,u,h+o(-.012,.003),o(-.017,.02),o(.31,.81)*(f?1.13:1),f),p=m}yield}return r.bake(i,"\u0411\u0430\u0437\u0430\u043B\u044C\u0442\u043E\u0432\u044B\u0439 \u043F\u0430\u0440\u0430\u043F\u0435\u0442",!s)}function bh(n,e,t,i,s,r,o,a,l,c=0){let u=t%2*.5,h=t<2?.5:0,d=es(i),f=rn(i),p=t===3;for(let A=0;A<=4;A++){let m=A*.25,g=rn(Math.PI*m),w=l.clone().multiplyScalar((p?.75:.43)+.58*m);for(let y=-1;y<=1;y++){let v=.5*s*y+.115*s*m*m*rn(c+.77),S=o*m+.064*s*g*y*y,_=v*d-f*S,E=v*f+d*S,x=(p?-1:1)*r*m+a*g-.066*r*y*y*m,b=n.add(new jb(e.x+_,e.y+x,e.z+E),u+.25+.246*(c%2===0?y:-y),h+.006+.488*(p?1-m:m),w);A&&y>-1&&n.link(b,3)}}}function*r2(n,e,t,i,s){let{rng:r,rand:o}=It(n,639),a=new t;for(let l=0;l<Math.ceil((e-n)*6.9);l++){(l&15)===0&&(yield);let c=o(n,e),u=Zb(c),h=r()<.73,d=o(4.12,8.8);if(!h&&(d<4.43||u<.5&&r()>.19)||r()>.57+.38*u)continue;let f=s(c,h?-d:d);f.y-=.03;let p=o(0,Math.PI*2),A=o(.48,1.14)*(.82+.53*u)*U(3.83,4.67,d),m=r();if(m<.39){let g=new Fc(10208645).multiplyScalar(o(.65,1.26));for(let w=0;w<7;w++){let y=o(.56,.88)*A;bh(a,f,0,p+2.398*w,y,o(.26,.86)*A,y*o(.49,.97),y*o(.19,.42),g,w)}}else if(m<.63){let g=new Fc(12180411).multiplyScalar(o(.53,1.13));for(let w=0;w<3;w++)bh(a,f,1,p+1.81*w,A*1.28,A,.17*A,0,g,w)}else if(m<.83&&h&&d>5.24){let g=new Fc(10930072).multiplyScalar(o(.63,1.48)),w=Me(c);f.x+=w.co*.08,f.z+=w.si*.08,bh(a,f,3,1.57-w.a,A*1.71,A*o(.91,2.1),-.29*A,-.012,g,l)}else{let g=new Fc(10534041).multiplyScalar(o(.78,1.3));for(let w=0;w<3;w++)bh(a,f,2,p+2.399*w,A*1.51,A*1.18,.38*A,.08,g,w)}}return a.bake(i,"\u041F\u0430\u043F\u043E\u0440\u043E\u0442\u043D\u0438\u043A\u0438",!0)}var eS=0,tS=1,nS=2,iS=3,o2=4,Hp=9.80665;function a2(n){let e=new Mt({transparent:!0,depthWrite:!1,side:rt,toneMapped:!1,uniforms:{clock:n,field:{value:Ui},key:{value:an}},vertexShader:`
     uniform float clock;
     uniform vec3 key;
     attribute vec4 flow,drift;
     varying vec2 st;
     varying vec4 ribbon;
     varying vec3 light;
     varying float flight;
     void main(){
       st=uv;flight=flow.z;
       ribbon=flow;
       vec3 p=position;
       float mist=0.,size=drift.w;
       vec2 corner=vec2(0.);
       if(flow.x>2.5){
          float age=fract(flow.y+clock/flow.z);
          p+=drift.xyz*age;
          vec3 speed=drift.xyz/flow.z;
          if(flow.x>3.5){
             float g=4.903325*flow.z;
             p.y+=g*flow.z*age*(1.-age);
             speed.y+=g*(1.-2.*age);
             vec2 motion=(mat3(viewMatrix)*speed).xy;
             float len=max(.001,length(motion));
             vec2 axis=motion/len;
             corner=vec2(axis.y,-axis.x)*(size*st.x)+axis*(st.y*(size+min(.046,.0048*len)));
          }else{
             corner=size*(.46+.76*age)*st;
             mist=age;
          }
          ribbon.w*=smoothstep(.0,.11,age)*(1.-smoothstep(.6,1.,age));
       }else{
          // A slight, convected deflection. Endpoints stay on the lip
          // and in the plunge pool for every phase of the animation.
          float wave=(uv.y*flow.z-clock)*14.1+flow.y*42.;
          float pulse=.57*sin(wave+uv.x)+.43*sin(1.61*wave-uv.x*2.7);
          p.xz+=drift.xy*(drift.w*pulse*uv.y*(1.-uv.y)*4.);
          ribbon.z=drift.z;
       }
       vec3 view=cameraPosition-p;
       float d=max(.01,length(view));
       float glow=max(.0,dot(-view/d,key));
       light=vec3(.60,.739,.831)+vec3(.489,.403,.266)*pow(glow,5.);
       ribbon.w*=1.-smoothstep(68.,119.,d);
       vec4 mv=viewMatrix*vec4(p,1.);
       mv.xy+=corner;
       gl_Position=projectionMatrix*mv;
       if(mist>0.)ribbon.z=mist;
     }`,fragmentShader:`
     uniform sampler2D field;
     uniform float clock;
     varying vec2 st;
     varying vec4 ribbon;
     varying vec3 light;
     varying float flight;
     float cloud(vec2 q){return texture2D(field,(q+.5)/256.).r;}
     void main(){
       float kind=ribbon.x,seed=ribbon.y;
       float alpha=ribbon.w;
       vec3 col;
       if(kind>2.5){
          float r=dot(st,st);
          if(r>=1.)discard;
          if(kind>3.5){
             col=light*(.74+.79*seed);
             alpha*=1.-smoothstep(.044,.95,r);
          }else{
             vec2 q=vec2(86.*seed,78.*seed-ribbon.z*2.)+st*2.3;
             col=light;
             alpha*=pow(1.-r,2.)*(.46+.64*cloud(q)+.49*cloud(q*2.6));
          }
       }else{
          float width=ribbon.z;
          vec2 uv=vec2(st.x*width,st.y);
          if(kind<.5){
             float channel=cloud(vec2(5.,2.8)*uv+19.*seed);
             alpha*=(1.-smoothstep(.38,1.,abs(st.x)+.27*(channel-.42)))*
                    smoothstep(.0,.14,st.y)*(1.-smoothstep(.84,1.,st.y));
             col=vec3(.013,.029,.031)*(.61+channel);
          }else if(kind>1.5){
             vec2 q=vec2(4.,3.)*uv+seed*74.;
             q.y-=clock*1.74;
             float whirl=cloud(q);
             float foam=cloud(q*4.2+whirl);
             float edge=1.-smoothstep(.23,1.,dot(vec2(st.x,2.*st.y-1.),vec2(st.x,2.*st.y-1.))+.55*(whirl-.52));
             col=light*(.17+.77*foam+.49*whirl);
             alpha*=edge*smoothstep(.22,.75,foam*.62+whirl*.38);
          }else{
             // st.y measures elapsed flight time. Spatial streaks
             // lengthen as the stream accelerates into the pool.
             float age=st.y;
             float phase=age*flight-clock;
             vec2 q=vec2(uv.x*7.26+113.*seed,phase*7.64+58.*seed+.43*st.x);
             // The narrow edge ribbons are often seen almost end-on.
             // Limit their cross-stream footprint so a grazing angle
             // cannot average away every ripple along the entire jet.
             float roll=textureLod(field,(q+.5)/256.,0.).r;
             q.x+=1.07*(roll-.5)+.45*age;
             float streak=textureLod(field,(q*vec2(2.48,1.67)+.5)/256.,.21).r;
             float thread=cloud(q*vec2(6.52,3.54)+streak*.42);
             float filaments=.29*roll+.56*streak+.15*thread;
             float edge=abs(st.x+.41*(roll-.5))+(.85+.79*age)*(.5-filaments);
             float froth=smoothstep(.384,.65,filaments+.015*age);
             float splash=smoothstep(.83,1.,age);
             col=light*(.159+.637*froth+.071*splash);
             col+=vec3(.29,.259,.196)*smoothstep(.601,.85,thread*.49+streak*.51);
             alpha*=(1.-smoothstep(.28,.99,edge))*(.065+.695*froth+.126*splash);
             alpha*=.63+.58*thread;
             alpha*=smoothstep(.0,.072,age);
          }
       }
       gl_FragColor=vec4(col,clamp(alpha,.0,.92));
     }`});return e.forceSinglePass=!0,e}function*c2(n,e,t,i){let s=Xo.find(([O])=>O>=n&&O<e);if(!s)return;let[r,o,a]=s,{rng:l,rand:c}=It(Math.round(r*10),12847),{co:u,si:h}=Me(r),d=new z(u,0,h),f=pt(Me(r),-Mn).y+o,p=U(4.28,6.51,o),A=U(.17,.95,a),m=r+.105+.092*A,g=4.27-.18*p,w=.5*a,y=[],v=[],S=[],_=[],E=[];function x(O,V,H,ee,te,$,oe,K){y.push(O.x,O.y,O.z),v.push(V,H),S.push(ee,te,$,oe),_.push(...K)}function b(O,V,H,ee,te,$){let oe=y.length/3,K=Array.from({length:O+1},(q,J)=>$(2*J/O-1));for(let q=0;q<=V;q++)for(let J=0;J<=O;J++){let{point:me,seconds:de,w:he,sway:Ee}=K[J],Ae=q/V;if(x(me(Ae),2*J/O-1,Ae,H,te,de,ee,[u,h,he,Ee]),!J||!q)continue;let Ie=oe+q*(O+1)+J;E.push(Ie-O-2,Ie-O-1,Ie,Ie-O-2,Ie,Ie-1)}}function C(O,V,H){let ee=t(O,-V).addScaledVector(d,H);return ee.y+=H,ee}function M(O){let V=4.31,H=V;do V=H,H+=.12;while(H<7.6&&t(O,-H).y<f);for(let ee=0;ee<7;ee++){let te=(V+H)*.5;t(O,-te).y<f?V=te:H=te}return(V+H)*.5}function B(O,V,H){let ee=M(O),te=t(O,-ee).addScaledVector(d,-.022),$=t(V,-H);$.y+=.004;let oe=.36-.18*p,K=(Math.sqrt(oe*oe+2*Hp*(te.y-$.y))-oe)/Hp;return{start:ee,p:te,foot:$,seconds:K}}let I=a*.84+.22;b(13,25,eS,.62,l(),O=>{let V=r+O*I,H=M(V)+.22;return{seconds:1,w:I,sway:0,point:ee=>C(V+(m-r)*ee,ye(H,3.8,ee),.022)}}),yield;function P(O,V,H,ee,te,$){let oe=l();b($,21,tS,te,oe,K=>{let q=r+w*(O+K*V),J=m+w*(O*1.22+K*V*1.27)+H,me=g+ee+.038*Math.cos(4.41*K+oe*22),{start:de,p:he,foot:Ee,seconds:Ae}=B(q,J,me);return{seconds:Ae,w:w*V,sway:p*(.047+.091*A),point:Ie=>{let Pe=Ie*(1-Ie),Xe=he.clone().lerp(Ee,Ie);if(Xe.y+=.5*Hp*Ae*Ae*Pe,Xe.addScaledVector(d,Pe*(.83*p+.16*Math.sin(K*6.28+oe*17)-.41*ee)),p===1)return Xe;let ut=C(ye(q,J,Ie),ye(de,me,Ie*(.34+.66*Ie)),.029);return Xe.lerp(ut,1-p)}}})}P(0,.91,0,0,.72+.24*A,10),yield,P(-.82,.29,-.048,-.061,.61,4),P(.86,.23,.054,.049,.65,4),p>.05&&(P(.36,.25,-.06,-.128,.51,4),P(-.29,.34,.075,.119,.46,4));let F=a*.71+.224;yield,b(11,9,nS,.55+.34*p,l(),O=>({seconds:1,w:F,sway:0,point:V=>C(m+O*F+.12*(V-.5),ye(4.53,3.744,V),.021)}));function N(O,V,H,ee,te,$){let oe=y.length/3,K=l(),q=[H.x-V.x,H.y-V.y,H.z-V.z,ee];for(let[J,me]of[[-1,-1],[1,-1],[1,1],[-1,1]])x(V,J,me,O,K,te,$,q);E.push(oe,oe+1,oe+2,oe,oe+2,oe+3)}for(let O=0;O<Math.round(4+13*p);O++){let V=m+c(-F,F)*.72,H=C(V,g+c(-.048,.069),.043),ee=H.clone().addScaledVector(d,c(-.088,.038));ee.y+=c(.34,.95)*(.47+.73*p),ee.x+=h*.22,ee.z-=u*.22,N(iS,H,ee,c(.099,.205),c(.57,1.32),.117+.081*A)}for(let O=0;O<Math.round(17+93*A+31*p);O++){let V=m+c(-F,F)*.75,H=C(V,g+c(-.065,.07),.022),ee=C(V+c(-.29,.58),c(3.796,4.354),.012),te=c(.18,.42)+p*c(.046,.327);N(o2,H,ee,c(.004,.016),te,c(.38,.86))}if(p>.05)for(let O=0;O<Math.round(61*p);O++){O%18===0&&(yield);let V=c(-1.155,1.155),{p:H,foot:ee,seconds:te}=B(r+w*V,m+w*V*1.46,c(3.838,4.337));N(o2,H,ee,c(.004,.014),te*c(.934,1.015),c(.33,.86))}let D=new At;for(let[O,V,H]of[["position",y,3],["uv",v,2],["flow",S,4],["drift",_,4]])D.setAttribute(O,new ct(V,H));D.setIndex(E),D.computeBoundingSphere(),D.boundingSphere.radius+=1.13;let k=new st(D,i);return k.name="\u041A\u0430\u0441\u043A\u0430\u0434",k}var cn=z,Sh=Ge,{sin:ls,cos:qr}=Math,sS=[[16,-7.7,5.3,1],[39,-8.7,6.6,2],[60,8.5,6.8,1],[77,-12,7.3,3],[93,6.8,8.4,1],[107,-6,6.5,1],[152,-10,5.2,2],[220,7.4,7.6,1],[247,-8.7,8.4,4],[283,-17,9,3],[331,-6,5.1,2],[387,8,7.7,1],[421,-8.3,6.1,1],[490,6.3,8.2,2],[516,9.3,10,3],[544,-6.8,9.7,4],[570,6.9,7.8,2],[607,-12,7.9,2],[691,-7.4,6.8,2],[766,-14,8,4],[811,7.1,6.3,1],[874,-7.2,6.6,1],[997,7.6,8.6,1],[1018,-5.7,8.7,2],[1046,-16,10.6,5],[1093,-14,8.3,3],[1203,-7,7.4,1],[1266,8.8,8.4,2],[1354,-6,8,2],[1410,-10,6.6,2],[1497,-7,6,1],[1567,7.5,8,2],[1608,-7.2,6.1,2],[1624,7.1,7.2,2],[1679,-12,9.2,5],[1823,-6,7.6,2],[1889,8.2,7.6,1],[1904,-8.1,6.5,2],[1977,-13,7.2,3],[2093,-13,8,4],[2141,6,7.8,2],[2183,7.6,8.6,3],[2241,-6.8,7,1],[2317,8,9.3,2],[2424,-11,8.2,3],[2458,6.6,7.6,1],[2502,-6.2,7.6,3],[2542,8.2,7.6,1],[2594,-10.3,7.6,1],[2637,6.1,8.7,1],[2663,-6.8,9.2,4],[2691,8.1,10.2,3],[2740,-11,8.4,3],[2868,-7,6.8,2],[2947,7.5,6.4,1],[3007,8.4,9,2],[3082,-9.6,6.5,2],[3140,6.3,8,1],[3268,-6.5,8.8,3],[3318,-7.6,8.4,3],[3419,-9.8,8.6,2],[3465,7.8,6.9,1],[3541,-10,6.4,2],[3612,-8,7.8,2]];function l2(n){let e=Ct(new Rt({map:n.stone,normalMap:n.stoneN,normalScale:new Je(.47,.47),roughness:.95,vertexColors:!0,side:rt}),"bark",{},`
   // The stone normal supplies irregular grain beneath the vertical ridges.
   float barkU=vMapUv.x+.013*sin(vMapUv.y*16.+4.*sin(vMapUv.x*6.283));
   float braid=sin(100.53*barkU+1.79*sin(barkU*43.98+vMapUv.y*4.2));
   float ridges=1.-smoothstep(.07,.41,abs(braid));
   float fade=1.-smoothstep(.08,.51,fwidth(100.53*barkU));
   diffuseColor.rgb*=vec3(1.13,1.08,1.03)*(1.-.41*ridges*fade);
 `,"","reflectedLight.directSpecular*=.15;"),t=Ct(new Rt({map:n.veg,vertexColors:!0,side:rt,roughness:.97,alphaTest:.47,alphaToCoverage:!0}),"cypress",{},"",`
   normal=normalize(.46*normal+mat3(viewMatrix)*vec3(0.,.77,0.));
 `,`
   float through=pow(max(0.,dot(normalize(vViewPosition),-mat3(viewMatrix)*coastKey)),3.);
   reflectedLight.directSpecular*=.04;
   reflectedLight.directDiffuse*=.78;
   reflectedLight.indirectDiffuse+=diffuseColor.rgb*(vec3(.11,.18,.07)+through*exposurePool*vec3(1.7,1.15,.42));
 `),i=Ct(new Rt({roughness:.88,vertexColors:!0,side:rt}),"flowers",{},"",`
   normal=normalize(.47*normal+mat3(viewMatrix)*vec3(0.,.6,0.));
 `,`
   reflectedLight.indirectDiffuse+=diffuseColor.rgb*vec3(.48,.4,.32);
 `);return{bark:e,crowns:t,blooms:i}}function rS(n,e,t,i,s){let{rand:r,rng:o}=It(Math.floor(n*10),58934),a=qt(Me(n),e);a.y-=.4;let l=r(.092,.31),c=r(-.21,.23),u=r(0,Jt*2),h=new Sh(8946032).multiplyScalar(r(.4,.81));function d(E,x,b){return new cn(a.x+(E-x*l)*t,a.y+x*t,a.z+(b+c*x)*t)}function f(E,x,b,C,M=5){let B=x.clone().sub(E).normalize(),I=new cn(B.y,-B.x,0);I.lengthSq()<1e-4&&(I.x=1),I.normalize();let P=B.clone().cross(I),F=new cn,N=E.distanceTo(x);for(let D=0;D<2;D++)for(let k=0;k<=M;k++){let O=k/M*2*Jt+u,V=(D?C:b)*t;F.copy(D?x:E).addScaledVector(B,D?V*.36:-V*.43).addScaledVector(I,V*qr(O)).addScaledVector(P,V*ls(O));let H=i.add(F,k/M,N*D*.23,h);D&&k&&i.link(H,M+1)}}let p=[a,d(.007,.23,.014),d(-.036,.442,-.016),d(.012,.63,.038),d(-.063,.78,.024),d(-.09,.92,.026)],A=[.056,.03,.023,.017,.012,.004],m=new Ka(p,!1,"catmullrom",.41),g=20,w=12,y=new cn(0,0,1);for(let E=0;E<=g;E++){let x=E/g,b=m.getPoint(x),C=m.getTangent(x),M=new cn().crossVectors(C,y).normalize(),B=new cn().crossVectors(M,C),I=Math.min(4,Math.floor(x*5)),P=x*5-I,F=t*((1-P)*A[I]+P*A[I+1]);for(let N=0;N<=w;N++){let D=N*2*Jt/w+u,k=F*(1+(.071+.114*(1-U(0,.35,x)))*ls(5*D+3.3*x)+.078*ls(3*D+1.9*x)),O=b.clone().addScaledVector(M,k*qr(D)).addScaledVector(B,k*ls(D)),V=.92+.19*qr(D*5+4.1*x)+.089*ls(3*D+8.8*x),H=i.add(O,N/w,x*t*.28,h.clone().multiplyScalar(V));E&&N&&i.link(H,w+1)}}let v=new Sh(8821637).multiplyScalar(r(.5,1.23));function S(E,x,b){let C=t*x,M=v.clone().multiplyScalar(r(.72,1.45));for(let B=0;B<4;B++){let I=b+B*2.39,P=qr(I),F=ls(I),N=C*r(.82,1.29),D=C*r(.54,.91),k=r(.02,.43),O=r(-.17,.23),V=o()<.5;for(let H=0;H<=2;H++){let ee=H*.5,te=M.clone().multiplyScalar(.29+.94*ee);for(let $=-1;$<=1;$++){let oe=($+N*.02)*N*.77,K=C*(k*(.28+ee)+.17-.15*$*$),q=new cn(E.x+P*oe-F*K-C*.24*ee,E.y+D*(ee-.27+O*$-.088*$*$),E.z+F*oe+P*K),J=s.add(q,.75+(V?-$:$)*.244,.006+ee*.486,te);H&&$>-1&&s.link(J,3)}}}}let _=r(.75,1.21);for(let E=0;E<11;E++){let x=u+2.399*E+r(-.18,.18),b=qr(x),C=ls(x),M=p[E<2?1:E<6?2:3],B=r(.16,.42)*_*(1-.021*E),I=r(.5,.75)+.023*E,P=d(b*B*.56,I-.158,C*B*.55),F=d(b*B-.044,I,C*B),N=M.clone().lerp(P,.48).add(new cn(C*.037*t,r(-.044,.021)*t,-b*.032*t));if(f(M,N,.015,.011),f(N,P,.011,.007),f(P,F,.007,.0026),E<7){let D=N.clone().lerp(P,.18),k=D.clone().add(new cn(b*.044+C*.051,.019,C*.039-b*.052).multiplyScalar(t)),O=k.clone().add(new cn(b*.027-.014,.045,.02*C).multiplyScalar(t));f(D,k,.0055,.0031,4),f(k,O,.0031,38e-5,3),f(k,k.clone().add(new cn(C*.051,.008,-b*.047).multiplyScalar(t)),.0023,28e-5,3)}S(F,r(.096,.191),x);for(let D of[-1,1]){let k=d(b*B*.88-C*.106*D-.062,I+r(-.095,.079),C*B*.84+b*.11*D);f(P,k,.007,.002,4),S(k,r(.115,.187),x+D*.76);let O=k.clone().add(new cn((b-.59)*.088,.031,C*.116).multiplyScalar(t));f(k,O,.0035,9e-4,3),S(O,r(.062,.127),x+D*.39)}}S(p[5],.193,u)}function oS(n,e,t){let{rand:i,rng:s}=It(n,4527);for(let r=n;r<e;r+=2)for(let o of[-1,1]){if(Ce(.044*r,4*o)+.55*Ce(r*.27,o+.12)<.19||s()<.22)continue;let a=s()<.25?7689659:s()<.39?16758054:15955981,l=i(4.01,5.38);for(let c=0;c<18;c++){let u=qt(Me(r+i(0,2)),o*Math.max(3.92,l+i(-.54,.54))),h=i(.22,.57)*U(3.6,4.14,l),d=i(.012,.036),f=i(0,Jt*2),p=ls(f)*d,A=new Sh(a).multiplyScalar(i(.65,1.26)),m=new Sh(9343284).multiplyScalar(.45),g=u.x+i(-.105,.06),w=u.y+h,y=u.z+i(-.092,.092);if(t.face(t.add(new cn(u.x-.004,u.y-.04,u.z-.003),0,0,m),t.add(new cn(u.x+.004,u.y-.04,u.z+.003),0,0,m),t.add(new cn(g+.003,w,y+.002),0,0,m),t.add(new cn(g-.003,w,y-.002),0,0,m)),a===7689659){let v=i(-.068,.025),S=i(.079,.147);for(let _=0;_<10;_++){let E=_*.1,x=f+2.4*_,b=(1-E*.62)*d,C=g+v*E,M=w+E*S,B=y+p*E,I=qr(x)*b,P=ls(x)*b,F=A.clone().multiplyScalar(.48+.92*E),N=t.add(new cn(C,M-.017,B),0,0,A),D=t.add(new cn(C+I+P*.43,M,B+P-I*.43),0,0,F),k=t.add(new cn(C+I-P*.43,M+.003,B+P+I*.43),0,0,F),O=t.add(new cn(C+.53*I,M+.021,B+.53*P),0,0,F);t.face(N,D,O,k)}}else{let v=t.add(new cn(g,w-.026,y),0,0,A.clone().multiplyScalar(.4)),S=Array.from({length:8},(_,E)=>{let x=f+E*Jt/4,b=d*(E%2?.83:1);return t.add(new cn(g+qr(x)*b,w+i(-.006,.017),y+ls(x)*b),0,0,A)});for(let _=0;_<8;_++)t.idx.push(v,S[_],S[(_+1)%8])}}}}function*u2(n,e,t,i){let s=new t,r=new t,o=new t;for(let[a,l,c,u]of sS){let{rand:h}=It(a,7446);for(let d=0;d<u;d++){let f=a+(d?d*5.7+h(-1.6,1.6):0),p=d?l+Math.sign(l)*h(.36,5.1):l,A=d?c*h(.63,1.12):c;f>=n&&f<e&&(rS(f,p,A,s,r),yield)}}return oS(n,e,o),[s.bake(i.bark,"\u0421\u0442\u0432\u043E\u043B\u044B",!0),r.bake(i.crowns,"\u041A\u0440\u043E\u043D\u044B",!0),o.bake(i.blooms,"\u0426\u0432\u0435\u0442\u044B")].filter(Boolean)}function aS(){if(typeof document>"u")return null;let n=document.createElement("canvas");n.width=1024,n.height=768;let e=n.getContext("2d");for(let[i,s]of xc.entries()){e.save(),e.translate(256*(i%4),384*Math.floor(i/4));let r=s===ft,o="#fff6d8",a="#ffc062";if(e.fillStyle=r?"#153039":De?"#153856":"#0b514d",e.fillRect(0,0,256,384),e.lineWidth=5,e.strokeStyle=o,e.beginPath(),e.roundRect(11,11,234,362,14),e.stroke(),e.fillStyle=a,e.strokeStyle=a,e.lineWidth=6,De)e.beginPath(),e.arc(161,60,16,0,Math.PI*2),e.fill(),e.lineJoin="round",e.beginPath(),e.moveTo(48,105),e.lineTo(86,65),e.lineTo(105,84),e.lineTo(126,46),e.lineTo(163,98),e.lineTo(184,75),e.lineTo(211,106),e.stroke(),e.strokeStyle=o,e.beginPath(),e.moveTo(75,107),e.lineTo(130,90),e.lineTo(123,111),e.lineTo(160,105),e.stroke();else{e.beginPath(),e.arc(128,87,34,Math.PI,0),e.fill();for(let l of[92,106])e.beginPath(),e.moveTo(59,l+4),e.quadraticCurveTo(89,l-13,125,l),e.quadraticCurveTo(161,l+13,197,l-5),e.stroke()}if(e.textAlign="center",e.fillStyle=o,e.font="bold 132px Arial, sans-serif",e.fillText((s/1e3).toFixed(1).replace(".",","),128,237,203),e.font=r?"bold 44px Arial, sans-serif":"bold 52px Arial, sans-serif",e.fillText(r?"\u0424\u0418\u041D\u0418\u0428":"\u041A\u041C",128,309,207),r)for(let l=0;l<2;l++)for(let c=0;c<12;c++)(l+c)%2===0&&e.fillRect(32+c*16,325+l*16,16,16);else{e.fillStyle=a;for(let l=0;l<5;l++)e.fillRect(59+l*29,334,22,9)}e.restore()}let t=new Er(n);return t.colorSpace=Xt,t.anisotropy=4,t}function h2(){return Ct(new Rt({map:aS(),roughness:.74,metalness:.035,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2}),"timing",{},"","",`
    reflectedLight.indirectDiffuse+=diffuseColor.rgb*vec3(.31,.28,.21);
    reflectedLight.directSpecular*=.18;
 `)}function d2(n,e,t,i){let s=new Ge(10198421),r=new Ge(6842726);for(let[o,a]of xc.entries()){if(a<n||a>=e)continue;let l=a===ft;for(let c of l?[-1,1]:[1]){let p=function(y,v,S,_,E,x,b){let C=[[y-S,v-_],[y+S,v-_],[y+S,v+_],[y-S,v+_]],M=[[],[]];for(let B=0;B<2;B++)for(let[I,P]of C)M[B].push(t.add(f(I,P,E-B*x),I,P,b));t.face(...M[0]),t.face(...M[1].slice().reverse());for(let B=0;B<4;B++){let I=(B+1)%4;t.face(M[1][B],M[1][I],M[0][I],M[0][B])}},u=pt(Me(a),c*4.44),h=pt(Me(a-21),0).sub(u);h.y=0,h.normalize();let d=new z(h.z,0,-h.x),f=(y,v,S)=>{let _=u.clone().addScaledVector(d,y).addScaledVector(h,S);return _.y+=v+1.57,_},A=l?.388:.311;p(0,-.851,.039,1.224,-.029,.064,r),p(0,0,A+.009,1.5*A+.009,-.007,.026,s);let m=o%4*256,g=Math.floor(o/4)*384,w=(y,v)=>i.add(f(y*A,v*A*1.5,0),(m+128+y*126)/1024,1-(g+192-v*190)/768);i.face(w(-1,-1),w(1,-1),w(1,1),w(-1,1))}}}var Vp=Ge;function*f2(n,e,t){let{rng:i,rand:s}=It(n,7801),r=[],o=[],a=[],l=[];function c(d,f,p,A,m,g=0){r.push(d,f,p),o.push(A.r*m,A.g*m,A.b*m),l.push(g)}for(let d of[-1,1]){let f=Math.floor((e-n)*26);for(let p=0;p<f;p++){(p&31)===0&&(yield);let A=s(n,e),m=Me(A),g=.21+Math.pow(i(),1.42)*2.34,w=d*(Mn+g),y=qt(m,w),v=$t(.18*A,.52*w);if(De&&d>0&&g>.9&&g<3&&qt(m,w+.21).y-y.y>.281||v<-.3&&i()<.66)continue;let S=new Vp().lerpColors(new Vp(ke?2572834:9528119),new Vp(ke?6718014:14992782),i()).multiplyScalar(s(.61,1.3)),_=s(.18,.56)*U(.025,.68,g)*ie(1.11+v,.58,1.52);for(let E=0;E<15;E++){let x=s(0,Jt*2),b=_*s(.52,1.2),C=i()<.13;C&&(b=Math.min(.851,b*1.35));let M=es(x),B=rn(x),I=.004+.0054*i(),P=s(0,.24),F=y.x+M*P,N=y.y-.054-s(.01,.08),D=y.z+B*P,k=s(.08,.72)*b,O=-b*s(.02,.36),V=F+.26*(k*M+O),H=D+.26*B*k,ee=F+M*k+O,te=D+B*k,$=r.length/3,oe=s(.72,1.26);if(c(F+I*B,N,D-I*M,S,.23),c(F-I*B,N,D+I*M,S,.23),c(V-.63*I*B,N+b*.54,H+.63*I*M,S,oe*.77,b*.27),c(V+.63*I*B,N+b*.54,H-.63*I*M,S,oe*.77,b*.27),c(ee,N+b,te,S,oe*1.12,b),a.push($,$+1,$+2,$+2,$+3,$,$+3,$+2,$+4),C){let K=(ee-V)*.165,q=(te-H)*.165,J=I*.86;c(ee+K+B*J,N+b+.032,te+q-M*J,S,oe*1.28,b+.03),c(ee+K-B*J,N+b+.032,te+q+M*J,S,oe*.83,b+.03),c(ee+K*2.35,N+b+.069,te+q*2.35,S,oe*1.13,b+.07),a.push($+4,$+5,$+6,$+5,$+7,$+6)}}}}let u=new At;u.setAttribute("position",new ct(r,3)),u.setAttribute("color",new ct(o,3)),u.setAttribute("flex",new ct(l,1)),u.setIndex(a),u.computeVertexNormals(),u.computeBoundingSphere();let h=new st(u,t);return h.name="\u0422\u043E\u043D\u043A\u0438\u0435 \u0441\u0442\u0435\u0431\u043B\u0438",h.receiveShadow=!0,h}function p2(){let n=Ct(new Rt({roughness:.96,vertexColors:!0,side:rt}),"oats",{},"",`
  normal=normalize(normal+mat3(viewMatrix)*vec3(0.,1.4,0.));
 `,`
  reflectedLight.directDiffuse*=.52;reflectedLight.directSpecular*=.027;reflectedLight.indirectSpecular*=.16;
  reflectedLight.directDiffuse+=diffuseColor.rgb*vec3(.105,.058,.031)*exposurePool;
 `),e=n.onBeforeCompile,t={value:0};return n.userData.wind=t,n.onBeforeCompile=i=>{e(i),i.uniforms.windSeconds=t,i.vertexShader=`attribute float flex; uniform float windSeconds;
`+i.vertexShader.replace("#include <begin_vertex>",`
       #include <begin_vertex>
       float wave=sin(.53*position.x-.21*position.z+1.81*windSeconds);
       float tremor=sin(.9*position.z+1.62*position.x+3.45*windSeconds);
       transformed.xz+=flex*vec2(.052*wave+.024*tremor,.026*wave-.015*tremor);
       transformed.y-=flex*.008*(wave+tremor);
     `)},n}var Ls=z,wi=Ge,jn=class{constructor(){this.p=[],this.c=[],this.t=[],this.idx=[]}add(e,t,i,s){return this.p.push(e.x,e.y,e.z),this.t.push(t,i),s&&this.c.push(s.r,s.g,s.b),this.p.length/3-1}face(e,t,i,s){this.idx.push(e,t,i,e,i,s)}link(e,t){this.face(e-t-1,e-t,e,e-1)}bake(e,t,i=!1,s=!0){if(!this.idx.length)return;let r=new At;for(let[a,l,c]of[["position",this.p,3],["uv",this.t,2],["color",this.c,3]])l.length&&r.setAttribute(a,new ct(l,c));r.setIndex(this.idx),r.computeVertexNormals(),r.computeBoundingSphere();let o=new st(r,e);return o.name=t,o.castShadow=i,o.receiveShadow=s,o}};function Jr(n,e,t,i,s=!0){if(!i.length)return;let r=new Ot,o=new _s(n,e,i.length);return o.name=t,o.castShadow=s,o.receiveShadow=!0,i.forEach(([a,l=0,c=1,u=1,h=1,d=0,f=0],p)=>{r.position.copy(a),r.rotation.set(f,l,d,"YXZ"),r.scale.set(c,u,h),r.updateMatrix(),o.setMatrixAt(p,r.matrix)}),o.computeBoundingSphere(),o}function Uc(n,e,t){let i=pt(n,4.01);return i.x+=e*n.co,i.z+=e*n.si,i.y+=t,i}function cS(n,e,t){let i=[[.115,.745],[.06,.754],[-.016,.677],[.019,.628],[.052,.596],[.05,.564],[.014,.535],[-.018,.477],[.063,.412],[.115,.417]],s=Math.ceil((e-n)*2);for(let r=0;r<=s;r++){let o=Me(ye(n,e,r/s));i.forEach(([a,l],c)=>{let u=t.add(Uc(o,a,l),o.s/4,l);r&&c&&t.link(u,i.length)})}}var zn=[Mn-.05,Mn+.02,3.78,3.96,4.14,4.31,4.48,4.55];for(let[n,e,t]of[[4.6,6.2,.16],[6.2,9.97,.24],[10,15,.45],[15,26,.93],[26,50,2.2],[51,91,4.7],[92,161,7.8]])for(let i=n;i<e;i+=t)zn.push(i);function*lS(n,e,t=!1){let{rng:i,rand:s}=It(n,1081),r=t?2:.25,o=new jn,a=new jn,l=new jn,c=[],u=[],h=[],d=[],f=[],p=[],A=[-Mn,-3.18,-2,-1,0,1,2,3.18,Mn];for(let v=n;v<=e;v+=r){(v-n)%2===0&&(yield);let S=Me(v);for(let _=0;_<A.length;_++){let E=A[_],x=o.add(pt(S,E),E/3.48,v/3.48);_&&v!==n&&o.link(x,A.length)}if(t||v%.5===0)for(let _ of[-1,1]){let E=0,x;for(let b=0;b<zn.length;b++){let C=_*zn[b],M=qt(S,C),B=zn[b]-Mn;if(!De&&_<0&&B>29){let D=$t(M.x*.0081,M.z*.0108),k=B*(.37+.22*D+.071*Ce(M.z*.055,M.x*.036));M.y=ye(M.y,S.y+k-20*U(113,153,B),.88*U(29,109,B))}E+=b?M.distanceTo(x):0,x=M;let I=$t(v*.043,C*.47),P=.86+.19*I+.11*Ce(v*.47,C*.57);_<0&&(P*=.78+.12*Math.sin(v*.11)+.16*U(.08,1.4,B));let F=new wi(P,P*(.98+.1*I),P*(.95+.12*I));_>0&&B>3&&!De&&F.multiplyScalar(.72),!De&&B>9&&F.lerp(new wi(.174,.285,.202).multiplyScalar(ie(1.02+.55*Ce(.423*v,.47*C)+.81*I,.36,2)),U(9,32,B)*.86),De&&F.multiply(new wi(1.44,1.14,.72)).multiplyScalar(1.23+.31*I);let N=a.add(M,E*_/3.12,v/3.12,F);b&&v!==n&&(_<0?a.face(N-1,N,N-2*zn.length,N-2*zn.length-1):a.link(N,2*zn.length))}}if(!De&&v<e&&v%2===0&&(c.push([Uc(S,.158,.286),-S.a]),h.push([Uc(S,.042,.575),-S.a]),d.push([Uc(S,.108,.574),-S.a]),!ke&&v%10===0&&v!==ft))for(let _ of[-1,1])u.push([pt(S,.25*_).add(new Ls(0,.008,0)),-S.a,1,1,1,S.b,-.1])}if(De)return{tar:o,bank:a};for(let v=n;v<e;v+=4)cS(v,Math.min(e,v+4.005),l);if(t)return{tar:o,bank:a,guard:l};function m(v,S){let _=S>0?1:0,E=Math.abs(S),x=0,b=zn.length-1;for(;b>x+1;){let te=x+b>>1;E<zn[te]?b=te:x=te}let C=(v-n)*2,M=Math.min((e-n)*2-1,Math.floor(C)),B=C-M,I=(E-zn[x])/(zn[b]-zn[x]);_||(B=1-B);let P=zn.length*2,F=(M*P+_*zn.length+x+(_?0:P))*3,N=(_?1:-1)*P*3,D=a.p,k=F+(B>I?N:3),O=F+N+3,V=1-Math.max(B,I),H=Math.abs(B-I),ee=Math.min(B,I);return new Ls(V*D[F]+H*D[k]+ee*D[O],V*D[F+1]+H*D[k+1]+ee*D[O+1],V*D[F+2]+H*D[k+2]+ee*D[O+2])}let g=new jn,w=new jn;function y(v,S,_,E,x,b,C,M){let B=E%2*.5,I=E<2?.5:0,P=C.clone().multiplyScalar(.31),F=C.clone().multiplyScalar(.76);for(let N=0;N<b;N++){let D=x+N*Math.PI/b+s(-.16,.16),k=es(D),O=rn(D),V=_*s(.86,1.15),H=s(-.26,.28)*V,ee=s(.83,1.16)*S,te=C.clone().multiplyScalar(s(.78,1.23));for(let $=0;$<=2;$++){let oe=$*.5;for(let K=0;K<3;K++){let q=(K-1)*.52*ee*(.78+oe*.26),J=(K===1?.06:-.04)*_+.14*oe*oe*_,me=new Ls(v.x+k*q+O*J+oe*oe*H,v.y+(oe-.18)*V,v.z+O*q-k*J),de=N%2===0?K*.5:1-K*.5,he=M.add(me,B+.007+.486*de,I+.007+.486*oe,$===0?P:$===1?F:te);$&&K&&M.link(he,3)}}}}for(let v of[-1,1]){for(let S=0;S<Math.floor((e-n)*(ke?10:23));S++){(S&63)===0&&(yield);let _=s(n,e),E=.23+Math.pow(i(),1.66)*10.4,x=v*(Mn+E),b=m(_,x),C=s(0,Jt),M=$t(_*.21,x*.27);if(i()<.17&&E>3.1){let B=s(.075,.52)*(v<0?1.27:.66);f.push([b.clone().add(new Ls(0,-.17*B,0)),C,B*s(.9,1.75),B*s(.45,1.13),B*s(.87,1.68),s(-.7,.7),s(-.34,.5)])}else{if(E<1.6||M<-.24&&i()<.74)continue;if(i()<.16+E*.023+M*.22&&E>.74){let B=s(.37,.95)*(1-.46*U(30,70,_)*(1-U(137,160,_)))*(1+.09*E),I=i()<.46?2:3,P=new wi(ke?7641457:I===2?10265754:11580325).multiplyScalar(s(.54,1.5));y(b,B*s(1.05,1.65),B,I,C,3,P,w)}else if(!ke&&i()<.42&&E>2.3){let B=s(.2,.62)*Math.min(.54+E*.68,1.12),I=new wi(10982776).multiplyScalar(s(.48,1.19));y(b,B*1.35,B,i()<.5?0:1,C,2,I,g)}}}for(let S=0;S<(e-n)*3;S++){let _=s(n,e),E=s(8,33),x=m(_,v*(Mn+E)),b=s(1.02,3.02)*(1-.63*U(15,54,_)*(1-U(145,186,_))),C=new wi(ke?7967858:11974847).multiplyScalar(s(.56,1.18));y(x,b*1.6,b,i()<.2?2:3,s(0,Jt),2,C,w),S%5===0&&p.push([x.clone().add(new Ls(0,-.33*b,0)),s(0,Jt),b,b*.75,b*1.1,s(-.72,.72)])}}return{tar:o,bank:a,guard:l,brush:g,bushes:w,poles:c,studs:u,bolts:h,feet:d,near:f,far:p,onBank:m}}var uS=(De?[[369,22,3],[518,19,4],[1197,19,4],[1361,18,4],[1500,16,5],[1630,19,3],[2498,22,2],[2691,20,3],[2845,21,3],[3006,21,3],[3208,18,4],[3330,16,5],[3477,23,2]]:[[26,11,2],[92,14,2],[176,18,3],[293,18,3],[414,15,5],[568,18,4],[1047,22,3],[1368,20,3],[1502,16,5],[1662,20,3],[1793,15,3],[2057,22,3],[2884,19,4],[3011,18,5],[3168,16,4],[3304,18,3]]).flatMap(([n,e,t])=>Array.from({length:t},(i,s)=>n+s*e));function hS(n,e,t,i){let s=new jn,r=new wi(De?16382191:16234009),o=new wi(1644824),a=new wi(10921892),l=new wi(7764599),c=new wi(15000014),u=new wi(16751154);for(let h=Math.ceil(n/12)*12;!De&&h<e;h+=12){let d=Me(h),f=ke&&Qp(h),p=Uc(d,.048,f?.638:.754),A=new Ls(-d.si,0,d.co),m=new Ls(d.co,0,d.si),g=(w,y,v,S,_,E)=>{let x=p.clone().addScaledVector(A,_);x.y+=y;let b=(C,M)=>s.add(x.clone().addScaledVector(m,w+C).add(new Ls(0,M,0)),C,M,E);s.face(b(-v,0),b(v,0),b(v,S),b(-v,S))};if(f){g(0,0,.053,.092,0,l),g(0,.009,.045,.076,.006,o),g(0,.024,.036,.048,.008,c);continue}g(0,-.055,.046,.09,0,l),g(0,.01,.067,.117,.006,c),g(0,.026,.057,.086,.009,o),g(0,.034,.051,.071,.011,u)}d2(n,e,s,i);for(let h of uS)if(h>=n&&h<e){let d=Me(h),f=Math.sign(d.k),p=pt(d,-f*4.385),A=pt(Me(h-21),0).sub(p);A.y=0,A.normalize();let m=new Ls(A.z,0,-A.x),g=(b,C,M,B)=>{let I=p.clone().addScaledVector(A,M).addScaledVector(m,b);return I.y+=C+1.528,s.add(I,b,C,B)},w=(b,C)=>s.face(...b.map(M=>g(...M,C))),y=(b,C,M,B,I,P,F)=>{let N=[[-B,-I],[B,-I],[B,I],[-B,I]].map(([D,k])=>[b+D,C+k]);w(N.map(D=>[...D,M+P]),F),w(N.map(D=>[...D,M-P]).reverse(),l);for(let D=0;D<4;D++){let k=N[D],O=N[(D+1)%4];w([[...k,M-P],[...O,M-P],[...O,M+P],[...k,M+P]],l)}};y(0,-.815,-.048,.035,.994,.027,a);let v=.256,S=.338,_=.026,E=[[-v+_,-S],[v-_,-S],[v,-S+_],[v,S-_],[v-_,S],[-v+_,S],[-v,S-_],[-v,-S+_]],x=(b,C)=>{let M=g(0,0,b,C),B=E.map(I=>g(...I,b,C));b<0&&B.reverse(),B.forEach((I,P)=>s.idx.push(M,I,B[(P+1)%B.length]))};x(0,r),x(-.018,a),E.forEach((b,C)=>{let M=E[(C+1)%E.length];w([[...b,-.018],[...M,-.018],[...M,0],[...b,0]],l)});for(let b of[-1,1]){let C=[[.015,0],[.233,0],[-.008,b*S],[-.224,b*S]].map(([M,B])=>[M*f,B,.004]);b*f<0&&C.reverse(),w(C,o),y(0,.222*b,.006,.007,.007,.004,a)}}return s.bake(t,"\u041D\u0430\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u0435 \u043F\u043E\u0432\u043E\u0440\u043E\u0442\u0430",!0)}function m2(n){let e=new Xa(1,n),t=e.attributes.position,i=[];for(let s=0;s<t.count;s++){let r=t.getX(s),o=t.getY(s),a=t.getZ(s),l=.88+.35*$t(r*1.74+.23*o,a*2.7+.3*o)+.19*Ce(o*4+r,2*a+o),c=.7+.21*o+.22*Ce(r*5+.1*o,a*3)+.21*l;i.push(c,c*.97,c*.91),t.setXYZ(s,r*l,o*l,a*l)}return e.computeVertexNormals(),e.setAttribute("color",new ct(i,3)),e}function g2(n,e=448,t){De?_f(zp):t&&_f(ke?n2(t.sample):t.sample);let i=new Yt;i.name="\u0421\u0435\u0440\u043F\u0430\u043D\u0442\u0438\u043D";let s=De?pA(n,zn):null;s&&i.add(s),pg(1081);let r=xA(n),o=new Wi(.128,.91,.118),a=new Wi(.108,.025,.085),l=new Ya(.023,6,5),c=new Wi(.083,.136,.145),u=m2(1),h=m2(2),d=p2(),f=ke?i2(n,d.userData.wind):null,p=ke?a2(d.userData.wind):null,A=De?ZA(n,d.userData.wind):l2(n),m=De?VA(n):null,g=h2(),w=Ct(new Rt({roughness:.52,metalness:.094,vertexColors:!0}),"marker",{},"","",`
    reflectedLight.indirectDiffuse+=diffuseColor.rgb*vec3(.21,.156,.085);
 `),y=!De&&t?QA(n,t):null;y&&i.add(y.root);function*v(C,M){let B=yield*lS(C,C+32,M),I=new Yt;I.name=(M?"\u0424\u043E\u043D ":"\u0421\u0435\u043A\u0442\u043E\u0440 ")+C,I.add(B.tar.bake(r.asphalt,"\u0410\u0441\u0444\u0430\u043B\u044C\u0442")),yield,De&&!M&&jA(B.bank,C);let P=B.bank.bake(r.dirt,"\u0421\u043A\u043B\u043E\u043D",!M);s&&P.geometry.setAttribute("pineShadow",s.userData.shade(B.bank,C,M?17:65)),I.add(P),yield;let F=ke&&Qp(C);if(De?I.add(WA(C,C+32,jn,m.rock,!M)):F?I.add(yield*s2(C,C+32,jn,f.lava,M)):I.add(B.guard.bake(r.metal,"\u0411\u0430\u043B\u043A\u0430",!M)),!M&&De){let N=yield*KA(C,C+32,jn,{ground:qt}),D=N.straw.bake(r.veg,"\u0421\u0443\u0445\u0430\u044F \u0442\u0440\u0430\u0432\u0430",!0),k=Jr(u,r.rock,"\u041E\u0441\u044B\u043F\u044C",N.scree);for(let O of[D,k])O&&I.add(O)}if(!M&&!De){let N=ke?yield*c2(C,C+32,B.onBank,p):null;N&&I.add(N);let D=ke?yield*r2(C,C+32,jn,f.liana,B.onBank):null;D&&I.add(D);for(let k of[B.brush.bake(r.veg,"\u0421\u0443\u0445\u0430\u044F \u0442\u0440\u0430\u0432\u0430",!0),B.bushes.bake(r.veg,"\u041A\u0443\u0441\u0442\u0430\u0440\u043D\u0438\u043A",!0),!F&&Jr(o,r.post,"\u0421\u0442\u043E\u0439\u043A\u0438",B.poles),Jr(a,r.stud,"\u0421\u0432\u0435\u0442\u043E\u0432\u043E\u0437\u0432\u0440\u0430\u0449\u0430\u0442\u0435\u043B\u0438",B.studs,!1),!F&&Jr(l,r.bolt,"\u0411\u043E\u043B\u0442\u044B",B.bolts,!1),!F&&Jr(c,r.post,"\u041A\u0440\u0435\u043F\u043B\u0435\u043D\u0438\u0435",B.feet,!1),Jr(u,r.rock,"\u041E\u0441\u044B\u043F\u044C",B.near),Jr(h,r.rock,"\u0412\u0430\u043B\u0443\u043D\u044B",B.far)])k&&I.add(k)}if(!M){let N=new jn,D=hS(C,C+32,w,N);D&&I.add(D);let k=N.bake(g,"\u041E\u0442\u0441\u0435\u0447\u043A\u0430");k&&I.add(k);let O=yield*(De?$A:u2)(C,C+32,jn,A);for(let V of O)I.add(V)}return I}let S=ie(e,112,448),_=Math.min(272,S),E=[{stride:32,from:-44,until:_,lead:Math.min(78,S-_),create:C=>v(C,!1)},{stride:32,from:_,until:S,lead:45,create:C=>v(C,!0)},{stride:8,from:-13,until:37,lead:32,create:C=>f2(C,C+8,d)}].map((C,M)=>({...C,id:M,live:new Map,pending:new Map}));function x(C){i.remove(C),C.traverse(M=>{M.isInstancedMesh?M.dispose():M.isMesh&&M.geometry.dispose()})}function b(C,M,B){let I=C.pending.get(M);I||(I=C.create(M),C.pending.set(M,I));let P=I.next();for(;B&&!P.done;)P=I.next();if(!P.done)return!1;C.pending.delete(M);let F=P.value;return F.userData.s=M,F.userData.layer=C.id,F.visible=!1,C.live.set(M,F),i.add(F),!0}return i.userData.update=(C,M)=>{d.userData.wind.value=M,y?.update(C,M);let B=[];for(let I of E){let{stride:P,from:F,until:N,lead:D,live:k,pending:O,id:V}=I;if(F>=N)continue;let H=Math.max(-32,Math.ceil((C+F)/P)*P),ee=Math.min(ft+416,C+N),te=Math.min(ft+416,ee+D);for(let[$,oe]of k)$<H-P||$>=te+P?(x(oe),k.delete($)):oe.visible=!1;for(let $ of O.keys())($<H||$>=te)&&O.delete($);for(let $=H;$<te;$+=P){if($>=ee){k.has($)||B.push([$-ee,I,$]);continue}k.has($)||b(I,$,!0);let oe=k.get($),K=$-C;oe.visible=!0,V===0&&oe.children.forEach(q=>{q.visible=K<(dS[q.name]??285),fS.has(q.name)&&(q.castShadow=K<55)})}}if(B.length){B.sort((P,F)=>P[0]-F[0]);let I=performance.now()+1.48;for(let[,P,F]of B){for(;!b(P,F,!1);)if(performance.now()>=I)return;if(performance.now()>=I)return}}},i}var dS={\u0426\u0432\u0435\u0442\u044B:54,"\u0421\u0443\u0445\u0430\u044F \u0442\u0440\u0430\u0432\u0430":86,\u041F\u0430\u043F\u043E\u0440\u043E\u0442\u043D\u0438\u043A\u0438:93,\u0421\u0432\u0435\u0442\u043E\u0432\u043E\u0437\u0432\u0440\u0430\u0449\u0430\u0442\u0435\u043B\u0438:84,\u0411\u043E\u043B\u0442\u044B:84,\u041A\u0440\u0435\u043F\u043B\u0435\u043D\u0438\u0435:84,\u041E\u0441\u044B\u043F\u044C:130,\u041A\u0430\u0441\u043A\u0430\u0434:130},fS=new Set(["\u0421\u043A\u043B\u043E\u043D","\u0411\u0430\u043B\u043A\u0430","\u041A\u0430\u043C\u043D\u0438 \u0443 \u043E\u0431\u0440\u044B\u0432\u0430","\u0411\u0430\u0437\u0430\u043B\u044C\u0442\u043E\u0432\u044B\u0439 \u043F\u0430\u0440\u0430\u043F\u0435\u0442","\u0421\u0443\u0445\u0430\u044F \u0442\u0440\u0430\u0432\u0430","\u041A\u0443\u0441\u0442\u0430\u0440\u043D\u0438\u043A","\u0421\u0442\u043E\u0439\u043A\u0438","\u041A\u0440\u0435\u043F\u043B\u0435\u043D\u0438\u0435","\u041E\u0441\u044B\u043F\u044C","\u0412\u0430\u043B\u0443\u043D\u044B","\u041A\u0440\u043E\u043D\u044B","\u0421\u0442\u0432\u043E\u043B\u044B","\u041F\u0430\u043F\u043E\u0440\u043E\u0442\u043D\u0438\u043A\u0438"]);function A2(n,e,t=0){n.userData.update?.(e,t)}var pS=`
  varying vec2 p;
  void main(){p=uv;gl_Position=vec4(position.xy,0.,1.);}
`,Nc=`
  varying vec2 p;
  uniform sampler2D col,dep,bright,bleed,aperture,lightField;
  uniform vec2 res,aspectScale;
  uniform vec3 disc;
  uniform float diameter,grade;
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
`,mS=Nc+`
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
`,gS=Nc+`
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
`,AS=Nc+`
 void main(){
    vec2 dx=vec2(4.,0.)/res;
    vec3 glow=.227027*texture2D(bright,p).rgb;
    glow+=.316216*(texture2D(bright,p+dx*1.384615).rgb+texture2D(bright,p-dx*1.384615).rgb);
    glow+=.070270*(texture2D(bright,p+dx*3.230769).rgb+texture2D(bright,p-dx*3.230769).rgb);
    gl_FragColor=vec4(glow,1.);
 }
`,xS=Nc+`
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
       shafts=pow(shafts,1.5)*exp(-r*4.15)*(.23+.77*visibility)*(1.-smoothstep(.47,.71,r));
    }
    gl_FragColor=vec4(glow,shafts);
 }
`,vS=`
 vec2 sensor(vec3 x){
   return .5+.5*(x.xy/max(.01,-x.z)-perspective[3].xy)/vec2(perspective[0][0],perspective[1][1]);
 }
 vec3 puddle(vec3 c,vec3 pos,vec3 up,float wet){
   vec3 dir=normalize(pos);
   float fres=1.-clamp(-dot(dir,up),0.,1.);
   vec3 path=reflect(dir,up);
   float reach=.10,span=.14,alpha=0.;
   vec2 source=sensor(pos+path*34.);
   for(int i=0;i<8;i++){
     vec3 q=pos+path*reach;
     vec2 uv=sensor(q);
     if(q.z>-.06||onSensor(uv)<.01)break;
     float delta=-q.z-eyeDepth(uv);
     if(delta>=.0&&delta<.32+span){
       float a=reach-span*.68,b=reach;
       for(int j=0;j<3;j++){
         float mid=.5*(a+b);
         vec3 t=pos+mid*path;
         if(-t.z<eyeDepth(sensor(t)))a=mid;else b=mid;
       }
       source=sensor(pos+path*b);
       alpha=1.-smoothstep(.21,.32+span,delta);
       break;
     }
     reach+=span;span*=1.92;
   }
   float edge=clamp(12.*min(min(source.x,1.-source.x),min(source.y,1.-source.y)),0.,1.);
   vec2 r=vec2(1.25,2.1)*(1.32-.64*wet)/res;
   vec3 bounced=.40*texture2D(col,source).rgb;
   bounced+=.20*(texture2D(col,source+r).rgb+texture2D(col,source-r).rgb+texture2D(col,source+vec2(-r.x,2.*r.y)).rgb);
   float gain=(.072+.37*fres*fres*fres)*mix(.63,1.,alpha);
   return mix(c,min(bounced,vec3(1.85)),wet*gain*edge);
 }
`,yS=Nc+`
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
 ${ke?vS:""}
 float occ(vec2 uv,vec3 c,vec3 up,float jitter){
   vec2 axis=vec2(cos(jitter),sin(jitter));mat2 angle=mat2(-.7374,.6755,-.6755,-.7374);
   float sum=0.;
   float radius=clamp(res.y*.074/(-c.z*perspective[1][1]),4.,90.);
   for(int i=1;i<=12;i++){
      axis=angle*axis;float k=float(i)/12.;
      vec2 uv2=uv+axis*(1.+radius*k*k)/res;
      vec3 dp=pointAt(uv2)-c;
      float d=length(dp);
      sum+=max(0.,dot(up,dp)/max(.0001,d)-.155)*max(0.,1.-d*3.3)*smoothstep(.0008,.003,d);
   }
   return clamp(1.-sum*.16,.39,1.);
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
    float subject=(1.-smoothstep(.765,.814,beauty.a))*(1.-smoothstep(10.,17.,z));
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
        const int taps=12;
        float vary=.34*periphery*(1.-.68*distant);
        for(int i=0;i<taps;i++){
          float k=(float(i)+rnd)/float(taps)-.5;
          vec2 xx=p+dp*k;
          float dz=eyeDepth(xx)-z;
          float front=1.-smoothstep(.042,.073+.056*z,-dz);
          float back=1.-(1.-vary)*smoothstep(.065,.092+z*(.077+.138*periphery),dz);
          float w=(1.-1.65*k*k)*front*back;
          vec4 tap=texture2D(col,xx);
          // Block the reverse leak too. A bright wheel or an orange
          // glove must not leave a streak on the road behind it.
          w*=smoothstep(.765,.814,tap.a);
          acc+=tap.rgb*w;wsum+=w;
        }
        color=mix(color,acc/wsum,blurMix*smoothstep(.78,2.1,px)*(.72+.278*periphery));
      }
    }
    ${ke?`
    if(beauty.a<.985&&beauty.a>.814&&z<32.&&up.y>.52&&abs(height)<2.1){
       float rain=clamp((1.-beauty.a)/.18,0.,1.)*(1.-smoothstep(17.,32.,z));
       vec3 skyNormal=normalize(mix(normal,up,.39));
       color=puddle(color,pt,skyNormal,rain);
    }
    `:""}
    if(z<26.)color*=mix(1.,occ(p,pt,up,rnd*6.283),1.-smoothstep(7.,26.,z));
    vec2 film=(p-.5)*vec2(1.,.85);
    float edge=smoothstep(.22,.79,length(film));
    // Keep blue shade distinct from sunlit sandstone without crushing
    // the dark fabric under NeutralToneMapping's black-level correction.
    float luma=lum(color);
    vec3 blue=vec3(.945,1.012,1.07),warm=vec3(1.055,.99,.906);
    vec3 split=mix(blue,warm,smoothstep(.046,.45,luma));
    color*=mix(vec3(1.),split,grade*.81);
    float sat=.078*grade*smoothstep(.03,.16,luma)*(1.-.59*smoothstep(.39,.91,luma));
    color=mix(vec3(lum(color)),color,1.+sat);
    float toe=1.-smoothstep(.035,.154,luma);
    color+=toe*(vec3(.0018,.0022,.0027)+.0067*smoothstep(.007,.061,luma));
    color*=1.-edge*(.055+.121*grade);
    if(grade>0.){
      vec4 diffusion=texture2D(lightField,p);
      float visible=texture2D(aperture,vec2(.5)).r;
      float r=distSun(p);
      vec3 gold=vec3(${ke?"1.,.826,.593":"1.,.525,.159"});
      float circle=exp(-r*31.)+.25*exp(-r*8.7);
      float fine=exp(-abs(p.y-disc.y)*239.-r*5.45)*smoothstep(.003,.051,r);
      float veil=(1.-.63*subject)*(.74+.26*smoothstep(3.,34.,z));
      vec3 halo=visible*(circle*vec3(${ke?".56,.48,.35":".759,.357,.113"})+.122*fine*gold);
      vec3 beam=diffusion.a*gold*.242;
      color+=grade*(diffusion.rgb*.154+veil*(halo+beam));
    }
    gl_FragColor=vec4(max(vec3(0.),color),1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    gl_FragColor.rgb+=grade*.0054*(rnd-.5);
 }
`;function x2(n,e,t){let i=new Ji(-1,1,1,-1,0,2),s=new _n(2,2),r=n.extensions.has("EXT_color_buffer_float")?Ai:Bn,o=new Cn(1,1,{type:r,depthTexture:new Ri(1,1,oi)}),[a,l,c,u]=Array.from({length:4},()=>new Cn(1,1,{type:r,depthBuffer:!1})),h=new Je,d=new Je,f=new z,p=new z,A=new z,m=new z,g=new tt,w=new tt,y=new z,v=new Ft,S=-1,_=0,E=0,x={};for(let[B,I]of Object.entries({col:o.texture,dep:o.depthTexture,bright:a.texture,bleed:l.texture,lightField:c.texture,aperture:u.texture,res:h,aspectScale:d,disc:m,diameter:0,grade:1,perspective:e.projectionMatrixInverse,previous:g,hero:f,normal:A,shutter:0,rush:0,blurMix:1}))x[B]={value:I};let b=(B,I,P=!1)=>{let F=new ws,N=new Mt({uniforms:x,vertexShader:pS,fragmentShader:B,toneMapped:P,depthTest:!1,depthWrite:!1}),D=new st(s,N);return D.frustumCulled=!1,F.add(D),()=>{n.setRenderTarget(I),n.render(F,i)}},C=[b(mS,u),b(gS,a),b(AS,l),b(xS,c)],M=b(yS,null,!0);return function(B,I,P,F=1,N=0,D=1,k=1){if(n.getDrawingBufferSize(h),h.x<1||h.y<1)return;if(h.x!==o.width||h.y!==o.height){o.setSize(h.x,h.y),o.samples=Math.min(h.x*h.y>25e5?2:4,n.capabilities.maxSamples);for(let K of[a,l,c])K.setSize(Math.ceil(h.x/4),Math.ceil(h.y/4))}d.set(h.x/h.y,1),m.copy(an).transformDirection(e.matrixWorldInverse);let O=-m.z;O>.025?(m.applyMatrix4(e.projectionMatrix).multiplyScalar(.5).addScalar(.5),m.z=O):m.set(2,2,0),x.diameter.value=.00466*e.projectionMatrix.elements[5],x.grade.value=D,n.setRenderTarget(o),t(n,e,N);let V=n.autoClear;n.autoClear=!1,n.clearDepth(),n.render(B,e),n.autoClear=V;let H=Ju(Me(I));A.copy(H.normal).transformDirection(e.matrixWorldInverse),P?.visible?f.copy(P.position).applyMatrix4(e.matrixWorldInverse):f.set(0,100,0);let ee=N-S,te=Fi.clamp(F,0,1.35),$=(.004+.0052*te+.0029*te*te)*Fi.smoothstep(te,.04,.34)*k,oe=ee>.001&&ee<.11&&e.aspect===E&&e.position.distanceToSquared(y)<(.045+43*ee)**2&&Math.abs(e.fov-_)<.42+20*ee&&e.quaternion.angleTo(v)<.014+2.4*ee;if(!k||!$?x.shutter.value=0:oe?(g.multiplyMatrices(w,e.matrixWorld),x.shutter.value=$/ee):(p.copy(H.along).transformDirection(e.matrixWorldInverse).multiplyScalar(25*te*$),g.makeTranslation(p.x,p.y,p.z).premultiply(e.projectionMatrix),x.shutter.value=1),x.rush.value=te*k,x.blurMix.value=Math.sqrt(k),w.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),y.copy(e.position),v.copy(e.quaternion),_=e.fov,E=e.aspect,S=N,D>0)for(let K of C)K();M()}}var We=n=>document.querySelector(n),zc=We("#game"),xa=We("#menu"),ln=We("#launch"),Zp=We("#label"),w2=We("h1"),Ph=We("#hud"),fi=!1,Xp=fi&&new URLSearchParams(location.search).has("rolling"),yn=globalThis.rideResources,fa=We("#routes"),jr=We("#reroute"),Oc=[...fa.querySelectorAll("button")],Yp=Oc.find(n=>n.dataset.place===Ku),wS=Yp.textContent;for(let n of document.querySelectorAll(".alpine"))n.hidden=!De;document.title=(document.title.startsWith("DEV")?"DEV \xB7 ":"")+"\u0421\u0435\u0440\u043F\u0430\u043D\u0442\u0438\u043D \xB7 "+wS;Zp.textContent=De?"\u0410\u043B\u044C\u043F\u0438\u0439\u0441\u043A\u0438\u0439 \u043F\u0435\u0440\u0435\u0432\u0430\u043B \xB7 4,2 \u043A\u043C \xB7 31 \u043F\u043E\u0432\u043E\u0440\u043E\u0442 \xB7 \u041F\u0435\u0440\u0435\u043F\u0430\u0434 483 \u043C":ke?"\u0412\u043B\u0430\u0436\u043D\u044B\u0439 \u0441\u0435\u0440\u043F\u0430\u043D\u0442\u0438\u043D \xB7 3,6 \u043A\u043C \xB7 \u041F\u0435\u0440\u0435\u043F\u0430\u0434 315 \u043C":"\u0421\u043F\u0443\u0441\u043A \u043A \u043E\u043A\u0435\u0430\u043D\u0443 \xB7 3,6 \u043A\u043C \xB7 \u041F\u0435\u0440\u0435\u043F\u0430\u0434 315 \u043C";yn.covers&&document.documentElement.style.setProperty("--cover","url("+yn.covers[Ku]+")");We("#stage").style.setProperty("--gates",ft/600);for(let n of Oc){let e=n.dataset.place;n.setAttribute("aria-pressed",String(n===Yp)),yn.covers&&n.style.setProperty("--scene","url("+yn.covers[e]+")"),n.addEventListener("click",()=>{if(n.blur(),n===Yp||je==="load"||di)return;let t=new URL(location.href);t.searchParams.set("place",e),t.searchParams.set("ride",Nt);for(let i of Oc)i.disabled=!0;je="load",ln.disabled=kc.disabled=!0,ln.textContent="\u041E\u0442\u043A\u0440\u044B\u0432\u0430\u0435\u043C \u0442\u0440\u0430\u0441\u0441\u0443\u2026",location.replace(t.href)})}jr.addEventListener("click",()=>{fa.hidden=!fa.hidden,jr.setAttribute("aria-expanded",String(!fa.hidden)),jr.textContent=fa.hidden?"\u0421\u043C\u0435\u043D\u0438\u0442\u044C \u0442\u0440\u0430\u0441\u0441\u0443":"\u0412\u044B\u0431\u043E\u0440 \u0434\u0440\u0443\u0433\u043E\u0439 \u0442\u0440\u0430\u0441\u0441\u044B \u0437\u0430\u0432\u0435\u0440\u0448\u0438\u0442 \u0437\u0430\u0435\u0437\u0434  \xD7",jr.blur()});var Us=B1(fi?null:yn.sounds),us=0,v2=0,On=!1,Zr=!1,$r=!1;function Gc(n){let e=We("#notice");clearTimeout(v2),e.hidden=!1,e.textContent=n,v2=setTimeout(()=>{e.hidden=!0},1550)}We("#release").textContent=yn.version||"0.1.0";var kc=We("#watch"),ga=We("#help"),to=[...document.querySelectorAll("#modebar button")],_S=[...document.querySelectorAll("#demoKeys kbd")],y2;function MS(){let n=Qt.input;if(!(!n||y2===n)){y2=n;for(let e of _S){let t=e.dataset.cue,i=t==="left"?n.steer<0:t==="right"?n.steer>0:!!n[t];e.classList.toggle("on",i)}}}var ki=D1(),_2="serpentine/0.4/quality",M2="serpentine/0.4/shutter",b2=[1,.52,0],bS=["\u041F\u043E\u043B\u043D\u043E\u0435","\u041C\u044F\u0433\u043A\u043E\u0435","\u0412\u044B\u043A\u043B\u044E\u0447\u0435\u043D\u043E"],Ns,pa=window.matchMedia("(prefers-reduced-motion: reduce)").matches?1:0;try{Ns=window.localStorage;let n=Number(Ns.getItem(_2));Number.isInteger(n)&&n>0&&n<Sc.length&&ki.select(n);let e=Ns.getItem(M2);e!=null&&["0","1","2"].includes(e)&&(pa=Number(e))}catch{}function S2(){let n=ki.settings();return We("#quality span").textContent=n.name+" \xB7 "+n.hz+" FPS"}S2();var Gn=Bg(Ns),no=F1(Ns),Wp=new URLSearchParams(location.search).get("ride"),Nt=Wp!=null&&/^[0-3]$/.test(Wp)?Number(Wp):Yn,Th=!0,Qt=null,E2=0,Ke=null,qp=Nt;function $p(){Hg(fe,Nt!==2,Nt===1||Nt===Yn,Nt===Yn)}function Fh(n=!1){if(!Qt)return;let e=Qt.fast&&fe.race&&Nt===Yn;Qt=null,n&&(hs=E2),We("#demo").hidden=!0,e||$p()}var Lh=v1(),fe=jo(),eo,da,Bh,Jp,Qc,Uh,Zn,T2,Kp,Nh,je="first",va=0,Ch=0,hs=0,ma=!0,kh={},di=!1,C2="serpentine/0.5/camera";try{let n=Number(Ns?.getItem(C2));Number.isInteger(n)&&n>=0&&n<wh.length&&(hs=n)}catch{}function B2(n){if(Qt&&(Qt.autoCamera=!1),hs=n,!Qt)try{Ns?.setItem(C2,String(n))}catch{}(je==="ready"||je==="pause")&&(cr(),ds())}var ar=(...n)=>{};function Dh(){if(!Zn||!eo)return;let n=zc.clientWidth,e=zc.clientHeight;!n||!e||(Zn.setDrawingBufferSize(n,e,fi?1:ki.ratio(n,e,devicePixelRatio)),eo.aspect=n/e,je!=="play"&&Qc&&(cr(),ar("draw initial"),fi||ds()))}function D2(){if(je==="load"||di)return;ki.next();let n=ki.settings(),e=S2();try{Ns?.setItem(_2,String(Sc.indexOf(n)))}catch{}if(!Zn)return;let t=Bh.sun.shadow;t.mapSize.x!==n.shadow&&(t.map?.dispose(),t.map=null,t.mapSize.set(n.shadow,n.shadow)),Dh(),(je==="ready"||je==="play")&&Gc(e)}var jp=!1,Eh=new Map;function SS(n){if(jp!==n){jp=n,Eh.size||Qc.group.traverse(e=>{if(e.isMesh)for(let t of Array.isArray(e.material)?e.material:[e.material])Eh.has(t)||Eh.set(t,[t.colorWrite,t.depthWrite])});for(let[e,[t,i]]of Eh)e.colorWrite=n?!1:t,e.depthWrite=n?!1:i}}function cr(){let n=Qc.place(fe);Kp=Uh.view(fe,hs),SS(!!Kp.helmet),Object.assign(kh,x1(fe),n,Kp,{view:hs,look:eo.position.toArray()})}function ds(){let n=fe.s,e=pt(Me(n+6),.48);if(Bh.aim(e),A2(Jp,n,fe.time+(fe.idleTime||0)),Nh.update(fe),T2(da,n,jp?null:Qc.group,ie(fe.speed/25,0,1.35),fe.time+(fe.idleTime||0),Th?1:0,b2[pa]),ma){Qt&&MS();let t=Gn.last(),i=t&&fe.time-t.at<2.8;if(We("#split").hidden=!i,i){let m=t.diff;We("#split").textContent=t.station+" \u043C  \xB7  "+Rs(t.at,!0)+(m===null?"":"  \xB7  "+(m>=0?"+":"\u2212")+Math.abs(m).toFixed(2).replace(".",",")+" \u0441")}We("#time").textContent=Rs(fe.time),We("#rank").textContent=Qt?"":Ke?Ke.name:yc[Nt].name+(Gn.clean()?"":" \xB7 \u0422\u0440\u0435\u043D\u0438\u0440\u043E\u0432\u043A\u0430");let s=no.gap(fe);We("#gap").hidden=s==null,s!=null&&(We("#gap").dataset.ahead=String(s<=0),We("#gap").textContent=Kf(s,1)),We("#speed").textContent=Math.round(fe.speed*3.6),We("#meters").textContent=Math.min(ft,Math.round(n-Li*ie(1-(n-Li)/30,0,1)))+" / "+ft+" \u043C";let r=We("#guide"),o=We("#load"),a=We("#target"),l=fe.race&&!fe.fall&&!fe.push,c=fe.fall?null:Zu(n,fe.speed),u=We("#bend"),h=l&&!Ke&&(!De||n>=480),d=Math.round(Math.abs(fe.slideAngle||0)*180/Math.PI),f=!fe.fall&&d>=4&&((fe.slideHold||0)>.035||fe.check>.14),p=l&&!f&&!fe.checkArmed&&fe.wash>.31&&fe.check<.12&&fe.kick>.73&&fe.regrip<.2,A=l&&fe.brakeIn!=null&&fe.brakeIn<.5&&fe.speed>fe.cornerSpeed+.28;if(o.hidden=!l,l&&(o.dataset.level=f?"drift":p||fe.grip>.97?"slip":fe.grip>.76?"high":"normal",We("#grip").style.transform="scaleX("+ie(fe.grip,0,1)+")"),a.hidden=!(l&&fe.cornerSpeed&&fe.speed>fe.cornerSpeed-1.6&&(fe.brakeIn==null||fe.brakeIn<Math.max(28,fe.speed*2.35))),a.hidden||(a.dataset.warning=String(A),a.textContent=h?Fg(fe,c,A,!Qt):(A?"\u2193  \u0414\u043E ":"\u0412\u0445\u043E\u0434  \xB7  ")+Math.floor(fe.cornerSpeed*3.6)+" \u043A\u043C/\u0447"),r.dataset.warning=String(!!(p||fe.margin>.36)),r.dataset.slide=String(f&&fe.margin<=.16),r.textContent=fe.push?.phase==="ready"&&!Qt?"\u2191 \u0438\u043B\u0438 W  \xB7  \u041E\u0442\u0442\u043E\u043B\u043A\u043D\u0443\u0442\u044C\u0441\u044F":fe.fall?"\u2191 \u043F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u044C  \xB7  R \u0441 \u043D\u0430\u0447\u0430\u043B\u0430":fe.margin>.16?"\u041A\u0440\u043E\u043C\u043A\u0430 \u0434\u043E\u0440\u043E\u0433\u0438":p?"\u0421\u043D\u043E\u0441  \xB7  \u0423\u043C\u0435\u043D\u044C\u0448\u0438\u0442\u0435 \u043D\u0430\u043A\u043B\u043E\u043D":f?(fe.puck>.4?"\u0421\u043B\u0430\u0439\u0434 \u043D\u0430 \u0448\u0430\u0439\u0431\u0435":"\u0421\u043B\u0430\u0439\u0434")+"  \xB7  "+d+"\xB0":fe.brake>.09?"\u0422\u043E\u0440\u043C\u043E\u0436\u0435\u043D\u0438\u0435 \u043D\u043E\u0433\u043E\u0439":fe.puck>.4?fe.check>.27?"\u0421\u043B\u0430\u0439\u0434 \u043D\u0430 \u0448\u0430\u0439\u0431\u0435":fe.handSide<0?"\u041B\u0435\u0432\u0430\u044F \u0448\u0430\u0439\u0431\u0430":"\u041F\u0440\u0430\u0432\u0430\u044F \u0448\u0430\u0439\u0431\u0430":fe.air>.54?"\u0422\u043E\u0440\u043C\u043E\u0436\u0435\u043D\u0438\u0435 \u0432\u043E\u0437\u0434\u0443\u0445\u043E\u043C":fe.check>.28?"\u0421\u043A\u043E\u043B\u044C\u0436\u0435\u043D\u0438\u0435":!fe.race&&fe.speed-fe.recommendation>.44?"\u2193  \u0414\u043E "+Math.floor(3.6*fe.recommendation)+" \u043A\u043C/\u0447":"",r.hidden=!r.textContent,We("#view").textContent=wh[hs],u.hidden=!c,c){let m=h&&!Qt?Lg(fe,c):"";u.classList.toggle("left",c.sign<0),u.classList.toggle("tight",c.tight||!!m),u.firstElementChild.textContent=m||(c.meters?c.meters+" \u043C":c.sign<0?"\u0412\u043B\u0435\u0432\u043E":"\u0412\u043F\u0440\u0430\u0432\u043E")}if(De&&!Qt&&!Ke){let m=M1(fe);m&&(u.hidden=!0,a.hidden=!1,a.dataset.warning=String(m.includes("S \u0434\u043E")||m.startsWith("\u0414\u0435\u0440\u0436\u0438\u0442\u0435 S")),a.textContent=m)}if(We("#line").style.transform="scaleX("+ie((n-Li)/(ft-Li),0,1)+")",Ke){let m=Ke.end-Ke.start;if(We("#meters").textContent=Math.round(ie(n-Ke.start,0,m))+" / "+m+" \u043C",We("#line").style.transform="scaleX("+ie((n-Ke.start)/m,0,1)+")",a.hidden=!!fe.fall,a.dataset.warning="false",u.hidden=!0,Ke.fast){let g=_1(Ke,n);Ke.armed?(r.hidden=!1,r.textContent="\u0417\u0430\u0436\u043C\u0438\u0442\u0435 D, \u0437\u0430\u0442\u0435\u043C W",a.textContent="\u0414\u0435\u0440\u0436\u0438\u0442\u0435 W  \xB7  D \u2192 A \u2192 D"):a.textContent=g==="A"?"\u2190  \u0414\u0435\u0440\u0436\u0438\u0442\u0435 A":g==="D"?"\u0414\u0435\u0440\u0436\u0438\u0442\u0435 D  \u2192":"\u041E\u0442\u043F\u0443\u0441\u0442\u0438\u0442\u0435 D"}else Ke.armed?(r.hidden=!1,r.textContent="\u0414\u0435\u0440\u0436\u0438\u0442\u0435 "+Ke.key+"  \xB7  W \u0434\u043B\u044F \u0441\u0442\u0430\u0440\u0442\u0430",a.textContent="\u041F\u0440\u043E\u0431\u0435\u043B \u2014 \u0441\u043B\u0430\u0439\u0434  \xB7  F \u2014 \u043E\u043F\u043E\u0440\u0430 \u043D\u0430 \u0440\u0443\u043A\u0443"):a.textContent=fe.s>=Ke.release-4?"\u041E\u0442\u043F\u0443\u0441\u0442\u0438\u0442\u0435 "+Ke.key:fe.held&&fe.time>(Ke.glove?.91:.82)?"\u041E\u0442\u043F\u0443\u0441\u0442\u0438\u0442\u0435 \u043F\u0440\u043E\u0431\u0435\u043B":fe.puck>.4&&!fe.held&&fe.time>(Ke.slide?1.7:3.05)?"\u041E\u0442\u043F\u0443\u0441\u0442\u0438\u0442\u0435 F":"\u0414\u0435\u0440\u0436\u0438\u0442\u0435 "+Ke.key}}}function R2(n=null){if(On=je==="load"&&!Qt&&!Xp&&On,Zr=$r=!1,n)fe=n;else{let e=Qt?!Qt.fast:Xp;fe=Ke?Ke.startingState():e?jo():g1(),Lh.clear()}(!Qt||Qt.fast)&&$p(),Gn.reset(Nt,!Qt&&!n&&!Ke),no.reset(Nt,Gn.clean(),Gn.best(Nt)),We("#stage").hidden=!0,Nh.reset(),ki.reset(),Uh.tick(fe,0,!0),kh={}}async function ES(){ar("WebGL init"),ln.textContent="\u041F\u043E\u0434\u043A\u043B\u044E\u0447\u0430\u0435\u043C \u0433\u0440\u0430\u0444\u0438\u043A\u0443\u2026",Zn=new Hu({antialias:!1,preserveDrawingBuffer:fi,powerPreference:"high-performance"}),Zn.shadowMap.enabled=!0,Zn.shadowMap.type=Dr,Zn.toneMapping=sc,Zn.toneMappingExposure=1.04,Zn.domElement.addEventListener("webglcontextlost",o=>{o.preventDefault(),Us.set(!1),di=!0,je="lost",xa.hidden=!1,Ph.hidden=!0,ln.disabled=!1,Zp.textContent="\u0413\u0440\u0430\u0444\u0438\u0447\u0435\u0441\u043A\u0438\u0439 \u043A\u043E\u043D\u0442\u0435\u043A\u0441\u0442 \u043F\u043E\u0442\u0435\u0440\u044F\u043D",w2.textContent="\u0421\u043F\u0443\u0441\u043A \u043F\u0440\u0435\u0440\u0432\u0430\u043D",ln.textContent="\u041F\u0435\u0440\u0435\u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C"}),da=new ws,eo=new sn(34,1,.04,535),Uh=kA(eo);let n=async o=>{let a=await fetch(o);if(!a.ok)throw Error("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u0440\u0435\u043B\u044C\u0435\u0444, HTTP "+a.status);return await a.arrayBuffer()},e,t,i,s=yn;if(yn.bytes){let o=De?[yn.board,yn.rider]:[yn.board,yn.rider,yn.ridges,yn.basin],a=p=>yn.bytes[p.split("?")[0]],l=new Map,c=0,u=-1,h=(p,A=a(p))=>{if(je!=="load"||di)return;l.set(p,Math.min(A,a(p)));let m=Math.floor([...l.values()].reduce((g,w)=>g+w,0)*100/c);m!==u&&(u=m,ln.style.setProperty("--download",m+"%"),ln.textContent="\u0417\u0430\u0433\u0440\u0443\u0437\u043A\u0430 \xB7 "+m+" %")};ln.dataset.stream="";let d=new js().setResponseType("arraybuffer"),f=async p=>{let A=await d.loadAsync(p,m=>h(p,m.loaded));if(A.byteLength!==a(p))throw Error("Incomplete file "+p);return h(p),A};try{let p=op(yn.maps,(m,g,w)=>h(w),m=>{c=o.concat(m).reduce((g,w)=>g+a(w),0),h(o[0],0)}),A=await Promise.all([p,...o.map(f)]);e=A[0],s={board:A[1],rider:A[2]},t=A[3],i=A[4]}catch(p){let A=new Error("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u0440\u0435\u0441\u0443\u0440\u0441\u044B \u0442\u0440\u0430\u0441\u0441\u044B");throw A.cause=p,A.network=!0,A}finally{delete ln.dataset.stream,ln.style.removeProperty("--download")}}else{let o=await Promise.all([op(yn.maps,(a,l)=>{ln.textContent="\u0422\u0440\u0430\u0441\u0441\u0430 \xB7 "+a+" \u0438\u0437 "+l}),De?null:n(yn.ridges),De?null:n(yn.basin)]);e=o[0],t=o[1],i=o[2]}ar("maps loaded"),ln.textContent="\u041E\u0441\u0432\u0435\u0449\u0435\u043D\u0438\u0435 \u0438 \u0440\u0435\u043B\u044C\u0435\u0444\u2026",Bh=AA(Zn,da,eo,e.horizon);let r=ki.settings().shadow;Bh.sun.shadow.mapSize.set(r,r),ar("lighting ready"),Jp=g2(e,448,i?GA(i):null),da.add(Jp),ar("coast ready"),ln.textContent="\u0420\u0430\u0439\u0434\u0435\u0440 \u0438 \u0434\u043E\u0441\u043A\u0430\u2026",Qc=await FA(da,s),Nh=R1(da),ar("actor loaded"),ln.textContent="\u041F\u043E\u0434\u0433\u043E\u0442\u043E\u0432\u043A\u0430 \u043A\u0430\u043C\u0435\u0440\u044B\u2026",T2=x2(Zn,eo,gA(e,t)),zc.appendChild(Zn.domElement),addEventListener("resize",Dh),R2(),ar("resize"),ln.textContent="\u041F\u043E\u0434\u0433\u043E\u0442\u043E\u0432\u043A\u0430 \u043F\u0435\u0440\u0432\u043E\u0433\u043E \u043A\u0430\u0434\u0440\u0430\u2026",fi||await new Promise(o=>setTimeout(o,24)),Dh(),document.body.classList.add("riding"),ar("first frame",Zn.info.memory.geometries,Zn.info.memory.textures)}function Rh(n,e,t,i){cancelAnimationFrame(us),us=0,Us.set(!1),je=i,xa.hidden=!1,Ph.hidden=!0,jr.hidden=i!=="pause",fa.hidden=i!=="finish",jr.textContent="\u0421\u043C\u0435\u043D\u0438\u0442\u044C \u0442\u0440\u0430\u0441\u0441\u0443",jr.setAttribute("aria-expanded","false"),w2.textContent=n,Zp.textContent=e,ln.textContent=t,ln.disabled=!1,e0()}function Aa(){je==="load"&&(On=!1),!(je!=="play"&&je!=="ready")&&(On=Zr=$r=!1,Rh("\u041F\u0430\u0443\u0437\u0430",Math.round(fe.distance)+" \u043C  \xB7  "+Math.round(fe.speed*3.6)+" \u043A\u043C/\u0447","\u041F\u0440\u043E\u0434\u043E\u043B\u0436\u0438\u0442\u044C","pause"))}function TS(){if(Ke){let c=Ke.first==null&&fe.s>=Ke.end,u=c?"\u0427\u0438\u0441\u0442\u043E":fe.edge?"\u041F\u0430\u0434\u0435\u043D\u0438\u0435":Ke.first!=null?"\u041A\u0430\u0441\u0430\u043D\u0438\u0435":"\u0412\u0440\u0435\u043C\u044F",h=Ke.name+"  \xB7  "+(c?"\u0412\u044B\u0445\u043E\u0434 "+Math.round(fe.speed*3.6)+" \u043A\u043C/\u0447  \xB7  "+Rs(fe.time,!0):"\u041F\u0440\u043E\u0439\u0434\u0435\u043D\u043E "+Math.round((Ke.first??fe.s)-Ke.start)+" \u043C \u0438\u0437 "+(Ke.end-Ke.start)+" \u043C");Rh(u,h,"\u0415\u0449\u0451 \u0440\u0430\u0437","finish");return}let n=fe.edge?Lh.before(fe):null,e=no.reason(),t=Gn.last()?.record,i=no.award(),s=Math.min(ft,Math.round(e?.at??fe.fall?.startS??fe.s)),r=fe.edge&&e?s+" \u043C  \xB7  "+e.velocity+" \u043A\u043C/\u0447  \xB7  "+e.help:s+" \u043C  \xB7  "+Rs(fe.time,!0)+"  \xB7  \u041F\u0438\u043A "+Math.round(fe.peak*3.6)+" \u043A\u043C/\u0447"+(fe.edge?"":i?"  \xB7  "+i:fe.contacts?"  \xB7  \u041A\u0430\u0441\u0430\u043D\u0438\u0439 \u043A\u0440\u0430\u044F  "+fe.contacts:""),o=!!Qt;o&&Fh(!0);let a=fe.edge?"\u041F\u0430\u0434\u0435\u043D\u0438\u0435":o?"\u0424\u0438\u043D\u0438\u0448":t?"\u0420\u0435\u043A\u043E\u0440\u0434":De?"\u0424\u0438\u043D\u0438\u0448":"\u041C\u044B\u0441 \u043F\u0440\u043E\u0439\u0434\u0435\u043D",l=We("#stage");if(l.hidden=!0,!fe.edge&&!o&&fe.race&&Gn.clean()){l.replaceChildren();for(let[c,u]of Gn.splits().entries()){let h=document.createElement("span"),d=document.createElement("small"),f=u.delta;f!=null&&(h.dataset.ahead=String(f<=0)),d.textContent=f==null?"\u042D\u0442\u0430\u043F "+(c+1):Kf(f,1),h.append(d,document.createTextNode(Rs(u.time,!0))),l.appendChild(h)}l.hidden=!1}Rh(a,r,n?"\u0412\u0435\u0440\u043D\u0443\u0442\u044C\u0441\u044F \u043D\u0430 "+Math.round(n.s)+" \u043C":"\u0415\u0449\u0451 \u0440\u0430\u0437","finish")}function CS(n,e=!0){Ch+=n;let t=L2(),i=On||Zr||$r?{...t,tuck:On?1:t.tuck,check:Zr?1:t.check,brake:$r?1:t.brake}:null;for(;Ch>qo-1e-10;){let s=Qt?.sample(fe.step);if(Qt?.autoCamera&&(hs=s.view),A1(fe,s?s.keys:On||Zr||$r?i:t),On=Zr=$r=!1,Nh.sample(fe),Ke?Ke.tick(fe):(Lh.save(fe),Gn.tick(fe),no.tick(fe,Gn.clean())),Uh.tick(fe,qo),Ch-=qo,fe.edge||fe.done)break}(e||fi||fe.edge||fe.done)&&(cr(),(e||!fi&&(fe.edge||fe.done))&&ds(),Us.update(kh)),(fe.edge||fe.done)&&TS()}function I2(n){if(je!=="ready"||fi||di||document.hidden)return;let e=(n-va)*.001,t=ki.settings().hz===30?12:20,i=(fe.idleTime||0)>14?Math.min(t,8):t;e>=1/i-.001&&(fe.idleTime=(fe.idleTime||0)+Math.min(.15,e),va=n,cr(),ds()),us=requestAnimationFrame(I2)}function P2(n){if(je!=="play"||fi)return;let e=Math.max(0,Math.min(.2,(n-va)/1e3)),t=ki.frame(n);t&&ki.adapt(n,zc.clientWidth,zc.clientHeight,devicePixelRatio)&&Dh(),va=n,CS(e,t),je==="play"&&(us=requestAnimationFrame(P2))}async function _i(n=!1,e=!1,t=null){if(di){location.reload();return}if(je==="load"||je==="play"&&!n&&!e)return;let i=je;if((i==="play"||i==="ready")&&(cancelAnimationFrame(us),us=0),(n||e)&&(Fh(!0),t?(Ke||(qp=Nt),Ke=t,Nt=Yn):Ke&&(Ke=null,Nt=qp),e&&(E2=hs,hs=0,Qt=C1(De&&Nt===Yn),We("#demo").hidden=!1)),fi||Us.unlock(),je==="first"){je="load",ln.disabled=!0,kc.disabled=!0,ln.textContent="\u0413\u043E\u0442\u043E\u0432\u0438\u043C \u0441\u043F\u0443\u0441\u043A\u2026";for(let s of[...to,...Oc,We("#quality"),We("#how")])s.disabled=!0;try{await ES()}catch(s){console.error(s.cause||s.stack||s),Rh("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043E\u0442\u043A\u0440\u044B\u0442\u044C \u0441\u0446\u0435\u043D\u0443",s.network?"\u041F\u0440\u043E\u0432\u0435\u0440\u044C\u0442\u0435 \u0441\u043E\u0435\u0434\u0438\u043D\u0435\u043D\u0438\u0435 \u0438 \u043F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u0435 \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0443":"\u0414\u043B\u044F \u0437\u0430\u0435\u0437\u0434\u0430 \u043D\u0443\u0436\u0435\u043D WebGL 2","\u041F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u044C","lost"),di=!0;return}}for(let s of[...to,...Oc,We("#quality"),We("#how"),kc])s.disabled=!1;if(kc.blur(),ln.disabled=!1,ln.blur(),i!=="first"&&(i==="finish"||n||e)){let s=!Ke&&i==="finish"&&fe.edge&&!n&&!e?Lh.rewind(fe):null;R2(s)}if(xa.hidden=!0,Ph.hidden=!ma,Ke?.armed){if(i!=="ready"||!On){je="ready",Us.set(!1),On=!1,i!=="first"&&(cr(),ds()),document.hidden&&Aa();return}Ke.armed=!1}if(!Qt&&fe.push?.phase==="ready"&&!fi){if(!L2().tuck&&!On){je="ready",Us.set(De||ke),i!=="first"&&(cr(),ds()),Us.update(kh),va=performance.now(),document.hidden?Aa():us=requestAnimationFrame(I2);return}On=!0}je="play",va=performance.now(),Ch=0,ki.reset(),fi||(Us.set(!0),document.hidden?Aa():us=requestAnimationFrame(P2))}function e0(){We("#watch span").textContent=De&&(Ke?qp:Nt)===Yn?"\u041F\u043E\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u0433\u043E\u043D\u043A\u0443":"\u041F\u043E\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u0437\u0430\u0435\u0437\u0434",We("#modebar").hidden=!!Ke,We("#trials").hidden=!De,We("#leaveTrial").hidden=!Ke,We("#practice span").textContent=Ke&&!Ke.fast?"\u041F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u044C \u0434\u0443\u0433\u0443":"\u041F\u043E\u0432\u043E\u0440\u043E\u0442 \u043D\u0430 80 \u043A\u043C/\u0447",We("#sprint span").textContent=Ke?.fast?"\u041F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u044C \u0441\u0432\u044F\u0437\u043A\u0443":"\u0421\u0432\u044F\u0437\u043A\u0430 \u043D\u0430 115 \u043A\u043C/\u0447";let n=We("#comparison");if(n.hidden=!0,Ke){We("#goal").hidden=We("#record").hidden=!0,We("#hint").textContent=Ke.fast?"\u0414\u0435\u0440\u0436\u0438\u0442\u0435 W. \u0412\u0435\u0434\u0438\u0442\u0435 \u0434\u043E\u0441\u043A\u0443 \u0432\u043F\u0440\u0430\u0432\u043E, \u0432\u043B\u0435\u0432\u043E \u0438 \u0441\u043D\u043E\u0432\u0430 \u0432\u043F\u0440\u0430\u0432\u043E. \u041C\u0435\u043D\u044F\u0439\u0442\u0435 \u043D\u0430\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u0435, \u043A\u043E\u0433\u0434\u0430 \u043C\u0435\u043D\u044F\u0435\u0442\u0441\u044F \u043F\u043E\u0434\u0441\u043A\u0430\u0437\u043A\u0430.":"\u0417\u0430\u0436\u043C\u0438\u0442\u0435 "+Ke.key+" \u0438 \u043F\u0440\u043E\u0431\u0435\u043B, \u0437\u0430\u0442\u0435\u043C \u0434\u0435\u0440\u0436\u0438\u0442\u0435 W. \u0427\u0435\u0440\u0435\u0437 \u0441\u0435\u043A\u0443\u043D\u0434\u0443 \u043E\u0442\u043F\u0443\u0441\u0442\u0438\u0442\u0435 \u043F\u0440\u043E\u0431\u0435\u043B. \u0414\u043B\u044F \u043E\u043F\u043E\u0440\u044B \u043D\u0430 \u0440\u0443\u043A\u0443 \u0434\u043E\u0431\u0430\u0432\u044C\u0442\u0435 F \u0438 \u043E\u0442\u043F\u0443\u0441\u0442\u0438\u0442\u0435 \u0435\u0451 \u043F\u043E\u0437\u0436\u0435.",Ke.measure&&(n.hidden=!1,n.textContent=(Ke.fast?"":`\u041D\u0430\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u0435 \u0434\u0432\u0438\u0436\u0435\u043D\u0438\u044F \u0438 \u0441\u043A\u043E\u0440\u043E\u0441\u0442\u044C \u0447\u0435\u0440\u0435\u0437 1,1 \u0441
`)+Ke.measure.text+(Ke.previous?`
\u0420\u0430\u043D\u0435\u0435   `+Ke.previous.text:""));return}to.forEach(i=>i.setAttribute("aria-pressed",String(Number(i.dataset.mode)===Nt))),We("#hint").textContent=je==="first"&&Nt===Yn?De?"\u0414\u0435\u0440\u0436\u0438\u0442\u0435 W. \u041D\u0430 52 \u043A\u043C/\u0447 \u0437\u0430\u0436\u043C\u0438\u0442\u0435 D, \u043D\u0430 64 \u043E\u0442\u043F\u0443\u0441\u0442\u0438\u0442\u0435. \u0412\u0442\u043E\u0440\u043E\u0439 \u043F\u043E\u0432\u043E\u0440\u043E\u0442 \u043F\u0440\u043E\u0439\u0434\u0438\u0442\u0435 \u043D\u0430 A, \u0442\u043E\u0440\u043C\u043E\u0437\u0438\u0442\u0435 \u043F\u0435\u0440\u0435\u0434 \u0442\u0440\u0435\u0442\u044C\u0438\u043C.":"\u041D\u0430\u0447\u043D\u0438\u0442\u0435 \u0441 W \u0438 \u2190. \u041D\u0430 40 \u043A\u043C/\u0447 \u043E\u0442\u043F\u0443\u0441\u0442\u0438\u0442\u0435 \u2190 \u0438 \u0433\u043E\u0442\u043E\u0432\u044C\u0442\u0435\u0441\u044C \u043F\u043E\u0432\u0435\u0440\u043D\u0443\u0442\u044C \u043D\u0430\u043F\u0440\u0430\u0432\u043E.":yc[Nt].description;let e=Gn.best(Nt),t=We("#goal");t.hidden=Nt!==Yn,t.hidden||(t.textContent=e&&Ec(e)?.name==="\u0417\u043E\u043B\u043E\u0442\u043E"?"\u0417\u043E\u043B\u043E\u0442\u043E  \xB7  \u0423\u0441\u0442\u0430\u043D\u043E\u0432\u0438\u0442\u0435 \u043D\u043E\u0432\u044B\u0439 \u0440\u0435\u043A\u043E\u0440\u0434":"\u0426\u0435\u043B\u044C  \xB7  "+no.pursuit(e)),We("#record").hidden=!e,e&&(We("#record").textContent="\u041B\u0438\u0447\u043D\u044B\u0439 \u0440\u0435\u043A\u043E\u0440\u0434  \xB7  "+Rs(e,!0)+(Nt===Yn&&Ec(e)?"  \xB7  "+Ec(e).name:""))}function F2(n){Ke||n===Nt&&!Qt||(Fh(),Nt=n,$p(),fe.step>0||!Xp&&fe.push?.phase!=="ready"?Gn.unrank():Gn.reset(Nt),no.reset(Nt,Gn.clean(),Gn.best(Nt)),We("#stage").hidden=!0,e0(),je==="ready"&&(cr(),ds()),(je==="play"||je==="ready")&&Gc("\u0423\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u0435 \xB7 "+yc[Nt].name))}e0();function Ih(n,e=!1){if(!De||je==="load"||di||!Ke&&je==="play")return;n==null&&(n=Ke?.side===-1);let t=e?Ke?.fast?Ke:w1():Ke&&!Ke.fast&&Ke.side===(n?-1:1)?Ke:y1(n);_i(!0,!1,t)}We("#practice").addEventListener("click",n=>{We("#practice").blur(),Ih(n.shiftKey?!0:null)});We("#sprint").addEventListener("click",()=>{We("#sprint").blur(),Ih(!1,!0)});We("#leaveTrial").addEventListener("click",()=>{We("#leaveTrial").blur(),_i(!0)});to.forEach(n=>n.addEventListener("click",()=>{n.blur(),F2(Number(n.dataset.mode))}));We("#quality").addEventListener("click",()=>{We("#quality").blur(),D2()});We("#how").addEventListener("click",()=>ga.showModal());We("#close").addEventListener("click",()=>ga.close());ga.addEventListener("close",()=>We("#how").blur());addEventListener("keydown",n=>{if(ga.open){n.stopImmediatePropagation(),n.code==="KeyI"&&ga.close();return}if(!(n.repeat||n.metaKey||n.altKey||n.ctrlKey||je==="load"||di)){if(n.code==="KeyQ"&&D2(),n.code==="KeyT"&&Ih(n.shiftKey),n.code==="KeyY"&&Ih(!1,!0),/^Digit[1-4]$/.test(n.code)&&(je==="ready"||je==="play"||je==="pause")&&(n.preventDefault(),B2(Number(n.code.at(-1))-1)),n.code==="KeyJ"){pa=(pa+1)%b2.length;try{Ns?.setItem(M2,String(pa))}catch{}(je==="ready"||je==="pause")&&ds(),Gc("\u0420\u0430\u0437\u043C\u044B\u0442\u0438\u0435  \xB7  "+bS[pa])}n.code==="KeyI"&&!xa.hidden&&ga.showModal(),n.code==="Space"&&n.target.closest?.("button")&&!xa.hidden&&n.stopImmediatePropagation()}},!0);var L2=m1(window,n=>{if(n==="replay"&&!di&&je!=="load"){_i(!0,!Qt);return}if(n==="assist"&&je!=="load"&&!di){let e=to.findIndex(t=>Number(t.dataset.mode)===Nt);F2(Number(to[(e+1)%to.length].dataset.mode))}if(n==="tuck"&&(je==="first"||je==="load")&&!di&&!Qt){On=!0,je==="first"&&_i();return}if(n==="tuck"&&je==="ready"){On=!0,_i();return}if(n==="tuck"&&je==="finish"){_i();return}if(n==="tuck"&&je==="play"&&fe.fall){cancelAnimationFrame(us),us=0,fe.edge=!0,je="finish",_i();return}je==="load"||je==="first"||di||(Qt&&je==="play"&&["left","right","tuck","brake","air","hand","check"].includes(n)&&Fh(),n==="check"&&je==="play"&&!fe.push&&!fe.fall&&(Zr=!0),n==="tuck"&&je==="play"&&!fe.push&&!fe.fall&&fe.speed<3.72&&(On=!0),n==="brake"&&je==="play"&&!fe.push&&!fe.fall&&($r=!0),n==="audio"&&Gc(Us.toggle()?"\u0417\u0432\u0443\u043A \u0432\u043A\u043B\u044E\u0447\u0451\u043D":"\u0417\u0432\u0443\u043A \u0432\u044B\u043A\u043B\u044E\u0447\u0435\u043D"),n==="pause"&&(je==="pause"?_i():Aa()),n==="restart"&&_i(!0),n==="camera"&&B2((hs+1)%wh.length),n==="grade"&&(Th=!Th,Gc(Th?"\u0421\u0432\u0435\u0442 \xB7 \u041A\u0438\u043D\u043E":"\u0421\u0432\u0435\u0442 \xB7 \u041D\u0435\u0439\u0442\u0440\u0430\u043B\u044C\u043D\u044B\u0439"),(je==="ready"||je==="pause")&&(cr(),ds())),n==="info"&&(ma=!ma,Ph.hidden=!ma||!["play","ready"].includes(je),ma&&je==="ready"&&ds()))});addEventListener("keydown",n=>{n.code==="Enter"&&!xa.hidden&&!n.target.closest?.("button,a")&&!n.repeat&&(n.preventDefault(),_i())});kc.addEventListener("click",()=>_i(!0,!0));ln.addEventListener("click",()=>_i());addEventListener("blur",Aa);document.addEventListener("visibilitychange",()=>{document.hidden&&Aa()});})();
