(()=>{/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Np=0,Du=1,Fp=2;var ac=1,Bp=2,ss=3,Ms=0,xn=1,ye=2,ws=0,Sr=1,wn=2,Uu=3,Nu=4,Op=5,$s=100,zp=101,kp=102,Vp=103,Gp=104,Hp=200,Wp=201,Xp=202,qp=203,Sl=204,wl=205,Yp=206,Zp=207,Jp=208,$p=209,jp=210,Kp=211,Qp=212,t0=213,e0=214,tf=0,ef=1,nf=2,wr=3,sf=4,rf=5,of=6,af=7,cf=0,n0=1,i0=2,Ts=0,s0=1,r0=2,o0=3,a0=4,c0=5,l0=6,f0=7;var Fu=300,Pr=301,Lr=302,lf=303,ff=304,cc=306,js=1e3,Js=1001,So=1002,Zn=1003,h0=1004;var lc=1005;var Gn=1006,hf=1007;var bi=1008;var zi=1009,Bu=1010,Ou=1011,zo=1012,uf=1013,nr=1014,ki=1015,ko=1016,df=1017,pf=1018,Vo=1020,zu=35902,ku=35899,Vu=1021,Gu=1022,jn=1023,wo=1026,Go=1027,mf=1028,gf=1029,Hu=1030,xf=1031;var yf=1033,fc=33776,hc=33777,uc=33778,dc=33779,_f=35840,vf=35841,Mf=35842,bf=35843,Sf=36196,wf=37492,Tf=37496,Af=37808,Ef=37809,Cf=37810,Rf=37811,If=37812,Pf=37813,Lf=37814,Df=37815,Uf=37816,Nf=37817,Ff=37818,Bf=37819,Of=37820,zf=37821,kf=36492,Vf=36494,Gf=36495,Hf=36283,Wf=36284,Xf=36285,qf=36286;var Fa=2300,Tl=2301,Ml=2302,wu=2400,Tu=2401,Au=2402;var u0=3200,d0=3201;var Yf=0,p0=1,As="",Be="srgb",Tr="srgb-linear",Ba="linear",ze="srgb";var br=7680;var Eu=519,m0=512,g0=513,x0=514,Wu=515,y0=516,_0=517,v0=518,M0=519,Al=35044,Es=35048;var Xu="300 es",Oi=2e3,Oa=2001;var bs=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ip=1234567,La=Math.PI/180,To=180/Math.PI;function _s(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ln[i&255]+Ln[i>>8&255]+Ln[i>>16&255]+Ln[i>>24&255]+"-"+Ln[t&255]+Ln[t>>8&255]+"-"+Ln[t>>16&15|64]+Ln[t>>24&255]+"-"+Ln[e&63|128]+Ln[e>>8&255]+"-"+Ln[e>>16&255]+Ln[e>>24&255]+Ln[n&255]+Ln[n>>8&255]+Ln[n>>16&255]+Ln[n>>24&255]).toLowerCase()}function Ce(i,t,e){return Math.max(t,Math.min(e,i))}function qu(i,t){return(i%t+t)%t}function Um(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Nm(i,t,e){return i!==t?(e-i)/(t-i):0}function Da(i,t,e){return(1-e)*i+e*t}function Fm(i,t,e,n){return Da(i,t,1-Math.exp(-e*n))}function Bm(i,t=1){return t-Math.abs(qu(i,t*2)-t)}function Om(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function zm(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function km(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Vm(i,t){return i+Math.random()*(t-i)}function Gm(i){return i*(.5-Math.random())}function Hm(i){i!==void 0&&(ip=i);let t=ip+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Wm(i){return i*La}function Xm(i){return i*To}function qm(i){return(i&i-1)===0&&i!==0}function Ym(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Zm(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Jm(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),f=o((t+n)/2),p=r((t-n)/2),d=o((t-n)/2),h=r((n-t)/2),g=o((n-t)/2);switch(s){case"XYX":i.set(a*f,l*p,l*d,a*c);break;case"YZY":i.set(l*d,a*f,l*p,a*c);break;case"ZXZ":i.set(l*p,l*d,a*f,a*c);break;case"XZX":i.set(a*f,l*g,l*h,a*c);break;case"YXY":i.set(l*h,a*f,l*g,a*c);break;case"ZYZ":i.set(l*g,l*h,a*f,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Bi(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Oe(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Kn={DEG2RAD:La,RAD2DEG:To,generateUUID:_s,clamp:Ce,euclideanModulo:qu,mapLinear:Um,inverseLerp:Nm,lerp:Da,damp:Fm,pingpong:Bm,smoothstep:Om,smootherstep:zm,randInt:km,randFloat:Vm,randFloatSpread:Gm,seededRandom:Hm,degToRad:Wm,radToDeg:Xm,isPowerOfTwo:qm,ceilPowerOfTwo:Ym,floorPowerOfTwo:Zm,setQuaternionFromProperEuler:Jm,normalize:Oe,denormalize:Bi},Qt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Ce(this.x,t.x,e.x),this.y=Ce(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Ce(this.x,t,e),this.y=Ce(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ce(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ce(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ln=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],f=n[s+2],p=n[s+3],d=r[o+0],h=r[o+1],g=r[o+2],x=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=f,t[e+3]=p;return}if(a===1){t[e+0]=d,t[e+1]=h,t[e+2]=g,t[e+3]=x;return}if(p!==x||l!==d||c!==h||f!==g){let m=1-a,u=l*d+c*h+f*g+p*x,M=u>=0?1:-1,w=1-u*u;if(w>Number.EPSILON){let y=Math.sqrt(w),C=Math.atan2(y,u*M);m=Math.sin(m*C)/y,a=Math.sin(a*C)/y}let b=a*M;if(l=l*m+d*b,c=c*m+h*b,f=f*m+g*b,p=p*m+x*b,m===1-a){let y=1/Math.sqrt(l*l+c*c+f*f+p*p);l*=y,c*=y,f*=y,p*=y}}t[e]=l,t[e+1]=c,t[e+2]=f,t[e+3]=p}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],f=n[s+3],p=r[o],d=r[o+1],h=r[o+2],g=r[o+3];return t[e]=a*g+f*p+l*h-c*d,t[e+1]=l*g+f*d+c*p-a*h,t[e+2]=c*g+f*h+a*d-l*p,t[e+3]=f*g-a*p-l*d-c*h,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),f=a(s/2),p=a(r/2),d=l(n/2),h=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=d*f*p+c*h*g,this._y=c*h*p-d*f*g,this._z=c*f*g+d*h*p,this._w=c*f*p-d*h*g;break;case"YXZ":this._x=d*f*p+c*h*g,this._y=c*h*p-d*f*g,this._z=c*f*g-d*h*p,this._w=c*f*p+d*h*g;break;case"ZXY":this._x=d*f*p-c*h*g,this._y=c*h*p+d*f*g,this._z=c*f*g+d*h*p,this._w=c*f*p-d*h*g;break;case"ZYX":this._x=d*f*p-c*h*g,this._y=c*h*p+d*f*g,this._z=c*f*g-d*h*p,this._w=c*f*p+d*h*g;break;case"YZX":this._x=d*f*p+c*h*g,this._y=c*h*p+d*f*g,this._z=c*f*g-d*h*p,this._w=c*f*p-d*h*g;break;case"XZY":this._x=d*f*p-c*h*g,this._y=c*h*p-d*f*g,this._z=c*f*g+d*h*p,this._w=c*f*p+d*h*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],f=e[6],p=e[10],d=n+a+p;if(d>0){let h=.5/Math.sqrt(d+1);this._w=.25/h,this._x=(f-l)*h,this._y=(r-c)*h,this._z=(o-s)*h}else if(n>a&&n>p){let h=2*Math.sqrt(1+n-a-p);this._w=(f-l)/h,this._x=.25*h,this._y=(s+o)/h,this._z=(r+c)/h}else if(a>p){let h=2*Math.sqrt(1+a-n-p);this._w=(r-c)/h,this._x=(s+o)/h,this._y=.25*h,this._z=(l+f)/h}else{let h=2*Math.sqrt(1+p-n-a);this._w=(o-s)/h,this._x=(r+c)/h,this._y=(l+f)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ce(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,f=e._w;return this._x=n*f+o*a+s*c-r*l,this._y=s*f+o*l+r*a-n*c,this._z=r*f+o*c+n*l-s*a,this._w=o*f-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let h=1-e;return this._w=h*o+e*this._w,this._x=h*n+e*this._x,this._y=h*s+e*this._y,this._z=h*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),f=Math.atan2(c,a),p=Math.sin((1-e)*f)/c,d=Math.sin(e*f)/c;return this._w=o*p+this._w*d,this._x=n*p+this._x*d,this._y=s*p+this._y*d,this._z=r*p+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},$=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(sp.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(sp.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),f=2*(a*e-r*s),p=2*(r*n-o*e);return this.x=e+l*c+o*p-a*f,this.y=n+l*f+a*c-r*p,this.z=s+l*p+r*f-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Ce(this.x,t.x,e.x),this.y=Ce(this.y,t.y,e.y),this.z=Ce(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Ce(this.x,t,e),this.y=Ce(this.y,t,e),this.z=Ce(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ce(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return $h.copy(this).projectOnVector(t),this.sub($h)}reflect(t){return this.sub($h.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ce(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},$h=new $,sp=new ln,Se=class i{constructor(t,e,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let f=this.elements;return f[0]=t,f[1]=s,f[2]=a,f[3]=e,f[4]=r,f[5]=l,f[6]=n,f[7]=o,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],f=n[4],p=n[7],d=n[2],h=n[5],g=n[8],x=s[0],m=s[3],u=s[6],M=s[1],w=s[4],b=s[7],y=s[2],C=s[5],E=s[8];return r[0]=o*x+a*M+l*y,r[3]=o*m+a*w+l*C,r[6]=o*u+a*b+l*E,r[1]=c*x+f*M+p*y,r[4]=c*m+f*w+p*C,r[7]=c*u+f*b+p*E,r[2]=d*x+h*M+g*y,r[5]=d*m+h*w+g*C,r[8]=d*u+h*b+g*E,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],f=t[8];return e*o*f-e*a*c-n*r*f+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],f=t[8],p=f*o-a*c,d=a*l-f*r,h=c*r-o*l,g=e*p+n*d+s*h;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=p*x,t[1]=(s*c-f*n)*x,t[2]=(a*n-s*o)*x,t[3]=d*x,t[4]=(f*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=h*x,t[7]=(n*l-c*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(jh.makeScale(t,e)),this}rotate(t){return this.premultiply(jh.makeRotation(-t)),this}translate(t,e){return this.premultiply(jh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},jh=new Se;function Yu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Ao(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function b0(){let i=Ao("canvas");return i.style.display="block",i}var rp={};function Eo(i){i in rp||(rp[i]=!0,console.warn(i))}function S0(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var op=new Se().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ap=new Se().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function $m(){let i={enabled:!0,workingColorSpace:Tr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ze&&(s.r=vs(s.r),s.g=vs(s.g),s.b=vs(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ze&&(s.r=bo(s.r),s.g=bo(s.g),s.b=bo(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===As?Ba:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Eo("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Eo("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Tr]:{primaries:t,whitePoint:n,transfer:Ba,toXYZ:op,fromXYZ:ap,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Be},outputColorSpaceConfig:{drawingBufferColorSpace:Be}},[Be]:{primaries:t,whitePoint:n,transfer:ze,toXYZ:op,fromXYZ:ap,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Be}}}),i}var Ue=$m();function vs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function bo(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var io,El=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{io===void 0&&(io=Ao("canvas")),io.width=t.width,io.height=t.height;let s=io.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=io}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ao("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=vs(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(vs(e[n]/255)*255):e[n]=vs(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},jm=0,Co=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:jm++}),this.uuid=_s(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Kh(s[o].image)):r.push(Kh(s[o]))}else r=Kh(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Kh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?El.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Km=0,Qh=new $,Un=class i extends bs{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Js,s=Js,r=Gn,o=bi,a=jn,l=zi,c=i.DEFAULT_ANISOTROPY,f=As){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Km++}),this.uuid=_s(),this.name="",this.source=new Co(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Qt(0,0),this.repeat=new Qt(1,1),this.center=new Qt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Se,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Qh).x}get height(){return this.source.getSize(Qh).y}get depth(){return this.source.getSize(Qh).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Fu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case js:t.x=t.x-Math.floor(t.x);break;case Js:t.x=t.x<0?0:1;break;case So:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case js:t.y=t.y-Math.floor(t.y);break;case Js:t.y=t.y<0?0:1;break;case So:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Un.DEFAULT_IMAGE=null;Un.DEFAULT_MAPPING=Fu;Un.DEFAULT_ANISOTROPY=1;var Le=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],f=l[4],p=l[8],d=l[1],h=l[5],g=l[9],x=l[2],m=l[6],u=l[10];if(Math.abs(f-d)<.01&&Math.abs(p-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(f+d)<.1&&Math.abs(p+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+h+u-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(c+1)/2,b=(h+1)/2,y=(u+1)/2,C=(f+d)/4,E=(p+x)/4,P=(g+m)/4;return w>b&&w>y?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=C/n,r=E/n):b>y?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=C/s,r=P/s):y<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(y),n=E/r,s=P/r),this.set(n,s,r,e),this}let M=Math.sqrt((m-g)*(m-g)+(p-x)*(p-x)+(d-f)*(d-f));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(p-x)/M,this.z=(d-f)/M,this.w=Math.acos((c+h+u-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Ce(this.x,t.x,e.x),this.y=Ce(this.y,t.y,e.y),this.z=Ce(this.z,t.z,e.z),this.w=Ce(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Ce(this.x,t,e),this.y=Ce(this.y,t,e),this.z=Ce(this.z,t,e),this.w=Ce(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ce(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Cl=class extends bs{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Gn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Le(0,0,t,e),this.scissorTest=!1,this.viewport=new Le(0,0,t,e);let s={width:t,height:e,depth:n.depth},r=new Un(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:Gn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Co(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},yi=class extends Cl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},za=class extends Un{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Zn,this.minFilter=Zn,this.wrapR=Js,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Rl=class extends Un{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Zn,this.minFilter=Zn,this.wrapR=Js,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ns=class{constructor(t=new $(1/0,1/0,1/0),e=new $(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Ui.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Ui.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Ui.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Ui):Ui.fromBufferAttribute(r,o),Ui.applyMatrix4(t.matrixWorld),this.expandByPoint(Ui);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Zc.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Zc.copy(n.boundingBox)),Zc.applyMatrix4(t.matrixWorld),this.union(Zc)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ui),Ui.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ma),Jc.subVectors(this.max,Ma),so.subVectors(t.a,Ma),ro.subVectors(t.b,Ma),oo.subVectors(t.c,Ma),Hs.subVectors(ro,so),Ws.subVectors(oo,ro),yr.subVectors(so,oo);let e=[0,-Hs.z,Hs.y,0,-Ws.z,Ws.y,0,-yr.z,yr.y,Hs.z,0,-Hs.x,Ws.z,0,-Ws.x,yr.z,0,-yr.x,-Hs.y,Hs.x,0,-Ws.y,Ws.x,0,-yr.y,yr.x,0];return!tu(e,so,ro,oo,Jc)||(e=[1,0,0,0,1,0,0,0,1],!tu(e,so,ro,oo,Jc))?!1:($c.crossVectors(Hs,Ws),e=[$c.x,$c.y,$c.z],tu(e,so,ro,oo,Jc))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ui).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ui).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ds[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ds[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ds[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ds[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ds[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ds[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ds[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ds[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ds),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ds=[new $,new $,new $,new $,new $,new $,new $,new $],Ui=new $,Zc=new ns,so=new $,ro=new $,oo=new $,Hs=new $,Ws=new $,yr=new $,Ma=new $,Jc=new $,$c=new $,_r=new $;function tu(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){_r.fromArray(i,r);let a=s.x*Math.abs(_r.x)+s.y*Math.abs(_r.y)+s.z*Math.abs(_r.z),l=t.dot(_r),c=e.dot(_r),f=n.dot(_r);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>a)return!1}return!0}var Qm=new ns,ba=new $,eu=new $,is=class{constructor(t=new $,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Qm.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ba.subVectors(t,this.center);let e=ba.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ba,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(eu.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ba.copy(t.center).add(eu)),this.expandByPoint(ba.copy(t.center).sub(eu))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},ps=new $,nu=new $,jc=new $,Xs=new $,iu=new $,Kc=new $,su=new $,Ar=class{constructor(t=new $,e=new $(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ps)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ps.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ps.copy(this.origin).addScaledVector(this.direction,e),ps.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){nu.copy(t).add(e).multiplyScalar(.5),jc.copy(e).sub(t).normalize(),Xs.copy(this.origin).sub(nu);let r=t.distanceTo(e)*.5,o=-this.direction.dot(jc),a=Xs.dot(this.direction),l=-Xs.dot(jc),c=Xs.lengthSq(),f=Math.abs(1-o*o),p,d,h,g;if(f>0)if(p=o*l-a,d=o*a-l,g=r*f,p>=0)if(d>=-g)if(d<=g){let x=1/f;p*=x,d*=x,h=p*(p+o*d+2*a)+d*(o*p+d+2*l)+c}else d=r,p=Math.max(0,-(o*d+a)),h=-p*p+d*(d+2*l)+c;else d=-r,p=Math.max(0,-(o*d+a)),h=-p*p+d*(d+2*l)+c;else d<=-g?(p=Math.max(0,-(-o*r+a)),d=p>0?-r:Math.min(Math.max(-r,-l),r),h=-p*p+d*(d+2*l)+c):d<=g?(p=0,d=Math.min(Math.max(-r,-l),r),h=d*(d+2*l)+c):(p=Math.max(0,-(o*r+a)),d=p>0?r:Math.min(Math.max(-r,-l),r),h=-p*p+d*(d+2*l)+c);else d=o>0?-r:r,p=Math.max(0,-(o*d+a)),h=-p*p+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(nu).addScaledVector(jc,d),h}intersectSphere(t,e){ps.subVectors(t.center,this.origin);let n=ps.dot(this.direction),s=ps.dot(ps)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,f=1/this.direction.y,p=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),f>=0?(r=(t.min.y-d.y)*f,o=(t.max.y-d.y)*f):(r=(t.max.y-d.y)*f,o=(t.min.y-d.y)*f),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),p>=0?(a=(t.min.z-d.z)*p,l=(t.max.z-d.z)*p):(a=(t.max.z-d.z)*p,l=(t.min.z-d.z)*p),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ps)!==null}intersectTriangle(t,e,n,s,r){iu.subVectors(e,t),Kc.subVectors(n,t),su.crossVectors(iu,Kc);let o=this.direction.dot(su),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Xs.subVectors(this.origin,t);let l=a*this.direction.dot(Kc.crossVectors(Xs,Kc));if(l<0)return null;let c=a*this.direction.dot(iu.cross(Xs));if(c<0||l+c>o)return null;let f=-a*Xs.dot(su);return f<0?null:this.at(f/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ge=class i{constructor(t,e,n,s,r,o,a,l,c,f,p,d,h,g,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,f,p,d,h,g,x,m)}set(t,e,n,s,r,o,a,l,c,f,p,d,h,g,x,m){let u=this.elements;return u[0]=t,u[4]=e,u[8]=n,u[12]=s,u[1]=r,u[5]=o,u[9]=a,u[13]=l,u[2]=c,u[6]=f,u[10]=p,u[14]=d,u[3]=h,u[7]=g,u[11]=x,u[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/ao.setFromMatrixColumn(t,0).length(),r=1/ao.setFromMatrixColumn(t,1).length(),o=1/ao.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),f=Math.cos(r),p=Math.sin(r);if(t.order==="XYZ"){let d=o*f,h=o*p,g=a*f,x=a*p;e[0]=l*f,e[4]=-l*p,e[8]=c,e[1]=h+g*c,e[5]=d-x*c,e[9]=-a*l,e[2]=x-d*c,e[6]=g+h*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*f,h=l*p,g=c*f,x=c*p;e[0]=d+x*a,e[4]=g*a-h,e[8]=o*c,e[1]=o*p,e[5]=o*f,e[9]=-a,e[2]=h*a-g,e[6]=x+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*f,h=l*p,g=c*f,x=c*p;e[0]=d-x*a,e[4]=-o*p,e[8]=g+h*a,e[1]=h+g*a,e[5]=o*f,e[9]=x-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*f,h=o*p,g=a*f,x=a*p;e[0]=l*f,e[4]=g*c-h,e[8]=d*c+x,e[1]=l*p,e[5]=x*c+d,e[9]=h*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,h=o*c,g=a*l,x=a*c;e[0]=l*f,e[4]=x-d*p,e[8]=g*p+h,e[1]=p,e[5]=o*f,e[9]=-a*f,e[2]=-c*f,e[6]=h*p+g,e[10]=d-x*p}else if(t.order==="XZY"){let d=o*l,h=o*c,g=a*l,x=a*c;e[0]=l*f,e[4]=-p,e[8]=c*f,e[1]=d*p+x,e[5]=o*f,e[9]=h*p-g,e[2]=g*p-h,e[6]=a*f,e[10]=x*p+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(tg,t,eg)}lookAt(t,e,n){let s=this.elements;return ai.subVectors(t,e),ai.lengthSq()===0&&(ai.z=1),ai.normalize(),qs.crossVectors(n,ai),qs.lengthSq()===0&&(Math.abs(n.z)===1?ai.x+=1e-4:ai.z+=1e-4,ai.normalize(),qs.crossVectors(n,ai)),qs.normalize(),Qc.crossVectors(ai,qs),s[0]=qs.x,s[4]=Qc.x,s[8]=ai.x,s[1]=qs.y,s[5]=Qc.y,s[9]=ai.y,s[2]=qs.z,s[6]=Qc.z,s[10]=ai.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],f=n[1],p=n[5],d=n[9],h=n[13],g=n[2],x=n[6],m=n[10],u=n[14],M=n[3],w=n[7],b=n[11],y=n[15],C=s[0],E=s[4],P=s[8],v=s[12],_=s[1],A=s[5],S=s[9],L=s[13],D=s[2],R=s[6],T=s[10],N=s[14],z=s[3],O=s[7],k=s[11],J=s[15];return r[0]=o*C+a*_+l*D+c*z,r[4]=o*E+a*A+l*R+c*O,r[8]=o*P+a*S+l*T+c*k,r[12]=o*v+a*L+l*N+c*J,r[1]=f*C+p*_+d*D+h*z,r[5]=f*E+p*A+d*R+h*O,r[9]=f*P+p*S+d*T+h*k,r[13]=f*v+p*L+d*N+h*J,r[2]=g*C+x*_+m*D+u*z,r[6]=g*E+x*A+m*R+u*O,r[10]=g*P+x*S+m*T+u*k,r[14]=g*v+x*L+m*N+u*J,r[3]=M*C+w*_+b*D+y*z,r[7]=M*E+w*A+b*R+y*O,r[11]=M*P+w*S+b*T+y*k,r[15]=M*v+w*L+b*N+y*J,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],f=t[2],p=t[6],d=t[10],h=t[14],g=t[3],x=t[7],m=t[11],u=t[15];return g*(+r*l*p-s*c*p-r*a*d+n*c*d+s*a*h-n*l*h)+x*(+e*l*h-e*c*d+r*o*d-s*o*h+s*c*f-r*l*f)+m*(+e*c*p-e*a*h-r*o*p+n*o*h+r*a*f-n*c*f)+u*(-s*a*f-e*l*p+e*a*d+s*o*p-n*o*d+n*l*f)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],f=t[8],p=t[9],d=t[10],h=t[11],g=t[12],x=t[13],m=t[14],u=t[15],M=p*m*c-x*d*c+x*l*h-a*m*h-p*l*u+a*d*u,w=g*d*c-f*m*c-g*l*h+o*m*h+f*l*u-o*d*u,b=f*x*c-g*p*c+g*a*h-o*x*h-f*a*u+o*p*u,y=g*p*l-f*x*l-g*a*d+o*x*d+f*a*m-o*p*m,C=e*M+n*w+s*b+r*y;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/C;return t[0]=M*E,t[1]=(x*d*r-p*m*r-x*s*h+n*m*h+p*s*u-n*d*u)*E,t[2]=(a*m*r-x*l*r+x*s*c-n*m*c-a*s*u+n*l*u)*E,t[3]=(p*l*r-a*d*r-p*s*c+n*d*c+a*s*h-n*l*h)*E,t[4]=w*E,t[5]=(f*m*r-g*d*r+g*s*h-e*m*h-f*s*u+e*d*u)*E,t[6]=(g*l*r-o*m*r-g*s*c+e*m*c+o*s*u-e*l*u)*E,t[7]=(o*d*r-f*l*r+f*s*c-e*d*c-o*s*h+e*l*h)*E,t[8]=b*E,t[9]=(g*p*r-f*x*r-g*n*h+e*x*h+f*n*u-e*p*u)*E,t[10]=(o*x*r-g*a*r+g*n*c-e*x*c-o*n*u+e*a*u)*E,t[11]=(f*a*r-o*p*r-f*n*c+e*p*c+o*n*h-e*a*h)*E,t[12]=y*E,t[13]=(f*x*s-g*p*s+g*n*d-e*x*d-f*n*m+e*p*m)*E,t[14]=(g*a*s-o*x*s-g*n*l+e*x*l+o*n*m-e*a*m)*E,t[15]=(o*p*s-f*a*s+f*n*l-e*p*l-o*n*d+e*a*d)*E,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,f=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,f*a+n,f*l-s*o,0,c*l-s*a,f*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,f=o+o,p=a+a,d=r*c,h=r*f,g=r*p,x=o*f,m=o*p,u=a*p,M=l*c,w=l*f,b=l*p,y=n.x,C=n.y,E=n.z;return s[0]=(1-(x+u))*y,s[1]=(h+b)*y,s[2]=(g-w)*y,s[3]=0,s[4]=(h-b)*C,s[5]=(1-(d+u))*C,s[6]=(m+M)*C,s[7]=0,s[8]=(g+w)*E,s[9]=(m-M)*E,s[10]=(1-(d+x))*E,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=ao.set(s[0],s[1],s[2]).length(),o=ao.set(s[4],s[5],s[6]).length(),a=ao.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Ni.copy(this);let c=1/r,f=1/o,p=1/a;return Ni.elements[0]*=c,Ni.elements[1]*=c,Ni.elements[2]*=c,Ni.elements[4]*=f,Ni.elements[5]*=f,Ni.elements[6]*=f,Ni.elements[8]*=p,Ni.elements[9]*=p,Ni.elements[10]*=p,e.setFromRotationMatrix(Ni),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Oi,l=!1){let c=this.elements,f=2*r/(e-t),p=2*r/(n-s),d=(e+t)/(e-t),h=(n+s)/(n-s),g,x;if(l)g=r/(o-r),x=o*r/(o-r);else if(a===Oi)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Oa)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=f,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=p,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Oi,l=!1){let c=this.elements,f=2/(e-t),p=2/(n-s),d=-(e+t)/(e-t),h=-(n+s)/(n-s),g,x;if(l)g=1/(o-r),x=o/(o-r);else if(a===Oi)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===Oa)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=f,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=p,c[9]=0,c[13]=h,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},ao=new $,Ni=new ge,tg=new $(0,0,0),eg=new $(1,1,1),qs=new $,Qc=new $,ai=new $,cp=new ge,lp=new ln,Cn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],f=s[9],p=s[2],d=s[6],h=s[10];switch(e){case"XYZ":this._y=Math.asin(Ce(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,h),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ce(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(a,h),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ce(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-p,h),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ce(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(d,h),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ce(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(a,h));break;case"XZY":this._z=Math.asin(-Ce(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-f,h),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return cp.makeRotationFromQuaternion(t),this.setFromRotationMatrix(cp,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return lp.setFromEuler(this),this.setFromQuaternion(lp,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Cn.DEFAULT_ORDER="XYZ";var Ro=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},ng=0,fp=new $,co=new ln,ms=new ge,tl=new $,Sa=new $,ig=new $,sg=new ln,hp=new $(1,0,0),up=new $(0,1,0),dp=new $(0,0,1),pp={type:"added"},rg={type:"removed"},lo={type:"childadded",child:null},ru={type:"childremoved",child:null},Xe=class i extends bs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ng++}),this.uuid=_s(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new $,e=new Cn,n=new ln,s=new $(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ge},normalMatrix:{value:new Se}}),this.matrix=new ge,this.matrixWorld=new ge,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ro,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return co.setFromAxisAngle(t,e),this.quaternion.multiply(co),this}rotateOnWorldAxis(t,e){return co.setFromAxisAngle(t,e),this.quaternion.premultiply(co),this}rotateX(t){return this.rotateOnAxis(hp,t)}rotateY(t){return this.rotateOnAxis(up,t)}rotateZ(t){return this.rotateOnAxis(dp,t)}translateOnAxis(t,e){return fp.copy(t).applyQuaternion(this.quaternion),this.position.add(fp.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(hp,t)}translateY(t){return this.translateOnAxis(up,t)}translateZ(t){return this.translateOnAxis(dp,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ms.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?tl.copy(t):tl.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Sa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ms.lookAt(Sa,tl,this.up):ms.lookAt(tl,Sa,this.up),this.quaternion.setFromRotationMatrix(ms),s&&(ms.extractRotation(s.matrixWorld),co.setFromRotationMatrix(ms),this.quaternion.premultiply(co.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(pp),lo.child=t,this.dispatchEvent(lo),lo.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(rg),ru.child=t,this.dispatchEvent(ru),ru.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ms.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ms.multiply(t.parent.matrixWorld)),t.applyMatrix4(ms),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(pp),lo.child=t,this.dispatchEvent(lo),lo.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sa,t,ig),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sa,sg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){let p=l[c];r(t.shapes,p)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),f=o(t.images),p=o(t.shapes),d=o(t.skeletons),h=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),f.length>0&&(n.images=f),p.length>0&&(n.shapes=p),d.length>0&&(n.skeletons=d),h.length>0&&(n.animations=h),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let f=a[c];delete f.metadata,l.push(f)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Xe.DEFAULT_UP=new $(0,1,0);Xe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Xe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Fi=new $,gs=new $,ou=new $,xs=new $,fo=new $,ho=new $,mp=new $,au=new $,cu=new $,lu=new $,fu=new Le,hu=new Le,uu=new Le,ys=class i{constructor(t=new $,e=new $,n=new $){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Fi.subVectors(t,e),s.cross(Fi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Fi.subVectors(s,e),gs.subVectors(n,e),ou.subVectors(t,e);let o=Fi.dot(Fi),a=Fi.dot(gs),l=Fi.dot(ou),c=gs.dot(gs),f=gs.dot(ou),p=o*c-a*a;if(p===0)return r.set(0,0,0),null;let d=1/p,h=(c*l-a*f)*d,g=(o*f-a*l)*d;return r.set(1-h-g,g,h)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,xs)===null?!1:xs.x>=0&&xs.y>=0&&xs.x+xs.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,xs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,xs.x),l.addScaledVector(o,xs.y),l.addScaledVector(a,xs.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return fu.setScalar(0),hu.setScalar(0),uu.setScalar(0),fu.fromBufferAttribute(t,e),hu.fromBufferAttribute(t,n),uu.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(fu,r.x),o.addScaledVector(hu,r.y),o.addScaledVector(uu,r.z),o}static isFrontFacing(t,e,n,s){return Fi.subVectors(n,e),gs.subVectors(t,e),Fi.cross(gs).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Fi.subVectors(this.c,this.b),gs.subVectors(this.a,this.b),Fi.cross(gs).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;fo.subVectors(s,n),ho.subVectors(r,n),au.subVectors(t,n);let l=fo.dot(au),c=ho.dot(au);if(l<=0&&c<=0)return e.copy(n);cu.subVectors(t,s);let f=fo.dot(cu),p=ho.dot(cu);if(f>=0&&p<=f)return e.copy(s);let d=l*p-f*c;if(d<=0&&l>=0&&f<=0)return o=l/(l-f),e.copy(n).addScaledVector(fo,o);lu.subVectors(t,r);let h=fo.dot(lu),g=ho.dot(lu);if(g>=0&&h<=g)return e.copy(r);let x=h*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(ho,a);let m=f*g-h*p;if(m<=0&&p-f>=0&&h-g>=0)return mp.subVectors(r,s),a=(p-f)/(p-f+(h-g)),e.copy(s).addScaledVector(mp,a);let u=1/(m+x+d);return o=x*u,a=d*u,e.copy(n).addScaledVector(fo,o).addScaledVector(ho,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},w0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ys={h:0,s:0,l:0},el={h:0,s:0,l:0};function du(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var jt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Be){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ue.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Ue.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ue.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Ue.workingColorSpace){if(t=qu(t,1),e=Ce(e,0,1),n=Ce(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=du(o,r,t+1/3),this.g=du(o,r,t),this.b=du(o,r,t-1/3)}return Ue.colorSpaceToWorking(this,s),this}setStyle(t,e=Be){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Be){let n=w0[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=vs(t.r),this.g=vs(t.g),this.b=vs(t.b),this}copyLinearToSRGB(t){return this.r=bo(t.r),this.g=bo(t.g),this.b=bo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Be){return Ue.workingToColorSpace(Dn.copy(this),t),Math.round(Ce(Dn.r*255,0,255))*65536+Math.round(Ce(Dn.g*255,0,255))*256+Math.round(Ce(Dn.b*255,0,255))}getHexString(t=Be){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ue.workingColorSpace){Ue.workingToColorSpace(Dn.copy(this),e);let n=Dn.r,s=Dn.g,r=Dn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,f=(a+o)/2;if(a===o)l=0,c=0;else{let p=o-a;switch(c=f<=.5?p/(o+a):p/(2-o-a),o){case n:l=(s-r)/p+(s<r?6:0);break;case s:l=(r-n)/p+2;break;case r:l=(n-s)/p+4;break}l/=6}return t.h=l,t.s=c,t.l=f,t}getRGB(t,e=Ue.workingColorSpace){return Ue.workingToColorSpace(Dn.copy(this),e),t.r=Dn.r,t.g=Dn.g,t.b=Dn.b,t}getStyle(t=Be){Ue.workingToColorSpace(Dn.copy(this),t);let e=Dn.r,n=Dn.g,s=Dn.b;return t!==Be?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ys),this.setHSL(Ys.h+t,Ys.s+e,Ys.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ys),t.getHSL(el);let n=Da(Ys.h,el.h,e),s=Da(Ys.s,el.s,e),r=Da(Ys.l,el.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Dn=new jt;jt.NAMES=w0;var og=0,_i=class extends bs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:og++}),this.uuid=_s(),this.name="",this.type="Material",this.blending=Sr,this.side=Ms,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Sl,this.blendDst=wl,this.blendEquation=$s,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new jt(0,0,0),this.blendAlpha=0,this.depthFunc=wr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Eu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=br,this.stencilZFail=br,this.stencilZPass=br,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Sr&&(n.blending=this.blending),this.side!==Ms&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Sl&&(n.blendSrc=this.blendSrc),this.blendDst!==wl&&(n.blendDst=this.blendDst),this.blendEquation!==$s&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==wr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Eu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==br&&(n.stencilFail=this.stencilFail),this.stencilZFail!==br&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==br&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},ve=class extends _i{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cn,this.combine=cf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var cn=new $,nl=new Qt,ag=0,We=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ag++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Al,this.updateRanges=[],this.gpuType=ki,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)nl.fromBufferAttribute(this,e),nl.applyMatrix3(t),this.setXY(e,nl.x,nl.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)cn.fromBufferAttribute(this,e),cn.applyMatrix3(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)cn.fromBufferAttribute(this,e),cn.applyMatrix4(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)cn.fromBufferAttribute(this,e),cn.applyNormalMatrix(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)cn.fromBufferAttribute(this,e),cn.transformDirection(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Bi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Oe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Bi(e,this.array)),e}setX(t,e){return this.normalized&&(e=Oe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Bi(e,this.array)),e}setY(t,e){return this.normalized&&(e=Oe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Bi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Oe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Bi(e,this.array)),e}setW(t,e){return this.normalized&&(e=Oe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Oe(e,this.array),n=Oe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Oe(e,this.array),n=Oe(n,this.array),s=Oe(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Oe(e,this.array),n=Oe(n,this.array),s=Oe(s,this.array),r=Oe(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Al&&(t.usage=this.usage),t}};var ka=class extends We{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Va=class extends We{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var te=class extends We{constructor(t,e,n){super(new Float32Array(t),e,n)}},cg=0,xi=new ge,pu=new Xe,uo=new $,ci=new ns,wa=new ns,Mn=new $,xe=class i extends bs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:cg++}),this.uuid=_s(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Yu(t)?Va:ka)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Se().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return xi.makeRotationFromQuaternion(t),this.applyMatrix4(xi),this}rotateX(t){return xi.makeRotationX(t),this.applyMatrix4(xi),this}rotateY(t){return xi.makeRotationY(t),this.applyMatrix4(xi),this}rotateZ(t){return xi.makeRotationZ(t),this.applyMatrix4(xi),this}translate(t,e,n){return xi.makeTranslation(t,e,n),this.applyMatrix4(xi),this}scale(t,e,n){return xi.makeScale(t,e,n),this.applyMatrix4(xi),this}lookAt(t){return pu.lookAt(t),pu.updateMatrix(),this.applyMatrix4(pu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(uo).negate(),this.translate(uo.x,uo.y,uo.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new te(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ns);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new $(-1/0,-1/0,-1/0),new $(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];ci.setFromBufferAttribute(r),this.morphTargetsRelative?(Mn.addVectors(this.boundingBox.min,ci.min),this.boundingBox.expandByPoint(Mn),Mn.addVectors(this.boundingBox.max,ci.max),this.boundingBox.expandByPoint(Mn)):(this.boundingBox.expandByPoint(ci.min),this.boundingBox.expandByPoint(ci.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new is);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new $,1/0);return}if(t){let n=this.boundingSphere.center;if(ci.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];wa.setFromBufferAttribute(a),this.morphTargetsRelative?(Mn.addVectors(ci.min,wa.min),ci.expandByPoint(Mn),Mn.addVectors(ci.max,wa.max),ci.expandByPoint(Mn)):(ci.expandByPoint(wa.min),ci.expandByPoint(wa.max))}ci.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Mn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Mn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,f=a.count;c<f;c++)Mn.fromBufferAttribute(a,c),l&&(uo.fromBufferAttribute(t,c),Mn.add(uo)),s=Math.max(s,n.distanceToSquared(Mn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new We(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let P=0;P<n.count;P++)a[P]=new $,l[P]=new $;let c=new $,f=new $,p=new $,d=new Qt,h=new Qt,g=new Qt,x=new $,m=new $;function u(P,v,_){c.fromBufferAttribute(n,P),f.fromBufferAttribute(n,v),p.fromBufferAttribute(n,_),d.fromBufferAttribute(r,P),h.fromBufferAttribute(r,v),g.fromBufferAttribute(r,_),f.sub(c),p.sub(c),h.sub(d),g.sub(d);let A=1/(h.x*g.y-g.x*h.y);isFinite(A)&&(x.copy(f).multiplyScalar(g.y).addScaledVector(p,-h.y).multiplyScalar(A),m.copy(p).multiplyScalar(h.x).addScaledVector(f,-g.x).multiplyScalar(A),a[P].add(x),a[v].add(x),a[_].add(x),l[P].add(m),l[v].add(m),l[_].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let P=0,v=M.length;P<v;++P){let _=M[P],A=_.start,S=_.count;for(let L=A,D=A+S;L<D;L+=3)u(t.getX(L+0),t.getX(L+1),t.getX(L+2))}let w=new $,b=new $,y=new $,C=new $;function E(P){y.fromBufferAttribute(s,P),C.copy(y);let v=a[P];w.copy(v),w.sub(y.multiplyScalar(y.dot(v))).normalize(),b.crossVectors(C,v);let A=b.dot(l[P])<0?-1:1;o.setXYZW(P,w.x,w.y,w.z,A)}for(let P=0,v=M.length;P<v;++P){let _=M[P],A=_.start,S=_.count;for(let L=A,D=A+S;L<D;L+=3)E(t.getX(L+0)),E(t.getX(L+1)),E(t.getX(L+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new We(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,h=n.count;d<h;d++)n.setXYZ(d,0,0,0);let s=new $,r=new $,o=new $,a=new $,l=new $,c=new $,f=new $,p=new $;if(t)for(let d=0,h=t.count;d<h;d+=3){let g=t.getX(d+0),x=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),f.subVectors(o,r),p.subVectors(s,r),f.cross(p),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),a.add(f),l.add(f),c.add(f),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,h=e.count;d<h;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),f.subVectors(o,r),p.subVectors(s,r),f.cross(p),n.setXYZ(d+0,f.x,f.y,f.z),n.setXYZ(d+1,f.x,f.y,f.z),n.setXYZ(d+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Mn.fromBufferAttribute(t,e),Mn.normalize(),t.setXYZ(e,Mn.x,Mn.y,Mn.z)}toNonIndexed(){function t(a,l){let c=a.array,f=a.itemSize,p=a.normalized,d=new c.constructor(l.length*f),h=0,g=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?h=l[x]*a.data.stride+a.offset:h=l[x]*f;for(let u=0;u<f;u++)d[g++]=c[h++]}return new We(d,f,p)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let f=0,p=c.length;f<p;f++){let d=c[f],h=t(d,n);l.push(h)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],f=[];for(let p=0,d=c.length;p<d;p++){let h=c[p];f.push(h.toJSON(t.data))}f.length>0&&(s[l]=f,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let f=s[c];this.setAttribute(c,f.clone(e))}let r=t.morphAttributes;for(let c in r){let f=[],p=r[c];for(let d=0,h=p.length;d<h;d++)f.push(p[d].clone(e));this.morphAttributes[c]=f}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,f=o.length;c<f;c++){let p=o[c];this.addGroup(p.start,p.count,p.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},gp=new ge,vr=new Ar,il=new is,xp=new $,sl=new $,rl=new $,ol=new $,mu=new $,al=new $,yp=new $,cl=new $,oe=class extends Xe{constructor(t=new xe,e=new ve){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){al.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let f=a[l],p=r[l];f!==0&&(mu.fromBufferAttribute(p,t),o?al.addScaledVector(mu,f):al.addScaledVector(mu.sub(e),f))}e.add(al)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),il.copy(n.boundingSphere),il.applyMatrix4(r),vr.copy(t.ray).recast(t.near),!(il.containsPoint(vr.origin)===!1&&(vr.intersectSphere(il,xp)===null||vr.origin.distanceToSquared(xp)>(t.far-t.near)**2))&&(gp.copy(r).invert(),vr.copy(t.ray).applyMatrix4(gp),!(n.boundingBox!==null&&vr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,vr)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,f=r.attributes.uv1,p=r.attributes.normal,d=r.groups,h=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],u=o[m.materialIndex],M=Math.max(m.start,h.start),w=Math.min(a.count,Math.min(m.start+m.count,h.start+h.count));for(let b=M,y=w;b<y;b+=3){let C=a.getX(b),E=a.getX(b+1),P=a.getX(b+2);s=ll(this,u,t,n,c,f,p,C,E,P),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,h.start),x=Math.min(a.count,h.start+h.count);for(let m=g,u=x;m<u;m+=3){let M=a.getX(m),w=a.getX(m+1),b=a.getX(m+2);s=ll(this,o,t,n,c,f,p,M,w,b),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],u=o[m.materialIndex],M=Math.max(m.start,h.start),w=Math.min(l.count,Math.min(m.start+m.count,h.start+h.count));for(let b=M,y=w;b<y;b+=3){let C=b,E=b+1,P=b+2;s=ll(this,u,t,n,c,f,p,C,E,P),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,h.start),x=Math.min(l.count,h.start+h.count);for(let m=g,u=x;m<u;m+=3){let M=m,w=m+1,b=m+2;s=ll(this,o,t,n,c,f,p,M,w,b),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function lg(i,t,e,n,s,r,o,a){let l;if(t.side===xn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Ms,a),l===null)return null;cl.copy(a),cl.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(cl);return c<e.near||c>e.far?null:{distance:c,point:cl.clone(),object:i}}function ll(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,sl),i.getVertexPosition(l,rl),i.getVertexPosition(c,ol);let f=lg(i,t,e,n,sl,rl,ol,yp);if(f){let p=new $;ys.getBarycoord(yp,sl,rl,ol,p),s&&(f.uv=ys.getInterpolatedAttribute(s,a,l,c,p,new Qt)),r&&(f.uv1=ys.getInterpolatedAttribute(r,a,l,c,p,new Qt)),o&&(f.normal=ys.getInterpolatedAttribute(o,a,l,c,p,new $),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new $,materialIndex:0};ys.getNormal(sl,rl,ol,d.normal),f.face=d,f.barycoord=p}return f}var ke=class i extends xe{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],f=[],p=[],d=0,h=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new te(c,3)),this.setAttribute("normal",new te(f,3)),this.setAttribute("uv",new te(p,2));function g(x,m,u,M,w,b,y,C,E,P,v){let _=b/E,A=y/P,S=b/2,L=y/2,D=C/2,R=E+1,T=P+1,N=0,z=0,O=new $;for(let k=0;k<T;k++){let J=k*A-L;for(let lt=0;lt<R;lt++){let tt=lt*_-S;O[x]=tt*M,O[m]=J*w,O[u]=D,c.push(O.x,O.y,O.z),O[x]=0,O[m]=0,O[u]=C>0?1:-1,f.push(O.x,O.y,O.z),p.push(lt/E),p.push(1-k/P),N+=1}}for(let k=0;k<P;k++)for(let J=0;J<E;J++){let lt=d+J+R*k,tt=d+J+R*(k+1),j=d+(J+1)+R*(k+1),ct=d+(J+1)+R*k;l.push(lt,tt,ct),l.push(tt,j,ct),z+=6}a.addGroup(h,z,v),h+=z,d+=N}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Dr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Nn(i){let t={};for(let e=0;e<i.length;e++){let n=Dr(i[e]);for(let s in n)t[s]=n[s]}return t}function fg(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Zu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ue.workingColorSpace}var T0={clone:Dr,merge:Nn},hg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ug=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,fn=class extends _i{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=hg,this.fragmentShader=ug,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Dr(t.uniforms),this.uniformsGroups=fg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Ga=class extends Xe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ge,this.projectionMatrix=new ge,this.projectionMatrixInverse=new ge,this.coordinateSystem=Oi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Zs=new $,_p=new Qt,vp=new Qt,mn=class extends Ga{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=To*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(La*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return To*2*Math.atan(Math.tan(La*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Zs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Zs.x,Zs.y).multiplyScalar(-t/Zs.z),Zs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Zs.x,Zs.y).multiplyScalar(-t/Zs.z)}getViewSize(t,e){return this.getViewBounds(t,_p,vp),e.subVectors(vp,_p)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(La*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},po=-90,mo=1,Il=class extends Xe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new mn(po,mo,t,e);s.layers=this.layers,this.add(s);let r=new mn(po,mo,t,e);r.layers=this.layers,this.add(r);let o=new mn(po,mo,t,e);o.layers=this.layers,this.add(o);let a=new mn(po,mo,t,e);a.layers=this.layers,this.add(a);let l=new mn(po,mo,t,e);l.layers=this.layers,this.add(l);let c=new mn(po,mo,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Oi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Oa)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,f]=this.children,p=t.getRenderTarget(),d=t.getActiveCubeFace(),h=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,f),t.setRenderTarget(p,d,h),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Ha=class extends Un{constructor(t=[],e=Pr,n,s,r,o,a,l,c,f){super(t,e,n,s,r,o,a,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Pl=class extends yi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Ha(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ke(5,5,5),r=new fn({name:"CubemapFromEquirect",uniforms:Dr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:xn,blending:ws});r.uniforms.tEquirect.value=e;let o=new oe(s,r),a=e.minFilter;return e.minFilter===bi&&(e.minFilter=Gn),new Il(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},le=class extends Xe{constructor(){super(),this.isGroup=!0,this.type="Group"}},dg={type:"move"},Io=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new le,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new le,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new $,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new $),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new le,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new $,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new $),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),u=this._getHandJoint(c,x);m!==null&&(u.matrix.fromArray(m.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=m.radius),u.visible=m!==null}let f=c.joints["index-finger-tip"],p=c.joints["thumb-tip"],d=f.position.distanceTo(p.position),h=.02,g=.005;c.inputState.pinching&&d>h+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=h-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(dg)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new le;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}};var Wa=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new jt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Xa=class extends Xe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Cn,this.environmentIntensity=1,this.environmentRotation=new Cn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},qa=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Al,this.updateRanges=[],this.version=0,this.uuid=_s()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=_s()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=_s()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Vn=new $,Po=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Vn.fromBufferAttribute(this,e),Vn.applyMatrix4(t),this.setXYZ(e,Vn.x,Vn.y,Vn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Vn.fromBufferAttribute(this,e),Vn.applyNormalMatrix(t),this.setXYZ(e,Vn.x,Vn.y,Vn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Vn.fromBufferAttribute(this,e),Vn.transformDirection(t),this.setXYZ(e,Vn.x,Vn.y,Vn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Bi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Oe(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Oe(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Oe(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Oe(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Oe(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Bi(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Bi(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Bi(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Bi(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Oe(e,this.array),n=Oe(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Oe(e,this.array),n=Oe(n,this.array),s=Oe(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Oe(e,this.array),n=Oe(n,this.array),s=Oe(s,this.array),r=Oe(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new We(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},gn=class extends _i{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new jt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},go,Ta=new $,xo=new $,yo=new $,_o=new Qt,Aa=new Qt,A0=new ge,fl=new $,Ea=new $,hl=new $,Mp=new Qt,gu=new Qt,bp=new Qt,bn=class extends Xe{constructor(t=new gn){if(super(),this.isSprite=!0,this.type="Sprite",go===void 0){go=new xe;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new qa(e,5);go.setIndex([0,1,2,0,2,3]),go.setAttribute("position",new Po(n,3,0,!1)),go.setAttribute("uv",new Po(n,2,3,!1))}this.geometry=go,this.material=t,this.center=new Qt(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),xo.setFromMatrixScale(this.matrixWorld),A0.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),yo.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&xo.multiplyScalar(-yo.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;ul(fl.set(-.5,-.5,0),yo,o,xo,s,r),ul(Ea.set(.5,-.5,0),yo,o,xo,s,r),ul(hl.set(.5,.5,0),yo,o,xo,s,r),Mp.set(0,0),gu.set(1,0),bp.set(1,1);let a=t.ray.intersectTriangle(fl,Ea,hl,!1,Ta);if(a===null&&(ul(Ea.set(-.5,.5,0),yo,o,xo,s,r),gu.set(0,1),a=t.ray.intersectTriangle(fl,hl,Ea,!1,Ta),a===null))return;let l=t.ray.origin.distanceTo(Ta);l<t.near||l>t.far||e.push({distance:l,point:Ta.clone(),uv:ys.getInterpolation(Ta,fl,Ea,hl,Mp,gu,bp,new Qt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function ul(i,t,e,n,s,r){_o.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Aa.x=r*_o.x-s*_o.y,Aa.y=s*_o.x+r*_o.y):Aa.copy(_o),i.copy(t),i.x+=Aa.x,i.y+=Aa.y,i.applyMatrix4(A0)}var Ks=class extends Un{constructor(t=null,e=1,n=1,s,r,o,a,l,c=Zn,f=Zn,p,d){super(null,o,a,l,c,f,s,r,p,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Lo=class extends We{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},vo=new ge,Sp=new ge,dl=[],wp=new ns,pg=new ge,Ca=new oe,Ra=new is,qe=class extends oe{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Lo(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,pg)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ns),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,vo),wp.copy(t.boundingBox).applyMatrix4(vo),this.boundingBox.union(wp)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new is),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,vo),Ra.copy(t.boundingSphere).applyMatrix4(vo),this.boundingSphere.union(Ra)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Ca.geometry=this.geometry,Ca.material=this.material,Ca.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ra.copy(this.boundingSphere),Ra.applyMatrix4(n),t.ray.intersectsSphere(Ra)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,vo),Sp.multiplyMatrices(n,vo),Ca.matrixWorld=Sp,Ca.raycast(t,dl);for(let o=0,a=dl.length;o<a;o++){let l=dl[o];l.instanceId=r,l.object=this,e.push(l)}dl.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Lo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ks(new Float32Array(s*this.count),s,this.count,mf,ki));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},xu=new $,mg=new $,gg=new Se,Yn=class{constructor(t=new $(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=xu.subVectors(n,e).cross(mg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(xu),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||gg.getNormalMatrix(t),s=this.coplanarPoint(xu).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Mr=new is,xg=new Qt(.5,.5),pl=new $,Do=class{constructor(t=new Yn,e=new Yn,n=new Yn,s=new Yn,r=new Yn,o=new Yn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Oi,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],f=r[4],p=r[5],d=r[6],h=r[7],g=r[8],x=r[9],m=r[10],u=r[11],M=r[12],w=r[13],b=r[14],y=r[15];if(s[0].setComponents(c-o,h-f,u-g,y-M).normalize(),s[1].setComponents(c+o,h+f,u+g,y+M).normalize(),s[2].setComponents(c+a,h+p,u+x,y+w).normalize(),s[3].setComponents(c-a,h-p,u-x,y-w).normalize(),n)s[4].setComponents(l,d,m,b).normalize(),s[5].setComponents(c-l,h-d,u-m,y-b).normalize();else if(s[4].setComponents(c-l,h-d,u-m,y-b).normalize(),e===Oi)s[5].setComponents(c+l,h+d,u+m,y+b).normalize();else if(e===Oa)s[5].setComponents(l,d,m,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Mr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Mr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Mr)}intersectsSprite(t){Mr.center.set(0,0,0);let e=xg.distanceTo(t.center);return Mr.radius=.7071067811865476+e,Mr.applyMatrix4(t.matrixWorld),this.intersectsSphere(Mr)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(pl.x=s.normal.x>0?t.max.x:t.min.x,pl.y=s.normal.y>0?t.max.y:t.min.y,pl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(pl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Uo=class extends _i{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new jt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Ll=new $,Dl=new $,Tp=new ge,Ia=new Ar,ml=new is,yu=new $,Ap=new $,Ya=class extends Xe{constructor(t=new xe,e=new Uo){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Ll.fromBufferAttribute(e,s-1),Dl.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Ll.distanceTo(Dl);t.setAttribute("lineDistance",new te(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ml.copy(n.boundingSphere),ml.applyMatrix4(s),ml.radius+=r,t.ray.intersectsSphere(ml)===!1)return;Tp.copy(s).invert(),Ia.copy(t.ray).applyMatrix4(Tp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,f=n.index,d=n.attributes.position;if(f!==null){let h=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let x=h,m=g-1;x<m;x+=c){let u=f.getX(x),M=f.getX(x+1),w=gl(this,t,Ia,l,u,M,x);w&&e.push(w)}if(this.isLineLoop){let x=f.getX(g-1),m=f.getX(h),u=gl(this,t,Ia,l,x,m,g-1);u&&e.push(u)}}else{let h=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let x=h,m=g-1;x<m;x+=c){let u=gl(this,t,Ia,l,x,x+1,x);u&&e.push(u)}if(this.isLineLoop){let x=gl(this,t,Ia,l,g-1,h,g-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function gl(i,t,e,n,s,r,o){let a=i.geometry.attributes.position;if(Ll.fromBufferAttribute(a,s),Dl.fromBufferAttribute(a,r),e.distanceSqToSegment(Ll,Dl,yu,Ap)>n)return;yu.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(yu);if(!(c<t.near||c>t.far))return{distance:c,point:Ap.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var No=class extends _i{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new jt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ep=new ge,Cu=new Ar,xl=new is,yl=new $,Za=class extends Xe{constructor(t=new xe,e=new No){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),xl.copy(n.boundingSphere),xl.applyMatrix4(s),xl.radius+=r,t.ray.intersectsSphere(xl)===!1)return;Ep.copy(s).invert(),Cu.copy(t.ray).applyMatrix4(Ep);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,p=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),h=Math.min(c.count,o.start+o.count);for(let g=d,x=h;g<x;g++){let m=c.getX(g);yl.fromBufferAttribute(p,m),Cp(yl,m,l,s,t,e,this)}}else{let d=Math.max(0,o.start),h=Math.min(p.count,o.start+o.count);for(let g=d,x=h;g<x;g++)yl.fromBufferAttribute(p,g),Cp(yl,g,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Cp(i,t,e,n,s,r,o){let a=Cu.distanceSqToPoint(i);if(a<e){let l=new $;Cu.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Sn=class extends Un{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ja=class extends Un{constructor(t,e,n=nr,s,r,o,a=Zn,l=Zn,c,f=wo,p=1){if(f!==wo&&f!==Go)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:p};super(d,s,r,o,a,l,f,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Co(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},$a=class extends Un{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var Er=class i extends xe{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new $,f=new Qt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let p=0,d=3;p<=e;p++,d+=3){let h=n+p/e*s;c.x=t*Math.cos(h),c.y=t*Math.sin(h),o.push(c.x,c.y,c.z),a.push(0,0,1),f.x=(o[d]/t+1)/2,f.y=(o[d+1]/t+1)/2,l.push(f.x,f.y)}for(let p=1;p<=e;p++)r.push(p,p+1,0);this.setIndex(r),this.setAttribute("position",new te(o,3)),this.setAttribute("normal",new te(a,3)),this.setAttribute("uv",new te(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Te=class i extends xe{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let f=[],p=[],d=[],h=[],g=0,x=[],m=n/2,u=0;M(),o===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(f),this.setAttribute("position",new te(p,3)),this.setAttribute("normal",new te(d,3)),this.setAttribute("uv",new te(h,2));function M(){let b=new $,y=new $,C=0,E=(e-t)/n;for(let P=0;P<=r;P++){let v=[],_=P/r,A=_*(e-t)+t;for(let S=0;S<=s;S++){let L=S/s,D=L*l+a,R=Math.sin(D),T=Math.cos(D);y.x=A*R,y.y=-_*n+m,y.z=A*T,p.push(y.x,y.y,y.z),b.set(R,E,T).normalize(),d.push(b.x,b.y,b.z),h.push(L,1-_),v.push(g++)}x.push(v)}for(let P=0;P<s;P++)for(let v=0;v<r;v++){let _=x[v][P],A=x[v+1][P],S=x[v+1][P+1],L=x[v][P+1];(t>0||v!==0)&&(f.push(_,A,L),C+=3),(e>0||v!==r-1)&&(f.push(A,S,L),C+=3)}c.addGroup(u,C,0),u+=C}function w(b){let y=g,C=new Qt,E=new $,P=0,v=b===!0?t:e,_=b===!0?1:-1;for(let S=1;S<=s;S++)p.push(0,m*_,0),d.push(0,_,0),h.push(.5,.5),g++;let A=g;for(let S=0;S<=s;S++){let D=S/s*l+a,R=Math.cos(D),T=Math.sin(D);E.x=v*T,E.y=m*_,E.z=v*R,p.push(E.x,E.y,E.z),d.push(0,_,0),C.x=R*.5+.5,C.y=T*.5*_+.5,h.push(C.x,C.y),g++}for(let S=0;S<s;S++){let L=y+S,D=A+S;b===!0?f.push(D,D+1,L):f.push(D+1,D,L),P+=3}c.addGroup(u,P,b===!0?1:2),u+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ja=class i extends Te{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Fo=class i extends xe{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),f(),this.setAttribute("position",new te(r,3)),this.setAttribute("normal",new te(r.slice(),3)),this.setAttribute("uv",new te(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(M){let w=new $,b=new $,y=new $;for(let C=0;C<e.length;C+=3)h(e[C+0],w),h(e[C+1],b),h(e[C+2],y),l(w,b,y,M)}function l(M,w,b,y){let C=y+1,E=[];for(let P=0;P<=C;P++){E[P]=[];let v=M.clone().lerp(b,P/C),_=w.clone().lerp(b,P/C),A=C-P;for(let S=0;S<=A;S++)S===0&&P===C?E[P][S]=v:E[P][S]=v.clone().lerp(_,S/A)}for(let P=0;P<C;P++)for(let v=0;v<2*(C-P)-1;v++){let _=Math.floor(v/2);v%2===0?(d(E[P][_+1]),d(E[P+1][_]),d(E[P][_])):(d(E[P][_+1]),d(E[P+1][_+1]),d(E[P+1][_]))}}function c(M){let w=new $;for(let b=0;b<r.length;b+=3)w.x=r[b+0],w.y=r[b+1],w.z=r[b+2],w.normalize().multiplyScalar(M),r[b+0]=w.x,r[b+1]=w.y,r[b+2]=w.z}function f(){let M=new $;for(let w=0;w<r.length;w+=3){M.x=r[w+0],M.y=r[w+1],M.z=r[w+2];let b=m(M)/2/Math.PI+.5,y=u(M)/Math.PI+.5;o.push(b,1-y)}g(),p()}function p(){for(let M=0;M<o.length;M+=6){let w=o[M+0],b=o[M+2],y=o[M+4],C=Math.max(w,b,y),E=Math.min(w,b,y);C>.9&&E<.1&&(w<.2&&(o[M+0]+=1),b<.2&&(o[M+2]+=1),y<.2&&(o[M+4]+=1))}}function d(M){r.push(M.x,M.y,M.z)}function h(M,w){let b=M*3;w.x=t[b+0],w.y=t[b+1],w.z=t[b+2]}function g(){let M=new $,w=new $,b=new $,y=new $,C=new Qt,E=new Qt,P=new Qt;for(let v=0,_=0;v<r.length;v+=9,_+=6){M.set(r[v+0],r[v+1],r[v+2]),w.set(r[v+3],r[v+4],r[v+5]),b.set(r[v+6],r[v+7],r[v+8]),C.set(o[_+0],o[_+1]),E.set(o[_+2],o[_+3]),P.set(o[_+4],o[_+5]),y.copy(M).add(w).add(b).divideScalar(3);let A=m(y);x(C,_+0,M,A),x(E,_+2,w,A),x(P,_+4,b,A)}}function x(M,w,b,y){y<0&&M.x===1&&(o[w]=M.x-1),b.x===0&&b.z===0&&(o[w]=y/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function u(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}},Ss=class i extends Fo{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var vi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let f=n[s],d=n[s+1]-f,h=(o-f)/d;return(s+h)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new Qt:new $);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new $,s=[],r=[],o=[],a=new $,l=new ge;for(let h=0;h<=t;h++){let g=h/t;s[h]=this.getTangentAt(g,new $)}r[0]=new $,o[0]=new $;let c=Number.MAX_VALUE,f=Math.abs(s[0].x),p=Math.abs(s[0].y),d=Math.abs(s[0].z);f<=c&&(c=f,n.set(1,0,0)),p<=c&&(c=p,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let h=1;h<=t;h++){if(r[h]=r[h-1].clone(),o[h]=o[h-1].clone(),a.crossVectors(s[h-1],s[h]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Ce(s[h-1].dot(s[h]),-1,1));r[h].applyMatrix4(l.makeRotationAxis(a,g))}o[h].crossVectors(s[h],r[h])}if(e===!0){let h=Math.acos(Ce(r[0].dot(r[t]),-1,1));h/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(h=-h);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],h*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Ka=class extends vi{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Qt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let f=Math.cos(this.aRotation),p=Math.sin(this.aRotation),d=l-this.aX,h=c-this.aY;l=d*f-h*p+this.aX,c=d*p+h*f+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Ul=class extends Ka{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Ju(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,f,p){let d=(o-r)/c-(a-r)/(c+f)+(a-o)/f,h=(a-o)/f-(l-o)/(f+p)+(l-a)/p;d*=f,h*=f,s(o,a,d,h)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var _l=new $,_u=new Ju,vu=new Ju,Mu=new Ju,li=class extends vi{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new $){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,f;this.closed||a>0?c=s[(a-1)%r]:(_l.subVectors(s[0],s[1]).add(s[0]),c=_l);let p=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?f=s[(a+2)%r]:(_l.subVectors(s[r-1],s[r-2]).add(s[r-1]),f=_l),this.curveType==="centripetal"||this.curveType==="chordal"){let h=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(p),h),x=Math.pow(p.distanceToSquared(d),h),m=Math.pow(d.distanceToSquared(f),h);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),_u.initNonuniformCatmullRom(c.x,p.x,d.x,f.x,g,x,m),vu.initNonuniformCatmullRom(c.y,p.y,d.y,f.y,g,x,m),Mu.initNonuniformCatmullRom(c.z,p.z,d.z,f.z,g,x,m)}else this.curveType==="catmullrom"&&(_u.initCatmullRom(c.x,p.x,d.x,f.x,this.tension),vu.initCatmullRom(c.y,p.y,d.y,f.y,this.tension),Mu.initCatmullRom(c.z,p.z,d.z,f.z,this.tension));return n.set(_u.calc(l),vu.calc(l),Mu.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new $().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Rp(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function yg(i,t){let e=1-i;return e*e*t}function _g(i,t){return 2*(1-i)*i*t}function vg(i,t){return i*i*t}function Ua(i,t,e,n){return yg(i,t)+_g(i,e)+vg(i,n)}function Mg(i,t){let e=1-i;return e*e*e*t}function bg(i,t){let e=1-i;return 3*e*e*i*t}function Sg(i,t){return 3*(1-i)*i*i*t}function wg(i,t){return i*i*i*t}function Na(i,t,e,n,s){return Mg(i,t)+bg(i,e)+Sg(i,n)+wg(i,s)}var Nl=class extends vi{constructor(t=new Qt,e=new Qt,n=new Qt,s=new Qt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Qt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Na(t,s.x,r.x,o.x,a.x),Na(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Fl=class extends vi{constructor(t=new $,e=new $,n=new $,s=new $){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new $){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Na(t,s.x,r.x,o.x,a.x),Na(t,s.y,r.y,o.y,a.y),Na(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Bl=class extends vi{constructor(t=new Qt,e=new Qt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Qt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Qt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ol=class extends vi{constructor(t=new $,e=new $){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new $){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new $){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},zl=class extends vi{constructor(t=new Qt,e=new Qt,n=new Qt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Qt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Ua(t,s.x,r.x,o.x),Ua(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Qa=class extends vi{constructor(t=new $,e=new $,n=new $){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new $){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Ua(t,s.x,r.x,o.x),Ua(t,s.y,r.y,o.y),Ua(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},kl=class extends vi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Qt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],f=s[o>s.length-2?s.length-1:o+1],p=s[o>s.length-3?s.length-1:o+2];return n.set(Rp(a,l.x,c.x,f.x,p.x),Rp(a,l.y,c.y,f.y,p.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Qt().fromArray(s))}return this}},Tg=Object.freeze({__proto__:null,ArcCurve:Ul,CatmullRomCurve3:li,CubicBezierCurve:Nl,CubicBezierCurve3:Fl,EllipseCurve:Ka,LineCurve:Bl,LineCurve3:Ol,QuadraticBezierCurve:zl,QuadraticBezierCurve3:Qa,SplineCurve:kl});var tc=class i extends Fo{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},Cr=class i extends xe{constructor(t=[new Qt(0,-.5),new Qt(.5,0),new Qt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Ce(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],f=1/e,p=new $,d=new Qt,h=new $,g=new $,x=new $,m=0,u=0;for(let M=0;M<=t.length-1;M++)switch(M){case 0:m=t[M+1].x-t[M].x,u=t[M+1].y-t[M].y,h.x=u*1,h.y=-m,h.z=u*0,x.copy(h),h.normalize(),l.push(h.x,h.y,h.z);break;case t.length-1:l.push(x.x,x.y,x.z);break;default:m=t[M+1].x-t[M].x,u=t[M+1].y-t[M].y,h.x=u*1,h.y=-m,h.z=u*0,g.copy(h),h.x+=x.x,h.y+=x.y,h.z+=x.z,h.normalize(),l.push(h.x,h.y,h.z),x.copy(g)}for(let M=0;M<=e;M++){let w=n+M*f*s,b=Math.sin(w),y=Math.cos(w);for(let C=0;C<=t.length-1;C++){p.x=t[C].x*b,p.y=t[C].y,p.z=t[C].x*y,o.push(p.x,p.y,p.z),d.x=M/e,d.y=C/(t.length-1),a.push(d.x,d.y);let E=l[3*C+0]*b,P=l[3*C+1],v=l[3*C+0]*y;c.push(E,P,v)}}for(let M=0;M<e;M++)for(let w=0;w<t.length-1;w++){let b=w+M*t.length,y=b,C=b+t.length,E=b+t.length+1,P=b+1;r.push(y,C,P),r.push(E,P,C)}this.setIndex(r),this.setAttribute("position",new te(o,3)),this.setAttribute("uv",new te(a,2)),this.setAttribute("normal",new te(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}},De=class i extends Fo{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},Ze=class i extends xe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,f=l+1,p=t/a,d=e/l,h=[],g=[],x=[],m=[];for(let u=0;u<f;u++){let M=u*d-o;for(let w=0;w<c;w++){let b=w*p-r;g.push(b,-M,0),x.push(0,0,1),m.push(w/a),m.push(1-u/l)}}for(let u=0;u<l;u++)for(let M=0;M<a;M++){let w=M+c*u,b=M+c*(u+1),y=M+1+c*(u+1),C=M+1+c*u;h.push(w,b,C),h.push(b,y,C)}this.setIndex(h),this.setAttribute("position",new te(g,3)),this.setAttribute("normal",new te(x,3)),this.setAttribute("uv",new te(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Jn=class i extends xe{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],f=[],p=t,d=(e-t)/s,h=new $,g=new Qt;for(let x=0;x<=s;x++){for(let m=0;m<=n;m++){let u=r+m/n*o;h.x=p*Math.cos(u),h.y=p*Math.sin(u),l.push(h.x,h.y,h.z),c.push(0,0,1),g.x=(h.x/e+1)/2,g.y=(h.y/e+1)/2,f.push(g.x,g.y)}p+=d}for(let x=0;x<s;x++){let m=x*(n+1);for(let u=0;u<n;u++){let M=u+m,w=M,b=M+n+1,y=M+n+2,C=M+1;a.push(w,b,C),a.push(b,y,C)}}this.setIndex(a),this.setAttribute("position",new te(l,3)),this.setAttribute("normal",new te(c,3)),this.setAttribute("uv",new te(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Mi=class i extends xe{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,f=[],p=new $,d=new $,h=[],g=[],x=[],m=[];for(let u=0;u<=n;u++){let M=[],w=u/n,b=0;u===0&&o===0?b=.5/e:u===n&&l===Math.PI&&(b=-.5/e);for(let y=0;y<=e;y++){let C=y/e;p.x=-t*Math.cos(s+C*r)*Math.sin(o+w*a),p.y=t*Math.cos(o+w*a),p.z=t*Math.sin(s+C*r)*Math.sin(o+w*a),g.push(p.x,p.y,p.z),d.copy(p).normalize(),x.push(d.x,d.y,d.z),m.push(C+b,1-w),M.push(c++)}f.push(M)}for(let u=0;u<n;u++)for(let M=0;M<e;M++){let w=f[u][M+1],b=f[u][M],y=f[u+1][M],C=f[u+1][M+1];(u!==0||o>0)&&h.push(w,b,C),(u!==n-1||l<Math.PI)&&h.push(b,y,C)}this.setIndex(h),this.setAttribute("position",new te(g,3)),this.setAttribute("normal",new te(x,3)),this.setAttribute("uv",new te(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Je=class i extends xe{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],c=[],f=new $,p=new $,d=new $;for(let h=0;h<=n;h++)for(let g=0;g<=s;g++){let x=g/s*r,m=h/n*Math.PI*2;p.x=(t+e*Math.cos(m))*Math.cos(x),p.y=(t+e*Math.cos(m))*Math.sin(x),p.z=e*Math.sin(m),a.push(p.x,p.y,p.z),f.x=t*Math.cos(x),f.y=t*Math.sin(x),d.subVectors(p,f).normalize(),l.push(d.x,d.y,d.z),c.push(g/s),c.push(h/n)}for(let h=1;h<=n;h++)for(let g=1;g<=s;g++){let x=(s+1)*h+g-1,m=(s+1)*(h-1)+g-1,u=(s+1)*(h-1)+g,M=(s+1)*h+g;o.push(x,m,M),o.push(m,u,M)}this.setIndex(o),this.setAttribute("position",new te(a,3)),this.setAttribute("normal",new te(l,3)),this.setAttribute("uv",new te(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Rr=class i extends xe{constructor(t=new Qa(new $(-1,-1,0),new $(-1,1,0),new $(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new $,l=new $,c=new Qt,f=new $,p=[],d=[],h=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new te(p,3)),this.setAttribute("normal",new te(d,3)),this.setAttribute("uv",new te(h,2));function x(){for(let w=0;w<e;w++)m(w);m(r===!1?e:0),M(),u()}function m(w){f=t.getPointAt(w/e,f);let b=o.normals[w],y=o.binormals[w];for(let C=0;C<=s;C++){let E=C/s*Math.PI*2,P=Math.sin(E),v=-Math.cos(E);l.x=v*b.x+P*y.x,l.y=v*b.y+P*y.y,l.z=v*b.z+P*y.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=f.x+n*l.x,a.y=f.y+n*l.y,a.z=f.z+n*l.z,p.push(a.x,a.y,a.z)}}function u(){for(let w=1;w<=e;w++)for(let b=1;b<=s;b++){let y=(s+1)*(w-1)+(b-1),C=(s+1)*w+(b-1),E=(s+1)*w+b,P=(s+1)*(w-1)+b;g.push(y,C,P),g.push(C,E,P)}}function M(){for(let w=0;w<=e;w++)for(let b=0;b<=s;b++)c.x=w/e,c.y=b/s,h.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Tg[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var $n=class extends _i{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new jt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new jt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Yf,this.normalScale=new Qt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var nn=class extends _i{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new jt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Yf,this.normalScale=new Qt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cn,this.combine=cf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Vl=class extends _i{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=u0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Gl=class extends _i{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function vl(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Ag(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Ir=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Hl=class extends Ir{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:wu,endingEnd:wu}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Tu:r=t,a=2*e-n;break;case Au:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Tu:o=t,l=2*n-e;break;case Au:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,f=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*f,this._offsetNext=o*f}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,f=this._offsetPrev,p=this._offsetNext,d=this._weightPrev,h=this._weightNext,g=(n-e)/(s-e),x=g*g,m=x*g,u=-d*m+2*d*x-d*g,M=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*g+1,w=(-1-h)*m+(1.5+h)*x+.5*g,b=h*m-h*x;for(let y=0;y!==a;++y)r[y]=u*o[f+y]+M*o[c+y]+w*o[l+y]+b*o[p+y];return r}},Wl=class extends Ir{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,f=(n-e)/(s-e),p=1-f;for(let d=0;d!==a;++d)r[d]=o[c+d]*p+o[l+d]*f;return r}},Xl=class extends Ir{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},fi=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=vl(e,this.TimeBufferType),this.values=vl(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:vl(t.times,Array),values:vl(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Xl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Wl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Hl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Fa:e=this.InterpolantFactoryMethodDiscrete;break;case Tl:e=this.InterpolantFactoryMethodLinear;break;case Ml:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Fa;case this.InterpolantFactoryMethodLinear:return Tl;case this.InterpolantFactoryMethodSmooth:return Ml}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Ag(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ml,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],f=t[a+1];if(c!==f&&(a!==1||c!==t[0]))if(s)l=!0;else{let p=a*n,d=p-n,h=p+n;for(let g=0;g!==n;++g){let x=e[p+g];if(x!==e[d+g]||x!==e[h+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let p=a*n,d=o*n;for(let h=0;h!==n;++h)e[d+h]=e[p+h]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};fi.prototype.ValueTypeName="";fi.prototype.TimeBufferType=Float32Array;fi.prototype.ValueBufferType=Float32Array;fi.prototype.DefaultInterpolation=Tl;var Qs=class extends fi{constructor(t,e,n){super(t,e,n)}};Qs.prototype.ValueTypeName="bool";Qs.prototype.ValueBufferType=Array;Qs.prototype.DefaultInterpolation=Fa;Qs.prototype.InterpolantFactoryMethodLinear=void 0;Qs.prototype.InterpolantFactoryMethodSmooth=void 0;var ql=class extends fi{constructor(t,e,n,s){super(t,e,n,s)}};ql.prototype.ValueTypeName="color";var Yl=class extends fi{constructor(t,e,n,s){super(t,e,n,s)}};Yl.prototype.ValueTypeName="number";var Zl=class extends Ir{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let f=c+a;c!==f;c+=4)ln.slerpFlat(r,0,o,c-a,o,c,l);return r}},ec=class extends fi{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Zl(this.times,this.values,this.getValueSize(),t)}};ec.prototype.ValueTypeName="quaternion";ec.prototype.InterpolantFactoryMethodSmooth=void 0;var tr=class extends fi{constructor(t,e,n){super(t,e,n)}};tr.prototype.ValueTypeName="string";tr.prototype.ValueBufferType=Array;tr.prototype.DefaultInterpolation=Fa;tr.prototype.InterpolantFactoryMethodLinear=void 0;tr.prototype.InterpolantFactoryMethodSmooth=void 0;var Jl=class extends fi{constructor(t,e,n,s){super(t,e,n,s)}};Jl.prototype.ValueTypeName="vector";var bl={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},$l=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(f){a++,r===!1&&s.onStart!==void 0&&s.onStart(f,o,a),r=!0},this.itemEnd=function(f){o++,s.onProgress!==void 0&&s.onProgress(f,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,p){return c.push(f,p),this},this.removeHandler=function(f){let p=c.indexOf(f);return p!==-1&&c.splice(p,2),this},this.getHandler=function(f){for(let p=0,d=c.length;p<d;p+=2){let h=c[p],g=c[p+1];if(h.global&&(h.lastIndex=0),h.test(f))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},E0=new $l,Bo=class{constructor(t){this.manager=t!==void 0?t:E0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Bo.DEFAULT_MATERIAL_NAME="__DEFAULT";var Mo=new WeakMap,jl=class extends Bo{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=bl.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let p=Mo.get(o);p===void 0&&(p=[],Mo.set(o,p)),p.push({onLoad:e,onError:s})}return o}let a=Ao("img");function l(){f(),e&&e(this);let p=Mo.get(this)||[];for(let d=0;d<p.length;d++){let h=p[d];h.onLoad&&h.onLoad(this)}Mo.delete(this),r.manager.itemEnd(t)}function c(p){f(),s&&s(p),bl.remove(`image:${t}`);let d=Mo.get(this)||[];for(let h=0;h<d.length;h++){let g=d[h];g.onError&&g.onError(p)}Mo.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function f(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),bl.add(`image:${t}`,a),r.manager.itemStart(t),a.src=t,a}};var nc=class extends Bo{constructor(t){super(t)}load(t,e,n,s){let r=new Un,o=new jl(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},Oo=class extends Xe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new jt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},ic=class extends Oo{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Xe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new jt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},bu=new ge,Ip=new $,Pp=new $,Kl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Qt(512,512),this.mapType=zi,this.map=null,this.mapPass=null,this.matrix=new ge,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Do,this._frameExtents=new Qt(1,1),this._viewportCount=1,this._viewports=[new Le(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Ip.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ip),Pp.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Pp),e.updateMatrixWorld(),bu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(bu,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(bu)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Lp=new ge,Pa=new $,Su=new $,Ru=class extends Kl{constructor(){super(new mn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Qt(4,2),this._viewportCount=6,this._viewports=[new Le(2,1,1,1),new Le(0,1,1,1),new Le(3,1,1,1),new Le(1,1,1,1),new Le(3,0,1,1),new Le(1,0,1,1)],this._cubeDirections=[new $(1,0,0),new $(-1,0,0),new $(0,0,1),new $(0,0,-1),new $(0,1,0),new $(0,-1,0)],this._cubeUps=[new $(0,1,0),new $(0,1,0),new $(0,1,0),new $(0,1,0),new $(0,0,1),new $(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Pa.setFromMatrixPosition(t.matrixWorld),n.position.copy(Pa),Su.copy(n.position),Su.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Su),n.updateMatrixWorld(),s.makeTranslation(-Pa.x,-Pa.y,-Pa.z),Lp.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Lp,n.coordinateSystem,n.reversedDepth)}},er=class extends Oo{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Ru}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},sc=class extends Ga{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=f*this.view.offsetY,l=a-f*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Iu=class extends Kl{constructor(){super(new sc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},rc=class extends Oo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Xe.DEFAULT_UP),this.updateMatrix(),this.target=new Xe,this.shadow=new Iu}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Ql=class extends mn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var $u="\\[\\]\\.:\\/",Eg=new RegExp("["+$u+"]","g"),ju="[^"+$u+"]",Cg="[^"+$u.replace("\\.","")+"]",Rg=/((?:WC+[\/:])*)/.source.replace("WC",ju),Ig=/(WCOD+)?/.source.replace("WCOD",Cg),Pg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ju),Lg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ju),Dg=new RegExp("^"+Rg+Ig+Pg+Lg+"$"),Ug=["material","materials","bones","map"],Pu=class{constructor(t,e,n){let s=n||He.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},He=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Eg,"")}static parseTrackName(t){let e=Dg.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Ug.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let f=0;f<t.length;f++)if(t[f].name===c){c=f;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};He.Composite=Pu;He.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};He.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};He.prototype.GetterByBindingType=[He.prototype._getValue_direct,He.prototype._getValue_array,He.prototype._getValue_arrayElement,He.prototype._getValue_toArray];He.prototype.SetterByBindingTypeAndVersioning=[[He.prototype._setValue_direct,He.prototype._setValue_direct_setNeedsUpdate,He.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[He.prototype._setValue_array,He.prototype._setValue_array_setNeedsUpdate,He.prototype._setValue_array_setMatrixWorldNeedsUpdate],[He.prototype._setValue_arrayElement,He.prototype._setValue_arrayElement_setNeedsUpdate,He.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[He.prototype._setValue_fromArray,He.prototype._setValue_fromArray_setNeedsUpdate,He.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Yv=new Float32Array(1);var Dp=new ge,oc=class{constructor(t,e,n=0,s=1/0){this.ray=new Ar(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Ro,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Dp.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Dp),this}intersectObject(t,e=!0,n=[]){return Lu(t,this,n,e),n.sort(Up),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Lu(t[s],this,n,e);return n.sort(Up),n}};function Up(i,t){return i.distance-t.distance}function Lu(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Lu(r[o],t,e,!0)}}function Ku(i,t,e,n){let s=Ng(n);switch(e){case Vu:return i*t;case mf:return i*t/s.components*s.byteLength;case gf:return i*t/s.components*s.byteLength;case Hu:return i*t*2/s.components*s.byteLength;case xf:return i*t*2/s.components*s.byteLength;case Gu:return i*t*3/s.components*s.byteLength;case jn:return i*t*4/s.components*s.byteLength;case yf:return i*t*4/s.components*s.byteLength;case fc:case hc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case uc:case dc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case vf:case bf:return Math.max(i,16)*Math.max(t,8)/4;case _f:case Mf:return Math.max(i,8)*Math.max(t,8)/2;case Sf:case wf:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Tf:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Af:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ef:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Cf:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Rf:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case If:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Pf:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Lf:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Df:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Uf:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Nf:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ff:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Bf:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Of:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case zf:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case kf:case Vf:case Gf:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Hf:case Wf:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Xf:case qf:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Ng(i){switch(i){case zi:case Bu:return{byteLength:1,components:1};case zo:case Ou:case ko:return{byteLength:2,components:1};case df:case pf:return{byteLength:2,components:4};case nr:case uf:case ki:return{byteLength:4,components:1};case zu:case ku:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function j0(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function kg(i){let t=new WeakMap;function e(a,l){let c=a.array,f=a.usage,p=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,f),a.onUploadCallback();let h;if(c instanceof Float32Array)h=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)h=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?h=i.HALF_FLOAT:h=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)h=i.SHORT;else if(c instanceof Uint32Array)h=i.UNSIGNED_INT;else if(c instanceof Int32Array)h=i.INT;else if(c instanceof Int8Array)h=i.BYTE;else if(c instanceof Uint8Array)h=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)h=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:h,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:p}}function n(a,l,c){let f=l.array,p=l.updateRanges;if(i.bindBuffer(c,a),p.length===0)i.bufferSubData(c,0,f);else{p.sort((h,g)=>h.start-g.start);let d=0;for(let h=1;h<p.length;h++){let g=p[d],x=p[h];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,p[d]=x)}p.length=d+1;for(let h=0,g=p.length;h<g;h++){let x=p[h];i.bufferSubData(c,x.start*f.BYTES_PER_ELEMENT,f,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let f=t.get(a);(!f||f.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Vg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Gg=`#ifdef USE_ALPHAHASH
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
#endif`,Hg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Wg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Xg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,qg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Yg=`#ifdef USE_AOMAP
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
#endif`,Zg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Jg=`#ifdef USE_BATCHING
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
#endif`,$g=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,jg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Kg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Qg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,t2=`#ifdef USE_IRIDESCENCE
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
#endif`,e2=`#ifdef USE_BUMPMAP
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
#endif`,n2=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,i2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,s2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,r2=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,o2=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,a2=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,c2=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,l2=`#if defined( USE_COLOR_ALPHA )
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
#endif`,f2=`#define PI 3.141592653589793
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
} // validated`,h2=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,u2=`vec3 transformedNormal = objectNormal;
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
#endif`,d2=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,p2=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,m2=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,g2=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,x2="gl_FragColor = linearToOutputTexel( gl_FragColor );",y2=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,_2=`#ifdef USE_ENVMAP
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
#endif`,v2=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,M2=`#ifdef USE_ENVMAP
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
#endif`,b2=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,S2=`#ifdef USE_ENVMAP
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
#endif`,w2=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,T2=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,A2=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,E2=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,C2=`#ifdef USE_GRADIENTMAP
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
}`,R2=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,I2=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,P2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,L2=`uniform bool receiveShadow;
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
#endif`,D2=`#ifdef USE_ENVMAP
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
#endif`,U2=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,N2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,F2=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,B2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,O2=`PhysicalMaterial material;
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
#endif`,z2=`struct PhysicalMaterial {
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
}`,k2=`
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
#endif`,V2=`#if defined( RE_IndirectDiffuse )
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
#endif`,G2=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,H2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,W2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,X2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,q2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Y2=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Z2=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,J2=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,$2=`#if defined( USE_POINTS_UV )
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
#endif`,j2=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,K2=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Q2=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,tx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ex=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,nx=`#ifdef USE_MORPHTARGETS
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
#endif`,ix=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,rx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ox=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ax=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,lx=`#ifdef USE_NORMALMAP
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
#endif`,fx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,hx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ux=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,dx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,px=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,mx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,gx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,xx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,yx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,_x=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,vx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Mx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,bx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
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
#endif`,Sx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,wx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Tx=`float getShadowMask() {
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
}`,Ax=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ex=`#ifdef USE_SKINNING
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
#endif`,Cx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Rx=`#ifdef USE_SKINNING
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
#endif`,Ix=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Px=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Lx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Dx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ux=`#ifdef USE_TRANSMISSION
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
#endif`,Nx=`#ifdef USE_TRANSMISSION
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
#endif`,Fx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ox=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,kx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Vx=`uniform sampler2D t2D;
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
}`,Gx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Hx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Wx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qx=`#include <common>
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
}`,Yx=`#if DEPTH_PACKING == 3200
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
}`,Zx=`#define DISTANCE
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
}`,Jx=`#define DISTANCE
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
}`,$x=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,jx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Kx=`uniform float scale;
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
}`,Qx=`uniform vec3 diffuse;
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
}`,t3=`#include <common>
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
}`,e3=`uniform vec3 diffuse;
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
}`,n3=`#define LAMBERT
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
}`,i3=`#define LAMBERT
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
}`,s3=`#define MATCAP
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
}`,r3=`#define MATCAP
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
}`,o3=`#define NORMAL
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
}`,a3=`#define NORMAL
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
}`,c3=`#define PHONG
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
}`,l3=`#define PHONG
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
}`,f3=`#define STANDARD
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
}`,h3=`#define STANDARD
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
}`,u3=`#define TOON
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
}`,d3=`#define TOON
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
}`,p3=`uniform float size;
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
}`,m3=`uniform vec3 diffuse;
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
}`,g3=`#include <common>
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
}`,x3=`uniform vec3 color;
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
}`,y3=`uniform float rotation;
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
}`,_3=`uniform vec3 diffuse;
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
}`,Ae={alphahash_fragment:Vg,alphahash_pars_fragment:Gg,alphamap_fragment:Hg,alphamap_pars_fragment:Wg,alphatest_fragment:Xg,alphatest_pars_fragment:qg,aomap_fragment:Yg,aomap_pars_fragment:Zg,batching_pars_vertex:Jg,batching_vertex:$g,begin_vertex:jg,beginnormal_vertex:Kg,bsdfs:Qg,iridescence_fragment:t2,bumpmap_pars_fragment:e2,clipping_planes_fragment:n2,clipping_planes_pars_fragment:i2,clipping_planes_pars_vertex:s2,clipping_planes_vertex:r2,color_fragment:o2,color_pars_fragment:a2,color_pars_vertex:c2,color_vertex:l2,common:f2,cube_uv_reflection_fragment:h2,defaultnormal_vertex:u2,displacementmap_pars_vertex:d2,displacementmap_vertex:p2,emissivemap_fragment:m2,emissivemap_pars_fragment:g2,colorspace_fragment:x2,colorspace_pars_fragment:y2,envmap_fragment:_2,envmap_common_pars_fragment:v2,envmap_pars_fragment:M2,envmap_pars_vertex:b2,envmap_physical_pars_fragment:D2,envmap_vertex:S2,fog_vertex:w2,fog_pars_vertex:T2,fog_fragment:A2,fog_pars_fragment:E2,gradientmap_pars_fragment:C2,lightmap_pars_fragment:R2,lights_lambert_fragment:I2,lights_lambert_pars_fragment:P2,lights_pars_begin:L2,lights_toon_fragment:U2,lights_toon_pars_fragment:N2,lights_phong_fragment:F2,lights_phong_pars_fragment:B2,lights_physical_fragment:O2,lights_physical_pars_fragment:z2,lights_fragment_begin:k2,lights_fragment_maps:V2,lights_fragment_end:G2,logdepthbuf_fragment:H2,logdepthbuf_pars_fragment:W2,logdepthbuf_pars_vertex:X2,logdepthbuf_vertex:q2,map_fragment:Y2,map_pars_fragment:Z2,map_particle_fragment:J2,map_particle_pars_fragment:$2,metalnessmap_fragment:j2,metalnessmap_pars_fragment:K2,morphinstance_vertex:Q2,morphcolor_vertex:tx,morphnormal_vertex:ex,morphtarget_pars_vertex:nx,morphtarget_vertex:ix,normal_fragment_begin:sx,normal_fragment_maps:rx,normal_pars_fragment:ox,normal_pars_vertex:ax,normal_vertex:cx,normalmap_pars_fragment:lx,clearcoat_normal_fragment_begin:fx,clearcoat_normal_fragment_maps:hx,clearcoat_pars_fragment:ux,iridescence_pars_fragment:dx,opaque_fragment:px,packing:mx,premultiplied_alpha_fragment:gx,project_vertex:xx,dithering_fragment:yx,dithering_pars_fragment:_x,roughnessmap_fragment:vx,roughnessmap_pars_fragment:Mx,shadowmap_pars_fragment:bx,shadowmap_pars_vertex:Sx,shadowmap_vertex:wx,shadowmask_pars_fragment:Tx,skinbase_vertex:Ax,skinning_pars_vertex:Ex,skinning_vertex:Cx,skinnormal_vertex:Rx,specularmap_fragment:Ix,specularmap_pars_fragment:Px,tonemapping_fragment:Lx,tonemapping_pars_fragment:Dx,transmission_fragment:Ux,transmission_pars_fragment:Nx,uv_pars_fragment:Fx,uv_pars_vertex:Bx,uv_vertex:Ox,worldpos_vertex:zx,background_vert:kx,background_frag:Vx,backgroundCube_vert:Gx,backgroundCube_frag:Hx,cube_vert:Wx,cube_frag:Xx,depth_vert:qx,depth_frag:Yx,distanceRGBA_vert:Zx,distanceRGBA_frag:Jx,equirect_vert:$x,equirect_frag:jx,linedashed_vert:Kx,linedashed_frag:Qx,meshbasic_vert:t3,meshbasic_frag:e3,meshlambert_vert:n3,meshlambert_frag:i3,meshmatcap_vert:s3,meshmatcap_frag:r3,meshnormal_vert:o3,meshnormal_frag:a3,meshphong_vert:c3,meshphong_frag:l3,meshphysical_vert:f3,meshphysical_frag:h3,meshtoon_vert:u3,meshtoon_frag:d3,points_vert:p3,points_frag:m3,shadow_vert:g3,shadow_frag:x3,sprite_vert:y3,sprite_frag:_3},ne={common:{diffuse:{value:new jt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Se},alphaMap:{value:null},alphaMapTransform:{value:new Se},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Se}},envmap:{envMap:{value:null},envMapRotation:{value:new Se},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Se}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Se}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Se},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Se},normalScale:{value:new Qt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Se},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Se}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Se}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Se}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new jt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new jt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Se},alphaTest:{value:0},uvTransform:{value:new Se}},sprite:{diffuse:{value:new jt(16777215)},opacity:{value:1},center:{value:new Qt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Se},alphaMap:{value:null},alphaMapTransform:{value:new Se},alphaTest:{value:0}}},rs={basic:{uniforms:Nn([ne.common,ne.specularmap,ne.envmap,ne.aomap,ne.lightmap,ne.fog]),vertexShader:Ae.meshbasic_vert,fragmentShader:Ae.meshbasic_frag},lambert:{uniforms:Nn([ne.common,ne.specularmap,ne.envmap,ne.aomap,ne.lightmap,ne.emissivemap,ne.bumpmap,ne.normalmap,ne.displacementmap,ne.fog,ne.lights,{emissive:{value:new jt(0)}}]),vertexShader:Ae.meshlambert_vert,fragmentShader:Ae.meshlambert_frag},phong:{uniforms:Nn([ne.common,ne.specularmap,ne.envmap,ne.aomap,ne.lightmap,ne.emissivemap,ne.bumpmap,ne.normalmap,ne.displacementmap,ne.fog,ne.lights,{emissive:{value:new jt(0)},specular:{value:new jt(1118481)},shininess:{value:30}}]),vertexShader:Ae.meshphong_vert,fragmentShader:Ae.meshphong_frag},standard:{uniforms:Nn([ne.common,ne.envmap,ne.aomap,ne.lightmap,ne.emissivemap,ne.bumpmap,ne.normalmap,ne.displacementmap,ne.roughnessmap,ne.metalnessmap,ne.fog,ne.lights,{emissive:{value:new jt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ae.meshphysical_vert,fragmentShader:Ae.meshphysical_frag},toon:{uniforms:Nn([ne.common,ne.aomap,ne.lightmap,ne.emissivemap,ne.bumpmap,ne.normalmap,ne.displacementmap,ne.gradientmap,ne.fog,ne.lights,{emissive:{value:new jt(0)}}]),vertexShader:Ae.meshtoon_vert,fragmentShader:Ae.meshtoon_frag},matcap:{uniforms:Nn([ne.common,ne.bumpmap,ne.normalmap,ne.displacementmap,ne.fog,{matcap:{value:null}}]),vertexShader:Ae.meshmatcap_vert,fragmentShader:Ae.meshmatcap_frag},points:{uniforms:Nn([ne.points,ne.fog]),vertexShader:Ae.points_vert,fragmentShader:Ae.points_frag},dashed:{uniforms:Nn([ne.common,ne.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ae.linedashed_vert,fragmentShader:Ae.linedashed_frag},depth:{uniforms:Nn([ne.common,ne.displacementmap]),vertexShader:Ae.depth_vert,fragmentShader:Ae.depth_frag},normal:{uniforms:Nn([ne.common,ne.bumpmap,ne.normalmap,ne.displacementmap,{opacity:{value:1}}]),vertexShader:Ae.meshnormal_vert,fragmentShader:Ae.meshnormal_frag},sprite:{uniforms:Nn([ne.sprite,ne.fog]),vertexShader:Ae.sprite_vert,fragmentShader:Ae.sprite_frag},background:{uniforms:{uvTransform:{value:new Se},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ae.background_vert,fragmentShader:Ae.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Se}},vertexShader:Ae.backgroundCube_vert,fragmentShader:Ae.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ae.cube_vert,fragmentShader:Ae.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ae.equirect_vert,fragmentShader:Ae.equirect_frag},distanceRGBA:{uniforms:Nn([ne.common,ne.displacementmap,{referencePosition:{value:new $},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ae.distanceRGBA_vert,fragmentShader:Ae.distanceRGBA_frag},shadow:{uniforms:Nn([ne.lights,ne.fog,{color:{value:new jt(0)},opacity:{value:1}}]),vertexShader:Ae.shadow_vert,fragmentShader:Ae.shadow_frag}};rs.physical={uniforms:Nn([rs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Se},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Se},clearcoatNormalScale:{value:new Qt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Se},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Se},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Se},sheen:{value:0},sheenColor:{value:new jt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Se},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Se},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Se},transmissionSamplerSize:{value:new Qt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Se},attenuationDistance:{value:0},attenuationColor:{value:new jt(0)},specularColor:{value:new jt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Se},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Se},anisotropyVector:{value:new Qt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Se}}]),vertexShader:Ae.meshphysical_vert,fragmentShader:Ae.meshphysical_frag};var Zf={r:0,b:0,g:0},Ur=new Cn,v3=new ge;function M3(i,t,e,n,s,r,o){let a=new jt(0),l=r===!0?0:1,c,f,p=null,d=0,h=null;function g(w){let b=w.isScene===!0?w.background:null;return b&&b.isTexture&&(b=(w.backgroundBlurriness>0?e:t).get(b)),b}function x(w){let b=!1,y=g(w);y===null?u(a,l):y&&y.isColor&&(u(y,1),b=!0);let C=i.xr.getEnvironmentBlendMode();C==="additive"?n.buffers.color.setClear(0,0,0,1,o):C==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||b)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(w,b){let y=g(b);y&&(y.isCubeTexture||y.mapping===cc)?(f===void 0&&(f=new oe(new ke(1,1,1),new fn({name:"BackgroundCubeMaterial",uniforms:Dr(rs.backgroundCube.uniforms),vertexShader:rs.backgroundCube.vertexShader,fragmentShader:rs.backgroundCube.fragmentShader,side:xn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(C,E,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(f)),Ur.copy(b.backgroundRotation),Ur.x*=-1,Ur.y*=-1,Ur.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Ur.y*=-1,Ur.z*=-1),f.material.uniforms.envMap.value=y,f.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(v3.makeRotationFromEuler(Ur)),f.material.toneMapped=Ue.getTransfer(y.colorSpace)!==ze,(p!==y||d!==y.version||h!==i.toneMapping)&&(f.material.needsUpdate=!0,p=y,d=y.version,h=i.toneMapping),f.layers.enableAll(),w.unshift(f,f.geometry,f.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new oe(new Ze(2,2),new fn({name:"BackgroundMaterial",uniforms:Dr(rs.background.uniforms),vertexShader:rs.background.vertexShader,fragmentShader:rs.background.fragmentShader,side:Ms,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=Ue.getTransfer(y.colorSpace)!==ze,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(p!==y||d!==y.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,p=y,d=y.version,h=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null))}function u(w,b){w.getRGB(Zf,Zu(i)),n.buffers.color.setClear(Zf.r,Zf.g,Zf.b,b,o)}function M(){f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(w,b=1){a.set(w),l=b,u(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(w){l=w,u(a,l)},render:x,addToRenderList:m,dispose:M}}function b3(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(_,A,S,L,D){let R=!1,T=p(L,S,A);r!==T&&(r=T,c(r.object)),R=h(_,L,S,D),R&&g(_,L,S,D),D!==null&&t.update(D,i.ELEMENT_ARRAY_BUFFER),(R||o)&&(o=!1,b(_,A,S,L),D!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(D).buffer))}function l(){return i.createVertexArray()}function c(_){return i.bindVertexArray(_)}function f(_){return i.deleteVertexArray(_)}function p(_,A,S){let L=S.wireframe===!0,D=n[_.id];D===void 0&&(D={},n[_.id]=D);let R=D[A.id];R===void 0&&(R={},D[A.id]=R);let T=R[L];return T===void 0&&(T=d(l()),R[L]=T),T}function d(_){let A=[],S=[],L=[];for(let D=0;D<e;D++)A[D]=0,S[D]=0,L[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:S,attributeDivisors:L,object:_,attributes:{},index:null}}function h(_,A,S,L){let D=r.attributes,R=A.attributes,T=0,N=S.getAttributes();for(let z in N)if(N[z].location>=0){let k=D[z],J=R[z];if(J===void 0&&(z==="instanceMatrix"&&_.instanceMatrix&&(J=_.instanceMatrix),z==="instanceColor"&&_.instanceColor&&(J=_.instanceColor)),k===void 0||k.attribute!==J||J&&k.data!==J.data)return!0;T++}return r.attributesNum!==T||r.index!==L}function g(_,A,S,L){let D={},R=A.attributes,T=0,N=S.getAttributes();for(let z in N)if(N[z].location>=0){let k=R[z];k===void 0&&(z==="instanceMatrix"&&_.instanceMatrix&&(k=_.instanceMatrix),z==="instanceColor"&&_.instanceColor&&(k=_.instanceColor));let J={};J.attribute=k,k&&k.data&&(J.data=k.data),D[z]=J,T++}r.attributes=D,r.attributesNum=T,r.index=L}function x(){let _=r.newAttributes;for(let A=0,S=_.length;A<S;A++)_[A]=0}function m(_){u(_,0)}function u(_,A){let S=r.newAttributes,L=r.enabledAttributes,D=r.attributeDivisors;S[_]=1,L[_]===0&&(i.enableVertexAttribArray(_),L[_]=1),D[_]!==A&&(i.vertexAttribDivisor(_,A),D[_]=A)}function M(){let _=r.newAttributes,A=r.enabledAttributes;for(let S=0,L=A.length;S<L;S++)A[S]!==_[S]&&(i.disableVertexAttribArray(S),A[S]=0)}function w(_,A,S,L,D,R,T){T===!0?i.vertexAttribIPointer(_,A,S,D,R):i.vertexAttribPointer(_,A,S,L,D,R)}function b(_,A,S,L){x();let D=L.attributes,R=S.getAttributes(),T=A.defaultAttributeValues;for(let N in R){let z=R[N];if(z.location>=0){let O=D[N];if(O===void 0&&(N==="instanceMatrix"&&_.instanceMatrix&&(O=_.instanceMatrix),N==="instanceColor"&&_.instanceColor&&(O=_.instanceColor)),O!==void 0){let k=O.normalized,J=O.itemSize,lt=t.get(O);if(lt===void 0)continue;let tt=lt.buffer,j=lt.type,ct=lt.bytesPerElement,nt=j===i.INT||j===i.UNSIGNED_INT||O.gpuType===uf;if(O.isInterleavedBufferAttribute){let F=O.data,q=F.stride,Z=O.offset;if(F.isInstancedInterleavedBuffer){for(let X=0;X<z.locationSize;X++)u(z.location+X,F.meshPerAttribute);_.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=F.meshPerAttribute*F.count)}else for(let X=0;X<z.locationSize;X++)m(z.location+X);i.bindBuffer(i.ARRAY_BUFFER,tt);for(let X=0;X<z.locationSize;X++)w(z.location+X,J/z.locationSize,j,k,q*ct,(Z+J/z.locationSize*X)*ct,nt)}else{if(O.isInstancedBufferAttribute){for(let F=0;F<z.locationSize;F++)u(z.location+F,O.meshPerAttribute);_.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=O.meshPerAttribute*O.count)}else for(let F=0;F<z.locationSize;F++)m(z.location+F);i.bindBuffer(i.ARRAY_BUFFER,tt);for(let F=0;F<z.locationSize;F++)w(z.location+F,J/z.locationSize,j,k,J*ct,J/z.locationSize*F*ct,nt)}}else if(T!==void 0){let k=T[N];if(k!==void 0)switch(k.length){case 2:i.vertexAttrib2fv(z.location,k);break;case 3:i.vertexAttrib3fv(z.location,k);break;case 4:i.vertexAttrib4fv(z.location,k);break;default:i.vertexAttrib1fv(z.location,k)}}}}M()}function y(){P();for(let _ in n){let A=n[_];for(let S in A){let L=A[S];for(let D in L)f(L[D].object),delete L[D];delete A[S]}delete n[_]}}function C(_){if(n[_.id]===void 0)return;let A=n[_.id];for(let S in A){let L=A[S];for(let D in L)f(L[D].object),delete L[D];delete A[S]}delete n[_.id]}function E(_){for(let A in n){let S=n[A];if(S[_.id]===void 0)continue;let L=S[_.id];for(let D in L)f(L[D].object),delete L[D];delete S[_.id]}}function P(){v(),o=!0,r!==s&&(r=s,c(r.object))}function v(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:v,dispose:y,releaseStatesOfGeometry:C,releaseStatesOfProgram:E,initAttributes:x,enableAttribute:m,disableUnusedAttributes:M}}function S3(i,t,e){let n;function s(c){n=c}function r(c,f){i.drawArrays(n,c,f),e.update(f,n,1)}function o(c,f,p){p!==0&&(i.drawArraysInstanced(n,c,f,p),e.update(f,n,p))}function a(c,f,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,f,0,p);let h=0;for(let g=0;g<p;g++)h+=f[g];e.update(h,n,1)}function l(c,f,p,d){if(p===0)return;let h=t.get("WEBGL_multi_draw");if(h===null)for(let g=0;g<c.length;g++)o(c[g],f[g],d[g]);else{h.multiDrawArraysInstancedWEBGL(n,c,0,f,0,d,0,p);let g=0;for(let x=0;x<p;x++)g+=f[x]*d[x];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function w3(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let E=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(E){return!(E!==jn&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){let P=E===ko&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==zi&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==ki&&!P)}function l(E){if(E==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",f=l(c);f!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);let p=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),h=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),u=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),y=g>0,C=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:p,reversedDepthBuffer:d,maxTextures:h,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:u,maxVertexUniforms:M,maxVaryings:w,maxFragmentUniforms:b,vertexTextures:y,maxSamples:C}}function T3(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Yn,a=new Se,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,d){let h=p.length!==0||d||n!==0||s;return s=d,n=p.length,h},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,d){e=f(p,d,0)},this.setState=function(p,d,h){let g=p.clippingPlanes,x=p.clipIntersection,m=p.clipShadows,u=i.get(p);if(!s||g===null||g.length===0||r&&!m)r?f(null):c();else{let M=r?0:n,w=M*4,b=u.clippingState||null;l.value=b,b=f(g,d,w,h);for(let y=0;y!==w;++y)b[y]=e[y];u.clippingState=b,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function f(p,d,h,g){let x=p!==null?p.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let u=h+x*4,M=d.matrixWorldInverse;a.getNormalMatrix(M),(m===null||m.length<u)&&(m=new Float32Array(u));for(let w=0,b=h;w!==x;++w,b+=4)o.copy(p[w]).applyMatrix4(M,a),o.normal.toArray(m,b),m[b+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function A3(i){let t=new WeakMap;function e(o,a){return a===lf?o.mapping=Pr:a===ff&&(o.mapping=Lr),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===lf||a===ff)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Pl(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Wo=4,C0=[.125,.215,.35,.446,.526,.582],Br=20,Qu=new sc,R0=new jt,td=null,ed=0,nd=0,id=!1,Fr=(1+Math.sqrt(5))/2,Ho=1/Fr,I0=[new $(-Fr,Ho,0),new $(Fr,Ho,0),new $(-Ho,0,Fr),new $(Ho,0,Fr),new $(0,Fr,-Ho),new $(0,Fr,Ho),new $(-1,1,-1),new $(1,1,-1),new $(-1,1,1),new $(1,1,1)],E3=new $,jf=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=E3}=r;td=this._renderer.getRenderTarget(),ed=this._renderer.getActiveCubeFace(),nd=this._renderer.getActiveMipmapLevel(),id=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=D0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=L0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(td,ed,nd),this._renderer.xr.enabled=id,t.scissorTest=!1,Jf(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Pr||t.mapping===Lr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),td=this._renderer.getRenderTarget(),ed=this._renderer.getActiveCubeFace(),nd=this._renderer.getActiveMipmapLevel(),id=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Gn,minFilter:Gn,generateMipmaps:!1,type:ko,format:jn,colorSpace:Tr,depthBuffer:!1},s=P0(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=P0(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=C3(r)),this._blurMaterial=R3(r,t,e)}return s}_compileMaterial(t){let e=new oe(this._lodPlanes[0],t);this._renderer.compile(e,Qu)}_sceneToCubeUV(t,e,n,s,r){let l=new mn(90,1,e,n),c=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],p=this._renderer,d=p.autoClear,h=p.toneMapping;p.getClearColor(R0),p.toneMapping=Ts,p.autoClear=!1,p.state.buffers.depth.getReversed()&&(p.setRenderTarget(s),p.clearDepth(),p.setRenderTarget(null));let x=new ve({name:"PMREM.Background",side:xn,depthWrite:!1,depthTest:!1}),m=new oe(new ke,x),u=!1,M=t.background;M?M.isColor&&(x.color.copy(M),t.background=null,u=!0):(x.color.copy(R0),u=!0);for(let w=0;w<6;w++){let b=w%3;b===0?(l.up.set(0,c[w],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+f[w],r.y,r.z)):b===1?(l.up.set(0,0,c[w]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+f[w],r.z)):(l.up.set(0,c[w],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+f[w]));let y=this._cubeSize;Jf(s,b*y,w>2?y:0,y,y),p.setRenderTarget(s),u&&p.render(m,l),p.render(t,l)}m.geometry.dispose(),m.material.dispose(),p.toneMapping=h,p.autoClear=d,t.background=M}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Pr||t.mapping===Lr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=D0()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=L0());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new oe(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;Jf(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,Qu)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=I0[(s-r-1)%I0.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let f=3,p=new oe(this._lodPlanes[s],c),d=c.uniforms,h=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*h):2*Math.PI/(2*Br-1),x=r/g,m=isFinite(r)?1+Math.floor(f*x):Br;m>Br&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Br}`);let u=[],M=0;for(let E=0;E<Br;++E){let P=E/x,v=Math.exp(-P*P/2);u.push(v),E===0?M+=v:E<m&&(M+=2*v)}for(let E=0;E<u.length;E++)u[E]=u[E]/M;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=u,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:w}=this;d.dTheta.value=g,d.mipInt.value=w-n;let b=this._sizeLods[s],y=3*b*(s>w-Wo?s-w+Wo:0),C=4*(this._cubeSize-b);Jf(e,y,C,3*b,2*b),l.setRenderTarget(e),l.render(p,Qu)}};function C3(i){let t=[],e=[],n=[],s=i,r=i-Wo+1+C0.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>i-Wo?l=C0[o-i+Wo-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),f=-c,p=1+c,d=[f,f,p,f,p,p,f,f,p,p,f,p],h=6,g=6,x=3,m=2,u=1,M=new Float32Array(x*g*h),w=new Float32Array(m*g*h),b=new Float32Array(u*g*h);for(let C=0;C<h;C++){let E=C%3*2/3-1,P=C>2?0:-1,v=[E,P,0,E+2/3,P,0,E+2/3,P+1,0,E,P,0,E+2/3,P+1,0,E,P+1,0];M.set(v,x*g*C),w.set(d,m*g*C);let _=[C,C,C,C,C,C];b.set(_,u*g*C)}let y=new xe;y.setAttribute("position",new We(M,x)),y.setAttribute("uv",new We(w,m)),y.setAttribute("faceIndex",new We(b,u)),t.push(y),s>Wo&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function P0(i,t,e){let n=new yi(i,t,e);return n.texture.mapping=cc,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Jf(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function R3(i,t,e){let n=new Float32Array(Br),s=new $(0,1,0);return new fn({name:"SphericalGaussianBlur",defines:{n:Br,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:dd(),fragmentShader:`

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
		`,blending:ws,depthTest:!1,depthWrite:!1})}function L0(){return new fn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:dd(),fragmentShader:`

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
		`,blending:ws,depthTest:!1,depthWrite:!1})}function D0(){return new fn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:dd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ws,depthTest:!1,depthWrite:!1})}function dd(){return`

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
	`}function I3(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===lf||l===ff,f=l===Pr||l===Lr;if(c||f){let p=t.get(a),d=p!==void 0?p.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new jf(i)),p=c?e.fromEquirectangular(a,p):e.fromCubemap(a,p),p.texture.pmremVersion=a.pmremVersion,t.set(a,p),p.texture;if(p!==void 0)return p.texture;{let h=a.image;return c&&h&&h.height>0||f&&h&&s(h)?(e===null&&(e=new jf(i)),p=c?e.fromEquirectangular(a):e.fromCubemap(a),p.texture.pmremVersion=a.pmremVersion,t.set(a,p),a.addEventListener("dispose",r),p.texture):null}}}return a}function s(a){let l=0,c=6;for(let f=0;f<c;f++)a[f]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function P3(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Eo("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function L3(i,t,e,n){let s={},r=new WeakMap;function o(p){let d=p.target;d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete s[d.id];let h=r.get(d);h&&(t.remove(h),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(p,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function l(p){let d=p.attributes;for(let h in d)t.update(d[h],i.ARRAY_BUFFER)}function c(p){let d=[],h=p.index,g=p.attributes.position,x=0;if(h!==null){let M=h.array;x=h.version;for(let w=0,b=M.length;w<b;w+=3){let y=M[w+0],C=M[w+1],E=M[w+2];d.push(y,C,C,E,E,y)}}else if(g!==void 0){let M=g.array;x=g.version;for(let w=0,b=M.length/3-1;w<b;w+=3){let y=w+0,C=w+1,E=w+2;d.push(y,C,C,E,E,y)}}else return;let m=new(Yu(d)?Va:ka)(d,1);m.version=x;let u=r.get(p);u&&t.remove(u),r.set(p,m)}function f(p){let d=r.get(p);if(d){let h=p.index;h!==null&&d.version<h.version&&c(p)}else c(p);return r.get(p)}return{get:a,update:l,getWireframeAttribute:f}}function D3(i,t,e){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,h){i.drawElements(n,h,r,d*o),e.update(h,n,1)}function c(d,h,g){g!==0&&(i.drawElementsInstanced(n,h,r,d*o,g),e.update(h,n,g))}function f(d,h,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,d,0,g);let m=0;for(let u=0;u<g;u++)m+=h[u];e.update(m,n,1)}function p(d,h,g,x){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let u=0;u<d.length;u++)c(d[u]/o,h[u],x[u]);else{m.multiDrawElementsInstancedWEBGL(n,h,0,r,d,0,x,0,g);let u=0;for(let M=0;M<g;M++)u+=h[M]*x[M];e.update(u,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=f,this.renderMultiDrawInstances=p}function U3(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function N3(i,t,e){let n=new WeakMap,s=new Le;function r(o,a,l){let c=o.morphTargetInfluences,f=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,p=f!==void 0?f.length:0,d=n.get(a);if(d===void 0||d.count!==p){let v=function(){E.dispose(),n.delete(a),a.removeEventListener("dispose",v)};d!==void 0&&d.texture.dispose();let h=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],u=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],w=0;h===!0&&(w=1),g===!0&&(w=2),x===!0&&(w=3);let b=a.attributes.position.count*w,y=1;b>t.maxTextureSize&&(y=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let C=new Float32Array(b*y*4*p),E=new za(C,b,y,p);E.type=ki,E.needsUpdate=!0;let P=w*4;for(let _=0;_<p;_++){let A=m[_],S=u[_],L=M[_],D=b*y*4*_;for(let R=0;R<A.count;R++){let T=R*P;h===!0&&(s.fromBufferAttribute(A,R),C[D+T+0]=s.x,C[D+T+1]=s.y,C[D+T+2]=s.z,C[D+T+3]=0),g===!0&&(s.fromBufferAttribute(S,R),C[D+T+4]=s.x,C[D+T+5]=s.y,C[D+T+6]=s.z,C[D+T+7]=0),x===!0&&(s.fromBufferAttribute(L,R),C[D+T+8]=s.x,C[D+T+9]=s.y,C[D+T+10]=s.z,C[D+T+11]=L.itemSize===4?s.w:1)}}d={count:p,texture:E,size:new Qt(b,y)},n.set(a,d),a.addEventListener("dispose",v)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let h=0;for(let x=0;x<c.length;x++)h+=c[x];let g=a.morphTargetsRelative?1:1-h;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function F3(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,f=l.geometry,p=t.get(l,f);if(s.get(p)!==c&&(t.update(p),s.set(p,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return p}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var K0=new Un,U0=new Ja(1,1),Q0=new za,t1=new Rl,e1=new Ha,N0=[],F0=[],B0=new Float32Array(16),O0=new Float32Array(9),z0=new Float32Array(4);function qo(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=N0[s];if(r===void 0&&(r=new Float32Array(s),N0[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function yn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function _n(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Qf(i,t){let e=F0[t];e===void 0&&(e=new Int32Array(t),F0[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function B3(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function O3(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(yn(e,t))return;i.uniform2fv(this.addr,t),_n(e,t)}}function z3(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(yn(e,t))return;i.uniform3fv(this.addr,t),_n(e,t)}}function k3(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(yn(e,t))return;i.uniform4fv(this.addr,t),_n(e,t)}}function V3(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(yn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),_n(e,t)}else{if(yn(e,n))return;z0.set(n),i.uniformMatrix2fv(this.addr,!1,z0),_n(e,n)}}function G3(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(yn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),_n(e,t)}else{if(yn(e,n))return;O0.set(n),i.uniformMatrix3fv(this.addr,!1,O0),_n(e,n)}}function H3(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(yn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),_n(e,t)}else{if(yn(e,n))return;B0.set(n),i.uniformMatrix4fv(this.addr,!1,B0),_n(e,n)}}function W3(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function X3(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(yn(e,t))return;i.uniform2iv(this.addr,t),_n(e,t)}}function q3(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(yn(e,t))return;i.uniform3iv(this.addr,t),_n(e,t)}}function Y3(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(yn(e,t))return;i.uniform4iv(this.addr,t),_n(e,t)}}function Z3(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function J3(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(yn(e,t))return;i.uniform2uiv(this.addr,t),_n(e,t)}}function $3(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(yn(e,t))return;i.uniform3uiv(this.addr,t),_n(e,t)}}function j3(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(yn(e,t))return;i.uniform4uiv(this.addr,t),_n(e,t)}}function K3(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(U0.compareFunction=Wu,r=U0):r=K0,e.setTexture2D(t||r,s)}function Q3(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||t1,s)}function ty(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||e1,s)}function ey(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Q0,s)}function ny(i){switch(i){case 5126:return B3;case 35664:return O3;case 35665:return z3;case 35666:return k3;case 35674:return V3;case 35675:return G3;case 35676:return H3;case 5124:case 35670:return W3;case 35667:case 35671:return X3;case 35668:case 35672:return q3;case 35669:case 35673:return Y3;case 5125:return Z3;case 36294:return J3;case 36295:return $3;case 36296:return j3;case 35678:case 36198:case 36298:case 36306:case 35682:return K3;case 35679:case 36299:case 36307:return Q3;case 35680:case 36300:case 36308:case 36293:return ty;case 36289:case 36303:case 36311:case 36292:return ey}}function iy(i,t){i.uniform1fv(this.addr,t)}function sy(i,t){let e=qo(t,this.size,2);i.uniform2fv(this.addr,e)}function ry(i,t){let e=qo(t,this.size,3);i.uniform3fv(this.addr,e)}function oy(i,t){let e=qo(t,this.size,4);i.uniform4fv(this.addr,e)}function ay(i,t){let e=qo(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function cy(i,t){let e=qo(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function ly(i,t){let e=qo(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function fy(i,t){i.uniform1iv(this.addr,t)}function hy(i,t){i.uniform2iv(this.addr,t)}function uy(i,t){i.uniform3iv(this.addr,t)}function dy(i,t){i.uniform4iv(this.addr,t)}function py(i,t){i.uniform1uiv(this.addr,t)}function my(i,t){i.uniform2uiv(this.addr,t)}function gy(i,t){i.uniform3uiv(this.addr,t)}function xy(i,t){i.uniform4uiv(this.addr,t)}function yy(i,t,e){let n=this.cache,s=t.length,r=Qf(e,s);yn(n,r)||(i.uniform1iv(this.addr,r),_n(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||K0,r[o])}function _y(i,t,e){let n=this.cache,s=t.length,r=Qf(e,s);yn(n,r)||(i.uniform1iv(this.addr,r),_n(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||t1,r[o])}function vy(i,t,e){let n=this.cache,s=t.length,r=Qf(e,s);yn(n,r)||(i.uniform1iv(this.addr,r),_n(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||e1,r[o])}function My(i,t,e){let n=this.cache,s=t.length,r=Qf(e,s);yn(n,r)||(i.uniform1iv(this.addr,r),_n(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Q0,r[o])}function by(i){switch(i){case 5126:return iy;case 35664:return sy;case 35665:return ry;case 35666:return oy;case 35674:return ay;case 35675:return cy;case 35676:return ly;case 5124:case 35670:return fy;case 35667:case 35671:return hy;case 35668:case 35672:return uy;case 35669:case 35673:return dy;case 5125:return py;case 36294:return my;case 36295:return gy;case 36296:return xy;case 35678:case 36198:case 36298:case 36306:case 35682:return yy;case 35679:case 36299:case 36307:return _y;case 35680:case 36300:case 36308:case 36293:return vy;case 36289:case 36303:case 36311:case 36292:return My}}var rd=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=ny(e.type)}},od=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=by(e.type)}},ad=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},sd=/(\w+)(\])?(\[|\.)?/g;function k0(i,t){i.seq.push(t),i.map[t.id]=t}function Sy(i,t,e){let n=i.name,s=n.length;for(sd.lastIndex=0;;){let r=sd.exec(n),o=sd.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){k0(e,c===void 0?new rd(a,i,t):new od(a,i,t));break}else{let p=e.map[a];p===void 0&&(p=new ad(a),k0(e,p)),e=p}}}var Xo=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Sy(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function V0(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var wy=37297,Ty=0;function Ay(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var G0=new Se;function Ey(i){Ue._getMatrix(G0,Ue.workingColorSpace,i);let t=`mat3( ${G0.elements.map(e=>e.toFixed(4))} )`;switch(Ue.getTransfer(i)){case Ba:return[t,"LinearTransferOETF"];case ze:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function H0(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Ay(i.getShaderSource(t),a)}else return r}function Cy(i,t){let e=Ey(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Ry(i,t){let e;switch(t){case s0:e="Linear";break;case r0:e="Reinhard";break;case o0:e="Cineon";break;case a0:e="ACESFilmic";break;case l0:e="AgX";break;case f0:e="Neutral";break;case c0:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var $f=new $;function Iy(){Ue.getLuminanceCoefficients($f);let i=$f.x.toFixed(4),t=$f.y.toFixed(4),e=$f.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Py(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(pc).join(`
`)}function Ly(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Dy(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function pc(i){return i!==""}function W0(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function X0(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Uy=/^[ \t]*#include +<([\w\d./]+)>/gm;function cd(i){return i.replace(Uy,Fy)}var Ny=new Map;function Fy(i,t){let e=Ae[t];if(e===void 0){let n=Ny.get(t);if(n!==void 0)e=Ae[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return cd(e)}var By=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function q0(i){return i.replace(By,Oy)}function Oy(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Y0(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function zy(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===ac?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Bp?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ss&&(t="SHADOWMAP_TYPE_VSM"),t}function ky(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Pr:case Lr:t="ENVMAP_TYPE_CUBE";break;case cc:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Vy(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Lr:t="ENVMAP_MODE_REFRACTION";break}return t}function Gy(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case cf:t="ENVMAP_BLENDING_MULTIPLY";break;case n0:t="ENVMAP_BLENDING_MIX";break;case i0:t="ENVMAP_BLENDING_ADD";break}return t}function Hy(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Wy(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=zy(e),c=ky(e),f=Vy(e),p=Gy(e),d=Hy(e),h=Py(e),g=Ly(r),x=s.createProgram(),m,u,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(pc).join(`
`),m.length>0&&(m+=`
`),u=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(pc).join(`
`),u.length>0&&(u+=`
`)):(m=[Y0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(pc).join(`
`),u=[Y0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+f:"",e.envMap?"#define "+p:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ts?"#define TONE_MAPPING":"",e.toneMapping!==Ts?Ae.tonemapping_pars_fragment:"",e.toneMapping!==Ts?Ry("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ae.colorspace_pars_fragment,Cy("linearToOutputTexel",e.outputColorSpace),Iy(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(pc).join(`
`)),o=cd(o),o=W0(o,e),o=X0(o,e),a=cd(a),a=W0(a,e),a=X0(a,e),o=q0(o),a=q0(a),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,u=["#define varying in",e.glslVersion===Xu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Xu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);let w=M+m+o,b=M+u+a,y=V0(s,s.VERTEX_SHADER,w),C=V0(s,s.FRAGMENT_SHADER,b);s.attachShader(x,y),s.attachShader(x,C),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function E(A){if(i.debug.checkShaderErrors){let S=s.getProgramInfoLog(x)||"",L=s.getShaderInfoLog(y)||"",D=s.getShaderInfoLog(C)||"",R=S.trim(),T=L.trim(),N=D.trim(),z=!0,O=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,y,C);else{let k=H0(s,y,"vertex"),J=H0(s,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+R+`
`+k+`
`+J)}else R!==""?console.warn("THREE.WebGLProgram: Program Info Log:",R):(T===""||N==="")&&(O=!1);O&&(A.diagnostics={runnable:z,programLog:R,vertexShader:{log:T,prefix:m},fragmentShader:{log:N,prefix:u}})}s.deleteShader(y),s.deleteShader(C),P=new Xo(s,x),v=Dy(s,x)}let P;this.getUniforms=function(){return P===void 0&&E(this),P};let v;this.getAttributes=function(){return v===void 0&&E(this),v};let _=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=s.getProgramParameter(x,wy)),_},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Ty++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=y,this.fragmentShader=C,this}var Xy=0,ld=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new fd(t),e.set(t,n)),n}},fd=class{constructor(t){this.id=Xy++,this.code=t,this.usedTimes=0}};function qy(i,t,e,n,s,r,o){let a=new Ro,l=new ld,c=new Set,f=[],p=s.logarithmicDepthBuffer,d=s.vertexTextures,h=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(v){return c.add(v),v===0?"uv":`uv${v}`}function m(v,_,A,S,L){let D=S.fog,R=L.geometry,T=v.isMeshStandardMaterial?S.environment:null,N=(v.isMeshStandardMaterial?e:t).get(v.envMap||T),z=N&&N.mapping===cc?N.image.height:null,O=g[v.type];v.precision!==null&&(h=s.getMaxPrecision(v.precision),h!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",h,"instead."));let k=R.morphAttributes.position||R.morphAttributes.normal||R.morphAttributes.color,J=k!==void 0?k.length:0,lt=0;R.morphAttributes.position!==void 0&&(lt=1),R.morphAttributes.normal!==void 0&&(lt=2),R.morphAttributes.color!==void 0&&(lt=3);let tt,j,ct,nt;if(O){let vt=rs[O];tt=vt.vertexShader,j=vt.fragmentShader}else tt=v.vertexShader,j=v.fragmentShader,l.update(v),ct=l.getVertexShaderID(v),nt=l.getFragmentShaderID(v);let F=i.getRenderTarget(),q=i.state.buffers.depth.getReversed(),Z=L.isInstancedMesh===!0,X=L.isBatchedMesh===!0,at=!!v.map,Tt=!!v.matcap,B=!!N,Et=!!v.aoMap,Ct=!!v.lightMap,Dt=!!v.bumpMap,Y=!!v.normalMap,Q=!!v.displacementMap,H=!!v.emissiveMap,K=!!v.metalnessMap,ht=!!v.roughnessMap,mt=v.anisotropy>0,U=v.clearcoat>0,I=v.dispersion>0,W=v.iridescence>0,it=v.sheen>0,_t=v.transmission>0,dt=mt&&!!v.anisotropyMap,Ht=U&&!!v.clearcoatMap,At=U&&!!v.clearcoatNormalMap,Rt=U&&!!v.clearcoatRoughnessMap,qt=W&&!!v.iridescenceMap,Lt=W&&!!v.iridescenceThicknessMap,Wt=it&&!!v.sheenColorMap,ce=it&&!!v.sheenRoughnessMap,ie=!!v.specularMap,Xt=!!v.specularColorMap,me=!!v.specularIntensityMap,ot=_t&&!!v.transmissionMap,G=_t&&!!v.thicknessMap,st=!!v.gradientMap,ut=!!v.alphaMap,et=v.alphaTest>0,xt=!!v.alphaHash,It=!!v.extensions,Vt=Ts;v.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(Vt=i.toneMapping);let Kt={shaderID:O,shaderType:v.type,shaderName:v.name,vertexShader:tt,fragmentShader:j,defines:v.defines,customVertexShaderID:ct,customFragmentShaderID:nt,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:h,batching:X,batchingColor:X&&L._colorsTexture!==null,instancing:Z,instancingColor:Z&&L.instanceColor!==null,instancingMorph:Z&&L.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:F===null?i.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:Tr,alphaToCoverage:!!v.alphaToCoverage,map:at,matcap:Tt,envMap:B,envMapMode:B&&N.mapping,envMapCubeUVHeight:z,aoMap:Et,lightMap:Ct,bumpMap:Dt,normalMap:Y,displacementMap:d&&Q,emissiveMap:H,normalMapObjectSpace:Y&&v.normalMapType===p0,normalMapTangentSpace:Y&&v.normalMapType===Yf,metalnessMap:K,roughnessMap:ht,anisotropy:mt,anisotropyMap:dt,clearcoat:U,clearcoatMap:Ht,clearcoatNormalMap:At,clearcoatRoughnessMap:Rt,dispersion:I,iridescence:W,iridescenceMap:qt,iridescenceThicknessMap:Lt,sheen:it,sheenColorMap:Wt,sheenRoughnessMap:ce,specularMap:ie,specularColorMap:Xt,specularIntensityMap:me,transmission:_t,transmissionMap:ot,thicknessMap:G,gradientMap:st,opaque:v.transparent===!1&&v.blending===Sr&&v.alphaToCoverage===!1,alphaMap:ut,alphaTest:et,alphaHash:xt,combine:v.combine,mapUv:at&&x(v.map.channel),aoMapUv:Et&&x(v.aoMap.channel),lightMapUv:Ct&&x(v.lightMap.channel),bumpMapUv:Dt&&x(v.bumpMap.channel),normalMapUv:Y&&x(v.normalMap.channel),displacementMapUv:Q&&x(v.displacementMap.channel),emissiveMapUv:H&&x(v.emissiveMap.channel),metalnessMapUv:K&&x(v.metalnessMap.channel),roughnessMapUv:ht&&x(v.roughnessMap.channel),anisotropyMapUv:dt&&x(v.anisotropyMap.channel),clearcoatMapUv:Ht&&x(v.clearcoatMap.channel),clearcoatNormalMapUv:At&&x(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Rt&&x(v.clearcoatRoughnessMap.channel),iridescenceMapUv:qt&&x(v.iridescenceMap.channel),iridescenceThicknessMapUv:Lt&&x(v.iridescenceThicknessMap.channel),sheenColorMapUv:Wt&&x(v.sheenColorMap.channel),sheenRoughnessMapUv:ce&&x(v.sheenRoughnessMap.channel),specularMapUv:ie&&x(v.specularMap.channel),specularColorMapUv:Xt&&x(v.specularColorMap.channel),specularIntensityMapUv:me&&x(v.specularIntensityMap.channel),transmissionMapUv:ot&&x(v.transmissionMap.channel),thicknessMapUv:G&&x(v.thicknessMap.channel),alphaMapUv:ut&&x(v.alphaMap.channel),vertexTangents:!!R.attributes.tangent&&(Y||mt),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!R.attributes.color&&R.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!R.attributes.uv&&(at||ut),fog:!!D,useFog:v.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:v.flatShading===!0&&v.wireframe===!1,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:q,skinning:L.isSkinnedMesh===!0,morphTargets:R.morphAttributes.position!==void 0,morphNormals:R.morphAttributes.normal!==void 0,morphColors:R.morphAttributes.color!==void 0,morphTargetsCount:J,morphTextureStride:lt,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&A.length>0,shadowMapType:i.shadowMap.type,toneMapping:Vt,decodeVideoTexture:at&&v.map.isVideoTexture===!0&&Ue.getTransfer(v.map.colorSpace)===ze,decodeVideoTextureEmissive:H&&v.emissiveMap.isVideoTexture===!0&&Ue.getTransfer(v.emissiveMap.colorSpace)===ze,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===ye,flipSided:v.side===xn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:It&&v.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(It&&v.extensions.multiDraw===!0||X)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Kt.vertexUv1s=c.has(1),Kt.vertexUv2s=c.has(2),Kt.vertexUv3s=c.has(3),c.clear(),Kt}function u(v){let _=[];if(v.shaderID?_.push(v.shaderID):(_.push(v.customVertexShaderID),_.push(v.customFragmentShaderID)),v.defines!==void 0)for(let A in v.defines)_.push(A),_.push(v.defines[A]);return v.isRawShaderMaterial===!1&&(M(_,v),w(_,v),_.push(i.outputColorSpace)),_.push(v.customProgramCacheKey),_.join()}function M(v,_){v.push(_.precision),v.push(_.outputColorSpace),v.push(_.envMapMode),v.push(_.envMapCubeUVHeight),v.push(_.mapUv),v.push(_.alphaMapUv),v.push(_.lightMapUv),v.push(_.aoMapUv),v.push(_.bumpMapUv),v.push(_.normalMapUv),v.push(_.displacementMapUv),v.push(_.emissiveMapUv),v.push(_.metalnessMapUv),v.push(_.roughnessMapUv),v.push(_.anisotropyMapUv),v.push(_.clearcoatMapUv),v.push(_.clearcoatNormalMapUv),v.push(_.clearcoatRoughnessMapUv),v.push(_.iridescenceMapUv),v.push(_.iridescenceThicknessMapUv),v.push(_.sheenColorMapUv),v.push(_.sheenRoughnessMapUv),v.push(_.specularMapUv),v.push(_.specularColorMapUv),v.push(_.specularIntensityMapUv),v.push(_.transmissionMapUv),v.push(_.thicknessMapUv),v.push(_.combine),v.push(_.fogExp2),v.push(_.sizeAttenuation),v.push(_.morphTargetsCount),v.push(_.morphAttributeCount),v.push(_.numDirLights),v.push(_.numPointLights),v.push(_.numSpotLights),v.push(_.numSpotLightMaps),v.push(_.numHemiLights),v.push(_.numRectAreaLights),v.push(_.numDirLightShadows),v.push(_.numPointLightShadows),v.push(_.numSpotLightShadows),v.push(_.numSpotLightShadowsWithMaps),v.push(_.numLightProbes),v.push(_.shadowMapType),v.push(_.toneMapping),v.push(_.numClippingPlanes),v.push(_.numClipIntersection),v.push(_.depthPacking)}function w(v,_){a.disableAll(),_.supportsVertexTextures&&a.enable(0),_.instancing&&a.enable(1),_.instancingColor&&a.enable(2),_.instancingMorph&&a.enable(3),_.matcap&&a.enable(4),_.envMap&&a.enable(5),_.normalMapObjectSpace&&a.enable(6),_.normalMapTangentSpace&&a.enable(7),_.clearcoat&&a.enable(8),_.iridescence&&a.enable(9),_.alphaTest&&a.enable(10),_.vertexColors&&a.enable(11),_.vertexAlphas&&a.enable(12),_.vertexUv1s&&a.enable(13),_.vertexUv2s&&a.enable(14),_.vertexUv3s&&a.enable(15),_.vertexTangents&&a.enable(16),_.anisotropy&&a.enable(17),_.alphaHash&&a.enable(18),_.batching&&a.enable(19),_.dispersion&&a.enable(20),_.batchingColor&&a.enable(21),_.gradientMap&&a.enable(22),v.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reversedDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),v.push(a.mask)}function b(v){let _=g[v.type],A;if(_){let S=rs[_];A=T0.clone(S.uniforms)}else A=v.uniforms;return A}function y(v,_){let A;for(let S=0,L=f.length;S<L;S++){let D=f[S];if(D.cacheKey===_){A=D,++A.usedTimes;break}}return A===void 0&&(A=new Wy(i,_,v,r),f.push(A)),A}function C(v){if(--v.usedTimes===0){let _=f.indexOf(v);f[_]=f[f.length-1],f.pop(),v.destroy()}}function E(v){l.remove(v)}function P(){l.dispose()}return{getParameters:m,getProgramCacheKey:u,getUniforms:b,acquireProgram:y,releaseProgram:C,releaseShaderCache:E,programs:f,dispose:P}}function Yy(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Zy(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Z0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function J0(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(p,d,h,g,x,m){let u=i[t];return u===void 0?(u={id:p.id,object:p,geometry:d,material:h,groupOrder:g,renderOrder:p.renderOrder,z:x,group:m},i[t]=u):(u.id=p.id,u.object=p,u.geometry=d,u.material=h,u.groupOrder=g,u.renderOrder=p.renderOrder,u.z=x,u.group=m),t++,u}function a(p,d,h,g,x,m){let u=o(p,d,h,g,x,m);h.transmission>0?n.push(u):h.transparent===!0?s.push(u):e.push(u)}function l(p,d,h,g,x,m){let u=o(p,d,h,g,x,m);h.transmission>0?n.unshift(u):h.transparent===!0?s.unshift(u):e.unshift(u)}function c(p,d){e.length>1&&e.sort(p||Zy),n.length>1&&n.sort(d||Z0),s.length>1&&s.sort(d||Z0)}function f(){for(let p=t,d=i.length;p<d;p++){let h=i[p];if(h.id===null)break;h.id=null,h.object=null,h.geometry=null,h.material=null,h.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:f,sort:c}}function Jy(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new J0,i.set(n,[o])):s>=r.length?(o=new J0,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function $y(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new $,color:new jt};break;case"SpotLight":e={position:new $,direction:new $,color:new jt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new $,color:new jt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new $,skyColor:new jt,groundColor:new jt};break;case"RectAreaLight":e={color:new jt,position:new $,halfWidth:new $,halfHeight:new $};break}return i[t.id]=e,e}}}function jy(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Ky=0;function Qy(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function t_(i){let t=new $y,e=jy(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new $);let s=new $,r=new ge,o=new ge;function a(c){let f=0,p=0,d=0;for(let v=0;v<9;v++)n.probe[v].set(0,0,0);let h=0,g=0,x=0,m=0,u=0,M=0,w=0,b=0,y=0,C=0,E=0;c.sort(Qy);for(let v=0,_=c.length;v<_;v++){let A=c[v],S=A.color,L=A.intensity,D=A.distance,R=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)f+=S.r*L,p+=S.g*L,d+=S.b*L;else if(A.isLightProbe){for(let T=0;T<9;T++)n.probe[T].addScaledVector(A.sh.coefficients[T],L);E++}else if(A.isDirectionalLight){let T=t.get(A);if(T.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let N=A.shadow,z=e.get(A);z.shadowIntensity=N.intensity,z.shadowBias=N.bias,z.shadowNormalBias=N.normalBias,z.shadowRadius=N.radius,z.shadowMapSize=N.mapSize,n.directionalShadow[h]=z,n.directionalShadowMap[h]=R,n.directionalShadowMatrix[h]=A.shadow.matrix,M++}n.directional[h]=T,h++}else if(A.isSpotLight){let T=t.get(A);T.position.setFromMatrixPosition(A.matrixWorld),T.color.copy(S).multiplyScalar(L),T.distance=D,T.coneCos=Math.cos(A.angle),T.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),T.decay=A.decay,n.spot[x]=T;let N=A.shadow;if(A.map&&(n.spotLightMap[y]=A.map,y++,N.updateMatrices(A),A.castShadow&&C++),n.spotLightMatrix[x]=N.matrix,A.castShadow){let z=e.get(A);z.shadowIntensity=N.intensity,z.shadowBias=N.bias,z.shadowNormalBias=N.normalBias,z.shadowRadius=N.radius,z.shadowMapSize=N.mapSize,n.spotShadow[x]=z,n.spotShadowMap[x]=R,b++}x++}else if(A.isRectAreaLight){let T=t.get(A);T.color.copy(S).multiplyScalar(L),T.halfWidth.set(A.width*.5,0,0),T.halfHeight.set(0,A.height*.5,0),n.rectArea[m]=T,m++}else if(A.isPointLight){let T=t.get(A);if(T.color.copy(A.color).multiplyScalar(A.intensity),T.distance=A.distance,T.decay=A.decay,A.castShadow){let N=A.shadow,z=e.get(A);z.shadowIntensity=N.intensity,z.shadowBias=N.bias,z.shadowNormalBias=N.normalBias,z.shadowRadius=N.radius,z.shadowMapSize=N.mapSize,z.shadowCameraNear=N.camera.near,z.shadowCameraFar=N.camera.far,n.pointShadow[g]=z,n.pointShadowMap[g]=R,n.pointShadowMatrix[g]=A.shadow.matrix,w++}n.point[g]=T,g++}else if(A.isHemisphereLight){let T=t.get(A);T.skyColor.copy(A.color).multiplyScalar(L),T.groundColor.copy(A.groundColor).multiplyScalar(L),n.hemi[u]=T,u++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ne.LTC_FLOAT_1,n.rectAreaLTC2=ne.LTC_FLOAT_2):(n.rectAreaLTC1=ne.LTC_HALF_1,n.rectAreaLTC2=ne.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=p,n.ambient[2]=d;let P=n.hash;(P.directionalLength!==h||P.pointLength!==g||P.spotLength!==x||P.rectAreaLength!==m||P.hemiLength!==u||P.numDirectionalShadows!==M||P.numPointShadows!==w||P.numSpotShadows!==b||P.numSpotMaps!==y||P.numLightProbes!==E)&&(n.directional.length=h,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=u,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=w,n.pointShadowMap.length=w,n.spotShadow.length=b,n.spotShadowMap.length=b,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=w,n.spotLightMatrix.length=b+y-C,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=E,P.directionalLength=h,P.pointLength=g,P.spotLength=x,P.rectAreaLength=m,P.hemiLength=u,P.numDirectionalShadows=M,P.numPointShadows=w,P.numSpotShadows=b,P.numSpotMaps=y,P.numLightProbes=E,n.version=Ky++)}function l(c,f){let p=0,d=0,h=0,g=0,x=0,m=f.matrixWorldInverse;for(let u=0,M=c.length;u<M;u++){let w=c[u];if(w.isDirectionalLight){let b=n.directional[p];b.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(m),p++}else if(w.isSpotLight){let b=n.spot[h];b.position.setFromMatrixPosition(w.matrixWorld),b.position.applyMatrix4(m),b.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(m),h++}else if(w.isRectAreaLight){let b=n.rectArea[g];b.position.setFromMatrixPosition(w.matrixWorld),b.position.applyMatrix4(m),o.identity(),r.copy(w.matrixWorld),r.premultiply(m),o.extractRotation(r),b.halfWidth.set(w.width*.5,0,0),b.halfHeight.set(0,w.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),g++}else if(w.isPointLight){let b=n.point[d];b.position.setFromMatrixPosition(w.matrixWorld),b.position.applyMatrix4(m),d++}else if(w.isHemisphereLight){let b=n.hemi[x];b.direction.setFromMatrixPosition(w.matrixWorld),b.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:n}}function $0(i){let t=new t_(i),e=[],n=[];function s(f){c.camera=f,e.length=0,n.length=0}function r(f){e.push(f)}function o(f){n.push(f)}function a(){t.setup(e)}function l(f){t.setupView(e,f)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function e_(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new $0(i),t.set(s,[a])):r>=o.length?(a=new $0(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var n_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,i_=`uniform sampler2D shadow_pass;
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
}`;function s_(i,t,e){let n=new Do,s=new Qt,r=new Qt,o=new Le,a=new Vl({depthPacking:d0}),l=new Gl,c={},f=e.maxTextureSize,p={[Ms]:xn,[xn]:Ms,[ye]:ye},d=new fn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Qt},radius:{value:4}},vertexShader:n_,fragmentShader:i_}),h=d.clone();h.defines.HORIZONTAL_PASS=1;let g=new xe;g.setAttribute("position",new We(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new oe(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ac;let u=this.type;this.render=function(C,E,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||C.length===0)return;let v=i.getRenderTarget(),_=i.getActiveCubeFace(),A=i.getActiveMipmapLevel(),S=i.state;S.setBlending(ws),S.buffers.depth.getReversed()===!0?S.buffers.color.setClear(0,0,0,0):S.buffers.color.setClear(1,1,1,1),S.buffers.depth.setTest(!0),S.setScissorTest(!1);let L=u!==ss&&this.type===ss,D=u===ss&&this.type!==ss;for(let R=0,T=C.length;R<T;R++){let N=C[R],z=N.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",N,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let O=z.getFrameExtents();if(s.multiply(O),r.copy(z.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/O.x),s.x=r.x*O.x,z.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/O.y),s.y=r.y*O.y,z.mapSize.y=r.y)),z.map===null||L===!0||D===!0){let J=this.type!==ss?{minFilter:Zn,magFilter:Zn}:{};z.map!==null&&z.map.dispose(),z.map=new yi(s.x,s.y,J),z.map.texture.name=N.name+".shadowMap",z.camera.updateProjectionMatrix()}i.setRenderTarget(z.map),i.clear();let k=z.getViewportCount();for(let J=0;J<k;J++){let lt=z.getViewport(J);o.set(r.x*lt.x,r.y*lt.y,r.x*lt.z,r.y*lt.w),S.viewport(o),z.updateMatrices(N,J),n=z.getFrustum(),b(E,P,z.camera,N,this.type)}z.isPointLightShadow!==!0&&this.type===ss&&M(z,P),z.needsUpdate=!1}u=this.type,m.needsUpdate=!1,i.setRenderTarget(v,_,A)};function M(C,E){let P=t.update(x);d.defines.VSM_SAMPLES!==C.blurSamples&&(d.defines.VSM_SAMPLES=C.blurSamples,h.defines.VSM_SAMPLES=C.blurSamples,d.needsUpdate=!0,h.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new yi(s.x,s.y)),d.uniforms.shadow_pass.value=C.map.texture,d.uniforms.resolution.value=C.mapSize,d.uniforms.radius.value=C.radius,i.setRenderTarget(C.mapPass),i.clear(),i.renderBufferDirect(E,null,P,d,x,null),h.uniforms.shadow_pass.value=C.mapPass.texture,h.uniforms.resolution.value=C.mapSize,h.uniforms.radius.value=C.radius,i.setRenderTarget(C.map),i.clear(),i.renderBufferDirect(E,null,P,h,x,null)}function w(C,E,P,v){let _=null,A=P.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(A!==void 0)_=A;else if(_=P.isPointLight===!0?l:a,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){let S=_.uuid,L=E.uuid,D=c[S];D===void 0&&(D={},c[S]=D);let R=D[L];R===void 0&&(R=_.clone(),D[L]=R,E.addEventListener("dispose",y)),_=R}if(_.visible=E.visible,_.wireframe=E.wireframe,v===ss?_.side=E.shadowSide!==null?E.shadowSide:E.side:_.side=E.shadowSide!==null?E.shadowSide:p[E.side],_.alphaMap=E.alphaMap,_.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,_.map=E.map,_.clipShadows=E.clipShadows,_.clippingPlanes=E.clippingPlanes,_.clipIntersection=E.clipIntersection,_.displacementMap=E.displacementMap,_.displacementScale=E.displacementScale,_.displacementBias=E.displacementBias,_.wireframeLinewidth=E.wireframeLinewidth,_.linewidth=E.linewidth,P.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let S=i.properties.get(_);S.light=P}return _}function b(C,E,P,v,_){if(C.visible===!1)return;if(C.layers.test(E.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&_===ss)&&(!C.frustumCulled||n.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,C.matrixWorld);let L=t.update(C),D=C.material;if(Array.isArray(D)){let R=L.groups;for(let T=0,N=R.length;T<N;T++){let z=R[T],O=D[z.materialIndex];if(O&&O.visible){let k=w(C,O,v,_);C.onBeforeShadow(i,C,E,P,L,k,z),i.renderBufferDirect(P,null,L,k,C,z),C.onAfterShadow(i,C,E,P,L,k,z)}}}else if(D.visible){let R=w(C,D,v,_);C.onBeforeShadow(i,C,E,P,L,R,null),i.renderBufferDirect(P,null,L,R,C,null),C.onAfterShadow(i,C,E,P,L,R,null)}}let S=C.children;for(let L=0,D=S.length;L<D;L++)b(S[L],E,P,v,_)}function y(C){C.target.removeEventListener("dispose",y);for(let P in c){let v=c[P],_=C.target.uuid;_ in v&&(v[_].dispose(),delete v[_])}}}var r_={[tf]:ef,[nf]:of,[sf]:af,[wr]:rf,[ef]:tf,[of]:nf,[af]:sf,[rf]:wr};function o_(i,t){function e(){let ot=!1,G=new Le,st=null,ut=new Le(0,0,0,0);return{setMask:function(et){st!==et&&!ot&&(i.colorMask(et,et,et,et),st=et)},setLocked:function(et){ot=et},setClear:function(et,xt,It,Vt,Kt){Kt===!0&&(et*=Vt,xt*=Vt,It*=Vt),G.set(et,xt,It,Vt),ut.equals(G)===!1&&(i.clearColor(et,xt,It,Vt),ut.copy(G))},reset:function(){ot=!1,st=null,ut.set(-1,0,0,0)}}}function n(){let ot=!1,G=!1,st=null,ut=null,et=null;return{setReversed:function(xt){if(G!==xt){let It=t.get("EXT_clip_control");xt?It.clipControlEXT(It.LOWER_LEFT_EXT,It.ZERO_TO_ONE_EXT):It.clipControlEXT(It.LOWER_LEFT_EXT,It.NEGATIVE_ONE_TO_ONE_EXT),G=xt;let Vt=et;et=null,this.setClear(Vt)}},getReversed:function(){return G},setTest:function(xt){xt?F(i.DEPTH_TEST):q(i.DEPTH_TEST)},setMask:function(xt){st!==xt&&!ot&&(i.depthMask(xt),st=xt)},setFunc:function(xt){if(G&&(xt=r_[xt]),ut!==xt){switch(xt){case tf:i.depthFunc(i.NEVER);break;case ef:i.depthFunc(i.ALWAYS);break;case nf:i.depthFunc(i.LESS);break;case wr:i.depthFunc(i.LEQUAL);break;case sf:i.depthFunc(i.EQUAL);break;case rf:i.depthFunc(i.GEQUAL);break;case of:i.depthFunc(i.GREATER);break;case af:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ut=xt}},setLocked:function(xt){ot=xt},setClear:function(xt){et!==xt&&(G&&(xt=1-xt),i.clearDepth(xt),et=xt)},reset:function(){ot=!1,st=null,ut=null,et=null,G=!1}}}function s(){let ot=!1,G=null,st=null,ut=null,et=null,xt=null,It=null,Vt=null,Kt=null;return{setTest:function(vt){ot||(vt?F(i.STENCIL_TEST):q(i.STENCIL_TEST))},setMask:function(vt){G!==vt&&!ot&&(i.stencilMask(vt),G=vt)},setFunc:function(vt,Yt,Gt){(st!==vt||ut!==Yt||et!==Gt)&&(i.stencilFunc(vt,Yt,Gt),st=vt,ut=Yt,et=Gt)},setOp:function(vt,Yt,Gt){(xt!==vt||It!==Yt||Vt!==Gt)&&(i.stencilOp(vt,Yt,Gt),xt=vt,It=Yt,Vt=Gt)},setLocked:function(vt){ot=vt},setClear:function(vt){Kt!==vt&&(i.clearStencil(vt),Kt=vt)},reset:function(){ot=!1,G=null,st=null,ut=null,et=null,xt=null,It=null,Vt=null,Kt=null}}}let r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap,f={},p={},d=new WeakMap,h=[],g=null,x=!1,m=null,u=null,M=null,w=null,b=null,y=null,C=null,E=new jt(0,0,0),P=0,v=!1,_=null,A=null,S=null,L=null,D=null,R=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),T=!1,N=0,z=i.getParameter(i.VERSION);z.indexOf("WebGL")!==-1?(N=parseFloat(/^WebGL (\d)/.exec(z)[1]),T=N>=1):z.indexOf("OpenGL ES")!==-1&&(N=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),T=N>=2);let O=null,k={},J=i.getParameter(i.SCISSOR_BOX),lt=i.getParameter(i.VIEWPORT),tt=new Le().fromArray(J),j=new Le().fromArray(lt);function ct(ot,G,st,ut){let et=new Uint8Array(4),xt=i.createTexture();i.bindTexture(ot,xt),i.texParameteri(ot,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(ot,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let It=0;It<st;It++)ot===i.TEXTURE_3D||ot===i.TEXTURE_2D_ARRAY?i.texImage3D(G,0,i.RGBA,1,1,ut,0,i.RGBA,i.UNSIGNED_BYTE,et):i.texImage2D(G+It,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,et);return xt}let nt={};nt[i.TEXTURE_2D]=ct(i.TEXTURE_2D,i.TEXTURE_2D,1),nt[i.TEXTURE_CUBE_MAP]=ct(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),nt[i.TEXTURE_2D_ARRAY]=ct(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),nt[i.TEXTURE_3D]=ct(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),F(i.DEPTH_TEST),o.setFunc(wr),Dt(!1),Y(Du),F(i.CULL_FACE),Et(ws);function F(ot){f[ot]!==!0&&(i.enable(ot),f[ot]=!0)}function q(ot){f[ot]!==!1&&(i.disable(ot),f[ot]=!1)}function Z(ot,G){return p[ot]!==G?(i.bindFramebuffer(ot,G),p[ot]=G,ot===i.DRAW_FRAMEBUFFER&&(p[i.FRAMEBUFFER]=G),ot===i.FRAMEBUFFER&&(p[i.DRAW_FRAMEBUFFER]=G),!0):!1}function X(ot,G){let st=h,ut=!1;if(ot){st=d.get(G),st===void 0&&(st=[],d.set(G,st));let et=ot.textures;if(st.length!==et.length||st[0]!==i.COLOR_ATTACHMENT0){for(let xt=0,It=et.length;xt<It;xt++)st[xt]=i.COLOR_ATTACHMENT0+xt;st.length=et.length,ut=!0}}else st[0]!==i.BACK&&(st[0]=i.BACK,ut=!0);ut&&i.drawBuffers(st)}function at(ot){return g!==ot?(i.useProgram(ot),g=ot,!0):!1}let Tt={[$s]:i.FUNC_ADD,[zp]:i.FUNC_SUBTRACT,[kp]:i.FUNC_REVERSE_SUBTRACT};Tt[Vp]=i.MIN,Tt[Gp]=i.MAX;let B={[Hp]:i.ZERO,[Wp]:i.ONE,[Xp]:i.SRC_COLOR,[Sl]:i.SRC_ALPHA,[jp]:i.SRC_ALPHA_SATURATE,[Jp]:i.DST_COLOR,[Yp]:i.DST_ALPHA,[qp]:i.ONE_MINUS_SRC_COLOR,[wl]:i.ONE_MINUS_SRC_ALPHA,[$p]:i.ONE_MINUS_DST_COLOR,[Zp]:i.ONE_MINUS_DST_ALPHA,[Kp]:i.CONSTANT_COLOR,[Qp]:i.ONE_MINUS_CONSTANT_COLOR,[t0]:i.CONSTANT_ALPHA,[e0]:i.ONE_MINUS_CONSTANT_ALPHA};function Et(ot,G,st,ut,et,xt,It,Vt,Kt,vt){if(ot===ws){x===!0&&(q(i.BLEND),x=!1);return}if(x===!1&&(F(i.BLEND),x=!0),ot!==Op){if(ot!==m||vt!==v){if((u!==$s||b!==$s)&&(i.blendEquation(i.FUNC_ADD),u=$s,b=$s),vt)switch(ot){case Sr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case wn:i.blendFunc(i.ONE,i.ONE);break;case Uu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Nu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",ot);break}else switch(ot){case Sr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case wn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Uu:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Nu:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",ot);break}M=null,w=null,y=null,C=null,E.set(0,0,0),P=0,m=ot,v=vt}return}et=et||G,xt=xt||st,It=It||ut,(G!==u||et!==b)&&(i.blendEquationSeparate(Tt[G],Tt[et]),u=G,b=et),(st!==M||ut!==w||xt!==y||It!==C)&&(i.blendFuncSeparate(B[st],B[ut],B[xt],B[It]),M=st,w=ut,y=xt,C=It),(Vt.equals(E)===!1||Kt!==P)&&(i.blendColor(Vt.r,Vt.g,Vt.b,Kt),E.copy(Vt),P=Kt),m=ot,v=!1}function Ct(ot,G){ot.side===ye?q(i.CULL_FACE):F(i.CULL_FACE);let st=ot.side===xn;G&&(st=!st),Dt(st),ot.blending===Sr&&ot.transparent===!1?Et(ws):Et(ot.blending,ot.blendEquation,ot.blendSrc,ot.blendDst,ot.blendEquationAlpha,ot.blendSrcAlpha,ot.blendDstAlpha,ot.blendColor,ot.blendAlpha,ot.premultipliedAlpha),o.setFunc(ot.depthFunc),o.setTest(ot.depthTest),o.setMask(ot.depthWrite),r.setMask(ot.colorWrite);let ut=ot.stencilWrite;a.setTest(ut),ut&&(a.setMask(ot.stencilWriteMask),a.setFunc(ot.stencilFunc,ot.stencilRef,ot.stencilFuncMask),a.setOp(ot.stencilFail,ot.stencilZFail,ot.stencilZPass)),H(ot.polygonOffset,ot.polygonOffsetFactor,ot.polygonOffsetUnits),ot.alphaToCoverage===!0?F(i.SAMPLE_ALPHA_TO_COVERAGE):q(i.SAMPLE_ALPHA_TO_COVERAGE)}function Dt(ot){_!==ot&&(ot?i.frontFace(i.CW):i.frontFace(i.CCW),_=ot)}function Y(ot){ot!==Np?(F(i.CULL_FACE),ot!==A&&(ot===Du?i.cullFace(i.BACK):ot===Fp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):q(i.CULL_FACE),A=ot}function Q(ot){ot!==S&&(T&&i.lineWidth(ot),S=ot)}function H(ot,G,st){ot?(F(i.POLYGON_OFFSET_FILL),(L!==G||D!==st)&&(i.polygonOffset(G,st),L=G,D=st)):q(i.POLYGON_OFFSET_FILL)}function K(ot){ot?F(i.SCISSOR_TEST):q(i.SCISSOR_TEST)}function ht(ot){ot===void 0&&(ot=i.TEXTURE0+R-1),O!==ot&&(i.activeTexture(ot),O=ot)}function mt(ot,G,st){st===void 0&&(O===null?st=i.TEXTURE0+R-1:st=O);let ut=k[st];ut===void 0&&(ut={type:void 0,texture:void 0},k[st]=ut),(ut.type!==ot||ut.texture!==G)&&(O!==st&&(i.activeTexture(st),O=st),i.bindTexture(ot,G||nt[ot]),ut.type=ot,ut.texture=G)}function U(){let ot=k[O];ot!==void 0&&ot.type!==void 0&&(i.bindTexture(ot.type,null),ot.type=void 0,ot.texture=void 0)}function I(){try{i.compressedTexImage2D(...arguments)}catch(ot){console.error("THREE.WebGLState:",ot)}}function W(){try{i.compressedTexImage3D(...arguments)}catch(ot){console.error("THREE.WebGLState:",ot)}}function it(){try{i.texSubImage2D(...arguments)}catch(ot){console.error("THREE.WebGLState:",ot)}}function _t(){try{i.texSubImage3D(...arguments)}catch(ot){console.error("THREE.WebGLState:",ot)}}function dt(){try{i.compressedTexSubImage2D(...arguments)}catch(ot){console.error("THREE.WebGLState:",ot)}}function Ht(){try{i.compressedTexSubImage3D(...arguments)}catch(ot){console.error("THREE.WebGLState:",ot)}}function At(){try{i.texStorage2D(...arguments)}catch(ot){console.error("THREE.WebGLState:",ot)}}function Rt(){try{i.texStorage3D(...arguments)}catch(ot){console.error("THREE.WebGLState:",ot)}}function qt(){try{i.texImage2D(...arguments)}catch(ot){console.error("THREE.WebGLState:",ot)}}function Lt(){try{i.texImage3D(...arguments)}catch(ot){console.error("THREE.WebGLState:",ot)}}function Wt(ot){tt.equals(ot)===!1&&(i.scissor(ot.x,ot.y,ot.z,ot.w),tt.copy(ot))}function ce(ot){j.equals(ot)===!1&&(i.viewport(ot.x,ot.y,ot.z,ot.w),j.copy(ot))}function ie(ot,G){let st=c.get(G);st===void 0&&(st=new WeakMap,c.set(G,st));let ut=st.get(ot);ut===void 0&&(ut=i.getUniformBlockIndex(G,ot.name),st.set(ot,ut))}function Xt(ot,G){let ut=c.get(G).get(ot);l.get(G)!==ut&&(i.uniformBlockBinding(G,ut,ot.__bindingPointIndex),l.set(G,ut))}function me(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),f={},O=null,k={},p={},d=new WeakMap,h=[],g=null,x=!1,m=null,u=null,M=null,w=null,b=null,y=null,C=null,E=new jt(0,0,0),P=0,v=!1,_=null,A=null,S=null,L=null,D=null,tt.set(0,0,i.canvas.width,i.canvas.height),j.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:F,disable:q,bindFramebuffer:Z,drawBuffers:X,useProgram:at,setBlending:Et,setMaterial:Ct,setFlipSided:Dt,setCullFace:Y,setLineWidth:Q,setPolygonOffset:H,setScissorTest:K,activeTexture:ht,bindTexture:mt,unbindTexture:U,compressedTexImage2D:I,compressedTexImage3D:W,texImage2D:qt,texImage3D:Lt,updateUBOMapping:ie,uniformBlockBinding:Xt,texStorage2D:At,texStorage3D:Rt,texSubImage2D:it,texSubImage3D:_t,compressedTexSubImage2D:dt,compressedTexSubImage3D:Ht,scissor:Wt,viewport:ce,reset:me}}function a_(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Qt,f=new WeakMap,p,d=new WeakMap,h=!1;try{h=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(U,I){return h?new OffscreenCanvas(U,I):Ao("canvas")}function x(U,I,W){let it=1,_t=mt(U);if((_t.width>W||_t.height>W)&&(it=W/Math.max(_t.width,_t.height)),it<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){let dt=Math.floor(it*_t.width),Ht=Math.floor(it*_t.height);p===void 0&&(p=g(dt,Ht));let At=I?g(dt,Ht):p;return At.width=dt,At.height=Ht,At.getContext("2d").drawImage(U,0,0,dt,Ht),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+_t.width+"x"+_t.height+") to ("+dt+"x"+Ht+")."),At}else return"data"in U&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+_t.width+"x"+_t.height+")."),U;return U}function m(U){return U.generateMipmaps}function u(U){i.generateMipmap(U)}function M(U){return U.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?i.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(U,I,W,it,_t=!1){if(U!==null){if(i[U]!==void 0)return i[U];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let dt=I;if(I===i.RED&&(W===i.FLOAT&&(dt=i.R32F),W===i.HALF_FLOAT&&(dt=i.R16F),W===i.UNSIGNED_BYTE&&(dt=i.R8)),I===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(dt=i.R8UI),W===i.UNSIGNED_SHORT&&(dt=i.R16UI),W===i.UNSIGNED_INT&&(dt=i.R32UI),W===i.BYTE&&(dt=i.R8I),W===i.SHORT&&(dt=i.R16I),W===i.INT&&(dt=i.R32I)),I===i.RG&&(W===i.FLOAT&&(dt=i.RG32F),W===i.HALF_FLOAT&&(dt=i.RG16F),W===i.UNSIGNED_BYTE&&(dt=i.RG8)),I===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(dt=i.RG8UI),W===i.UNSIGNED_SHORT&&(dt=i.RG16UI),W===i.UNSIGNED_INT&&(dt=i.RG32UI),W===i.BYTE&&(dt=i.RG8I),W===i.SHORT&&(dt=i.RG16I),W===i.INT&&(dt=i.RG32I)),I===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(dt=i.RGB8UI),W===i.UNSIGNED_SHORT&&(dt=i.RGB16UI),W===i.UNSIGNED_INT&&(dt=i.RGB32UI),W===i.BYTE&&(dt=i.RGB8I),W===i.SHORT&&(dt=i.RGB16I),W===i.INT&&(dt=i.RGB32I)),I===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(dt=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(dt=i.RGBA16UI),W===i.UNSIGNED_INT&&(dt=i.RGBA32UI),W===i.BYTE&&(dt=i.RGBA8I),W===i.SHORT&&(dt=i.RGBA16I),W===i.INT&&(dt=i.RGBA32I)),I===i.RGB&&(W===i.UNSIGNED_INT_5_9_9_9_REV&&(dt=i.RGB9_E5),W===i.UNSIGNED_INT_10F_11F_11F_REV&&(dt=i.R11F_G11F_B10F)),I===i.RGBA){let Ht=_t?Ba:Ue.getTransfer(it);W===i.FLOAT&&(dt=i.RGBA32F),W===i.HALF_FLOAT&&(dt=i.RGBA16F),W===i.UNSIGNED_BYTE&&(dt=Ht===ze?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT_4_4_4_4&&(dt=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(dt=i.RGB5_A1)}return(dt===i.R16F||dt===i.R32F||dt===i.RG16F||dt===i.RG32F||dt===i.RGBA16F||dt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),dt}function b(U,I){let W;return U?I===null||I===nr||I===Vo?W=i.DEPTH24_STENCIL8:I===ki?W=i.DEPTH32F_STENCIL8:I===zo&&(W=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):I===null||I===nr||I===Vo?W=i.DEPTH_COMPONENT24:I===ki?W=i.DEPTH_COMPONENT32F:I===zo&&(W=i.DEPTH_COMPONENT16),W}function y(U,I){return m(U)===!0||U.isFramebufferTexture&&U.minFilter!==Zn&&U.minFilter!==Gn?Math.log2(Math.max(I.width,I.height))+1:U.mipmaps!==void 0&&U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?I.mipmaps.length:1}function C(U){let I=U.target;I.removeEventListener("dispose",C),P(I),I.isVideoTexture&&f.delete(I)}function E(U){let I=U.target;I.removeEventListener("dispose",E),_(I)}function P(U){let I=n.get(U);if(I.__webglInit===void 0)return;let W=U.source,it=d.get(W);if(it){let _t=it[I.__cacheKey];_t.usedTimes--,_t.usedTimes===0&&v(U),Object.keys(it).length===0&&d.delete(W)}n.remove(U)}function v(U){let I=n.get(U);i.deleteTexture(I.__webglTexture);let W=U.source,it=d.get(W);delete it[I.__cacheKey],o.memory.textures--}function _(U){let I=n.get(U);if(U.depthTexture&&(U.depthTexture.dispose(),n.remove(U.depthTexture)),U.isWebGLCubeRenderTarget)for(let it=0;it<6;it++){if(Array.isArray(I.__webglFramebuffer[it]))for(let _t=0;_t<I.__webglFramebuffer[it].length;_t++)i.deleteFramebuffer(I.__webglFramebuffer[it][_t]);else i.deleteFramebuffer(I.__webglFramebuffer[it]);I.__webglDepthbuffer&&i.deleteRenderbuffer(I.__webglDepthbuffer[it])}else{if(Array.isArray(I.__webglFramebuffer))for(let it=0;it<I.__webglFramebuffer.length;it++)i.deleteFramebuffer(I.__webglFramebuffer[it]);else i.deleteFramebuffer(I.__webglFramebuffer);if(I.__webglDepthbuffer&&i.deleteRenderbuffer(I.__webglDepthbuffer),I.__webglMultisampledFramebuffer&&i.deleteFramebuffer(I.__webglMultisampledFramebuffer),I.__webglColorRenderbuffer)for(let it=0;it<I.__webglColorRenderbuffer.length;it++)I.__webglColorRenderbuffer[it]&&i.deleteRenderbuffer(I.__webglColorRenderbuffer[it]);I.__webglDepthRenderbuffer&&i.deleteRenderbuffer(I.__webglDepthRenderbuffer)}let W=U.textures;for(let it=0,_t=W.length;it<_t;it++){let dt=n.get(W[it]);dt.__webglTexture&&(i.deleteTexture(dt.__webglTexture),o.memory.textures--),n.remove(W[it])}n.remove(U)}let A=0;function S(){A=0}function L(){let U=A;return U>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+U+" texture units while this GPU supports only "+s.maxTextures),A+=1,U}function D(U){let I=[];return I.push(U.wrapS),I.push(U.wrapT),I.push(U.wrapR||0),I.push(U.magFilter),I.push(U.minFilter),I.push(U.anisotropy),I.push(U.internalFormat),I.push(U.format),I.push(U.type),I.push(U.generateMipmaps),I.push(U.premultiplyAlpha),I.push(U.flipY),I.push(U.unpackAlignment),I.push(U.colorSpace),I.join()}function R(U,I){let W=n.get(U);if(U.isVideoTexture&&K(U),U.isRenderTargetTexture===!1&&U.isExternalTexture!==!0&&U.version>0&&W.__version!==U.version){let it=U.image;if(it===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(it.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{nt(W,U,I);return}}else U.isExternalTexture&&(W.__webglTexture=U.sourceTexture?U.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+I)}function T(U,I){let W=n.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&W.__version!==U.version){nt(W,U,I);return}e.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+I)}function N(U,I){let W=n.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&W.__version!==U.version){nt(W,U,I);return}e.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+I)}function z(U,I){let W=n.get(U);if(U.version>0&&W.__version!==U.version){F(W,U,I);return}e.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+I)}let O={[js]:i.REPEAT,[Js]:i.CLAMP_TO_EDGE,[So]:i.MIRRORED_REPEAT},k={[Zn]:i.NEAREST,[h0]:i.NEAREST_MIPMAP_NEAREST,[lc]:i.NEAREST_MIPMAP_LINEAR,[Gn]:i.LINEAR,[hf]:i.LINEAR_MIPMAP_NEAREST,[bi]:i.LINEAR_MIPMAP_LINEAR},J={[m0]:i.NEVER,[M0]:i.ALWAYS,[g0]:i.LESS,[Wu]:i.LEQUAL,[x0]:i.EQUAL,[v0]:i.GEQUAL,[y0]:i.GREATER,[_0]:i.NOTEQUAL};function lt(U,I){if(I.type===ki&&t.has("OES_texture_float_linear")===!1&&(I.magFilter===Gn||I.magFilter===hf||I.magFilter===lc||I.magFilter===bi||I.minFilter===Gn||I.minFilter===hf||I.minFilter===lc||I.minFilter===bi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(U,i.TEXTURE_WRAP_S,O[I.wrapS]),i.texParameteri(U,i.TEXTURE_WRAP_T,O[I.wrapT]),(U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY)&&i.texParameteri(U,i.TEXTURE_WRAP_R,O[I.wrapR]),i.texParameteri(U,i.TEXTURE_MAG_FILTER,k[I.magFilter]),i.texParameteri(U,i.TEXTURE_MIN_FILTER,k[I.minFilter]),I.compareFunction&&(i.texParameteri(U,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(U,i.TEXTURE_COMPARE_FUNC,J[I.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(I.magFilter===Zn||I.minFilter!==lc&&I.minFilter!==bi||I.type===ki&&t.has("OES_texture_float_linear")===!1)return;if(I.anisotropy>1||n.get(I).__currentAnisotropy){let W=t.get("EXT_texture_filter_anisotropic");i.texParameterf(U,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(I.anisotropy,s.getMaxAnisotropy())),n.get(I).__currentAnisotropy=I.anisotropy}}}function tt(U,I){let W=!1;U.__webglInit===void 0&&(U.__webglInit=!0,I.addEventListener("dispose",C));let it=I.source,_t=d.get(it);_t===void 0&&(_t={},d.set(it,_t));let dt=D(I);if(dt!==U.__cacheKey){_t[dt]===void 0&&(_t[dt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,W=!0),_t[dt].usedTimes++;let Ht=_t[U.__cacheKey];Ht!==void 0&&(_t[U.__cacheKey].usedTimes--,Ht.usedTimes===0&&v(I)),U.__cacheKey=dt,U.__webglTexture=_t[dt].texture}return W}function j(U,I,W){return Math.floor(Math.floor(U/W)/I)}function ct(U,I,W,it){let dt=U.updateRanges;if(dt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,I.width,I.height,W,it,I.data);else{dt.sort((Lt,Wt)=>Lt.start-Wt.start);let Ht=0;for(let Lt=1;Lt<dt.length;Lt++){let Wt=dt[Ht],ce=dt[Lt],ie=Wt.start+Wt.count,Xt=j(ce.start,I.width,4),me=j(Wt.start,I.width,4);ce.start<=ie+1&&Xt===me&&j(ce.start+ce.count-1,I.width,4)===Xt?Wt.count=Math.max(Wt.count,ce.start+ce.count-Wt.start):(++Ht,dt[Ht]=ce)}dt.length=Ht+1;let At=i.getParameter(i.UNPACK_ROW_LENGTH),Rt=i.getParameter(i.UNPACK_SKIP_PIXELS),qt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,I.width);for(let Lt=0,Wt=dt.length;Lt<Wt;Lt++){let ce=dt[Lt],ie=Math.floor(ce.start/4),Xt=Math.ceil(ce.count/4),me=ie%I.width,ot=Math.floor(ie/I.width),G=Xt,st=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,me),i.pixelStorei(i.UNPACK_SKIP_ROWS,ot),e.texSubImage2D(i.TEXTURE_2D,0,me,ot,G,st,W,it,I.data)}U.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,At),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Rt),i.pixelStorei(i.UNPACK_SKIP_ROWS,qt)}}function nt(U,I,W){let it=i.TEXTURE_2D;(I.isDataArrayTexture||I.isCompressedArrayTexture)&&(it=i.TEXTURE_2D_ARRAY),I.isData3DTexture&&(it=i.TEXTURE_3D);let _t=tt(U,I),dt=I.source;e.bindTexture(it,U.__webglTexture,i.TEXTURE0+W);let Ht=n.get(dt);if(dt.version!==Ht.__version||_t===!0){e.activeTexture(i.TEXTURE0+W);let At=Ue.getPrimaries(Ue.workingColorSpace),Rt=I.colorSpace===As?null:Ue.getPrimaries(I.colorSpace),qt=I.colorSpace===As||At===Rt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,I.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,I.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,qt);let Lt=x(I.image,!1,s.maxTextureSize);Lt=ht(I,Lt);let Wt=r.convert(I.format,I.colorSpace),ce=r.convert(I.type),ie=w(I.internalFormat,Wt,ce,I.colorSpace,I.isVideoTexture);lt(it,I);let Xt,me=I.mipmaps,ot=I.isVideoTexture!==!0,G=Ht.__version===void 0||_t===!0,st=dt.dataReady,ut=y(I,Lt);if(I.isDepthTexture)ie=b(I.format===Go,I.type),G&&(ot?e.texStorage2D(i.TEXTURE_2D,1,ie,Lt.width,Lt.height):e.texImage2D(i.TEXTURE_2D,0,ie,Lt.width,Lt.height,0,Wt,ce,null));else if(I.isDataTexture)if(me.length>0){ot&&G&&e.texStorage2D(i.TEXTURE_2D,ut,ie,me[0].width,me[0].height);for(let et=0,xt=me.length;et<xt;et++)Xt=me[et],ot?st&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,Xt.width,Xt.height,Wt,ce,Xt.data):e.texImage2D(i.TEXTURE_2D,et,ie,Xt.width,Xt.height,0,Wt,ce,Xt.data);I.generateMipmaps=!1}else ot?(G&&e.texStorage2D(i.TEXTURE_2D,ut,ie,Lt.width,Lt.height),st&&ct(I,Lt,Wt,ce)):e.texImage2D(i.TEXTURE_2D,0,ie,Lt.width,Lt.height,0,Wt,ce,Lt.data);else if(I.isCompressedTexture)if(I.isCompressedArrayTexture){ot&&G&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ut,ie,me[0].width,me[0].height,Lt.depth);for(let et=0,xt=me.length;et<xt;et++)if(Xt=me[et],I.format!==jn)if(Wt!==null)if(ot){if(st)if(I.layerUpdates.size>0){let It=Ku(Xt.width,Xt.height,I.format,I.type);for(let Vt of I.layerUpdates){let Kt=Xt.data.subarray(Vt*It/Xt.data.BYTES_PER_ELEMENT,(Vt+1)*It/Xt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,Vt,Xt.width,Xt.height,1,Wt,Kt)}I.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,0,Xt.width,Xt.height,Lt.depth,Wt,Xt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,et,ie,Xt.width,Xt.height,Lt.depth,0,Xt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ot?st&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,0,Xt.width,Xt.height,Lt.depth,Wt,ce,Xt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,et,ie,Xt.width,Xt.height,Lt.depth,0,Wt,ce,Xt.data)}else{ot&&G&&e.texStorage2D(i.TEXTURE_2D,ut,ie,me[0].width,me[0].height);for(let et=0,xt=me.length;et<xt;et++)Xt=me[et],I.format!==jn?Wt!==null?ot?st&&e.compressedTexSubImage2D(i.TEXTURE_2D,et,0,0,Xt.width,Xt.height,Wt,Xt.data):e.compressedTexImage2D(i.TEXTURE_2D,et,ie,Xt.width,Xt.height,0,Xt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ot?st&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,Xt.width,Xt.height,Wt,ce,Xt.data):e.texImage2D(i.TEXTURE_2D,et,ie,Xt.width,Xt.height,0,Wt,ce,Xt.data)}else if(I.isDataArrayTexture)if(ot){if(G&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ut,ie,Lt.width,Lt.height,Lt.depth),st)if(I.layerUpdates.size>0){let et=Ku(Lt.width,Lt.height,I.format,I.type);for(let xt of I.layerUpdates){let It=Lt.data.subarray(xt*et/Lt.data.BYTES_PER_ELEMENT,(xt+1)*et/Lt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,xt,Lt.width,Lt.height,1,Wt,ce,It)}I.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Lt.width,Lt.height,Lt.depth,Wt,ce,Lt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,ie,Lt.width,Lt.height,Lt.depth,0,Wt,ce,Lt.data);else if(I.isData3DTexture)ot?(G&&e.texStorage3D(i.TEXTURE_3D,ut,ie,Lt.width,Lt.height,Lt.depth),st&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Lt.width,Lt.height,Lt.depth,Wt,ce,Lt.data)):e.texImage3D(i.TEXTURE_3D,0,ie,Lt.width,Lt.height,Lt.depth,0,Wt,ce,Lt.data);else if(I.isFramebufferTexture){if(G)if(ot)e.texStorage2D(i.TEXTURE_2D,ut,ie,Lt.width,Lt.height);else{let et=Lt.width,xt=Lt.height;for(let It=0;It<ut;It++)e.texImage2D(i.TEXTURE_2D,It,ie,et,xt,0,Wt,ce,null),et>>=1,xt>>=1}}else if(me.length>0){if(ot&&G){let et=mt(me[0]);e.texStorage2D(i.TEXTURE_2D,ut,ie,et.width,et.height)}for(let et=0,xt=me.length;et<xt;et++)Xt=me[et],ot?st&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,Wt,ce,Xt):e.texImage2D(i.TEXTURE_2D,et,ie,Wt,ce,Xt);I.generateMipmaps=!1}else if(ot){if(G){let et=mt(Lt);e.texStorage2D(i.TEXTURE_2D,ut,ie,et.width,et.height)}st&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Wt,ce,Lt)}else e.texImage2D(i.TEXTURE_2D,0,ie,Wt,ce,Lt);m(I)&&u(it),Ht.__version=dt.version,I.onUpdate&&I.onUpdate(I)}U.__version=I.version}function F(U,I,W){if(I.image.length!==6)return;let it=tt(U,I),_t=I.source;e.bindTexture(i.TEXTURE_CUBE_MAP,U.__webglTexture,i.TEXTURE0+W);let dt=n.get(_t);if(_t.version!==dt.__version||it===!0){e.activeTexture(i.TEXTURE0+W);let Ht=Ue.getPrimaries(Ue.workingColorSpace),At=I.colorSpace===As?null:Ue.getPrimaries(I.colorSpace),Rt=I.colorSpace===As||Ht===At?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,I.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,I.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Rt);let qt=I.isCompressedTexture||I.image[0].isCompressedTexture,Lt=I.image[0]&&I.image[0].isDataTexture,Wt=[];for(let xt=0;xt<6;xt++)!qt&&!Lt?Wt[xt]=x(I.image[xt],!0,s.maxCubemapSize):Wt[xt]=Lt?I.image[xt].image:I.image[xt],Wt[xt]=ht(I,Wt[xt]);let ce=Wt[0],ie=r.convert(I.format,I.colorSpace),Xt=r.convert(I.type),me=w(I.internalFormat,ie,Xt,I.colorSpace),ot=I.isVideoTexture!==!0,G=dt.__version===void 0||it===!0,st=_t.dataReady,ut=y(I,ce);lt(i.TEXTURE_CUBE_MAP,I);let et;if(qt){ot&&G&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ut,me,ce.width,ce.height);for(let xt=0;xt<6;xt++){et=Wt[xt].mipmaps;for(let It=0;It<et.length;It++){let Vt=et[It];I.format!==jn?ie!==null?ot?st&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,It,0,0,Vt.width,Vt.height,ie,Vt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,It,me,Vt.width,Vt.height,0,Vt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ot?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,It,0,0,Vt.width,Vt.height,ie,Xt,Vt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,It,me,Vt.width,Vt.height,0,ie,Xt,Vt.data)}}}else{if(et=I.mipmaps,ot&&G){et.length>0&&ut++;let xt=mt(Wt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ut,me,xt.width,xt.height)}for(let xt=0;xt<6;xt++)if(Lt){ot?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,Wt[xt].width,Wt[xt].height,ie,Xt,Wt[xt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,me,Wt[xt].width,Wt[xt].height,0,ie,Xt,Wt[xt].data);for(let It=0;It<et.length;It++){let Kt=et[It].image[xt].image;ot?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,It+1,0,0,Kt.width,Kt.height,ie,Xt,Kt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,It+1,me,Kt.width,Kt.height,0,ie,Xt,Kt.data)}}else{ot?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,ie,Xt,Wt[xt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,me,ie,Xt,Wt[xt]);for(let It=0;It<et.length;It++){let Vt=et[It];ot?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,It+1,0,0,ie,Xt,Vt.image[xt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,It+1,me,ie,Xt,Vt.image[xt])}}}m(I)&&u(i.TEXTURE_CUBE_MAP),dt.__version=_t.version,I.onUpdate&&I.onUpdate(I)}U.__version=I.version}function q(U,I,W,it,_t,dt){let Ht=r.convert(W.format,W.colorSpace),At=r.convert(W.type),Rt=w(W.internalFormat,Ht,At,W.colorSpace),qt=n.get(I),Lt=n.get(W);if(Lt.__renderTarget=I,!qt.__hasExternalTextures){let Wt=Math.max(1,I.width>>dt),ce=Math.max(1,I.height>>dt);_t===i.TEXTURE_3D||_t===i.TEXTURE_2D_ARRAY?e.texImage3D(_t,dt,Rt,Wt,ce,I.depth,0,Ht,At,null):e.texImage2D(_t,dt,Rt,Wt,ce,0,Ht,At,null)}e.bindFramebuffer(i.FRAMEBUFFER,U),H(I)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,it,_t,Lt.__webglTexture,0,Q(I)):(_t===i.TEXTURE_2D||_t>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&_t<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,it,_t,Lt.__webglTexture,dt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Z(U,I,W){if(i.bindRenderbuffer(i.RENDERBUFFER,U),I.depthBuffer){let it=I.depthTexture,_t=it&&it.isDepthTexture?it.type:null,dt=b(I.stencilBuffer,_t),Ht=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,At=Q(I);H(I)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,At,dt,I.width,I.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,At,dt,I.width,I.height):i.renderbufferStorage(i.RENDERBUFFER,dt,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ht,i.RENDERBUFFER,U)}else{let it=I.textures;for(let _t=0;_t<it.length;_t++){let dt=it[_t],Ht=r.convert(dt.format,dt.colorSpace),At=r.convert(dt.type),Rt=w(dt.internalFormat,Ht,At,dt.colorSpace),qt=Q(I);W&&H(I)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,qt,Rt,I.width,I.height):H(I)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,qt,Rt,I.width,I.height):i.renderbufferStorage(i.RENDERBUFFER,Rt,I.width,I.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function X(U,I){if(I&&I.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,U),!(I.depthTexture&&I.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let it=n.get(I.depthTexture);it.__renderTarget=I,(!it.__webglTexture||I.depthTexture.image.width!==I.width||I.depthTexture.image.height!==I.height)&&(I.depthTexture.image.width=I.width,I.depthTexture.image.height=I.height,I.depthTexture.needsUpdate=!0),R(I.depthTexture,0);let _t=it.__webglTexture,dt=Q(I);if(I.depthTexture.format===wo)H(I)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,_t,0,dt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,_t,0);else if(I.depthTexture.format===Go)H(I)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,_t,0,dt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,_t,0);else throw new Error("Unknown depthTexture format")}function at(U){let I=n.get(U),W=U.isWebGLCubeRenderTarget===!0;if(I.__boundDepthTexture!==U.depthTexture){let it=U.depthTexture;if(I.__depthDisposeCallback&&I.__depthDisposeCallback(),it){let _t=()=>{delete I.__boundDepthTexture,delete I.__depthDisposeCallback,it.removeEventListener("dispose",_t)};it.addEventListener("dispose",_t),I.__depthDisposeCallback=_t}I.__boundDepthTexture=it}if(U.depthTexture&&!I.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");let it=U.texture.mipmaps;it&&it.length>0?X(I.__webglFramebuffer[0],U):X(I.__webglFramebuffer,U)}else if(W){I.__webglDepthbuffer=[];for(let it=0;it<6;it++)if(e.bindFramebuffer(i.FRAMEBUFFER,I.__webglFramebuffer[it]),I.__webglDepthbuffer[it]===void 0)I.__webglDepthbuffer[it]=i.createRenderbuffer(),Z(I.__webglDepthbuffer[it],U,!1);else{let _t=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,dt=I.__webglDepthbuffer[it];i.bindRenderbuffer(i.RENDERBUFFER,dt),i.framebufferRenderbuffer(i.FRAMEBUFFER,_t,i.RENDERBUFFER,dt)}}else{let it=U.texture.mipmaps;if(it&&it.length>0?e.bindFramebuffer(i.FRAMEBUFFER,I.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,I.__webglFramebuffer),I.__webglDepthbuffer===void 0)I.__webglDepthbuffer=i.createRenderbuffer(),Z(I.__webglDepthbuffer,U,!1);else{let _t=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,dt=I.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,dt),i.framebufferRenderbuffer(i.FRAMEBUFFER,_t,i.RENDERBUFFER,dt)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Tt(U,I,W){let it=n.get(U);I!==void 0&&q(it.__webglFramebuffer,U,U.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&at(U)}function B(U){let I=U.texture,W=n.get(U),it=n.get(I);U.addEventListener("dispose",E);let _t=U.textures,dt=U.isWebGLCubeRenderTarget===!0,Ht=_t.length>1;if(Ht||(it.__webglTexture===void 0&&(it.__webglTexture=i.createTexture()),it.__version=I.version,o.memory.textures++),dt){W.__webglFramebuffer=[];for(let At=0;At<6;At++)if(I.mipmaps&&I.mipmaps.length>0){W.__webglFramebuffer[At]=[];for(let Rt=0;Rt<I.mipmaps.length;Rt++)W.__webglFramebuffer[At][Rt]=i.createFramebuffer()}else W.__webglFramebuffer[At]=i.createFramebuffer()}else{if(I.mipmaps&&I.mipmaps.length>0){W.__webglFramebuffer=[];for(let At=0;At<I.mipmaps.length;At++)W.__webglFramebuffer[At]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(Ht)for(let At=0,Rt=_t.length;At<Rt;At++){let qt=n.get(_t[At]);qt.__webglTexture===void 0&&(qt.__webglTexture=i.createTexture(),o.memory.textures++)}if(U.samples>0&&H(U)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let At=0;At<_t.length;At++){let Rt=_t[At];W.__webglColorRenderbuffer[At]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[At]);let qt=r.convert(Rt.format,Rt.colorSpace),Lt=r.convert(Rt.type),Wt=w(Rt.internalFormat,qt,Lt,Rt.colorSpace,U.isXRRenderTarget===!0),ce=Q(U);i.renderbufferStorageMultisample(i.RENDERBUFFER,ce,Wt,U.width,U.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.RENDERBUFFER,W.__webglColorRenderbuffer[At])}i.bindRenderbuffer(i.RENDERBUFFER,null),U.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),Z(W.__webglDepthRenderbuffer,U,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(dt){e.bindTexture(i.TEXTURE_CUBE_MAP,it.__webglTexture),lt(i.TEXTURE_CUBE_MAP,I);for(let At=0;At<6;At++)if(I.mipmaps&&I.mipmaps.length>0)for(let Rt=0;Rt<I.mipmaps.length;Rt++)q(W.__webglFramebuffer[At][Rt],U,I,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+At,Rt);else q(W.__webglFramebuffer[At],U,I,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0);m(I)&&u(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ht){for(let At=0,Rt=_t.length;At<Rt;At++){let qt=_t[At],Lt=n.get(qt),Wt=i.TEXTURE_2D;(U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(Wt=U.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Wt,Lt.__webglTexture),lt(Wt,qt),q(W.__webglFramebuffer,U,qt,i.COLOR_ATTACHMENT0+At,Wt,0),m(qt)&&u(Wt)}e.unbindTexture()}else{let At=i.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(At=U.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(At,it.__webglTexture),lt(At,I),I.mipmaps&&I.mipmaps.length>0)for(let Rt=0;Rt<I.mipmaps.length;Rt++)q(W.__webglFramebuffer[Rt],U,I,i.COLOR_ATTACHMENT0,At,Rt);else q(W.__webglFramebuffer,U,I,i.COLOR_ATTACHMENT0,At,0);m(I)&&u(At),e.unbindTexture()}U.depthBuffer&&at(U)}function Et(U){let I=U.textures;for(let W=0,it=I.length;W<it;W++){let _t=I[W];if(m(_t)){let dt=M(U),Ht=n.get(_t).__webglTexture;e.bindTexture(dt,Ht),u(dt),e.unbindTexture()}}}let Ct=[],Dt=[];function Y(U){if(U.samples>0){if(H(U)===!1){let I=U.textures,W=U.width,it=U.height,_t=i.COLOR_BUFFER_BIT,dt=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ht=n.get(U),At=I.length>1;if(At)for(let qt=0;qt<I.length;qt++)e.bindFramebuffer(i.FRAMEBUFFER,Ht.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+qt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Ht.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+qt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Ht.__webglMultisampledFramebuffer);let Rt=U.texture.mipmaps;Rt&&Rt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ht.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ht.__webglFramebuffer);for(let qt=0;qt<I.length;qt++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(_t|=i.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(_t|=i.STENCIL_BUFFER_BIT)),At){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ht.__webglColorRenderbuffer[qt]);let Lt=n.get(I[qt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Lt,0)}i.blitFramebuffer(0,0,W,it,0,0,W,it,_t,i.NEAREST),l===!0&&(Ct.length=0,Dt.length=0,Ct.push(i.COLOR_ATTACHMENT0+qt),U.depthBuffer&&U.resolveDepthBuffer===!1&&(Ct.push(dt),Dt.push(dt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Dt)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ct))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),At)for(let qt=0;qt<I.length;qt++){e.bindFramebuffer(i.FRAMEBUFFER,Ht.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+qt,i.RENDERBUFFER,Ht.__webglColorRenderbuffer[qt]);let Lt=n.get(I[qt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Ht.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+qt,i.TEXTURE_2D,Lt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ht.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.resolveDepthBuffer===!1&&l){let I=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[I])}}}function Q(U){return Math.min(s.maxSamples,U.samples)}function H(U){let I=n.get(U);return U.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&I.__useRenderToTexture!==!1}function K(U){let I=o.render.frame;f.get(U)!==I&&(f.set(U,I),U.update())}function ht(U,I){let W=U.colorSpace,it=U.format,_t=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||W!==Tr&&W!==As&&(Ue.getTransfer(W)===ze?(it!==jn||_t!==zi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),I}function mt(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(c.width=U.naturalWidth||U.width,c.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(c.width=U.displayWidth,c.height=U.displayHeight):(c.width=U.width,c.height=U.height),c}this.allocateTextureUnit=L,this.resetTextureUnits=S,this.setTexture2D=R,this.setTexture2DArray=T,this.setTexture3D=N,this.setTextureCube=z,this.rebindTextures=Tt,this.setupRenderTarget=B,this.updateRenderTargetMipmap=Et,this.updateMultisampleRenderTarget=Y,this.setupDepthRenderbuffer=at,this.setupFrameBufferTexture=q,this.useMultisampledRTT=H}function c_(i,t){function e(n,s=As){let r,o=Ue.getTransfer(s);if(n===zi)return i.UNSIGNED_BYTE;if(n===df)return i.UNSIGNED_SHORT_4_4_4_4;if(n===pf)return i.UNSIGNED_SHORT_5_5_5_1;if(n===zu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ku)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Bu)return i.BYTE;if(n===Ou)return i.SHORT;if(n===zo)return i.UNSIGNED_SHORT;if(n===uf)return i.INT;if(n===nr)return i.UNSIGNED_INT;if(n===ki)return i.FLOAT;if(n===ko)return i.HALF_FLOAT;if(n===Vu)return i.ALPHA;if(n===Gu)return i.RGB;if(n===jn)return i.RGBA;if(n===wo)return i.DEPTH_COMPONENT;if(n===Go)return i.DEPTH_STENCIL;if(n===mf)return i.RED;if(n===gf)return i.RED_INTEGER;if(n===Hu)return i.RG;if(n===xf)return i.RG_INTEGER;if(n===yf)return i.RGBA_INTEGER;if(n===fc||n===hc||n===uc||n===dc)if(o===ze)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===fc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===hc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===uc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===dc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===fc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===hc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===uc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===dc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===_f||n===vf||n===Mf||n===bf)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===_f)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===vf)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Mf)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===bf)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Sf||n===wf||n===Tf)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Sf||n===wf)return o===ze?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Tf)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Af||n===Ef||n===Cf||n===Rf||n===If||n===Pf||n===Lf||n===Df||n===Uf||n===Nf||n===Ff||n===Bf||n===Of||n===zf)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Af)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ef)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Cf)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Rf)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===If)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Pf)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Lf)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Df)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Uf)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Nf)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ff)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Bf)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Of)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===zf)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===kf||n===Vf||n===Gf)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===kf)return o===ze?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Vf)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Gf)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Hf||n===Wf||n===Xf||n===qf)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Hf)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Wf)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Xf)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===qf)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Vo?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var l_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,f_=`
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

}`,hd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new $a(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new fn({vertexShader:l_,fragmentShader:f_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new oe(new Ze(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ud=class extends bs{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,f=null,p=null,d=null,h=null,g=null,x=typeof XRWebGLBinding<"u",m=new hd,u={},M=e.getContextAttributes(),w=null,b=null,y=[],C=[],E=new Qt,P=null,v=new mn;v.viewport=new Le;let _=new mn;_.viewport=new Le;let A=[v,_],S=new Ql,L=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(nt){let F=y[nt];return F===void 0&&(F=new Io,y[nt]=F),F.getTargetRaySpace()},this.getControllerGrip=function(nt){let F=y[nt];return F===void 0&&(F=new Io,y[nt]=F),F.getGripSpace()},this.getHand=function(nt){let F=y[nt];return F===void 0&&(F=new Io,y[nt]=F),F.getHandSpace()};function R(nt){let F=C.indexOf(nt.inputSource);if(F===-1)return;let q=y[F];q!==void 0&&(q.update(nt.inputSource,nt.frame,c||o),q.dispatchEvent({type:nt.type,data:nt.inputSource}))}function T(){s.removeEventListener("select",R),s.removeEventListener("selectstart",R),s.removeEventListener("selectend",R),s.removeEventListener("squeeze",R),s.removeEventListener("squeezestart",R),s.removeEventListener("squeezeend",R),s.removeEventListener("end",T),s.removeEventListener("inputsourceschange",N);for(let nt=0;nt<y.length;nt++){let F=C[nt];F!==null&&(C[nt]=null,y[nt].disconnect(F))}L=null,D=null,m.reset();for(let nt in u)delete u[nt];t.setRenderTarget(w),h=null,d=null,p=null,s=null,b=null,ct.stop(),n.isPresenting=!1,t.setPixelRatio(P),t.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(nt){r=nt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(nt){a=nt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(nt){c=nt},this.getBaseLayer=function(){return d!==null?d:h},this.getBinding=function(){return p===null&&x&&(p=new XRWebGLBinding(s,e)),p},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(nt){if(s=nt,s!==null){if(w=t.getRenderTarget(),s.addEventListener("select",R),s.addEventListener("selectstart",R),s.addEventListener("selectend",R),s.addEventListener("squeeze",R),s.addEventListener("squeezestart",R),s.addEventListener("squeezeend",R),s.addEventListener("end",T),s.addEventListener("inputsourceschange",N),M.xrCompatible!==!0&&await e.makeXRCompatible(),P=t.getPixelRatio(),t.getSize(E),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let q=null,Z=null,X=null;M.depth&&(X=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,q=M.stencil?Go:wo,Z=M.stencil?Vo:nr);let at={colorFormat:e.RGBA8,depthFormat:X,scaleFactor:r};p=this.getBinding(),d=p.createProjectionLayer(at),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),b=new yi(d.textureWidth,d.textureHeight,{format:jn,type:zi,depthTexture:new Ja(d.textureWidth,d.textureHeight,Z,void 0,void 0,void 0,void 0,void 0,void 0,q),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let q={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};h=new XRWebGLLayer(s,e,q),s.updateRenderState({baseLayer:h}),t.setPixelRatio(1),t.setSize(h.framebufferWidth,h.framebufferHeight,!1),b=new yi(h.framebufferWidth,h.framebufferHeight,{format:jn,type:zi,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),ct.setContext(s),ct.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function N(nt){for(let F=0;F<nt.removed.length;F++){let q=nt.removed[F],Z=C.indexOf(q);Z>=0&&(C[Z]=null,y[Z].disconnect(q))}for(let F=0;F<nt.added.length;F++){let q=nt.added[F],Z=C.indexOf(q);if(Z===-1){for(let at=0;at<y.length;at++)if(at>=C.length){C.push(q),Z=at;break}else if(C[at]===null){C[at]=q,Z=at;break}if(Z===-1)break}let X=y[Z];X&&X.connect(q)}}let z=new $,O=new $;function k(nt,F,q){z.setFromMatrixPosition(F.matrixWorld),O.setFromMatrixPosition(q.matrixWorld);let Z=z.distanceTo(O),X=F.projectionMatrix.elements,at=q.projectionMatrix.elements,Tt=X[14]/(X[10]-1),B=X[14]/(X[10]+1),Et=(X[9]+1)/X[5],Ct=(X[9]-1)/X[5],Dt=(X[8]-1)/X[0],Y=(at[8]+1)/at[0],Q=Tt*Dt,H=Tt*Y,K=Z/(-Dt+Y),ht=K*-Dt;if(F.matrixWorld.decompose(nt.position,nt.quaternion,nt.scale),nt.translateX(ht),nt.translateZ(K),nt.matrixWorld.compose(nt.position,nt.quaternion,nt.scale),nt.matrixWorldInverse.copy(nt.matrixWorld).invert(),X[10]===-1)nt.projectionMatrix.copy(F.projectionMatrix),nt.projectionMatrixInverse.copy(F.projectionMatrixInverse);else{let mt=Tt+K,U=B+K,I=Q-ht,W=H+(Z-ht),it=Et*B/U*mt,_t=Ct*B/U*mt;nt.projectionMatrix.makePerspective(I,W,it,_t,mt,U),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert()}}function J(nt,F){F===null?nt.matrixWorld.copy(nt.matrix):nt.matrixWorld.multiplyMatrices(F.matrixWorld,nt.matrix),nt.matrixWorldInverse.copy(nt.matrixWorld).invert()}this.updateCamera=function(nt){if(s===null)return;let F=nt.near,q=nt.far;m.texture!==null&&(m.depthNear>0&&(F=m.depthNear),m.depthFar>0&&(q=m.depthFar)),S.near=_.near=v.near=F,S.far=_.far=v.far=q,(L!==S.near||D!==S.far)&&(s.updateRenderState({depthNear:S.near,depthFar:S.far}),L=S.near,D=S.far),S.layers.mask=nt.layers.mask|6,v.layers.mask=S.layers.mask&3,_.layers.mask=S.layers.mask&5;let Z=nt.parent,X=S.cameras;J(S,Z);for(let at=0;at<X.length;at++)J(X[at],Z);X.length===2?k(S,v,_):S.projectionMatrix.copy(v.projectionMatrix),lt(nt,S,Z)};function lt(nt,F,q){q===null?nt.matrix.copy(F.matrixWorld):(nt.matrix.copy(q.matrixWorld),nt.matrix.invert(),nt.matrix.multiply(F.matrixWorld)),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.updateMatrixWorld(!0),nt.projectionMatrix.copy(F.projectionMatrix),nt.projectionMatrixInverse.copy(F.projectionMatrixInverse),nt.isPerspectiveCamera&&(nt.fov=To*2*Math.atan(1/nt.projectionMatrix.elements[5]),nt.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(d===null&&h===null))return l},this.setFoveation=function(nt){l=nt,d!==null&&(d.fixedFoveation=nt),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=nt)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(S)},this.getCameraTexture=function(nt){return u[nt]};let tt=null;function j(nt,F){if(f=F.getViewerPose(c||o),g=F,f!==null){let q=f.views;h!==null&&(t.setRenderTargetFramebuffer(b,h.framebuffer),t.setRenderTarget(b));let Z=!1;q.length!==S.cameras.length&&(S.cameras.length=0,Z=!0);for(let B=0;B<q.length;B++){let Et=q[B],Ct=null;if(h!==null)Ct=h.getViewport(Et);else{let Y=p.getViewSubImage(d,Et);Ct=Y.viewport,B===0&&(t.setRenderTargetTextures(b,Y.colorTexture,Y.depthStencilTexture),t.setRenderTarget(b))}let Dt=A[B];Dt===void 0&&(Dt=new mn,Dt.layers.enable(B),Dt.viewport=new Le,A[B]=Dt),Dt.matrix.fromArray(Et.transform.matrix),Dt.matrix.decompose(Dt.position,Dt.quaternion,Dt.scale),Dt.projectionMatrix.fromArray(Et.projectionMatrix),Dt.projectionMatrixInverse.copy(Dt.projectionMatrix).invert(),Dt.viewport.set(Ct.x,Ct.y,Ct.width,Ct.height),B===0&&(S.matrix.copy(Dt.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),Z===!0&&S.cameras.push(Dt)}let X=s.enabledFeatures;if(X&&X.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){p=n.getBinding();let B=p.getDepthInformation(q[0]);B&&B.isValid&&B.texture&&m.init(B,s.renderState)}if(X&&X.includes("camera-access")&&x){t.state.unbindTexture(),p=n.getBinding();for(let B=0;B<q.length;B++){let Et=q[B].camera;if(Et){let Ct=u[Et];Ct||(Ct=new $a,u[Et]=Ct);let Dt=p.getCameraImage(Et);Ct.sourceTexture=Dt}}}}for(let q=0;q<y.length;q++){let Z=C[q],X=y[q];Z!==null&&X!==void 0&&X.update(Z,F,c||o)}tt&&tt(nt,F),F.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:F}),g=null}let ct=new j0;ct.setAnimationLoop(j),this.setAnimationLoop=function(nt){tt=nt},this.dispose=function(){}}},Nr=new Cn,h_=new ge;function u_(i,t){function e(m,u){m.matrixAutoUpdate===!0&&m.updateMatrix(),u.value.copy(m.matrix)}function n(m,u){u.color.getRGB(m.fogColor.value,Zu(i)),u.isFog?(m.fogNear.value=u.near,m.fogFar.value=u.far):u.isFogExp2&&(m.fogDensity.value=u.density)}function s(m,u,M,w,b){u.isMeshBasicMaterial||u.isMeshLambertMaterial?r(m,u):u.isMeshToonMaterial?(r(m,u),p(m,u)):u.isMeshPhongMaterial?(r(m,u),f(m,u)):u.isMeshStandardMaterial?(r(m,u),d(m,u),u.isMeshPhysicalMaterial&&h(m,u,b)):u.isMeshMatcapMaterial?(r(m,u),g(m,u)):u.isMeshDepthMaterial?r(m,u):u.isMeshDistanceMaterial?(r(m,u),x(m,u)):u.isMeshNormalMaterial?r(m,u):u.isLineBasicMaterial?(o(m,u),u.isLineDashedMaterial&&a(m,u)):u.isPointsMaterial?l(m,u,M,w):u.isSpriteMaterial?c(m,u):u.isShadowMaterial?(m.color.value.copy(u.color),m.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function r(m,u){m.opacity.value=u.opacity,u.color&&m.diffuse.value.copy(u.color),u.emissive&&m.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(m.map.value=u.map,e(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,e(u.alphaMap,m.alphaMapTransform)),u.bumpMap&&(m.bumpMap.value=u.bumpMap,e(u.bumpMap,m.bumpMapTransform),m.bumpScale.value=u.bumpScale,u.side===xn&&(m.bumpScale.value*=-1)),u.normalMap&&(m.normalMap.value=u.normalMap,e(u.normalMap,m.normalMapTransform),m.normalScale.value.copy(u.normalScale),u.side===xn&&m.normalScale.value.negate()),u.displacementMap&&(m.displacementMap.value=u.displacementMap,e(u.displacementMap,m.displacementMapTransform),m.displacementScale.value=u.displacementScale,m.displacementBias.value=u.displacementBias),u.emissiveMap&&(m.emissiveMap.value=u.emissiveMap,e(u.emissiveMap,m.emissiveMapTransform)),u.specularMap&&(m.specularMap.value=u.specularMap,e(u.specularMap,m.specularMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest);let M=t.get(u),w=M.envMap,b=M.envMapRotation;w&&(m.envMap.value=w,Nr.copy(b),Nr.x*=-1,Nr.y*=-1,Nr.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Nr.y*=-1,Nr.z*=-1),m.envMapRotation.value.setFromMatrix4(h_.makeRotationFromEuler(Nr)),m.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=u.reflectivity,m.ior.value=u.ior,m.refractionRatio.value=u.refractionRatio),u.lightMap&&(m.lightMap.value=u.lightMap,m.lightMapIntensity.value=u.lightMapIntensity,e(u.lightMap,m.lightMapTransform)),u.aoMap&&(m.aoMap.value=u.aoMap,m.aoMapIntensity.value=u.aoMapIntensity,e(u.aoMap,m.aoMapTransform))}function o(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,u.map&&(m.map.value=u.map,e(u.map,m.mapTransform))}function a(m,u){m.dashSize.value=u.dashSize,m.totalSize.value=u.dashSize+u.gapSize,m.scale.value=u.scale}function l(m,u,M,w){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.size.value=u.size*M,m.scale.value=w*.5,u.map&&(m.map.value=u.map,e(u.map,m.uvTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,e(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function c(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.rotation.value=u.rotation,u.map&&(m.map.value=u.map,e(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,e(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function f(m,u){m.specular.value.copy(u.specular),m.shininess.value=Math.max(u.shininess,1e-4)}function p(m,u){u.gradientMap&&(m.gradientMap.value=u.gradientMap)}function d(m,u){m.metalness.value=u.metalness,u.metalnessMap&&(m.metalnessMap.value=u.metalnessMap,e(u.metalnessMap,m.metalnessMapTransform)),m.roughness.value=u.roughness,u.roughnessMap&&(m.roughnessMap.value=u.roughnessMap,e(u.roughnessMap,m.roughnessMapTransform)),u.envMap&&(m.envMapIntensity.value=u.envMapIntensity)}function h(m,u,M){m.ior.value=u.ior,u.sheen>0&&(m.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),m.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(m.sheenColorMap.value=u.sheenColorMap,e(u.sheenColorMap,m.sheenColorMapTransform)),u.sheenRoughnessMap&&(m.sheenRoughnessMap.value=u.sheenRoughnessMap,e(u.sheenRoughnessMap,m.sheenRoughnessMapTransform))),u.clearcoat>0&&(m.clearcoat.value=u.clearcoat,m.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(m.clearcoatMap.value=u.clearcoatMap,e(u.clearcoatMap,m.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,e(u.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(m.clearcoatNormalMap.value=u.clearcoatNormalMap,e(u.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===xn&&m.clearcoatNormalScale.value.negate())),u.dispersion>0&&(m.dispersion.value=u.dispersion),u.iridescence>0&&(m.iridescence.value=u.iridescence,m.iridescenceIOR.value=u.iridescenceIOR,m.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(m.iridescenceMap.value=u.iridescenceMap,e(u.iridescenceMap,m.iridescenceMapTransform)),u.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=u.iridescenceThicknessMap,e(u.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),u.transmission>0&&(m.transmission.value=u.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),u.transmissionMap&&(m.transmissionMap.value=u.transmissionMap,e(u.transmissionMap,m.transmissionMapTransform)),m.thickness.value=u.thickness,u.thicknessMap&&(m.thicknessMap.value=u.thicknessMap,e(u.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=u.attenuationDistance,m.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(m.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(m.anisotropyMap.value=u.anisotropyMap,e(u.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=u.specularIntensity,m.specularColor.value.copy(u.specularColor),u.specularColorMap&&(m.specularColorMap.value=u.specularColorMap,e(u.specularColorMap,m.specularColorMapTransform)),u.specularIntensityMap&&(m.specularIntensityMap.value=u.specularIntensityMap,e(u.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,u){u.matcap&&(m.matcap.value=u.matcap)}function x(m,u){let M=t.get(u).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function d_(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,w){let b=w.program;n.uniformBlockBinding(M,b)}function c(M,w){let b=s[M.id];b===void 0&&(g(M),b=f(M),s[M.id]=b,M.addEventListener("dispose",m));let y=w.program;n.updateUBOMapping(M,y);let C=t.render.frame;r[M.id]!==C&&(d(M),r[M.id]=C)}function f(M){let w=p();M.__bindingPointIndex=w;let b=i.createBuffer(),y=M.__size,C=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,y,C),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,w,b),b}function p(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(M){let w=s[M.id],b=M.uniforms,y=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let C=0,E=b.length;C<E;C++){let P=Array.isArray(b[C])?b[C]:[b[C]];for(let v=0,_=P.length;v<_;v++){let A=P[v];if(h(A,C,v,y)===!0){let S=A.__offset,L=Array.isArray(A.value)?A.value:[A.value],D=0;for(let R=0;R<L.length;R++){let T=L[R],N=x(T);typeof T=="number"||typeof T=="boolean"?(A.__data[0]=T,i.bufferSubData(i.UNIFORM_BUFFER,S+D,A.__data)):T.isMatrix3?(A.__data[0]=T.elements[0],A.__data[1]=T.elements[1],A.__data[2]=T.elements[2],A.__data[3]=0,A.__data[4]=T.elements[3],A.__data[5]=T.elements[4],A.__data[6]=T.elements[5],A.__data[7]=0,A.__data[8]=T.elements[6],A.__data[9]=T.elements[7],A.__data[10]=T.elements[8],A.__data[11]=0):(T.toArray(A.__data,D),D+=N.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,S,A.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(M,w,b,y){let C=M.value,E=w+"_"+b;if(y[E]===void 0)return typeof C=="number"||typeof C=="boolean"?y[E]=C:y[E]=C.clone(),!0;{let P=y[E];if(typeof C=="number"||typeof C=="boolean"){if(P!==C)return y[E]=C,!0}else if(P.equals(C)===!1)return P.copy(C),!0}return!1}function g(M){let w=M.uniforms,b=0,y=16;for(let E=0,P=w.length;E<P;E++){let v=Array.isArray(w[E])?w[E]:[w[E]];for(let _=0,A=v.length;_<A;_++){let S=v[_],L=Array.isArray(S.value)?S.value:[S.value];for(let D=0,R=L.length;D<R;D++){let T=L[D],N=x(T),z=b%y,O=z%N.boundary,k=z+O;b+=O,k!==0&&y-k<N.storage&&(b+=y-k),S.__data=new Float32Array(N.storage/Float32Array.BYTES_PER_ELEMENT),S.__offset=b,b+=N.storage}}}let C=b%y;return C>0&&(b+=y-C),M.__size=b,M.__cache={},this}function x(M){let w={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(w.boundary=4,w.storage=4):M.isVector2?(w.boundary=8,w.storage=8):M.isVector3||M.isColor?(w.boundary=16,w.storage=12):M.isVector4?(w.boundary=16,w.storage=16):M.isMatrix3?(w.boundary=48,w.storage=48):M.isMatrix4?(w.boundary=64,w.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),w}function m(M){let w=M.target;w.removeEventListener("dispose",m);let b=o.indexOf(w.__bindingPointIndex);o.splice(b,1),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function u(){for(let M in s)i.deleteBuffer(s[M]);o=[],s={},r={}}return{bind:l,update:c,dispose:u}}var Kf=class{constructor(t={}){let{canvas:e=b0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let h;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");h=n.getContextAttributes().alpha}else h=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,u=null,M=[],w=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ts,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let b=this,y=!1;this._outputColorSpace=Be;let C=0,E=0,P=null,v=-1,_=null,A=new Le,S=new Le,L=null,D=new jt(0),R=0,T=e.width,N=e.height,z=1,O=null,k=null,J=new Le(0,0,T,N),lt=new Le(0,0,T,N),tt=!1,j=new Do,ct=!1,nt=!1,F=new ge,q=new $,Z=new Le,X={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},at=!1;function Tt(){return P===null?z:1}let B=n;function Et(V,rt){return e.getContext(V,rt)}try{let V={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:p};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",st,!1),e.addEventListener("webglcontextrestored",ut,!1),e.addEventListener("webglcontextcreationerror",et,!1),B===null){let rt="webgl2";if(B=Et(rt,V),B===null)throw Et(rt)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(V){throw console.error("THREE.WebGLRenderer: "+V.message),V}let Ct,Dt,Y,Q,H,K,ht,mt,U,I,W,it,_t,dt,Ht,At,Rt,qt,Lt,Wt,ce,ie,Xt,me;function ot(){Ct=new P3(B),Ct.init(),ie=new c_(B,Ct),Dt=new w3(B,Ct,t,ie),Y=new o_(B,Ct),Dt.reversedDepthBuffer&&d&&Y.buffers.depth.setReversed(!0),Q=new U3(B),H=new Yy,K=new a_(B,Ct,Y,H,Dt,ie,Q),ht=new A3(b),mt=new I3(b),U=new kg(B),Xt=new b3(B,U),I=new L3(B,U,Q,Xt),W=new F3(B,I,U,Q),Lt=new N3(B,Dt,K),At=new T3(H),it=new qy(b,ht,mt,Ct,Dt,Xt,At),_t=new u_(b,H),dt=new Jy,Ht=new e_(Ct),qt=new M3(b,ht,mt,Y,W,h,l),Rt=new s_(b,W,Dt),me=new d_(B,Q,Dt,Y),Wt=new S3(B,Ct,Q),ce=new D3(B,Ct,Q),Q.programs=it.programs,b.capabilities=Dt,b.extensions=Ct,b.properties=H,b.renderLists=dt,b.shadowMap=Rt,b.state=Y,b.info=Q}ot();let G=new ud(b,B);this.xr=G,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let V=Ct.get("WEBGL_lose_context");V&&V.loseContext()},this.forceContextRestore=function(){let V=Ct.get("WEBGL_lose_context");V&&V.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(V){V!==void 0&&(z=V,this.setSize(T,N,!1))},this.getSize=function(V){return V.set(T,N)},this.setSize=function(V,rt,yt=!0){if(G.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}T=V,N=rt,e.width=Math.floor(V*z),e.height=Math.floor(rt*z),yt===!0&&(e.style.width=V+"px",e.style.height=rt+"px"),this.setViewport(0,0,V,rt)},this.getDrawingBufferSize=function(V){return V.set(T*z,N*z).floor()},this.setDrawingBufferSize=function(V,rt,yt){T=V,N=rt,z=yt,e.width=Math.floor(V*yt),e.height=Math.floor(rt*yt),this.setViewport(0,0,V,rt)},this.getCurrentViewport=function(V){return V.copy(A)},this.getViewport=function(V){return V.copy(J)},this.setViewport=function(V,rt,yt,gt){V.isVector4?J.set(V.x,V.y,V.z,V.w):J.set(V,rt,yt,gt),Y.viewport(A.copy(J).multiplyScalar(z).round())},this.getScissor=function(V){return V.copy(lt)},this.setScissor=function(V,rt,yt,gt){V.isVector4?lt.set(V.x,V.y,V.z,V.w):lt.set(V,rt,yt,gt),Y.scissor(S.copy(lt).multiplyScalar(z).round())},this.getScissorTest=function(){return tt},this.setScissorTest=function(V){Y.setScissorTest(tt=V)},this.setOpaqueSort=function(V){O=V},this.setTransparentSort=function(V){k=V},this.getClearColor=function(V){return V.copy(qt.getClearColor())},this.setClearColor=function(){qt.setClearColor(...arguments)},this.getClearAlpha=function(){return qt.getClearAlpha()},this.setClearAlpha=function(){qt.setClearAlpha(...arguments)},this.clear=function(V=!0,rt=!0,yt=!0){let gt=0;if(V){let ft=!1;if(P!==null){let Ut=P.texture.format;ft=Ut===yf||Ut===xf||Ut===gf}if(ft){let Ut=P.texture.type,$t=Ut===zi||Ut===nr||Ut===zo||Ut===Vo||Ut===df||Ut===pf,re=qt.getClearColor(),ee=qt.getClearAlpha(),ue=re.r,pe=re.g,he=re.b;$t?(g[0]=ue,g[1]=pe,g[2]=he,g[3]=ee,B.clearBufferuiv(B.COLOR,0,g)):(x[0]=ue,x[1]=pe,x[2]=he,x[3]=ee,B.clearBufferiv(B.COLOR,0,x))}else gt|=B.COLOR_BUFFER_BIT}rt&&(gt|=B.DEPTH_BUFFER_BIT),yt&&(gt|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B.clear(gt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",st,!1),e.removeEventListener("webglcontextrestored",ut,!1),e.removeEventListener("webglcontextcreationerror",et,!1),qt.dispose(),dt.dispose(),Ht.dispose(),H.dispose(),ht.dispose(),mt.dispose(),W.dispose(),Xt.dispose(),me.dispose(),it.dispose(),G.dispose(),G.removeEventListener("sessionstart",Gt),G.removeEventListener("sessionend",Ot),St.stop()};function st(V){V.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),y=!0}function ut(){console.log("THREE.WebGLRenderer: Context Restored."),y=!1;let V=Q.autoReset,rt=Rt.enabled,yt=Rt.autoUpdate,gt=Rt.needsUpdate,ft=Rt.type;ot(),Q.autoReset=V,Rt.enabled=rt,Rt.autoUpdate=yt,Rt.needsUpdate=gt,Rt.type=ft}function et(V){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",V.statusMessage)}function xt(V){let rt=V.target;rt.removeEventListener("dispose",xt),It(rt)}function It(V){Vt(V),H.remove(V)}function Vt(V){let rt=H.get(V).programs;rt!==void 0&&(rt.forEach(function(yt){it.releaseProgram(yt)}),V.isShaderMaterial&&it.releaseShaderCache(V))}this.renderBufferDirect=function(V,rt,yt,gt,ft,Ut){rt===null&&(rt=X);let $t=ft.isMesh&&ft.matrixWorld.determinant()<0,re=Jt(V,rt,yt,gt,ft);Y.setMaterial(gt,$t);let ee=yt.index,ue=1;if(gt.wireframe===!0){if(ee=I.getWireframeAttribute(yt),ee===void 0)return;ue=2}let pe=yt.drawRange,he=yt.attributes.position,be=pe.start*ue,Ie=(pe.start+pe.count)*ue;Ut!==null&&(be=Math.max(be,Ut.start*ue),Ie=Math.min(Ie,(Ut.start+Ut.count)*ue)),ee!==null?(be=Math.max(be,0),Ie=Math.min(Ie,ee.count)):he!=null&&(be=Math.max(be,0),Ie=Math.min(Ie,he.count));let Pe=Ie-be;if(Pe<0||Pe===1/0)return;Xt.setup(ft,gt,re,yt,ee);let Zt,fe=Wt;if(ee!==null&&(Zt=U.get(ee),fe=ce,fe.setIndex(Zt)),ft.isMesh)gt.wireframe===!0?(Y.setLineWidth(gt.wireframeLinewidth*Tt()),fe.setMode(B.LINES)):fe.setMode(B.TRIANGLES);else if(ft.isLine){let se=gt.linewidth;se===void 0&&(se=1),Y.setLineWidth(se*Tt()),ft.isLineSegments?fe.setMode(B.LINES):ft.isLineLoop?fe.setMode(B.LINE_LOOP):fe.setMode(B.LINE_STRIP)}else ft.isPoints?fe.setMode(B.POINTS):ft.isSprite&&fe.setMode(B.TRIANGLES);if(ft.isBatchedMesh)if(ft._multiDrawInstances!==null)Eo("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),fe.renderMultiDrawInstances(ft._multiDrawStarts,ft._multiDrawCounts,ft._multiDrawCount,ft._multiDrawInstances);else if(Ct.get("WEBGL_multi_draw"))fe.renderMultiDraw(ft._multiDrawStarts,ft._multiDrawCounts,ft._multiDrawCount);else{let se=ft._multiDrawStarts,Re=ft._multiDrawCounts,de=ft._multiDrawCount,Ye=ee?U.get(ee).bytesPerElement:1,an=H.get(gt).currentProgram.getUniforms();for(let Qe=0;Qe<de;Qe++)an.setValue(B,"_gl_DrawID",Qe),fe.render(se[Qe]/Ye,Re[Qe])}else if(ft.isInstancedMesh)fe.renderInstances(be,Pe,ft.count);else if(yt.isInstancedBufferGeometry){let se=yt._maxInstanceCount!==void 0?yt._maxInstanceCount:1/0,Re=Math.min(yt.instanceCount,se);fe.renderInstances(be,Pe,Re)}else fe.render(be,Pe)};function Kt(V,rt,yt){V.transparent===!0&&V.side===ye&&V.forceSinglePass===!1?(V.side=xn,V.needsUpdate=!0,zt(V,rt,yt),V.side=Ms,V.needsUpdate=!0,zt(V,rt,yt),V.side=ye):zt(V,rt,yt)}this.compile=function(V,rt,yt=null){yt===null&&(yt=V),u=Ht.get(yt),u.init(rt),w.push(u),yt.traverseVisible(function(ft){ft.isLight&&ft.layers.test(rt.layers)&&(u.pushLight(ft),ft.castShadow&&u.pushShadow(ft))}),V!==yt&&V.traverseVisible(function(ft){ft.isLight&&ft.layers.test(rt.layers)&&(u.pushLight(ft),ft.castShadow&&u.pushShadow(ft))}),u.setupLights();let gt=new Set;return V.traverse(function(ft){if(!(ft.isMesh||ft.isPoints||ft.isLine||ft.isSprite))return;let Ut=ft.material;if(Ut)if(Array.isArray(Ut))for(let $t=0;$t<Ut.length;$t++){let re=Ut[$t];Kt(re,yt,ft),gt.add(re)}else Kt(Ut,yt,ft),gt.add(Ut)}),u=w.pop(),gt},this.compileAsync=function(V,rt,yt=null){let gt=this.compile(V,rt,yt);return new Promise(ft=>{function Ut(){if(gt.forEach(function($t){H.get($t).currentProgram.isReady()&&gt.delete($t)}),gt.size===0){ft(V);return}setTimeout(Ut,10)}Ct.get("KHR_parallel_shader_compile")!==null?Ut():setTimeout(Ut,10)})};let vt=null;function Yt(V){vt&&vt(V)}function Gt(){St.stop()}function Ot(){St.start()}let St=new j0;St.setAnimationLoop(Yt),typeof self<"u"&&St.setContext(self),this.setAnimationLoop=function(V){vt=V,G.setAnimationLoop(V),V===null?St.stop():St.start()},G.addEventListener("sessionstart",Gt),G.addEventListener("sessionend",Ot),this.render=function(V,rt){if(rt!==void 0&&rt.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(y===!0)return;if(V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),rt.parent===null&&rt.matrixWorldAutoUpdate===!0&&rt.updateMatrixWorld(),G.enabled===!0&&G.isPresenting===!0&&(G.cameraAutoUpdate===!0&&G.updateCamera(rt),rt=G.getCamera()),V.isScene===!0&&V.onBeforeRender(b,V,rt,P),u=Ht.get(V,w.length),u.init(rt),w.push(u),F.multiplyMatrices(rt.projectionMatrix,rt.matrixWorldInverse),j.setFromProjectionMatrix(F,Oi,rt.reversedDepth),nt=this.localClippingEnabled,ct=At.init(this.clippingPlanes,nt),m=dt.get(V,M.length),m.init(),M.push(m),G.enabled===!0&&G.isPresenting===!0){let Ut=b.xr.getDepthSensingMesh();Ut!==null&&bt(Ut,rt,-1/0,b.sortObjects)}bt(V,rt,0,b.sortObjects),m.finish(),b.sortObjects===!0&&m.sort(O,k),at=G.enabled===!1||G.isPresenting===!1||G.hasDepthSensing()===!1,at&&qt.addToRenderList(m,V),this.info.render.frame++,ct===!0&&At.beginShadows();let yt=u.state.shadowsArray;Rt.render(yt,V,rt),ct===!0&&At.endShadows(),this.info.autoReset===!0&&this.info.reset();let gt=m.opaque,ft=m.transmissive;if(u.setupLights(),rt.isArrayCamera){let Ut=rt.cameras;if(ft.length>0)for(let $t=0,re=Ut.length;$t<re;$t++){let ee=Ut[$t];pt(gt,ft,V,ee)}at&&qt.render(V);for(let $t=0,re=Ut.length;$t<re;$t++){let ee=Ut[$t];Nt(m,V,ee,ee.viewport)}}else ft.length>0&&pt(gt,ft,V,rt),at&&qt.render(V),Nt(m,V,rt);P!==null&&E===0&&(K.updateMultisampleRenderTarget(P),K.updateRenderTargetMipmap(P)),V.isScene===!0&&V.onAfterRender(b,V,rt),Xt.resetDefaultState(),v=-1,_=null,w.pop(),w.length>0?(u=w[w.length-1],ct===!0&&At.setGlobalState(b.clippingPlanes,u.state.camera)):u=null,M.pop(),M.length>0?m=M[M.length-1]:m=null};function bt(V,rt,yt,gt){if(V.visible===!1)return;if(V.layers.test(rt.layers)){if(V.isGroup)yt=V.renderOrder;else if(V.isLOD)V.autoUpdate===!0&&V.update(rt);else if(V.isLight)u.pushLight(V),V.castShadow&&u.pushShadow(V);else if(V.isSprite){if(!V.frustumCulled||j.intersectsSprite(V)){gt&&Z.setFromMatrixPosition(V.matrixWorld).applyMatrix4(F);let $t=W.update(V),re=V.material;re.visible&&m.push(V,$t,re,yt,Z.z,null)}}else if((V.isMesh||V.isLine||V.isPoints)&&(!V.frustumCulled||j.intersectsObject(V))){let $t=W.update(V),re=V.material;if(gt&&(V.boundingSphere!==void 0?(V.boundingSphere===null&&V.computeBoundingSphere(),Z.copy(V.boundingSphere.center)):($t.boundingSphere===null&&$t.computeBoundingSphere(),Z.copy($t.boundingSphere.center)),Z.applyMatrix4(V.matrixWorld).applyMatrix4(F)),Array.isArray(re)){let ee=$t.groups;for(let ue=0,pe=ee.length;ue<pe;ue++){let he=ee[ue],be=re[he.materialIndex];be&&be.visible&&m.push(V,$t,be,yt,Z.z,he)}}else re.visible&&m.push(V,$t,re,yt,Z.z,null)}}let Ut=V.children;for(let $t=0,re=Ut.length;$t<re;$t++)bt(Ut[$t],rt,yt,gt)}function Nt(V,rt,yt,gt){let ft=V.opaque,Ut=V.transmissive,$t=V.transparent;u.setupLightsView(yt),ct===!0&&At.setGlobalState(b.clippingPlanes,yt),gt&&Y.viewport(A.copy(gt)),ft.length>0&&Mt(ft,rt,yt),Ut.length>0&&Mt(Ut,rt,yt),$t.length>0&&Mt($t,rt,yt),Y.buffers.depth.setTest(!0),Y.buffers.depth.setMask(!0),Y.buffers.color.setMask(!0),Y.setPolygonOffset(!1)}function pt(V,rt,yt,gt){if((yt.isScene===!0?yt.overrideMaterial:null)!==null)return;u.state.transmissionRenderTarget[gt.id]===void 0&&(u.state.transmissionRenderTarget[gt.id]=new yi(1,1,{generateMipmaps:!0,type:Ct.has("EXT_color_buffer_half_float")||Ct.has("EXT_color_buffer_float")?ko:zi,minFilter:bi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ue.workingColorSpace}));let Ut=u.state.transmissionRenderTarget[gt.id],$t=gt.viewport||A;Ut.setSize($t.z*b.transmissionResolutionScale,$t.w*b.transmissionResolutionScale);let re=b.getRenderTarget(),ee=b.getActiveCubeFace(),ue=b.getActiveMipmapLevel();b.setRenderTarget(Ut),b.getClearColor(D),R=b.getClearAlpha(),R<1&&b.setClearColor(16777215,.5),b.clear(),at&&qt.render(yt);let pe=b.toneMapping;b.toneMapping=Ts;let he=gt.viewport;if(gt.viewport!==void 0&&(gt.viewport=void 0),u.setupLightsView(gt),ct===!0&&At.setGlobalState(b.clippingPlanes,gt),Mt(V,yt,gt),K.updateMultisampleRenderTarget(Ut),K.updateRenderTargetMipmap(Ut),Ct.has("WEBGL_multisampled_render_to_texture")===!1){let be=!1;for(let Ie=0,Pe=rt.length;Ie<Pe;Ie++){let Zt=rt[Ie],fe=Zt.object,se=Zt.geometry,Re=Zt.material,de=Zt.group;if(Re.side===ye&&fe.layers.test(gt.layers)){let Ye=Re.side;Re.side=xn,Re.needsUpdate=!0,kt(fe,yt,gt,se,Re,de),Re.side=Ye,Re.needsUpdate=!0,be=!0}}be===!0&&(K.updateMultisampleRenderTarget(Ut),K.updateRenderTargetMipmap(Ut))}b.setRenderTarget(re,ee,ue),b.setClearColor(D,R),he!==void 0&&(gt.viewport=he),b.toneMapping=pe}function Mt(V,rt,yt){let gt=rt.isScene===!0?rt.overrideMaterial:null;for(let ft=0,Ut=V.length;ft<Ut;ft++){let $t=V[ft],re=$t.object,ee=$t.geometry,ue=$t.group,pe=$t.material;pe.allowOverride===!0&&gt!==null&&(pe=gt),re.layers.test(yt.layers)&&kt(re,rt,yt,ee,pe,ue)}}function kt(V,rt,yt,gt,ft,Ut){V.onBeforeRender(b,rt,yt,gt,ft,Ut),V.modelViewMatrix.multiplyMatrices(yt.matrixWorldInverse,V.matrixWorld),V.normalMatrix.getNormalMatrix(V.modelViewMatrix),ft.onBeforeRender(b,rt,yt,gt,V,Ut),ft.transparent===!0&&ft.side===ye&&ft.forceSinglePass===!1?(ft.side=xn,ft.needsUpdate=!0,b.renderBufferDirect(yt,rt,gt,ft,V,Ut),ft.side=Ms,ft.needsUpdate=!0,b.renderBufferDirect(yt,rt,gt,ft,V,Ut),ft.side=ye):b.renderBufferDirect(yt,rt,gt,ft,V,Ut),V.onAfterRender(b,rt,yt,gt,ft,Ut)}function zt(V,rt,yt){rt.isScene!==!0&&(rt=X);let gt=H.get(V),ft=u.state.lights,Ut=u.state.shadowsArray,$t=ft.state.version,re=it.getParameters(V,ft.state,Ut,rt,yt),ee=it.getProgramCacheKey(re),ue=gt.programs;gt.environment=V.isMeshStandardMaterial?rt.environment:null,gt.fog=rt.fog,gt.envMap=(V.isMeshStandardMaterial?mt:ht).get(V.envMap||gt.environment),gt.envMapRotation=gt.environment!==null&&V.envMap===null?rt.environmentRotation:V.envMapRotation,ue===void 0&&(V.addEventListener("dispose",xt),ue=new Map,gt.programs=ue);let pe=ue.get(ee);if(pe!==void 0){if(gt.currentProgram===pe&&gt.lightsStateVersion===$t)return Pt(V,re),pe}else re.uniforms=it.getUniforms(V),V.onBeforeCompile(re,b),pe=it.acquireProgram(re,ee),ue.set(ee,pe),gt.uniforms=re.uniforms;let he=gt.uniforms;return(!V.isShaderMaterial&&!V.isRawShaderMaterial||V.clipping===!0)&&(he.clippingPlanes=At.uniform),Pt(V,re),gt.needsLights=Ft(V),gt.lightsStateVersion=$t,gt.needsLights&&(he.ambientLightColor.value=ft.state.ambient,he.lightProbe.value=ft.state.probe,he.directionalLights.value=ft.state.directional,he.directionalLightShadows.value=ft.state.directionalShadow,he.spotLights.value=ft.state.spot,he.spotLightShadows.value=ft.state.spotShadow,he.rectAreaLights.value=ft.state.rectArea,he.ltc_1.value=ft.state.rectAreaLTC1,he.ltc_2.value=ft.state.rectAreaLTC2,he.pointLights.value=ft.state.point,he.pointLightShadows.value=ft.state.pointShadow,he.hemisphereLights.value=ft.state.hemi,he.directionalShadowMap.value=ft.state.directionalShadowMap,he.directionalShadowMatrix.value=ft.state.directionalShadowMatrix,he.spotShadowMap.value=ft.state.spotShadowMap,he.spotLightMatrix.value=ft.state.spotLightMatrix,he.spotLightMap.value=ft.state.spotLightMap,he.pointShadowMap.value=ft.state.pointShadowMap,he.pointShadowMatrix.value=ft.state.pointShadowMatrix),gt.currentProgram=pe,gt.uniformsList=null,pe}function Bt(V){if(V.uniformsList===null){let rt=V.currentProgram.getUniforms();V.uniformsList=Xo.seqWithValue(rt.seq,V.uniforms)}return V.uniformsList}function Pt(V,rt){let yt=H.get(V);yt.outputColorSpace=rt.outputColorSpace,yt.batching=rt.batching,yt.batchingColor=rt.batchingColor,yt.instancing=rt.instancing,yt.instancingColor=rt.instancingColor,yt.instancingMorph=rt.instancingMorph,yt.skinning=rt.skinning,yt.morphTargets=rt.morphTargets,yt.morphNormals=rt.morphNormals,yt.morphColors=rt.morphColors,yt.morphTargetsCount=rt.morphTargetsCount,yt.numClippingPlanes=rt.numClippingPlanes,yt.numIntersection=rt.numClipIntersection,yt.vertexAlphas=rt.vertexAlphas,yt.vertexTangents=rt.vertexTangents,yt.toneMapping=rt.toneMapping}function Jt(V,rt,yt,gt,ft){rt.isScene!==!0&&(rt=X),K.resetTextureUnits();let Ut=rt.fog,$t=gt.isMeshStandardMaterial?rt.environment:null,re=P===null?b.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:Tr,ee=(gt.isMeshStandardMaterial?mt:ht).get(gt.envMap||$t),ue=gt.vertexColors===!0&&!!yt.attributes.color&&yt.attributes.color.itemSize===4,pe=!!yt.attributes.tangent&&(!!gt.normalMap||gt.anisotropy>0),he=!!yt.morphAttributes.position,be=!!yt.morphAttributes.normal,Ie=!!yt.morphAttributes.color,Pe=Ts;gt.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(Pe=b.toneMapping);let Zt=yt.morphAttributes.position||yt.morphAttributes.normal||yt.morphAttributes.color,fe=Zt!==void 0?Zt.length:0,se=H.get(gt),Re=u.state.lights;if(ct===!0&&(nt===!0||V!==_)){let vn=V===_&&gt.id===v;At.setState(gt,V,vn)}let de=!1;gt.version===se.__version?(se.needsLights&&se.lightsStateVersion!==Re.state.version||se.outputColorSpace!==re||ft.isBatchedMesh&&se.batching===!1||!ft.isBatchedMesh&&se.batching===!0||ft.isBatchedMesh&&se.batchingColor===!0&&ft.colorTexture===null||ft.isBatchedMesh&&se.batchingColor===!1&&ft.colorTexture!==null||ft.isInstancedMesh&&se.instancing===!1||!ft.isInstancedMesh&&se.instancing===!0||ft.isSkinnedMesh&&se.skinning===!1||!ft.isSkinnedMesh&&se.skinning===!0||ft.isInstancedMesh&&se.instancingColor===!0&&ft.instanceColor===null||ft.isInstancedMesh&&se.instancingColor===!1&&ft.instanceColor!==null||ft.isInstancedMesh&&se.instancingMorph===!0&&ft.morphTexture===null||ft.isInstancedMesh&&se.instancingMorph===!1&&ft.morphTexture!==null||se.envMap!==ee||gt.fog===!0&&se.fog!==Ut||se.numClippingPlanes!==void 0&&(se.numClippingPlanes!==At.numPlanes||se.numIntersection!==At.numIntersection)||se.vertexAlphas!==ue||se.vertexTangents!==pe||se.morphTargets!==he||se.morphNormals!==be||se.morphColors!==Ie||se.toneMapping!==Pe||se.morphTargetsCount!==fe)&&(de=!0):(de=!0,se.__version=gt.version);let Ye=se.currentProgram;de===!0&&(Ye=zt(gt,rt,ft));let an=!1,Qe=!1,es=!1,Ge=Ye.getUniforms(),oi=se.uniforms;if(Y.useProgram(Ye.program)&&(an=!0,Qe=!0,es=!0),gt.id!==v&&(v=gt.id,Qe=!0),an||_!==V){Y.buffers.depth.getReversed()&&V.reversedDepth!==!0&&(V._reversedDepth=!0,V.updateProjectionMatrix()),Ge.setValue(B,"projectionMatrix",V.projectionMatrix),Ge.setValue(B,"viewMatrix",V.matrixWorldInverse);let qn=Ge.map.cameraPosition;qn!==void 0&&qn.setValue(B,q.setFromMatrixPosition(V.matrixWorld)),Dt.logarithmicDepthBuffer&&Ge.setValue(B,"logDepthBufFC",2/(Math.log(V.far+1)/Math.LN2)),(gt.isMeshPhongMaterial||gt.isMeshToonMaterial||gt.isMeshLambertMaterial||gt.isMeshBasicMaterial||gt.isMeshStandardMaterial||gt.isShaderMaterial)&&Ge.setValue(B,"isOrthographic",V.isOrthographicCamera===!0),_!==V&&(_=V,Qe=!0,es=!0)}if(ft.isSkinnedMesh){Ge.setOptional(B,ft,"bindMatrix"),Ge.setOptional(B,ft,"bindMatrixInverse");let vn=ft.skeleton;vn&&(vn.boneTexture===null&&vn.computeBoneTexture(),Ge.setValue(B,"boneTexture",vn.boneTexture,K))}ft.isBatchedMesh&&(Ge.setOptional(B,ft,"batchingTexture"),Ge.setValue(B,"batchingTexture",ft._matricesTexture,K),Ge.setOptional(B,ft,"batchingIdTexture"),Ge.setValue(B,"batchingIdTexture",ft._indirectTexture,K),Ge.setOptional(B,ft,"batchingColorTexture"),ft._colorsTexture!==null&&Ge.setValue(B,"batchingColorTexture",ft._colorsTexture,K));let kn=yt.morphAttributes;if((kn.position!==void 0||kn.normal!==void 0||kn.color!==void 0)&&Lt.update(ft,yt,Ye),(Qe||se.receiveShadow!==ft.receiveShadow)&&(se.receiveShadow=ft.receiveShadow,Ge.setValue(B,"receiveShadow",ft.receiveShadow)),gt.isMeshGouraudMaterial&&gt.envMap!==null&&(oi.envMap.value=ee,oi.flipEnvMap.value=ee.isCubeTexture&&ee.isRenderTargetTexture===!1?-1:1),gt.isMeshStandardMaterial&&gt.envMap===null&&rt.environment!==null&&(oi.envMapIntensity.value=rt.environmentIntensity),Qe&&(Ge.setValue(B,"toneMappingExposure",b.toneMappingExposure),se.needsLights&&Me(oi,es),Ut&&gt.fog===!0&&_t.refreshFogUniforms(oi,Ut),_t.refreshMaterialUniforms(oi,gt,z,N,u.state.transmissionRenderTarget[V.id]),Xo.upload(B,Bt(se),oi,K)),gt.isShaderMaterial&&gt.uniformsNeedUpdate===!0&&(Xo.upload(B,Bt(se),oi,K),gt.uniformsNeedUpdate=!1),gt.isSpriteMaterial&&Ge.setValue(B,"center",ft.center),Ge.setValue(B,"modelViewMatrix",ft.modelViewMatrix),Ge.setValue(B,"normalMatrix",ft.normalMatrix),Ge.setValue(B,"modelMatrix",ft.matrixWorld),gt.isShaderMaterial||gt.isRawShaderMaterial){let vn=gt.uniformsGroups;for(let qn=0,Jh=vn.length;qn<Jh;qn++){let xr=vn[qn];me.update(xr,Ye),me.bind(xr,Ye)}}return Ye}function Me(V,rt){V.ambientLightColor.needsUpdate=rt,V.lightProbe.needsUpdate=rt,V.directionalLights.needsUpdate=rt,V.directionalLightShadows.needsUpdate=rt,V.pointLights.needsUpdate=rt,V.pointLightShadows.needsUpdate=rt,V.spotLights.needsUpdate=rt,V.spotLightShadows.needsUpdate=rt,V.rectAreaLights.needsUpdate=rt,V.hemisphereLights.needsUpdate=rt}function Ft(V){return V.isMeshLambertMaterial||V.isMeshToonMaterial||V.isMeshPhongMaterial||V.isMeshStandardMaterial||V.isShadowMaterial||V.isShaderMaterial&&V.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(V,rt,yt){let gt=H.get(V);gt.__autoAllocateDepthBuffer=V.resolveDepthBuffer===!1,gt.__autoAllocateDepthBuffer===!1&&(gt.__useRenderToTexture=!1),H.get(V.texture).__webglTexture=rt,H.get(V.depthTexture).__webglTexture=gt.__autoAllocateDepthBuffer?void 0:yt,gt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(V,rt){let yt=H.get(V);yt.__webglFramebuffer=rt,yt.__useDefaultFramebuffer=rt===void 0};let ae=B.createFramebuffer();this.setRenderTarget=function(V,rt=0,yt=0){P=V,C=rt,E=yt;let gt=!0,ft=null,Ut=!1,$t=!1;if(V){let ee=H.get(V);if(ee.__useDefaultFramebuffer!==void 0)Y.bindFramebuffer(B.FRAMEBUFFER,null),gt=!1;else if(ee.__webglFramebuffer===void 0)K.setupRenderTarget(V);else if(ee.__hasExternalTextures)K.rebindTextures(V,H.get(V.texture).__webglTexture,H.get(V.depthTexture).__webglTexture);else if(V.depthBuffer){let he=V.depthTexture;if(ee.__boundDepthTexture!==he){if(he!==null&&H.has(he)&&(V.width!==he.image.width||V.height!==he.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");K.setupDepthRenderbuffer(V)}}let ue=V.texture;(ue.isData3DTexture||ue.isDataArrayTexture||ue.isCompressedArrayTexture)&&($t=!0);let pe=H.get(V).__webglFramebuffer;V.isWebGLCubeRenderTarget?(Array.isArray(pe[rt])?ft=pe[rt][yt]:ft=pe[rt],Ut=!0):V.samples>0&&K.useMultisampledRTT(V)===!1?ft=H.get(V).__webglMultisampledFramebuffer:Array.isArray(pe)?ft=pe[yt]:ft=pe,A.copy(V.viewport),S.copy(V.scissor),L=V.scissorTest}else A.copy(J).multiplyScalar(z).floor(),S.copy(lt).multiplyScalar(z).floor(),L=tt;if(yt!==0&&(ft=ae),Y.bindFramebuffer(B.FRAMEBUFFER,ft)&&gt&&Y.drawBuffers(V,ft),Y.viewport(A),Y.scissor(S),Y.setScissorTest(L),Ut){let ee=H.get(V.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+rt,ee.__webglTexture,yt)}else if($t){let ee=rt;for(let ue=0;ue<V.textures.length;ue++){let pe=H.get(V.textures[ue]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+ue,pe.__webglTexture,yt,ee)}}else if(V!==null&&yt!==0){let ee=H.get(V.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,ee.__webglTexture,yt)}v=-1},this.readRenderTargetPixels=function(V,rt,yt,gt,ft,Ut,$t,re=0){if(!(V&&V.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ee=H.get(V).__webglFramebuffer;if(V.isWebGLCubeRenderTarget&&$t!==void 0&&(ee=ee[$t]),ee){Y.bindFramebuffer(B.FRAMEBUFFER,ee);try{let ue=V.textures[re],pe=ue.format,he=ue.type;if(!Dt.textureFormatReadable(pe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Dt.textureTypeReadable(he)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}rt>=0&&rt<=V.width-gt&&yt>=0&&yt<=V.height-ft&&(V.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+re),B.readPixels(rt,yt,gt,ft,ie.convert(pe),ie.convert(he),Ut))}finally{let ue=P!==null?H.get(P).__webglFramebuffer:null;Y.bindFramebuffer(B.FRAMEBUFFER,ue)}}},this.readRenderTargetPixelsAsync=async function(V,rt,yt,gt,ft,Ut,$t,re=0){if(!(V&&V.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ee=H.get(V).__webglFramebuffer;if(V.isWebGLCubeRenderTarget&&$t!==void 0&&(ee=ee[$t]),ee)if(rt>=0&&rt<=V.width-gt&&yt>=0&&yt<=V.height-ft){Y.bindFramebuffer(B.FRAMEBUFFER,ee);let ue=V.textures[re],pe=ue.format,he=ue.type;if(!Dt.textureFormatReadable(pe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Dt.textureTypeReadable(he))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let be=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,be),B.bufferData(B.PIXEL_PACK_BUFFER,Ut.byteLength,B.STREAM_READ),V.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+re),B.readPixels(rt,yt,gt,ft,ie.convert(pe),ie.convert(he),0);let Ie=P!==null?H.get(P).__webglFramebuffer:null;Y.bindFramebuffer(B.FRAMEBUFFER,Ie);let Pe=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await S0(B,Pe,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,be),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,Ut),B.deleteBuffer(be),B.deleteSync(Pe),Ut}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(V,rt=null,yt=0){let gt=Math.pow(2,-yt),ft=Math.floor(V.image.width*gt),Ut=Math.floor(V.image.height*gt),$t=rt!==null?rt.x:0,re=rt!==null?rt.y:0;K.setTexture2D(V,0),B.copyTexSubImage2D(B.TEXTURE_2D,yt,0,0,$t,re,ft,Ut),Y.unbindTexture()};let Ne=B.createFramebuffer(),on=B.createFramebuffer();this.copyTextureToTexture=function(V,rt,yt=null,gt=null,ft=0,Ut=null){Ut===null&&(ft!==0?(Eo("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Ut=ft,ft=0):Ut=0);let $t,re,ee,ue,pe,he,be,Ie,Pe,Zt=V.isCompressedTexture?V.mipmaps[Ut]:V.image;if(yt!==null)$t=yt.max.x-yt.min.x,re=yt.max.y-yt.min.y,ee=yt.isBox3?yt.max.z-yt.min.z:1,ue=yt.min.x,pe=yt.min.y,he=yt.isBox3?yt.min.z:0;else{let kn=Math.pow(2,-ft);$t=Math.floor(Zt.width*kn),re=Math.floor(Zt.height*kn),V.isDataArrayTexture?ee=Zt.depth:V.isData3DTexture?ee=Math.floor(Zt.depth*kn):ee=1,ue=0,pe=0,he=0}gt!==null?(be=gt.x,Ie=gt.y,Pe=gt.z):(be=0,Ie=0,Pe=0);let fe=ie.convert(rt.format),se=ie.convert(rt.type),Re;rt.isData3DTexture?(K.setTexture3D(rt,0),Re=B.TEXTURE_3D):rt.isDataArrayTexture||rt.isCompressedArrayTexture?(K.setTexture2DArray(rt,0),Re=B.TEXTURE_2D_ARRAY):(K.setTexture2D(rt,0),Re=B.TEXTURE_2D),B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,rt.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,rt.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,rt.unpackAlignment);let de=B.getParameter(B.UNPACK_ROW_LENGTH),Ye=B.getParameter(B.UNPACK_IMAGE_HEIGHT),an=B.getParameter(B.UNPACK_SKIP_PIXELS),Qe=B.getParameter(B.UNPACK_SKIP_ROWS),es=B.getParameter(B.UNPACK_SKIP_IMAGES);B.pixelStorei(B.UNPACK_ROW_LENGTH,Zt.width),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Zt.height),B.pixelStorei(B.UNPACK_SKIP_PIXELS,ue),B.pixelStorei(B.UNPACK_SKIP_ROWS,pe),B.pixelStorei(B.UNPACK_SKIP_IMAGES,he);let Ge=V.isDataArrayTexture||V.isData3DTexture,oi=rt.isDataArrayTexture||rt.isData3DTexture;if(V.isDepthTexture){let kn=H.get(V),vn=H.get(rt),qn=H.get(kn.__renderTarget),Jh=H.get(vn.__renderTarget);Y.bindFramebuffer(B.READ_FRAMEBUFFER,qn.__webglFramebuffer),Y.bindFramebuffer(B.DRAW_FRAMEBUFFER,Jh.__webglFramebuffer);for(let xr=0;xr<ee;xr++)Ge&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,H.get(V).__webglTexture,ft,he+xr),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,H.get(rt).__webglTexture,Ut,Pe+xr)),B.blitFramebuffer(ue,pe,$t,re,be,Ie,$t,re,B.DEPTH_BUFFER_BIT,B.NEAREST);Y.bindFramebuffer(B.READ_FRAMEBUFFER,null),Y.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(ft!==0||V.isRenderTargetTexture||H.has(V)){let kn=H.get(V),vn=H.get(rt);Y.bindFramebuffer(B.READ_FRAMEBUFFER,Ne),Y.bindFramebuffer(B.DRAW_FRAMEBUFFER,on);for(let qn=0;qn<ee;qn++)Ge?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,kn.__webglTexture,ft,he+qn):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,kn.__webglTexture,ft),oi?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,vn.__webglTexture,Ut,Pe+qn):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,vn.__webglTexture,Ut),ft!==0?B.blitFramebuffer(ue,pe,$t,re,be,Ie,$t,re,B.COLOR_BUFFER_BIT,B.NEAREST):oi?B.copyTexSubImage3D(Re,Ut,be,Ie,Pe+qn,ue,pe,$t,re):B.copyTexSubImage2D(Re,Ut,be,Ie,ue,pe,$t,re);Y.bindFramebuffer(B.READ_FRAMEBUFFER,null),Y.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else oi?V.isDataTexture||V.isData3DTexture?B.texSubImage3D(Re,Ut,be,Ie,Pe,$t,re,ee,fe,se,Zt.data):rt.isCompressedArrayTexture?B.compressedTexSubImage3D(Re,Ut,be,Ie,Pe,$t,re,ee,fe,Zt.data):B.texSubImage3D(Re,Ut,be,Ie,Pe,$t,re,ee,fe,se,Zt):V.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,Ut,be,Ie,$t,re,fe,se,Zt.data):V.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,Ut,be,Ie,Zt.width,Zt.height,fe,Zt.data):B.texSubImage2D(B.TEXTURE_2D,Ut,be,Ie,$t,re,fe,se,Zt);B.pixelStorei(B.UNPACK_ROW_LENGTH,de),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Ye),B.pixelStorei(B.UNPACK_SKIP_PIXELS,an),B.pixelStorei(B.UNPACK_SKIP_ROWS,Qe),B.pixelStorei(B.UNPACK_SKIP_IMAGES,es),Ut===0&&rt.generateMipmaps&&B.generateMipmap(Re),Y.unbindTexture()},this.initRenderTarget=function(V){H.get(V).__webglFramebuffer===void 0&&K.setupRenderTarget(V)},this.initTexture=function(V){V.isCubeTexture?K.setTextureCube(V,0):V.isData3DTexture?K.setTexture3D(V,0):V.isDataArrayTexture||V.isCompressedArrayTexture?K.setTexture2DArray(V,0):K.setTexture2D(V,0),Y.unbindTexture()},this.resetState=function(){C=0,E=0,P=null,Y.reset(),Xt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Oi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Ue._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ue._getUnpackColorSpace()}};var Vi=-.44;function p_(i,t,e){t.position.copy(i.position),t.position.y=2*Vi-i.position.y;let n=i.getWorldDirection(new $);n.y*=-1,t.lookAt(n.add(t.position)),t.updateMatrixWorld(),t.projectionMatrix.copy(i.projectionMatrix);let s=new Yn(new $(0,1,0),-Vi).applyMatrix4(t.matrixWorldInverse),r=new Le(...s.normal,s.constant),o=new Le(Math.sign(r.x),Math.sign(r.y),1,1).applyMatrix4(i.projectionMatrixInverse);r.multiplyScalar(2/r.dot(o));let a=t.projectionMatrix.elements;a[2]=r.x,a[6]=r.y,a[10]=r.z+1,a[14]=r.w,t.projectionMatrixInverse.copy(t.projectionMatrix).invert(),e.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse)}function n1(i,t){let e=new mn;e.layers.set(1);let n=t?352:768,s=new yi(n,Math.round(n*.625)),r=new ge,o={lakeImage:{value:s.texture},lakeView:{value:r}},a=new $,l=new ln,c,f=-1,p=0,d=0,h=-1;function g(u){for(let M of u.children)M.name==="water"||M.name==="meadow"||(M.traverse(w=>w.layers.enable(1)),M.name==="sky"&&(c=M.material.uniforms.image.value));h=-1}let x=-1;function m(u,M,w,b,y=0,C=!1){let E=b?.position.x||0,P=c?.version||0;if(h>=0&&w>=h&&d===M.aspect&&P===f&&y===x&&!(C&&w-h>(t?.54:.12))){let L=l.angleTo(M.quaternion);if(!(a.distanceToSquared(M.position)>(t?.038:4e-4)||L>(t?.02:.003)||Math.abs(E-p)>.14)||L<.12&&w-h<(t?.48:.04))return}h=w,d=M.aspect,f=P,p=E,x=y,a.copy(M.position),l.copy(M.quaternion),p_(M,e,r);let v=i.getRenderTarget(),_=i.shadowMap,{autoUpdate:A,needsUpdate:S}=_;try{_.autoUpdate=_.needsUpdate=!1,i.setRenderTarget(s),i.render(u,e)}finally{i.setRenderTarget(v),_.autoUpdate=A,_.needsUpdate=S}}return{uniforms:o,bind:g,update:m}}var mc=(i,t,e)=>Math.max(t,Math.min(i,e)),th=(i,t)=>Math.hypot(t.x-i.x,t.z-i.z),i1=()=>!0;function pd(i,t){return i.f<t.f||i.f===t.f&&(i.g>t.g||i.g===t.g&&i.id<t.id)}function m_(i,t){let e=i.length;for(;e;){let n=e-1>>1;if(!pd(t,i[n]))break;i[e]=i[n],e=n}i[e]=t}function g_(i){let t=i[0],e=i.pop();if(i.length){let n=0;for(;n*2+1<i.length;){let s=n*2+1;if(s+1<i.length&&pd(i[s+1],i[s])&&s++,!pd(i[s],e))break;i[n]=i[s],n=s}i[n]=e}return t}function s1({bounds:i,obstacles:t=[],walkable:e=i1,step:n=.36}){let{minX:s,minZ:r,maxX:o,maxZ:a}=i;if(!(o>s&&a>r&&n>0))throw RangeError("Invalid navigation bounds or step");let l=Math.ceil((o-s)/n)+1,c=Math.ceil((a-r)/n)+1,f=(o-s)/(l-1),p=(a-r)/(c-1),d=Math.min(.05,n/6),h=[],g=[];for(let R of t)R.r!=null?g.push({...R,r2:R.r*R.r}):h.push({x:R.x,z:R.z,rx:R.w/2,rz:R.d/2});function x(R){if(!R||!(R.x>=s&&R.x<=o&&R.z>=r&&R.z<=a))return!1;for(let T of h)if(Math.abs(R.x-T.x)<=T.rx&&Math.abs(R.z-T.z)<=T.rz)return!1;for(let T of g)if((R.x-T.x)**2+(R.z-T.z)**2<=T.r2)return!1;return!!e(R)}function m(R,T){let N=T.x-R.x,z=T.z-R.z,O=Math.abs(N),k=Math.abs(z),J=R.x+N/2,lt=R.z+z/2;for(let j of h)if(!(Math.abs(J-j.x)>j.rx+O/2||Math.abs(lt-j.z)>j.rz+k/2)&&Math.abs(N*(j.z-R.z)-z*(j.x-R.x))<=O*j.rz+k*j.rx)return j;let tt=N*N+z*z;for(let j of g){if(Math.abs(J-j.x)>j.r+O/2||Math.abs(lt-j.z)>j.r+k/2)continue;let ct=tt?mc(((j.x-R.x)*N+(j.z-R.z)*z)/tt,0,1):0;if((R.x+N*ct-j.x)**2+(R.z+z*ct-j.z)**2<=j.r2)return j}return null}function u(R,T,N){if(R.x===T.x||R.z===T.z||N===0)return!0;let z=e({x:R.x,z:T.z}),O=e({x:T.x,z:R.z});if(z&&O)return!0;if(!z&&!O)return!1;let k={x:(R.x+T.x)/2,z:(R.z+T.z)/2};return e(k)&&u(R,k,N-1)&&u(k,T,N-1)}function M(R,T){if(T.x<s||T.x>o||T.z<r||T.z>a||m(R,T))return!1;if(e===i1)return!0;let N=Math.ceil(th(R,T)/d),z=R;for(let O=1;O<=N;O++){let k=O===N?T:{x:R.x+(T.x-R.x)*O/N,z:R.z+(T.z-R.z)*O/N};if(!e(k)||!u(z,k,8))return!1;z=k}return!0}let w=new Array(l*c);function b(R){if(w[R]===void 0){let T={x:s+R%l*f,z:r+Math.floor(R/l)*p};w[R]=x(T)?T:null}return w[R]}function y(R){let T=mc(R.x,s,o),N=mc(R.z,r,a);if(x({x:T,z:N}))return{x:T,z:N};let z=null,O=1/0;function k(tt,j){let ct=(tt-R.x)**2+(j-R.z)**2;ct<O&&x({x:tt,z:j})&&(z={x:tt,z:j},O=ct)}for(let tt of h)if(!(Math.abs(T-tt.x)>tt.rx||Math.abs(N-tt.z)>tt.rz))for(let j of[-1,1])k(tt.x+j*(tt.rx+1e-5),N),k(T,tt.z+j*(tt.rz+1e-5));for(let tt of g){let j=Math.hypot(T-tt.x,N-tt.z);if(j>tt.r)continue;let ct=(tt.r+1e-5)/(j||1);k(tt.x+(j?T-tt.x:1)*ct,tt.z+(N-tt.z)*ct)}for(let tt=0;tt<w.length;tt++){let j=s+tt%l*f-R.x,ct=r+Math.floor(tt/l)*p-R.z;if(j*j+ct*ct>=O)continue;let nt=b(tt);nt&&(O=j*j+ct*ct,z=nt)}if(!z)return null;k(T,z.z),k(z.x,N);for(let tt=n/2;tt>5e-4;tt/=2){let j=z;for(let ct=0;ct<8;ct++)k(j.x+tt*E[ct],j.z+tt*P[ct])}let J={x:z.x,z:z.z},lt={x:T,z:N};for(let tt=0;tt<16;tt++){let j={x:(J.x+lt.x)/2,z:(J.z+lt.z)/2};x(j)?J=j:lt=j}return J}function C(R,T){let N=x(R)?{x:R.x,z:R.z}:y(R);if(!N)return null;let{x:z,z:O}=T;for(let k=0;k<4&&Math.hypot(z,O)>1e-5;k++){let J={x:N.x+z,z:N.z+O};if(M(N,J))return J;let lt=0,tt=1;for(let ct=0;ct<17;ct++){let nt=(lt+tt)/2;M(N,{x:N.x+z*nt,z:N.z+O*nt})?lt=nt:tt=nt}let j=m(N,{x:N.x+z*tt,z:N.z+O*tt});if(N={x:N.x+z*lt,z:N.z+O*lt},z*=1-lt,O*=1-lt,j?.r){let ct=N.x-j.x,nt=N.z-j.z,F=(z*ct+O*nt)/(ct*ct+nt*nt);z-=ct*F,O-=nt*F}else if(j)Math.abs(N.x-j.x)-j.rx>=Math.abs(N.z-j.z)-j.rz?z=0:O=0;else{let ct=Math.abs(z)>1e-5&&M(N,{x:N.x+mc(z,-d,d),z:N.z}),nt=Math.abs(O)>1e-5&&M(N,{x:N.x,z:N.z+mc(O,-d,d)});if(!ct&&!nt)break;ct&&(!nt||Math.abs(z)>=Math.abs(O))?O=0:z=0}}return N}let E=[1,1,0,-1,-1,-1,0,1],P=[0,1,1,1,0,-1,-1,-1],v=E.map((R,T)=>Math.hypot(R*f,P[T]*p)),_=new Uint8Array(w.length),A=new Uint8Array(w.length);function S(R,T,N){let z=1<<N;if(!(_[R]&z)){let O=1<<(N+4)%8;_[R]|=z,_[T]|=O,!(N%2&&(!b(R+E[N])||!b(R+P[N]*l)))&&b(T)&&M(b(R),b(T))&&(A[R]|=z,A[T]|=O)}return A[R]&z}function L(R){let T=[];for(let N=0;N<R.length-1;){let z=R.length-1;for(;z>N+1&&!M(R[N],R[z]);)z--;T.push({x:R[z].x,z:R[z].z}),N=z}return T}function D(R,T){let N=y(R),z=y(T);if(!N||!z)return null;if(th(N,z)<1e-5)return[];if(M(N,z))return[z];let O=new Float64Array(w.length).fill(1/0),k=new Int32Array(w.length),J=[];function lt(ct,nt,F){F>=O[ct]||(O[ct]=F,k[ct]=nt,m_(J,{id:ct,g:F,f:F+th(b(ct),z)}))}let tt=Math.round((N.x-s)/f),j=Math.round((N.z-r)/p);for(let ct=Math.max(0,j-2);ct<=Math.min(c-1,j+2);ct++)for(let nt=Math.max(0,tt-2);nt<=Math.min(l-1,tt+2);nt++){let F=ct*l+nt,q=b(F);q&&M(N,q)&&lt(F,-1,th(N,q))}for(;J.length;){let{id:ct,g:nt,f:F}=g_(J);if(nt>O[ct])continue;if(F-nt<n*3&&M(b(ct),z)){let X=[z];for(let at=ct;at!==-1;at=k[at])X.push(b(at));return X.push(N),L(X.reverse())}let q=ct%l,Z=Math.floor(ct/l);for(let X=0;X<8;X++){let at=q+E[X],Tt=Z+P[X];if(at<0||Tt<0||at>=l||Tt>=c)continue;let B=Tt*l+at,Et=nt+v[X];Et<O[B]&&S(ct,B,X)&&lt(B,ct,Et)}}return null}return{valid:x,nearest:y,slide:C,route:D,clear:M}}var ir=(i,t)=>(i-50)*(t==="hall"?.28:.55),sr=(i,t)=>t==="hall"?(i-73)*.43:(i-66)*.34,Gi=({x:i,y:t},e)=>({x:ir(i,e),z:sr(t,e)}),Zo=({x:i,z:t},e)=>e==="hall"?{x:i/.28+50,y:t/.43+73}:{x:i/.55+50,y:t/.34+66},Yo=(i,t)=>Math.hypot(i.x-t.x,i.z-t.z),Si={x:20.2,z:-4.8},md=i=>.015+1.13*Math.max(0,1-((i-Si.x)/4.9)**2),sn={y:2.48,z:-18.37,cart:-.39,feet:.72,west:-25.76,east:-4.58},Hn={x:-14,start:-9.9,crest:-15.37,stop:-16.16,end:-16.85},eh=i=>sn.y*Math.min(1,Math.max(0,(Hn.start-i)/(Hn.start-Hn.crest)));function Or(i,t){return i==="bank"?-11.56+.62*Math.sin(t*.44)+.87*Math.cos(t*.23):i==="lake"?-10.2+.67*Math.sin(t*.33)+.21*Math.sin(t*1.4):i==="coast"?-11-.92*Math.sin(t*.32):i==="forest"?-14-1.2*Math.cos(t*.3):i==="town"?-35:-10+.8*Math.sin(t*.31)+.33*Math.cos(t*.9)}var nh=i=>20.8+.65*Math.sin(i*.33)+.25*Math.cos(i*.69),gd=i=>{let t=Math.min(1,Math.max(0,i));return t*t*(3-2*t)},gc=i=>2.62*gd((i-4.93)/6.33),ih={lodge:{x:-8.8,z:-5.74,w:8.76,d:4.92,step:{x:-8.4,z:-2.08}},windmill:{x:13.48,z:-5.63,r:2.32,step:{x:12.6,z:-2.78}}},r1=i=>gd((-i-1.3)/12.1),xc=(i,t)=>4.75*r1(i)*gd((t+9.4)/5.45),sh={x:-16.8,z:-1.95,w:3.64,d:2.83},o1={x:-14.15,z:-.5},Jo={x:-20.7,z:-3.56,size:7.7},$o=-11.42;function os(i){let t=i==="lake"?17:-13,e=Or(i,t)+1;return{x:t,start:e,end:e-16*.58}}function rh(i,{x:t,z:e}){if(i==="bank")return gc(t);if(i==="forest"&&Math.abs(t-Hn.x)<=1.45)return eh(e);if(i==="lake"&&t<-1.3)return xc(t,e);if(i==="farm"&&Math.abs(e-Si.z)<1.7&&Math.abs(t-Si.x)<5.26)return md(t);if(i==="coast"||i==="lake"){let n=os(i);if(Math.abs(t-n.x)<=1.7&&e>=n.end-.27&&e<n.start+.3)return .22*Math.min(1,(n.start+.3-e)*2.5)}return 0}function x_(i){if(i==="bank")return{bounds:{minX:-20,maxX:20,minZ:-10.6,maxZ:8.2},walkable:({x:r,z:o})=>o>=Or(i,r)+2.44};if(i==="hall")return{bounds:{minX:-11,maxX:11,minZ:-9,maxZ:6},walkable:()=>!0};let t=i==="farm",e=i==="lake"||i==="coast"?os(i):null,n={minX:t?-24.5:-22,maxX:t?25.6:22,minZ:e?e.end+.2:i==="town"?-12.2:i==="forest"?Hn.stop-.18:-9.9,maxZ:8.35};function s({x:r,z:o}){return i==="forest"&&o<Hn.start?Math.abs(r-Hn.x)<=1.06&&o>=n.minZ:i==="lake"&&r<-1.3&&o<-9.03+5.3*Math.min(1,r1(r)*3.2)?!1:t&&r>=14.85&&Math.abs(o-Si.z)<=.99?!0:t&&r>Math.min(16.1,nh(o)-4.23)?!1:e&&Math.abs(r-e.x)<=1.02&&o>=e.end+.2&&o<=e.start+1?!0:o>=Or(i,r)+1.05}return{bounds:n,walkable:s}}function a1(i,t,e){let n=s1({...x_(i),obstacles:t}),s=(c,f)=>Object.assign(c,Zo(f,i));function r(c){let f=Gi(c,i);n.valid(f)||s(c,n.nearest(f))}function o(c,f){let p=e.get(f);return p?Yo(Gi(c,i),p):1/0}function a(c,f,p,d){let h=d?e.get(d):Gi({x:f,y:p},i);if(!h)return null;r(c);let g=Gi(c,i),x=n.route(g,h);if(!x)return null;let m=x.at(-1)||g;if(d&&Yo(m,h)>(h.tolerance??1.9))return null;let u=x.at(-2)||g,M=Yo(u,m),w=Math.min(M,h.reach??0);return M>0&&w>0&&(m.x+=(u.x-m.x)*w/M,m.z+=(u.z-m.z)*w/M),{...Zo(m,i),key:d?.key,points:x,anchor:h}}function l(c,f,p,d,h){let g=Gi(c,i),x=g;if(f)for(;f.points.length&&h>0;){let M=f.points[0],w=Yo(M,x);if(w>h){x={x:x.x+(M.x-x.x)*h/w,z:x.z+(M.z-x.z)*h/w};break}x=f.points.shift(),h-=w}else if(p||d){let M=h/Math.hypot(p,d);x=n.slide(g,{x:p*M,z:d*M})}let m=Yo(x,g)>1e-5;m&&(s(c,x),c.heading=Math.atan2(x.x-g.x,x.z-g.z));let u=!!f&&!f.points.length;return u&&f.key&&Yo(f.anchor,x)>.02&&(c.heading=Math.atan2(f.anchor.x-x.x,f.anchor.z-x.z)),{arrived:u,moved:m}}return{fit:r,distance:o,plan:a,advance:l,clear:n.clear}}var{sin:Hi,cos:c1,PI:hi}=Math,{z:as,y:y_}=sn,Cs=5.4,l1=-28,oh=5,f1=16773309,__=11352390,jo=16759627,ah=8209965,Rs=4203320,v_=1586257,M_=1337465,Qn=[-1,1],Fn=i=>[i>>16,i>>8&255,i&255];function h1(i,t,e,n){let s=Fn(16111267),r=Fn(13279363),o=Fn(6509155),a=Fn(6633282),{x:l,start:c,crest:f,end:p}=Hn,d=Array.from({length:19},(h,g)=>c+(f-c)*g/18);for(let h=1;h<=5;h++)d.push(f+(p-f)*h/5);for(let h=1;h<d.length;h++){let g=d[h-1],x=d[h],m=eh(g),u=eh(x),M=(g+x)*.5,w=(b,y,C)=>[l+b,y,C];e.face(w(-1.46,m,g),w(1.46,m,g),w(1.46,u,x),h%2?r:s,w(-1.46,u,x));for(let b of Qn){let y=l+1.327*b,C=b*1.46;e.face(w(C,m,g),w(C,m-.36,g),w(C,u-.36,x),o,w(C,u,x)),e.trunk(y,m+.61,g,0,u-m,x-g,.071,.071,a,Fn(12286796),6),e.trunk(y,m+.14,g,0,u-m,x-g,.146,.146,o,s,6),(h%3===1||h===d.length-1)&&(e.box(y,(m+u)*.5+.36,M,.136,.89,.134,a),e.puff(y,(m+u)*.5+.84,M,.12,.129,.127,Fn(10838067),s),h>6&&e.box(y,(m+u)*.25-.69,M,.27,(m+u)*.5+1.12,.25,o))}}for(let h=0;h<=oh;h++){let g=l1+h*Cs;i.box(g,.39,as,1.04,2.94,2.8,r);for(let u of Qn){let M=as+u*1.39;i.box(g,1.2,M,.89,2.66,.38,Fn(10254707));for(let b of[.14,.61,2.41])i.box(g,b,M,1.29,.16,.54,s);let w=u>0?e:i;if(w.box(g,2.88,M,.45,1.02,.44,r),w.box(g,3.37,M,.57,.15,.52,s),u<0?h!==oh-1:h%2===0){w.trunk(g,3.39,M,0,.94,0,.096,.082,a,Fn(12155208)),w.box(g,4.28,M,.49,.09,.47,a),(u>0?n:t).trunk(g,4.3,M,0,.52,0,.17,.23,Fn(16749354),Fn(16772246));for(let y of Qn)for(let C of Qn)w.box(g+.173*y,4.56,M+.173*C,.035,.55,.035,a);w.trunk(g,4.8,M,0,.31,0,.39,0,Fn(2439510),Fn(6981022),6),w.puff(g,5.12,M,.074,.138,.074,Fn(14459204),s)}}if(h===oh)break;let x=g+Cs/2;i.box(x,2.29,as,Cs,.34,2.92,r);for(let u=0;u<12;u++)i.box(g+(u+.5)*Cs/12,2.462,as,Cs/12-.012,.036,2.73,Fn(u%2?14925198:16372900));for(let u of Qn){let M=as+1.41*u;i.box(x,2.525,M,Cs,.18,.24,s);let w=u>0?e:i,b=u<0&&h===oh-1?1.57:0;w.box(x-b/2,3.075,M,Cs-b,.095,.105,a),w.box(x-b/2,2.97,M,Cs-b,.064,.076,Fn(15510867));for(let y=1;y<(b?7:9);y++)w.box(g+Cs*y/9,2.81,M,.092,.47,.081,a)}let m=(u,M,w,b=1.44)=>[x+c1(u)*M,.46+Hi(u)*w,as+b];for(let u=0;u<17;u++){let M=u*hi/17,w=(u+1)*hi/17,b=m(M,2.28,1.39),y=m(w,2.28,1.39);i.face(b,y,m(w,2.28,1.39,-1.44),o,m(M,2.28,1.39,-1.44)),i.face(b,y,[y[0],2.25,y[2]],r,[b[0],2.25,b[2]]);let C=w-.006;i.face(m(M,2.28,1.39,1.48),m(C,2.28,1.39,1.48),m(C,2.61,1.72,1.48),u%2?s:Fn(14595476),m(M,2.61,1.72,1.48))}}}var xd=.61;function b_(i,t){let e={yard:M_,forge:v_,farm:__}[t];return i("convoy-"+t,({add:n,box:s,oval:r})=>{s(ah,0,.43,0,2.36,.17,1.21);for(let o of Qn){s(Rs,1.47,.57,o*.49,1.56,.096,.061);for(let a of Qn){let l=a*1.016,c=o*xd;s(ah,l,.852,c,.073,.82,.072),s(jo,l,.882,c,.1,.079,.1)}for(let a=0;a<3;a++)s(a%2?ah:11823933,0,.598+a*.135,o*xd,2.1,.129,.067);s(jo,0,.969,o*xd,2.12,.05,.084),s(e,0,.82,o*.66,.46,.58,.042),n(new De(.154).scale(.8,1.3,.26),jo,0,.82,o*.69),s(ah,o*1.019,.637,0,.076,.338,1.22);for(let a=0;a<6;a++)s(Rs,-.82+a*.33,.532,o*.5,.05,.123,.04)}for(let o=0;o<9;o++){let a=o%2?f1:e,l=-.96+o*.24;n(new Te(.679,.679,.245,18,1,!0,-hi,hi),a,l,1.13,0,0,0,-hi/2);for(let c of Qn)s(a,l,1.091,c*.672,.241,.173,.038),r(a,l,1.01,c*.674,.126,.113,.031)}for(let o of Qn){n(new Je(.677,.036,5,18,hi),jo,o*1.081,1.13,0,0,hi/2);for(let a=0;a<2;a++)s(10970419,o*.61,.84,a*.55-.265,.67,.66,.49);for(let a of[.62,1.05])s(15383666,o*.952,a,0,.05,.062,1.16)}for(let o of[-.76,.76])s(Rs,o,.376,0,.08,.085,1.52)})}function S_(i){let s=new le,r=i("post-pony",({box:a,oval:l,cone:c})=>{l(12284480,0,.85,0,.577,.397,.319),l(12284480,.38,1.166,0,.247,.525,.244,0,0,-.46),l(12284480,.656,1.51,0,.325,.299,.259),l(16768157,.915,1.363,0,.229,.188,.207),l(Rs,-.617,.76,0,.137,.417,.125,0,0,-.37);for(let f=0;f<6;f++)l(Rs,.096+f*.076,1.217+f*.098,0,.162,.21,.163);l(5844528,-.065,.851,0,.076,.413,.326),l(5844528,.299,.862,0,.062,.368,.317);for(let f of Qn)c(12284480,.543,1.827,f*.133,.081,.3,f*.2,0,.23),l(Rs,.766,1.535,f*.245,.048,.076,.031),l(f1,.778,1.57,f*.276,.017,.019,.013),l(5844528,.932,1.385,f*.205,.031,.141,.019,0,0,-.42),l(5844528,.651,1.302,f*.213,.317,.025,.03,0,0,.22),l(Rs,1.066,1.398,f*.131,.034,.028,.016),l(jo,.293,.88,f*.33,.06,.06,.032),a(11163963,.029,.79,f*.387,.66,.042,.042,.21);l(16768157,.938,1.54,0,.042,.14,.05,0,0,.21)});s.add(r);let o=[];for(let a of Qn)for(let l of Qn){let c=i("pony-leg",({oval:f,add:p})=>{f(12284480,0,-.18,0,.121,.27,.11),p(new Te(.08,.065,.25,7),16768157,0,-.488,0),f(Rs,.013,-.624,0,.094,.069,.096)});c.position.set(.347*a,.693,.181*l),s.add(c),o.push({leg:c,phase:(a<0?hi/2:0)+(l>0?hi:0)})}return{horse:s,walk(a){r.position.y=.022*Hi(a*2),r.rotation.z=.018*Hi(a*2);for(let{leg:l,phase:c}of o){let f=a+c;l.rotation.z=.36*Hi(f),l.position.y=.692-.044*Hi(f)**2+.105*Math.max(0,c1(f))}}}}function u1(i,t,e,n){let s=new le,r=new gn({map:e,color:16759368,transparent:!0,blending:wn,depthWrite:!1}),o=new oe(new De(.113),new ve({color:16770436})),a=Array.from({length:3},(l,c)=>{let f=new le,p=S_(t),d=[];p.horse.position.x=2.27,f.add(p.horse);for(let x of[-.764,.764])for(let m of Qn){let u=t("coach-wheel",({add:M,box:w})=>{M(new Je(.333,.05,6,20),Rs,0,0,0),M(new Te(.108,.108,.16,9),jo,0,0,0,hi/2);for(let b=0;b<5;b++)w(15247724,0,0,0,.635,.044,.061,b*hi/5)});u.position.set(x,.38,m*.712),f.add(u),d.push(u)}let h=[];for(let x of Qn){let m=new bn(r),u=o.clone();m.position.set(.98,1.22,x*.757),u.position.copy(m.position),f.add(m,u),h.push(m)}let g={};for(let x of["yard","farm","forge"]){let m=g[x]=b_(t,x);f.add(m)}return s.add(f),{root:f,wheels:d,steed:p,covers:g,bulbs:h}});return s.visible=!1,s.traverse(l=>{l.layers.enable(1),n&&(l.castShadow=!1)}),i.add(s),{row:s,move(l,c,f){s.visible=!0;let p=f?f.pose.cart-sn.west:l*1.26;a.forEach(({root:d,wheels:h,steed:g,covers:x,bulbs:m},u)=>{if(d.visible=!f||u===0,!d.visible)return;let M=f?f.pose.cart:l1+(p+u*12+3.91)%36-6;d.position.set(M,y_,as+(f?sn.cart:0));for(let[w,b]of Object.entries(x))b.visible=w===c;for(let w of h)w.rotation.z=-p/.378;for(let w of m)w.scale.setScalar(.92+.085*Hi(l*6+u));g.walk(p*4.9+u)})}}}function d1(i,t,e){let n=Kn.clamp((1.21-i.aspect)/.74,0,1),s=e-t.start;if(t.ride){let r=t.ride,o=r.pose.cart+.69,a=4.64+.73*n,l=.6+.37*Hi(s*.39);return i.position.set(o+l,5.27+.55*n,as+a),i.lookAt(o,4.11-.29*n,as),360/hi*Math.atan(Math.max(3.7,3.91/i.aspect)/a)}if(t.relay){let r=t.relay===3?1:0;return i.position.set(-5.64+Hi(s*.35)*.69,5.58+.82*r,-16.13+r),i.lookAt(-3.89,3.84+1.08*r-.52*n,-23.37),54+8*r+48*n}if(t.lens===0){let r=2.04*Hi(2*hi*1.26*s/12);return i.position.set(-10.24+r+n,4.75+.56*n,-12.77),i.lookAt(-14.07+r,3.43-.31*n,as),44+29*n}return t.lens===1?(i.position.set(12.69+.23*Hi(s*.23),3.32,-13.8),i.lookAt(5.86+1.69*n,2.89,-19.82),64+20*n):(i.position.set(-.88+(.96-.55*n)*Hi(s*.16),5.26+n*7.76,10.62+n*4.18),i.lookAt(-.82,2.35-.84*n,-5.8+1.5*n),52+n*35)}var{sin:_e,cos:Fe,abs:je,sqrt:w_,hypot:yc,floor:_c,max:ch,min:vc,PI:Xi}=Math,Wi=Xi*2,cs=i=>ch(0,vc(1,i)),tn=i=>(i=cs(i),i*i*(3-2*i)),ti=(i,t,e)=>i+(t-i)*e,Ke=(i,t,e)=>[ti(i[0],t[0],e),ti(i[1],t[1],e),ti(i[2],t[2],e)],Rn=(i,t)=>[i[0]*t,i[1]*t,i[2]*t],wt=i=>[i>>16&255,i>>8&255,i&255],rr=(i,t)=>{let e=Math.imul(i,1597334677)^Math.imul(t,3812015801);return e=Math.imul(e^e>>>16,2246822507),((e^e>>>13)>>>0)/4294967295};function zr(i,t){let e=_c(i),n=_c(t),s=tn(i-e),r=tn(t-n);return ti(ti(rr(e,n),rr(e+1,n),s),ti(rr(e,n+1),rr(e+1,n+1),s),r)}var T_=Array.from({length:256},(i,t)=>new jt().setRGB(t/255,t/255,t/255,Be).r);function yd(i,t,e=!1){let n=i.geometry,s=n.attributes.position,r=new Float32Array(s.count*2);for(let c=0;c<s.count;c++)r[2*c]=(s.getX(c)+s.getY(c)*.21)*t,r[2*c+1]=(s.getZ(c)+s.getY(c)*1.23)*t;n.setAttribute("uv",new We(r,2));let o=256,a=new Uint8Array(o*o*4);for(let c=0;c<o;c++)for(let f=0;f<o;f++){let p=f/o,d=c/o,h=u=>{let M=p*u,w=d*u,b=_c(M),y=_c(w),C=(E,P)=>rr(E%u,P%u);return ti(ti(C(b,y),C(b+1,y),tn(M-b)),ti(C(b,y+1),C(b+1,y+1),tn(M-b)),tn(w-y))},g=h(8)*.28+h(23)*.26+h(45)*.29+h(82)*.17,x=e?181+36*tn((g-.29)*8)+36*tn((g-.56)*24):186+42*g+22*tn((g-.43)*9)+5*rr(f,c),m=4*(f+o*c);a[m]=a[m+1]=a[m+2]=x,a[m+3]=255}let l=new Ks(a,o,o,jn);l.wrapS=l.wrapT=js,l.magFilter=Gn,l.minFilter=bi,l.generateMipmaps=!0,l.needsUpdate=!0,i.material.map=l}var ui=class{xyz=[];colors=[];index=[];point(t,e,n,s){let r=this.xyz.length/3;this.xyz.push(t,e,n);for(let o=0;o<3;o++)this.colors.push(T_[vc(255,ch(0,s[o]|0))]);return r}strip(t,e,n,s){this.index.push(t,e,s,e,n,s)}face(t,e,n,s,r){let o=this.point(...t,s);this.point(...e,s),this.point(...n,s),this.index.push(o,o+1,o+2),r&&(this.point(...r,s),this.index.push(o,o+2,o+3))}puff(t,e,n,s,r,o,a,l,c=0,f=7,p=4){for(let d=0;d<=p;d++){let h=-Xi*.5+d*Xi/p,g=Fe(h),x=_e(h);for(let m=0;m<f;m++){let u=m*Wi/f+c+d*.35,M=g*_e(u),w=g*Fe(u),b=1+(.17*_e(m*3+d*2+c)+.05*_e(m*7+d))*g,y=cs(.48+.43*x-.21*M+.12*w+.08*_e(m*5+d+c)),C=this.point(t+s*M*b,e+r*x*b,n+o*w*b,Ke(a,l,y));if(d){let E=m+1===f?C-f+1:C+1;this.strip(C-f,E-f,E,C)}}}}trunk(t,e,n,s,r,o,a,l,c,f,p=7){let d=yc(s,r,o),h=yc(s,r)||1,g=s===0&&r===0?1:r/h,x=-s/h,m=0,u=-o*x/d,M=o*g/d,w=(s*x-r*g)/d;for(let b=0;b<p;b++){let y=b*Wi/p,C=Fe(y),E=_e(y),P=C*g+E*u,v=C*x+E*M,_=C*m+E*w,A=Ke(c,f,cs(.5-.4*P+.3*v+.21*_)),S=this.point(t+a*P,e+a*v,n+a*_,A);this.point(t+s+l*P,e+r+l*v,n+o+l*_,A);let L=b===p-1?S-2*(p-1):S+2;this.strip(S,L,L+1,S+1)}}box(t,e,n,s,r,o,a){let l=t-s/2,c=t+s/2,f=e-r/2,p=e+r/2,d=n-o/2,h=n+o/2;this.face([l,f,h],[c,f,h],[c,p,h],a,[l,p,h]),this.face([c,f,d],[l,f,d],[l,p,d],Rn(a,.84),[c,p,d]),this.face([l,f,d],[l,f,h],[l,p,h],Rn(a,1.04),[l,p,d]),this.face([c,f,h],[c,f,d],[c,p,d],Rn(a,.76),[c,p,h]),this.face([l,p,h],[c,p,h],[c,p,d],Rn(a,1.18),[l,p,d]),this.face([l,f,h],[l,f,d],[c,f,d],Rn(a,.67),[c,f,h])}mesh(t,{ground:e=!1,sky:n=!1,shadows:s=!1}={}){let r=new xe;r.setAttribute("position",new te(this.xyz,3)),r.setAttribute("color",new te(this.colors,3)),r.setIndex(this.index);let o={vertexColors:!0,side:ye,fog:!n};e&&r.computeVertexNormals();let a=new oe(r,e?new nn(o):new ve(o));return a.receiveShadow=e,a.castShadow=s,t.add(a),a}};function A_(i,t,e,n,s){let r=n?new nc().load(n):null;r&&(r.colorSpace=Be,r.wrapS=So);let o=new oe(new Mi(334,32,20),new fn({side:xn,depthWrite:!1,uniforms:{image:{value:r},night:s},vertexShader:`
      varying vec3 dir;
      void main(){
        dir=position;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      varying vec3 dir;
      uniform sampler2D image;
      uniform float night;
      float stars(vec2 uv){
        vec2 cell=floor(uv);
        vec3 r=fract(vec3(cell.xyx)*vec3(.1031,.1030,.0973));
        r+=dot(r,r.yzx+33.33);
        r=fract((r.xxy+r.yzz)*r.zyx);
        vec2 q=fract(uv)-.18-.64*r.xy;
        return (1.-smoothstep(.005,.042+.026*r.x,length(q)))*smoothstep(.67,.97,r.z);
      }
      void main(){
        vec3 d=normalize(dir);
        vec3 col=mix(vec3(.74,.953,1.),vec3(.08,.54,1.),smoothstep(-.04,.35,d.y));
        col=mix(col,vec3(.024,.19,.63),smoothstep(.3,1.,d.y));
        col+=vec3(.54,.45,.22)*pow(max(0.,dot(d,normalize(vec3(-.63,.47,-.83)))),16.);
        ${r?`// Fold four image widths into one orbit. Keep the front panorama
        // unchanged and wrap before filtering so the rear view has no seam.
        float az=atan(d.x,-d.z);
        float longitude=.5+az*mix(.544,.63661977237,smoothstep(1.64,3.14159265,abs(az)));
        vec2 uv=vec2(1.-abs(mod(longitude,2.)-1.),.486+.51*tanh(2.7*d.y));
        vec4 art=texture2D(image,uv);
        col=mix(col,art.rgb,step(.01,art.b)*(1.-smoothstep(.57,1.,d.y)));`:""}
        if(night>.001){
          float cloud=smoothstep(.33,.92,col.r);
          float rim=1.-smoothstep(.02,.42,d.y);
          vec3 twilight=mix(vec3(.035,.026,.15),vec3(.99,.29,.14),rim);
          twilight+=cloud*mix(vec3(.20,.13,.30),vec3(.6,.22,.14),rim);
          vec3 nightSky=mix(vec3(.006,.012,.067),vec3(.17,.11,.36),rim*rim);
          nightSky+=cloud*vec3(.026,.045,.113)*(.45+rim);
          vec2 uvStar=vec2(atan(d.x,-d.z),asin(clamp(d.y,-1.,1.)));
          float dust=stars(uvStar*32.)+.36*stars(uvStar*56.+12.);
          nightSky+=dust*vec3(.81,.92,1.)*(1.-cloud*.81);
          float moon=length(d-normalize(vec3(.236,.439,-1.)));
          float lunar=.5+.5*sin(d.x*253.+sin(d.y*318.))*cos(143.*d.y+sin(463.*d.x));
          nightSky+=vec3(.34,.49,.73)*exp(-moon*16.);
          nightSky=mix(nightSky,vec3(1.,.974,.778)-.069*lunar,1.-smoothstep(.036,.038,moon));
          vec3 late=mix(twilight,nightSky,smoothstep(.41,.95,night));
          col=mix(col,late,smoothstep(0.,.54,night));
        }
        gl_FragColor=vec4(col,1.);
        #include <colorspace_fragment>
      }`}));o.renderOrder=-10,o.name="sky",i.add(o);let a=new ui,l=[[7904716,12047075,14218490],[4750511,9551312,11590372],[2912391,9224336,7322304]];for(let c=0;c<3;c++){let f=[151,105,78][c],p=384,d=9,[h,g,x]=l[c].map(wt);for(let m=0;m<=d;m++){let u=m/d,M=u*u;for(let w=0;w<=p;w++){let b=Wi*w/p,y=_e(b),C=-Fe(b),E=c*18.52,P=(k,J=0)=>zr(y*k+E+J,C*k+E+J*.6),v=.5+.5*Fe(b*11+E),_=1-je(_e(12*b+.42+E)),A=.11+.35*P(4)+.28*P(11)+.14*P(31)+.11*P(76)+.22*v+.25*_,S=t?tn((C+.81)*6):1,L=A*[20,11,6.5][c]*S,D=.28*M,R=f*(1-D)+P(9,u)*12,T=L*(1-u)+u*-2+_e(u*Xi)*6*(P(61,D*8)-.52)-5*(1-S),N=cs(.07+.55*P(12,D*3)+.69*P(59,D*8)-.19*P(3)+.11*_e(b*125+u*11)),z=Ke(h,g,N);c<2&&T>[13.1,10][c]+P(21,u)*3+P(87)*2.6&&(z=Ke(wt(11323620),wt(16449535),cs(.12+N))),c===2&&N<.33&&(z=Ke(z,wt(4950174),.36)),z=Ke(z,x,.75*u*u);let O=a.point(y*R,T,C*R,z);w&&m&&a.strip(O-p-2,O-p-1,O,O-1)}}}for(let c=0;c<24&&!r;c++){let f=Wi*(c+e()*.65)/24,p=_e(f)*182,d=Fe(f)*182,h=18+e()*42;for(let g=0;g<8;g++){let x=g/8-.5,m=(1-je(x)*1.6)*(3+e()*6);a.puff(p+Fe(f)*x*43,h+m*.4,d-_e(f)*x*43,8+e()*3,m,8,wt(12639219),wt(16777215),c+g,8)}}yd(a.mesh(i,{sky:!0}),.016)}function E_(i,t,e,n,s){let r=new xe,o=[],a=[],l=[];for(let p=0;p<104;p++){let d=p*4;for(let[h,g]of[[-1,-1],[1,-1],[1,1],[-1,1]])o.push(h,g,0),a.push(p);l.push(d,d+1,d+2,d,d+2,d+3)}r.setIndex(l),r.setAttribute("position",new te(o,3)),r.setAttribute("seed",new te(a,1));let c=new fn({uniforms:{time:n,night:s},transparent:!0,depthWrite:!1,vertexShader:`
      uniform float time;
      attribute float seed;
      varying vec2 uvMist;
      varying float opacity;
      void main(){
        float drop=step(32.,seed);
        float phase=fract(seed*.617+time*(.47+.09*sin(seed)+drop*.54));
        float a=seed*5.327;
        float r=mix(.26+.74*phase,.014+.02*fract(seed*.412),drop);
        vec3 p=vec3(4.36*(fract(.374*seed)-.5)+.61*phase*sin(a),
          .13+mix(.57*phase,4.*phase*(1.-phase)*(.76+.48*cos(a)),drop),
          .45+1.45*phase+.28*cos(a));
        vec4 v=modelViewMatrix*vec4(p,1.);
        v.xy+=position.xy*r;
        uvMist=position.xy;
        opacity=sin(phase*3.14159)*mix(.39,.94,drop);
        gl_Position=projectionMatrix*v;
      }`,fragmentShader:`
      varying vec2 uvMist;
      varying float opacity;
      uniform float night;
      void main(){
        float alpha=opacity*(1.-smoothstep(.04,1.,dot(uvMist,uvMist)));
        gl_FragColor=vec4(mix(vec3(.82,.98,1.),vec3(.49,.75,1.),night),alpha);
        #include <colorspace_fragment>
      }`}),f=new oe(r,c);f.position.set(t,0,e+6),f.frustumCulled=!1,i.add(f)}function C_(i,t,e,n,s){let r=new Ze(1,1,44,24),{position:o,uv:a}=r.attributes;for(let f=0;f<o.count;f++){let p=a.getX(f)*2-1,d=1-a.getY(f),h=p*(1.94-.45*_e(Xi*d)+.4*d*d),g=6.63-.14*p*p+.062*_e(p*9)+.032*Fe(17*p);o.setXYZ(f,t+h+.07*_e(11*p+d*3),g-(g+.53)*d*d,e+2.49+3.53*d+.27*_e(p*5)+.13*Fe(18*p))}let l=new fn({uniforms:{time:n,night:s},side:ye,vertexShader:`
      varying vec2 flow;
      void main(){
        flow=vec2(uv.x,1.-uv.y);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      varying vec2 flow;
      uniform float time,night;
      void main(){
        float u=flow.x,v=flow.y;
        float run=v-time*.83;
        float crest=sin(31.*run+4.*cos(24.*u)+sin(51.*u-2.*v));
        float band=sin(48.*u+3.*v+.12*crest)+.5*sin(119.*u-5.*v)+.31*sin(243.*u+4.*v);
        float mist=smoothstep(.69,.97,v+.03*crest);
        float froth=smoothstep(.64,.97,.46*band+.61*crest)+.42*mist;
        vec3 water=mix(vec3(.068,.46,.66),vec3(.61,.96,1.),.52+.23*band+.11*crest);
        float edge=smoothstep(.37,.5,abs(u-.5))+.68*(1.-smoothstep(0.,.25,v));
        water=mix(water,vec3(.94,.999,1.),clamp(froth+edge+.56*mist,0.,1.));
        water*=mix(vec3(1.),vec3(.28,.39,.77),night);
        gl_FragColor=vec4(water,1.);
        #include <colorspace_fragment>
      }`}),c=new oe(r,l);i.add(c)}function R_(i,t,e,n){let s={...e,night:n,time:{value:0},blue:{value:t?1:0},hull:{value:new Le(0,0,0,0)}};s.splash={value:new Qt(400,400)};let r=new oe(new Ze(650,650),new fn({uniforms:s,vertexShader:`
      varying vec3 pos;
      void main(){
        vec4 p=modelMatrix*vec4(position,1.);
        pos=p.xyz;
        gl_Position=projectionMatrix*viewMatrix*p;
      }`,fragmentShader:`
      varying vec3 pos;
      uniform float time,blue,night;
      uniform vec4 hull;
      uniform vec2 splash;
      uniform sampler2D lakeImage;
      uniform mat4 lakeView;
      float hash(vec2 p){
        vec3 p3=fract(vec3(p.xyx)*.1031);
        p3+=dot(p3,p3.yzx+33.33);
        return fract((p3.x+p3.y)*p3.z);
      }
      float noise2(vec2 p){
        vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
        return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+1.),f.x),f.y);
      }
      void main(){
        vec2 p=pos.xz;
        float dist=distance(cameraPosition,pos);
        float t=time*.64;
        vec2 q=p*vec2(1.35,6.7);
        float n=noise2(q+vec2(-t,t*.65));
        float h=noise2(q*1.71+vec2(t*.5,t));
        float w=noise2(p*.22+vec2(t*.15,0.));
        vec3 col=mix(vec3(.016,.62,.58),vec3(.009,.135,.43),blue*.37+smoothstep(10.,62.,dist)*.62);
        col*=.68+.39*w+.17*n;
        vec4 clip=lakeView*vec4(pos,1.);
        vec2 uv=clip.xy/(2.*max(.001,clip.w))+.5;
        float edgeFade=1.-smoothstep(.45,.5,max(abs(uv.x-.5),abs(uv.y-.5)));
        vec2 drift=vec2((w-.5)*.008+(h-.5)*.009,(n-.52)*.019+(h-.5)*.009);
        vec3 mirror=texture2D(lakeImage,uv+drift).rgb;
        float facing=abs(cameraPosition.y-pos.y)/max(.01,dist);
        float fresnel=.16+.65*pow(1.-min(1.,facing),2.);
        col=mix(col,mirror*vec3(.84,.98,1.04),edgeFade*fresnel*(1.-blue*.13));
        col+=vec3(.09,.16,.21)*smoothstep(.77,.94,n*.59+h*.41);
        col+=vec3(.085,.15,.14)*pow(max(0.,1.-abs(h-.48)*2.),9.)*(1.-smoothstep(17.,45.,dist));
        float gleam=pow(max(0.,dot(normalize((cameraPosition-pos).xz),normalize(vec2(-.34,1.)))),28.);
        col+=vec3(1.,.97,.82)*smoothstep(.8-.1*gleam,.91-.07*gleam,n*.53+h*.47);
        float pool=length((p-splash)*vec2(.67,1.));
        if(pool<5.){
          float crest=sin(9.*pool-7.*time+2.4*w+1.6*n);
          float foam=.46*smoothstep(.58,.98,crest)+.64*(1.-smoothstep(1.,2.5,pool+n));
          col=mix(col,vec3(.79,.98,1.),min(1.,foam)*(1.-smoothstep(1.1,5.,pool)));
        }
        if(blue>.5||hull.w>.01){
          vec2 d=p-hull.xy, forward=vec2(sin(hull.z),cos(hull.z));
          if(blue<.5)d*=1.81;
          float aft=-dot(d,forward);
          float side=abs(dot(d,vec2(forward.y,-forward.x)));
          // The thin waterline follows the hull as it turns. Two rows of
          // broken foam spread astern once the boat has picked up speed.
          float rim=length(vec2(side/1.56,(aft+.18)/3.65));
          float edge=1.-smoothstep(.02,.17,abs(rim-1.05+.16*(h-.5)));
          float path=side-1.42-max(0.,aft)*.32+.52*(n-.5);
          float wash=(1.-smoothstep(.03,.46,abs(path))+.38*(1.-smoothstep(.01,.23,abs(path+.81))))
            *smoothstep(-2.4,.7,aft)*(1.-smoothstep(2.,12.,aft))*hull.w;
          col=mix(col,vec3(.83,1.,1.),clamp((edge*.64+wash)*smoothstep(.23,.7,.47*n+.53*h),0.,1.));
        }
        col=mix(col,vec3(.42,.82,.93),smoothstep(42.,145.,dist)*.95);
        if(night>.001){
          vec3 lagoon=col*vec3(.077,.102,.257)+vec3(.007,.006,.038);
          float glint=smoothstep(.69,.85,n*.53+h*.47);
          lagoon+=glint*gleam*vec3(.43,.76,1.);
          lagoon+=max(vec3(0.),mirror-.22)*edgeFade*fresnel*.87;
          col=mix(col,lagoon,night);
        }
        gl_FragColor=vec4(col,1.);
        #include <colorspace_fragment>
      }`}));return r.name="water",r.position.y=Vi,r.rotation.x=-Xi/2,i.add(r),s}function I_(i,t,e){let n=1e6;for(let s=1;s<e.length;s++){let[r,o,a]=e[s-1],[l,c,f]=e[s],p=l-r,d=c-o,h=cs(((i-r)*p+(t-o)*d)/(p*p+d*d));n=vc(n,yc(i-r-h*p,t-o-h*d)/ti(a,f,h))}return n}function p1(i,t,e,n,s=[],r){let a=1842,l=()=>(a=Math.imul(1664525,a)+1013904223>>>0)/4294967296,c=(Y,Q)=>ti(Y,Q,l()),f=Y=>Y[_c(l()*Y.length)],p=t==="coast",d=t==="farm",h=t==="town",g=t==="forest",x=t==="lake",m=t==="bank",u={value:0};A_(i,p,l,n,u),a=1842;let M=R_(i,p,r,u),w=new ui,b=new ui,y=new ui,C=new ui,E=new ui,P=new ui,v=d?[[-12.5,-6,1.1],[-12,-3,.95],[-10,-2.8,.95],[-5,-3.2,.93],[-2,-2,1.2],[2.6,1,1.6],[5.5,1,1.35],[8,-.1,1.2],[12,-3.6,1.25],[15.5,-4.8,1.3],[27,-4.8,1.45]]:m?[[-10.4,-3,1.45],[-8.3,-2,1.53],[-4.2,-.29,1.03],[-1,1,1.43],[3,.48,1.12],[6.7,.22,1.05],[9,-.49,1.04],[12.5,-2.68,1.28],[13.5,-5.6,1.07]]:h?[[0,-30,2],[0,20,2.5]]:x?[[-17.1,.05,1.76],[-14.2,-.5,1.28],[-11.5,.26,1],[-8.55,1.15,1],[-4.7,2.3,.91],[0,3.5,1.08]]:g?[[-15,-13,1.5],[-11,-8,1],[-2,-4,1.2],[2,0,1.2],[5,4,1],[12,11,1.4]]:[],_=Y=>Or(t,Y);function A(Y,Q){let H=d?je(Y-nh(Q))-3.2:90;return vc(Q-_(Y),H,34-je(Y)+_e(Q*.38),Q<0?100:(x?17:29)-Q+_e(Y*.41))}function S(Y,Q){let H=A(Y,Q);return(tn(ch(je(Y)-23,Q-11,g?-Q-10:0)/11)*(.9+2.5*zr(Y*.18,Q*.18))+(x?xc(Y,Q):m?gc(Y):0))*tn(H/2)-1.9*tn((.34-H)*.85)}function L(Y,Q){let H=I_(Y,Q,v),K=m&&Q>1?je(Y+.97-.77*_e(Q*.56))/1.25:d&&Q>0?je(Y-3.3-.77*_e(Q*.8))/1.23:99;return vc(H,K)}let D=wt(g?4100704:7187519),R=wt(g?10934352:13953882),T=wt(13869673),N=wt(16768664),z=wt(14726778),O=wt(16770998),k=162,J=h?145:113;for(let Y=0;Y<=J;Y++){let Q=ti(h?-38:-17,32,Y/J);for(let H=0;H<=k;H++){let K=ti(-37,37,H/k),ht=S(K,Q),mt=A(K,Q),U=zr(K*.47,Q*.47),I=zr(K*.13,Q*.13),W=l(),it=cs(I*.47+U*.47+.27*W-.12),_t=tn(.08+.64*zr(K*.21+777,Q*.24)+.28*U+.25*W),dt=Ke(D,R,it),Ht=L(K,Q),At=tn((1.18-Ht+U*.22+W*.15-.18)*2.75);At>0&&(dt=Ke(dt,Ke(T,N,_t),At)),p&&(dt=Ke(Ke(z,O,it),dt,tn((je(K)-23+U*4)*.24)+tn((Q-14)*.1)*.36)),mt<.5&&(dt=Ke(dt,p?wt(16118989):Ke(wt(8026461),wt(12961684),_t),tn((.52-mt)*2)));let Rt=b.point(K,ht,Q,dt);H&&Y&&mt>-.9&&b.strip(Rt-k-2,Rt-1,Rt,Rt-k-1)}}let lt=b.mesh(i,{ground:!0});lt.name="terrain",lt.material.color.setHex(16776958),yd(lt,.135);function tt(Y,Q,H,K,ht=0){let mt=[5268342,5724509,5928311][ht],U=[14277815,15060136,12503738][ht];y.puff(Y,Q,H,K*c(.72,1.25),K*c(.54,1.34),K*c(.6,1.2),wt(mt),wt(U),l()*10,6,3)}function j(Y,Q,H,K,ht){s.push({x:Y+ht*H/2,z:Q+ht*K/2,w:Math.abs(ht*H)+.86,d:Math.abs(ht*K)+.86});let mt=wt(6832171),U=wt(15842419);for(let I=0;I<=ht;I++){let W=Y+I*H,it=Q+I*K,_t=S(W,it);if(y.trunk(W,_t-.1,it,.02,1.14,0,.13,.095,mt,U),y.puff(W+.02,_t+1.04,it,.12,.073,.12,wt(11565388),wt(16768404),I,5,2),I===ht)break;for(let dt of[.37,.77])y.trunk(W,_t+dt,it,H,.03,K,.079,.072,mt,U,6)}}let ct=new ui;function nt(Y,Q,H,K){let ht=wt(f([16772293,16180430,15650467])),mt=wt(6899251),U=wt(f([14908229,12409399,14836533,10962993])),I=K,W=K*1.06,it=K*.85;y.box(Y,Q+W*.43,H,I*1.8,W*1.14,it*1.86,ht);for(let _t of[-1,1]){let dt=H+_t*it;y.face([Y-I,Q+W,dt],[Y+I,Q+W,dt],[Y,Q+1.87*W,dt],ht),y.box(Y,Q+W*.48,dt,I*1.89,.064,.086,mt),y.box(Y,Q+W,dt,I*1.96,.087,.085,mt);for(let At of[-.84,0,.84])y.box(Y+I*At,Q+W*.52,dt,.075,W,.097,mt);for(let At=0;At<2;At++){let Rt=Y+I*(At?.48:-.48);y.box(Rt,Q+W*.76,dt,.24,.29,.108,wt(5134433)),(!At||Y>0)&&ct.box(Rt,Q+W*.76,dt+.059*_t,.184,.235,.019,wt(At?16761688:16768917)),y.box(Rt,Q+W*.21,dt,.24,.29,.108,wt(7622978))}let Ht=Y+1.12*I*_t;if(y.face([Ht,Q+W*.94,H+it*1.16],[Ht,Q+W*.94,H-it*1.16],[Y,Q+W*1.93,H-it*1.16],Rn(U,_t===1?.8:1.1),[Y,Q+W*1.93,H+it*1.16]),x||g||m){let At=Y+_t*.913*I;for(let Rt of[.1,.54,.955])y.box(At,Q+W*Rt,H,.065,W*.08,it*1.9,mt);for(let Rt of[-.83,0,.83])y.box(At,Q+W*.5,H+it*Rt,.085,W,.077,mt);for(let Rt of[-.425,.425])y.box(At,Q+W*.74,H+it*Rt,.082,W*.24,I*.215,wt(4217201)),ct.box(At+.048*_t,Q+W*.74,H+it*Rt,.02,W*.198,I*.165,wt(16764010)),y.box(At,Q+W*.59,H+it*Rt,.138,W*.056,I*.33,wt(9915174));for(let Rt=1;Rt<=5;Rt++){let qt=Rt/6;y.box(ti(Ht,Y,qt),Q+W*(.951+.99*qt),H,.09,.05,it*2.32,Rn(U,_t>0?.7:.945))}}}y.box(Y,Q+W*1.92,H,.14,.084,it*2.36,Rn(U,1.25)),y.box(Y+I*.54,Q+W*1.46,H-it*.35,.22,W*.89,.24,ht)}function F(Y,Q,H,K,ht=!1,mt=!0){Math.abs(Y)<26&&Math.abs(H)<12&&s.push({x:Y,z:H,r:.35+.078*K});let U=wt(4797506),I=wt(12025169),W=l()*Wi;E.trunk(Y,Q-.14,H,.06*K*Fe(W),K*.6,K*.06*_e(W),K*.074,K*.033,U,I);let it=wt(ht?11093362:1334099),_t=wt(ht?16159419:f([6202932,3774536,8894516])),dt=wt(ht?16773624:14347620),Ht=mt?12:5;for(let At=0;At<Ht;At++){let Rt=At*2.39+W,qt=At/Ht,Lt=K*(.33-.27*qt)*c(.72,1.15),Wt=Y+Lt*Fe(Rt),ce=Q+K*(.57+.34*qt+l()*.09),ie=H+Lt*_e(Rt),Xt=K*c(.16,.27)*(mt?1:1.2);if(At<5){let G=Y+K*.028*Fe(W),st=Q+K*c(.22,.35),ut=H+K*.028*_e(W);E.trunk(G,st,ut,Wt-G,ce-st,ie-ut,K*.044,K*.011,U,I,5)}let me=Ke(it,_t,qt*.32),ot=Ke(_t,dt,.55+.43*qt);if(E.puff(Wt,ce,ie,Xt*1.26,Xt*.86,Xt,me,ot,Rt,mt?8:5,mt?5:3),!!mt){for(let G=0;G<5;G++){let st=G*1.25+Rt,ut=Xt*c(.6,.96),et=Xt*c(-.3,.6),xt=Wt+Fe(st)*ut,It=ce+et,Vt=ie+_e(st)*ut;E.puff(xt,It,Vt,Xt*.6,Xt*.45,Xt*.59,Ke(it,_t,cs(.25+et/Xt)),Ke(ot,dt,l()*.8),st,6,3)}for(let G=0;G<65;G++){let st=l()*Wi,ut=c(-1,1.3),et=Xt*c(1.08,1.56),xt=Wt+et*Fe(ut)*_e(st),It=ce+et*.71*_e(ut),Vt=ie+et*Fe(ut)*Fe(st),Kt=Xt*c(.029,.081),vt=.52*Kt,Yt=Ke(_t,dt,cs(l()*.72+.14+_e(ut)*.35)),Gt=.46*_e(st*8);E.face([xt-Kt,It-Gt*Kt,Vt],[xt,It+vt,Vt+.01],[xt+Kt,It+Gt*Kt,Vt-vt],Yt,[xt,It-vt,Vt+.02])}}}}function q(Y,Q,H,K,ht=1){Math.abs(Y)<26&&Math.abs(H)<11&&s.push({x:Y,z:H,r:.33+.059*K});let mt=Rn(wt(1460051),ht),U=Rn(wt(7451484),ht);if(E.trunk(Y,Q-.2,H,0,K*.79,0,K*.048,K*.021,wt(4337202),wt(11170900),5),g&&K>3.7){let I=rr(Math.floor(Y*10),Math.floor(H*10))*Wi;for(let W=0;W<6;W++){let it=K*(.226-.024*W),_t=K*(.191+.127*W),dt=I+2.4*W,Ht=_e(I)*.016*K*W/5,At=Ke(Rn(mt,.76),U,W*.094),Rt=Ke(U,wt(12445821),W*.058),qt=E.point(Y+Ht,Q+_t+K*(.3-.012*W),H,Rt);for(let Lt=0;Lt<=22;Lt++){let Wt=Wi*Lt/22+dt,ce=Fe(Wt),ie=_e(Wt),Xt=(Lt%2?.73:1)*(.95+.13*_e(7*Wt+I)),me=it*Xt,ot=_t+it*(Lt%2?.16:-.105)+.115*it*_e(3*Wt),G=cs(.46-.3*ce+.15*ie+.14*Fe(Lt*3.57+I)),st=E.point(Y+Ht+me*ce,Q+ot,H+me*ie,Ke(At,Rt,G*.3));E.point(Y+Ht+me*.64*ce,Q+ot+.54*it,H+me*.64*ie,Ke(At,Rt,G)),Lt&&(E.strip(st-2,st,st+1,st-1),E.index.push(st-1,st+1,qt))}}return}for(let I=0;I<4;I++){let W=K*(.255-.04*I);E.trunk(Y,Q+K*(.12+I*.157),H,0,K*.4,0,W,0,mt,U,9)}}function Z(Y,Q,H,K){let ht=S(Y,Q),mt=l()*Wi;if(ht<-.05)return;let U=wt(f([4756029,5607214,7841835,4687434])),I=wt(f([11392059,15916911,13888340,9555541]));for(let dt=0;dt<4;dt++){let Ht=dt*Wi/4+mt,At=Fe(Ht),Rt=_e(Ht),qt=Y+At*H*.22,Lt=Q+Rt*H*.22,Wt=H*c(.12,.28),ce=c(.45,1.3)*H,ie=C.point(qt-Rt*Wt,ht-.02,Lt+At*Wt,U);C.point(qt+Rt*Wt,ht-.02,Lt-At*Wt,U),C.point(qt+At*H*.6,ht+ce,Lt+Rt*H*.6,I),C.index.push(ie,ie+1,ie+2)}if(!K)return;let W=ht+H*1.3,it=H*.45,_t=wt(K);for(let dt=0;dt<5;dt++){let Ht=dt*1.256+mt,At=Fe(Ht)*it,Rt=_e(Ht)*it,qt=W-Rt*.42+je(At)*.3;C.face([Y,W,Q],[Y+At*.65-Rt*.4,qt,Q+Rt*.65+At*.3],[Y+At,qt+it*.14,Q+Rt],_t,[Y+At*.65+Rt*.4,qt,Q+Rt*.65-At*.3])}C.face([Y-it*.34,W,Q],[Y,W+it*.5,Q-it*.25],[Y+it*.32,W,Q],[255,188,36],[Y,W-it*.12,Q+it*.31])}for(let Y=0;Y<4200;Y++){let Q=c(-27,27),H=c(-12,14),K=L(Q,H),ht=A(Q,H);if(K<1.12||ht<.18||p&&je(Q)<22||d&&Q>-21&&Q<-3&&H>-2&&H<6.4||zr(Q*.31,H*.39)<.36&&ht>2&&K>1.4)continue;let U=ht<1.9||K<1.44||H<-7||je(Q)>21,I=c(.09,.22)*(U?1.35:.87);if(Z(Q,H,I),l()<(U?.19:.032)){let W=f([16775654,16775406,16767798,16750519,16742524,14137855]);for(let it=0;it<6;it++)Z(Q+c(-.41,.41),H+c(-.4,.4),c(.14,.29),W)}}if(v.length)for(let Y=0;Y<820;Y++){let Q=c(-17,16),H=c(-10,12);if(L(Q,H)>.89||A(Q,H)<.6)continue;let K=c(.04,.32);y.puff(Q,(x||m?S(Q,H):0)+.005,H,K*1.4,.026+K*.058,K,Rn(wt(14002295),c(.89,1)),wt(16772547),Y,6,2)}for(let Y=0;Y<78;Y++){let Q=Y*Wi/78,H=Fe(Q)*c(26,33),K=_e(Q)*c(17,27),ht=S(H,K);if(ht<0||p&&K<-2||h&&K<0||m&&K>8&&je(H)<24||x)continue;let mt=g&&H<-20&&K<-8?Math.min(H,-29.8):H;Y%5===0?F(mt,ht,K,c(3.8,6),l()<.22,!1):q(mt,ht,K,c(3,8))}if(d||h)if(d){j(-23,-2.9,1.76,0,5),j(-6.4,-6.15,1.95,0,4),j(9.3,-6.4,1.77,0,4),j(-22.8,7.35,1.87,0,6),j(-4.7,7.35,1.69,0,3);for(let[Y,Q,H,K]of[[-20,-5.4,8,!0],[-25,-3,5],[-7.8,-7.7,5.65,!0],[14.6,-7.6,5.4],[26.2,6.9,5.8,!0],[10,10,4.2],[-17,10.4,5.6]])F(Y,S(Y,Q),Q,H,K);for(let Y=0;Y<126;Y++){let Q=c(-10,15),H=nh(Q)+f([-1,1])*c(3,3.75);je(Q+4.8)>2&&tt(H,-.18,Q,c(.21,.76))}for(let Y=0;Y<25;Y++){let Q=(Y-12)*.42,H=Si.x+Q,K=Si.z,ht=md(H),mt=-1.2+1.97*w_(ch(0,1-(Q/3.46)**2));w.box(H,(ht+mt)/2,K,.423,ht-mt,3.3,wt(11380373));for(let U of[-1,1]){let I=K+U*1.57;y.box(H,ht+.23,I,.415,.49,.29,Rn(wt(14141094),c(.77,1.05))),y.box(H,ht+.51,I,.43,.12,.36,wt(14734524)),y.box(H,mt+.11,I,.409,.29,.36,wt(13154717)),Y%6===0&&(y.box(H,ht+.31,I,.43,.76,.43,wt(12893608)),y.box(H,ht+.71,I,.56,.15,.55,wt(15127471)))}}}else for(let Y of[-1,1]){F(Y*24,0,2,7,!0);for(let Q of[5,15,23])F(Y*Q,0,-13,c(4,6),l()<.62);for(let Q=0;Q<22;Q++){let H=Y*(Q+.5)+Y*2.7;y.box(H,1.42,-16,.996,3.1,1.74,wt(Q%2?13287344:14076337)),y.box(H,3.29,-16,.61,.66,1.7,wt(14999240))}}for(let Y=0;Y<110;Y++){let Q=c(-31,31),H=_(Q)+c(-.33,.41);!h&&(!p||je(Q)>22)&&tt(Q,-.18,H,c(.11,.53),p?1:0)}let X,at;if(g){let Y=new ui,Q=new ui;h1(y,ct,Y,Q),X=Y.mesh(i,{shadows:!0}),X.name="approach",at=Q.mesh(i),at.material.fog=!1;for(let H of[-1,1]){let K=H<0?-29.23:.28;y.puff(K,0,-18.5,3.32,2.45,2.82,wt(2836313),wt(11917684),H,9,5),y.box(K,1.73,-18.37,2.77,1.48,3.67,wt(9732477)),nt(K,4.66,-18.37,1.62);let ht=K+H*3.23;y.box(ht,1.04,-18.43,5.35,3.06,3.44,wt(7760498)),y.box(ht,4.56,-18.43,5.35,.6,3.68,wt(11178095));for(let U of[-1,1])y.box(ht,3.44,-18.43+U*1.61,5.35,2.14,.47,wt(9007985)),y.box(ht,4.38,-18.43+U*1.61,5.46,.21,.64,wt(15844241));let mt=ht+H*2.46;y.box(mt,2.4,-18.43,.46,5,3.6,wt(3557723));for(let U=0;U<4;U++){let I=-20.25+1.12*U,W=mt+H*.21*Fe(U),it=4.91+.76*_e(U+.25);y.trunk(W,-.69,I,-.21*H,it+1,.14,1.14,.92,wt(2506323),wt(6261113),9),y.puff(W,it+.23,I,1.13,.44,1.14,wt(2384729),wt(9816411),U),E.puff(W+H*.29,it+.41,I,.82,.4,.72,wt(3306062),wt(11852390),U),U%2===0&&E.puff(W+.5*H,it*.55,I+.34,1.02,.35,.86,wt(1923402),wt(8958538),U)}for(let U=0;U<11;U++){let I=K+H*(1.57+U*.42),W=-16.73+.26*_e(U*3.24),it=1.49+.56*Fe(U*2.4)+U*.26;y.puff(I,it*.44,W,.89,it*.78,.83,wt(2770524),wt(7967620),U),E.puff(I,4.88,-17.04,.66,.49,.77,wt(1333094),wt(12242794),U),U%3===0&&E.puff(I,it*1.15,W,.89,.39,1.03,wt(2448465),wt(11851114),U)}q(ht,4.38,-18.4,3.86);for(let U of[-1,1]){let I=-18.37+U*1.42;y.box(K,3.48,I,2.57,2.3,.58,wt(14007186));for(let W of[2.45,4.48])y.box(K,W,I,2.82,.19,.74,wt(6898739));for(let W of[-1.16,.03,1.16])y.box(K+W,3.53,I,.125,2.12,.68,wt(7817017))}}for(let H=0;H<17;H++){let K=-39+H*2.04,ht=-32+1.45*_e(H),mt=2.1+1.05*Fe(H*.58);y.puff(K,0,ht,4.6,mt,4,wt(2506072),wt(8567653),H,9,5),q(K,mt*.7,ht-.9,c(3.72,7.22),.91),H%3!==0&&H<15&&nt(K,mt*.66,ht+1.62,c(.86,1.32))}for(let[H,K,ht]of[[-23,-10.4,9],[-19.2,-10.6,7.2],[-17.9,-11.2,9.3],[-10.1,-10.92,7.7],[-8.65,-11.6,5.1],[-2.06,-11.39,8.37],[-.69,-11.65,5.06],[12.87,-11.3,6.68],[14.53,-11.4,9.19],[19.45,-11.44,8.28],[21,-10.33,6.41]])q(H,S(H,K),K,ht,1.17);F(-17.78,0,-11.5,5.35,!0),F(3.11,0,-11.56,5.28,!0);for(let H=0;H<120;H++){let K=c(-23,23),ht=c(-11.6,-10.33);if(je(K+14)<2.38)continue;let mt=c(.29,.87);E.puff(K,S(K,ht)+.14,ht,mt,mt*c(.44,1.21),mt,wt(1529705),wt(H%4===0?15906169:11328349),H)}for(let H of[-1,1]){let K=-14+2.5*H;for(let ht=0;ht<6;ht++)y.box(K,ht*.65+.32,-11,ht===0||ht===5?1.42:1.15,.64,1.25,wt(ht%2?10922638:13158046));F(H*22.9,0,-5,9,H===1),F(H*25,0,4,7.5)}for(let H=0;H<15;H++){let K=H*Xi/15,ht=(H+.97)*Xi/15,mt=(_t,dt,Ht)=>[-14+dt*Fe(_t),3.9+dt*_e(_t),Ht],U=mt(K,1.96,-10.38),I=mt(ht,1.96,-10.38),W=mt(ht,3,-10.38),it=mt(K,3,-10.38);y.face(it,U,I,wt(H%3===0?12502429:14276016),W),y.face(U,mt(K,1.96,-11.7),mt(ht,1.96,-11.7),wt(8681833),I),l()<.74&&E.puff(...mt(K,3,-10.85),.63,.36,.55,wt(3366464),wt(12241988),K);for(let _t=0;_t<3;_t++){let dt=-14+2.84*Fe(K)+.11*_t,Ht=3.92+2.87*_e(K),At=.4+1.2*rr(_t,H);for(let Rt=0;Rt<7;Rt++){let qt=.14-.014*Rt;E.puff(dt+.076*_e(Rt),Ht-Rt*At*.14,-10.32,qt,.156,qt*.7,wt(Rt>2?9722026:2517840),wt(Rt>2?16762622:11984737),Rt,5,2)}}}}if(m){for(let[Y,Q,H,K]of[[-15,-5.68,8.2,1],[-19,-8,6],[-18,1,6.8],[-22,4,7.1,1],[17.9,-7.4,7,1],[20.8,-4,5],[21,3,5.4],[22,6,6.7,1]])F(Y,S(Y,Q),Q,H,K);for(let[Y,Q]of[[-16,-8.2],[-18.3,-5.9],[-13.9,-9.2],[-11.5,-8.65],[21,-9],[19,-8]])q(Y,S(Y,Q),Q,c(4.6,7));j(-20,4.75,1.74,0,4),j(13.2,4.34,1.75,0,5);for(let Y=0;Y<116;Y++){let Q=c(-23,23),H=_(Q)+c(.48,1.52);tt(Q,S(Q,H)-.23,H,c(.32,.96),2)}for(let Y=0;Y<212;Y++){let Q=c(-17.2,17.2),H=c(-8.8,7.41),K=L(Q,H);if(K<1.28||K>2.05||je(Q)<2.1)continue;let ht=f([16776415,16758734,16756564,14203391]);for(let mt=0;mt<5;mt++)Z(Q+c(-.26,.26),H+c(-.26,.26),c(.14,.39),ht)}for(let Y=0;Y<2e3;Y++){let Q=c(4,21),H=c(-9.2,4.03);if(L(Q,H)<1.53||yc(Q-13.48,H+5.63)<2.68||zr(Q*.26,H*.29)<.32)continue;let K=S(Q,H),ht=c(.48,.96),mt=.12*_e(Q*3+H)+.07,U=Rn(wt(16764239),c(.81,1.09));C.face([Q-.029,K-.04,H],[Q+.029,K-.04,H],[Q+mt+.014,K+ht,H],U,[Q+mt-.014,K+ht,H]),C.face([Q,K,H+.05],[Q+.31,K+ht*.75,H],[Q,K+ht*.23,H-.08],wt(14993472));for(let I=-1;I<=1;I+=2){let W=Q+mt,it=K+ht;C.face([W-.054,it,H+.035*I],[W+mt*.58,it+.238,H],[W+.054,it+.034,H-.035*I],wt(16770963),[W,it-.14,H])}}}if(g||x||d||m){let Y=g?8:x?$o:m?-20:-21,Q=g?-24:m?-32:-55;for(let H=0;H<22;H++){let K=c(-11,11),ht=c(4,8),mt=g&&Y+K<4?5*tn((4-Y-K)/4):0;y.puff(Y+K,0,Q-je(K)*.24-mt,c(2.5,4),ht,3.2,wt(3295572),wt(9610619),K,8,5),q(Y+K,ht*.76,Q-2-mt,c(2,4))}y.box(Y,2.83,Q+1.12,5.3,6.94,2.2,wt(4286066));for(let H of[-1,1])for(let K=0;K<17;K++){let ht=K*2.32+H,mt=Y+H*(2.77+K*.61+.42*Fe(ht)),U=g?6*tn((3.4-mt)/3.13):0,I=Q+2.7-je(mt-Y)*.21+.58*_e(ht)-U,W=6.23-K*.2+1.32*Fe(ht*.53);y.trunk(mt,-.7,I,.16*H,W+.7,-.41,1.58,1.12,wt(2504779),wt(8362883),7),y.puff(mt,W,I-.4,1.44,.62,1.52,wt(3171412),wt(10734939),ht),y.puff(mt,W*.26,I+1.1,1.39,W*.36,1.18,wt(2440788),wt(5339496),ht),y.puff(mt,W*.61,I+1.1,1.16,.41,.79,wt(3435088),wt(8565820),ht),K%2&&q(mt,W+.29,I-.72,2.32+.81*Fe(ht))}if(x){for(let mt of[-1,1])for(let U=0;U<35;U++){let I=U*2.32+mt,W=Y+mt*(2.95+c(.3,10)),it=Q+5.42-je(W-Y)*.2+_e(I)*.6,_t=c(.63,2.1);tt(W,-.55,it,_t,2),U%3===0&&q(W,_t*.4-.48,it,c(.95,2.3)),U%4===1&&E.puff(W,_t*.48,it,1.12,.73,1,wt(1660492),wt(11395956),U),U%6===0&&F(W,4.9+.8*Fe(I),it-2.6,c(1.48,3.26),U===12||U===30,!1)}let H=Y+5.67,K=Q+6.16,ht=wt(10050098);for(let mt=0;mt<15;mt++){let U=mt<10?1.06:1.06-(mt-9)*.195,I=K-1.96+mt*.376;if(y.box(H,U,I,mt<10?5.7:1.75,.166,.376,Rn(ht,mt%2?1.12:1)),mt%3===1)for(let W of[-1,1]){let it=H+W*(mt<10?2.7:.78);y.trunk(it,-1,I,0,1.81+U,0,.118,.13,wt(5516835),wt(12747846)),y.puff(it,U+.85,I,.18,.082,.18,wt(11963212),wt(16768413))}}nt(H,1.22,K-.49,1.79),y.box(H,1.8,K+1.05,.73,1.24,.17,wt(6570283)),y.box(H-.24,1.77,K+1.16,.094,.13,.064,wt(16763737)),y.box(H-1.95,2.63,K+.94,.09,3.3,.09,ht),y.box(H-2.32,3.78,K+.94,.78,.676,.071,wt(12138797)),y.box(H-2.32,3.78,K+.99,.43,.28,.052,wt(16772794)),y.box(H+1.87,1.47,K+.51,.69,.67,.78,ht),y.box(H+1.87,1.48,K+.51,.135,.712,.81,wt(16757335))}C_(i,Y,Q,M.time,u),(g||m)&&E_(i,Y,Q,M.time,u),M.splash.value.set(Y,Q+6);for(let H=0;H<24;H++){let K=Y+(H-12)*.19;P.puff(K,c(-.39,-.24),Q+c(5.3,6.6),.55,c(.31,.83),.95,wt(9231327),wt(16777215),K,6,3)}}if(p||x){let{x:Y,start:Q}=os(t),H=Q-1;if(x){F(Jo.x,S(Jo.x,Jo.z),Jo.z,Jo.size,!0),j(-22.95,-3.6,0,1.89,4),j(-22.95,3.96,1.78,3);for(let mt=0;mt<53;mt++){let U=c(-26,-10),I=c(-8.45,-5.7);tt(U,S(U,I)-.18,I,c(.41,1.37),2)}for(let mt=0;mt<235;mt++){let U=c(-20.1,-2.3),I=c(-3.63,5.21);if(L(U,I)<1.24||U<-14.5&&I<.4)continue;let W=f([16774393,15259903,10001151,16766308,16748208]);for(let it=0;it<4;it++)Z(U+c(-.25,.25),I+c(-.25,.25),c(.16,.33),W)}}else F(-24,0,-4.8,6),F(24.5,0,-3,6);for(let mt=0;mt<17;mt++){let U=H+1-mt*.58;if(w.box(Y,.14,U,3.4,.16,.56,Rn(wt(11303239),c(.8,1.14))),mt%4===0)for(let I of[-1,1])y.trunk(Y+I*1.52,-1,U,0,1.93,0,.15,.16,wt(6700074),wt(13608556)),y.puff(Y+I*1.52,.92,U,.17,.055,.17,wt(9393724),wt(15650452))}for(let mt of[-1,1])for(let U=0;U<16;U+=4){if(!x&&mt<0&&U===8)continue;let I=Y+mt*1.52,W=Q-U*.58;for(let it=0;it<6;it++){let _t=dt=>.88-.21*_e(Xi*dt/6);y.trunk(I,_t(it),W-it*2.32/6,0,_t(it+1)-_t(it),-2.32/6,.032,.032,wt(7618848),wt(15649414),5)}}let K=Y+2.86,ht=H-3.8;for(let mt=0;mt<=14;mt++){let U=mt/7-1,I=.78*(1-U*U),W=.14+.18*U*U,it=[[-I,W],[-I*.95,W-.08],[-I*.84,-.23],[-I*.55,-.6],[I*.55,-.6],[I*.84,-.23],[I*.95,W-.08],[I,W],[I*.86,W],[I*.62,-.21],[-I*.62,-.21],[-I*.86,W]],_t=[15908467,2781291,7684403,5845289,7684403,2781291,15908467,16767650,9786680,6501935,9786680,16767650];for(let dt=0;dt<it.length;dt++){let[Ht,At]=it[dt],Rt=it.length,qt=P.point(K+Ht,At,ht+U*1.82,wt(_t[dt]));if(mt){let Lt=dt===Rt-1?qt-Rt+1:qt+1;P.strip(qt-Rt,Lt-Rt,Lt,qt)}}}for(let mt of[-.56,.56])P.box(K,.088,ht+mt,1.28,.083,.31,wt(14788455));P.trunk(K-.73,.15,ht,.93,.045,2.18,.031,.042,wt(7815466),wt(15313514))}if(!h)for(let[Y,Q,H]of[[-8,-29,2.9],[x?-18:-14,-38,1.9],[x?2.1:7,x?-18.6:-20,1.66],[39,-24,2.3]])P.puff(Y,-.35,Q,H*.48,H*.112,H*.19,wt(4533287),wt(13270590),3,8,3),P.trunk(Y,-.3,Q,0,H,0,.027,.02,wt(4533287),wt(15642455),4),P.face([Y,-.24+H,Q],[Y,H*.2-.24,Q],[Y-H*.41,H*.2-.29,Q],wt(16774877)),P.face([Y+.04,H*.73-.24,Q],[Y+.04,H*.21-.24,Q],[Y+H*.3,H*.29-.24,Q],wt(16372885));if(!p&&!g){let Y=h?0:x?24:m?1.62:21,Q=h?-24:x?-47:m?-49:-36,H=(ht,mt)=>h?0:3.1-5*tn((yc((ht-Y)*.76,mt-Q)-8.8)/8);if(!h){let ht=new ui;for(let mt=0;mt<=28;mt++)for(let U=0;U<=46;U++){let I=Y+U-23,W=Q+(mt-14)*1.29,it=H(I,W),_t=ht.point(I,it,W,Ke(wt(3705952),wt(12246104),l()));U&&mt&&ht.strip(_t-48,_t-1,_t,_t-47)}ht.mesh(i)}let K=e("castle");K.position.set(Y,H(Y,Q),Q),K.rotation.y=h||m?0:-.25,K.scale.setScalar(h||m?1:x?.91:.77),i.add(K);for(let ht=0;ht<16;ht++){let mt=ht/15*Xi-Xi/2,U=Y+(h?13.5:15.4)*_e(mt),I=Q+(h?4:10.18)*Fe(mt)+c(.2,1.58);if(h&&je(U)<6.5||(x||m)&&je(U-Y)<2.35)continue;let W=H(U,I);if(ht%3===0)F(U,W,I,c(2.9,4.1),l()>.42,!1);else if(h&&ht%4===1){let it=e("cottage");it.position.set(U,W-.1,I),it.scale.setScalar(c(.48,.67)),it.rotation.y=c(-.6,.6),i.add(it)}else nt(U,W,I,c(.9,1.43));for(let it=0;it<3;it++){let _t=U+c(-1.82,1.9),dt=I+c(.95,2.6);(!x||je(_t-Y)>1.8)&&q(_t,H(_t,dt)-.12,dt,c(1.3,3.2))}}if(x||m){for(let ht=0;ht<126;ht++){let mt=-1.65+ht*3.3/125,U=c(13.36,15.37),I=Y+U*_e(mt)/.76,W=Q+U*Fe(mt);je(I-Y)<1.9||(tt(I,-.38,W,c(.38,1.28),ht%4===0?1:2),ht%2===0&&E.puff(I,.414,W-.43,.95,.67,.91,wt(2377531),wt(11459912),mt,6,3))}for(let ht=0;ht<24;ht++){let mt=Q+8.2+ht*.315,U=3.15-3.05*tn((mt-Q-9)/6.4);y.box(Y,U*.5-.32,mt,2.35,U+.64,.365,wt(ht%3?14794641:16179121));for(let I of[-1,1]){let W=Y+I*1.2;y.box(W,U+.098,mt,.29,.36,.33,wt(11835002)),ht%6===0&&(y.box(W,U+.42,mt,.43,1.13,.43,wt(12296581)),y.puff(W,U+1.05,mt,.26,.25,.28,wt(12949067),wt(16777151)))}}for(let ht=0;ht<16;ht++){let mt=Q+15.8+ht*.39;if(y.box(Y,.009,mt,3,.19,.382,wt(ht%2?11036740:13404232)),ht%5===0)for(let U of[-1,1])y.box(Y+U*1.34,-.13,mt,.23,1.68,.24,wt(7291689))}}}if(p){y.puff(25,-2,-50,19,4.7,9,wt(3229269),wt(9681497),3,18,7);for(let H=0;H<5;H++){let K=2.05-.23*H,ht=wt(H%2?14891321:16773589);y.trunk(25,H*1.65+1,-50,0,1.68,0,K,K-.22,Rn(ht,.6),ht,14)}y.trunk(25,9.2,-50,0,.34,0,1.42,1.42,wt(2438993),wt(6316662),14),y.trunk(25,9.54,-50,0,1.25,0,.78,.78,wt(16222533),wt(16776389),14),y.trunk(25,10.79,-50,0,1.56,0,1.34,0,wt(9449775),wt(15554388),12);for(let H=0;H<14;H++)q(25+c(-10,10),.79,-50+c(-3,3),c(2.1,4.2))}C.mesh(i).name="meadow",w.index.length&&w.mesh(i,{shadows:!0}),y.mesh(i,{shadows:!0}).name="masonry";let Tt=E.mesh(i,{shadows:!0});Tt.name="grove",yd(Tt,.23,!0);let B=P.index.length?P.mesh(i):null,Et=i.children.filter(Y=>Y!==at&&Y.material?.isMeshBasicMaterial).map(Y=>Y.material),Ct=new jt(.12,.168,.37),Dt=ct.index.length?ct.mesh(i):null;return Dt&&(Dt.visible=!1,Dt.material.fog=!1),(Y,Q,H,K=0,ht=!1)=>{if(u.value!==K){u.value=K,Dt&&(Dt.visible=K>.43,Dt.material.color.setScalar(tn((K-.43)*2.5)));for(let mt of Et)mt.color.setHex(16777215).lerp(Ct,K)}X&&(X.visible=!ht,at.visible=!ht&&Dt.visible,at.material.color.copy(Dt.material.color)),M.time.value=Y,Q?M.hull.value.set(Q.position.x,Q.position.z,Q.rotation.y,H):M.hull.value.w=0,B&&(B.position.y=.055*_e(1.25*Y))}}var _d=new Map,Bn=Math.PI,lh=2*Bn,{cos:Qo,sin:Mc}=Math,en=[-1,1],Ko=16772553,we=6567978,di=9720631,fh=4007472,or=12020536,pi=16430914,ei=3424346,hh=[12010537,14112306,14966580,14640955,13060395,13783092,15825990],vd=[3360898,3889045,5270956,5334944,3559303],m1=[1591161,2315405,2125482,2979756,3040151],ni=[11180686,12825242,13417631,12102303,13681063],In=[15326928,16379611,15787998,16181454,15129022],Md=[6656824,11257414,4618556,9549109],bd=[16773577,16743309,16759879,15948694,16760022];function P_(){let t=new Uint8Array(65536),e=37;for(let s=0;s<128;s++)for(let r=0;r<128;r++){e=e*16807%2147483647;let o=4*(r+s*128),a=232+6*Mc((r+3*Qo(s*.19635))*.3927)+5*Qo(s*.7854+r*.09817)+12*e/2147483647;t[o]=t[o+1]=t[o+2]=a,t[o+3]=255}let n=new Ks(t,128,128);return n.wrapS=n.wrapT=js,n.magFilter=Gn,n.minFilter=bi,n.generateMipmaps=n.needsUpdate=!0,n}var g1=new nn({vertexColors:!0,map:P_(),side:ye}),Sd={value:0};g1.onBeforeCompile=i=>{i.uniforms.windowLight=Sd,i.vertexShader=`attribute float glass; varying float lantern;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 lantern=glass;`),i.fragmentShader=`uniform float windowLight; varying float lantern;
`+i.fragmentShader.replace("#include <emissivemap_fragment>",`
    #include <emissivemap_fragment>
    totalEmissiveRadiance+=vec3(1.3,.58,.085)*lantern*windowLight;`)};function L_(i){let t=new le;t.name=i;let e=193;function n(){return e=e*16807%2147483647,e/2147483647}let s=F=>F[Math.floor(n()*F.length)],r=new Map;function o(F){return r.has(F)||r.set(F,new jt(Math.abs(F)).multiplyScalar(F<0?1.9:1)),r.get(F)}let a=[],l=[],c=[],f=[],p=[],d=new ge,h=(...F)=>new $(...F);function g(F,q,Z,X,at,Tt=1,B=0){let Et=d;d=Et.clone().multiply(new ge().makeTranslation(F,q,Z)).multiply(new ge().makeRotationY(X)),B&&d.multiply(new ge().makeRotationZ(B)),Tt!==1&&d.scale(h(Tt,Tt,Tt)),at(),d=Et}function x(F,q,Z,X,at,Tt=1,B=1){let Et=a.length/3,Ct=o(F),Dt=h(...q),Y=Dt.distanceTo(h(...Z))*.65,Q=Dt.distanceTo(h(...at||X))*.65;function H(K,ht,mt,U){Dt.set(...K).applyMatrix4(d),a.push(Dt.x,Dt.y,Dt.z),l.push(Ct.r*U,Ct.g*U,Ct.b*U),p.push(F<0||F===3559545||F===3164279?U:F===3424347?.75*U:0),f.push(ht,mt)}H(q,0,0,Tt),H(Z,Y,0,Tt),H(X,Y,Q,B),c.push(Et,Et+1,Et+2),at&&(H(at,0,Q,B),c.push(Et,Et+2,Et+3))}function m(F){let q=new xe;q.setAttribute("position",new te(a,3)),q.setAttribute("color",new te(l,3)),q.setAttribute("glass",new te(p,1)),q.setAttribute("uv",new te(f,2)),q.setIndex(c),q.computeVertexNormals();let Z=new oe(q,g1);return Z.name=F,Z.castShadow=Z.receiveShadow=!0,a=[],l=[],c=[],f=[],p=[],t.add(Z),Z}function u(F,q,Z,X,at,Tt,B,Et=.85,Ct=1){let Dt=q-at/2,Y=q+at/2,Q=Z-Tt/2,H=Z+Tt/2,K=X+B/2,ht=X-B/2;x(F,[Dt,Q,K],[Y,Q,K],[Y,H,K],[Dt,H,K],Et,Ct),x(F,[Y,Q,ht],[Dt,Q,ht],[Dt,H,ht],[Y,H,ht],Et,Ct),x(F,[Y,Q,K],[Y,Q,ht],[Y,H,ht],[Y,H,K],Et,Ct),x(F,[Dt,Q,ht],[Dt,Q,K],[Dt,H,K],[Dt,H,ht],Et,Ct),x(F,[Dt,H,K],[Y,H,K],[Y,H,ht],[Dt,H,ht]),x(F,[Y,Q,K],[Dt,Q,K],[Dt,Q,ht],[Y,Q,ht],.65,.65)}function M(F,q,Z,X,at=X){let Tt=h(...q),B=h(...Z),Et=B.clone().sub(Tt),Ct=B.add(Tt).multiplyScalar(.5),Dt=new ln().setFromUnitVectors(h(0,1,0),Et.clone().normalize()),Y=d;d=Y.clone().multiply(new ge().compose(Ct,Dt,h(1,1,1))),u(F,0,0,0,X,Et.length(),at),d=Y}function w(F,q,Z,X,at,Tt,B,Et=12,Ct=.87,Dt=1,Y=!0){let Q=(H,K,ht)=>[q+K*Mc(lh*(H-.5)/Et),ht,X+K*Qo(lh*(H-.5)/Et)];for(let H=0;H<Et;H++){let K=Q(H,at,Z),ht=Q(H+1,at,Z),mt=Q(H+1,Tt,Z+B),U=Q(H,Tt,Z+B),I=Array.isArray(F)?s(F):F;x(I,K,ht,mt,Tt?U:null,Ct,Dt),Y&&(x(I,ht,K,[q,Z,X]),Tt&&x(I,U,mt,[q,Z+B,X]))}}function b(F,q,Z,X,at,Tt=at,B=at){let Et=[q-at,Z,X],Ct=[q,Z,X+B],Dt=[q+at,Z,X],Y=[q,Z,X-B];for(let Q of en){let H=[q,Z+Q*Tt,X],K=Q===1?1.2:.62;x(F,Et,Ct,H,null,.93,K),x(F,Ct,Dt,H,null,.92,K),x(F,Dt,Y,H,null,.93,K),x(F,Y,Et,H,null,.9,K)}}function y(F,q,Z,X,at,Tt,B=ni){for(let Et=0;Et<Tt;Et++){let Ct=X/Tt;u(s(B),F-X/2+Ct*(Et+.5),q,Z+n()*.015,Ct-.014,at-.014,.075,.75,1.05)}}function C(F,q,Z,X,at=8){u(we,F,q-.06,Z,X,.16,.24),u(or,F,q,Z,X+.05,.055,.265);let Tt=s(bd);for(let B=0;B<at;B++){let Et=F+(B/(at-1)-.5)*X*.94,Ct=q+.05+.035*n(),Dt=Z+.03*n();b(s(Md),Et,Ct,Dt,.119,.087,.13),b(B%3===0?s(bd):Tt,Et,Ct+.067,Dt+.057,.055,.061,.052),B%3===1&&b(s(Md),Et,Ct-.07,Dt+.1,.046,.13,.06)}}function E(F,q,Z,X=.57,at=.71,Tt=!0){u(fh,F,q,Z,X+.14,at+.14,.08),u(-16760145,F,q,Z+.05,X,at,.035,1.15,.61);for(let B of en)u(we,F+B*(X/2+.028),q,Z+.071,.08,at+.12,.09),u(di,F,q+B*(at/2+.047),Z+.07,X+.21,.092,.14);u(we,F,q,Z+.087,.035,at,.06),u(we,F,q+.03,Z+.09,X,.036,.06),Tt&&C(F,q-at/2-.07,Z+.18,X+.17)}function P(F,q,Z,X,at,Tt,B=11){for(let Et=0;Et<B;Et++){let Ct=Et*Bn/B,Dt=(Et+1)*Bn/B,Y=(Q,H)=>[q+H*Qo(Q),Z+H*Mc(Q),X];x(Array.isArray(F)?s(F):F,Y(Ct,at),Y(Ct,Tt),Y(Dt,Tt),Y(Dt,at),.8,1)}}function v(F,q,Z,X,at,Tt){u(F,q,Z+Tt/2,X,at*2,Tt,.04);for(let B=0;B<10;B++){let Et=Ct=>[q+at*Qo(Ct*Bn/10),Z+Tt+at*Mc(Ct*Bn/10),X+.02];x(F,[q,Z+Tt,X+.02],Et(B),Et(B+1))}}function _(F,q){u(s(ni),F,.06,q+.17,1.08,.12,.45),u(s(ni),F,.139,q+.11,.93,.062,.33),v(fh,F,.15,q+.025,.454,1.02-.15);for(let X=-3;X<=3;X++){let at=.106*X,Tt=1.02-.17+Math.sqrt(.367**2-at**2);u([or,di,10771251,12810045][X+3&3],F+at,.17+Tt/2,q+.07,.099,Tt,.042)}for(let X of en)u(we,F+X*.419,.594,q+.089,.099,.85,.113);P(we,F,1.02,q+.148,.37,.47),P(di,F,1.02,q+.15,.465,.51);for(let X of[.46,.88])u(ei,F-.23,X,q+.107,.25,.044,.039),b(ei,F-.09,X,q+.11,.06,.045,.016);u(fh,F+.245,.65,q+.117,.081,.162,.04),b(pi,F+.245,.681,q+.169,.064)}function A(F,q,Z){u(ei,F,q+.17,Z+.089,.048,.041,.24),u(-16757810,F,q,Z+.17,.123,.18,.13),w(ei,F,q+.09,Z+.17,.138,.032,.092,6),w(ei,F,q-.134,Z+.17,.046,.11,.046,6),b(pi,F,q-.16,Z+.17,.034,.06)}function S(F,q){w(11424566,F,0,q,.154,.216,.29,8),w(15305554,F,.244,q,.232,.232,.073,8);for(let Z=0;Z<25;Z++){let X=Z*.85,at=Z<4?.134:.06,Tt=F+Qo(X)*at,B=.317+Z*.061,Et=q+Mc(X)*at;b(s(Md),Tt,B,Et,.08+n()*.061,.115,.083),Z%4===1&&b(s(bd),Tt+.05,B+.026,Et+.074,.059,.064,.06)}}function L(F,q,Z,X=.46){u(9537159,F,Z-1.025,q,X,2.05,X);for(let at=0;at<7;at++){let Tt=Z-.1-at*.165;u(s(ni),F,Tt,q,X+.019,.149,X+.021),u(s(ni),F+(at%2?1:-1)*X*.213,Tt,q+X*.5,X*.55,.145,.05)}u(di,F,Z-.01,q,X+.1,.073,X+.1),u(ni[2],F,Z+.05,q,X+.13,.086,X+.13),u(fh,F,Z+.097,q,X*.82,.018,X*.82)}function D(F,q,Z,X,at,Tt,B,Et=8){let Ct=Math.max(3,Math.round(X/.311)),Dt=B;for(let Y of en){let Q=F-X/2,H=F+X/2,K=Z+Y*at/2;x(we,[Q,q,K],[H,q,K],[H,q+Tt,Z],[Q,q+Tt,Z]),u(we,F,q-.02,K,X+.06,.115,.128),u(Dt[2],F,q+.046,K,X+.099,.047,.153);for(let ht=0;ht<Et;ht++){let mt=ht/Et,U=(ht+1)/Et,I=Z+(1-mt)*Y*at/2,W=q+mt*Tt,it=q+U*Tt,_t=Z+(1-U)*Y*at/2,dt=ht%2*.5;for(let Ht=0;Ht<Ct+dt;Ht++){let At=Math.max(Q,Q+(Ht-dt)*X/Ct)+.004,Rt=Math.min(H,Q+(Ht+1-dt)*X/Ct)-.004,qt=s(Dt),Lt=[At,W+.061,I],Wt=[Rt,W+.061,I];x(qt,Lt,Wt,[Rt,it+.025,_t],[At,it+.025,_t],1.24,.68),x(qt,[At,W+.019,I],[Rt,W+.019,I],Wt,Lt,.48,.64)}}for(let ht of en){let mt=F+ht*(X*.5+.021);M(we,[mt,q-.03,K],[mt,q+Tt-.018,Z],.14),M(Dt[2],[mt,q+.038,K],[mt,q+Tt+.038,Z],.093)}}for(let Y=0;Y<Ct;Y++)u(s(Dt),F-X/2+(Y+.5)*X/Ct,q+Tt+.061,Z,X/Ct-.006,.117,.18)}function R(F,q,Z,X,at,Tt,B=Ko){for(let Et of en)x(B,[F-X/2,q,Z+Et*at/2],[F+X/2,q,Z+Et*at/2],[F,q+Tt,Z+Et*at/2],null,.96,.68);x(B,[F-X/2,q,Z-at/2],[F+X/2,q,Z-at/2],[F+X/2,q,Z+at/2],[F-X/2,q,Z+at/2])}function T(F,q,Z,X,at,Tt){g(F,q,Z,0,()=>{u(Ko,0,-.34,-.365,X,.68,.73),R(0,0,-.365,X,.73,at);for(let B of en)u(we,B*X*.467,-.329,.022,.078,.69,.099),M(we,[B*X/2,-.035,.055],[0,at-.072,.055],.094);u(we,0,.14,.029,.07,.32,.096),u(we,0,-.014,.03,X,.078,.105),E(0,-.328,.032,X*.56,.419,X>1),g(0,0,-.286,Bn/2,()=>D(0,-.055,0,1.03,X+.18,at+.119,Tt,4))})}function N(F){u(Ko,0,1.86/2,0,3.74,1.86,2.51,.79,.99),u(we,0,.215,0,3.74+.069,.43,2.51+.069);for(let Tt of en)g(0,0,Tt*2.51/2,Tt>0?0:Bn,()=>{for(let B=0;B<2;B++)y(0,.107+B*.207,.029,3.74,.206,10+B);u(di,0,.441,.056,3.74,.067,.088);for(let B of[-1.78,-.62,.62,1.78]){u(we,B,1.153,.043,.114,1.51,.113);let Et=B<0?1:-1;M(we,[B,1.42,.05],[B+Et*.363,1.774,.05],.081)}for(let B of en)E(B*1.163,1.066,.031,.6,.715);if(Tt>0){_(0,.071);for(let B of en)A(B*.621,1.235,.123);for(let B of en)M(we,[B*.55,1.437,.1],[B*.55,1.68,.41],.065);for(let B=-3;B<=3;B++){let Et=B*.224;x(s(F),[Et-.111,1.641,.599],[Et+.111,1.641,.599],[Et+.111,1.827,.09],[Et-.111,1.827,.09])}u(we,0,1.62,.57,1.58,.09,.085)}else E(0,1.058,.03,.58,.64,!1)}),g(Tt*3.74/2,0,0,Tt*Bn/2,()=>{R(0,1.86-.019,-.04,2.51,.074,1.52);for(let B=0;B<2;B++)y(0,.109+B*.208,.03,2.51,.206,6+B);u(di,0,.446,.056,2.51,.068,.089),u(we,0,1.86-.071,.02,2.51,.143,.115);for(let B of en)u(we,B*1.177,1.13,.029,.114,1.473,.113),M(we,[B*1.12,1.78,.045],[B*.534,2.44,.045],.089),E(B*.568,1.093,.031,.534,.637),u(di,B*.77,2.061,.028,.082,.36,.09);u(we,0,1.161,.039,.101,1.448,.088),E(0,2.208,.047,.477,.529,!1)});D(0,1.86,0,3.74+.47,2.51+.513,1.52,F),T(0,2.596,1.409,1.23,.67,F),S(-1.73,1.448),S(1.739,1.463),L(1.166,-.319,3.86)}function z(){u(Ko,0,.93,-.31,3.49,1.86,2.24),u(ni[1],0,.188,-.31,3.49+.07,.376,2.24+.07);for(let Z of en){g(Z*3.49/2,0,-.31,Z*Bn/2,()=>{R(0,1.84,-.01,2.24,.015,1.39),E(0,2.17,.02,.44,.48,!1),E(0,1.028,.03,.69,.68,!1),u(we,0,1.784,.05,2.24,.146,.127),y(0,.223,.043,2.24,.29,6)});for(let X of[.809,-1.435])u(we,Z*1.699,1.131,X,.157,1.531,.126)}u(we,0,1.146,.809,.125,1.579,.132),D(0,1.86,-.31,3.49+.6,2.24+.43,1.396,vd),T(-.846,2.543,.881,.852,.479,vd),L(.897,.232,4.045,.58),_(-.843,.856),A(-.264,1.222,.919);for(let Z of[.095,1.817])u(we,Z,.838,1.647,.134,1.676,.141),u(ni[0],Z,.138,1.647,.19,.277,.202),M(we,[Z,1.255,1.65],[Z,1.819,1.166],.103);u(we,.931,1.595,1.675,2.018,.111,.121);for(let Z=0;Z<9;Z++){let X=-.116+Z*.235;x(s(vd),[X,1.618,1.795],[X+.234,1.618,1.795],[X+.234,1.992,.757],[X,1.992,.757],1.2,.8)}u(7894138,.948,.77,.932,1.172,1.54,.514);for(let Z=0;Z<5;Z++)y(.948,.143+.287*Z,1.207,1.168,.277,3+Z%2);v(4335158,.948,.248,1.269,.455,.452),v(-16337690,.948,.269,1.286,.34,.284),P(ni,.948,.692,1.299,.421,.55,8);for(let Z=0;Z<7;Z++)b(-16751882,.641+Z*.106,.49,1.364,.111,.193+n()*.236,.083);u(ei,.928,.277,1.398,1.08,.142,.433),w(di,.387,0,1.765,.209,.172,.349,8),u(ei,.387,.426,1.764,.216,.171,.246),u(5466245,.387,.554,1.764,.472,.113,.282),b(7835822,.639,.554,1.764,.194,.059,.117),M(we,[-1.69,1.652,.825],[-1.69,1.652,1.635],.071),u(or,-1.69,1.309,1.483,.598,.44,.093),u(ei,-1.69,1.278,1.543,.183,.171,.059),u(ei,-1.69,1.401,1.543,.357,.086,.059),b(ei,-1.514,1.401,1.545,.103,.041,.022),u(ei,-1.69,1.203,1.543,.259,.057,.06),u(ei,-1.69,1.554,1.483,.044,.184,.047)}function O(){u(Ko,0,.924,-.51,3.476,1.848,1.768),D(0,1.861,-.51,3.965,2.186,1.183,hh,6),T(0,2.401,.506,.84,.449,hh);for(let Z of en)g(Z*1.738,0,-.51,Z*Bn/2,()=>{R(0,1.833,-.021,1.768,.04,1.18),E(0,1.025,.031,.64,.742);for(let X of[-.833,.833])u(we,X,.926,.018,.116,1.85,.108)}),u(we,Z*1.63,.762,1.46,.099,1.524,.102),M(we,[Z*1.63,1.186,1.458],[Z*1.63,1.568,.83],.076);for(let Z of[-1.034,0,1.034])E(Z,1.072,.392,.528,.655,!1);u(we,0,1.483,1.59,3.61,.111,.119);let F=14368307,q=16773063;for(let Z=0;Z<11;Z++){let X=Z%2?q:F,at=-1.909+Z*.347,Tt=at+.347,B=[[2.083,.309],[1.853,.564],[1.689,.937],[1.593,1.321],[1.563,1.716],[1.426,1.745]];for(let Et=0;Et<B.length-1;Et++){let[Ct,Dt]=B[Et],[Y,Q]=B[Et+1];x(X,[at,Y,Q],[Tt,Y,Q],[Tt,Ct,Dt],[at,Ct,Dt],1,.95)}x(X,[at+.078,1.338,1.743],[Tt-.078,1.338,1.743],[Tt,1.426,1.745],[at,1.426,1.745])}u(we,0,.323,1.226,3.178,.646,.661);for(let Z=0;Z<5;Z++){let X=(Z-2)*.617;u(or,X,.706,1.249,.6,.16,.656);for(let at=0;at<3;at++)u(at%2?di:or,X,.13+at*.17,1.558,.58,.149,.088);for(let at of en)u(we,X+at*.257,.382,1.615,.06,.649,.054);for(let at=0;at<9;at++){let Tt=[16747046,14955558,9029701,9843313,16764462][Z],B=X+(at%3-1)*.178,Et=1.249+(Math.floor(at/3)-1)*.165;b(Tt,B,.816+n()*.061,Et,.102,.102,.112)}}for(let Z of en)C(Z*1.712,.396,1.724,.571,7)}function k(F,q,Z,X,at,Tt){w(we,0,F-.068,0,q,q,.095,Tt);for(let B=0;B<at;B++){let Et=q*(1-B/at),Ct=q*(1-(B+1)/at);w(X,0,F+B*Z/at,0,Et,Ct*.957,Z/at,Tt,1.13,.744,!1)}w(pi,0,F+Z-.19,0,.118,.022,.443,7),b(pi,0,F+Z+.085,0,.115,.136,.115)}function J(){w(ni,0,0,0,1.356,1.315,.386,16),w(Ko,0,.359,0,1.296,.92,3.723,16,.88,1.109),w(di,0,.366,0,1.326,1.318,.093,16),w(we,0,3.9,0,1.043,1.063,.163,16);for(let F=0;F<16;F++)g(0,0,0,F*lh/16,()=>{F===0&&_(0,1.261),F%4===2&&E(0,1.073,1.17,.433,.61),F%2===0&&E(0,3.206,1.017,.305,.623,!1),M(we,[0,1.434,1.167],[0,2.032,1.605],.09),u(we,0,2.323,1.6,.085,.625,.08),M(di,[0,2.626,1.601],[.613,2.626,1.481],.075),M(di,[0,2.294,1.601],[.613,2.294,1.481],.047)});w(or,0,2.007,0,1.683,1.683,.115,16),A(.54,1.23,1.202),k(4,1.29,1.254,hh,6,16),m("tower");for(let F=0;F<4;F++)g(0,0,0,0,()=>{u(we,0,1.178,0,.103,2.362,.107),u(di,.493,1.484,0,.066,1.749,.073),u(16770993,.254,1.488,-.012,.482,1.729,.039);for(let q=0;q<6;q++)u(or,.251,.642+q*.335,.031,.581,.04,.059);for(let q of[.744,2.211])u(14378049,.246,q,.02,.428,.085,.018)},1,F*Bn/2+Bn/4);u(we,0,0,-.387,.216,.208,.795),b(or,0,0,.048,.277,.277,.167),b(pi,0,0,.21,.117,.117,.103),m("sails").position.set(0,3.584,1.844)}function lt(F,q,Z,X,at){let Tt=F-X/2,B=F+X/2,Et=q-at,Ct=Et+X*.39;u(pi,F,q,Z,X+.28,.066,.074),x(2186410,[Tt,Ct,Z],[B,Ct,Z],[B,q,Z],[Tt,q,Z],.72,1.2),x(2186410,[Tt,Ct,Z],[B,Ct,Z],[F,Et,Z]);for(let Dt of en){let Y=F+Dt*X*.453;M(pi,[Y,q,Z+.02],[Y,Ct,Z+.02],.038),M(pi,[Y,Ct,Z+.02],[F,Et+.068,Z+.02],.038)}b(pi,F,q-at*.424,Z+.076,X*.154,X*.442,.064),b(16766066,F,q-at*.424,Z+.108,X*.321,X*.112,.072)}function tt(F,q,Z,X,at=0){g(F,0,q,at,()=>{u(In[0],0,X/2,0,Z,X,.749,.58,1.088),u(10655636,0,.285,0,Z,.57,.9),u(In[2],0,X-.225,0,Z,.179,.97),u(10984594,0,X-.367,0,Z,.103,.946);let Tt=Math.ceil(Z/.674);for(let B=0;B<Tt;B++){let Et=(B+.5-Tt*.5)*Z/Tt;u(s(In),Et,X+.185,0,.36,.429,.676),B%2&&u(ei,Et,X-.871,.378,.079,.415,.04)}for(let B of en){let Et=B*Z*.264;u(In[2],Et,X*.418,.41,.306,X*.835,.332),u(In[0],Et,X*.783,.428,.407,.174,.381)}})}function j(F,q,Z,X,at,Tt,B=!1){g(F,Z,q,0,()=>{let Et=X<.75?10:14;w(In,0,0,0,X,X,at,Et,.7,1.139),w(ni,0,0,0,X*1.083,X*1.053,at*.133,Et),w(12035223,0,at*.438,0,X*1.04,X*1.04,at*.019,Et),w(In[1],0,at*.766,0,X,X*1.124,at*.056,Et),w(In,0,at*.822,0,X*1.123,X*1.123,at*.178,Et),w(ni[0],0,at*.815,0,X*1.128,X*1.128,.081,Et);for(let Ct=0;Ct<Et;Ct+=2)g(0,0,0,Ct*lh/Et,()=>{v(3424347,0,at*.857,X*1.112,X*.116,at*.08),v(3559545,0,at*.53,X*.99,X*.092,at*.115),u(In[2],0,at*.523,X,.28*X,.064,.121)});if(k(at,X*1.35,Tt,m1,5,Et),B){let Ct=at+Tt+.58;w(pi,0,Ct-.524,0,.038,.038,.787,6),b(pi,0,Ct+.278,0,.082,.145,.082),x(2256830,[0,Ct-.21,0],[.65,Ct-.296,.11],[.65,Ct+.124,.11],[0,Ct+.174,0]),x(2855381,[.65,Ct-.296,.11],[1.337,Ct-.163,0],[1.337,Ct+.176,0],[.65,Ct+.124,.11]),b(pi,.337,Ct-.089,.117,.148,.155,.039)}})}function ct(F,q,Z,X,at,Tt,B){g(F,q,Z,0,()=>{u(In[1],0,Tt*.5,0,X,Tt,at,.68,1.12),u(In[0],0,Tt-.219,0,X+.326,.286,at+.326),u(11509913,0,Tt-.454,0,X+.23,.097,at+.23);for(let Et of en)g(0,0,Et*at*.5,Et===1?0:Bn,()=>{let Ct=Math.floor(X/.752);for(let Dt=0;Dt<Ct;Dt++){let Y=(Dt+.5-Ct*.5)*X/Ct;v(3164279,Y,Tt-1.719,.031,.153,.731),u(In[2],Y,Tt-1.757,.068,.438,.092,.165),u(-16760393,Y,Tt-1.486,.055,.076,.335,.018)}}),g(Et*X*.5,0,0,Et*Bn/2,()=>{R(0,Tt-.026,-.063,at,.124,B,In[0]);for(let Ct of[-.8,0,.8])v(3164279,Ct,Tt-1.688,.03,.15,.713)});D(0,Tt,0,X+.473,at+.472,B,m1,5)})}function nt(){u(11641748,0,.123,0,17.928,.246,9.324),tt(0,-4.396,17.367,3.073,Bn);for(let F of en)tt(F*8.634,0,8.792,2.847,F*Bn/2),tt(F*5.282,4.396,6.892,2.978),j(F*8.628,4.396,0,1.078,4.173,2.529),j(F*8.628,-4.396,0,.855,4.834,2.357),j(F*5.84,-2.754,0,1.165,5.859,3.127,!0),j(F*3.089,2.835,0,.809,4.764,2.18),j(F*1.917,4.63,0,.871,4.211,2.664),lt(F*1.917,3.352,5.563,.882,2.681),lt(F*6.825,2.431,5.011,.673,1.934);ct(0,0,-.332,10.734,3.992,4.441,1.847),ct(0,1.681,-1.641,5.598,3.412,5.172,1.94),j(0,-2.618,5.451,1.244,3.61,3.146,!0);for(let F of en)j(F*2.634,-.443,3.981,.779,3.48,2.732);u(In[2],0,1.891,4.507,3.879,3.782,1.356),u(In[1],0,3.687,4.569,3.69,.211,1.46);for(let F=-3;F<=3;F++)u(In[1],F*.548,3.977,4.569,.327,.398,1.283);v(2432820,0,.046,5.223,1.049,1.49),P(ni,0,1.536,5.257,1.026,1.298,13),P(In,0,1.536,5.267,1.293,1.374,13);for(let F of en)u(ni[2],F*1.167,.769,5.253,.264,1.538,.179);for(let F=-5;F<=5;F++){let q=F*.181,Z=1.53+Math.sqrt(1.016-q*q);u(8605762,q,Z*.5,5.262,.162,Z,.026)}for(let F of[.61,1.535])u(ei,0,F,5.299,2.058,.117,.061);b(pi,0,3.152,5.257,.264,.326,.131),b(4486580,0,3.152,5.368,.143,.194,.072)}switch(i){case"mill":J();break;case"market":O();break;case"smith":z();break;case"castle":nt();break;default:N(hh)}return c.length&&m("architecture"),t}function Is(i="cottage"){return _d.has(i)||_d.set(i,L_(i)),_d.get(i).clone()}var wd=new Map,{sin:Ve,cos:Tn,PI:kr,exp:x1,sqrt:D_}=Math,ea=kr*2,U_=new nn({vertexColors:!0,side:ye}),ii=16774363,wi=16761432,y1=16770987,uh=16764842,bc=7616555,ar=1649232,Sc=12112614,ta=1148537,Ps=[-1,1];function _1(i,t){let e=i==="baker",n=i==="steward",s=document.createElement("canvas");s.width=1024,s.height=384;let r=s.getContext("2d");r.translate(512,192);function o(p,d,...h){let g=r.createLinearGradient(0,p,0,d);return h.forEach((x,m)=>g.addColorStop(m/(h.length-1),x)),g}function a(p,d,h,g,x){r.fillStyle=x,r.beginPath(),r.ellipse(p,d,h,g,0,0,ea),r.fill()}function l(p,d,h){let g=new Path2D(p);h?(r.strokeStyle=d,r.lineWidth=h,r.lineCap="round",r.stroke(g)):(r.fillStyle=d,r.fill(g))}r.fillStyle=o(-146,180,"#e99371","#ffdcc0","#ffe0c1","#fbc7a4"),r.fillRect(-512,-192,1024,384);let c=n?["#172546","#1f6cc5","#91eaff"]:e?["#462017","#bd6321","#ffda56"]:["#11283c","#097665","#98efaf"];for(let p of Ps){r.save(),r.scale(p,1);let d=r.createRadialGradient(90,68,2,90,68,48);if(d.addColorStop(0,n?"#fc927252":"#ff7757b5"),d.addColorStop(1,"#ff927000"),a(90,68,49,28,d),l(n?"M21 -18Q54 -29 98 -36L55 -25Q34 -19 21 -13Z":e?"M28 -25Q59 -48 92 -24Q61 -39 28 -20Z":"M24 -14Q63 -37 99 -34Q63 -31 24 -9Z",n?"#a05a28":e?"#8b3e1d":"#625477"),n&&(r.translate(0,5),r.scale(1,.77)),t)l("M23 39Q62 6 103 42Q68 19 23 44Z","#381b29");else{let h=e?"M23 42C25 -11 81 -19 98 13Q108 31 92 54Q63 66 27 52Z":"M23 44Q39 -5 93 5Q107 31 92 54Q64 65 27 51Z";l(h,o(0,29,"#c497a8","#fffefc")),r.save(),r.clip(new Path2D(h)),a(59,30,28,35,"#221936"),a(59,30,25,32,o(6,56,...c)),a(59,24,14,22,c[0]),l("M39 44Q56 55 79 42Q60 65 39 44Z",c[2]),a(49,14,8.5,9,"#fff"),a(72,44,4,4.2,"#fff"),a(63,8,2.6,2.6,"#fff9dc"),r.restore(),l(e?"M22 41C21 -10 74 -24 99 5L110 4L102 13L110 15L103 24C83 -10 39 0 22 41Z":"M22 44Q31 -5 95 -3L108 -9L102 6L112 3L99 16Q52 -4 22 44Z","#352238"),l("M91 54L81 57","#8c4641",2)}r.restore()}a(-1,70,3,2.4,"#ed906a"),l(e?"M-19 102Q0 111 19 102Q5 134 -19 102Z":n?"M-22 103Q1 115 21 99":"M-16 103Q0 111 16 103","#a84e43",e?0:3.3),e&&l("M-11 111Q0 108 10 112Q0 121 -11 111Z","#ffac92");let f=new Sn(s);return f.colorSpace=Be,new nn({map:f,emissiveMap:f,emissive:16777215,emissiveIntensity:.22})}function N_(i){let t=i==="steward",e=i==="baker",n=i==="guard",s=t?15972168:e?12740909:15331327,r=t?13138217:e?9257758:9019332,o=t?2180501:e?12928302:ta,a=t?ar:e?9057317:738904,l=t?1.055:e?.983:1.025,c=new le,f=[];function p(R,T,N,z,O){let k=new le,J=new $(N,z,O);k.name=T,k.position.copy(J),R&&k.position.sub(R.base),(R?.node||c).add(k);let lt={node:k,base:J,xyz:[],rgb:[],index:[]};return f.push(lt),lt}let d=p(null,"body",0,.82,0),h=p(d,"head",0,1.43,0);function g(R,T,N,z,O,k=!0){let J=new jt(z),lt=R.xyz.length/3;for(let tt=0;tt<=N;tt++)for(let j=0;j<T;j++){let[ct,nt,F,q=1]=O(k?j*ea/T:j*2/(T-1)-1,tt/N,tt);if(R.xyz.push(ct-R.base.x,nt-R.base.y,F-R.base.z),R.rgb.push(J.r*q,J.g*q,J.b*q),tt<N&&(k||j<T-1)){let Z=lt+tt*T+j,X=lt+tt*T+(j+1)%T;R.index.push(Z,X,X+T,Z,X+T,Z+T)}}}function x(R,T,N,z,O,k,J=k,lt=k,tt=0,j=10){g(R,j,Math.ceil(j*.65),T,(ct,nt)=>{let F=(nt-.5)*kr,q=Tn(F),Z=k*q*Ve(ct),X=J*Ve(F);return[N+Z*Tn(tt)-X*Ve(tt),z+Z*Ve(tt)+X*Tn(tt),O+lt*q*Tn(ct),.76+.3*nt]})}function m(R,T,N,z=16,O=0){g(R,z,N.length-1,T,(k,J,lt)=>{let[tt,j,ct,nt=0,F=0]=N[lt],q=Ve(8*k)*O;return[nt+(j+q)*Ve(k),tt,F+(ct+q)*Tn(k),.88+.14*J-q*8]})}function u(R,T,N,z,O=z,k=[0,0,1],J=!1){let lt=new li(N.map(F=>new $(...F))),tt=new $(...k),j,ct,nt;g(R,J?8:6,J?10:6,T,(F,q)=>{if(F===0){let at=lt.getTangent(q);j=lt.getPoint(q),ct=at.clone().cross(tt).normalize(),nt=ct.clone().cross(at)}let Z=J?.016+Math.pow(Ve(q*kr),.67)*(1.15-.5*q):1,X=j.clone().addScaledVector(ct,z*Ve(F)*Z).addScaledVector(nt,O*Tn(F)*Z);return[X.x,X.y,X.z,J?.68+.31*Tn(F)**2+.68*x1(-170*(q-.35)**2):1]})}function M(R,T,N,z,O){for(let k=0;k<4;k++){let J=k*kr/2;x(R,k%2?wi:y1,T+Ve(J)*O*.47,N+Tn(J)*O*.47,z,O*.26,O*.65,.012,-J,8)}x(R,wi,T,N,z+.011,O*.41)}let w=1.68,b=new xe,y=[],C=[],E=[],P=44,v=26;for(let R=0;R<=v;R++)for(let T=0;T<=P;T++){let N=ea*(T/P-.5),z=2*R/v-1,O=D_(1-z*z);if(y.push(.373*O*Ve(N)*(z<-.5?1-.76*(z+.5)**2:1),w-h.base.y+z*.365,.349*O*Tn(N)+.035*Math.min(z,0)**2+.011*x1(-((N/.11)**2)-((z+.35)/.11)**2)),C.push(T/P,R/v),T&&R){let k=R*(P+1)+T;E.push(k-P-2,k-P-1,k,k-P-2,k,k-1)}}b.setAttribute("position",new te(y,3)),b.setAttribute("uv",new te(C,2)),b.setIndex(E),b.computeVertexNormals();let _=[_1(i,!1),_1(i,!0)],A=new oe(b,_[0]);A.name="face",h.node.add(A);function S(R,T){let N=(1.93-.68*Tn(R)+.058*Ve(R*5))*T;return[.406*Ve(N)*Ve(R),w+.409*Tn(N),.395*Ve(N)*Tn(R)-.027]}g(h,32,11,r,(R,T)=>S(R,1-T));for(let R=0;R<19;R++){let T=ea*R/19;u(h,s,[.04,.32,.62,.91,1.09].map(N=>S(T+.16*Ve(N*kr),N)),.093,.038,[Ve(T),.4,Tn(T)],!0)}for(let R=-3;R<=3;R++){if(n&&R===0)continue;let T=R*.101,N=t?-.154:e?.067:0,z=w+(R===0?-.018:.055+.032*Ve(R*4));u(h,s,[[N*.38,2.073,.055],[N*.68+T*.16,2.015,.245],[T*.77+N*.18,1.915,.351-T*T*.69],[T,1.817,.385-T*T*1.17],[T+(t?.047:R*.012),z,.368-T*T*1.44]],.092,.038,[0,.38,1],!0)}for(let R of Ps)if(x(h,uh,R*.35,1.608,.046,.046,.068,.055),x(h,wi,R*.367,1.554,.09,.021),u(h,s,[[R*.1,2.06,.02],[R*.3,1.91,.16],[R*.36,1.697,.19],[R*.334,1.553,.175],[R*(n?.287:.347),n?1.27:1.452,.158]],.074,.069,[R,.1,.68],!0),e){for(let T=0;T<6;T++)x(h,T%2?s:11688738,R*(.358+.025*(T%2)),1.563-T*.064,-.036,.087-T*.004,.084,.09,R*(T%2?.57:-.57));x(h,o,R*.381,1.197,-.03,.072,.045,.077),x(h,s,R*.39,1.119,-.025,.069,.091,.073)}if(e){m(h,ii,[[1.875,.456,.439],[1.986,.452,.426],[2.076,.431,.395]]),x(h,ii,0,2.077,-.026,.459,.244,.427,0,18);for(let R=0;R<10;R++)x(h,ii,.307*Ve(R*ea/10),2.096,.294*Tn(R*ea/10)-.022,.164,.183,.166);for(let R=0;R<3;R++)for(let T of Ps)x(h,wi,.156+.035*R+T*.024,1.934+.044*R,.415-.021*R,.021,.041,.014,-.63-T*.53)}if(n){let R=p(h,"tail",0,1.95,-.316);for(let T=-2;T<=2;T++)u(R,T%2?12966399:s,[[0,1.939,-.31],[T*.052,2.02,-.55],[T*.09,1.757,-.67],[T*.104,1.32,-.621],[T*.142,1.048+.069*T,-.524]],.121,.12,[0,0,-1],!0);for(let T of Ps)x(h,ta,T*.112,2.033,-.413,.168,.069,.11,T*.53);M(h,-.287,1.792,.273,.066)}m(d,uh,[[1.16,.09,.08],[1.42,.093,.089]]),m(d,n?Sc:o,[[.77,.21,.16],[.928,.172,.134],[1.129,.221,.164],[1.218,.238,.15],[1.282,.106,.122]]);let L=t?.334:e?.451:.584,D=e?.347:t?.314:.283;if(m(d,n?ar:o,[[L,D,D*.81],[L+.15,D-.045,D*.73],[.82,.204,.156],[.93,.166,.131]],32,.008),m(d,e?y1:wi,[[L+.025,D+.001,D*.815],[L+.064,D-.009,D*.802]],32,.008),m(d,e?ii:bc,[[.816,.222,.176],[.859,.213,.17],[.919,.201,.164],[.92,.16,.131]]),x(d,wi,0,.864,.18,.053,.041,.019),e){let R=function(T,N){let z=T*.808,O=.844-(.327-.059*T*T)*N,k=.221+.126*N;return[Ve(z)*k,O,Tn(z)*k*.86+.007]};for(let T of Ps)u(d,ii,[[T*.157,1.231,.119],[T*.115,1.12,.151],[T*.09,.89,.176]],.033,.018);x(d,ii,0,1.019,.141,.149,.176,.051),g(d,20,7,ii,R,!1);for(let T=-4;T<=4;T++)x(d,ii,...R(T/4,1),.042,.039,.021);for(let T of Ps)x(d,ii,T*.088,.887,-.172,.112,.061,.052,T*.42)}else{let R=function(T,N){return[T*(.218+.225*(1-N)),.43+.816*N+.026*Tn(6*T)*N-.047*T*T*(1-N),-.188-(1-N)*.139+.067*T*T-.034*Tn(4*kr*T)*(1-.6*N)]};x(d,t?ar:ta,0,1.191,-.141,.243,.065,.088),g(d,37,10,t?ar:ta,(T,N)=>[...R(T,N),.76+.25*N+.19*Tn(4*kr*T)],!1),g(d,37,1,wi,(T,N)=>{let[z,O,k]=R(T,.032+N*.036);return[z,O,k-.005]},!1),M(d,0,.88,-.295,.126);for(let T of Ps)u(d,wi,[[T*.208,1.221,.067],[T*.117,1.073,.14],[T*.021,.929,.149]],.014,.013),u(d,wi,[[T*.04,.82,.168],[T*.066,(L+.82)*.5,.218],[T*.114,L+.037,.233]],.011,.009),t&&x(d,ii,T*.042,1.145,.18,.043,.099,.021,T*.29)}m(d,n?ta:ii,[[1.178,.178,.173],[1.213,.237,.167],[1.288,.129,.137]]),M(d,0,1.192,.213,.077),x(d,t?3181279:e?12991012:ta,0,1.192,.243,.025,.032,.017);for(let R of Ps){let T=p(d,"leg"+R,.116*R,.787,0),N=R*.12;x(T,t?ar:ii,N,.528,0,.092,.276,.096),m(T,n?ar:bc,[[.056,.094,.094,N],[.172,.079,.084,N],[.39,.094,.098,N],[.454,.099,.104,N]]),m(T,n?Sc:wi,[[.39,.1,.101,N],[.436,.102,.109,N]]),x(T,n?ar:bc,N,.088,.054,.111,.088,.154),x(T,3744818,N,.034,.057,.112,.034,.156),n&&x(T,Sc,N,.114,.121,.109,.065,.096);let z=p(d,"arm"+R,R*.224,1.184,0),O=p(z,"hand"+R,R*.286,1.005,0);x(z,n?ar:e?ii:o,R*.248,1.099,0,.091,.157,.105,R*.316),n&&(x(z,Sc,R*.262,1.177,0,.14,.104,.161,R*.22),x(z,wi,R*.284,1.127,0,.123,.03,.152,R*.22)),m(O,n?Sc:e?ii:o,[[.823,.087,.091,R*.338,.032],[.921,.094,.096,R*.316,.016],[1.056,.074,.077,R*.283]]),m(O,e?o:wi,[[.814,.091,.099,R*.337,.035],[.853,.089,.095,R*.334,.03]]),x(O,n?bc:uh,R*.354,.769,.059,.069,.082,.074),x(O,n?bc:uh,R*.332,.785,.111,.035,.046,.038)}for(let R of f){let T=new xe;T.setAttribute("position",new te(R.xyz,3)),T.setAttribute("color",new te(R.rgb,3)),T.setIndex(R.index),T.computeVertexNormals();let N=new oe(T,U_);N.castShadow=!0,R.node.add(N)}return c.scale.setScalar(l),{root:c,eyes:_}}function na(i){if(!["baker","guard","steward"].includes(i))throw new Error("Unknown court resident: "+i);wd.has(i)||wd.set(i,N_(i));let t=wd.get(i),e=t.root.clone(),n=d=>e.getObjectByName(d),s=n("body"),r=n("head"),o=n("face"),a=n("tail"),l=Ps.map(d=>({s:d,leg:n("leg"+d),arm:n("arm"+d),hand:n("hand"+d)})),c=i==="guard"?1.7:i==="baker"?3.8:.13,f=0;function p(d,h,g,x=0){let m=d+c,u=h?Ve(8*m):0;f+=((g?1:0)-f)*.19;let M=f;o.material=t.eyes[m%4.23<.125?1:0],s.position.y=.82+(h?.048*Math.abs(u):0),r.position.y=.61+.007*Ve(m*2.7),s.rotation.y=-u*.091-x*.29,r.rotation.set(.025*Ve(m*2.6)+M*.091,.138*Ve(m*1.3)*(1-M),.027*Ve(2*m)+M*.07),a&&(a.rotation.x=.06*Ve(3*m)+u*.121);for(let{s:w,leg:b,arm:y,hand:C}of l){b.rotation.x=w*u*.44,y.rotation.x=-w*u*.38-.038;let E=w===1?M:0;y.rotation.z=E*1.01+w*.029*Ve(2.7*m),C.rotation.z=E*(1.42+.27*Ve(7*m)),C.rotation.x=-.104-.48*E,x&&(y.rotation.x-=x*(w===1?1.31:.35),y.rotation.z+=x*w*.21,C.rotation.x-=x*(w===1?.43:1.82))}}return p(0,!1,!1),{root:e,animate:p}}var v1={sword:"\u65C5\u4EBA\u77ED\u5251",hoe:"\u9504\u5934",water:"\u6D12\u6C34\u58F6",axe:"\u4F10\u6728\u65A7",pick:"\u77FF\u9550",rod:"\u9493\u7AFF",seeds:"\u79CD\u5B50\u888B",wood:"\u6728\u6750",stone:"\u77F3\u6599",crystal:"\u661F\u6676",coin:"\u91D1\u5E01",bread:"\u9762\u5305",carrot:"\u80E1\u841D\u535C",wheat:"\u5C0F\u9EA6",berry:"\u8349\u8393",fish:"\u9C9C\u9C7C",egg:"\u9E21\u86CB",milk:"\u725B\u5976"};var Ls={carrot:{time:2,cost:6},wheat:{time:1,cost:4},berry:{time:3,cost:9}},M1={cottage:{name:"\u5C71\u9E93\u6C11\u5C45",cost:{coin:85,wood:5,stone:3},benefit:"\u6BCF\u7EA7\u5BB9\u7EB3 4 \u4EBA\uFF0C\u6BCF\u5929\u5438\u5F15\u65B0\u5C45\u6C11\u3002",points:2},mill:{name:"\u98CE\u8F66\u78E8\u574A",cost:{coin:120,wood:8,stone:4,wheat:2},benefit:"\u6BCF\u7EA7\u6BCF\u5929\u7528 1 \u4EFD\u5C0F\u9EA6\u70E4 2 \u4E2A\u9762\u5305\uFF0C\u89E3\u9501\u5976\u725B\u3002",points:3},smith:{name:"\u661F\u706B\u953B\u9020\u574A",cost:{coin:155,wood:4,stone:7,crystal:1},benefit:"\u6BCF\u7EA7\u589E\u52A0 5 \u70B9\u653B\u51FB\u529B\uFF0C\u56DE\u98CE\u65A9\u989D\u5916\u589E\u52A0 3 \u70B9\u4F24\u5BB3\u3002\u5EFA\u6210\u540E\u53EF\u5347\u7EA7\u6D12\u6C34\u58F6\u3002",points:4},market:{name:"\u6E56\u7554\u96C6\u5E02",cost:{coin:100,wood:6,stone:2,carrot:2},benefit:"\u6BCF\u7EA7\u63D0\u5347 10% \u552E\u4EF7\uFF0C\u589E\u52A0\u6BCF\u65E5\u7A0E\u6536\u3002",points:3}},Td={slime:{name:"\u9732\u73E0\u56E2\u5B50",hp:32,atk:5,xp:17,reward:{coin:15,crystal:1}},mushroom:{name:"\u8DF3\u8DF3\u83C7",hp:46,atk:9,xp:26,reward:{coin:21,wood:3,berry:1}},wolf:{name:"\u971C\u5F71\u72FC",hp:85,atk:13,xp:48,reward:{coin:40,stone:4,crystal:2}}},wc=[["forest","slime",29,62],["forest","mushroom",68,55],["forest","wolf",54,41],["coast","slime",70,60],["coast","mushroom",25,49]];function b1(i,t){let e=i.plots[t];return e.type==="grass"?["\u7FFB\u571F","hoe"]:e.type==="soil"?["\u79CD"+v1[i.sowing],"seeds"]:e.age>=Ls[e.type].time?["\u6536\u83B7"+v1[e.type],"harvest"]:e.water?["\u8FD8\u9700 "+(Ls[e.type].time-e.age)+" \u5929 \xB7 \u5DF2\u6D47\u6C34","wait"]:["\u6D47\u6C34","water"]}var ia={baker:{name:"\u9EA6\u7A57",role:"\u9762\u5305\u5E08",bit:1,icon:"wheat",project:"\u5171\u98DF\u957F\u684C",star:"\u4E30\u7A57",cost:{wheat:2,egg:1},condition:"\u6536\u83B7 3 \u4EFD\u4F5C\u7269",progress:i=>Math.min(3,i.stats.harvest),target:3,story:"\u6E05\u6668\u7684\u7B2C\u4E00\u7089\u9762\u5305\uFF0C\u603B\u6709\u4E2A\u5B69\u5B50\u8DB4\u5728\u7A97\u8FB9\u7B49\u3002\u501F\u6211\u4E9B\u65B0\u9EA6\u548C\u9E21\u86CB\u5427\uFF0C\u6211\u60F3\u5728\u949F\u697C\u4E0B\u6446\u4E00\u5F20\u957F\u684C\uFF0C\u8C01\u90FD\u80FD\u6765\u5403\u3002",thanks:"\u6709\u4EBA\u5F00\u59CB\u5F80\u957F\u684C\u4E0A\u653E\u81EA\u5BB6\u679C\u9171\u4E86\u3002\u7B49\u6625\u5929\u8FC7\u53BB\uFF0C\u54B1\u4EEC\u518D\u70E4\u4E00\u7089\u8349\u8393\u6D3E\u3002",gift:"\u4ECA\u5929\u7684\u519C\u7530\u5168\u90E8\u6D47\u6C34\uFF0C\u65B0\u64AD\u7684\u79CD\u5B50\u4E5F\u80FD\u5F97\u5230\u704C\u6E89\u3002",hint:"\u5728\u519C\u5E84\u6536\u9EA6\uFF0C\u7528 1 \u4EFD\u5C0F\u9EA6\u5582\u9E21\u53D6\u86CB\u3002",stops:[[-5.4,-1.4],[-3.7,-3.8],[-5.7,.5]],routine:["\u51C6\u5907\u65E9\u9910","\u5206\u9001\u5348\u9910","\u6536\u62FE\u9910\u5177"]},steward:{name:"\u6D1B\u6069",role:"\u6267\u653F\u5B98",bit:4,icon:"cottage",project:"\u6E56\u706F\u8857\u5E02",star:"\u5320\u5FC3",cost:{fish:1,berry:1},condition:"\u5EFA\u9020 1 \u680B\u5C71\u9E93\u6C11\u5C45",progress:i=>Number(i.plotsTown.some(t=>t?.type==="cottage")),target:1,story:"\u65B0\u4F4F\u6237\u642C\u6765\u540E\uFF0C\u901A\u5F80\u6E56\u8FB9\u7684\u8DEF\u8FD8\u662F\u9ED1\u7684\u3002\u6211\u6253\u7B97\u529E\u4E00\u573A\u591C\u5E02\uFF0C\u7528\u70E4\u9C7C\u548C\u8349\u8393\u62DB\u5F85\u6765\u88C5\u706F\u7684\u5DE5\u5320\u3002",thanks:"\u6628\u591C\u6211\u4ECE\u57CE\u697C\u671B\u4E0B\u53BB\uFF0C\u6E56\u5CB8\u4E0A\u5168\u662F\u91D1\u8272\u7684\u5C0F\u706F\u3002\u6728\u5320\u4EEC\u8BF4\uFF0C\u4EE5\u540E\u4F60\u8981\u52A8\u5DE5\uFF0C\u5C3D\u7BA1\u6765\u627E\u4ED6\u4EEC\u3002",gift:"\u4ECA\u5929\u65B0\u5EFA\u548C\u5347\u7EA7\u5EFA\u7B51\u7684\u91D1\u5E01\u8D39\u7528\u51CF\u5C11 25%\uFF0C\u6750\u6599\u7528\u91CF\u4E0D\u53D8\u3002",hint:"\u6309 B \u5EFA\u6C11\u5C45\uFF0C\u5728\u955C\u6708\u6E56\u9493\u9C7C\uFF0C\u56DE\u519C\u5E84\u91C7\u8349\u8393\u3002",stops:[[1.65,-3.4],[1.86,-1.6],[-1.95,-3.9]],routine:["\u6838\u5BF9\u6237\u7C4D","\u63A5\u89C1\u65C5\u4EBA","\u70B9\u4EAE\u8857\u706F"]},guard:{name:"\u5E0C\u96C5",role:"\u5DE1\u6797\u9A91\u58EB",bit:2,icon:"crystal",project:"\u5C71\u8DEF\u70FD\u706B",star:"\u5B88\u671B",cost:{wood:2,crystal:1},condition:"\u51FB\u8D25 2 \u53EA\u9B54\u7269",progress:i=>Math.min(2,i.stats.kill),target:2,story:"\u96FE\u4E00\u91CD\uFF0C\u8FDE\u9A6C\u513F\u4E5F\u8BA4\u4E0D\u51FA\u5F52\u9014\u3002\u628A\u661F\u6676\u9576\u5728\u5C71\u53E3\u7684\u706F\u67F1\u4E0A\uFF0C\u5DE1\u6797\u961F\u5C31\u80FD\u62A4\u9001\u6700\u540E\u4E00\u73ED\u8D27\u8F66\u56DE\u57CE\u4E86\u3002",thanks:"\u6797\u95F4\u7684\u706F\u4E00\u76CF\u63A5\u4E00\u76CF\u4EAE\u4E86\u3002\u542C\u89C1\u5C71\u9698\u90A3\u8FB9\u7684\u53F7\u58F0\u4E86\u5417\uFF1F\u4ED6\u4EEC\u5E73\u5B89\u56DE\u6765\u4E86\u3002",gift:"\u4ECA\u5929\u653B\u51FB\u529B\u63D0\u9AD8 6 \u70B9\uFF0C\u661F\u8292\u65A9\u6D88\u8017 3 \u70B9\u4F53\u529B\uFF0C\u95EA\u907F\u6D88\u8017 2 \u70B9\u4F53\u529B\uFF0C\u91D1\u8272\u53CD\u51FB\u65F6\u673A\u5EF6\u957F 0.2 \u79D2\u3002",hint:"\u53BB\u96FE\u6749\u5C71\u8C37\u4F10\u6728\u3001\u51FB\u8D25\u9732\u73E0\u56E2\u5B50\u6216\u5F00\u91C7\u661F\u5CA9\u3002",stops:[[5.7,-.65],[5.25,-3.9],[4.1,-.4]],routine:["\u4EA4\u63A5\u6668\u5C97","\u6821\u9605\u5DE1\u903B\u56FE","\u5B88\u591C\u5DE1\u67E5"]}},Ad=Object.keys(ia);var Ed=(i,t)=>!!(i.charter&ia[t].bit);var{PI:S1,sin:Pn,cos:ra}=Math,sa=16760132,Ds=6698537,B_=1466997,O_=11873344,Cc=16769441,Us={x:-4.85,z:-9.76};function w1(i,t,e){let n=Kn.clamp((1.18-i.aspect)/.72,0,1),s=(e-t.start)*.22;return t.lens===0?(i.position.set(-4.14+.27*Pn(s),1.95+n*.34,-2.27+n*2.33),i.lookAt(-4.59,1.15-n*.1,-9.38),42+n*13):t.lens===1?(i.position.set(.27*Pn(s*.6),1.46,-6.48+n*.5),i.lookAt(0,5.35,-18),53+n*12):(i.position.set(-1.84+1.66*Pn(s*.58),6.93+.32*Pn(s),-5.01),i.lookAt(.04,9.52,-25.32),47+n*19)}function z_(i){return i("feast-counter",({add:t,box:e,cone:n,oval:s})=>{let r=(o,a,l,c,f,p)=>t(new Te(f,f,c,9),p,o,a,l);for(let o of[-1,1]){for(let a of[-.86,.86]){r(o*1.66,1.53,a,3.06,.08,Ds);for(let l of[.12,.86,2.55,2.86])r(o*1.66,l,a,.088,.104,sa);e(Ds,o*1.43,2.67,a,.076,.78,.11,-o*.72)}e(Ds,0,2.89,o*.85,3.84,.123,.14);for(let a=0;a<11;a++){let l=(a-5)*.35,c=a%2?Cc:O_;t(new ke(.352,.093,1.55),c,l,3.19,o*.64,.495*o),e(c,l,2.699,1.31*o,.351,.26,.069),s(c,l,2.584,1.31*o,.175,.109,.035),a%2===0&&e(sa,l,2.676,o*1.347,.069,.069,.018,S1/4)}n(sa,1.83*o,3.69,0,.094,.33)}e(Ds,0,3.558,0,4,.091,.13),e(Ds,0,.47,.84,3.45,.86,.79),e(B_,0,.58,1.25,3.4,.66,.048);for(let o=-5;o<=5;o++){let a=o*.303;e(o%2?Cc:sa,a,.577,1.277,.121,.121,.024,S1/4),e(Cc,a,.278,1.28,.204,.032,.018)}for(let o of[.12,.823,.97])e(o===.823?sa:Ds,0,o,1.28,3.59,.061,.12);e(14519370,0,.933,.88,3.64,.118,1.05);for(let o=0;o<4;o++){let a=-1.28+o*.199;s(14581803,a,1.11,.98,.107,.118,.358,-.22,0,.06);for(let l of[.86,1.02,1.16])s(Cc,a+.012,1.212+.16*(l-.98),l,.084,.015,.031,-.18,.32)}t(new Te(.34,.22,.28,16),12675893,-.115,1.147,.9),r(-.115,1.29,.9,.054,.363,sa),r(-.115,1.319,.9,.018,.314,16746035);for(let o of[-1,1])s(Ds,-.115+o*.391,1.215,.9,.118,.039,.043);r(.958,1.047,.98,.097,.405,Cc);for(let o=0;o<14;o++){let a=o*2.4,l=.079*Math.sqrt(o);s(o%3===2?16488752:15480384,.95+l*ra(a),1.219-l*.31,.98+l*Pn(a),.086,.085,.083),s(8894786,.95+l*ra(a),1.304-l*.31,.98+l*Pn(a),.044,.018,.035)}for(let o of[-1,1]){let a=1.84*o;r(a,.234,1.04,.448,.266,11358265),r(a,.46,1.04,.079,.3,15376474);for(let l=0;l<10;l++){let c=l*2.4;s(l%2?2193479:6658110,a+.19*Pn(c),.55,1+.19*ra(c),.092,.212,.105,0,c,.6*Pn(c)),s(l%2?16755791:16738678,a+.204*Pn(c),.74+.087*Pn(l),1+.204*ra(c),.1,.09,.09)}}})}function k_(i){let e=[[0,-.47],[.22,-.47],[.24,-.39],[.32,-.29],[.39,.12],[.36,.32],[.27,.44],[.26,.49],[0,.49]],n=new Cr(e.map(([g,x])=>new Qt(g,x)),9),s=[],r=[9643810,12861469,16764498,16775855,16752437,15882013,16760131,9909808,14966823];for(let g=0;g<n.attributes.position.count;g++)s.push(...new jt(r[g%e.length]).toArray());n.setAttribute("color",new te(s,3));let o=new qe(n,new ve({vertexColors:!0,fog:!1,side:ye}),128),a=new qe(new Ze(1,1),new fn({transparent:!0,depthWrite:!1,blending:wn,vertexShader:`varying vec2 v;
      void main(){
        v=uv-.5;
        vec4 p=modelViewMatrix*instanceMatrix*vec4(0.,0.,0.,1.);
        float r=length(instanceMatrix[0].xyz);
        p.xy+=position.xy*r*4.55;
        p.z+=r*.41;
        gl_Position=projectionMatrix*p;
      }`,fragmentShader:`varying vec2 v;
      void main(){
        float r=length(v)*2.;
        float a=.43*pow(max(0.,1.-r),3.);
        gl_FragColor=vec4(1.,.46,.094,a);
      }`}),128);for(let g of[o,a])g.frustumCulled=!1,g.instanceMatrix.setUsage(Es),g.layers.enable(1),i.add(g);let l=new Xe,c={baker:new jt(1,1,1),steward:new jt(.26,1.22,5.15),guard:new jt(1.08,.44,2.71)},f=0,p=-1,d=[];function h(g,x,m,u,M,w="baker"){l.position.set(g,x,m),l.rotation.set(.05*Pn(x),x*.25,M),l.scale.setScalar(u),l.updateMatrix(),o.setMatrixAt(f,l.matrix),o.setColorAt(f,c[w]),a.setMatrixAt(f++,l.matrix)}return(g,x,m)=>{let u=g.scene==="town",M=g.scene==="lake",w=g.daily.feast&&(u||M);if(p!==g.lanterns&&(p=g.lanterns,d=Ad.filter(b=>p&ia[b].bit),d.length||d.push("baker")),f=0,u&&g.charter){for(let b of[-1,1])h(Us.x+b*1.62,2.135,Us.z+1.28,.62,.067*Pn(x*2+b));if(m>.42)for(let b=-8;b<=8;b++)h(b*1.27,3.88+.0196*b*b,-13.85,.46+(b%2===0?.12:0),.094*Pn(x*1.46+b),d[(b+8)%d.length])}if(w)for(let b=0;b<86;b++){let y=(x*(.025+.014*(b*.132%1))+b*.617)%1,C=(.46+.51*(b*.74%1))*Math.min(1,y*9,(1-y)*7),E=34*(b*.4561%1)-16+y*3.5+.65*Pn(b*3+x*.62),P=1.44+y*18+.33*ra(b+x),v=-10.25-28*(b*.319%1)-y*2.4,_=b%4?g.daily.feast:"baker";M?h(19.7+E,2.62+P,-28+v*.54,C*.96,.14*Pn(x+b),_):h(E,P,v,C,.134*Pn(x+b),_)}for(let b of[o,a])b.visible=f>0,b.count=f,f&&(b.instanceMatrix.needsUpdate=!0);f&&(o.instanceColor.needsUpdate=!0),a.visible=f>0&&m>.34}}function T1(i,t){let e=k_(i),n=new er(16758120,0,7.55,1.55);n.position.set(Us.x+.36,2.65,Us.z+3.18);let s=new er(16759125,0,9.5,1.7);s.position.set(0,2.22,-13.33),i.add(n,s);let r=t("feast-cord",({box:f})=>{for(let p=-8;p<8;p++){let d=p+.5;f(Ds,d*1.27,4.31+.0196*d*d,-13.85,1.316,.032,.032,Math.atan(.0392*d/1.27))}for(let p of[-1,1])f(Ds,10.16*p,2.83,-13.85,.085,5.69,.085)});i.add(r);let o={},a=null;function l(f){let p=f.daily.feast||Ad.find(h=>Ed(f,h));a=o[p]??=na(p),a.root.position.set(-.23,0,-.015),a.root.rotation.y=.23;let d=new le;return d.add(z_(t),a.root),d}function c(f,p,d,h){if(e(f,p,d),r.visible=!!(f.scene==="town"&&f.charter&&d>.42),n.intensity=0,s.intensity=0,f.scene!=="town"||!f.charter)return;let g=Math.hypot(h.x-Us.x,h.z-Us.z)<4.2;a?.animate(p,!1,g&&Pn(p*.96)>-.18),n.intensity=(2.36+6.8*d)*(1+.033*ra(p*3)),s.intensity=d*22}return{place:l,animate:c}}var{sin:ls,cos:Ns,PI:oa}=Math,fs=(i,t,e)=>new $(i,t,e),Fs=oa*2,V_=i=>Math.min(1,Math.max(0,i));function Bs(i,t,e){let n=V_((e-i)/(t-i));return n*n*(3-2*n)}var mi=16103238,Rc=16772249,Vr=11033639,A1=12216874,Cd=6631708,dh=4342875,ph=8623023,Rd=15463935;function E1(i,{joint:t,wire:e,oval:n,add:s,surface:r,loft:o}){let a={};function l(O){let k=t(null,0,0,0,"tool-"+O);return a[O]=k.node,k.node.visible=!1,k.node.rotation.order="YXZ",k}function c(O,k,J,lt,tt,j=tt){s(O,new Te(j,tt,lt,14),k,[0,0,J],[oa/2,0,0])}let f=l("rod");c(f,Cd,.018,.53,.039),c(f,Vr,-.254,.036,.05);for(let O=0;O<10;O++)c(f,O%2?12219197:mi,-.214+.039*O,.015,.042);n(f,dh,0,-.096,.103,.063,.105,.105);for(let O of[-1,1])s(f,new Je(.085,.014,6,22),mi,[O*.056,-.096,.103],[0,oa/2,0]),n(f,Vr,O*.064,-.096,.103,.018,.038,.038);let p=O=>-.23*Math.pow(O/2.59,3);for(let O=0;O<12;O++){let k=.25+.195*O,J=k+.195;e(f,O%3===2?9584422:A1,[[0,p(k),k],[0,p(J),J]],.033-O*.00185,2),O%3===2&&(e(f,mi,[[0,p(J-.05),J-.05],[0,p(J),J]],.039-O*.00185,2),s(f,new Je(.028,.008,5,10),Rc,[0,p(J)-.04,J]))}function d(O,k){let J=l(O);c(J,A1,k*.5-.113,k+.226,.037,.029),c(J,Cd,-.036,.29,.042);for(let lt=0;lt<6;lt++)c(J,9454626,-.157+lt*.048,.033,.043);return c(J,mi,-.19,.033,.047),c(J,Vr,.114,.028,.045),c(J,mi,.133,.012,.046),e(J,14916163,[[.034,.012,.14],[.031,.011,k-.108]],.0038,2),c(J,dh,k-.065,.177,.062,.076),c(J,Vr,k-.165,.034,.066),c(J,mi,k-.148,.012,.068),c(J,ph,k+.044,.06,.077,.064),J}for(let O of["hoe","wood"]){let lt=function(tt,j){let ct=j*j,nt=-.012-j*.329+(k?0:.09*ct*tt*tt),F=.067+.152*j,q=.048*(1-j)+.005;return k?[F,.024*j,.014-.026*j,q,nt]:[q,0,0,F,nt]},k=O==="hoe",J=d(O,1.095);for(let tt of[-1,1])for(let[j,ct,nt]of[[0,.22,dh],[.22,.81,ph],[.81,1,Rd]])r(J,10,3,(F,q)=>{let Z=2*F-1,X=j+(ct-j)*q,[at,Tt,B,Et,Ct]=lt(Z,X),Dt=k?Z*at:tt*at,Y=k?tt*Et:Z*Et;return[Dt+Tt,Ct,1.095+Y+B,nt,.77+.19*X+.13*Ns(Z*3.6)]},!1),r(J,1,4,(F,q)=>{let Z=j+(ct-j)*q,[X,at,Tt,B,Et]=lt(tt,Z);return[(k?tt:2*F-1)*X+at,Et,1.095+(k?2*F-1:tt)*B+Tt,nt,.58]},!1);for(let tt of[-1,1])n(J,mi,.073*tt,0,1.089,.009,.022,.021,void 0,8)}let h=d("stone",1.055);for(let O of[-1,1]){for(let[k,J,lt]of[[0,.28,dh],[.28,.75,ph],[.75,1,Rd]])r(h,10,6,(tt,j)=>{let ct=k+(J-k)*j,nt=.072*(1-ct**1.48)+.003;return[nt*Ns(Fs*tt),O*.396*ct,1.055+nt*1.36*ls(Fs*tt)-.192*ct*ct,lt,.85+.14*Ns(Fs*tt)]});n(h,mi,.075*O,0,1.05,.011,.025,.025,void 0,8)}let g=d("harvest",.51);for(let O of[-1,1])for(let[k,J,lt]of[[0,.66,ph],[.66,1,Rd]])r(g,26,2,(tt,j)=>{let ct=tt*3.65,nt=.104*(1-tt*tt),F=.317-nt*(k+(J-k)*j);return[F*Ns(ct)-.26,.016*O*(1-tt)*(1-.7*j),.548+ls(ct)*F,lt,.88+.12*ls(tt*11)]},!1);let x=l("seeds");o(x,15582073,[[-.26,.01,.01],[-.246,.124,.093],[-.188,.147,.109],[-.09,.134,.092],[-.016,.068,.063],[.04,.091,.076],[.057,.04,.049]]),n(x,10444080,0,.045,0,.082,.015,.067);for(let O=0;O<8;O++)n(x,mi,.061*ls(O*2.4),.056,.042*Ns(O*2.4),.02,.017,.016,void 0,7);for(let O of[-1,1])n(x,6459450,.037*O,-.139,.102,.048,.024,.014,[0,0,O*.58],10),n(x,9650721,.043*O,-.015,.068,.053,.018,.013,[0,0,O*.37],8);e(x,4292675,[[0,-.202,.11],[0,-.15,.108]],.007,2),e(x,9650721,Array.from({length:17},(O,k)=>[.076*Ns(k*oa/8),-.016,.071*ls(k*oa/8)]),.014,16);let m=fs(0,-.058,.595);for(let[O,k]of[4234168,1476469,2707359].entries()){let J=l("water"+O);o(J,k,[[-.476,.017,.017],[-.463,.214,.216],[-.439,.233,.235],[-.356,.218,.222],[-.186,.188,.189],[-.162,.174,.178],[-.153,.159,.161]],24);for(let[tt,j]of[[-.445,.234],[-.182,.194]]){o(J,mi,[[tt-.022,j,j],[tt-.013,j+.008,j+.008],[tt+.014,j+.007,j+.007],[tt+.022,j,j]]);for(let ct=0;ct<10;ct++)n(J,Rc,j*1.035*ls(Fs*ct/10),tt,j*1.035*Ns(Fs*ct/10),.012,.012,.012,void 0,7)}n(J,1260383,0,-.155,0,.166,.021,.166),n(J,5630956,0,-.149,0,.148,.021,.147),e(J,mi,[[0,-.19,-.157],[0,-.047,-.122],[0,0,0],[0,-.047,.122],[0,-.19,.157]],.024,16),e(J,Cd,[[0,-.018,-.076],[0,.001,0],[0,-.018,.076]],.026,7),e(J,k,[[0,-.216,-.18],[0,-.214,-.336],[0,-.354,-.311],[0,-.394,-.218]],.026,12),r(J,14,6,(tt,j)=>{let ct=Fs*tt,nt=.087-j*.049;return[nt*Ns(ct),-.373+.308*j+.81*nt*ls(ct),.148+.446*j-.588*nt*ls(ct),k]});let lt=(tt,j,ct,nt)=>s(J,new Te(j,j*.87,ct,16),tt,[0,m.y+.591*nt,m.z+.807*nt],[.938,0,0]);lt(Vr,.064,.095,-.039),lt(mi,.113,.052,-.006),lt(Rc,.094,.011,.022);for(let tt=0;tt<9;tt++){let j=tt===8?0:.063;n(J,Vr,j*Ns(Fs*tt/8),m.y+.02+.807*j*ls(Fs*tt/8),m.z+.026-.591*j*ls(Fs*tt/8),.012,.012,.011,void 0,7)}for(let tt of[-1,1]){n(J,Vr,.207*tt,-.311,0,.029,.102,.093),n(J,1130843,.228*tt,-.311,0,.016,.086,.076);for(let j=0;j<4;j++)n(J,mi,.245*tt,-.311,0,.014,.097,j%2?.011:.022,[j*oa/4,0,0],9);n(J,O===0?Rc:O===1?6488024:15768019,.26*tt,-.311,0,.009,.023,.023,void 0,8);for(let j=0;j<O;j++)for(let ct of[-1,1])n(J,Rc,.194*tt,-.3-j*.047,.102*ct,.012,.026,.012,[ct*.36,0,0],7)}}let u=fs(),M=fs(),w=fs(),b=fs(),y=fs();function C({arm:O,forearm:k,hx:J},lt){let tt=k.node,j=O.node,ct=Math.sign(J),nt=j.position,F=b.set(J-ct*.238,-.155,.033),q=tt.position.length(),Z=F.length();u.subVectors(lt,nt);let X=Math.min(q+Z-.001,u.length());u.normalize();let at=(q*q-Z*Z+X*X)/(2*X);M.set(ct*.85,-1,-.64),M.addScaledVector(u,-M.dot(u)).normalize(),w.copy(u).multiplyScalar(at).addScaledVector(M,Math.sqrt(Math.max(0,q*q-at*at))),j.quaternion.setFromUnitVectors(y.copy(tt.position).normalize(),w.clone().normalize()),y.subVectors(lt,nt).sub(w).normalize(),y.applyQuaternion(j.quaternion.clone().invert()),tt.quaternion.setFromUnitVectors(F.normalize(),y)}let E=null,P=!1;function v(O){return P?E.localToWorld(O.copy(m)):null}let _=fs(),A=fs(),S=fs(),L=fs();function D(O){if(E&&(E.visible=!1),P=!1,!O)return null;let{kind:k,progress:J}=O;if(E=a[k==="water"?"water"+(O.tier||0):k],!E)return null;E.visible=!0,P=k==="water";let lt=Bs(0,.19,J)*(1-Bs(.78,1,J)),tt=Bs(.23,.54,J)*(1-Bs(.59,.94,J)),j=Bs(.02,.235,J)*(1-Bs(.23,.54,J)),ct=Bs(.08,.31,J)*(1-Bs(.74,.94,J)),nt=k==="harvest",F=k==="seeds",q=Bs(.23,.72,J),Z=P?ct*.25:F?tt*.52:tt,X=P?-.14*ct:F?.31*j-.32*tt:nt?(.4-.76*q)*lt:.19*j-.16*tt;return{weight:Z,twist:X,windup:j,ready:lt,impact:tt,pour:ct,arc:q,scatter:F,reap:nt}}function R(O,k){if(!k)return;let{weight:J,windup:lt,ready:tt,impact:j,pour:ct,arc:nt,scatter:F,reap:q}=k,Z=i.node;if(P)E.rotation.set(.05+1.04*ct,-.24*ct,0,"YXZ"),S.set(.305,.106+.092*ct,.146+.127*ct),A.set(-.29-.14*ct,-.057+.089*ct,.085-.13*ct),_.copy(S);else if(F)E.rotation.set(-.11,-.05,.07,"YXZ"),A.set(-.285,.13,.229),S.set(.139+.205*nt,.086+.098*lt,.177+.148*j),_.copy(A);else if(q)E.rotation.set(.12+.39*j,(.87-1.41*nt)*tt,.09,"YXZ"),S.set(.28-.236*nt,.077-.05*j,.152+.115*tt),A.set(-.269-.19*j,-.04+.141*j,.096-.153*j),_.copy(S);else{let X=E===a.hoe,at=E===a.stone,Tt=X?.417:at?-.105:-.021;E.rotation.set(-.05-.98*lt+(Tt+.05)*j,.12+.37*lt-.2*j,.05-.13*j,"YXZ"),_.set(.03+.07*lt,.093+.17*lt+.008*j,.235+.014*lt),L.set(0,0,1).applyQuaternion(E.quaternion).applyQuaternion(Z.quaternion.clone().invert()),A.copy(_).addScaledVector(L,-.054),S.copy(_).addScaledVector(L,.059)}C(O[0],A),C(O[1],S),Z.updateMatrix(),Z.parent.updateMatrix(),E.position.copy(_).applyMatrix4(Z.matrix).applyMatrix4(Z.parent.matrix),E.scale.setScalar(.09+.91*(.91*tt+.09))}function T(O,k){let J=i.node;f.node.visible=!0,E=f.node,E.rotation.set(-k.pitch,.07+.28*k.wind,0,"YXZ"),_.set(.016+.12*k.wind,.14+.137*k.wind+.091*k.back,.221-.017*k.wind),L.set(0,0,1).applyQuaternion(E.quaternion).applyQuaternion(J.quaternion.clone().invert()),C(O[0],A.copy(_).addScaledVector(L,-.064)),C(O[1],S.copy(_).addScaledVector(L,.07)),J.updateMatrix(),J.parent.updateMatrix(),E.position.copy(_).applyMatrix4(J.matrix).applyMatrix4(J.parent.matrix)}let N=O=>f.node.localToWorld(O.set(0,p(2.59)-.04,2.59));function z(O,k){for(let J=0;J<2;J++)C(O[J],i.node.worldToLocal(_.copy(k[J])))}return{prepare:D,grip:R,spout:v,cast:T,tip:N,row:z}}function Id(i,t=!1){let e=document.createElement("canvas");e.width=1536,e.height=512;let n=e.getContext("2d");n.translate(768,256),n.scale(1536/(Math.PI*2*325),512/640),n.lineCap=n.lineJoin="round";function s(c,f,p,d){let h=new Path2D(c);f&&(n.fillStyle=f,n.fill(h)),p&&(n.strokeStyle=p,n.lineWidth=d,n.stroke(h))}function r(c,f,p,d,h,g=0){n.beginPath(),n.ellipse(c,f,p,d,g,0,Math.PI*2),n.fillStyle=h,n.fill()}function o(c,f,...p){let d=n.createLinearGradient(0,c,0,f);return p.forEach((h,g)=>d.addColorStop(g/(p.length-1),h)),d}function a(c,f,p,d,h){n.save(),n.translate(c,f),n.scale(p,d);let g=n.createRadialGradient(0,0,0,0,0,1);g.addColorStop(0,h),g.addColorStop(1,"rgba(255,130,90,0)"),r(0,0,1,1,g),n.restore()}n.fillStyle=o(-180,315,"#bf6e5b","#ffdec6","#fff0d6","#ffcbad"),n.fillRect(-1100,-325,2200,650);for(let c of[-1,1]){n.save(),n.scale(c,1),a(170,118,103,52,"#ff756e98");for(let f=0;f<4;f++)s("M"+(148+f*15)+" 119l-8 15",null,"#ef825b99",3.5);if(s("M48 -39Q113 -81 188 -47Q121 -66 48 -30Z","#783e39"),n.translate(0,12),n.scale(1.01,.86),i)s("M42 75Q106 106 201 57L189 74L209 70Q123 124 42 75Z","#3f2022");else{let f="M43 76C44 -4 134 -34 187 22Q212 58 189 92Q126 128 53 94Z";s(f,o(4,44,"#d8b9bd","#fffefa")),n.save(),n.clip(new Path2D(f)),n.translate(-5,0),r(116,52,55.5,66,"#291b26"),r(116,52,49,61,o(4,102,"#151729","#116456","#4cbf79","#e5ff89")),r(116,47,26,39,"#102129"),s("M80 76Q115 102 152 72Q116 124 80 76Z","#cfff9a"),r(115,92,8,6,"#fff8bc"),r(146,64,6,8,"#a1faff"),r(116-c*26,29,15,16,"#fff"),r(116-c*7,18,5,6,"#fff"),r(116+c*24,81,7,8,"#fff");for(let p=0;p<7;p++)r(83+11*p,94-.018*(p*11-34)**2,1.8,4.6,"#fff9c49c",.2*(p-3));n.restore(),s("M42 75C40 0 123 -53 187 6L203 -11L197 11L223 3L198 29L203 59C174 -11 80 -16 42 75Z","#351b22"),s("M184 18L198 -3L189 0L187 -15L174 3Z","#351b22"),s("M190 90Q178 101 160 104",null,"#704134",4),s("M66 6Q88 -21 135 -23",null,"#bc7254",3)}n.restore()}a(0,126,21,15,"#e8805752"),s("M-4 130L1 133L5 131",null,"#c97b60",3),r(-4,123,2.4,2.4,"#fff9eb"),a(0,191,38,12,"#ff948683"),t?(s("M-49 174 Q-2 186 49 172 Q38 218 -1 218 Q-34 217 -49 174Z","#a84450","#80323b",3),s("M-31 202 Q-1 190 32 201 Q4 228 -31 202Z","#ff9b91"),s("M-38 178 Q-4 185 37 177 Q14 194 -28 187Z","#fff8dd")):(s("M-48 180 Q-9 204 48 176",null,"#873749",5),s("M-10 201Q0 203 12 200",null,"#fffcde",4));let l=new Sn(e);return l.anisotropy=4,l.colorSpace=Be,l}function C1(){let{sin:i,cos:t,PI:e,pow:n,exp:s}=Math,r=e*2,o=(...G)=>new $(...G),a=16762188,l=16770976,c=12282661,f=554343,p=477508,d=1679991,h=16774358,g=16769199,x=16764586,m=16774623,u=15260098,M=8929578,w=4989983,b=9257768,y=new le;y.name="\u827E\u7433";let C=[];function E(G,st,ut,et,xt){let It=new le;It.name=xt;let Vt=o(st,ut,et);It.position.copy(Vt).sub(G?.pivot||o()),(G?.node||y).add(It);let Kt={node:It,pivot:Vt,pos:[],norm:[],colors:[],idx:[],contour:[]};return C.push(Kt),Kt}let P=E(null,0,.736,0,"pelvis"),v=E(P,0,.82,0,"spine"),_=E(v,0,1.45,0,"head"),A=E(_,0,1.724,-.218,"ponytail"),S=E(_,0,1.73,-.24,"ribbon"),L=E(_,0,1.56,-.225,"loose hair"),D=E(_,0,1.56,-.225,"face framing locks"),R=1.226;P.node.scale.set(.759,R,.777),v.node.scale.y=1/R,_.node.scale.set(.727,.581,.729),S.node.position.y+=.059,S.node.scale.set(1.12,1.05,1),A.node.position.y+=.035,A.node.scale.set(1.09,1.14,1.07),L.node.scale.set(1.12,1.52,1.064),D.node.scale.copy(L.node.scale);let T=new $n({vertexColors:!0,side:ye,roughness:.78});T.onBeforeCompile=G=>{G.fragmentShader=G.fragmentShader.replace("#include <opaque_fragment>",`
      float facing = abs(dot(normal, normalize(vViewPosition)));
      float edge = 1.0 - smoothstep(0.08, 0.37, facing);
      float inkShade = smoothstep(0.07, 0.13, dot(normal, vec3(-0.44,0.79,0.42)));
      float soft = smoothstep(.42,.75,diffuseColor.b);
      vec3 tint = mix(vec3(.66,.57,.69),vec3(1.07,1.02,1.),inkShade);
      outgoingLight = mix(outgoingLight, diffuseColor.rgb, .33 + soft*.22) * mix(tint,vec3(1.),.42*soft);
      outgoingLight *= mix(vec3(1.), vec3(.63,.48,.49), edge*(1.-.46*soft));
      #include <opaque_fragment>`)};let N=new ve({color:4794169,side:xn});N.onBeforeCompile=G=>{G.vertexShader=G.vertexShader.replace("#include <project_vertex>",`
      vec4 mvPosition = modelViewMatrix * vec4(transformed,1.0);
      vec3 N = normalMatrix * normal;
      float weight = min(0.006,0.0026 - 0.00021*mvPosition.z);
      mvPosition.xyz += N * (weight / max(length(N),.01));
      mvPosition.z -= weight*.52;
      gl_Position = projectionMatrix * mvPosition;`)};function z(G,st,ut){if(ut&&!ut.length)return;let et=new xe;et.setAttribute("position",st.attributes.position),et.setAttribute("normal",st.attributes.normal),et.setIndex(ut||st.index);let xt=new oe(et,N);xt.name="outline",G.node.add(xt)}function O(G,st,ut,et,xt=[0,0,0]){let It=new ge().makeRotationFromEuler(new Cn(...xt));It.setPosition(o(...et).sub(G.pivot)),st.applyMatrix4(It);let Vt=G.pos.length/3,{position:Kt,normal:vt}=st.attributes;G.pos.push(...Kt.array),G.norm.push(...vt.array);let Yt=new jt(ut);for(let Gt=0;Gt<Kt.count;Gt++)G.colors.push(Yt.r,Yt.g,Yt.b);for(let Gt of st.index.array)G.idx.push(Vt+Gt);if(st.type==="SphereGeometry"&&Kt.count>100)for(let Gt of st.index.array)G.contour.push(Vt+Gt)}function k(G,st,ut,et,xt,It,Vt,Kt,vt,Yt=14){O(G,new Mi(1,Yt,Yt>14?12:8).scale(It,Vt,Kt),st,[ut,et,xt],vt)}function J(G,st,ut,et=.005,xt=10,It=6){let Vt=new li(ut.map(Kt=>o(...Kt)));O(G,new Rr(Vt,xt,et,It),st,[0,0,0])}function lt(G,st,ut,et,xt=!0,It=!1,Vt=!1){let Kt=[],vt=[],Yt=[],Gt=[];for(let Nt=0;Nt<=ut;Nt++)for(let pt=0;pt<=st;pt++){let Mt=pt/st,kt=Nt/ut,[zt,Bt,Pt,Jt,Me=1]=et(Mt,kt),Ft=new jt(Jt).multiplyScalar(Me);if(Kt.push(zt-G.pivot.x,Bt-G.pivot.y,Pt-G.pivot.z),vt.push(Ft.r,Ft.g,Ft.b),Gt.push(Mt,kt),pt&&Nt){let ae=Nt*(st+1)+pt;Yt.push(ae-st-2,ae-st-1,ae,ae-st-2,ae,ae-1)}}let Ot=new xe;Ot.setAttribute("position",new te(Kt,3)),Ot.setIndex(Yt),Ot.computeVertexNormals();let St=Ot.attributes.normal;if(xt)for(let Nt=0;Nt<=ut;Nt++){let pt=Nt*(st+1),Mt=o().fromBufferAttribute(St,pt).add(o().fromBufferAttribute(St,pt+st)).normalize();St.setXYZ(pt,Mt.x,Mt.y,Mt.z),St.setXYZ(pt+st,Mt.x,Mt.y,Mt.z)}if(It)return Ot.setAttribute("uv",new te(Gt,2)),Ot;let bt=G.pos.length/3;G.pos.push(...Kt),G.norm.push(...St.array),G.colors.push(...vt);for(let Nt of Yt)G.idx.push(Nt+bt);if(Vt)for(let Nt of Yt)G.contour.push(Nt+bt)}function tt(G,st,ut,et=20){lt(G,et,ut.length-1,(xt,It)=>{let[Vt,Kt,vt,Yt=0,Gt=0,Ot=1]=ut[Math.round(It*(ut.length-1))];return[Yt+Kt*i(xt*r),Vt,Gt+vt*t(xt*r),st,Ot]},!0,!1,!0)}function j(G,st,ut,et,xt,It=[0,0,1],Vt=!1,Kt=12){let vt=new li(ut.map(bt=>o(...bt))),Yt=o(...It).normalize(),Gt,Ot,St;lt(G,Vt?14:8,Vt?Math.max(24,Kt):Kt,(bt,Nt)=>{if(bt===0){let ae=vt.getTangent(Nt);Gt=vt.getPoint(Nt),Ot=o().crossVectors(ae,Yt).normalize(),St=o().crossVectors(Ot,ae).normalize()}let pt=i(r*bt),Mt=t(r*bt),kt=Vt?.004+Math.min(1,Nt*8+.24)*n(1-Nt,.69)*(1.08+.85*Nt):.009+n(Math.max(0,i(e*Nt)),.71)*(1.2-.48*Nt),zt=Gt.clone().addScaledVector(Ot,et*kt*pt).addScaledVector(St,xt*kt*Mt*(Vt?.76:1));if(!Vt)return[zt.x,zt.y,zt.z,st];let Bt=1-pt*pt,Pt=zt.y-1.682+.018*pt*pt+.011*i(zt.x*63+zt.z*7)+.027*zt.x,Jt=s(-(Pt*Pt)*1520),Me=.21+.67*Bt+.14*i(e*Nt)+.09*i(14*pt+Nt*2),Ft=new jt(st).multiplyScalar(Me);return Ft.lerp(new jt(16759171),(.53*Jt+.09*s(-((zt.y-1.035)**2)*125))*Bt),[zt.x,zt.y,zt.z,Ft]},!0,!1,Vt&&et>.032)}let ct=Id(!1),nt=Id(!0),F=Id(!1,!0),q=new $n({map:ct,roughness:1,emissiveMap:ct,emissive:16777215,emissiveIntensity:.24}),Z=1.476,X=new oe(lt(_,64,40,(G,st)=>{let ut=(G-.5)*r,et=2*st-1,xt=Math.sqrt(Math.max(0,1-et*et)),It=.015*s(-((ut/.134)**2)-((et+.38)/.149)**2),Vt=1-.46*n(Math.max(0,(-et-.24)/.76),1.65);return[.307*xt*i(ut)*Vt,Z+.32*et+.017*n(Math.max(0,-et),3),.305*xt*t(ut)+It+.121*n(Math.max(0,-et),2),16777215]},!0,!0),q);X.castShadow=!0,_.node.add(X),z(_,X.geometry);for(let G of[-1,1])k(_,x,G*.299,1.405,.072,.043,.064,.044,[0,0,-G*.33]),k(_,16030594,G*.319,1.402,.104,.021,.035,.013),k(_,a,G*.317,1.36,.103,.016,.016,.016);let at=new jt(5580600),Tt=new jt(11885628),B=new jt(16356704),Et=new jt(16767638);function Ct(G,st,ut,et,xt=0){let It=st+.068*i(5*G)+.035*t(12*G)-.043*ut*ut,Vt=.52+.17*t(G*19+st*2)+.07*i(G*67-st*5)+xt,Kt=at.clone().lerp(Tt,Math.max(.04,Vt*(.35+.62*et)+.22*(1-ut*ut))),vt=s(-((It-1.008)**2)*123),Yt=s(-((It-.96+.027*i(G*100))**2)*880);return Kt.lerp(B,Math.max(0,et)*vt*.63),Kt.lerp(Et,Math.max(0,et)*Yt*.78*n(.5+.5*t(G*38),1.1)),Kt}function Dt(G,st,ut=0){let et=.348+ut;return[et*i(st)*i(G),Z+(et+.008)*t(st),(et+.003)*i(st)*t(G)-.013]}lt(_,156,44,(G,st)=>{let ut=r*G,et=.004+(1-st)*(1.842-.687*t(ut)+.026*i(ut*7)),xt=i(ut*21+.94*t(et*3));return[...Dt(ut,et,.004*xt),Ct(ut,et,xt,.56,-.14)]},!0,!1,!0);let Y=[[-1.48,-.084,-1.36,1.97,.225,.001],[-1.09,-.08,-1.12,1.703,.224,.002],[-.95,-.025,-.72,1.655,.23,.012],[-.73,-.095,-.544,1.532,.212,.017],[-.57,.026,-.417,1.434,.151,.023],[-.31,-.113,-.183,1.478,.165,.016],[-.131,-.112,.061,1.601,.209,.015],[.018,.19,.268,1.442,.228,.012],[.27,.14,.498,1.514,.221,.009],[.686,.121,.693,1.654,.227,.012],[.938,.204,1.18,1.92,.24,.007],[1.39,.095,1.462,1.881,.246,.001],[-.522,.1,-.753,1.57,.047,.038],[-.246,.038,-.372,1.524,.054,.039],[-.016,-.166,-.008,1.626,.044,.034],[.213,.049,.424,1.554,.068,.037],[.71,.016,.984,1.784,.064,.033]];for(let[G,[st,ut,et,xt,It,Vt]]of Y.entries())lt(_,14,36,(Kt,vt)=>{let Yt=i(r*Kt),Gt=t(r*Kt),Ot=.088+vt*(xt-.088),St=st+(et-st)*vt+ut*i(vt*e)+.114*i(e*vt*1.32)+.08*i(e*vt*2.03),bt=n(Math.max(1e-5,1-n(vt,2.85)),.81),Nt=St-Yt*It*bt*(1.12+.13*i(vt*e)),pt=.002+i(vt*e*.92)*(.012+Vt)+.009*vt+(.013*Gt-.007*Yt*Yt)*bt,Mt=Ct(Nt,Ot,Yt,Gt,.068*i(G*5));return Math.abs(Yt)>.89&&Mt.multiplyScalar(.68),[...Dt(Nt,Ot,pt),Mt]},!0,!1,It>.12);for(let G of[-1,1])j(_,7747372,[[G*.148,1.764,.087],[G*.272,1.64,.177],[G*.309,1.497,.157],[G*.293,1.312,.117],[G*.322,1.239,.089]],.064,.046,[G,0,.57],!0,23),j(_,10308656,[[G*.249,1.615,.2],[G*.267,1.481,.213],[G*.249,1.361,.191],[G*.22,1.285,.179],[G*.267,1.187,.131]],.035,.023,[G,0,.82],!0,24),j(_,7352616,[[G*.282,1.533,.186],[G*.267,1.392,.179],[G*.234,1.259,.183],[G*.211,1.212,.146]],.012,.011,[G,0,.45],!0),j(_,6628139,[[G*.295,1.596,-.057],[G*.32,1.43,-.109],[G*.294,1.302,-.151],[G*.354,1.197,-.114]],.053,.034,[G,0,-.35],!0),j(_,10375991,[[G*.078,1.801,.075],[G*.226,1.776,.098],[G*.322,1.639,.165],[G*.342,1.486,.158],[G*.354,1.393,.124]],.014,.01,[G,0,.31],!0),J(_,c,[[G*.305,1.371,.135],[G*.307,1.305,.133]],.004),k(_,l,G*.307,1.305,.133,.011,.015,.012),j(_,f,[[G*.307,1.301,.133],[G*.307,1.26,.133],[G*.307,1.236,.133]],.016,.014);for(let G of[-1,1])j(_,10111539,[[-.086,1.793,.102],[-.047,1.832,.099],[.024,1.852+.008*G,.09],[.127,1.823,.081+.02*G],[.19,1.77,.095]],.008,.005,[0,0,1],!0,22);for(let G=0;G<5;G++){let st=G*r/5+.14,ut=t(st),et=i(st);j(_,G%2?a:l,[[-.234,1.6,.283],[-.234+.026*ut,1.6+.034*et,.291+.016*ut-.011*et],[-.234+.044*ut,1.6+.063*et,.289+.035*ut-.024*et]],.014,.006,[-.6,.35,1])}k(_,c,-.234,1.6,.296,.023,.023,.012,[0,-.55,0]),k(_,d,-.237,1.605,.304,.016,.016,.012,[0,-.55,0]),k(_,l,-.24,1.61,.315,.006,.006,.003);for(let G=0;G<3;G++)k(_,G===1?a:l,-.269-G*.012,1.565-G*.012,.246-G*.013,.011,.008,.01);k(A,7352861,0,1.637,-.439,.147,.189,.135);for(let G=0;G<12;G++){let st=G*r/12,ut=i(st),et=t(st),xt=1.257+.082*i(G*2.9);j(A,[9191716,10375216,8139294][G%3],[[0,1.708,-.182],[.098*ut,1.764+.06*et,-.378],[.16*ut,1.62,-.453-.135*et],[.158*ut+.026,1.461,-.492-.154*et],[.15*ut-.009,xt+.049,-.519-.111*et],[.202*ut-.033,xt,-.565-.115*et]],.087,.058,[ut,.15,-et],!0,18)}for(let G of[-1,1])k(S,p,.135*G,1.795,-.254,.147,.08,.047,[0,0,.39*G]),k(S,d,.159*G,1.81,-.251,.15,.078,.036,[0,0,.4*G]),J(S,a,[[0,1.76,-.202],[G*.103,1.841,-.207],[G*.246,1.906,-.227],[G*.284,1.87,-.239]],.006),j(A,f,[[.013*G,1.777,-.24],[G*.139,1.715,-.294],[G*.217,1.556,-.353],[G*.245,1.449,-.435]],.058,.019,[G,0,-1]),k(S,f,.15*G,1.781,-.283,.126,.035,.04,[0,0,.25*G]);k(S,1222263,0,1.779,-.231,.053,.058,.069),lt(L,56,14,(G,st)=>{let ut=(G-.5)*e,et=.926+st*.63+.034*t(ut*11)*(1-st);return[(.254+.047*i(e*st))*i(ut),et,-.122-(.185+.062*i(e*st))*t(ut)-.009*i(10*ut+st*7),6566185,.72+.14*t(16*ut)]},!1);for(let G=0;G<=15;G++){let st=(G/15-.5)*e,ut=i(st),et=t(st),xt=.827+.095*i(G*2.2),It=i(G*1.4),Vt=[[.147*ut,1.634,-.154*et],[.272*ut,1.51,-.298*et],[.299*ut+.024*It,1.333,-.301*et-.036],[.345*ut-.033*It,1.169,-.305*et-.086],[.31*ut+.06*t(G),xt+.163,-.292*et-.092],[.379*ut-.038*t(G),xt+.062,-.245*et-.141],[.307*ut-.093*t(G),xt,-.258*et-.127]];j(L,[8336675,9981488,9848104][G%3],Vt,.087,.062,[ut,0,-et],!0,31);let Kt=Vt.map(([vt,Yt,Gt],Ot)=>{let St=.015+.053*i(e*Ot/6);return[vt+St*ut-.043*et*t(Ot+G),Yt,Gt-St*et]});j(L,G%2?7419172:11821374,Kt,.013,.011,[ut,0,-et],!0,25)}for(let G=-7;G<=7;G++){let st=G*.196;lt(L,10,21,(ut,et)=>{let xt=i(r*ut),It=t(r*ut),Kt=st+.057*i(e*et*1.2+G*.6)-.081*et*i(st)+.146*xt*n(1-et**3,.7),vt=1.615-et*(.222-.055*st*st+.02*t(G*3.4)),Yt=.244+.099*i(2.34*et)+(.014*It-.009*xt*xt)*i(e*et),Gt=.44+.12*t(G*6.7)+.25*It+.085*t(xt*9-.91*et),Ot=at.clone().lerp(Tt,Math.max(Gt,.1));return[Yt*i(Kt),vt,-.024-.975*Yt*t(Kt),Ot]})}for(let G of[-1,1]){for(let st=0;st<3;st++){let ut=Array.from({length:54},(et,xt)=>{let It=xt/53,Vt=(1-It)*1.73,Kt=It*r*2.82+st*r/3,vt=.378+.019*i(e*It)+.013*t(2*Kt)-.074*(1-It)**6;return[G*vt*i(Vt),1.39+.084*(1-It)**2+.024*i(Kt),-.029-(vt-.036)*t(Vt)]});J(L,[9455661,10770486,7614507][st],ut,.015,106,10)}for(let st=0;st<2;st++){let ut=1.386+st*.016;j(L,st?l:a,[[0,ut,-.408],[G*.038,ut+.007,-.403],[G*.074,ut+.014+st*.012,-.393]],.011,.006,[0,0,-1])}j(D,b,[[G*.258,1.513,.128],[G*.258,1.381,.14],[G*.251,1.249,.19],[G*.2,1.157,.26],[G*.214,1.067,.266],[G*.257,.97,.222],[G*.202,.87,.204]],.04,.028,[G,0,.9],!0,31),j(D,11164727,[[G*.267,1.431,.12],[G*.277,1.279,.176],[G*.243,1.177,.23],[G*.253,1.093,.227],[G*.295,.989,.18],[G*.251,.908,.171]],.014,.011,[G,0,1],!0,28)}k(L,c,0,1.39,-.401,.038,.03,.021),k(L,a,0,1.39,-.413,.032,.024,.014),k(L,d,0,1.39,-.419,.025,.019,.014),k(L,l,.006,1.397,-.432,.006,.005,.003),J(L,c,[[0,1.367,-.408],[0,1.34,-.408]],.003),j(L,a,[[0,1.34,-.408],[0,1.321,-.408],[0,1.302,-.408]],.012,.009),tt(v,x,[[1.052,.084,.084],[1.127,.064,.068],[1.167,.059,.062,0,0,.88],[1.254,.065,.061,0,0,.74]]);let Q=2306647,H=11084092,K=13447495,ht=16776435;function mt(G,st=!1){let ut=E(P,0,.79,0,"skirt"),et=E(v,0,.91,0,"blouse"),xt=st?m:G?Q:h,It=st?.447:G?.455:.568;function Vt(St,bt,Nt=0){let pt=St*r,Mt=G?16:13;if(st){let Bt=Me=>Math.sign(Me)*n(Math.abs(Me),.81),Pt=.166+.045*i(e*.5*Math.min(1,bt*2.27))-.019*n(bt,2),Jt=.009*s(-((bt-.51-.025*t(pt*3))**2)*680);return[Bt(i(pt))*(Pt+Nt),.847-(.847-It)*bt,(.765*Pt+Nt+Jt)*Bt(t(pt)),xt,.92+.08*bt-.12*s(-((bt-.45)**2)*53)]}let kt=.57*t(Mt*pt)+.29*i(Mt*pt*2)+.14*i(Mt*pt*3),zt=.158+(.149+.019*kt)*n(bt,1.35)+Nt;return[i(pt)*zt,.847-(.847-It)*bt+.005*bt*kt,t(pt)*zt*.82-.012*bt,xt,.87+.19*kt]}lt(ut,96,st?28:10,(St,bt)=>Vt(St,1-bt),!0,!1,!0);let Kt=(St,bt,Nt)=>lt(ut,96,1,(pt,Mt)=>{let kt=Vt(pt,St+Mt*bt,.003);return kt[3]=Nt,kt});if(st){Kt(.942,.009,14005393),Kt(.968,.012,u);for(let St of[-1,1]){let bt=St*.109;J(ut,14731951,Array.from({length:17},(Nt,pt)=>Vt(bt,.453+.536*pt/16,.002).slice(0,3)),.0027,18);for(let Nt of[.596,.72,.844]){let[pt,Mt,kt]=Vt(bt,Nt,.003);k(ut,12754022,pt,Mt,kt,.008,.008,.007,U,8)}}}else G?(Kt(.883,.01,15385219),Kt(.927,.024,16044703),Kt(.979,.021,1515581)):(Kt(.87,.036,16302688),Kt(.97,.03,g),lt(ut,96,2,(St,bt)=>{let[Nt,pt,Mt]=Vt(St,.95+bt*.05,-.015);return[Nt,pt-bt*(.017+.008*i(24*r*St)),Mt,16775137]}));if(lt(ut,96,1,(St,bt)=>{let[Nt,pt,Mt]=Vt(St,1);return[Nt*bt,pt+.057*(1-bt),Mt*bt,st?u:G?1317942:6306344]}),tt(ut,G?1515063:w,[[.602,.158,.116],[.72,.187,.134],[.798,.142,.116]]),tt(et,G?ht:h,[[.794,.152,.129],[.85,.157,.116],[.867,.168,.131],[.886,.16,.126],[.96,.189,.141],[1.034,.198,.138],[1.085,.18,.106],[1.114,.094,.081],[1.115,.06,.059]],26),st){let bt=function(pt,Mt){return .5*i(22*pt+t(7*Mt))+.25*t(31*pt+7*Mt)+.25*i(13*pt-8*Mt)},Nt=function(pt,Mt,kt,zt,Bt){lt(et,108,18,(Pt,Jt)=>{let Me=Pt*r,Ft=Jt*r,ae=bt(Me,Ft),Ne=zt*(1+.087*ae);return[(pt+Ne*t(Ft))*i(Me),kt+Bt*i(Ft)*(1+.128*ae)+.009*t(6*Me),(Mt+Ne*t(Ft))*t(Me),16774368,.96+.09*ae]})};tt(et,m,[[.66,.214,.179],[.98,.182,.151],[1.11,.174,.145]]),lt(et,100,30,(pt,Mt)=>{let kt=.047+(r-.094)*pt,zt=bt(kt,Mt*4.8),Bt=.22+.012*t(r*Mt)-.021*s(-((Mt-.4)**2)*27)+.006*zt;return[Bt*i(kt),.66+.448*Mt+.012*zt,.82*Bt*t(kt),16774368,.94+.092*zt]},!1),Nt(.189,.156,.664,.055,.045),Nt(.156,.135,1.105,.096,.085);for(let pt=0;pt<54;pt++){let Mt=r*pt/54,kt=i(Mt),zt=t(Mt),Bt=.047+.014*t(pt*1.5),Pt=1.105+.014*i(pt*2.28)-.045*zt+.025*Math.abs(kt);j(et,pt%2?16775149:16772569,[[kt*.176,Pt+.06,zt*.159],[kt*.227,Pt+.019,zt*.207],[kt*.224-.013*zt,Pt-.015,zt*.194+.013*kt],[kt*.205-.024*zt,Pt-Bt,zt*.18+.024*kt]],.035,.024,[kt,.24,zt])}for(let pt of[-1,1]){J(et,m,[[pt*.016,.67,.192],[pt*.011,.831,.188],[pt*.013,.933,.171],[pt*.016,1.044,.187]],.013);for(let Mt=0;Mt<9;Mt++){let kt=.042+.033*t(Mt*3.4);k(et,16774368,pt*.032,.687+.045*Mt,.174+.007*t(Mt*.65),.031,.041,.023,[0,0,pt*kt],8)}}for(let pt of[.809,.941]){for(let Mt of[-1,1])k(et,w,Mt*.066,pt,.186,.034,.032,.014,[0,0,.7*Mt]),k(et,M,Mt*.066,pt,.192,.027,.025,.013,[0,0,.7*Mt]),k(et,l,Mt*.074,pt,.205,.005,.005,.004),J(et,c,[[Mt*.056,pt,.201],[Mt*.034,pt+.012,.212],[Mt*.015,pt,.213]],.007);k(et,w,0,pt,.213,.054,.019,.016),k(et,12151093,0,pt+.003,.218,.05,.013,.014);for(let Mt of[-.023,.023])J(et,a,[[Mt,pt-.017,.223],[Mt,pt,.234],[Mt,pt+.017,.222]],.005)}}else if(G){tt(ut,1581892,[[.81,.171,.144],[.849,.18,.141],[.867,.178,.144],[.872,.161,.123]]),J(et,13092279,[[.01,.86,.128],[.01,.98,.145],[.01,1.084,.107]],.004);for(let St=0;St<3;St++)k(et,14076070,0,.895+.045*St,.137+.006*St,.008,.008,.005);for(let St of[-1,1])j(et,15855853,[[St*.06,1.132,.038],[St*.11,1.088,.092],[St*.118,1.018,.128]],.065,.021,[0,.33,1]),J(et,12238023,[[St*.01,1.071,.127],[St*.08,1.034,.127],[St*.116,1.02,.132],[St*.146,1.086,.093]],.0035),k(et,H,St*.058,1.041,.16,.066,.039,.021,[0,-St*.32,St*.25]),k(et,K,St*.066,1.049,.173,.055,.027,.018,[0,-St*.34,St*.28]),k(et,7017e3,St*.076,1.038,.186,.035,.012,.008,[0,-St*.4,.14*St]),j(et,H,[[St*.008,1.048,.16],[St*.036,1.004,.162],[St*.053,.946,.16],[St*.087,.922,.16]],.028,.011),J(et,K,[[St*.009,1.024,.175],[St*.03,.99,.176],[St*.044,.951,.17]],.004);k(et,K,0,1.043,.187,.026,.03,.021)}else{let St=function(bt,Nt,pt=0){let Mt=.071+Nt*Nt*.995,kt=Mt+bt*(r-2*Mt),zt=t(9*kt)*Nt*.008,Bt=.117+Nt*.258+zt+pt,Pt=1.155-Nt*(.203-.064*t(kt))+.009*Nt*t(kt*6)+.038*i(Nt*e);return[Bt*i(kt),Pt,(.132+.12*Nt+zt+pt)*t(kt)-Nt*.026,f,.91+.12*t(9*kt)]};tt(et,1657665,[[.815,.169,.141],[.87,.17,.147],[.908,.181,.144],[.916,.183,.143]]),tt(et,M,[[.795,.177,.15],[.837,.18,.154],[.882,.182,.154]]);for(let bt of[.806,.868])tt(et,w,[[bt,.182,.155],[bt+.009,.183,.157]]);for(let bt of[-1,1])J(et,M,[[bt*.127,1.095,.105],[bt*.107,.97,.127],[bt*.106,.904,.125],[bt*.101,.85,.125]],.028,7),J(et,a,[[bt*.111,1.029,.123],[bt*.089,.971,.145],[bt*.088,.885,.142]],.005);J(et,a,[[-.041,.838,.16],[-.034,.866,.16],[.035,.866,.16],[.043,.836,.16],[.037,.803,.16],[-.033,.803,.16],[-.041,.838,.16]],.008,22),J(et,l,[[-.039,.84,.163],[-.014,.84,.163]],.005),k(ut,w,-.202,.718,.145,.116,.115,.071,[0,-.42,-.18]),k(ut,M,-.202,.719,.151,.11,.11,.069,[0,-.42,-.18]),k(ut,10702380,-.219,.755,.18,.11,.066,.052,[0,-.42,-.14]),J(ut,c,[[-.308,.75,.149],[-.256,.696,.199],[-.155,.698,.234],[-.118,.742,.213]],.006),k(ut,a,-.225,.704,.221,.014,.028,.01,[0,-.26,.49]),k(ut,l,-.204,.709,.228,.011,.023,.008,[0,-.23,-.74]),lt(et,52,10,St,!1),lt(et,52,1,(bt,Nt)=>[...St(bt,.922+Nt*.066,.003).slice(0,3),a],!1);for(let bt of[0,1]){let Nt=Array.from({length:12},(pt,Mt)=>St(bt,Mt/11,.003).slice(0,3));J(et,a,Nt,.006,16);for(let pt=0;pt<3;pt++){let Mt=St(bt===0?.062+.03*pt:.938-.03*pt,.78,.006);k(et,l,...Mt.slice(0,3),.006,.018,.009,[.42,1.18,bt?-.45:.45],8)}}k(et,p,0,1.117,-.123,.186,.087,.098),k(et,f,0,1.139,-.124,.197,.069,.104),tt(et,p,[[1.072,.177,.139],[1.11,.178,.146],[1.159,.134,.139],[1.165,.094,.093]]),tt(et,1146731,[[1.114,.174,.151],[1.146,.164,.151],[1.167,.105,.11]]),k(et,c,0,1.1,.151,.052,.043,.019);for(let bt=0;bt<8;bt++)k(et,a,.032*i(bt*e/4),1.1+.032*t(bt*e/4),.164,.014,.013,.012,U,8);k(et,l,0,1.1,.175,.027,.027,.019),k(et,16227618,0,1.1,.19,.018,.018,.009)}let vt=[],Yt=[];for(let St of[-1,1]){let bt=E(P,St*.102,.701,0,"thigh"),Nt=E(bt,St*.106,.4,0,"shin"),pt=.106*St;if(k(bt,x,pt,.539,.003,.075,.198,.077),k(Nt,x,pt,.337,0,.069,.165,.073),k(bt,G?1317942:w,pt,.642,-.001,.09,.097,.092),st){tt(Nt,m,[[.083,.078,.083,pt],[.148,.069,.077,pt],[.163,.072,.079,pt],[.189,.069,.075,pt],[.287,.086,.092,pt],[.364,.086,.091,pt],[.392,.081,.086,pt]]),tt(Nt,m,[[.36,.087,.092,pt],[.369,.092,.097,pt],[.396,.092,.096,pt],[.398,.063,.064,pt]]),tt(Nt,u,[[.355,.087,.092,pt],[.362,.087,.094,pt]]);let Jt=pt+St*.039;J(Nt,c,[[Jt-.021,.354,.098],[Jt-.021,.387,.098],[Jt+.021,.387,.079],[Jt+.021,.354,.079],[Jt-.021,.354,.098]],.006),k(Nt,a,Jt,.372,.097,.016,.012,.006),tt(Nt,u,[[.15,.074,.082,pt],[.164,.075,.083,pt]]),k(Nt,14134372,pt+St*.066,.161,.043,.012,.013,.012)}else if(G)tt(Nt,Q,[[.073,.059,.066,pt],[.184,.055,.062,pt],[.294,.071,.077,pt],[.356,.069,.075,pt]]),tt(Nt,1647424,[[.341,.072,.08,pt],[.365,.073,.08,pt]]),tt(Nt,5002353,[[.348,.073,.081,pt],[.352,.073,.081,pt]]);else{tt(Nt,M,[[.069,.075,.08,pt],[.161,.072,.077,pt],[.174,.081,.085,pt],[.192,.077,.077,pt],[.345,.089,.096,pt]]);for(let Jt of[.177,.247,.33])tt(Nt,w,[[Jt-.011,.092,.094,pt],[Jt+.023,.092,.094,pt]]),tt(Nt,Jt>.3?10244408:M,[[Jt-.003,.093,.096,pt],[Jt+.017,.093,.096,pt],[Jt+.037,.09,.093,pt]]),Jt<.3&&J(Nt,a,[[pt-.021,Jt+.004,.096],[pt-.014,Jt+.025,.096],[pt+.019,Jt+.025,.096],[pt+.019,Jt-.004,.096],[pt-.021,Jt-.004,.096]],.005);tt(Nt,10047798,[[.336,.102,.104,pt],[.381,.102,.105,pt],[.383,.069,.072,pt]])}let Mt=st?m:G?5779239:7878943;if(tt(Nt,st?14140329:3874848,[[0,0,0,pt,.044],[0,.066,.112,pt,.044],[.009,.084,.135,pt,.043],[.036,.086,.135,pt,.043],[.045,.078,.126,pt,.043]]),st){let Jt=[[.031,.086,.138,.042],[.056,.086,.134,.042],[.081,.083,.119,.043],[.1,.077,.099,.035],[.119,.073,.082,.016],[.136,.071,.077,0]],Me=Ft=>Math.acos((.059-Ft[3])/Ft[2]);for(let Ft of[!0,!1])lt(Nt,16,Jt.length-1,(ae,Ne)=>{let on=Jt[Math.round(Ne*(Jt.length-1))],[V,rt,yt,gt]=on,ft=Me(on),Ut=Ft?(2*ae-1)*ft:ft+ae*(r-2*ft);return[pt+rt*i(Ut),V,gt+yt*t(Ut),Ft?1644831:Mt]},!1)}else tt(Nt,Mt,[[.031,.086,.138,pt,.042],[.06,.086,.132,pt,.042],[.09,.077,.108,pt,.028],[.128,.069,.077,pt,0],[.14,.053,.058,pt,-.005]]),k(Nt,Mt,pt,.077,.074,.082,.043,.102),J(Nt,G?7815210:10311473,[[pt-.067,.087,.086],[pt,.121,.081],[pt+.067,.087,.086]],.012);let kt=E(v,.182*St,1.059,0,"arm"),zt=E(kt,.238*St,.859,0,"forearm");if(k(kt,x,.211*St,.934,0,.049,.127,.053,[0,0,.25*St]),G&&k(kt,x,.238*St,.859,0,.043,.046,.046),!st){G?k(kt,ht,.213*St,.995,0,.076,.107,.079,[0,0,.29*St]):k(kt,h,.232*St,.941,0,.083,.098,.086,[0,0,.19*St]);let Jt=G?.913:.834,Me=G?.226*St:.235*St;tt(kt,G?15132909:g,[[Jt,.063,.066,Me],[Jt+.01,.067,.07,Me],[Jt+.036,.069,.072,Me],[Jt+.043,.052,.057,Me]]),G&&(tt(kt,ht,[[Jt,.065,.068,Me],[Jt+.018,.069,.072,Me]]),tt(kt,Q,[[Jt+.011,.069,.073,Me],[Jt+.018,.07,.074,Me]]),k(kt,l,Me+.066*St,Jt+.014,.024,.006,.008,.006))}let Bt=St*(G?.284:.31);if(k(zt,x,(.238*St+Bt)*.5,.794,.013,.045,.107,.047,[0,0,St*(G?.24:.34)]),st){let Jt=function(Me,Ft,ae,Ne,on){tt(Me,m,Ft);for(let V=0;V<on;V++){let rt=ae+(Ne-ae)*V/(on-1),yt=.0135+.003*i(V*3.4);lt(Me,20,1,(gt,ft)=>{let Ut=.001+yt*ft*(1+.27*t(5*gt*r)),$t=rt+i(gt*r)*Ut,re=Ft.findIndex(Ie=>Ie[0]>$t),ee=Ft[re-1],ue=Ft[re],pe=($t-ee[0])/(ue[0]-ee[0]),he=Ie=>ee[Ie]*(1-pe)+ue[Ie]*pe,be=St*(V*2.39996+.9+Ut*t(gt*r)/he(1));return[he(3)+(he(1)+.002)*i(be),$t,he(4)+(he(2)+.002)*t(be),ft?V%2?15957905:13456224:a]})}};tt(zt,m,[[.725,.058,.055,Bt,.024],[.759,.061,.059,Bt,.024]]),Jt(zt,[[.735,.053,.061,Bt,.022],[.756,.071,.069,Bt,.024],[.785,.084,.08,.287*St,.019],[.871,.076,.078,.246*St,0],[.894,.06,.061,.24*St,0]],.777,.852,8),Jt(kt,[[.843,.058,.061,.249*St,0],[.911,.083,.083,.231*St,0],[1.018,.077,.079,.209*St,0],[1.063,.058,.056,.19*St,0],[1.08,.003,.003,.186*St,0]],.897,1.021,12)}let Pt=Bt+.005*St;tt(zt,x,[[.665,.024,.035,Pt,.037],[.68,.034,.048,Pt,.035],[.702,.034,.044,Bt,.032],[.733,.033,.034,Bt,.026],[.766,.036,.036,Bt-.012*St,.02]],14);for(let Jt=0;Jt<4;Jt++){let Me=[.052,.069,.077,.071][Jt],Ft=.001+Jt*.022,ae=Jt===0?.0104:.0121,Ne=.677-Me;tt(zt,x,[[Ne,.001,.001,Pt-St*.019,Ft],[Ne+.006,ae*.81,ae*.75,Pt-St*.017,Ft],[Ne+.018,ae,.011,Pt-St*.009,Ft+.001],[.662,ae*1.06,.012,Pt+.002*St,Ft],[.684,ae,.011,Pt,Ft]],9)}tt(zt,x,[[.651,.004,.004,Bt-.041*St,.077],[.663,.013,.013,Bt-.039*St,.077],[.685,.016,.019,Bt-.034*St,.071],[.708,.018,.023,Bt-.02*St,.058],[.718,.009,.011,Bt,.048]],10),vt.push({arm:kt,forearm:zt,hx:Bt}),Yt.push({thigh:bt,shin:Nt})}let Gt=E(vt[1].forearm,vt[1].hx,.704,.033,"sword"),Ot=vt[1].hx;J(Gt,w,[[Ot,.704,-.092],[Ot,.704,.147]],.021),k(Gt,a,Ot,.704,-.089,.034,.034,.036),J(Gt,a,[[Ot-.119,.704,.183],[Ot-.066,.704,.151],[Ot,.704,.146],[Ot+.065,.704,.151],[Ot+.119,.704,.183]],.019),k(Gt,c,Ot,.707,.155,.056,.035,.042),k(Gt,4515546,Ot,.733,.155,.028,.017,.025);for(let St of[-1,1])lt(Gt,2,3,(bt,Nt)=>{let pt=[.164,.243,.708,.846][Math.round(Nt*3)],Mt=[.042,.066,.044,.001][Math.round(Nt*3)];return[Ot+(bt*2-1)*Mt,.704+St*Mt*(bt===.5?.34:0),pt,bt===0?9091816:15006975]},!1);return Gt.node.visible=!1,{shirt:et,waist:ut,legs:Yt,arms:vt,sword:Gt}}let U=[0,0,0],I=mt(!0),W=mt(!1),it=mt(!1,!0),_t=E1(v,{joint:E,wire:J,oval:k,add:O,surface:lt,loft:tt});for(let G of C){if(!G.idx.length)continue;let st=new xe;st.setAttribute("position",new te(G.pos,3)),st.setAttribute("normal",new te(G.norm,3)),st.setAttribute("color",new te(G.colors,3)),st.setIndex(G.idx);let ut=new oe(st,T);ut.castShadow=!0,G.node.add(ut),G.node.name.startsWith("tool-")||z(G,st,G.contour),G.pos=G.norm=G.colors=G.idx=G.contour=null}let dt=it.waist.node.children[0].geometry.attributes.position,Ht=dt.array.slice(),At,Rt=-1,qt=!1,Lt=0;function Wt(G){At=G==="winter"?it:G?I:W,_.node.position.y=At===it?.556:At===I?.483:.516,L.node.visible=D.node.visible=At===it,S.node.visible=A.node.visible=!L.node.visible;for(let st of[I,W,it]){let ut=At===st;st.shirt.node.visible=st.waist.node.visible=ut,st.arms.forEach(({arm:et})=>et.node.visible=ut),st.legs.forEach(({thigh:et})=>et.node.visible=ut)}}let ce=new ln,ie=new ln,Xt=new Cn,me=null;function ot(G,st,ut,et=0,xt=null,It=null,Vt=null,Kt=null,vt=!1){let Yt=!!(It?.battle||It?.guard),Gt=It?.dash,Ot=Gt&&G<Gt.until?i(e*Gt.progress):0,St=It&&It.hit>G?i(e*(It.hit-G)/.31):0,bt=_t.prepare(!st&&!ut&&!et?xt:null);ut&&!qt&&(Rt=G),qt=ut;let Nt=It?.cut,pt=ut?It?.swing??Math.min(1,Nt?(G-Nt.time)/(Nt.until-Nt.time):(G-Rt)/.31):0,Mt=i(e*pt),kt=11*G,zt=st?i(kt):0,Bt=i(2.5*G),{arms:Pt,legs:Jt,sword:Me,waist:Ft}=At,ae=At===it;if(P.node.rotation.y=.133*zt,v.node.position.y=.084+.006*Bt,v.node.rotation.set((st?.085:0)+.14*Mt,-.225*zt-.76*Mt,.016*Bt),_.node.rotation.set(-.075+.023*Bt-(st?.094:0),.078*zt+.505*Mt+.068*i(1.27*G),-.029*Bt),A.node.rotation.set(.061*Bt+(st?.15*t(kt*2):0),.13*zt+.092*i(2*G),.03*zt),L.node.rotation.set(.054*Bt+(st?.13:0),.084*zt,.048*zt),Yt&&(v.node.rotation.x+=.05+.48*Ot-.29*St,v.node.rotation.y+=.22*Ot,_.node.rotation.x-=.16*Ot+.12*St,L.node.rotation.x-=.41*Ot,A.node.rotation.x-=.48*Ot),bt&&(v.node.rotation.set(.39*bt.weight-.1*bt.windup,bt.twist,-bt.twist*.16),_.node.rotation.set(.064*bt.weight+.09*bt.ready,-.48*bt.twist,bt.twist*.12),A.node.rotation.x-=.18*bt.weight,L.node.rotation.x-=.28*bt.weight),Ft.node.rotation.x=(st&&!ae?-.071*Math.abs(zt):0)+.018*Bt,ae&&Lt!==zt){for(let rt=0;rt<Ht.length;rt+=3){let yt=Math.tanh(Ht[rt]*13),gt=Math.max(0,-Ht[rt+1]-.093);dt.array[rt+2]=Ht[rt+2]-yt*gt*zt*.452}dt.needsUpdate=!0,Lt=zt}let Ne=1/0;if(Jt.forEach(({thigh:rt,shin:yt},gt)=>{let ft=kt+e*gt,Ut=Gt&&G<Gt.until?i(e*Gt.progress):0,$t=(bt?.weight||0)*.392+(Yt?.08:0)+Ut*(gt===0?.38:.15),re=st?-(ae?.435:.54)*i(ft)-.022:(gt===0?.056:-.061)-$t+(gt===0?.31:-.11)*Ut,ee=st?.51*Math.max(0,t(ft)):.012+1.72*$t;rt.node.rotation.x=re,rt.node.rotation.y=vt?gt===0?-.22:.1:0,rt.node.rotation.z=vt?gt===0?-.064:.014:0,yt.node.rotation.x=ee;let ue=re+ee,pe=.701-.301*t(re)-.4*t(ue)-i(ue)*(ue>0?.157:-.068);Ne=Math.min(Ne,pe)}),P.node.position.y=(.736-Ne)*R+.139*Ot,Pt.forEach(({arm:rt,forearm:yt},gt)=>{let ft=gt?1:-1;rt.node.rotation.set(-.45*zt*ft+.063,0,ft*(.032+.018*Bt)),yt.node.rotation.set(-.19-(st?.26:0),ft*.29,-ft*.119),et&&(rt.node.rotation.x-=.67*et,rt.node.rotation.z-=ft*.43*et,yt.node.rotation.set(-1.28*et,-ft*.54*et,-ft*.31*et))}),_.node.rotation.x+=et*.34,v.node.rotation.x+=et*.11,It?.release){let rt=It.release;Pt[0].arm.node.rotation.x-=1.63*rt,Pt[0].forearm.node.rotation.x-=.55*rt,Pt[0].arm.node.rotation.z-=.23*rt,_.node.rotation.x-=.18*rt,v.node.rotation.y-=.14*rt}if(_t.grip(Pt,bt),Kt){let rt=i(G*4.42);v.node.rotation.x=.136+.168*rt,_.node.rotation.x-=.127*rt,L.node.rotation.x-=.173*rt,A.node.rotation.x-=.11*rt,_t.row(Pt,Kt)}if(Vt){let{lean:rt,wind:yt,back:gt,tug:ft}=Vt;v.node.rotation.set(rt,.32*yt-.16*gt,.04*ft),_.node.rotation.x+=.24-.31*yt-.16*gt-rt,A.node.rotation.x-=.34*yt+.22*gt,L.node.rotation.x-=.26*yt+.18*gt,_t.cast(Pt,Vt)}Me.node.visible=!!ut||Yt,Yt&&!ut&&(Pt[1].arm.node.rotation.set(-.43+.78*Ot,.15,.25+.47*Ot),Pt[1].forearm.node.rotation.set(-.48,.39,-.16),Pt[0].arm.node.rotation.x=-.39-.49*Ot,Pt[0].forearm.node.rotation.x=-.74,Me.node.rotation.set(1.29+.28*Ot,.28+.51*Ot,.15)),It?.guard&&(_.node.rotation.x-=.33,v.node.rotation.x-=.14,ut||(Pt[1].arm.node.rotation.x-=.36,Pt[1].forearm.node.rotation.x-=.37,Me.node.rotation.x-=.83)),ut&&(Pt[1].arm.node.rotation.set(-.61-.5*Mt,.53-1.12*pt,.13+.63*Mt),Pt[1].forearm.node.rotation.set(-.27,.3*Mt,-.19),Me.node.rotation.set(.21+1.66*pt,.86-1.51*pt,.24),Pt[0].arm.node.rotation.x=.55*Mt);let on=0;if(vt){me??=G;let rt=G-me,yt=Kn.smoothstep;on=yt(rt,.08,.59)*(1-yt(rt,1.76,2.28)),v.node.rotation.y+=.066+.018*Bt,v.node.rotation.z-=.033,_.node.rotation.y-=.295,_.node.rotation.z+=.101+.077*on;let{arm:gt,forearm:ft}=Pt[0];gt.node.rotation.z-=.119+(At===W?.7:1.05)*on,gt.node.rotation.x-=.57*on,ft.node.rotation.x-=.37,on>0&&(ce.setFromEuler(Xt.set(.29,1.18,e+.18+.26*i((rt-.48)*10),"ZXY")),ce.premultiply(ie.copy(gt.node.quaternion).invert()),ft.node.quaternion.slerp(ce,on)),Pt[1].arm.node.rotation.x+=.23,L.node.rotation.z-=.052,L.node.rotation.y+=.194}else me=null;D.node.rotation.copy(L.node.rotation),L.node.rotation.x=Math.max(L.node.rotation.x,.033-_.node.rotation.x+.024*Bt),L.node.rotation.y=-.73*_.node.rotation.y+.055*zt;let V=on>.55?F:et>.68||G%4.8<.115||(G+1.52)%7.25<.092?nt:ct;q.map=q.emissiveMap=V}return Wt(!0),ot(1,!1,!1),{root:y,animate:ot,setOutfit:Wt,spout:_t.spout,rodTip:_t.tip}}var Pd=new Map,G_=new nn({vertexColors:!0,side:ye}),{PI:Xr,sin:rn,cos:An,sqrt:H_}=Math,mh=2*Xr,hn=[-1,1],cr=2627888,un=16773079,aa=16775923,R1=16755761,Gr=15764020,gh=11225633,Hr=16747657,Ic=8799791,Pc=3100334,Lc=2110329,Wr=14019583,Ld=5697535,W_={cat:.9,hen:.71,chick:.44,cow:1.32,wolf:1.59,mushroom:1.12,slime:.98},X_=i=>new $(...i);function q_(i){let t=[],e=[],n=[],s=new Map;function r(A){return s.has(A)||s.set(A,new jt(Math.abs(A)).multiplyScalar(A<0?1.73:1)),s.get(A)}function o(A,S,L,D){let R=t.length/3;for(let T=0;T<=S;T++){let N=T/S;for(let z=0;z<A;z++){let O=mh*z/A,[k,J,lt,tt=.82+.23*N]=D(O,N),j=r(typeof L=="function"?L(O,N):L);if(t.push(k,J,lt),e.push(j.r*tt,j.g*tt,j.b*tt),T<S){let ct=R+T*A+z,nt=R+T*A+(z+1)%A;n.push(ct,nt,nt+A,ct,nt+A,ct+A)}}}}function a(A,S,L,D,R,T=R,N=R,z=0,O=10){o(O,Math.max(5,Math.round(O*.61)),A,(k,J)=>{let lt=(J-.5)*Xr,tt=R*An(lt)*rn(k),j=T*rn(lt);return[S+tt*An(z)-j*rn(z),L+tt*rn(z)+j*An(z),D+N*An(lt)*An(k)]})}function l(A,S,L,D=7,R=0){let T=new li(S.map(X_)),N=R||Math.max(4,2*S.length),z=T.computeFrenetFrames(N,!1),O=T.getPoints(N),k=typeof L=="number"?[.32*L,L,L,L,.32*L]:L;o(D,N,A,(J,lt)=>{let tt=Math.round(lt*N),j=lt*(k.length-1),ct=Math.floor(j),nt=Kn.lerp(k[ct],k[Math.min(ct+1,k.length-1)],j-ct);return[...O[tt].clone().addScaledVector(z.normals[tt],An(J)*nt).addScaledVector(z.binormals[tt],rn(J)*nt).toArray(),.91+rn(lt*Xr)*.132]})}function c(A,S,L,D){l(A,[S,L],[D*.84,D,D*.81,D*.5,1e-4],7,4)}function f(A,S,L,D=1,R=12019495){a(cr,A,S,L,.057*D,.076*D,.033*D,0,12),a(R,A,S-.027*D,L+.018*D,.044*D,.045*D,.022*D),a(cr,A,S+.009*D,L+.029*D,.034*D,.047*D,.015*D),a(-aa,A-.016*D,S+.033*D,L+.045*D,.017*D,.02*D,.009*D,0,8),a(-un,A+.016*D,S-.043*D,L+.042*D,.008*D,.009*D,.006*D,0,6)}function p(A,S,L,D=!1){l(cr,[[-L,A,S],[0,A+(D?1:-1)*L*.45,S+.01],[L,A,S]],L*.112)}function d(A,S,L,D,R,T,N,z){let O=A*S;o(12,8,N,(k,J)=>{let lt=(1-J**1.41)**.76;return[O+A*(J*.078+R*lt*rn(k)),L+T*J,D+R*.558*lt*An(k)-J*.047]}),o(10,6,z,(k,J)=>{let lt=(1-J**1.26)**.74;return[O+A*(J*.064+R*.632*lt*rn(k)),L+.018+T*.763*J,D+R*.5*lt+R*.182*lt*An(k)-J*.025]})}function h(A,S,L,D,R){a(R,A,S,L,D*.98,D*.688,D*1.24);for(let T of hn)a(R,A+T*D*.409,S*.884,L+D*.697,D*.494,D*.55,D*.6,0,7)}function g(){l((S,L)=>L>.73?un:rn(32*L)>.34?gh:Gr,[[-.164,.167,-.129],[-.351,.17,-.195],[-.481,.29,-.12],[-.456,.507,-.173],[-.553,.571,-.156]],[.058,.081,.078,.084,.093,.095,.088,.062,.003],12,32),a(Gr,0,.327,-.059,.246,.282,.262,0,16),a(un,0,.353,.113,.181,.225,.142);for(let S of hn){a(Gr,S*.159,.177,-.048,.138,.17,.193),h(S*.208,.064,.114,.097,un),l((L,D)=>D>.67?un:D>.441&&D<.573?gh:Gr,[[S*.105,.38,.18],[S*.108,.219,.212],[S*.099,.089,.26]],.074,9,9),h(S*.096,.064,.283,.09,un);for(let L of[0,1])c(un,[S*.076,.469-L*.057,.215],[S*(.167-.035*L),.354-L*.045,.259],.061);d(S,.181,.74,.149,.136,.246,Gr,Hr)}a(Gr,0,.645,.17,.323,.248,.252,0,22),a(un,0,.556,.303,.243,.132,.138,0,16);for(let S of hn){c(Gr,[S*.235,.602,.202],[S*.342,.576,.198],.061),c(un,[S*.222,.546,.211],[S*.305,.518,.223],.053);for(let L=0;L<2;L++)l(gh,[[S*.27,.684-.068*L,.037],[S*.308,.684-.068*L,.18],[S*.256,.66-.068*L,.317]],[.001,.028,.021,.001]);f(.129*S,.649,.399,1.076),a(un,S*.053,.568,.417,.068,.048,.039),l(cr,[[0,.564,.462],[S*.03,.542,.454],[S*.067,.555,.445]],.0078);for(let L=0;L<2;L++){let D=.573-.034*L;l(8864300,[[S*.168,D,.406],[S*.245,D-.005,.387],[S*.361,D+.035-.071*L,.358]],.0047,5)}}for(let S=-1;S<=1;S++){let L=.067*S;o(8,9,gh,(D,R)=>{let T=L*(.84+R*.16)+.024*rn(D)*rn(Xr*R),N=.739+.032*Math.abs(S)+(.131-.031*Math.abs(S))*R,z=.17+.252*H_(1-((N-.645)/.248)**2-(T/.323)**2);return[T,N,z+.002+.006*An(D)]})}a(Hr,0,.586,.463,.037,.022,.018)}function x(A){let S=A?16763714:un,L=A?16759081:16046006,D=14758966;for(let N of hn){l(R1,[[N*.121,.192,0],[N*.123,.023,.04]],.029);for(let z=-1;z<=1;z++)l(R1,[[N*.123,.025,.039],[N*.126+z*.071,.019,.178-Math.abs(z)*.03]],.019,5)}a(S,0,.342,-.029,.287,.265,.339,0,17),a(un,0,.272,.168,.209,.171,.139);for(let N of hn){a(L,N*.24,.354,-.084,.097,.154,.207,.34*N);for(let z=0;z<3;z++){let O=.267+z*.078;l(S,[[N*.283,O,.063],[N*.317,O+.013,-.11],[N*.276,O+.083,-.269]],[.034,.073,.073,.039,.002],8)}}for(let N=-1;N<=1;N++)l(A?16759857:14795442,[[0,.35,-.18],[N*.079,.505,-.373],[N*.125,.608,-.493],[N*.158,.568,-.588]],[.063,.084,.095,.054,.003]);let R=A?.284:.209;if(a(S,0,.6,.155,R,R*.967,R,0,18),A)for(let N=0;N<2;N++)c(16760377,[0,.842,.168],[.053+N*.043,.935,-.014+N*.112],.047);else{for(let N=0;N<3;N++)a(D,0,.793-.019*N,.286-N*.107,.059,.108,.079);for(let N of hn)a(D,.042*N,.502,.344,.048,.084,.047,.32*N)}for(let N of hn)A?(l(cr,[[N*.071,.619,.431],[N*.129,.655,.411],[N*.177,.621,.379]],.014),a(Hr,N*.158,.562,.383,.042,.018,.022)):f(N*.108,.639,.328,.788);let T=R+.141;a(11355945,0,.571,T+.034,.084,.045,.067),c(16758312,[0,.597,T-.005],[0,.586,T+.152],.072),c(15432482,[0,.533,T-.006],[0,.532,T+.118],.057)}function m(){for(let S of hn)for(let L of hn){let D=S*.224,R=L*.352;l(un,[[D,.75,R],[D,.483,R-L*.042],[D,.317,R],[D,.116,R+.031]],[.142,.144,.096,.073,.079],10,9),a(5847096,D,.073,R+.051,.092,.073,.12)}a((S,L)=>rn(S*4.52+rn(L*10)*.62)+rn(L*13.8+S*.67)>.691?Ic:un,0,.647,0,.388,.363,.612,0,36),l(un,[[0,.931,-.435],[.228,.923,-.591],[.46,.733,-.681],[.498,.468,-.612]],.027),c(Ic,[.493,.49,-.618],[.548,.262,-.589],.059),a(un,0,.856,.352,.292,.321,.301),a(11939378,0,.776,.433,.339,.089,.294),a(b,0,.702,.718,.046),l(b,[[0,.705,.717],[0,.591,.728],[0,.507,.725]],[.005,.073,.076,.084,.102,.115,.001],11,10),a(8994849,0,.48,.723,.044);for(let S of hn)a(Ic,S*.319,1.089,.472,.198,.099,.095,S*.342),a(Hr,S*.349,1.102,.513,.124,.072,.058,S*.342),l(16373395,[[S*.218,1.164,.454],[S*.266,1.225,.474],[S*.284,1.364,.416]],[.078,.071,.039,.001],9);a(un,0,1.014,.535,.333,.291,.294,0,20);for(let S of hn){S===1&&a(Ic,.169,1.031,.702,.136,.16,.105),f(S*.154,1.029,.79,1.142);for(let L=0;L<2;L++)c(un,[S*.053,1.27,.62],[S*(.121+L*.033),1.169,.766],.075)}a(Hr,0,.907,.816,.213,.117,.135,0,16);for(let S of hn)a(Ic,S*.108,.939,.93,.03,.019,.015,S*.55);p(.886,.94,.059)}function u(){l((A,S)=>S>.597?Wr:Pc,[[0,.78,-.54],[.36,.9,-.669],[.594,1.178,-.644],[.547,1.368,-.495],[.335,1.435,-.342]],[.071,.165,.246,.212,.206,.124,.001],12,21),a(Lc,0,.682,-.066,.313,.344,.656,0,17);for(let A of hn)for(let S of hn){let L=A*.244,D=S*.432;l((R,T)=>T>.74?Wr:Pc,[[L,.772,D],[L,.544,D-S*.087],[L,.345,D+S*.025],[L,.109,D+S*.056]],[.079,.187,.184,.117,.079,.092],11,11),h(L,.085,D+.079+S*.06,.117,Wr);for(let R=-1;R<=1;R++)c(Lc,[L+R*.06,.064,D+.177+S*.06],[L+R*.06,.023,D+.248+S*.06],.024);l(-Ld,[[L+A*.106,.343,D+.047],[L+A*.161,.411,D+.031],[L+A*.128,.446,D-.008],[L+A*.171,.54,D-.033]],.019)}a(Pc,0,.827,.409,.391,.414,.34),a(Wr,0,.687,.561,.317,.305,.252);for(let A of hn){for(let S=0;S<3;S++)c(Wr,[A*(.071+.099*S),.856,.701-S*.042],[A*(.122+.144*S),.394+.104*S,.701-S*.124],.118);d(A,.269,1.32,.516,.161,.356,Lc,10000054)}a(Pc,0,1.127,.512,.454,.399,.383,0,22),a(Wr,0,.943,.696,.357,.166,.221);for(let A of hn){for(let S=0;S<3;S++)c(S===2?Wr:Pc,[A*.296,1.19-S*.124,.525],[A*(.576-S*.022),1.187-S*.106,.467],.121);c(Lc,[A*.048,1.389,.53],[A*.126,1.572,.312],.122),f(A*.196,1.116,.852,1.385,16758566),l(cr,[[A*.073,1.171,.914],[A*.193,1.197,.894],[A*.327,1.261,.777]],.025),l(-Ld,[[A*.344,1.091,.755],[A*.417,1.064,.698],[A*.387,1.11,.725],[A*.486,1.14,.611]],.018),l(-Ld,[[0,1.497,.686],[A*.077,1.368,.817],[0,1.239,.892]],.027)}a(8005949,0,.862,.889,.124,.066,.057);for(let A of hn)a(aa,A*.075,.958,.874,.117,.081,.106),c(aa,[A*.091,.898,.928],[A*.091,.821,.949],.029);a(cr,0,.993,.993,.069,.044,.046),a(aa,-.013,1.004,1.03,.019,.007,.007)}function M(){let A=(S,L)=>{let D=.643*An(L*Xr*.5);return[D*rn(S),.586+.054*An(3*S)*(1-L)+.54*rn(L*Xr*.5),D*An(S)]};for(let S of hn)a(9389605,S*.23,.079,.023,.143,.079,.171),a(12875830,S*.196,.148,.01,.107,.063,.124),a(un,S*.369,.352,.149,.087,.094,.089);a(un,0,.394,.016,.354,.299,.323,0,17);for(let S of hn)f(S*.132,.421,.316,.927),l(cr,[[S*.051,.448,.346],[S*.127,.486,.33],[S*.21,.53,.247]],.014),a(Hr,S*.209,.346,.272,.049,.026,.031);p(.33,.342,.064,!0),o(36,4,(S,L)=>Math.round(S/mh*36)%2?14129520:16239006,(S,L)=>{let D=.641*L;return[D*rn(S),.754-.171*L+.054*An(3*S)*L,D*An(S),.94]}),o(36,12,14887719,A);for(let S=0;S<9;S++){let L=S*mh/9,D=.292+.099*(S%2);o(14,3,16770737,(R,T)=>{let[N,z,O]=A(L+.217*An(R)*T,D+.124*rn(R)*T);return[N*1.009,z+.003,O*1.009,1.52]})}o(22,4,16772547,(S,L)=>{let[D,R,T]=A(S,1-L*.244);return[D*1.007,R+.005,T*1.007,1.52]})}function w(){o(32,18,2148351,(A,S)=>{let L=(S-.5)*Xr,D=.472*An(L)*(1-.293*rn(L)),R=.368+.395*rn(L);return[D*rn(A),Math.max(0,R),D*An(A),1.164+.43*An(S*mh)]});for(let A of hn){f(A*.142,.4,.442,.86,1786516),l(Lc,[[A*.069,.443,.462],[A*.181,.499,.413]],.012),a(Hr,A*.253,.325,.416,.059,.033,.023),a(-10088447,A*.354,.178,.253,.052,.029,.064);let S=A>0?10804515:8701489;l(S,[[.02,.836,0],[A*.113,.94,.016],[A*.249,.965,.021],[A*.326,1,.01]],[.006,.068,.09,.054,.002],9),l(5801749,[[0,.856,.021],[A*.132,.928,.093],[A*.276,.981,.058]],.008)}l(8497949,[[0,.714,0],[.036,.833,0],[.079,.889,0]],.028),p(.327,.49,.068),a(-aa,-.201,.618,.264,.081,.034,.055,.567),a(-aa,-.273,.557,.258,.021),a(-10874367,.311,.552,.214,.057,.026,.046,-.751)}let b=16168245;switch(i){case"cat":g();break;case"hen":x(!1);break;case"chick":x(!0);break;case"cow":m();break;case"wolf":u();break;case"mushroom":M();break;case"slime":w();break;default:throw new RangeError("Unknown actor "+i)}let y=new xe;y.setAttribute("position",new te(t,3)),y.setAttribute("color",new te(e,3)),y.setIndex(n),y.computeVertexNormals(),y.computeBoundingBox();let{min:C,max:E}=y.boundingBox,P=W_[i]/(E.y-C.y);y.translate(0,-C.y,0),y.scale(P,P,P);let v=new oe(y,G_);v.castShadow=v.receiveShadow=!0;let _=new le;return _.name=i,_.add(v),_}function I1(i){return Pd.has(i)||Pd.set(i,q_(i)),Pd.get(i).clone()}var{PI:Nc,sin:lr,cos:Dd}=Math,xh=2*Nc,fr=4926764,Wn=8863783,yh=11823411,qi=15707489,Y_=2893376,Dc=1215874,Uc=1069156,hr=15309620,ca=16765540,Z_=16773326,Ud=7554862,P1=16760144,qr=[-1,1],_h=i=>new $(...i),J_=(i,t,e)=>i+(t-i)*e;function $_(){let i=[],t=[],e=[],n=new Map;function s(y,C,E,P,v,_=.89,A=1){let S=i.length/3;n.has(y)||n.set(y,new jt(y));let L=n.get(y);function D(R,T){i.push(...R),t.push(L.r*T,L.g*T,L.b*T)}D(C,_),D(E,_),D(P,A),e.push(S,S+1,S+2),v&&(D(v,A),e.push(S,S+2,S+3))}function r(y,C,E,P,v=P,_=7){let A=_h(C),S=_h(E),L=S.clone().sub(A).normalize(),D=new $(0,1,0);Math.abs(L.y)>.95&&D.set(0,0,1),D.cross(L).normalize();let R=L.clone().cross(D),T=(N,z,O)=>N.clone().addScaledVector(D,z*Dd(xh*O/_)).addScaledVector(R,z*lr(xh*O/_)).toArray();for(let N=0;N<_;N++){let z=T(A,P,N),O=T(A,P,N+1),k=T(S,v,N+1),J=T(S,v,N);s(y,z,O,k,J),s(y,O,z,C),s(y,J,k,E)}}function o(y,C,E,P,v,_,A){let S=C-v/2,L=C+v/2,D=E-_/2,R=E+_/2,T=P+A/2,N=P-A/2;s(y,[S,D,T],[L,D,T],[L,R,T],[S,R,T]),s(y,[L,D,N],[S,D,N],[S,R,N],[L,R,N]),s(y,[L,D,T],[L,D,N],[L,R,N],[L,R,T]),s(y,[S,D,N],[S,D,T],[S,R,T],[S,R,N]),s(y,[S,R,T],[L,R,T],[L,R,N],[S,R,N],1),s(y,[L,D,T],[S,D,T],[S,D,N],[L,D,N],.65,.65)}function a(y,C,E,P,v,_,A=_,S=9){r(y,[C,P,E],[C,P+v,E],_,A,S)}let l=[[-3.75,1.18,.3],[-3.32,1.44,.2],[-2.78,1.65,.11],[-2.05,1.75,.04],[-1.25,1.82,0],[0,1.86,0],[1.2,1.76,.015],[2.13,1.52,.095],[2.95,1.07,.21],[3.62,.51,.39],[4,.055,.56]],c=([y,C,E],P,v,_)=>[P*C*_,v+E*Math.max(0,v/.93),y*(.865+.135*_)],f=(y,C,E,P,v,_,A,S,L=.87)=>{s(P,c(C,y,v,A),c(E,y,v,A),c(E,y,_,S),c(C,y,_,S),L)};for(let y=1;y<l.length;y++){let C=l[y-1],E=l[y];s(fr,c(C,-1,.86,.98),c(C,1,.86,.98),c(E,1,.86,.98),c(E,-1,.86,.98));for(let P=0;P<10;P++){let v=(P-5)*.195,_=v+.191;s([13601609,14064217,14654544][(y+P)%3],c(C,v,.89,1),c(C,_,.89,1),c(E,_,.89,1),c(E,v,.89,1))}for(let P of qr){f(P,C,E,fr,-.76,.89,.55,.98),f(P,C,E,Uc,-.48,.09,.78,.895),f(P,C,E,hr,.09,.15,.895,.91);for(let v=0;v<4;v++)f(P,C,E,[10374441,11951153,10900266][(y+v)%3],.15+v*.127,.273+v*.127,.91+v*.017,.927+v*.017,.71);f(P,C,E,Uc,.658,.89,.978,1),f(P,C,E,Dc,.7,.86,.99,1.004);for(let[v,_,A,S]of[[.64,.99,.043,hr],[.895,1,.068,fr],[.954,1,.036,qi]])r(S,c(C,P,v,_),c(E,P,v,_),A);if(!(P===1&&(y===5||y===6))){let v=c(C,P,.92,1),_=c(E,P,.92,1),A=[v[0],v[1]+.32,v[2]],S=[_[0],_[1]+.32,_[2]];r(Wn,A,S,.052),r(qi,[A[0],A[1]+.044,A[2]],[S[0],S[1]+.044,S[2]],.025),r(Wn,v,A,.068),r(Wn,_,S,.068)}if(r(yh,c(E,P,.035,.893),c(E,P,.657,.993),.046),y>1&&y<9){let v=c(C,P,.414,.95),_=c(E,P,.414,.95),A=_h(v).lerp(_h(_),.5),S=new $(_[2]-v[2],0,v[0]-_[0]).normalize().multiplyScalar(P),L=(D,R,T)=>r(D,A.toArray(),A.clone().addScaledVector(S,T).toArray(),R,R,10);L(fr,.192,.035),L(ca,.156,.058),L(Uc,.111,.066)}}}for(let y of[l[0],l.at(-1)]){let C=(E,P,v)=>c(y,E,P,v);s(Wn,C(-1,-.76,.55),C(1,-.76,.55),C(1,.89,1),C(-1,.89,1)),r(hr,C(-1,.91,1),C(1,.91,1),.061)}r(fr,[0,-.4,3.79],[0,1.8,4.14],.12,.085),r(ca,[0,1.75,4.14],[0,1.92,4.16],.132,.04),r(Wn,[0,.58,-3.52],[0,1.47,-3.94],.074),o(Uc,0,.15,-3.79,.15,1.19,.5),o(fr,0,1.035,-2.67,2.67,.34,1.85),o(16770215,0,1.65,-2.67,2.41,1.16,1.61);for(let y of qr){for(let E of[-3.48,-2.68,-1.86])o(Wn,1.2*y,1.66,E,.12,1.29,.13);for(let E of[-3.07,-2.26])o(fr,1.214*y,1.77,E,.08,.57,.58),o(P1,1.256*y,1.77,E,.018,.45,.44),o(Wn,1.281*y,1.77,E,.036,.46,.04),o(qi,1.281*y,1.77,E,.036,.04,.43);let C=-2.67+y*.81;s(qi,[-1.18,2.22,C],[1.18,2.22,C],[0,2.79,C]),o(Wn,0,2.2,C,2.48,.1,.13);for(let E of[-.81,.81])o(fr,E,1.77,C,.51,.61,.11),o(P1,E,1.77,C,.37,.47,.13),o(Wn,E,1.77,C,.046,.47,.15),o(Wn,E,1.77,C,.37,.04,.15);o(Wn,0,1.67,C,.68,1.06,.1),o(yh,0,1.67,C,.51,1,.14),o(hr,.17,1.67,C,.086,.09,.21);for(let E=0;E<6;E++){let P=[y*E*.24,2.86-E*.105,-2.67],v=[y*(E+1)*.24,2.75-E*.105,-2.67];for(let _=0;_<7;_++){let A=-3.72+_*.3,S=A+.299;s([Uc,Dc,2650734,1213307][(_+E*3)%4],[v[0],v[1],A],[v[0],v[1],S],[P[0],P[1],S],[P[0],P[1],A],.66,1.12)}}for(let E of[-3.73,-1.61])r(Wn,[0,2.82,E],[1.46*y,2.18,E],.076),r(qi,[0,2.88,E],[1.46*y,2.24,E],.033)}r(hr,[0,2.88,-3.76],[0,2.88,-1.58],.077);function p(y,C,E,P){let v=P/2;o(yh,y,C+v,E,P,P,P);for(let _ of qr){let A=E+v*_;for(let S of[y-v,y+v])o(qi,S,C+v,A,.072,P,.067);for(let S of[C+.03,C+P-.03])o(qi,y,S,A,P,.073,.067),o(qi,y+v*_,S,E,.073,.073,P);r(qi,[y-v,C+.05,A],[y+v,C+P-.05,A],.05,.05,4),r(qi,[y+v*_,C+.05,E-v],[y+v*_,C+P-.05,E+v],.05,.05,4),o(Wn,y+v*.62*_,C+P,E,.048,.037,P)}}p(-.96,.91,-1.15,.79),p(-.17,.91,-1.2,.69),p(-.88,1.7,-1.18,.53),p(1.02,.91,1.37,.72),p(.38,.91,1.44,.51);for(let[y,C]of[[.95,-1.16],[.64,-.58],[-1.04,.82],[-.55,1.5]]){a(yh,y,C,.89,.36,.257,.31,10),a(12743742,y,C,1.25,.36,.31,.257,10);for(let E of[1.03,1.44])a(Y_,y,C,E,.061,.293,.293,10);a(qi,y,C,1.609,.014,.232,.232,10)}let d=-.15;a(Wn,0,d,.88,5.66,.144,.082);for(let y of[1.08,1.18,2.12,5.7,5.95,6.42])a(hr,0,d,y,.072,y<2?.158:.114);a(ca,0,d,6.5,.19,.114,.013);function h(y,C,E=0){let P=lr(Nc*C)*(.54+.24*(1-y*y));return[y*(1.96+.12*C)+.11*P,J_(2.37,5.71,C)+.18*(1-C)*(1-y*y),d+.132-.53*y+P+.013*lr(4*xh*y)*lr(Nc*C)+E]}let g=y=>h(y,1.024,-.045);r(Wn,g(-1.08),g(1.08),.073);for(let y of qr){r(hr,g(y),g(1.072*y),.089);for(let[C,E]of[[[0,5.93,d],[y*1.76,1.15,-1.25]],[[0,5.65,d],[y*1.23,2.26,-3.56]],[g(y),[y*1.69,1.17,-1.79]],[h(y,0),[y*1.44,1.19,2.1]]])r(Ud,C,E,.02,.02,5);for(let C=0;C<8;C++)r(Ud,h(y,C/8),h(y,(C+1)/8),.023,.023,4)}let x=[16773072,16774352,16774879,16771513];for(let y=0;y<16;y++){let C=y/16,E=(y+1)/16;for(let P=0;P<20;P++){let v=P/10-1,_=v+.1,A=P===0||P===19||y===0?Dc:y===1?ca:x[P%4];s(A,h(v,C),h(_,C),h(_,E),h(v,E),.87+.12*C,.9+.12*E),y===15&&P%2===0&&r(Ud,h(v,1),g(v),.029)}}function m(y,C,E,P,v){for(let _=0;_<v*2;_++){let A=v===4?7:3,S=(L,D)=>{let R=_*Nc/v,T=(_+1)*Nc/v,N=(_%2?E:C)*L/A,z=(_%2?C:E)*D/A;return y(N*lr(R)+z*lr(T),N*Dd(R)+z*Dd(T))};for(let L=0;L<A;L++)for(let D=0;L+D<A;D++){let R=S(L,D),T=S(L+1,D),N=S(L,D+1);s(P,R,T,N,null,1,1),L+D<A-1&&s(P,T,S(L+1,D+1),N,null,1,1)}}}for(let y of qr){let C=(E,P,v,_)=>m((A,S)=>h(A*.48,.55+S*.313,_*y),P,v,E,4);C(Dc,1.17,.42,.024),C(ca,.82,.29,.036),C(Z_,.39,.12,.048)}function u(y,C,E=0){return[-.07-y*(1.78+.31*Math.abs(C)),6.14+C*.34-.16*y+.075*lr(xh*y),d+.197*lr(y*5.06)+E]}for(let y=0;y<14;y++){let C=y/14,E=(y+1)/14;for(let P of qr)s(y===0?hr:Dc,u(C,0),u(E,0),u(E,P),u(C,P),.91,1.14)}for(let y of qr)m((C,E)=>u(.37+C*.14,E*.78,.04*y),1,.4,ca,5);let M=new xe;M.setAttribute("position",new te(i,3)),M.setAttribute("color",new te(t,3)),M.setIndex(e),M.computeVertexNormals(),M.computeBoundingBox();let w=new le,b=new oe(M,new nn({vertexColors:!0,side:ye}));return w.name="Windport cargo sloop",b.name="Hull, cargo and rigging",b.castShadow=b.receiveShadow=!0,w.add(b),w}var L1;function D1(){return L1??=$_(),L1.clone()}function vh(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new xe,c=0;for(let f=0;f<i.length;++f){let p=i[f],d=0;if(e!==(p.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let h in p.attributes){if(!n.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have compatible attributes; make sure "'+h+'" attribute exists among all geometries, or in none of them.'),null;r[h]===void 0&&(r[h]=[]),r[h].push(p.attributes[h]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of attributes."),null;if(a!==p.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let h in p.morphAttributes){if(!s.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+".  .morphAttributes must be consistent throughout all geometries."),null;o[h]===void 0&&(o[h]=[]),o[h].push(p.morphAttributes[h])}if(t){let h;if(e)h=p.index.count;else if(p.attributes.position!==void 0)h=p.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,h,f),c+=h}}if(e){let f=0,p=[];for(let d=0;d<i.length;++d){let h=i[d].index;for(let g=0;g<h.count;++g)p.push(h.getX(g)+f);f+=i[d].attributes.position.count}l.setIndex(p)}for(let f in r){let p=U1(r[f]);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" attribute."),null;l.setAttribute(f,p)}for(let f in o){let p=o[f][0].length;if(p===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[f]=[];for(let d=0;d<p;++d){let h=[];for(let x=0;x<o[f].length;++x)h.push(o[f][x][d]);let g=U1(h);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" morphAttribute."),null;l.morphAttributes[f].push(g)}}return l}function U1(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let f=i[c];if(t===void 0&&(t=f.array.constructor),t!==f.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=f.itemSize),e!==f.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=f.normalized),n!==f.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=f.gpuType),s!==f.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=f.count*e}let o=new t(r),a=new We(o,e,n),l=0;for(let c=0;c<i.length;++c){let f=i[c];if(f.isInterleavedBufferAttribute){let p=l/e;for(let d=0,h=f.count;d<h;d++)for(let g=0;g<e;g++){let x=f.getComponent(d,g);a.setComponent(d+p,g,x)}}else o.set(f.array,l);l+=f.count*e}return s!==void 0&&(a.gpuType=s),a}var{PI:Zi,sin:Yi,cos:Yr}=Math,F1=Zi*2,Zr="#173764",Ai="#16335a",On="#f8c668",hs="#fff2b9",Os=4809090,dn=15180357,ur=16768416,Jr=16770245,j_=9991533;function ha(i,t,e,n){let s=document.createElement("canvas");s.width=i*e,s.height=t*e;let r=s.getContext("2d");r.scale(e,e),r.translate(i/2,0),r.lineJoin="round";let o=124;n(r,()=>(o=Math.imul(o,1664525)+1013904223>>>0)/4294967296);let a=new Sn(s);return a.colorSpace=Be,a.anisotropy=4,a}function Ei(i,t,e,n,s,...r){let o=i.createLinearGradient(t,e,n,s);return r.forEach((a,l)=>o.addColorStop(l/(r.length-1),a)),o}function Ee(i,t,...e){i.fillStyle=t,i.fillRect(...e)}function Sh(i,t,e,n){t&&(i.fillStyle=t,i.fill()),e&&(i.strokeStyle=e,i.lineWidth=n,i.stroke())}function En(i,t,...e){i.beginPath();for(let[n,s]of t)i.lineTo(n,s);e[0]&&i.closePath(),Sh(i,...e)}function Xn(i,t,...e){i.beginPath(),i.arc(0,0,t,0,F1),Sh(i,...e)}function bh(i,t,e){i.save();for(let n=0;n<t;n++)e(n),i.rotate(F1/t);i.restore()}function la(i,t){i.save(),i.scale(t,t),Xn(i,.59,Zr,On,.05),bh(i,8,e=>{let n=e%2?.71:1;En(i,[[0,0],[-.14,-.34],[0,-n],[.14,-.34]],e%2?"#e69b48":hs,Ai,.018),En(i,[[0,0],[0,-n],[.14,-.34]],e%2?"#bb5b38":"#ef9e38")}),Xn(i,.19,hs,Ai,.04),Xn(i,.105,"#47e4ea"),i.restore()}function K_(i){i.save(),i.translate(0,7.55);for(let[t,e]of[[3.84,"#5c4c58"],[3.76,"#ffe2ab"],[3.62,"#d79861"],[3.53,"#fff0b0"],[3.46,Ai],[3.34,"#659fff"]])Xn(i,t,e);bh(i,48,t=>{En(i,[[0,-3.44],[.2,-3.24],[0,-3.03],[-.2,-3.24]],t%2?"#ffcf55":"#9bfaff",Ai,.039)}),Xn(i,3.04,Zr,hs,.064),bh(i,12,t=>{i.beginPath(),i.moveTo(0,-.48),i.bezierCurveTo(-.28,-1.1,-1.13,-2.68,0,-2.98),i.bezierCurveTo(1.13,-2.68,.28,-1.1,0,-.48),Sh(i,Ei(i,0,-3,0,-.66,"#ffffda",t%2?"#46dfec":"#89beff","#344eaa"),hs,.051),En(i,[[0,-2.71],[.33,-2.34],[0,-1.4],[-.33,-2.34]],t%2?"#5caefa":"#62f7e7",Ai,.046),En(i,[[0,-2.71],[.12,-2.31],[0,-2.06],[-.12,-2.31]],hs),En(i,[[0,-.85],[0,-1.46]],null,Ai,.045),En(i,[[-.43,-1.82],[0,-1.67],[.43,-1.82]],null,Ai,.04),i.save(),i.rotate(Zi/12),i.translate(0,-2.65),Xn(i,.118,On),Xn(i,.056,"#fffcdd"),i.restore()}),Xn(i,1.24,"#2065b5",Ai,.14),Xn(i,1.27,null,hs,.053),la(i,1.7),i.restore()}function Q_(i,t,e,n,s,r){i.save(),i.translate(t,0);let o=e+n*1.6;i.beginPath(),i.moveTo(-n,s),i.lineTo(-n,o),i.bezierCurveTo(-n,e+.79*n,-.52*n,e+n*.41,0,e),i.bezierCurveTo(.52*n,e+n*.41,n,e+.79*n,n,o),i.lineTo(n,s),i.closePath();for(let[l,c]of[["#816970",.74],["#fff4d4",.62],["#b49489",.41],["#ffda91",.23],[Ai,.14]])Sh(i,null,l,c);i.clip(),Ee(i,Ei(i,0,e,0,s,"#324595","#348bd7","#80eff2","#fffaaf","#ffbb7b","#307ed4"),-n,e,2*n,s-e);for(let l=0;l<42;l++){let c=r()*2*n-n,f=r()*(s-e)+e;Ee(i,"#fffcdc",c,f,.09,.025),Ee(i,"#fffcdc",c+.032,f-.05,.025,.13)}let a=s-1.52;i.save(),i.translate(0,a-.77),Xn(i,.64,"#fffddb",On,.06),i.restore();for(let l of[-1,1])En(i,[[l*n*1.2,a-2.3],[l*.56*n,a-1.35],[l*.65*n,a-.94],[-l*.17*n,a]],"#269ea2","#3276a1",.042),En(i,[[l*n*1.2,a-1.24],[l*.34*n,a-.31],[l*.07*n,a]],"#32528a");Ee(i,"#2889c7",-n,a,2*n,1.52);for(let l=0;l<80;l++){let c=r()*2*n-n;Ee(i,Math.abs(c)<.4?hs:"#66eed8",c,a+r()*1.42,.18*r()+.05,.046)}for(let l=e-2;l<s+2;l+=1.38)for(let c of[-1,1])En(i,[[-2,l-c*3],[2,l+c*3]],null,"#16427bbd",.028);for(let l of[-1,1])Ee(i,Ai,n*l-.128,o,.255,s-o),Ee(i,On,n*l-.06,o,.12,s-o);for(let l=0;l<3;l++)Ee(i,Ai,-n,s-l*2.4-.045,2*n,.079);i.translate(0,o+.4),Xn(i,n*.54,"#65f6f4",Ai,.05),la(i,n*.78),i.restore()}function N1(i){return ha(28,14,i==="north"?96:60,(t,e)=>{Ee(t,"#ac8881",-14,0,28,14);for(let n=0;n<22;n++)for(let s=-9;s<=9;s++){let r=(s-.5*(n%2))*1.67,o=n*.65;Ee(t,["#fde2be","#f2dcc1","#ecd2ba","#f3dfca"][Math.floor(e()*4)],r,o,1.647,.63),Ee(t,"#fff4dd",r,o,1.65,.036)}Ee(t,Ei(t,0,0,0,14,"#695271bb","#fff9ca4a","#d48d4235","#39294b9f"),-14,0,28,14);for(let n=-2;n<=2;n++){if(i==="north"&&n===0)continue;let s=i==="north"&&Math.abs(n)===1?n*5.87:n*5.43;if(i==="south"&&!n){t.save(),t.translate(0,9.76),Xn(t,2.47,"#854434",On,.12),Ee(t,"#814331",-2.47,0,4.94,4.24);for(let r=-7;r<=7;r++){let o=Math.sqrt(6.100900000000001-(r*.313)**2);Ee(t,"#513744",r*.313,-o,.038,o+4.24)}for(let r of[0,3.22])Ee(t,Zr,-2.48,r,4.96,.26);la(t,1.1),t.restore()}else for(let r of[-1,1])Q_(t,s+r*1.09,3.6+Math.abs(n)*.39,.91,11.56,e)}i==="north"&&K_(t);for(let n of[-1,1]){let s=i==="south"?2.52:0;t.save(),t.scale(n,1),Ee(t,Ei(t,0,11.75,0,14,"#503448","#af6541","#683945","#44283b"),s,11.75,14,2.25);for(let r of[11.8,12.06,13.66])Ee(t,"#edb559",s,r,14,.067);for(let r=.8;r<14;r+=1.52)r<s+.6||(t.save(),t.translate(r,12.86),Ee(t,"#633740",-.68,-.67,1.36,1.34),En(t,[[-.61,0],[0,-.6],[.61,0],[0,.6]],"#8f4e39","#ffba65",.03),la(t,.43),t.restore());t.restore()}})}function tv(){return ha(30,30,72,(i,t)=>{Ee(i,"#806050",-15,0,30,30);for(let e=0;e<24;e++)for(let n=-12;n<12;n++){let s=n*1.25,r=e*1.25;Ee(i,(n+e)%2?"#dcb495":"#fae1be",s,r,1.234,1.234),Ee(i,"#fff6dc",s,r,1.22,.035),En(i,[[s-.18,r],[s,r-.18],[s+.18,r],[s,r+.18]],"#835e57",On,.026);for(let o=0;o<5;o++){let a=s+t()*.79,l=r+t();En(i,[[a,l],[a+.27,l+.08],[a+.45,l+.04]],null,"#fde8c26e",.022)}}for(let e of[-1,1]){i.save(),i.scale(e,1),Ee(i,Ei(i,7,0,14,0,"#553a6a00","#3a203f88"),5,0,10,30);for(let n of[7.31,7.5,10.98,11.16])Ee(i,Zr,n,0,.064,30);i.restore()}Ee(i,"#6c4658",-2.97,0,5.94,30),Ee(i,Ei(i,-2.9,0,2.9,0,Zr,"#2d6393","#275791",Zr),-2.9,0,5.8,30);for(let e of[-1,1]){i.save(),i.scale(e,1);for(let n of[2.08,2.24,2.69,2.81])Ee(i,On,n,0,.055,30);for(let n=0;n<50;n++){let s=n*.6;En(i,[[2.45,s-.22],[2.63,s],[2.45,s+.22],[2.3,s]],n%4?"#a66c48":hs,On,.027)}i.restore()}for(let e=0;e<6;e++)i.save(),i.translate(0,2+e*5),Xn(i,1.9,null,"#91cfda",.025),Xn(i,1.75,null,On,.043),bh(i,16,n=>{i.save(),i.translate(0,-1.42),En(i,[[-.12,0],[0,-.29],[.12,0],[0,.35]],n%2?"#78aaa5":On),i.restore()}),la(i,1.29),i.restore();for(let e=-1;e<=1;e++){i.save(),i.translate(e*7,2.8),i.transform(1,0,-.56,1,0,0);let n=Ei(i,0,0,0,15,"#65fcfb00","#ccffff42","#ffe69385","#ffedc100");for(let s=-2;s<3;s++)Ee(i,n,s*.98,0,.83,15);for(let s=0;s<8;s++)Ee(i,"#435ba419",-1.96,s*1.74,4.75,.09);i.restore()}for(let e of[-1,1])for(let n of[-11,-5,1,7]){i.save(),i.translate(8.95*e,n+15);let s=i.createRadialGradient(0,0,.64,0,0,1.92);s.addColorStop(0,"#31173888"),s.addColorStop(1,"#48244800"),Ee(i,s,-2,-2,4,4),i.restore()}Ee(i,Ei(i,0,2,0,4.65,"#372342b4","#42254900"),-15,2,30,2.65),Ee(i,Ei(i,0,23,0,26,"#42254900","#37234289"),-15,23,30,3)})}function fa(i){let t=[];function e(l,c,f,p,d,h){let g=l.index?l.toNonIndexed():l;g.deleteAttribute("uv");let x=new Float32Array(g.attributes.position.count*3),m=new jt(c);for(let u=0;u<x.length;u+=3)m.toArray(x,u);g.setAttribute("color",new We(x,3)),h&&g.applyQuaternion(new ln().setFromEuler(new Cn(...h))),g.translate(f,p,d),t.push(g)}let n=(l,c,f,p,d,h,g,x)=>e(new ke(d,h,g),l,c,f,p,x),s=(l,c,f,p,d,h,g=d,x=12)=>e(new Te(g,d,h,x),l,c,f,p),r=(l,c,f,p,d,h,g=d)=>e(new De().scale(d,h,g),l,c,f,p);function o(l,c,f,p=14){let d=new li(c.map(h=>new $(...h)));e(new Rr(d,p,f,6,!1),l,0,0,0)}i({box:n,drum:s,gem:r,curve:o});let a=new oe(vh(t),new nn({vertexColors:!0}));return t.forEach(l=>l.dispose()),a}function Ti(i,t,e,n,s,r=0){return t.position.set(e,n,s),t.rotation.y=r,i.add(t),t}function Nd(i,t,e,n,s,r,o){let a=new ve({map:t});return Ti(i,new oe(new Ze(e,n),a),s,r,o)}function ev(){return fa(({box:i,drum:t,gem:e})=>{i(Os,0,.13,0,1.65,.26,1.65),i(Jr,0,.34,0,1.45,.17,1.45),t(dn,0,.48,0,.8,.14,.66),t(Os,0,.83,0,.65,.66,.53),t(ur,0,1.24,0,.62,.19,.56),t(Jr,0,4.83,0,.5,7.1,.4);for(let n=0;n<8;n++){let s=Yr(n*Zi/4),r=Yi(n*Zi/4);t(16374703,.45*s,4.65,.45*r,.091,6.5,.071,7),e(16233285,.54*s,1.82,.54*r,.13,.34)}for(let[n,s]of[[1.42,.6],[2.18,.54],[7.48,.55],[7.7,.56],[8.29,.72]])t(dn,0,n,0,s,.092);t(Os,0,7.99,0,.49,.52,.67),t(ur,0,8.52,0,.67,.43,1),i(Jr,0,8.89,0,1.81,.34,1.81)})}function nv(){return fa(({drum:i,gem:t})=>{i(dn,0,2.36,0,.028,3.74),t(dn,0,.57,0,.18,.26),i(Os,0,.37,0,.37,.29,.08,8),i(16765532,0,.23,0,.38,.074,.38,8),i(16774573,0,-.05,0,.21,.54,.29,8);for(let e=0;e<4;e++)i(8737334,.244*Yr(e*Zi/2),-.05,.244*Yi(e*Zi/2),.025,.56);i(dn,0,-.37,0,.16,.14,.32,8),t(16757825,0,-.47,0,.095,.21)})}function iv(){return fa(({curve:i,box:t,drum:e})=>{for(let n of[-1,1])for(let[s,r,o,a]of[[j_,.14,.27,0],[ur,0,.19,.14],[dn,-.1,.058,.3]])i(s,[[3*n,8.74+r,a],[2.63*n,10+r,a],[1.47*n,11.21+r,a],[0,11.92+r,a]],o);t(Jr,0,13,0,6.03,2.02,.64),t(dn,0,12.05,0,6,.13,.73),e(dn,0,10.8,.02,.027,2.4)})}function sv(){return fa(({box:i,drum:t})=>{i(7487798,0,.58,0,6.24,1.12,.89),i(dn,0,1.13,0,6.42,.16,.99),i(15975576,0,1.26,0,6.58,.15,1.1);for(let e=-2;e<=2;e++)i(Os,e*1.18,.6,.46,.97,.79,.09),i(dn,e*1.18,.6,.51,.35,.35,.04,[0,0,Zi/4]);for(let e of[-1,1]){for(let n=0;n<11;n++){let s=e*(1.1+n*.18),r=(n%3-1)*.21,o=.27+.39*Yr(n*2.7)**2;t(16772284,s,1.33+o*.5,r,.072,o),t(16761957,s,1.33+o+.067,r,.059,.193,0)}i(9188664,e*.36,1.49,0,.75,.14,.84,[-.2,0,-e*.19]),i(16773064,e*.36,1.63,-.02,.72,.16,.77,[-.2,0,-e*.16]);for(let n=-2;n<=2;n++)i(11966057,e*.35,1.73+.023*n,.12*n,.5,.02,.029,[-.2,0,-e*.16])}})}function rv(){let i=ha(2,6,172,n=>{Ee(n,Ei(n,0,0,0,6,"#173969","#027888","#004361"),-1,0,2,6);for(let s of[-1,1]){Ee(n,On,.84*s,0,.037,6),Ee(n,On,.92*s,0,.068,6),En(n,[[0,5.68],[s*.9,5.1],[s*.9,4.98],[0,5.52]],On);for(let r=0;r<5;r++){let o=3.61+r*.24;En(n,[[.15*s,o],[.68*s,o-.51],[.61*s,o-.23],[.15*s,o+.12]],hs)}}n.translate(0,2.13),Xn(n,.72,null,On,.036),la(n,.89),En(n,[[0,1.04],[.09,1.9],[0,2.88],[-.09,1.9]],On),Ee(n,On,-1,-1.82,2,.064)}),t=new Ze(2,6,28,18),e=t.attributes.position;for(let n=0;n<e.count;n++){let s=e.getX(n),r=e.getY(n);e.setXYZ(n,s,r+Math.abs(s)*.53*(3-r)/6,.065*Yi(s*12.57)+.04*r)}return t.computeVertexNormals(),new oe(t,new nn({map:i,side:ye}))}function ov(){return ha(2,2,96,i=>{let t=i.createRadialGradient(0,1,0,0,1,1);for(let[e,n]of[[0,"#ffffff"],[.23,"#fffbd996"],[.6,"#ffeea53a"],[1,"#ffe69400"]])t.addColorStop(e,n);Ee(i,t,-1,0,2,2)})}function Mh(i,t,e,n,s,r,o=16764268){let a=new bn(new gn({map:t,color:o,blending:wn,transparent:!0,depthWrite:!1}));return a.scale.set(r,r,1),Ti(i,a,e,n,s)}function av(i){let t=ha(4,8,64,n=>{Ee(n,Ei(n,0,0,0,8,"#ffffef99","#ffebb53d","#ffebbd15","#ffebbd00"),-2,0,4,8),n.globalCompositeOperation="destination-in",Ee(n,Ei(n,-2,0,2,0,"#ffff0000","#ffffff79","#ffffffec","#ffffff7a","#ffffff00"),-2,0,4,8)}),e=new ve({map:t,blending:wn,transparent:!0,side:ye,depthWrite:!1,opacity:.54});for(let n=0;n<6;n++){let s=new Ze([3.2,1.3,4.1][n%3],11.5),r=s.attributes.position;for(let o=0;o<4;o++)r.getY(o)<0&&r.setXYZ(o,r.getX(o)*1.48-6,r.getY(o),12);Ti(i,new oe(s,e),[-6.1,-3.17,1.7,5.9,6.8,10.84][n],4.95,-12)}}function cv(i,t){let e=[];for(let r=0;r<210;r++)e.push(11.7*Yi(r*7.62),4.65+4.4*Yr(r*2.661),-3+9.64*Yi(r*9.36));let n=new xe;n.setAttribute("position",new te(e,3));let s=new Za(n,new No({size:.154,color:16771993,map:t,transparent:!0,blending:wn,depthWrite:!1}));return i.add(s),s}function B1(i,t,e,n){let s=Nd(i,tv(),30,30,0,-.005,0);s.rotation.x=-Zi/2;let r=ev(),o=nv(),a=iv(),l=rv(),c=ov(),f=N1("side"),p=[],d=[],h=[],g=x("north",0,-13,0);x("south",0,11,Zi);function x(b,y,C,E){let P=b==="side",v=Ti(i,new le,y,0,C,E);p.push({panel:v,dx:Yi(E),dz:Yr(E)}),Nd(v,P?f:N1(b),28,14,0,7,0);let _=fa(({box:A,curve:S,drum:L})=>{for(let D of[-1,1]){let R=b==="north"?[8.16,13.52]:[2.95,8.16,13.52];for(let T of R){A(Jr,T*D,6.73,.088,.5,13.47,.45),A(ur,T*D,6.6,.36,.093,13.06,.1);for(let N of[.63,2.18,8.41,9.03])A(N===2.18?dn:Jr,T*D,N,.15,.72,.27,.72),A(dn,T*D,N+.13,.15,.68,.048,.75)}b==="north"&&(S(dn,[[D*4.22,4.11,.21],[D*4.12,7.54,.21],[D*3.14,9.55,.21],[0,11.51,.21]],.094),L(dn,D*3.65,2.1,.92,.41,4,.27),L(Os,D*3.65,.19,.92,.57,.38,.44),L(ur,D*3.65,4.1,.92,.31,.15,.46),L(dn,D*3.73,4.34,1.25,.165,.36,.049)),A(12022850,D*8.16,9.82,.79,2.47,.09,.16);for(let T of[6.94,9.38])L(dn,D*T,9.82,.79,.12,.23)}A(dn,0,11.52,.2,28,.19,.52),A(ur,0,11.8,.17,28,.32,.64),b!=="south"&&A(13737840,0,2.26,.21,28,.15,.56)});v.add(_);for(let A of[-1,1]){Ti(v,l.clone(),A*8.16,6.77,.85);for(let S of[b==="north"?3.73:3.04,12.98]){let L=4.67+(S<4?.35:0);Ti(v,o.clone(),S*A,L,1.26),Mh(v,c,S*A,L,1.48,2.4)}}return v}Ti(g,sv(),0,0,.86),av(g);let m=Mh(g,c,0,6.51,.36,9.9,16772309);m.material.opacity=.25;for(let[b,y,C]of[[1,-5.8,16760134],[2,0,4840447],[4,5.8,16745655]]){let E=Ti(g,new le,y,2.6,1.42);E.add(fa(({drum:_,gem:A})=>{y?(_(Os,0,-2.48,0,.68,.24,.62),_(Jr,0,-1.78,0,.53,1.22,.34),_(dn,0,-1.16,0,.4,.23,.49)):_(Os,0,-1.22,0,.49,.18),_(ur,0,-1,0,.54,.17,.43),_(Os,0,-.49,0,.37,.96,.24),_(dn,0,-.06,0,.2,.27,.53),_(ur,0,.084,0,.52,.08);for(let S of[-1,1])A(dn,S*.42,.27,0,.094,.24)}));let P=Ti(E,new oe(new De(.37),new $n({color:C,flatShading:!0})),0,.6,0);P.scale.y=1.29;let v=Mh(E,c,0,.6,.21,3.4,C);h.push({crystal:P,shine:v,bit:b,tone:C})}for(let b of[-1,1]){let y=x("side",b*14,-1,-b*Zi/2);for(let C of[-8,-2,4])Ti(y,a.clone(),C*b,0,5.04,0),Ti(y,o.clone(),C*b,5.58,5.06),Mh(y,c,C*b,5.58,5.06,2.5);for(let C of[-11,-5,1,7]){let E=Ti(i,r.clone(),b*8.95,0,C);d.push(E),t.push({x:E.position.x,z:C,r:1.25})}}let u=Nd(i,ha(30,30,16,(b,y)=>{Ee(b,Zr,-15,0,30,30);for(let C=0;C<700;C++)Ee(b,hs,y()*30-15,y()*30,.085,.065)}),30,30,0,13.95,0);u.rotation.x=Zi/2;let M=cv(i,c),w=new $;return(b,y,C=n)=>{y.getWorldDirection(w);let E=y.position;for(let{panel:P,dx:v,dz:_}of p)P.visible=(E.x-P.position.x)*v+(E.z-P.position.z)*_>1.42;for(let P of d){let v=P.position.x-E.x,_=P.position.z-E.z,A=v*w.x+_*w.z,S=Math.abs(v*w.z-_*w.x);P.visible=A>0&&(S>1.45||A>11.3)}M.position.x=Yi(b*.27)*.65,M.position.y=Yi(b*.49)*.43,M.position.z=Yr(b*.27)*.72,M.material.opacity=.83+.16*Yi(b*1.54);for(let{crystal:P,shine:v,bit:_,tone:A}of h){let S=C.charter&_,L=b*1.72+_;P.rotation.y=b*.79,P.position.y=.69+Yi(L)*.075,P.material.emissive.setHex(S?A:0),P.material.emissiveIntensity=.76+.18*Yr(L),v.material.opacity=S?.88+.08*Yi(L):.08}}}var Fc=[{name:"\u53E4\u62F1\u53F0",x:34,y:51,foe:0,bit:1},{name:"\u98DE\u6CC9\u53F0",x:62.5,y:59,foe:1,bit:2},{name:"\u96EA\u677E\u53F0",x:44,y:41,foe:2,bit:4}];var wh=(i,t)=>!!(i.daily.fires&t.bit),O1=(i,t)=>!!(i.beacons&t.bit);function z1(i,t){let{from:e,to:n}=i,s=Math.max(0,Math.min(1,((t-i.time)/(i.at-i.time)-.3)/.7));return{x:e.x+(n.x-e.x)*s,z:e.z+(n.z-e.z)*s,y:1.56-.66*s+4.76*s*(1-s)}}var Th=[-.51,2.31];var lv=[3.22,6.52,9.43,12.61,15.18,17.96];var SS=lv.length;var k1=(i,t)=>Math.abs(i.pos-Th[t])<=.57,V1=i=>i.waves[i.resolved];var{PI:Ji,sin:$i,cos:jr}=Math,G1=3154488,Ch=16772548,$r=4795753,Ah=9132220,fv=1608069,Bc=16759882,dr=5897192,Eh=16767316,Oc=16732779;function Bd(i){let t=new le,e=i("twilight-owl",({add:s,oval:r,cone:o})=>{r($r,0,-.08,0,.355,.435,.32),r(Ch,0,-.106,.116,.29,.354,.25);for(let a=-2;a<=2;a++){let l=a*.09;r(a%2?Ah:$r,l,-.42,-.14,.067,.235,.077,.76,0,a*.18),r(16764827,l,-.2+Math.abs(l)*.35,.347-.27*Math.abs(l),.038,.078,.018,0,0,a*.2)}r($r,0,.155,0,.482,.384,.414);for(let a of[-1,1]){for(let l=0;l<3;l++)r(l===1?Ah:$r,(.309+l*.04)*a,.41-l*.067,0,.092,.268-.034*l,.095,-.23,0,-(.5+.28*l)*a);r(16755820,a*.176,.153,.32,.229,.207,.126),r(Ch,a*.17,.169,.342,.208,.189,.124),r(G1,a*.159,.15,.414,.14,.148,.069),r(16750624,a*.159,.149,.46,.099,.115,.035),r(G1,a*.154,.158,.481,.064,.081,.032),r(16777215,a*.15+.032,.2,.513,.027,.03,.013),r($r,a*.194,.307,.428,.262,.046,.041,0,0,.43*a),r(Bc,a*.195,.35,.425,.225,.021,.02,0,0,.43*a);for(let l=0;l<3;l++)r(Bc,a*(.094+l*.055),-.457,.151,.036,.052,.069)}o(Bc,0,.027,.471,.069,.154,Ji+.46),s(new De(.091).scale(.72,1.21,.38),dr,0,.409,.353),r(fv,0,-.129,.071,.401,.084,.318),s(new De(.087),Bc,0,-.148,.39)});t.add(e);let n=[];for(let s of[-1,1]){let r=new le,o=new le;r.position.set(s*.26,.025,0),o.position.set(s*.413,.108,0),r.add(i("plume-inner"+s,({oval:a})=>{for(let l=0;l<4;l++)a(l%2?Ah:$r,s*(.173+.082*l),-.033+.026*l,-.055,.096,.219,.134,0,0,s*(-.12-.1*l));a(6307217,s*.22,.097,0,.33,.146,.137,0,0,.2*s),a(Bc,s*.298,.116,.128,.15,.023,.026,0,0,.2*s)})),o.add(i("plume-outer"+s,({oval:a})=>{for(let l=0;l<5;l++){let c=(.58-.18*l)*s,f=s*(.105+.046*l),p=-.133+l*.063,d=.235+l*.041;a(l%2?Ah:$r,f,p,-.056,.089,d,.084,0,0,c-Ji/2*s),a(l%2?16353424:16573362,f+d*jr(c)*.77*s,p+d*$i(c)*s*.77,-.004,.045,.068,.045,0,0,c-Ji/2*s)}})),r.add(o),t.add(r),n.push({arm:r,tip:o,s})}return{bird:t,flap(s,r){t.rotation.set(.14+.067*$i(s*9),-.15+.23*jr(s*1.76),.084*$i(s*4)+r);for(let{arm:o,tip:a,s:l}of n)o.rotation.z=l*(.13+.57*$i(s*8.2)),a.rotation.z=l*(.04+.53*$i(s*8.2-1.15)),a.rotation.y=l*(-.23+.23*jr(s*8.2))}}}function H1(i,t,e){let n=new le,s=Bd(t),r=new De(1),o=new ge;function a(P,v=1){return new ve({color:P,transparent:!0,opacity:v,side:ye,depthWrite:!1})}let l=()=>new bn(new gn({map:e,transparent:!0,blending:wn,depthWrite:!1})),c=new oe(r,a(16776164)),f=l(),p=new qe(r,a(Oc),12),d=new qe(r,a(Eh),21);p.frustumCulled=d.frustumCulled=!1;let h=new le,g=new oe(new Je(.413,.018,6,42),a(dr)),x=new oe(new Je(.514,.045,6,54),a(Ch)),m=new oe(new Er(.5,36),a(dr,.19)),u=l(),M=new oe(new Jn(.344,.405,32),a(dr,.82));M.rotation.x=-Ji/2,h.add(g,x,m,u);for(let P=0;P<8;P++){let v=P*Ji/4,_=new oe(r,g.material);_.position.set(.517*$i(v),.517*jr(v),0),_.scale.set(.049,P%2?.088:.145,.053),_.rotation.z=-v,h.add(_)}let w=new oe(new Je(.91,.046,6,44,Ji*1.11),a(Ch)),b=l(),y=new oe(new Ze(5.56,1.8),a(4071222,.69));y.rotation.x=-Ji/2,y.position.set(.09,.021,sn.cart),y.material.map=e;let C=y.clone();C.position.x=2.27,C.scale.x=.43,n.add(s.bird,b,c,f,p,h,M,w,d,y,C),n.visible=!1,n.traverse(P=>{P.castShadow=!1,P.raycast=()=>{}}),i.add(n);function E(P,v){if(n.visible=!!P,!P)return;let _=P.pose,{owl:A,flight:S,impact:L,rebound:D}=_,R=V1(P),T=P.last;n.position.set(_.cart,sn.y,sn.z),s.bird.position.set(A.x,A.y,A.z);let N=D?$i(Ji*Math.min(1,Math.max(0,(P.age-T.at-.34)*2.31))):0;s.flap(v,N*1.35),b.position.set(A.x,A.y-.39,A.z+.39),b.material.color.setHex(D?dr:Oc),b.scale.setScalar(P.ready&&_.u<.61?_.u*1.78:0);let z=_.glow?Eh:D?dr:Oc;if(c.visible=f.visible=p.visible=_.showShard,_.showShard){c.position.copy(_.shard),c.scale.set(.099,.236,.114),c.rotation.y=v*7,f.material.color.setHex(z),f.position.copy(_.shard),f.scale.setScalar(1.12),p.material.color.setHex(z);for(let O=0;O<12;O++){let k=Math.max(0,Math.min(1,S+(D?1:-1)*O*.034)),J=.102*(1-O/12);o.makeScale(J,J*1.28,J),o.setPosition(A.x+(_.aim-A.x)*k+J*.44*$i(v*22+O),A.y-.38-.66*k+.36*$i(k*Ji),A.z+(.88-A.z)*k),p.setMatrixAt(O,o)}p.instanceMatrix.needsUpdate=!0}if(M.visible=P.target!==null,M.position.set(P.pos,.035,sn.feet),h.visible=P.ready&&!!R&&P.age>=R.begin,h.visible){let O=_.glow?Eh:k1(P,R.post)?dr:Oc;h.position.set(Th[R.post],2.417,.79),h.scale.setScalar(.75),h.rotation.z=-v*1.25,h.rotation.x=-.56,g.material.color.setHex(O),m.material.color.setHex(O),x.material.color.setHex(O),x.scale.setScalar(1.41-.68*_.u),u.scale.setScalar(_.glow?1.87:1.32),u.material.opacity=_.glow?.76:.35,u.material.color.setHex(O)}if(w.visible=_.swing!==null,w.visible&&(w.position.set(P.pos+.15*_.side,1.27,.97),w.rotation.set(-.45,.27,(1.42-_.swing*Ji)*_.side),w.material.opacity=$i(_.swing*Ji)),d.visible=L<1,d.visible){d.material.color.setHex(T.counter?Eh:T.block?dr:Oc),d.material.opacity=1-L*L;for(let O=0;O<21;O++){let k=O*2.4+v*.66,J=(1-L)*(.04+.066*(O%3)/2),lt=(.29+Math.sqrt(L)*(.55+.43*jr(O)))*(T.counter?1.4:1);o.makeScale(J,J*1.86,J),o.setPosition(Th[T.post]+jr(k)*lt,2.39+$i(k)*lt-.51*L*L,.92+.28*jr(O*22)),d.setMatrixAt(O,o)}d.instanceMatrix.needsUpdate=!0}}return{tick:E}}var ji=16102733,W1=12153655,Ci=8865593,Kr=4860723,hv=2308699,X1=1409924,Rh=16772036,uv=12399679,Od=13081988,zc=[-1,1];function Ih(i,t,e,n=!1){let s=new le,r=Is("cottage");r.scale.setScalar(.944),r.position.x=-.55;let o=t("relay-pier",({box:h,oval:g,add:x})=>{h(Ci,0,-.263,0,7.4,.3,5.56);for(let m=0;m<24;m++)h(m%2?14920043:16764559,-3.57+m*.31,-.063,0,.302,.125,5.77);for(let m of zc){for(let u of[-3.51,-1.92,-.32,1.24,3.49]){h(Od,u,-1.99,m*2.6,.52,3.68,.49),h(8873335,u,-.63,m*2.6,.65,.25,.62);for(let M of zc)h(Kr,u+.33*M,-.878,m*2.6,.17,1.18,.17,-M*.68)}for(let u=0;u<=6;u++)h(Ci,3.56*m,.406,u*.84-2.6,.146,.913,.146),g(ji,3.56*m,.892,u*.84-2.6,.108,.1,.108);for(let u of[.35,.755])h(Ci,3.565*m,u,0,.112,.096,5.7)}for(let m=0;m<5;m++)h(Ci,1.57+.24*m,-.052,3.48,.234,.1,1.31);for(let m=0;m<=3;m++){let u=-3.42+m*1.39;if(h(Ci,u,.41,2.79,.135,.823,.137),g(ji,u,.865,2.79,.116,.107,.116),m<3)for(let M of[.31,.72])h(Ci,u+.695,M,2.79,1.39,.102,.102)}for(let m=0;m<3;m++){let u=-2.58+m*.67,M=m===1?.605:0;h(13338179,u,M+.312,2.19,.628,.617,.611);for(let w of zc)h(ji,u+w*.19,M+.32,2.19,.054,.648,.631),h(Ci,u,M+.317+w*.278,2.52,.619,.07,.05)}h(Kr,1.243,1.12,2.38,.14,2.25,.136),h(Ci,.913,2.13,2.38,.94,.112,.144),h(X1,.738,1.65,2.39,.527,.827,.082),x(new De(.211).scale(.8,1.26,.38),ji,.738,1.675,2.46)}),a=t("relay-stable",({add:h,box:g,oval:x})=>{for(let u of zc)for(let M of[-.93,1.17])g(Ci,2.37+u*.79,.935,M,.147,1.87,.14),g(Od,2.37+u*.79,.16,M,.246,.32,.242);g(Kr,2.37,1.85,.1,1.85,.13,2.41);for(let u=0;u<9;u++){let M=u%2?Rh:X1,w=2.37-.9+.225*u;h(new ke(.227,.113,2.96),M,w,2.054,.07,.23),x(M,w,1.711,1.5,.116,.186,.091)}for(let u=0;u<4;u++)g(u%2?12284995:Ci,2.37,.14+u*.159,1.18,1.57,.153,.094);g(ji,2.37,.754,1.18,1.64,.056,.147),x(12284480,2.37,.84,.624,.374,.459,.548)}),l=t("stable-pony",({oval:h})=>{h(13994053,0,.14,.18,.293,.376,.266,.43),h(Rh,0,-.038,.424,.273,.179,.192),h(Kr,0,.476,.101,.146,.109,.245),h(Rh,0,.259,.442,.051,.155,.021);for(let g of zc)h(Ci,.165*g,.458,.085,.062,.187,.068,0,0,-.29*g),h(Kr,.187*g,.244,.355,.047,.056,.031),h(Rh,.186*g,.264,.388,.014,.017,.008),h(Kr,.127*g,-.035,.593,.026,.029,.017)});l.position.set(2.37,1.11,.8);let c=t("relay-spire",({box:h,add:g,oval:x})=>{let m=(u,M,w,b,y)=>g(new Te(w,b,y,8),u,-2.78,M,-.54,0,Math.PI/8);m(Od,1.61,.67,.8,3.22);for(let u of[.28,1.78,3.07,3.31,4.42])m(u===3.31?ji:Kr,u,.82,.82,.142);for(let u=0;u<8;u++){let M=u*Math.PI/4+Math.PI/8,w=-2.78+Math.sin(M)*.673,b=-.54+Math.cos(M)*.673;h(Ci,w,3.853,b,.091,1.13,.091)}m(2648961,4.827,.474,1.052,.785),m(hv,5.737,.051,.482,1.117),m(ji,6.38,.068,.062,.55),x(ji,-2.78,6.72,-.54,.098,.111,.098),h(uv,-2.38,6.406,-.54,.76,.364,.051),h(ji,-2.446,6.415,-.51,.169,.169,.043,.785)}),f=t("relay-bell",({add:h,oval:g})=>{h(new Te(.219,.385,.57,12),ji,0,-.471,0),h(new Te(.397,.457,.089,12),W1,0,-.795,0),g(ji,0,-.213,0,.23,.18,.227),g(W1,0,-.885,0,.108,.111,.1)});f.position.set(-2.78,4.391,-.54),n||s.position.set(-3.85,sn.y,-23.68),s.add(r,o,a,l,c,f),o.visible=!n;let p=new qe(new tc(1,0),new ve({color:16768987,transparent:!0,opacity:.195,depthWrite:!1}),9),d=new ge;return p.frustumCulled=!1,s.add(p),s.traverse(h=>{h.layers.enable(1),e&&(h.castShadow=!1)}),i.add(s),(h,g)=>{if(s.visible=h>0,!!s.visible){a.visible=l.visible=h>=2,l.rotation.set(.1+.083*Math.sin(g*2.45),-.32+.22*Math.sin(g*.94),.04*Math.cos(g)),c.visible=f.visible=h>=3,f.rotation.z=.37*Math.sin(g*3.56);for(let x=0;x<p.count;x++){let m=(.21*g+x/9)%1,u=.264*Math.sin(Math.PI*m)**.66;d.makeScale(u*1.33,u,u),d.setPosition(.56+m*m*1.26+.147*m*Math.sin(g*1.63+x),3.69+m*2.89,-.31-.39*m),p.setMatrixAt(x,d)}p.instanceMatrix.needsUpdate=!0}}}var{sin:si,cos:zs,PI:ua}=Math,Ph=16759894,zd=12022844,q1=2700362,dv=1275008,Lh=()=>{},Y1=i=>Math.min(1,Math.max(0,i));function pv(){let i=document.createElement("canvas");i.width=i.height=96;let t=i.getContext("2d"),e=t.createRadialGradient(48,48,0,48,48,48);for(let[n,s]of[[0,1],[.18,.56],[.5,.17],[1,0]])e.addColorStop(n,"rgba(255,255,255,"+s+")");return t.fillStyle=e,t.fillRect(0,0,96,96),new Sn(i)}function Z1(i){let t=new xe,e=13,n=[],s=[],r=[],o=(i?[16759841,16774266,16776930,16767282,16747809]:[13184805,16667425,16748583,16734755,16730393]).map(d=>new jt(d));for(let d=0;d<5;d++)for(let h=0;h<e;h++){s.push(0,0,0),r.push(...o[d].toArray());let g=h+d*e,x=(h+1)%e+d*e;d&&n.push(g-e,x-e,g,x-e,x,g)}t.setAttribute("position",new te(s,3)),t.setAttribute("color",new te(r,3)),t.setIndex(n);let a=new oe(t,new ve({side:ye,vertexColors:!0,transparent:!i,opacity:i?1:.52,depthWrite:i}));a.raycast=Lh,a.frustumCulled=!1;let l=[.39,.465,.32,.195,0],c=[0,.26,.59,.83,1.36],f=t.attributes.position;function p(d,h){let g=(i?.78:1)*h,x=i?.76:1;for(let m=0;m<5;m++)for(let u=0;u<e;u++){let M=2*ua*u/e,w=l[m]*x*(1+.14*si(M*4-m*.57+d*4)),b=m*m/16,y=m===3?.3*si(4*M+d*6):m===2?.12*zs(3*M+d*7):0;f.setXYZ(m*e+u,w*zs(M)+b*(.145+.185*si(d*4-m)),(c[m]+y)*g,w*si(M)+b*.176*zs(d*6))}f.needsUpdate=!0}return{m:a,move:p}}function J1(i,t){return i("valley-post-"+t,({add:e,box:n,cone:s})=>{let r=(o,a,l,c,f=c)=>e(new Te(c,f,l,8),o,0,a,0,0,ua/8);r(7431286,.088,.19,.87,.93),r(14795418,.228,.13,.8,.84),r(7697799,.36,.16,.69,.72),r(12688250,.51,.15,.64,.68),r(6379884,.71,.26,.55,.58);for(let o=0;o<8;o++){let a=o*ua/4,l=si(a),c=zs(a),f=t?.91:.79+.078*si(27*a);e(new ke(.334,.91,.19),o%2?13285277:14797740,.45*l,f,.45*c,0,a),t?(e(new ke(.256,.65,.04),dv,.56*l,1.038,.56*c,0,a),e(new De(.12).scale(.78,1.44,.47),Ph,.59*l,.98,.59*c,0,a),e(new ke(.054,.91,.058),zd,.594*si(a+.34),.914,.594*zs(a+.34),0,a+.34)):e(new Ss(.159,0),o%2?6586956:8816505,.66*l,.385,.66*c,a)}if(t){r(zd,.622,.07,.64),r(q1,1.39,.19,.68,.6),r(Ph,1.54,.112,.7),r(q1,1.73,.32,.836,.55),r(Ph,1.92,.082,.87),r(3153707,1.973,.043,.752);for(let o=0;o<8;o++){let a=ua*o/4,l=si(a),c=zs(a);s(zd,.76*l,2.038,.76*c,.113,.4),e(new De(.063),Ph,.76*l,2.238,.76*c),e(new Te(.08,.089,1.1,6),6897209,0,2.017,.04,ua*.49,a)}}else r(9339004,1.22,.14,.5),n(5585717,0,1.39,0,.25,.23,1.24,.18),n(9667966,.16,1.37,0,.79,.27,.42,-.19),n(6901833,-.16,1.53,.1,.24,.21,.85,.11)})}function $1(i,t,e,n){let s=pv(),r={map:s,blending:wn,transparent:!0,depthWrite:!1},o=new gn({...r,color:16745784}),a=new ve({...r,color:16751168}),l=new Ze(7.6,7.6),c=new De(1),f=new ve({color:16766576}),p=new ge,d=Fc.map((S,L)=>{let D=new le,R=new le,T=J1(t,!1),N=J1(t,!0);D.add(T,N,R);let z=new bn(o.clone());z.position.y=2.55,z.raycast=Lh;let O=new oe(l,a.clone());O.rotation.x=-ua/2,O.position.y=.064,O.raycast=Lh;let k=new qe(c,f,25);k.raycast=Lh,k.frustumCulled=!1;let J=Z1(!0),lt=Z1(!1);J.m.position.y=lt.m.position.y=2.04,R.add(z,O,J.m,lt.m,k);function tt(j,ct,nt){if(!R.visible)return;let F=j+49*L,q=Math.exp(-3*Math.max(0,nt)),Z=1+.086*si(F*8)+.07*si(F*13.5)+q*.85;z.material.opacity=.62+.16*ct,z.scale.setScalar(3.63*Z),O.material.opacity=(.32+.39*ct)*Z,J.move(F,Z),lt.move(F+.074,Z);for(let X=0;X<25;X++){let at=(F*(.52+.17*si(X))+X*.613)%1,Tt=X*4.1+2*at,B=(.28+.13*zs(X*6.1)+.36*at)*(1+2*q),Et=.036*(1-.71*at);p.makeScale(Et,Et*1.84,Et),p.setPosition(B*si(Tt)+.27*at,2.14+2.78*at,B*zs(Tt)),k.setMatrixAt(X,p)}k.instanceMatrix.needsUpdate=!0}return{root:D,broken:T,built:N,warm:R,animate:tt}}),h=new er(16755793,0,6.65,1.45),g=new le,x=na("guard"),m=e.clone();m.position.y=.043,x.root.add(m),n&&x.root.traverse(S=>S.castShadow=!1);let u=new le,M=new qe(c,new ve({color:6158572}),17);M.frustumCulled=!1;let w=new bn(new gn({...r,color:7471103})),b=new oe(c,new ve({color:16776148}));u.add(M,w,b),g.add(x.root,u),g.visible=h.visible=!1,i.add(g,h);let y=-1,C=-10,E=null,P,v;function _(S,L){let D=d[L],R=Fc[L];return D.built.visible=O1(S,R),D.broken.visible=!D.built.visible,D.warm.visible=wh(S,R),D.root}function A(S,L,D,R,T,N){let z=S.scene==="forest",O=z?N?.ride:null;if(O&&(P??=H1(i,t,s)),z&&S.relay&&(v??=Ih(i,t,n)),v?.(z?S.relay:0,D),P?.tick(O,D),E&&(E.row.visible=!1),g.visible=z&&!!(L?.escort||O),h.visible=!1,!z)return;if(S.daily.fires===7&&!N?.relay&&(E??=u1(i,t,s,n),E.move(N?.convoy?D-N.start+2.39:D,S.daily.convoy??"yard",O)),(N?.relay||O)&&(h.visible=!0,h.position.set(O?O.pose.cart+.75:-4.01,5.47,O?sn.z+2.11:-20.42),h.intensity=3.22+5.1*R),O){u.visible=!1,x.root.position.set(O.pose.cart-1.83,sn.y,sn.z+.04),x.root.rotation.y=1.23,x.animate(D,O.ready,!O.ready,O.last?.counter?1-O.pose.impact:0);return}let k=64;for(let[F,q]of d.entries()){if(!q.root.parent||!q.warm.visible)continue;q.animate(D,R,y===F?D-C:100);let Z=q.root.position.distanceToSquared(T);!N?.relay&&Z<k&&(k=Z,h.position.copy(q.root.position),h.position.y=2.68,h.intensity=5.4+6.22*R+.82*si(D*11),h.visible=!0)}if(!g.visible)return;let J=L.escort,{x:lt,z:tt}=Gi(J),j=L.battle?.arrow;x.root.position.set(lt,rh("forest",{x:lt,z:tt}),tt);let ct=J.heading-x.root.rotation.y;x.root.rotation.y+=Math.atan2(si(ct),zs(ct))*(j?.87:.36);let nt=j?Math.min(Y1((D-j.time)*6),Y1((j.at-D)*3.6)):0;if(x.animate(D,J.walking,D-C<1.7&&!J.walking&&!L.battle,nt),u.visible=!!j,!!j){for(let F=16;F>=0;F--){let q=z1(j,D-F*.019),Z=.106*(1-F/18);p.makeScale(Z,Z,Z),p.setPosition(q.x,q.y,q.z),M.setMatrixAt(F,p),F||w.position.set(q.x,q.y,q.z)}M.instanceMatrix.needsUpdate=!0,b.position.copy(w.position),b.rotation.y=D*8,b.scale.set(.14,.25,.14),w.scale.setScalar(1.4+nt*.53)}}return{place:_,tick:A,ignite(S,L){y=S,C=L},get wagon(){return E?.row.visible?E.row.children[0]:null}}}var j1=os("lake"),ks={x:j1.x-3.46,z:j1.end+1.63},Dh=$o+2.01-ks.x,Uh=-44.3-ks.z,K1=Math.hypot(Dh,Uh),Nh=Math.atan2(Dh,Uh),mv=3.08;var kd=i=>Math.min(i.post?.trips||0,3);function Fh(i,t=0){let e=t*mv*Math.max(0,Math.min(1,i*7,(1-i)*7));return{x:ks.x+i*Dh-e*Uh/K1,z:ks.z+i*Uh+e*Dh/K1}}var Q1={name:"\u66AE\u7FBD\u67AD",hp:144,atk:15,xp:32,reward:{berry:1,coin:18}};var tm=i=>Math.min(3,i.eastTrades||0);var{PI:gv,sin:Ki,cos:nm}=Math,Bh=16773326,em=1473409,da=16758596,kc=13055046,Vc=11888178,pa=6041650,Gc=i=>Math.min(1,Math.max(0,i)),pr=i=>Gc(i)**2*(3-2*Gc(i));function im(i,t){let e=new le,n=Ih(e,i,t,!0);e.scale.setScalar(1.22),e.add(i("letters-counter",({box:l,oval:c,add:f})=>{for(let p of[-2.46,.79])l(Vc,p,.94,1.81,.108,1.89,.108),l(da,p,1.73,1.8,.167,.13,.17),c(da,p,1.94,1.8,.104,.163,.104);for(let p=0;p<13;p++){let d=-2.46+p*.27,h=p%2?Bh:em;f(new ke(.272,.071,1.09),h,d,2.038,1.421,.376),c(h,d,1.821,1.917,.136,.164,.065)}l(Vc,-.78,.364,1.868,2.06,.709,.57),l(pa,-.78,.737,1.868,2.16,.089,.633);for(let p=0;p<8;p++)l(p%2?Bh:16767891,-1.42,.812+p*.046,1.858,.413,.041,.312,p%2?.026:-.026);l(kc,.64,.606,1.916,.562,1.212,.427),l(pa,.64,1.26,1.916,.668,.144,.54),l(da,.64,1.04,2.138,.426,.122,.046),l(pa,.64,1.04,2.172,.359,.058,.027),l(Bh,.64,.676,2.159,.344,.258,.045),c(kc,.64,.676,2.193,.063,.069,.03);for(let p=0;p<3;p++){let d=-3.12+.63*p;l(Vc,d,.32,1.61,.61,.63,.69);for(let h of[-1,1])l(pa,d+h*.196,.325,1.61,.059,.642,.709);for(let h=0;h<7;h++)c(p===0?kc:p===1?da:9223755,d+.171*nm(h*2.4),.661+.037*h,1.63+.17*Ki(h*2.4),.103,.099,.105)}}));let s=Is("mill");s.scale.setScalar(1.36),s.rotation.y=-.3;let r=[];for(let l=0;l<3;l++){let c=i("bank-trade-flag-"+l,({box:f,oval:p})=>{f(pa,0,1.29,0,.083,2.58,.083),f(Vc,.345,2.38,0,.985,.074,.089),p(da,0,2.61,0,.099,.127,.099);let d=[em,kc,4087722][l];f(d,.408,1.99,0,.596,.818,.058),f(d,.408,1.586,0,.415,.415,.056,.785);for(let h of[-1,1])f(da,.409,1.957,.033*h,.236,.236,.022,.785)});c.position.set(-2.8+l*.61,0,1.97),c.scale.setScalar(.86),s.add(c),r.push(c)}let o=Bd(i),a=new le;return a.add(o.bird),o.bird.add(i("missing-postbag",({box:l,oval:c})=>{l(pa,.065,-.237,.388,.55,.049,.043,-.43),l(Vc,.27,-.326,.37,.41,.267,.104,-.12),l(Bh,.28,-.287,.433,.322,.177,.037,-.12),c(kc,.28,-.293,.465,.046,.042,.015)})),t&&a.traverse(l=>l.castShadow=!1),{lodge:e,windmill:s,foe:a,animate(l,c,f){n(l.relay,c);for(let[d,h]of r.entries())h.visible=tm(l)>d;let p=f&&f.pitch<0?Math.min(1,-f.pitch*5):0;o.flap(c,0),o.bird.position.y=1.35+.113*Ki(4*c)-.73*p}}}var Vd=ih.windmill.step,xv=gc(Vd.x)+1.29,Hd=i=>pr(i/.85)*(1-pr((i-1.13)/.92));function Gd(i){let t=Gc((i-.84)/8),e=Ki(t*gv);return{x:Vd.x-.41-10.6*t-3.5*e+.91*e*Ki(10*t),y:xv+.32*Hd(i)+5.71*t+2.8*e+.66*Ki(t*13),z:Vd.z-.32-39*t}}function sm(i,t){let e=pr((t-1)/6.7),n=pr((t-5.2)/4.3),s=Gd(t);return i.position.set(10.13-8.19*e,5.19+3.5*e,2.32-21*e),i.lookAt(s.x-.65*(1-e),s.y+.38+1.36*e-3.25*n,s.z-1.15),49+19*Gc(1.21-i.aspect)}function rm(i){let t=new xe;t.setAttribute("position",new te([0,0,-.6,.764,.15,.31,.12,-.04,.14,0,-.213,.35],3)),t.setIndex([0,1,2,0,2,3]),t.addGroup(0,3,0),t.addGroup(3,3,1);let e=c=>new ve({color:c,side:ye,fog:!1}),n=e(16750933),s=e(16776148),r=new le,o=new le;for(let c of[-1,1]){let f=new oe(t,[s,n]);f.scale.x=c,o.add(f)}let a=new qe(new De(1),e(16769675),49);a.frustumCulled=!1;let l=new ge;return r.visible=!1,r.add(a,o),i.add(r),c=>{if(r.visible=c!=null,!r.visible)return;let f=Gd(c),p=Gc((c-.84)/8);o.position.set(f.x,f.y,f.z),o.scale.setScalar((.28+pr((c-.8)*1.12)*1.13)*(1-pr((c-8.11)/.73))),o.rotation.set(.34+.21*Ki(c*3),.32+.31*Ki(c*1.71),.43*Ki(c*1.6));for(let d of o.children)d.rotation.z=d.scale.x*(.07+.23*Ki(c*7+p));for(let d=0;d<a.count;d++){let h=d/46,g=Gd(c-h*1.43),x=(.048+.041*Ki(c*4+d*7))*(1-h*.86)*pr(c-1)*(1-pr(c-h-7.8));l.makeScale(x,1.73*x,x),l.setPosition(g.x+h*Ki(d*1.6)*.63,g.y+.58*h*nm(d*4+c),g.z+.13),a.setMatrixAt(d,l)}a.instanceMatrix.needsUpdate=!0}}var Qi=15376960,us=16768640,Vs=7354918,om=3097170,yv=14862500,_v=Math.PI*2;function am(i,t){let e=Kn.clamp((1.2-i.aspect)/.74,0,1);if(t.lens){i.position.set(-13.65,6.92,-3.64);let s=t.lens===2;return s?i.lookAt($o,4,-53):i.lookAt(24,6.58,-46),(s?22:25)+e*(s?19:23)}let n=.14+.358*e;return i.position.set(-12.98-7.62*e,8.25+.27*e,10.6),i.lookAt(i.position.x+Math.sin(n)*25,i.position.y-1.68-1.12*e,10.6-Math.cos(n)*25),54+e*9}function cm(i,t){let e=new le,n=t("wind-house-"+i,({add:f,box:p,oval:d,cone:h})=>{for(let g=0;g<3;g++)p(g===2?15191979:g===1?11968907:8878705,0,.073+g*.15,0,3.66-g*.29,.16,2.83-g*.37);for(let g of[-1,1]){let x=g*1.19;for(let m of[-.61,.61]){let u=i?2.66:1.04+.42*g+m*.53;p(12028775,x,.56,m,.6,.24,.6),p(om,x,.72,m,.52,.115,.52);for(let M=0;M<Math.round(u/.34);M++){let w=M%2?.412:.438;p([yv,16771257,15519139][M%3],x,.94+.333*M,m,w,.326,w)}if(!i){p(8030800,x,.79+Math.round(u/.34)*.333,m,.49,.1,.5,-.08);for(let M=0;M<4;M++)d(M%2?10007873:6652996,x+.11*M-.19,.75+Math.round(u/.34)*.333-.037*M,m+.19,.119,.159,.087);continue}p(Vs,x,2.15,m,.464,2.71,.464),p(15386256,x,2.17,m,.47,2.47,.49);for(let M of[.91,2.77,3.13,3.39])p(Vs,x,M,m,.54,.113,.54),p(Qi,x,M+.069,m,.55,.031,.55);p(om,x,2.01,m,.31,1.23,.514),p(1275780,x,2.01,m,.259,1.18,.52),p(Qi,x,2.07,m,.22,.22,.54,Math.PI/4),p(us,x,2.07,m,.12,.12,.55,Math.PI/4);for(let M of[-.34,.34])d(us,x,2.07+M,m,.033,.135,.28);p(Vs,x*.74,3.06,m,.17,1.08,.217,g*.73),p(Vs,x,3.53,m,1.06,.22,.25),p(Qi,x,3.64,m,1.13,.058,.27)}if(i){p(Vs,x,3.51,0,.55,.22,2.73),p(Vs,x*.56,3.65,0,1.4,.26,.35);for(let m of[-1.2,1.2])d(us,1.56*g,3.65,m,.081,.15,.081),p(Qi,1.56*g,3.43,m,.021,.4,.021),h(15305021,1.56*g,3.21,m,.102,.23),d(us,1.56*g,3.06,m,.049,.064,.049)}}if(!i){p(Vs,-.23,.65,0,2.37,.28,.4,-.14),p(9659459,.91,1.01,.13,.26,1.43,.3,-.65);for(let g of[-1,1])p(11309164,.57*g,.56,.82,.53,.24,.36,g*.16);f(new Je(.23,.062,8,20),Qi,-.17,1.05,0);return}p(Vs,0,3.78,0,3.82,.24,2.91),p(Qi,0,3.93,0,3.98,.095,3.02);for(let g=0;g<7;g++){let x=2.1*(1-g/7)**1.48+.11,m=2.1*(1-(g+1)/7)**1.48+.11,u=new Te(m*1.414,x*1.414,.325,4,1,!1,Math.PI/4).scale(1,1,.755);f(u,[2179431,1532298,2260384,3380903,2459545,3836329,2193032][g],0,4.133+g*.282,0);for(let M of[-1,1])for(let w of[-1,1]){let b=new $(M*x,3.98+g*.282,w*.755*x),y=new $(M*m,4.29+g*.282,w*.755*m),C=b.clone().lerp(y,.5),E=new ln().setFromUnitVectors(new $(0,1,0),y.clone().sub(b).normalize());f(new Te(.04,.047,b.distanceTo(y)+.03,6).applyQuaternion(E),Qi,C.x,C.y,C.z)}}h(Qi,0,6.33,0,.16,.77),d(us,0,6.53,0,.11,.13,.11),f(new Je(.206,.037,7,24),Qi,0,6.86,0),d(us,0,6.89,0,.056,.347,.054),d(us,0,6.89,0,.27,.04,.044),p(Qi,0,3.78,1.51,.411,.411,.17,Math.PI/4),p(4571325,0,3.78,1.61,.252,.252,.085,Math.PI/4)});e.add(n);let s=new le;s.position.y=i?3.5:1.02,i||(s.position.x=-.23);let r=t("wind-bronze-"+i,({add:f,oval:p})=>{let d=i?15770928:6717297,h=[[.032,-.12],[.26,-.19],[.43,-.35],[.458,-.6],[.49,-.95],[.54,-1.16],[.661,-1.32],[.661,-1.39],[.573,-1.39],[.444,-1.19],[.367,-.38],[0,-.23]];f(new Cr(h.map(g=>new Qt(...g)),32),d,0,0,0);for(let[g,x]of[[.456,-.46],[.498,-.95],[.535,-1.12],[.65,-1.36]])f(new Je(g,.032,6,28),i?us:12228950,0,x,0,Math.PI/2);if(i)for(let g=0;g<12;g++){let x=_v*g/12;p(g%2?us:9063715,.479*Math.sin(x),-.719,.479*Math.cos(x),.068,g%2?.129:.164,.066)}f(new Je(.146,.049,8,16),d,0,-.12,0)});if(i||(r.position.y=.13,r.rotation.z=1.37,r.scale.setScalar(.83)),s.add(r),e.add(s),!i)return{root:e};let o=t("wind-tongue",({box:f,oval:p})=>{f(Vs,0,-.85,0,.047,1.5,.047),p(8993047,0,-1.46,0,.14,.171,.149),f(Qi,0,-1.82,0,.036,.57,.036),p(us,0,-2.08,0,.103,.112,.104);for(let d of[-1,1])f(14370605,.076*d,-2.328,0,.093,.408,.039,d*.26)});s.add(o);let a=t("wind-glint",({oval:f})=>{f(16771956,0,0,0,.037,.135,.034),f(16774592,0,0,0,.116,.034,.034)}),l=Array.from({length:24},()=>{let f=a.clone();return f.castShadow=!1,f.raycast=()=>{},e.add(f),f});function c(f,p){let d=Math.sin(f*1.85)*.038+Math.sin(p*6.23)*.56*Math.exp(-p*.88);s.rotation.z=d,o.rotation.z=-d*1.44;for(let[h,g]of l.entries()){let x=(p-h*.045)/2.29;if(g.visible=x>=0&&x<1,!g.visible)continue;let m=h*2.4+x*3,u=5.35*x+.34;g.position.set(u*Math.cos(m),2.23+Math.sin(h*9)*x+3*x*x,u*Math.sin(m)),g.scale.setScalar(Math.sin(x*Math.PI)*1.35),g.rotation.y=f+h}}return{root:e,tick:c}}var zn=16760914,Ri=6698273,ga=13596984,Oh=16773074,Qr=1206135,xa=12662322,{PI:gr,sin:mr,cos:ma}=Math;function lm(i,t){return t("post-house-"+i,({box:e,oval:n,add:s,cone:r})=>{for(let o=0;o<2;o++)e(o?14140571:9208684,0,.093+o*.18,0,1.46-o*.24,.19,1.2-o*.2);e(Ri,0,.71,0,.49,.81,.49),e(Qr,0,.74,0,.52,.41,.52);for(let o of[.51,.96,1.12])e(zn,0,o,0,.54,.06,.54);e(xa,0,1.63,0,1.12,1,.76),e(7678006,0,1.63,.38,.92,.8,.044),e(xa,0,1.62,.39,.84,.72,.05),e(zn,0,1.84,.456,.58,.13,.06),e(Ri,0,1.84,.49,.51,.071,.025),e(Oh,0,1.51,.446,.41,.241,.037);for(let o of[-1,1])e(ga,.094*o,1.552,.469,.24,.023,.02,.52*o);if(e(Qr,0,2.16,0,1.34,.126,.96),s(new Te(.096,1.07,.57,4,1,!1,gr/4).scale(1,1,.69),2261637,0,2.48,0),r(zn,0,2.85,0,.122,.38),i>1)for(let o=0;o<2;o++){let a=o?-.83:.83;e(ga,a,.36,0,.51,.52,.67);for(let l=0;l<5;l++)n(o?16158106:16770962,a+.21*mr(l*2.4),.73,.21*ma(l*2.4),.12,.21,.12)}i>2&&(e(Ri,.63,2.57,0,.073,2.92,.073),e(xa,.98,3.59,0,.77,.72,.056),e(zn,.98,3.6,0,.28,.28,.065,gr/4),n(zn,.63,4.06,0,.099,.125,.099))})}function fm(i,t){let e=new le,n=new le,s=new le;e.add(n),i.add(s),s.visible=!1;let r=t("paper-gull",({box:d,add:h,oval:g})=>{let x=m=>.977*(1-.69*m*m-.23*m*m*m);for(let m=0;m<18;m++){let u=-1+(m+.5)/9,M=u*2.02,w=x(u),b=.23*u*u+.085*u;d(m%3===1?14653523:15117669,0,.316+b,M,w*1.86,.121,.23);for(let y of[-1,1]){let C=Math.atan((x(u+.038)-x(u-.038))/.15352)*y;for(let[E,P,v,_]of[[-.18,.77,.28,Ri],[.017,.89,.162,8534301],[.18,.96,.18,Qr],[.31,1,.132,2394264],[.405,1.02,.066,zn],[.487,1.03,.124,Ri],[.56,1.04,.06,ga]])h(new ke(.134,v,.284),_,y*w*P,E+b,M,0,C,-y*.21);m%4===0&&g(zn,y*(w+.074),b+.215,M,.055,.068,.068)}}for(let m of[-1,1])d(Ri,m,.753,.149,.093,.49,.112),d(zn,m,.964,.149,.136,.086,.142);d(Ri,0,.26,-1.98,1.08,.72,.114),d(Qr,0,.36,-2.05,.96,.358,.061),d(zn,0,.39,-2.09,.269,.269,.07,gr/4),d(Ri,0,.48,1.98,.203,1.23,.16,-.02),g(zn,0,1.12,1.98,.16,.182,.174);for(let m of[-1,1]){let u=m*.384;d(ga,u,.767,-1.24,.66,.576,.659);for(let M of[.53,1.018])d(Ri,u,M,-1.24,.68,.068,.687);for(let M of[-1.51,-.964])d(16764803,u,.76,M,.696,.63,.075);d(Qr,u,.767,-1.24,.111,.68,.738),d(zn,u,.75,-1.632,.124,.121,.053,gr/4)}d(Ri,.626,1.308,1.02,.052,1.67,.051),d(xa,.65,1.87,.66,.062,.412,.75),d(Oh,.65,1.86,.669,.072,.21,.345),g(zn,.626,2.23,1.02,.087,.103,.087)});n.add(r);let o=[],a=[],l=new $,c=new $;for(let d of[-1,1]){let h=t("river-oar-"+d,({box:g,oval:x})=>{g(ga,.62*d,0,0,2.77,.062,.062),x(Ri,-.67*d,0,0,.135,.046,.046),x(15180633,1.93*d,0,0,.404,.065,.166),g(Qr,1.99*d,0,0,.155,.119,.335),x(zn,0,0,0,.13,.137,.14)});h.position.set(d,1.027,.149),a.push(new $),n.add(h),o.push(h)}let f=[];for(let d=0;d<5;d++){let h=t("letter-marker",({box:x,oval:m,add:u,cone:M})=>{for(let w of[-1,1]){let b=w*1.42;m(Qr,b,.026,0,.26,.263,.265),x(Ri,b,.475,0,.059,.925,.058),x(zn,b,.88,0,.21,.071,.215),m(Oh,b,1.16,0,.17,.269,.165),M(xa,b,1.48,0,.265,.31)}u(new Je(1.294,.044,6,44),zn,0,1.026,0);for(let w of[2.34,2.53])m(16770702,0,w,0,.073,.133,.072)}),g=t("wind-letter",({box:x,oval:m})=>{x(11294505,0,0,0,1.026,.679,.08),x(Oh,0,0,0,.961,.59,.103);for(let u of[-1,1]){x(ga,u*.232,.146,-.056,.551,.035,.032,.54*u),x(14594408,u*.287,-.155,-.057,.442,.021,.032,-.659*u);for(let M=0;M<3;M++)m(16772509,u*(.62-M*.025),.151-M*.107,0,.19-M*.036,.081,.069,0,0,.37*u)}m(xa,0,-.018,-.077,.122,.125,.054),x(zn,0,-.012,-.135,.107,.115,.023,gr/4)});h.castShadow=g.castShadow=!1,s.add(h,g),f.push({lantern:h,letter:g})}function p(d,h,g){let x=d?Fh(d.t,d.lane):ks,m=Kn.smoothstep(d?.t||0,.851,.985),u=Kn.lerp(Nh,-gr-.115,m),M=(d?.turn||0)*(1-m);e.position.set(x.x,Vi+.038*mr(2.5*h),x.z),e.rotation.y=d?u-M*.265:gr,n.rotation.set(.042*mr(2.73*h),0,.028*ma(2.97*h)+M*.092);for(let[P,v]of o.entries()){let _=P?1:-1;if(!d){v.rotation.set(0,_*1.48,-_*.245);continue}let A=h*4.42,S=.182*mr(A)*(1+_*M*.22),L=.35+.096*ma(A);c.set(_*Math.sqrt(.67*.67-L*L-S*S),-L,-S),a[P].copy(v.position).sub(c),n.localToWorld(a[P]),v.quaternion.setFromUnitVectors(l.set(_,0,0),c.normalize())}if(s.visible=!!d,!d)return;for(let P=0;P<f.length;P++){let v=d.gates[P],{lantern:_,letter:A}=f[P],S=d.t-v.t;_.visible=S<.052,A.visible=v.hit?S<.049:S<.05,_.position.set(v.x,Vi+.063*mr(h*3+P),v.z),_.rotation.y=Nh;let L=v.hit?Math.max(0,S)/.049:0;A.position.copy(_.position),A.position.y+=1.37+.173*mr(h*2.6+P)+3*L,A.rotation.set(0,Nh+L*gr*2,.158*ma(h*2.53+P)),A.scale.setScalar(1-L)}let w=Math.max(0,1-g.aspect),b=7.45+6*w,y=Fh(d.t,d.lane*.39),C=Fh(d.t,d.lane*.52),E=2.86*Math.max(0,1-d.t*6)**2;return g.position.set(C.x-b*mr(u)-E,4.73+1.95*w,C.z-b*ma(u)),g.lookAt(y.x+3.01*mr(u),1.018,y.z+3.01*ma(u)),e.position}return{boat:e,tick:p,course:s,hands:a}}var zh=wc.length,vv=zh+1,hm=[...wc,["forest","wolf",44,60],["bank","owl",44,68]];var Mv={name:"\u971C\u51A0\u72FC",hp:182,atk:19,xp:70,reward:{coin:105,crystal:3,wood:5}},um=i=>i===vv?Q1:i===zh?Mv:Td[wc[i][1]];var to=i=>Math.max(0,Math.min(i,1));function dm(i){let{battle:t,impact:e,now:n,cut:s}=i;if(!t)return null;let r=t.threat||e?.attack;if(!r)return null;let o=n-r.at,a=to((n-r.began)/(r.at-r.began)),l=to(a*1.75)*to(-o/.3),c=Math.sin(Math.PI*to((o+.23)/.62)),f=Math.sin(Math.PI*to((o+.62)/.62)),p=s?.index===t.index?Math.sin(Math.PI*to((n-s.time)/.31)):0,d=r.kind==="lane",h=r.kind==="ring",g=(d?Math.min(3.15,r.length*.46)*c-.23*l:0)-.17*p;return{dx:Math.sin(r.aim)*g,dz:Math.cos(r.aim)*g,aim:r.aim,lift:h?f*1.72:d?c*.36:f*.55,roll:p*.18+(d?0:l*.1),pitch:d?-.19*c+.16*l:0,turn:h?2*Math.PI*to((o+.62)/.72):0,squash:1-(d?.13:.24)*l+.16*f-.15*p}}var{sin:Ii,cos:eo,PI:no}=Math,bv=no*2,Vh=i=>Math.max(0,Math.min(i,1)),kh=(i,t=1)=>new ve({color:i,side:ye,transparent:!0,opacity:t,depthWrite:!1}),Wd=i=>{let t=new le;return i.add(t),t};function ya(i,t,e){let n=new oe(t,e);return i.add(n),n}function Sv(i){let t={radius:{value:1},reach:{value:0},phase:{value:0},clock:{value:0},state:{value:0}},e=new fn({uniforms:t,transparent:!0,depthWrite:!1,side:ye,vertexShader:`
      varying vec2 point;
      void main(){
        point=position.xz;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }
    `,fragmentShader:`
      varying vec2 point;
      uniform float radius,reach,phase,clock,state;
      float stripe(float d,float width){return 1.-smoothstep(width,width+.022,abs(d));}
      void main(){
        vec2 p=point;
        vec2 rel=p-vec2(0.,clamp(p.y,0.,reach));
        float dist=length(rel);
        float d=dist-radius;
        if(d>.105)discard;
        vec3 ink=state>1.5?vec3(.01,.79,.76):state>.5?vec3(1.,.51,.015):vec3(.97,.054,.034);
        vec3 ivory=vec3(1.,.94,.67);
        float crown=stripe(d,.044);
        float spin=atan(rel.y,rel.x+1e-5)*8.+clock*1.4;
        float wave=stripe(d+.23,.015)*smoothstep(-.55,-.4,sin(spin*3.));
        float pulse=stripe(dist-radius*phase,.051);
        float alpha=.24+.12*phase+.16*smoothstep(-.42,.0,d);
        float mark;
        if(reach>0.){
          float lane=abs(fract((p.y+.53*abs(p.x)-.83*clock)/1.42)-.5);
          mark=(1.-smoothstep(.045,.068,lane))*(1.-smoothstep(.59,.69,abs(p.x)))*step(0.,p.y)*step(p.y,reach);
        }else{
          float notch=abs(fract(spin/6.283)-.5);
          mark=(1.-smoothstep(.014,.042,notch))*stripe(d+.36,.16);
        }
        float detail=max(max(wave,mark),pulse*.84);
        alpha=max(alpha,max(.94*crown,.82*detail));
        alpha*=1.-smoothstep(.046,.10,d);
        gl_FragColor=vec4(mix(ink,ivory,max(stripe(d,.005),detail*.66)),alpha);
        #include <colorspace_fragment>
      }
    `}),n=ya(i,new Ze(11,16).rotateX(-no/2).translate(0,0,2),e);return n.renderOrder=3,(s,r)=>{let o=s?.threat;n.visible=!!o,o&&(n.position.set(o.start.x,.074,o.start.z),n.rotation.y=o.aim,t.radius.value=o.radius,t.reach.value=o.length,t.phase.value=Vh((r-o.began)/(o.at-o.began)),t.clock.value=r,t.state.value=s.parry?2:r>=o.gold?1:0)}}function Xd(i,t){let e=[],n=[];for(let r=0;r<=46;r++){let o=r/46,a=(o-.5)*3.92,l=Ii(o*no);for(let f of[t,t-i*l])e.push(Ii(a)*f,.18*Ii(2*a),eo(a)*f);let c=r*2;r&&n.push(c-2,c-1,c,c,c-1,c+1)}let s=new xe;return s.setAttribute("position",new te(e,3)),s.setIndex(n),s}function pm(i){let t=Wd(i),e=Sv(t),n=[1,-1].map(g=>{let x=Wd(t),m=Wd(x),u=ya(m,Xd(.34,1),kh(16765274)),M=ya(m,Xd(.064,1.008),kh(16776683)),w=ya(m,Xd(.031,1.09),kh(16770965));return{side:g,pivot:x,arc:m,band:u,core:M,fine:w}}),s=ya(t,new Jn(.959,1,80).rotateX(-no/2),kh(16773038)),r=ya(t,new De(.51),new $n({color:8385791,emissive:1410518,roughness:.2})),o=new qe(new De,new ve,224);o.instanceMatrix.setUsage(Es),o.frustumCulled=!1,t.add(o);let a=new Xe,l=new jt;function c(g,x,m,u,M,w,b,y,C=0){a.position.set(g,x,m),a.scale.set(u,M,w),a.rotation.set(0,C,b,"YXZ"),a.updateMatrix(),o.setMatrixAt(o.count,a.matrix),o.setColorAt(o.count++,l.setHex(y))}function f(g,x,m,u,M){c(g,x,m,.15*u,u,.15*u,0,M),c(g,x,m,.73*u,.12*u,.12*u,0,16776418),c(g,x,m,.12*u,.12*u,.73*u,0,16776418)}function p(g,x,m,u,M){if(!(x<0||x>=1))for(let w=0;w<m;w++){let b=2.4*w,y=.13+(w%6*.45+.51)*x,C=g.x+eo(b)*y,E=g.z+Ii(b)*y,P=M+x*(1.4+.53*(w%5))-x*x*1.62,v=(.07+.031*(w%4))*(1-x*x);w%3===0?f(C,P,E,v*1.8,u):c(C,P,E,v*.39,v*1.7,v*.32,b+x*5,w%2?u:16776161)}}function d(g,x){if(x<0||x>=1)return;let m=g.to.x-g.from.x,u=g.to.z-g.from.z,M=Math.atan2(m,u),w=Math.hypot(m,u);for(let b=-2;b<=2;b++){let y=Vh((1-x)*1.4)*Vh(g.progress*2.2),C=.46+.16*x-.034*Math.abs(b),E=Ii(x*no+b)*.33;c(g.from.x+m*C+E*eo(M),.83+.26*b,g.from.z+u*C-E*Ii(M),.063*y,.054*y,w*.54*y,0,b===0?16776418:7864314,M)}p(g.from,x,11,7405557,.28)}function h({attack:g,counter:x},m){if(m<0||m>=1)return;let{start:u,end:M,length:w,aim:b}=g,y=Ii(Math.sqrt(m)*no),C=w?1.95:g.radius;s.visible=!0,s.material.color.setHex(x?9175030:16771489),s.position.set(u.x,.13,u.z),s.scale.setScalar(.26+m*C),s.material.opacity=1-m*m;for(let E=0;E<24;E++){let P=E/24,v=P*bv,_=(E%2?1:-1)*(.74+.16*Ii(E*8)),A=w?u.x+(M.x-u.x)*P+eo(b)*_:u.x+C*eo(v)*(.67+.32*m),S=w?u.z+(M.z-u.z)*P-Ii(b)*_:u.z+C*Ii(v)*(.67+.32*m),L=y*(E%3===0?.64:.37),D=g.kind==="ring"&&!x?16759370:6610175;c(A,L*.8,S,.29*L,L,.3*L,.28*eo(v),E%2?16774617:D,v)}}return function(x){if(t.visible=!!x&&(!!x.battle||x.now-x.defeat?.time<.92),!t.visible)return;let{battle:m,cut:u,dash:M,impact:w,defeat:b,now:y}=x;e(m,y),s.visible=!1,r.visible=!1,o.count=0;let C=m?.threat;if(C?.kind==="pool"){let P=Vh(1-(C.at-y)/.75);r.position.set(C.start.x,.46+3.22*(1-P*P),C.start.z),r.rotation.y=y*2,r.scale.set(.8,1.32,.8),r.visible=!0;for(let v=0;v<5;v++)f(C.start.x+.54*Ii(v*3+y),r.position.y+v*.23,C.start.z+.54*eo(v*3+y),.12,9108223)}w&&h(w,(y-w.time)/.61),M&&d(M,(y-M.time)/.62);let E=u?(y-u.time)/(u.until-u.time):2;for(let{side:P,pivot:v,arc:_,band:A,core:S,fine:L}of n){if(v.visible=E>=0&&E<1&&(P===1||u.kind!=="normal"),!v.visible)continue;let D=u.to.x-u.from.x,R=u.to.z-u.from.z,T=Math.min(2.34,Math.max(1.3,Math.hypot(D,R)*.78)),N=u.kind==="counter"?2617316:u.kind==="skill"?16752924:16770731;v.position.set(u.to.x-D*.27,1.03,u.to.z-R*.27),v.rotation.y=Math.atan2(D,R),_.rotation.set(.16,P*(E-.46)*2.26,P*(P===1?.42:.61),"ZXY"),_.scale.setScalar(T*(.74+.35*Ii(no*E))),A.material.color.setHex(N),L.material.color.setHex(N),S.material.opacity=1-E*E,A.material.opacity=.78*(1-E*E),L.material.opacity=1-E,P===1&&p(u.to,E,14,N,1.09)}b&&p(b.at,(y-b.time)/.87,32,16766028,.46),o.visible=o.count>0,o.visible&&(o.instanceMatrix.needsUpdate=!0,o.instanceColor.needsUpdate=!0)}}var qd=new Map,Zd="#edaa46",gm="#fff1aa",wv="#224375",Yd="#1b2a54";function mm(i,t){let e=document.createElement("canvas");return e.width=i,e.height=t,e.getContext("2d")}function Hc(i,t,e,n){i.fillStyle=gm,i.beginPath();for(let s=0;s<8;s++){let r=s*Math.PI/4,o=s%2?n*.29:n;i.lineTo(t+o*Math.sin(r),e-o*Math.cos(r)*1.25)}i.fill()}function Tv(i){let t=(n,s)=>{i.fillStyle=n,i.fill(new Path2D(s))},e=i.createLinearGradient(0,0,194,10);[Yd,"#2966a2",wv,"#447abe",Yd].forEach((n,s)=>e.addColorStop(s/4,n)),t(Zd,"M0 0H192V230L96 302 0 230Z"),t(e,"M5 0H187V226L96 292 5 226Z"),i.strokeStyle=gm,i.lineWidth=2,i.stroke(new Path2D("M14 0V219L96 279 178 219V0 M5 14H187"));for(let n of[1,-1])i.save(),i.translate(96,0),i.scale(n,1),t("#f2f9ff","M-1 111L21 109 61 77 57 131 74 149 55 148 67 170 36 164 43 177 22 188 12 205 -1 215Z"),t(Zd,"M35 112L52 94 48 124Z"),t("#6cb8da","M-1 106L18 107 39 133 16 150 -1 180Z"),t(Yd,"M16 150L44 143 35 155 23 157Z M-1 195L10 195 -1 206Z"),i.restore();Hc(i,96,61,24),Hc(i,96,126,12),Hc(i,96,245,13);for(let n of[35,157])for(let s of[49,203])Hc(i,n,s,6)}function Av(i){let t=e=>24+110*Math.sin(e*Math.PI/960);i.lineWidth=6,i.strokeStyle="#885337",i.beginPath();for(let e=0;e<=960;e+=4)i.lineTo(e,t(e));i.stroke();for(let e=0;e<13;e++){let n=48+72*e;i.save(),i.translate(n,t(n)),i.rotate(Math.atan(.36*Math.cos(n*Math.PI/960))),i.fillStyle=Zd,i.beginPath(),i.moveTo(-31,0),i.lineTo(31,0),i.lineTo(0,90),i.fill(),i.fillStyle=["#227885","#c45344","#3867a1"][e%3],i.beginPath(),i.moveTo(-27,4),i.lineTo(27,4),i.lineTo(0,79),i.fill(),Hc(i,0,27,12),i.restore()}}function xm(i){if(!qd.has(i)){let t=i==="wolf",e=t?mm(192,304):mm(960,232);t?Tv(e):Av(e),qd.set(i,e.canvas)}return qd.get(i)}var Xc=3.35,ym=12219965,Wc=15971917,Gh=1979985,Jd=3168132;function _m(i,t,e){let n=new Sn(xm(i));n.colorSpace=Be;let s=new $n({map:n,side:ye,alphaTest:.45,roughness:.82}),r=new Ze(t,e,i==="wolf"?9:40,12),o=new oe(r,s);o.castShadow=!0;let{position:a,uv:l}=r.attributes;return o.userData.ripple=(c,f)=>{for(let p=0;p<l.count;p++){let d=l.getX(p),h=1-l.getY(p),g=Math.sin(d*t*3.8+f+c*2.2+h*3.3),x=i==="wolf"?h*(.12*g+.21+.06*Math.sin(c)):Math.sin(d*Math.PI)*(.12+.13*g*h);a.setZ(p,x)}a.needsUpdate=!0,r.computeVertexNormals()},o}function Ev(){let i=document.createElement("canvas");i.width=i.height=128;let t=i.getContext("2d"),e=t.createRadialGradient(64,64,0,64,64,64);e.addColorStop(0,"#fffce5"),e.addColorStop(.24,"#ffcb61ac"),e.addColorStop(1,"#ff873000"),t.fillStyle=e,t.fillRect(0,0,128,128);let n=new Sn(i);return n.colorSpace=Be,n}function vm(i){let t=Ev(),e=new gn({map:t,blending:wn,transparent:!0,depthWrite:!1}),n=new ve({map:t,blending:wn,transparent:!0,depthWrite:!1}),s=new oe(new Te(.19,.15,.5,6),new ve({color:16772231})),r=new oe(new Ze(4.5,4.5),n);r.raycast=()=>{},r.rotation.x=-Math.PI/2,r.position.y=.043;let o=_m("bunting",Xc*2,1.56);o.raycast=()=>{},o.position.set(Xc,3.49,0);let a=[-1,1].map(f=>{let p=new le,d=i("patrol-lamp",({add:u,box:M,oval:w,cone:b})=>{let y=(C,E,P,v,_=E)=>u(new Te(E,_,P,8),C,0,v,0);y(13151621,.44,.22,.11,.52),y(Gh,.34,.51,.47,.38),y(Wc,.35,.07,.73),y(Jd,.2,.24,.89,.35),y(Gh,.093,2.59,2.26,.126);for(let C of[1.04,1.31,3.32,3.54])y(Wc,.151,.079,C);y(Jd,.31,.24,3.7,.114),y(Wc,.34,.08,3.84);for(let C=0;C<6;C++){let E=C*Math.PI/3;M(Gh,.19*Math.sin(E),4.12,.19*Math.cos(E),.033,.54,.033)}y(ym,.36,.045,4.4),b(Jd,0,4.64,0,.37,.48),w(Wc,0,4.9,0,.072,.13,.072)}),h=i("patrol-beam",({box:u,oval:M})=>{u(Gh,.62,3.46,0,1.5,.077,.072),M(Wc,1.36,3.46,0,.093,.094,.093),u(ym,.3,3.24,0,.74,.05,.05,.65)});h.scale.x=f;let g=_m("wolf",1.05,1.77);g.position.set(f*.723,2.56,.1);let x=s.clone();x.position.y=4.12;let m=new bn(e);return m.raycast=()=>{},m.position.set(0,4.11,.21),m.scale.setScalar(2.2),p.add(d,x,m,r.clone(),h,g),f<0&&p.add(o),{lamp:p,flag:g,cross:h}});function l(f,p){let{lamp:d,flag:h,cross:g}=a[f];return h.visible=g.visible=p>=2,o.visible=p>=3,d}function c(f,p){let d=.96+.04*Math.sin(3.4*f);e.opacity=(.36+.6*p)*d,n.opacity=(.04+.59*p)*d;for(let[h,{flag:g}]of a.entries())g.visible&&g.userData.ripple(f,h*1.6);o.visible&&o.userData.ripple(f,0)}return{place:l,animate:c}}var Mm={farm:{name:"\u661F\u843D\u6CB3\u6E7E",species:["\u6EAA\u7EB9\u9CAB","\u67AB\u9526\u9CA4"],speed:1.02,gift:"\u9C9C\u9C7C \xD71 \xB7 \u5C0F\u9EA6\u79CD\u5B50 \xD72"},lake:{name:"\u955C\u6708\u6E56\u5FC3",species:["\u6708\u955C\u9CDF","\u661F\u5C3E\u9C9F"],speed:1.12,gift:"\u9C9C\u9C7C \xD71 \xB7 \u661F\u6676 \xD71"},coast:{name:"\u98CE\u5E06\u6E2F\u6E7E",species:["\u9752\u5E06\u9CAD","\u73CA\u745A\u9CB7"],speed:1.22,gift:"\u9C9C\u9C7C \xD72"}},Cv=Object.keys(Mm),mw=Cv.flatMap(i=>Mm[i].species),bm=[["#679e81","#d88a3d","#214d51",13,16],["#f4dfab","#d73c27","#fb9a32",32,33],["#62b7cc","#426dbb","#c45480",27,24],["#535ca0","#3cb9da","#ffe794",65,59],["#3d93b1","#23867b","#123773",21,27],["#ef836b","#b3425f","#ffd15c",41,37]];var Sm=[{name:"\u6F6E\u6C50\u9C7C\u644A",cost:{coin:80,wood:4,fish:3}},{name:"\u6F6E\u6C50\u9C7C\u5E02",cost:{coin:160,stone:4,wood:6,fish:4,crystal:2}}],Rv=1.02;var Iv=12,Pv=5;function Lv(i){let t=Math.abs(i.p-i.goal);return t<=Pv?2:t<=Iv?1:0}function wm(i){let t=f=>Math.max(0,Math.min(1,f)),e=f=>{let p=t(f);return p*p*(3-2*p)},n=i.t/Rv,s=i.flight,r=e(n/.29)*(1-e((n-.29)/.25)),o=e(s/.36)*(1-.58*e((s-.6)/.4)),a=i.stage==="wait"&&Lv(i)?.5+.5*Math.sin(i.t*17):0,l=.34+1.46*r+o*.91-.088*a+.046*Math.sin(3*i.t),c=e((n-.47)/.53);return{pitch:l,wind:r,back:o,tug:a,launch:c,flight:s,lean:.085-.19*r-.22*o+.15*Math.sin(Math.PI*c)}}var{sin:_a,cos:Dv,PI:Wh}=Math,Hh=()=>new $,$d=(i,t,e)=>i+(t-i)*e;function Tm(i,t){return t("tide"+i,({box:e,oval:n,add:s,cone:r})=>{e(10639920,0,.16,0,3.91,.32,2.27);for(let c of[-1.7,1.7])for(let f of[-.85,.85]){e(2245714,c,1.4,f,.137,2.8,.137);for(let p of[.45,2.27])e(16167763,c,p,f,.2,.1,.2)}for(let c=-5;c<=5;c++){let f=c%2===0?2463118:16771770;s(new ke(.387,.115,2.81),f,c*.38,2.67,0,.19),e(f,c*.38,2.29,1.36,.383,.34,.096),n(f,c*.38,2.12,1.36,.19,.121,.049)}e(10639920,0,.66,.66,3.55,.69,.9);for(let c=-4;c<=4;c++)e(c%2?13140547:13138233,c*.38,.66,1.12,.368,.6,.06);e(16167763,0,.99,1.12,3.57,.076,.13);for(let c of[-.98,.05,.98]){e(15201272,c,1.04,.68,.9,.1,.83);for(let f=0;f<3;f++)n(c<0?7517411:c===.05?16029037:9427894,c,1.126,.42+.256*f,.324,.095,.103)}for(let c of[-1,1])e(2245714,c*1.6,1.99,1.23,.035,.67,.035),n(16750657,c*1.6,1.79,1.23,.16,.234,.159),e(16167763,c*1.6,1.79,1.23,.33,.059,.31);if(i>=2){e(2245714,0,2.96,0,2.18,.61,.18),n(16767590,0,3.01,.11,.47,.228,.061),r(16762200,-.43,3.03,.115,.23,.3,0,0,-Wh/2),n(2245714,.29,3.06,.173,.046,.046,.016);for(let c of[-1,1])for(let f=0;f<3;f++){let p=.6-f*.72;s(new Te(.37,.33,.65,12),10639920,c*2.06,.325,p);for(let d of[.17,.53])s(new Te(.378,.377,.049,12),2245714,c*2.06,d,p);n(7985129,c*2.06,.65,p,.322,.05,.322)}}})}function Am(i,t){let e=new le;e.visible=!1,i.add(e);let n=t("line-float",({oval:x,box:m})=>{m(4597789,0,.13,0,.025,.55,.025),x(16774872,0,.045,0,.115,.144,.115),x(15943970,0,.135,0,.108,.102,.108),x(16762691,0,.395,0,.038,.07,.038)}),s=bm.map(([x,m,u],M)=>{let w=t("caught-"+M,({oval:b,cone:y})=>{let C=[.17,.183,.134,.119,.13,.19][M];b(x,0,0,0,.116,C,.4),b(16772287,0,-C*.42,.01,.111,C*.68,.34);for(let E of[-1,1]){y(m,0,E*.079,-.438,.109,.31,Wh/2-E*.46),b(1647666,E*.083,.033,.266,.039,.04,.04),b(16447455,E*.107,.05,.273,.012,.016,.011),b(m,E*.107,-.03,-.02,.028,.064,.137,-.42);for(let P=0;P<4;P++)b(u,E*.103,.052,.127-P*.08,.016,.031,.024)}b(m,0,C*.91,0,.03,.075,.17)});return e.add(w),w}),r=new Float32Array(87),o=new xe;o.setAttribute("position",new We(r,3).setUsage(Es));let a=new Ya(o,new Uo({color:16776169,transparent:!0,opacity:.93}));a.frustumCulled=!1,e.add(n,a);let l=[0,1,2].map(()=>{let x=new oe(new Jn(.952,1,48).rotateX(-Wh/2),new ve({transparent:!0,depthWrite:!1,color:14942207,side:ye}));return e.add(x),x}),c=new qe(new De(.043),new ve({color:14090239}),24);c.frustumCulled=!1,e.add(c);let f=new ge,p=Hh(),d=Hh(),h=Hh(),g=Hh();return(x,m,u)=>{if(e.visible=!!x,!x)return;let{launch:M,flight:w,tug:b}=m,{x:y,z:C}=u.root.position,E=x.scene==="farm"?1:0,P=E?0:-1,v=E?5.67:5.23;h.set(y+E*v,Vi,C+P*v),u.rodTip(p);let _=3.02*4*w*(1-w),A=_a(x.t*3)*.073;d.copy(p),d.y-=.54,d.lerp(h,M),d.y+=1.32*4*M*(1-M),d.y+=M*(.048*_a(x.t*4.7)-.19*b),d.x+=A*P*M,d.z+=A*E*M,g.set(y+E*1.21,1.26,C+P*1.21),d.lerp(g,w),d.y+=_,n.position.copy(d),n.visible=!x.result?.quality||!w,n.rotation.z=.23*_a(x.t*4)+.62*b;for(let[L,D]of s.entries())D.visible=L===x.result?.i&&w>0,D.visible&&(D.position.copy(d),D.rotation.set(-1.18+w*.39,u.root.rotation.y+Wh+.28*_a(w*15),.6*_a(17*w),"YXZ"),D.scale.setScalar(.95+Math.min(x.result.cm,85)*.005));for(let L=0;L<=28;L++){let D=L/28,R=D*(1-D)*4*(.23+.44*(1-M))*(1-w);o.attributes.position.setXYZ(L,$d(p.x,d.x,D),$d(p.y,d.y,D)-R,$d(p.z,d.z,D))}o.attributes.position.needsUpdate=!0;for(let[L,D]of l.entries()){let R=(x.t*.79+L/3)%1;D.visible=M===1&&w<.64,D.position.set(h.x,Vi+.073,h.z),D.scale.setScalar(.14+R*(1.1+b*.28)+w*1.4),D.material.opacity=(1-R)*.87*(1-w)}let S=w>0?w*1.45:(x.t-1.015)*1.95;if(c.visible=S>0&&S<1,c.visible){for(let L=0;L<24;L++){let D=L*2.4,R=(.56+.24*(L%4))*S,T=(.46+.16*(L%5))*4*S*(1-S);f.makeScale(1-S,1.74*(1-S),1-S),f.setPosition(h.x+R*_a(D),Vi+T,h.z+R*Dv(D)),c.setMatrixAt(L,f)}c.instanceMatrix.needsUpdate=!0}}}var{sin:gi,cos:Pi,PI:Em}=Math,va=Em*2,jd=new Map,Uv=new nn({vertexColors:!0,side:ye}),Kd=Array.from({length:256},(i,t)=>new jt().setRGB(t/255,0,0,Be).r);function Nv(i,t,e){let n=[],s=[],r=[],o=7919,a=()=>(o=Math.imul(1664525,o)+1013904223>>>0)/4294967296,l=P=>P[Math.floor(a()*P.length)];function c(P,v,_,A,S=1){return s.push(Kd[A>>16&255]*S,Kd[A>>8&255]*S,Kd[A&255]*S),n.push(P,v,_)/3-1}function f(P,v,_,A){r.push(P,v,A,v,_,A)}function p(P,v,_,A=7){let S=n.length/3;for(let[L,D,R,T,N=0,z=0]of _)for(let O=0;O<A;O++){let k=O*va/A,J=c(P+N+D*gi(k),L,v+z+R*Pi(k),T,.96-.1*gi(k));if(J-S>=A){let lt=O===A-1?J+1-A:J+1;f(J-A,lt-A,lt,J)}}}function d(P,v,_,A,S,L,D,R=5){p(P,_,[[v-S,0,0,D],[v-S*.23,A,L,D],[v+S*.44,A*.82,L*.82,D],[v+S,0,0,D]],R)}function h(P,v,_,A,S,L,D,R,T,N,z=!1){let O=gi(A),k=Pi(A),J=z?10:5;for(let lt=0;lt<=J;lt++){let tt=lt/J,j=gi(Em*tt),ct=P+S*tt*O,nt=_+S*tt*k,F=v+L*tt+R*j,q=D*j*(z&&lt%2===0?.27:1),Z=lt<J*.4?T:N,X=c(ct-q*k,F-q*.23,nt+q*O,Z,.82);c(ct,F+q*.27,nt,Z,1.18),c(ct+q*k,F-q*.32,nt-q*O,Z,.93),lt&&(f(X-3,X,X+1,X-2),f(X-2,X+1,X+2,X-1))}}function g(P,v,_,A){for(let S=0;S<5;S++){let L=va*S/5,D=(N,z)=>c(P+A*N*gi(z),v+A*N*(.27-.52*Pi(z)),_+A*N*Pi(z),16775653),R=D(.1,L),T=D(1,L);f(R,D(.62,L-.61),D(.93,L-.33),T),f(R,T,D(.93,L+.33),D(.62,L+.61))}d(P,v+.014,_,A*.29,A*.28,A*.3,16762147)}let x=i==="grass",m=x?7646531:e?7357235:11760707,u=x?5539386:e?4467241:8274985,M=36,w=16;for(let P=0;P<=w;P++)for(let v=0;v<=M;v++){let _=v/M*2-1,A=P/w*2-1,S=_*(1.59-.115*Math.abs(A)**16),L=A*(1.14-.085*Math.abs(_)**22),D=Math.max(Math.abs(_),Math.abs(A)),R=(.5+.5*Pi(S*6.18))*(1-D**12),T=x?.011:.154+.073*R-.211*D**16+.021*a(),N=Ls[i]?.25*Math.max(0,Pi(S*6.18))*Math.max(0,-Pi(L*6.1)):0,z=c(S,T,L,D===1?u:m,.73+.28*R+.23*a()-N);v&&P&&f(z-M-2,z-1,z,z-M-1)}if(x){for(let P of[-1,1])for(let v of[-1,1])p(P*1.48,v,[[0,.083,.083,5780250],[.27,.085,.085,11696702],[.282,0,0,16763523]],5);for(let P=0;P<21;P++){let v=(a()-.5)*2.8,_=(a()-.5)*1.84;for(let A=0;A<5;A++)h(v,.01,_,A*2.51,.17,.07+.19*a(),.037,.048,3765555,10340921);P%5===0&&g(v,.174,_,.067)}}else{for(let P=0;P<38;P++){let v=(a()-.5)*2.9,_=(a()-.5)*1.99,A=.02+.045*a();d(v,.151+.061*(.5+.5*Pi(v*6.18)),_,A,.72*A,A*.86,a()<.76?u:e?9991264:14263405,4)}if(e)for(let P of[-1,1])for(let v=0;v<8;v++){let _=P*.51+.045*gi(v*1.7),A=.245*v-.84;d(_,.167,A,.067,.011,.164,7819844,6),v%3&&d(_+.017,.176,A,.014,.006,.059,12097921,5)}}function b(P,v){for(let _=-2;_<=2;_++){let A=P*.93+_*.144,S=v+.29*gi(_*2.4+P)+a()*.062,L=.044*_+.04*(a()-.5),D=.09*(a()-.5),R=.79+.21*a(),T=A+L,N=S+D,z=l([16768054,16760099,16768347]);p(A,S,[[.15,.032,.032,12878872],[R,.023,.023,16768598,L,D]],4);for(let O=0;O<3;O++)h(A+L*O*.22,.25+O*.16,S+D*O*.22,_+O*2.3,.251,.32,.069,.08,12882967,16767810);for(let O=0;O<7;O++){let k=_+O*2.4,J=.059*gi(k),lt=.059*Pi(k),tt=R+O*.047,j=T+L*.22*O,ct=N+D*.22*O;p(j,ct,[[tt-.084,0,0,13930509],[tt,.078,.078,z,J*.56,lt*.56],[tt+.1,0,0,16772225,J,lt]],5),O>=4&&h(j+J*.67,tt+.024,ct+lt*.67,k,.06,.185,.012,.024,z,16772502)}}}function y(P,v,_){let A=_?1:.69;p(P,v,[[.146,.13,.13,11812884],[.28,.185,.183,15884306],[.37,.212,.201,16741909],[.43,.187,.172,16749093],[.472,.078,.065,16759614],[.48,0,0,16761933]].map(([S,L,D,R])=>[.17+(S-.17)*A,L*A,D*A,R]),10);for(let S of[-1,1])for(let L=0;L<2;L++){let D=v+S*(.187+.014*L)*A,R=.17+(.122+.081*L)*A,T=P+.042*S*(L?1:-1);f(c(T-.067,R,D-.012*S,13059860),c(T,R+.013,D,14571796),c(T+.084,R,D-.022*S,13059860),c(T,R-.007,D,13059860))}for(let S=0;S<8;S++){let L=S*2.4+v,D=S<3?.21:.398;h(P,.17+.266*A,v,L,D*A,(S<3?.54:.24)*A,.139*A,.135*A,2451747,l([5483810,9881898,6862387]),!0)}}function C(P,v,_){for(let S=0;S<6;S++){let L=S*va/6+.21*P;h(P,.21,v,L,.43,.422+.065*gi(L*3),.19,.158,1662008,l([4433719,8374326,3707724]))}let A=.45*P+.27*v;for(let S=0;S<3;S++){let L=A+S*va/3,D=.32*gi(L),R=.32*Pi(L),T=P+D,N=v+R,z=.47+.05*gi(S*4.83+P);p(P,v,[[.21,.018,.018,4162599],[z+.17,.015,.015,5748277,D,R]],4);let O=_?l([15019060,16725298,14226725]):13888112,k=_?1:.71;p(T,N,[[z-.21*k,.025,.025,_?10031915:9678651],[z-.058*k,.145*k,.145*k,O],[z+.089*k,.17*k,.17*k,O],[z+.152*k,.103*k,.103*k,_?16738388:15596716],[z+.16*k,0,0,O]],8);for(let J=0;J<5;J++){let lt=J*va/5;if(h(T,z+.16*k,N,lt,.179*k,-.047*k,.054,.038,2980146,10212167),_)for(let[tt,j,ct]of[[lt,.045,.161],[lt+.49,-.054,.143]])d(T+ct*gi(tt),z+j,N+ct*Pi(tt),.013,.022,.014,16767593,3)}}for(let[S,L,D,R]of[[.12,.055,.766,.119],[-.191,-.06,.72,.098]])p(P,v,[[.215,.019,.019,2451242],[D,.013,.013,7253028,S,L]],4),g(P+S,D,v+L,R)}if(Ls[i]){let P=t>=Ls[i].time;for(let v=0;v<6;v++){let _=v%3-1+.048*gi(v*1.72),A=(v<3?-.515:.515)+.054*Pi(v*4.52);if(t)if(i==="wheat")b(_,A);else if(i==="carrot")y(_,A,P);else if(t===1)for(let S=0;S<5;S++)h(_,.19,A,v+S*2.4,.293,.293,.112,.13,2648115,7257646);else C(_,A,P);else for(let S=0;S<4;S++)h(_,.194,A,v+S*2.4,.194,.125+.104*a(),.09,.075,4686118,10475073)}}let E=new xe;return E.setAttribute("position",new te(n,3)),E.setAttribute("color",new te(s,3)),E.setIndex(r),E.computeVertexNormals(),E.computeBoundingSphere(),E}function Cm(i){let t=Ls[i.type]?Math.min(i.age,Ls[i.type].time):0,e=!!i.water,n=i.type+":"+t+":"+e;jd.has(n)||jd.set(n,Nv(i.type,t,e));let s=new oe(jd.get(n),Uv);return s.castShadow=s.receiveShadow=!0,s}var Qd;function Rm(){if(!Qd){let i=document.createElement("canvas");i.width=i.height=96;let t=i.getContext("2d");t.beginPath(),t.moveTo(48,8),t.bezierCurveTo(41,25,18,43,18,57),t.bezierCurveTo(18,97,78,97,78,57),t.bezierCurveTo(78,43,55,25,48,8);let e=t.createLinearGradient(36,20,48,90);e.addColorStop(0,"#5ff4ff"),e.addColorStop(.64,"#138bea"),e.addColorStop(1,"#77f7ff"),t.lineJoin="round",t.strokeStyle="#11527d",t.lineWidth=14,t.stroke(),t.strokeStyle="#f5ffff",t.lineWidth=8,t.stroke(),t.fillStyle=e,t.fill(),t.beginPath(),t.ellipse(36,50,5,10,.44,0,va),t.fillStyle="white",t.fill();let n=new Sn(i);n.colorSpace=Be,Qd=new gn({map:n,depthWrite:!1})}return new bn(Qd)}var{sin:Li,cos:ts,PI:tp,min:qh,max:Pm,hypot:Fv}=Math,bw=2*tp,Xh=i=>Pm(0,qh(1,i)),qc=i=>4*i*(1-i),Im=[16759346,16772493,16765530],Bv=[13233490,8833090,5281087],Ov=[7751467,9852718,14391639],zv=[8493484,13688289,5400710],kv=[15243072,16767626,10771498];function Lm(i){let t=new le;t.name="Farm action effects",t.visible=!1,i.add(t);let e=new ve,n=new nn,s=new ve({transparent:!0,opacity:.92,depthWrite:!1,side:ye}),r=[];function o(S,L,D){let R=new qe(S,L,D);return R.instanceMatrix.setUsage(Es),R.frustumCulled=!1,R.count=0,r.push(R),t.add(R),R}let a=o(new Te(1,1,1,6,1,!0),e,240),l=o(new Mi(1,7,5),e,160),c=o(new Jn(.91,1,32).rotateX(-tp/2),s,20),f=o(new De,e,160),p=o(new Ss,n,160),d=o(new ke,n,125),h=new Xe,g=new jt,x=new $(0,1,0),m=new $,u=new $,M=new $,w=new $;function b(S,L){h.updateMatrix(),S.setMatrixAt(S.count,h.matrix),S.setColorAt(S.count++,g.setHex(L))}function y(S,L,D,R,T,N,z,O,k=0,J=0,lt=0){h.position.set(D,R,T),h.rotation.set(k,J,lt),h.scale.set(N,z,O),b(S,L)}function C(S,L,D,R){m.subVectors(L,S);let T=m.length();T<.001||(h.position.lerpVectors(S,L,.5),h.quaternion.setFromUnitVectors(x,m.multiplyScalar(1/T)),h.scale.set(D,T+D*.48,D),b(a,R))}function E(S,L,D,R,T=16773796){y(f,T,S,L,D,.23*R,R,.23*R),y(f,16776161,S,L,D,R*.78,.19*R,.2*R),y(f,16776161,S,L,D,.2*R,.19*R,R*.78)}function P(S,L,D,R){let T=S.x-w.x,N=S.z-w.z,z=Fv(T,N),O=.113+qh(.095,z*.014),k=Xh((z-1.1)/2.2),J=.13*Pm(0,w.y-S.y)+qh(1.85,.265*z*k),lt=Xh((L-.29)/O),tt=Xh((L-.76)/O);if(lt>tt){for(let ct=-1;ct<=1;ct++){let nt=D+.78+2.12*ct,F=ct?.32:.075,q=T+F*ts(nt),Z=N+F*Li(nt),X=J+(.017+.055*k)*ct,at=z>3?16:10;for(let Tt=0;Tt<=at;Tt++){let B=tt+(lt-tt)*Tt/at,Et=.016*Li(21*B-46*L+nt)*B;if(M.set(w.x+q*B+Et,w.y+(S.y+.037-w.y)*B+X*qc(B),w.z+Z*B),Tt){let Ct=ts(18*B-L*43+nt)>.64,Dt=(ct?.018:.038)*(1.1-.32*B+.08*R);C(u,M,Dt,Ct?14221311:ct<0?6023679:ct?9371638:2014447)}u.copy(M)}}for(let ct=0;ct<8;ct++){let nt=(L*4+ct*.127+D)%1;if(nt<tt||nt>lt)continue;let F=ct*2.4+D,q=.036+.021*ts(F),Z=w.y+(S.y-w.y)*nt+(J+.04+(.06+.09*k)*ts(F))*qc(nt);y(l,ct%2?15400959:5693439,w.x+nt*(T+.46*ts(F)),Z,w.z+nt*(N+.46*Li(F)),q,q*1.29,q)}}let j=Xh((L-.29-O)/(.71-O));if(!(!j||j===1)){for(let ct=0;ct<3;ct++){let nt=(j-.21*ct)/.58;if(nt<0||nt>1)continue;let F=.09+nt*.97;y(c,ct===1?3335666:14680063,S.x,S.y+.028+ct*.005,S.z,F,1,F*.86)}for(let ct=0;ct<19;ct++){let nt=(j-ct%5*.115)/.54;if(nt<0||nt>1)continue;let F=ct*2.4+D,q=(.69+.36*Li(ct*7))*(nt+.06),Z=S.x+ts(F)*q,X=S.z+Li(F)*q,at=S.y+.036+(.37+.21*Li(ct*1.3))*qc(nt),Tt=.055*(1-nt*nt);ct%6===0?E(Z,at,X,Tt*2.74,15073278):y(l,ct%2?4512255:12517375,Z,at,X,Tt,Tt*1.51,Tt,F*.2,0,-.6*ts(F))}}}function v(S,L,D){for(let R=0;R<15;R++){let T=(D-.23-R*.013)/.39;if(T<0||T>1)continue;let N=R*2.4,z=.25+.75*(R%5)/4,O=S.x+(L.x+1.24*z*ts(N)-S.x)*T,k=S.z+(L.z+z*.86*Li(N)-S.z)*T,J=(S.y+1.04)*(1-T)+L.y*T+(.44+.13*Li(R))*qc(T);y(p,Im[R%3],O,J,k,.045,.085,.044,N+T*8,2*N,N)}}function _(S,L,D,R,T){let N=S==="harvest",z=S==="wood",O=S==="stone",k=S==="seeds",J=k?9:N?25:20;for(let lt=0;lt<J;lt++){let tt=(D-.51-.022*(lt%5))/.4;if(tt<=0||tt>=1)continue;let j=lt*2.4+R,ct=(N?.33:.08)+(.78+.42*Li(j*6))*tt,nt=L.x+ct*ts(j),F=L.z+ct*.82*Li(j),q=N?1.1+Li(lt)*.48:k?.16:.54+.36*ts(2*lt),Z=L.y+.05+q*qc(tt)+(O||z?.52:N?.36:0)*(1-tt),X=(1-tt*tt)*(.08+.024*ts(j));if((O||N)&&lt%3===0)E(nt,Z,F,.29*Li(tp*tt),O?11533055:16768849);else if(N){let at=lt%2?Bv[lt%3]:T==="berry"?16734317:T==="carrot"?16751934:Im[lt%3];y(p,at,nt,Z,F,X*.73,X*1.57,X*.41,j+tt*6,j*.8,tt*4+lt)}else if(z)y(d,kv[lt%3],nt,Z,F,X,X*2.7,X*.62,j+tt*9,j,tt*8);else{let at=X*(k?.5:1.22);y(p,O?zv[lt%3]:Ov[lt%3],nt,Z,F,at,at*.88,at*.75,j+tt*8,j*.8,tt*5)}}}let A=!1;return function(L,D){if(t.visible=!!L,!L){A=!1;return}let{kind:R,targets:T,origin:N,progress:z,tier:O=0,crop:k}=L;for(let J of r)J.count=0;R==="water"?((z<=.76||!A)&&(D?w.copy(D):w.set(N.x,N.y+.96,N.z)),A=!0):A=!1;for(let J=0;J<qh(5,T.length);J++){let lt=T[J];R==="water"?P(lt,z,J*2.4,O):(R==="seeds"&&v(N,lt,z),_(R,lt,z,J*.77,k))}for(let J of r)J.visible=J.count>0,J.visible&&(J.instanceMatrix.needsUpdate=!0,J.instanceColor.needsUpdate=!0)}}var Yc=new $;function Di(i,t,e,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;Yc.copy(t),Yc[n]=0,Yc.normalize();let c=.5*o/(o+a),f=1-Yc.angleTo(i)/l;return Math.sign(Yc[e])===1?f*c:a/(o+a)+c+c*(1-f)}var Yh=class i extends ke{constructor(t=1,e=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new $,c=new $,f=new $(t,e,n).divideScalar(2).subScalar(r),p=this.attributes.position.array,d=this.attributes.normal.array,h=this.attributes.uv.array,g=p.length/6,x=new $,m=.5/o;for(let u=0,M=0;u<p.length;u+=3,M+=2)switch(l.fromArray(p,u),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),p[u+0]=f.x*Math.sign(l.x)+c.x*r,p[u+1]=f.y*Math.sign(l.y)+c.y*r,p[u+2]=f.z*Math.sign(l.z)+c.z*r,d[u+0]=c.x,d[u+1]=c.y,d[u+2]=c.z,Math.floor(u/g)){case 0:x.set(1,0,0),h[M+0]=Di(x,c,"z","y",r,n),h[M+1]=1-Di(x,c,"y","z",r,e);break;case 1:x.set(-1,0,0),h[M+0]=1-Di(x,c,"z","y",r,n),h[M+1]=1-Di(x,c,"y","z",r,e);break;case 2:x.set(0,1,0),h[M+0]=1-Di(x,c,"x","z",r,t),h[M+1]=Di(x,c,"z","x",r,n);break;case 3:x.set(0,-1,0),h[M+0]=1-Di(x,c,"x","z",r,t),h[M+1]=1-Di(x,c,"z","x",r,n);break;case 4:x.set(0,0,1),h[M+0]=1-Di(x,c,"x","y",r,t),h[M+1]=1-Di(x,c,"y","x",r,e);break;case 5:x.set(0,0,-1),h[M+0]=Di(x,c,"x","y",r,t),h[M+1]=1-Di(x,c,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};var pn=(i,t,e)=>Math.max(t,Math.min(e,i)),Zh=Math.PI*2,Vv=new $n({vertexColors:!0,roughness:.87,side:ye}),Dm=new ve({visible:!1}),ep=new Map;function ri(i,t){if(!ep.has(i)){let e=[],n=(l,c,f,p,d,h=0,g=0,x=0)=>{l.index&&(l=l.toNonIndexed()),l.deleteAttribute("uv");let m=new jt(c),u=new Float32Array(l.attributes.position.count*3);for(let M=0;M<u.length;M+=3)m.toArray(u,M);l.setAttribute("color",new We(u,3)),e.push(l.rotateX(h).rotateY(g).rotateZ(x).translate(f,p,d))};t({box:(l,c,f,p,d,h,g,x=0)=>n(new ke(d,h,g),l,c,f,p,0,0,x),add:n,oval:(l,c,f,p,d,h,g,x=0,m=0,u=0)=>n(new Mi(1,7,5).scale(d,h,g),l,c,f,p,x,m,u),cone:(l,c,f,p,d,h,g=0,x=0,m=0)=>n(new ja(d,h,7),l,c,f,p,g,x,m)});let a=new oe(vh(e),Vv);a.receiveShadow=a.castShadow=!0,ep.set(i,a)}return ep.get(i).clone()}function Gv(){let i=new le,t=ri("dais",({add:n})=>{let s=(r,o,a,l)=>n(new Te(r,r+.035,o,16),l,0,a,0);s(1.21,.13,.067,3887982),s(1.15,.08,.17,14986327),s(.97,.17,.29,15391405),s(.76,.12,.41,1323621),s(.41,.51,.73,2714507),s(.56,.08,1,15250013),s(.72,.07,1.08,16764792)}),e=ri("armillary",({add:n,oval:s})=>{for(let r=0;r<3;r++)n(new Je(.8+r*.13,.032,6,48),r===1?16165680:16768136,0,0,0,.62*r,-r*.72,r);for(let r=0;r<8;r++)s(16768902,1.06*Math.sin(r*Zh/8),1.06*Math.cos(r*Zh/8),0,.063,.063,.063);n(new De(.44).scale(.75,1.32,.75),5895918,0,0,0)});return e.position.y=2.17,i.add(t,e),i}function Hv(i){let t=new le,e=new ve({color:16768115,transparent:!0,depthWrite:!1,side:ye}),n=new oe(new Jn(.952,1,64),e);n.rotation.x=-Math.PI/2;let s=n.clone(),r=new qe(new De(.095),e,29);r.frustumCulled=!1;let o=new ge;return t.add(n,s,r),t.visible=!1,i.add(t),(a,l)=>{if(t.visible=l>=0&&l<1,!t.visible)return 0;let c=Math.sin(Math.PI*l)**.65;t.position.copy(a),t.position.y+=.054,e.opacity=c,n.scale.setScalar(.51+1.28*l),s.scale.setScalar(.42+.98*l);for(let f=0;f<r.count;f++){let p=f*2.4+l*Zh,d=(f/r.count+l)%1,h=.87+.42*Math.sin(f*10+d*3),g=.83*Math.sin(Math.PI*d);o.makeScale(g*.57,g*1.68,g*.57).setPosition(h*Math.sin(p),d*3.8,h*Math.cos(p)),r.setMatrixAt(f,o)}return r.instanceMatrix.needsUpdate=!0,Math.min(1,c*1.24)}}function Gs(i){return ri(i,({box:t,cone:e,oval:n,add:s})=>{if(i==="crown"){s(new Je(.316,.042,6,20),16762700,0,1.32,.53,Math.PI/2);for(let r=0;r<9;r++){let o=Zh*r/9,a=r===0?.295:.173,l=.306*Math.sin(o),c=.53+.306*Math.cos(o);s(new De(1).scale(.069,a,.066),r%2?5036794:16767589,l,1.34+a*.62,c,0,o,0)}for(let r of[-1,1])for(let o=0;o<3;o++)s(new De(1).scale(.088,.41-.06*o,.13),o===1?16186623:6940927,r*(.361+.06*o),1.13-.13*o,.11-.16*o,-.48,0,-r*.37)}else if(i==="site"){t(13545592,0,.04,0,4.9,.08,3.6);for(let r of[-1,1]){t(16768926,r*2.38,.11,0,.11,.17,3.6),t(16768926,0,.11,r*1.72,4.92,.17,.11);for(let o of[-1,1])t(8937779,r*2.4,.3,o*1.74,.19,.6,.19)}}else if(i==="chest"){s(new Yh(1.4,1,1,2,.16),11425321,0,.5,0);for(let r of[-.53,.53])t(14658630,r,.51,0,.14,1.02,1.01);t(7090976,0,.6,0,1.4,.1,1.01),t(16302406,0,.57,.54,.29,.3,.1)}else if(i==="stone")for(let r=-1;r<=1;r++)s(new Ss(r===0?.81:.65),8950435,r*.64,.3,Math.cos(r)*.14),s(new De(.62).scale(.43,1.45,.52),4969709,r*.37,.94-Math.abs(r)*.16,0,0,0,-r*.46);else if(i==="wood")for(let r=0;r<3;r++){let o=r===0?-.34:r===1?.34:0,a=r===2?.9:.315;s(new Te(.33,.32,1.8,9),8868919,o,a,0,Math.PI/2),s(new Te(.24,.25,1.82,9),15055993,o,a,0,Math.PI/2)}else if(i==="fish")n(16053485,0,.2,0,.22,.32,.22),n(16733510,0,.36,0,.23,.19,.23),t(5714474,0,.69,0,.04,.4,.04);else{t(7881250,0,1,0,.21,2,.22),t(12025666,0,1.62,0,1.65,.43,.26,.07),t(9724722,.1,1.12,0,1.3,.33,.26,-.06);for(let r of[1.64,1.11])n(15120484,0,r,.15,.049,.05,.05);e(14398317,0,2.1,0,.2,.24)}})}var np=new Map;function Wv(){let i=new Le,t=new $,e=new WeakSet;function n(r){r.traverse(({material:o})=>{if(!o||e.has(o))return;e.add(o);let a=o.onBeforeCompile.bind(o),l=o.customProgramCacheKey();o.onBeforeCompile=(c,f)=>{a(c,f),c.uniforms.playerWindow={value:i},c.fragmentShader=`uniform vec4 playerWindow;
`+c.fragmentShader.replace("#include <opaque_fragment>",`
          if(1./gl_FragCoord.w < playerWindow.w - .28){
            vec2 delta=(gl_FragCoord.xy-playerWindow.xy)/playerWindow.z;
            float distHero=length(vec2(delta.x*1.52,delta.y));
            float noise=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.0671,.00584))));
            if(distHero < .76+.27*noise) discard;
          }
          #include <opaque_fragment>`)},o.customProgramCacheKey=()=>l+"-sightline",o.needsUpdate=!0})}function s(r,o,a){if(r.updateMatrixWorld(),!a){i.set(0,0,1,-1);return}t.copy(a),t.y+=1.16,t.applyMatrix4(r.matrixWorldInverse);let l=-t.z;t.applyMatrix4(r.projectionMatrix),i.set((1+t.x)*.5*o.width,(1+t.y)*.5*o.height,.79*o.height*r.projectionMatrix.elements[5]/l,l)}return{attach:n,update:s}}function Xv(i){if(!np.has(i)){let e=document.createElement("canvas");e.width=384,e.height=112;let n=e.getContext("2d");n.font='bold 47px "Noto Sans CJK SC", sans-serif';let s=Math.min(370,n.measureText(i).width+62);n.fillStyle="rgba(20,50,44,.91)",n.strokeStyle="#efd08d",n.lineWidth=4,n.beginPath(),n.roundRect((384-s)/2,4,s,78,32),n.fill(),n.stroke(),n.fillStyle="#ffe6a8",n.textBaseline="middle",n.textAlign="center",n.fillText(i,192,44),n.beginPath(),n.moveTo(176,84),n.lineTo(192,104),n.lineTo(208,84),n.fill();let r=new Sn(e);r.colorSpace=Be,np.set(i,new gn({map:r,transparent:!0,depthWrite:!1}))}let t=new bn(np.get(i));return t.scale.set(3.55,1.04,1),t}function qv(i){let t=new Set,e=new Set;i.traverse(n=>{n.geometry&&e.add(n.geometry),n.material&&t.add(n.material)}),i.clear();for(let n of e)n.dispose();for(let n of t)n.map?.dispose(),n.uniforms?.image?.value?.dispose(),n.dispose()}window.createLake3=(i,t)=>{let e=new Kf({antialias:!0,alpha:!1,powerPreference:"high-performance"}),n=new mn(46,1,.1,500),s=new Xa;s.background=new jt(10282749),s.fog=new Wa(12183797,28,110);let r=new le,o=new le,a=C1();a.root.scale.setScalar(1.17),s.add(r,o,a.root);let l=new rc(16775399,2.1);l.position.set(-24,35,15);let c=e.getContext(),f=c.getExtension("WEBGL_debug_renderer_info"),p=f&&/swiftshader|llvmpipe/i.test(c.getParameter(f.UNMASKED_RENDERER_WEBGL));e.shadowMap.enabled=!0,e.shadowMap.type=ac,e.shadowMap.autoUpdate=!p,p&&a.root.traverse(vt=>vt.castShadow=!1),l.castShadow=!0,l.shadow.mapSize.setScalar(p?1024:2048),Object.assign(l.shadow.camera,{left:-29,right:29,bottom:-22,top:22,far:95}),l.shadow.bias=-28e-5,l.shadow.normalBias=.025;let d=new ic(15137279,16768428,1.65);l.layers.enable(1),d.layers.enable(1);let h=n1(e,p);s.add(l,d);let g=new oe(new Jn(.41,.5,40),new ve({color:16772489,side:ye}));g.rotation.x=-Math.PI/2,s.add(g);let x=new qe(new Mi(.075,6,4),new ve({color:16774061}),64);x.count=0,x.frustumCulled=!1,s.add(x);let m=Wv(),u=new ge,M=new oe(new Er(.4,28),new ve({transparent:!0,color:4144677,opacity:.22,depthWrite:!1}));M.rotation.x=-Math.PI/2,s.add(M);let w=new $,b=new $(0,0,1);function y(vt,Yt,Gt){T==="lake"&&Yt<-1.2||T==="forest"&&Gt<Hn.start||T==="bank"?(w.set(ot(Yt-.05,Gt)-ot(Yt+.05,Gt),.1,ot(Yt,Gt-.05)-ot(Yt,Gt+.05)).normalize(),vt.quaternion.setFromUnitVectors(b,w)):vt.rotation.set(-Math.PI/2,0,0)}let C,E,P,v,_,A,S=new jt(7375556),L=new jt(6642053),D=new jt(9150711),R,T,N,z,O,k,J=[],lt=[],tt=[],j,ct=[],nt,F,q=null,Z,X=[],at=[],Tt=[],B,Et=0,Ct=-10,Dt=Hv(s),Y=pm(s),Q=Am(s,ri),H=0,K=null,ht=null,mt=Lm(s),U=new $,I={wood:Gs("wood"),stone:Gs("stone")};for(let vt of Object.values(I))vt.visible=!1,vt.castShadow=!p,s.add(vt);let W=null;function it(vt,Yt){K??={distance:O,angle:z,rot:N};let Gt=Gi(Yt),Ot=Math.atan2(Gt.x-vt.center.x,Gt.z-vt.center.z),St=Math.atan2(Math.sin(Ot-N),Math.cos(Ot-N)),bt=St-Math.sign(St||1)*pn(Math.abs(St),1.1,Math.PI-1.1);W={start:O,angle:z,rot:N,turn:bt,t:0,target:(vt.elite?10.1:9.1)+Math.max(0,1-n.aspect)*9,tilt:.515}}function _t(vt){let Yt=vt===5?14.7:vt===3?11.2:8.3,Gt=vt>1?Math.max(0,Math.min(1.6/n.aspect,1.52)-1):0;W={start:O,angle:z,t:0,target:Yt*(1+Gt),tilt:vt>1?.435:.51}}let dt=new oc,Ht=new Qt,At=new Yn(new $(0,1,0),0),Rt=new $;function qt(){let vt=i.clientWidth,Yt=i.clientHeight;e.setPixelRatio(Math.min(p?1:1.6,devicePixelRatio,Math.sqrt((p?91e4:3e6)/(vt*Yt)))),e.setSize(vt,Yt,!1),n.aspect=vt/Yt,n.updateProjectionMatrix(),j&&(O=Math.max(O,ce()),W&&(W.target=Math.max(W.target,ce())))}function Lt(){W=null,H=0,K=null,N=0,z=T==="forest"?.41:T==="town"?.31:.255,O=T==="town"?21:16.8,T==="bank"&&(z=.216,O=17.94),T==="hall"&&(z=.235,O=13.6),j&&(O=3.82,z=.132,N=-.359)}function Wt(vt){vt&&!j?(j={rot:N,angle:z,distance:O},Lt(),a.root.rotation.y=0):!vt&&j&&({rot:N,angle:z,distance:O}=j,j=null,W=null),tt.forEach(({badge:Yt})=>Yt.visible=!vt)}let ce=()=>pn(.88/n.aspect,1.19,2.52);function ie(){if(!j)return;let vt=(W?.target??O)>3.14;W={start:O,angle:z,t:0,target:vt?ce():3.82,tilt:vt?.086:.132}}function Xt(vt){a.setOutfit(vt==="winter"?"winter":vt==="school")}function me(vt,Yt){if(k=vt,vt.charter&&!P&&(P=T1(s,ri)),Ct=-10,T!==vt.scene){qv(r),T=vt.scene,ct=[],R=T==="hall"?B1(r,ct,t,vt):p1(r,T,Is,t("sky.webp"),ct,h.uniforms),T!=="hall"&&h.bind(r),s.background.setHex(T==="hall"?16772309:10282749);for(let St of r.children)["grove","masonry"].includes(St.name)&&m.attach(St);q=null,Lt()}Xt(vt.outfit),J=[],lt=[],tt=[],X=[],at=[],Tt=[],B=null,o.clear();let Gt=[...ct],Ot=new Map;F=Z=C=null,E&&(E.course.visible=!1);for(let St of Yt){let[bt,Nt]=St.key.split(":"),pt=Number(Nt),Mt,kt="",zt=2.68,Bt=ir(St.x,T),Pt=sr(St.y,T),Jt;if(bt==="hall"){Mt=new le,kt="\u661F\u8F89\u5927\u5385",Bt=0,Pt=-14.6,zt=3.62;let Ft=ri("portal",({box:ae})=>ae(16777215,0,2.7,0,4.5,5.4,.2));Ft.castShadow=!1,Ft.material=Dm,Mt.add(Ft),Jt={x:0,z:-12}}else if(bt==="npc"){let Ft=na(Nt);Mt=Ft.root,kt=ia[Nt].name,zt=2.89,Jt={x:Bt,z:Pt,reach:1.74};let ae=M.clone();ae.position.y=.036,Mt.add(ae),p&&Mt.traverse(Ne=>Ne.castShadow=!1),Tt.push({npc:Ft,o:St,anchor:Jt})}else if(bt==="dial")Mt=Gv(),B=Mt.children[1],kt="\u661F\u76D8",zt=3.9,Pt=-8,Gt.push({x:Bt,z:Pt,r:1.54}),Jt={x:Bt,z:Pt+1.9};else if(bt==="crop"){if(Mt=Cm(vt.plots[pt]),Pt-=.75,b1(vt,pt)[1]==="water"){Jt={x:Bt+.67,z:Pt-1.39};let Ft=Rm();Mt.add(Ft),at.push({drop:Ft,index:pt,x:Bt,z:Pt})}else Jt={x:Bt,z:Pt,reach:1.45};vt.plots[pt].type!=="grass"&&X.push({x:Bt,z:Pt})}else if(bt==="home")Mt=Is("cottage"),Mt.scale.setScalar(1.55),Mt.rotation.y=.19,Bt=-12.7,Pt=-7.25,kt="\u56DE\u5BB6",zt=4.3,Gt.push({x:Bt,z:Pt,w:7.15,d:6.1}),Jt={x:Bt+.35,z:Pt+3.42};else if(bt==="lodge"||bt==="windmill"){_??=im(ri,p);let Ft=ih[bt];Bt=Ft.x,Pt=Ft.z,Mt=_[bt],kt=St.title,zt=bt==="lodge"?3.32:2.44,bt==="windmill"&&lt.push(Mt.getObjectByName("sails")),Gt.push(Ft),Jt=Ft.step,m.attach(Mt)}else if(bt==="pet"||bt==="mob"){let Ft=bt==="pet"?Nt==="hen"&&St.w<3?"chick":Nt:hm[pt][1];Mt=Ft==="owl"?_.foe:I1(Ft);let ae=bt==="mob"&&pt===zh;ae&&Mt.add(Gs("crown")),bt==="mob"&&(kt=um(pt).name,zt=ae?2.68:Ft==="owl"?2.75:Ft==="wolf"?2.22:1.76),Ft==="cat"&&(Bt=6.7,Pt=2.6),Jt={x:Bt,z:Pt,reach:bt==="mob"?2.2:1.18},J.push({m:Mt,mob:bt==="mob",i:pt,key:Ft,x:Bt,z:Pt,size:ae?1.29:1})}else if(bt==="watch")ht??=vm(ri),Mt=ht.place(pt,vt.patrolWins),Bt=pt?Xc:-Xc,Pt=-2.6,Gt.push({x:Bt,z:Pt,r:.76}),Jt={x:Bt,z:Pt+1.03};else if(bt==="beacon"){v??=$1(s,ri,M,p),Mt=v.place(vt,pt);let Ft=Fc[pt],ae=wh(vt,Ft);zt=ae?4:vt.beacons&Ft.bit?2.86:2.28,ae||(kt=Ft.name+(vt.daily.fires!==void 0&&!vt.mobHp[Ft.foe]?" \xB7 \u70B9\u706B":"")),Gt.push({x:Bt,z:Pt,r:1.19}),Jt={x:Bt,z:Pt+1.85}}else if(bt==="site"){let Ft=vt.plotsTown[pt];if(Ft){Mt=Is(Ft.type),Mt.scale.setScalar(1.1+.13*Ft.lv),kt=M1[Ft.type].name+" "+Ft.lv,zt=4.7;let ae=Mt.getObjectByName("sails");ae&&lt.push(ae)}else Mt=Gs("site"),kt="\uFF0B \u5EFA\u9020",zt=1.25;if(Pt-=.45,Ft){let ae=3.6*Mt.scale.x+.65;Gt.push({x:Bt,z:Pt,w:4.1*Mt.scale.x+.75,d:ae}),Jt={x:Bt,z:Pt+ae/2+.24}}}else if(bt==="shop")Mt=Is("market"),kt="\u5546\u5E97",Pt=-10,zt=3.7,T==="town"&&(Bt=-10.4,Pt=-10.6),T==="coast"&&(Bt=-6.5,Pt=-6.3),Gt.push({x:Bt,z:Pt,w:4.8,d:3.86}),Jt={x:Bt,z:Pt+2.17};else if(bt==="bridge")Mt=Gs("sign"),Bt=15.18,Pt=Si.z-1.43,kt="\u98CE\u5E06\u6E2F",Jt={x:25.26,z:Si.z};else if(bt==="pass"){Mt=Gs("sign"),Bt=Hn.x+1.28,Pt=Hn.stop,kt=vt.daily.fires===7?"\u4E94\u5B54\u6865":"\u677E\u98CE\u9A7F",Jt={x:Hn.x,z:Pt};let Ft=ri("pass-through",({box:ae})=>ae(16777215,-1.28,-.78,4,2.98,3.8,.26));Ft.castShadow=!1,Ft.material=Dm,Mt.add(Ft)}else if(bt==="cargo"){let Ft=os(T);Mt=D1(),F=Mt,Bt=-17.25,Pt=-16.65,F.traverse(ae=>ae.layers.enable(1)),p&&Mt.traverse(ae=>ae.castShadow=!1),kt=vt.daily.shipped?"\u5DF2\u53D1\u8239":"\u4EA4\u8D27",zt=2.9,Jt={x:Ft.x,z:Ft.start-5.6}}else if(bt==="sign")Mt=Gs("sign"),Bt=10.2,Pt=-.8,kt="\u65C5\u884C",Gt.push({x:Bt,z:Pt,r:.48}),Jt={x:Bt,z:Pt+.87};else if(bt==="ferry")E??=fm(s,ri),Mt=E.boat,Bt=ks.x,Pt=ks.z,zt=2.45,Mt.traverse(Ft=>Ft.layers.enable(1)),kt="\u90AE\u821F",Jt={x:os("lake").x,z:Pt};else if(bt==="fair")Mt=P.place(vt),kt="\u706F\u5BB4",Bt=Us.x,Pt=Us.z,zt=4.02,Gt.push({x:Bt,z:Pt+.2,w:4.04,d:2.61}),Jt={x:Bt+1.06,z:Pt+2.14};else if(bt==="post"){let Ft=kd(vt);Mt=lm(Ft,ri),kt="\u90AE\u9A7F",Bt=4.74,Pt=-9.55,zt=Ft===3?4.61:3.68,Gt.push({x:Bt,z:Pt,w:2.42,d:1.58}),Jt={x:Bt,z:Pt+1.35}}else if(bt==="bell")C=cm(!!vt.belfry,ri),Mt=C.root,Bt=sh.x,Pt=sh.z,kt="\u98CE\u94C3\u5CAC",zt=vt.belfry?4.78:2.99,Gt.push(sh),Jt=o1;else if(bt==="booth")Mt=Tm(vt.fishery,ri),kt=Sm[vt.fishery-1].name,Bt=7.9,Pt=-6.32,zt=3.72,Jt={x:Bt,z:Pt+2.2},Gt.push({x:Bt,z:Pt,w:5.4,d:3.49});else if(bt==="fish")if(Mt=Gs("fish"),kt="\u9493\u9C7C",zt=1.6,T==="farm")Bt=17.8,Jt={x:15.45,z:Pt};else if(T==="lake"){let Ft=os(T);Bt=Ft.x,Pt=Ft.end-1.2,Jt={x:Bt,z:Ft.end+.54}}else Pt=Or(T,Bt)-.64,Jt={x:Bt,z:Pt+1.94};else if(["wood","stone","chest"].includes(bt)&&!vt.daily[St.key]){Mt=Gs(bt),Bt=ir(St.ax),Pt=sr(St.ay);let Ft=bt==="stone"?1.4:1.11;Gt.push({x:Bt,z:Pt,r:Ft}),Jt={x:Bt,z:Pt,tolerance:2.4},bt==="chest"&&(kt="\u63A2\u7D22",zt=1.7)}if(!Mt)continue;Ot.set(St,Jt||{x:Bt,z:Pt}),["home","shop","site","cargo","booth","bell","beacon"].includes(bt)&&m.attach(Mt);let Me=T==="lake"||T==="bank"||bt==="pass"?ot(Bt,Pt):0;if(Mt.position.set(Bt,Me,Pt),zt+=Me,Mt.userData.key=St.key,o.add(Mt),kt){let Ft=Xv(kt);Ft.position.set(Bt,zt,Pt+(bt==="home"||bt==="windmill"||bt==="lodge"?2.85:.2)),Ft.userData.key=St.key,bt==="cargo"&&(Z=Ft,Ft.position.set(-14.52,zt,-14.6)),(bt==="bridge"||bt==="hall"||bt==="pass")&&(Ft.material.depthTest=!1,Ft.renderOrder=4),bt==="npc"&&(Tt.at(-1).badge=Ft),o.add(Ft),tt.push({badge:Ft,h:zt})}}nt=a1(T,Gt,Ot),o.updateMatrixWorld(),e.shadowMap.needsUpdate=!0}function ot(vt,Yt){return T==="farm"&&X.some(Gt=>Math.abs(vt-Gt.x)<1.53&&Math.abs(Yt-Gt.z)<1.08)?.212:rh(T,{x:vt,z:Yt})}function G(vt,Yt,Gt,Ot){if(g.visible=!!Gt,x.count=0,!Gt)return;let St=ir(Gt.x,T),bt=sr(Gt.y,T);g.position.set(St,ot(St,bt)+.066,bt),y(g,St,bt);let Nt=.43+Ot*1.6%.72;for(let pt of Gt.points){let Mt=pt.x-vt,kt=pt.z-Yt,zt=Math.hypot(Mt,kt);for(;Nt<zt&&x.count<64;Nt+=.72){let Bt=vt+Mt*Nt/zt,Pt=Yt+kt*Nt/zt;x.setMatrixAt(x.count++,u.makeTranslation(Bt,ot(Bt,Pt)+.16,Pt))}Nt-=zt,vt=pt.x,Yt=pt.z}x.instanceMatrix.needsUpdate=!0}function st(vt,Yt,Gt,Ot,St,bt=null,Nt=null,pt=null,Mt=null,kt=null){let zt=Nt?.battle,Bt=T==="hall"&&!j?pn(Math.atan(.36/n.aspect)*360/Math.PI,46,78):T==="bank"&&!j?pn(Math.atan(.54/n.aspect)*360/Math.PI,46,75):46,Pt=Mt?.letter?Math.min(Ot-Mt.start,10):null;Pt!==null&&(A??=rm(s)),A?.(Pt);let Jt=Pt!==null?sm(n,Pt):kt?53+Math.max(0,1-n.aspect)*24:Mt?.convoy?d1(n,Mt,Ot):Mt?.feast?w1(n,Mt,Ot):Mt?am(n,Mt):46+(Bt-46)*pn((O-8)/5.6,0,1);n.fov!==Jt&&(n.fov=Jt,n.updateProjectionMatrix());let Me=T==="lake"&&E?.tick(kt,Ot,n),Ft=Mt?.ride,ae=Ft?Ft.pose.cart+Ft.pos:kt?Me.x:ir(vt.x,T),Ne=Ft?sn.z+sn.feet:kt?Me.z:sr(vt.y,T),on=Ft?sn.y:kt?Me.y+.38:ot(ae,Ne);a.root.position.set(ae,on,Ne),M.position.set(ae,on+.028,Ne),y(M,ae,Ne),C?.tick?.(Ot,Ot-(Mt?.struck??-15));let V=a.root.rotation.y,rt=(j?0:vt.heading||0)-V;a.root.rotation.y+=Math.atan2(Math.sin(rt),Math.cos(rt))*(Gt?1:bt||zt?.8:.4),(Yt||Gt||j)&&(Ct=-10);let yt=pt&&wm(pt);yt&&(a.root.rotation.y=vt.heading),kt&&(a.root.rotation.y=E.boat.rotation.y),Ft&&(a.root.rotation.y=Ft.heading),Pt!==null&&(a.root.rotation.y=-2.63);let gt=Ft?{guard:!0,swing:Ft.pose.swing}:Pt!==null?{release:Hd(Pt)}:Nt;if(a.animate(Ot,Ft?Ft.ready:Yt>0,Ft?Ft.pose.swing!==null:Gt,Dt(a.root.position,(Ot-Ct)/2.75),bt,gt,yt,kt?E.hands:null,!!j),Q(pt,yt,a),Y(Nt),bt&&(bt.origin.y=on),mt(bt,a.spout(U)),I.wood.visible=I.stone.visible=!1,bt?.applied&&I[bt.kind]){let Zt=I[bt.kind],fe=bt.targets[0],se=pn((bt.progress-.6)/.4,0,1),Re=se*se*(3-2*se);Zt.visible=!0,Zt.position.set(fe.x+(ae-fe.x)*Re*.67,(T==="lake"?ot(fe.x,fe.z):0)+.63*Math.sin(se*Math.PI),fe.z+(Ne-fe.z)*Re*.67),Zt.scale.setScalar(1-Re),Zt.rotation.y=se*.87}let ft=pn(Ot-Et,0,.22);if(Et=Ot,!zt&&K&&!(Nt?.defeat&&Ot-Nt.defeat.time<.52)&&(W={start:O,angle:z,rot:N,t:0,target:K.distance,tilt:K.angle,turn:K.rot-N},K=null),W){let Zt=W.t=Math.min(1,W.t+ft*1.23),fe=Zt*Zt*(3-2*Zt);O=W.start+(W.target-W.start)*fe,z=W.angle+(W.tilt-W.angle)*fe,W.turn&&(N=W.rot+W.turn*fe),Zt===1&&(W=null)}for(let{drop:Zt,index:fe,x:se,z:Re}of at)Zt.position.y=1.06+.075*Math.sin(2.7*Ot+se),Zt.visible=!(bt?.kind==="water"&&bt.targets.some(de=>de.x===se&&de.z===Re)),Zt.scale.setScalar((k.plots[fe].age?.55:.49)*pn(O/12,.76,1.26));for(let{npc:Zt,o:fe,anchor:se,badge:Re}of Tt){let de=Zt.root.position;se.x=ir(fe.x,T),se.z=sr(fe.y,T);let Ye=se.x-de.x,an=se.z-de.z,Qe=Math.hypot(Ye,an),es=Qe>.015,Ge=Math.hypot(ae-de.x,Ne-de.z)<4.1;if(es){let vn=Math.min(1,ft*2.25/Qe);de.x+=Ye*vn,de.z+=an*vn,Re.position.x=de.x,Re.position.z=de.z+.2}let kn=(es?Math.atan2(Ye,an):Ge?Math.atan2(ae-de.x,Ne-de.z):Math.atan2(-de.x,13))-Zt.root.rotation.y;Zt.root.rotation.y+=Math.atan2(Math.sin(kn),Math.cos(kn))*.28,Zt.animate(Ot,es,!es&&Ge)}B&&(B.rotation.set(.28*Math.sin(Ot),Ot*.68,.37),B.position.y=2.17+Math.sin(Ot*1.72)*.08);let Ut=zt&&dm(Nt);T==="bank"&&_.animate(k,Ot,Ut);for(let{m:Zt,mob:fe,key:se,i:Re,x:de,z:Ye,size:an}of J)if(fe&&Ut&&Re===zt.index){Zt.position.set(de+Ut.dx,Ut.lift,Ye+Ut.dz),Zt.rotation.set(Ut.pitch,Ut.aim+Ut.turn,Ut.roll,"YXZ");let Qe=an/Math.sqrt(Ut.squash);Zt.scale.set(Qe,Ut.squash*an,Qe)}else Zt.position.set(de,fe&&se!=="wolf"?.16+.16*Math.sin(Ot*3+de):0,Ye),Zt.rotation.set(0,fe?Math.atan2(ae-de,Ne-Ye):Math.sin(Ot*.78+de)*.32,0),Zt.scale.set(an,an*(1+.025*Math.sin(Ot*3+de)),an);for(let Zt of lt)Zt.rotation.z=Ot*.38+(T==="bank"&&k.daily.east?.pay?Ot*.32:0);for(let{badge:Zt,h:fe}of tt)if(Zt.position.y=fe+.063*Math.sin(Ot*2+Zt.position.x),Zt.visible=!j&&!pt&&!Mt&&!kt,T==="bank"&&zt&&(Zt.visible=!1),Zt.userData.key.startsWith("mob:")&&(Zt.visible=!j&&!zt&&!pt&&!Mt),Zt.userData.key.startsWith("beacon:")&&(Zt.visible=!j&&!zt&&!Mt),T==="hall"){let se=pn(n.position.distanceTo(Zt.position)/14,.5,1);Zt.scale.set(3.55*se,1.04*se,1)}let $t=0;if(F){let Zt=k.daily.shipped?pn((Ot-(q??Ot-13))/12,0,1):0,fe=Zt*Zt*(3-2*Zt);$t=4*Zt*(1-Zt)*pn((Zt-.17)*3,0,1),F.position.set(-17.25-fe*17,-.44+.065*Math.sin(Ot*1.35),-16.65-fe*22),F.rotation.set(Math.sin(Ot*1.82)*.013,-Math.min(1,Zt*1.8)*2.5,Math.sin(Ot*1.25)*.022),Z&&(Z.visible=!j&&!pt&&(!k.daily.shipped||Zt>=.7))}G(ae,Ne,St,Ot);let re=(T==="farm"?2.65*pn((ae+9)/9,.28,1):T==="coast"?3.9:0)*pn((O-9)/7,0,1)*Math.min(n.aspect/1.6,1);H=pn(H+(zt?1:-1)*ft*2.1,0,1);let ee=zt?H*.46:0,ue=ae-re*Math.cos(N)*(1-H)+((zt?.center.x??ae)-ae)*ee,pe=Ne+re*Math.sin(N)*(1-H)+((zt?.center.z??Ne)-Ne)*ee,be=((j?1.045+.296*Math.max(0,3.82-O):1.13)+Math.max(0,O-5)*.15)*(1-H)+H*.68+on,Ie=O*Math.cos(z);!Mt&&!kt&&(n.position.set(ue+Ie*Math.sin(N),be+O*Math.sin(z),pe+Ie*Math.cos(N)),T==="lake"&&(n.position.y=Math.max(n.position.y,xc(n.position.x,n.position.z)+1.48)),T==="bank"&&(n.position.y=Math.max(n.position.y,ot(n.position.x,n.position.z)+1.44)),n.lookAt(ue,be,pe));for(let Zt of o.children){let fe=Zt.userData.key;fe?.startsWith("watch:")&&(Zt.visible=!Mt?.feast),fe==="pass"&&(Zt.visible=!Mt&&!zt&&!j),fe==="fish"&&(Zt.visible=!pt&&!j&&!Mt&&!kt),fe==="ferry"&&!Zt.isSprite&&(Zt.visible=!pt),!Zt.isSprite&&(T==="coast"&&(fe==="shop"||fe==="booth")||T==="farm"&&fe==="stone:9")&&(Zt.visible=!pt)}if(pt){let Zt=T==="farm",fe=pn((n.aspect-.45)/.62,0,1),se=Zt?-.87+.19*fe:T==="lake"?.68+.21*fe:-.67-.2*fe,Re=9.28+Math.max(0,1-n.aspect)*11,de=ae+(Zt?2.62:0),Ye=Ne-(Zt?0:2.62),an=(Zt?.34:.268)+.047*(1-fe),Qe=.65*Math.max(yt.wind,yt.back);n.position.set(de+Re*Math.cos(an)*Math.sin(se),.41+Qe*.45+Re*Math.sin(an),Ye+Re*Math.cos(an)*Math.cos(se)),n.lookAt(de,.41+Qe,Ye)}let Pe=T==="hall"?0:pn((k.minutes-1020)/173,0,1);T==="hall"?R(Ot,n,k):kt?R(Ot,E.boat,1,Pe):R?.(Ot,F,$t,Pe,!!(Ft||Mt?.relay)),m.update(n,e.domElement,kt||Mt?.convoy||Mt?.letter?null:a.root.position),s.fog.far=T==="lake"?136:110,s.fog.color.setHex(12183797).lerp(L,Pe),l.color.setHex(16775399).lerp(D,Pe),d.color.setHex(15137279).lerp(S,Pe),d.groundColor.setHex(16768428).lerp(L,Pe),Sd.value=Math.min(1,Pe*1.48),P?.animate(k,Ot,Pe,a.root.position),v?.tick(k,j?null:Nt,Ot,Pe,a.root.position,Mt),T==="town"&&k.patrolWins&&ht.animate(Ot,Pe),l.intensity=2.1-Pe*1.1,d.intensity=1.65-.47*Pe,T!=="hall"&&h.update(s,n,Ot,kt?E.boat:v?.wagon??F,Pe,T==="lake"&&k.daily.feast),e.render(s,n)}function ut(vt,Yt){Ht.set(vt/i.clientWidth*2-1,1-Yt/i.clientHeight*2),dt.setFromCamera(Ht,n);let Gt=dt.intersectObjects(o.children.filter(St=>St.visible&&!(k.daily.shipped&&St===F)),!0)[0];if(Gt){let St=Gt.object;for(;St&&!St.userData.key;)St=St.parent;if(St)return{key:St.userData.key}}if(T==="lake"||T==="bank"){let St=dt.intersectObject(r.getObjectByName("terrain"),!1)[0]?.point;if(St&&(T==="bank"||St.x<-1.3))return Zo(St,T)}let Ot=dt.ray.intersectPlane(At,Rt);if(!(!Ot||Math.abs(Ot.x)>36||Math.abs(Ot.z)>22)){if(T==="farm"&&Ot.x>15&&Math.abs(Ot.z-Si.z)<2.2){if(Ot.x>23.8)return{key:"bridge"};Ot.z=Si.z}return Zo(Ot,T)}}function et(vt,Yt){W=K=null,N-=vt*.006,z=pn(z+Yt*.005,.065,1.17)}function xt(vt){W=K=null,O=pn(O*Math.exp(vt*.0011),j?ce():3.35,T==="hall"?13.6:29)}function It(vt,Yt){let Gt=ir(vt,T),Ot=sr(Yt,T);return Rt.set(Gt,2.25+(T==="lake"?ot(Gt,Ot):0),Ot).project(n),[pn(50+Rt.x*50,9,91),pn(50-Rt.y*50,18,84)]}function Vt(vt,Yt){return[vt*Math.cos(N)+Yt*Math.sin(N),Yt*Math.cos(N)-vt*Math.sin(N)]}e.domElement.style.removeProperty("display"),i.append(e.domElement);function Kt(vt,Yt){v?.ignite(vt,Yt),K=null,W={start:O,angle:z,rot:N,t:0,target:10.62+Math.max(0,1-n.aspect)*3.6,tilt:.244,turn:-N+.46}}return{rotate:et,zoom:xt,reset:Lt,resize:qt,sync:me,draw:st,pick:ut,direction:Vt,outfit:Xt,labelPoint:It,portrait:Wt,detailLook:ie,frameField:_t,frameBattle:it,ignite:Kt,get inDetail(){return(W?.target??O)<=3.14},get walker(){return nt},depart(vt){q=vt},pray(vt){Ct=vt}}};})();
