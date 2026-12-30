(()=>{/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Up=0,Du=1,Np=2;var ac=1,Fp=2,ts=3,_s=0,vn=1,he=2,bs=0,br=1,mn=2,Uu=3,Nu=4,Bp=5,Js=100,Op=101,zp=102,kp=103,Vp=104,Gp=200,Hp=201,Wp=202,Xp=203,Sl=204,wl=205,qp=206,Yp=207,Zp=208,Jp=209,$p=210,jp=211,Kp=212,Qp=213,t0=214,tf=0,ef=1,nf=2,Sr=3,sf=4,rf=5,of=6,af=7,cf=0,e0=1,n0=2,Ss=0,i0=1,s0=2,r0=3,o0=4,a0=5,c0=6,l0=7;var Fu=300,Ir=301,Pr=302,lf=303,ff=304,cc=306,$s=1e3,Zs=1001,So=1002,Hn=1003,f0=1004;var lc=1005;var Fn=1006,hf=1007;var yi=1008;var Fi=1009,Bu=1010,Ou=1011,zo=1012,uf=1013,er=1014,Bi=1015,ko=1016,df=1017,pf=1018,Vo=1020,zu=35902,ku=35899,Vu=1021,Gu=1022,qn=1023,wo=1026,Go=1027,mf=1028,gf=1029,Hu=1030,xf=1031;var yf=1033,fc=33776,hc=33777,uc=33778,dc=33779,_f=35840,vf=35841,Mf=35842,bf=35843,Sf=36196,wf=37492,Tf=37496,Af=37808,Ef=37809,Cf=37810,Rf=37811,If=37812,Pf=37813,Lf=37814,Df=37815,Uf=37816,Nf=37817,Ff=37818,Bf=37819,Of=37820,zf=37821,kf=36492,Vf=36494,Gf=36495,Hf=36283,Wf=36284,Xf=36285,qf=36286;var Fa=2300,Tl=2301,Ml=2302,wu=2400,Tu=2401,Au=2402;var h0=3200,u0=3201;var Yf=0,d0=1,ws="",De="srgb",wr="srgb-linear",Ba="linear",Ne="srgb";var Mr=7680;var Eu=519,p0=512,m0=513,g0=514,Wu=515,x0=516,y0=517,_0=518,v0=519,Al=35044,Ts=35048;var Xu="300 es",Ni=2e3,Oa=2001;var vs=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],np=1234567,La=Math.PI/180,To=180/Math.PI;function xs(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Tn[i&255]+Tn[i>>8&255]+Tn[i>>16&255]+Tn[i>>24&255]+"-"+Tn[t&255]+Tn[t>>8&255]+"-"+Tn[t>>16&15|64]+Tn[t>>24&255]+"-"+Tn[e&63|128]+Tn[e>>8&255]+"-"+Tn[e>>16&255]+Tn[e>>24&255]+Tn[n&255]+Tn[n>>8&255]+Tn[n>>16&255]+Tn[n>>24&255]).toLowerCase()}function Ee(i,t,e){return Math.max(t,Math.min(e,i))}function qu(i,t){return(i%t+t)%t}function Um(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Nm(i,t,e){return i!==t?(e-i)/(t-i):0}function Da(i,t,e){return(1-e)*i+e*t}function Fm(i,t,e,n){return Da(i,t,1-Math.exp(-e*n))}function Bm(i,t=1){return t-Math.abs(qu(i,t*2)-t)}function Om(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function zm(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function km(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Vm(i,t){return i+Math.random()*(t-i)}function Gm(i){return i*(.5-Math.random())}function Hm(i){i!==void 0&&(np=i);let t=np+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Wm(i){return i*La}function Xm(i){return i*To}function qm(i){return(i&i-1)===0&&i!==0}function Ym(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Zm(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Jm(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),f=o((t+n)/2),p=r((t-n)/2),d=o((t-n)/2),h=r((n-t)/2),x=o((n-t)/2);switch(s){case"XYX":i.set(a*f,l*p,l*d,a*c);break;case"YZY":i.set(l*d,a*f,l*p,a*c);break;case"ZXZ":i.set(l*p,l*d,a*f,a*c);break;case"XZX":i.set(a*f,l*x,l*h,a*c);break;case"YXY":i.set(l*h,a*f,l*x,a*c);break;case"ZYZ":i.set(l*x,l*h,a*f,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ui(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ue(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var _i={DEG2RAD:La,RAD2DEG:To,generateUUID:xs,clamp:Ee,euclideanModulo:qu,mapLinear:Um,inverseLerp:Nm,lerp:Da,damp:Fm,pingpong:Bm,smoothstep:Om,smootherstep:zm,randInt:km,randFloat:Vm,randFloatSpread:Gm,seededRandom:Hm,degToRad:Wm,radToDeg:Xm,isPowerOfTwo:qm,ceilPowerOfTwo:Ym,floorPowerOfTwo:Zm,setQuaternionFromProperEuler:Jm,normalize:Ue,denormalize:Ui},Yt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Ee(this.x,t.x,e.x),this.y=Ee(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Ee(this.x,t,e),this.y=Ee(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ee(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},_n=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],f=n[s+2],p=n[s+3],d=r[o+0],h=r[o+1],x=r[o+2],g=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=f,t[e+3]=p;return}if(a===1){t[e+0]=d,t[e+1]=h,t[e+2]=x,t[e+3]=g;return}if(p!==g||l!==d||c!==h||f!==x){let m=1-a,u=l*d+c*h+f*x+p*g,v=u>=0?1:-1,w=1-u*u;if(w>Number.EPSILON){let y=Math.sqrt(w),C=Math.atan2(y,u*v);m=Math.sin(m*C)/y,a=Math.sin(a*C)/y}let M=a*v;if(l=l*m+d*M,c=c*m+h*M,f=f*m+x*M,p=p*m+g*M,m===1-a){let y=1/Math.sqrt(l*l+c*c+f*f+p*p);l*=y,c*=y,f*=y,p*=y}}t[e]=l,t[e+1]=c,t[e+2]=f,t[e+3]=p}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],f=n[s+3],p=r[o],d=r[o+1],h=r[o+2],x=r[o+3];return t[e]=a*x+f*p+l*h-c*d,t[e+1]=l*x+f*d+c*p-a*h,t[e+2]=c*x+f*h+a*d-l*p,t[e+3]=f*x-a*p-l*d-c*h,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),f=a(s/2),p=a(r/2),d=l(n/2),h=l(s/2),x=l(r/2);switch(o){case"XYZ":this._x=d*f*p+c*h*x,this._y=c*h*p-d*f*x,this._z=c*f*x+d*h*p,this._w=c*f*p-d*h*x;break;case"YXZ":this._x=d*f*p+c*h*x,this._y=c*h*p-d*f*x,this._z=c*f*x-d*h*p,this._w=c*f*p+d*h*x;break;case"ZXY":this._x=d*f*p-c*h*x,this._y=c*h*p+d*f*x,this._z=c*f*x+d*h*p,this._w=c*f*p-d*h*x;break;case"ZYX":this._x=d*f*p-c*h*x,this._y=c*h*p+d*f*x,this._z=c*f*x-d*h*p,this._w=c*f*p+d*h*x;break;case"YZX":this._x=d*f*p+c*h*x,this._y=c*h*p+d*f*x,this._z=c*f*x-d*h*p,this._w=c*f*p-d*h*x;break;case"XZY":this._x=d*f*p-c*h*x,this._y=c*h*p-d*f*x,this._z=c*f*x+d*h*p,this._w=c*f*p+d*h*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],f=e[6],p=e[10],d=n+a+p;if(d>0){let h=.5/Math.sqrt(d+1);this._w=.25/h,this._x=(f-l)*h,this._y=(r-c)*h,this._z=(o-s)*h}else if(n>a&&n>p){let h=2*Math.sqrt(1+n-a-p);this._w=(f-l)/h,this._x=.25*h,this._y=(s+o)/h,this._z=(r+c)/h}else if(a>p){let h=2*Math.sqrt(1+a-n-p);this._w=(r-c)/h,this._x=(s+o)/h,this._y=.25*h,this._z=(l+f)/h}else{let h=2*Math.sqrt(1+p-n-a);this._w=(o-s)/h,this._x=(r+c)/h,this._y=(l+f)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ee(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,f=e._w;return this._x=n*f+o*a+s*c-r*l,this._y=s*f+o*l+r*a-n*c,this._z=r*f+o*c+n*l-s*a,this._w=o*f-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let h=1-e;return this._w=h*o+e*this._w,this._x=h*n+e*this._x,this._y=h*s+e*this._y,this._z=h*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),f=Math.atan2(c,a),p=Math.sin((1-e)*f)/c,d=Math.sin(e*f)/c;return this._w=o*p+this._w*d,this._x=n*p+this._x*d,this._y=s*p+this._y*d,this._z=r*p+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},$=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ip.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ip.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),f=2*(a*e-r*s),p=2*(r*n-o*e);return this.x=e+l*c+o*p-a*f,this.y=n+l*f+a*c-r*p,this.z=s+l*p+r*f-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Ee(this.x,t.x,e.x),this.y=Ee(this.y,t.y,e.y),this.z=Ee(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Ee(this.x,t,e),this.y=Ee(this.y,t,e),this.z=Ee(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return $h.copy(this).projectOnVector(t),this.sub($h)}reflect(t){return this.sub($h.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ee(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},$h=new $,ip=new _n,ye=class i{constructor(t,e,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let f=this.elements;return f[0]=t,f[1]=s,f[2]=a,f[3]=e,f[4]=r,f[5]=l,f[6]=n,f[7]=o,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],f=n[4],p=n[7],d=n[2],h=n[5],x=n[8],g=s[0],m=s[3],u=s[6],v=s[1],w=s[4],M=s[7],y=s[2],C=s[5],E=s[8];return r[0]=o*g+a*v+l*y,r[3]=o*m+a*w+l*C,r[6]=o*u+a*M+l*E,r[1]=c*g+f*v+p*y,r[4]=c*m+f*w+p*C,r[7]=c*u+f*M+p*E,r[2]=d*g+h*v+x*y,r[5]=d*m+h*w+x*C,r[8]=d*u+h*M+x*E,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],f=t[8];return e*o*f-e*a*c-n*r*f+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],f=t[8],p=f*o-a*c,d=a*l-f*r,h=c*r-o*l,x=e*p+n*d+s*h;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/x;return t[0]=p*g,t[1]=(s*c-f*n)*g,t[2]=(a*n-s*o)*g,t[3]=d*g,t[4]=(f*e-s*l)*g,t[5]=(s*r-a*e)*g,t[6]=h*g,t[7]=(n*l-c*e)*g,t[8]=(o*e-n*r)*g,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(jh.makeScale(t,e)),this}rotate(t){return this.premultiply(jh.makeRotation(-t)),this}translate(t,e){return this.premultiply(jh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},jh=new ye;function Yu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Ao(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function M0(){let i=Ao("canvas");return i.style.display="block",i}var sp={};function Eo(i){i in sp||(sp[i]=!0,console.warn(i))}function b0(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var rp=new ye().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),op=new ye().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function $m(){let i={enabled:!0,workingColorSpace:wr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ne&&(s.r=ys(s.r),s.g=ys(s.g),s.b=ys(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ne&&(s.r=bo(s.r),s.g=bo(s.g),s.b=bo(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ws?Ba:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Eo("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Eo("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[wr]:{primaries:t,whitePoint:n,transfer:Ba,toXYZ:rp,fromXYZ:op,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:De},outputColorSpaceConfig:{drawingBufferColorSpace:De}},[De]:{primaries:t,whitePoint:n,transfer:Ne,toXYZ:rp,fromXYZ:op,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:De}}}),i}var Pe=$m();function ys(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function bo(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var io,El=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{io===void 0&&(io=Ao("canvas")),io.width=t.width,io.height=t.height;let s=io.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=io}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ao("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ys(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ys(e[n]/255)*255):e[n]=ys(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},jm=0,Co=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:jm++}),this.uuid=xs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Kh(s[o].image)):r.push(Kh(s[o]))}else r=Kh(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Kh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?El.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Km=0,Qh=new $,En=class i extends vs{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Zs,s=Zs,r=Fn,o=yi,a=qn,l=Fi,c=i.DEFAULT_ANISOTROPY,f=ws){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Km++}),this.uuid=xs(),this.name="",this.source=new Co(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Yt(0,0),this.repeat=new Yt(1,1),this.center=new Yt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ye,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Qh).x}get height(){return this.source.getSize(Qh).y}get depth(){return this.source.getSize(Qh).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Fu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case $s:t.x=t.x-Math.floor(t.x);break;case Zs:t.x=t.x<0?0:1;break;case So:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case $s:t.y=t.y-Math.floor(t.y);break;case Zs:t.y=t.y<0?0:1;break;case So:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};En.DEFAULT_IMAGE=null;En.DEFAULT_MAPPING=Fu;En.DEFAULT_ANISOTROPY=1;var Re=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],f=l[4],p=l[8],d=l[1],h=l[5],x=l[9],g=l[2],m=l[6],u=l[10];if(Math.abs(f-d)<.01&&Math.abs(p-g)<.01&&Math.abs(x-m)<.01){if(Math.abs(f+d)<.1&&Math.abs(p+g)<.1&&Math.abs(x+m)<.1&&Math.abs(c+h+u-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(c+1)/2,M=(h+1)/2,y=(u+1)/2,C=(f+d)/4,E=(p+g)/4,R=(x+m)/4;return w>M&&w>y?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=C/n,r=E/n):M>y?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=C/s,r=R/s):y<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(y),n=E/r,s=R/r),this.set(n,s,r,e),this}let v=Math.sqrt((m-x)*(m-x)+(p-g)*(p-g)+(d-f)*(d-f));return Math.abs(v)<.001&&(v=1),this.x=(m-x)/v,this.y=(p-g)/v,this.z=(d-f)/v,this.w=Math.acos((c+h+u-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Ee(this.x,t.x,e.x),this.y=Ee(this.y,t.y,e.y),this.z=Ee(this.z,t.z,e.z),this.w=Ee(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Ee(this.x,t,e),this.y=Ee(this.y,t,e),this.z=Ee(this.z,t,e),this.w=Ee(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Cl=class extends vs{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Fn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Re(0,0,t,e),this.scissorTest=!1,this.viewport=new Re(0,0,t,e);let s={width:t,height:e,depth:n.depth},r=new En(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:Fn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Co(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},pi=class extends Cl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},za=class extends En{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Hn,this.minFilter=Hn,this.wrapR=Zs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Rl=class extends En{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Hn,this.minFilter=Hn,this.wrapR=Zs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ki=class{constructor(t=new $(1/0,1/0,1/0),e=new $(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Pi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Pi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Pi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Pi):Pi.fromBufferAttribute(r,o),Pi.applyMatrix4(t.matrixWorld),this.expandByPoint(Pi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Zc.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Zc.copy(n.boundingBox)),Zc.applyMatrix4(t.matrixWorld),this.union(Zc)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Pi),Pi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ma),Jc.subVectors(this.max,Ma),so.subVectors(t.a,Ma),ro.subVectors(t.b,Ma),oo.subVectors(t.c,Ma),Gs.subVectors(ro,so),Hs.subVectors(oo,ro),xr.subVectors(so,oo);let e=[0,-Gs.z,Gs.y,0,-Hs.z,Hs.y,0,-xr.z,xr.y,Gs.z,0,-Gs.x,Hs.z,0,-Hs.x,xr.z,0,-xr.x,-Gs.y,Gs.x,0,-Hs.y,Hs.x,0,-xr.y,xr.x,0];return!tu(e,so,ro,oo,Jc)||(e=[1,0,0,0,1,0,0,0,1],!tu(e,so,ro,oo,Jc))?!1:($c.crossVectors(Gs,Hs),e=[$c.x,$c.y,$c.z],tu(e,so,ro,oo,Jc))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Pi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Pi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(hs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),hs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),hs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),hs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),hs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),hs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),hs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),hs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(hs),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},hs=[new $,new $,new $,new $,new $,new $,new $,new $],Pi=new $,Zc=new Ki,so=new $,ro=new $,oo=new $,Gs=new $,Hs=new $,xr=new $,Ma=new $,Jc=new $,$c=new $,yr=new $;function tu(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){yr.fromArray(i,r);let a=s.x*Math.abs(yr.x)+s.y*Math.abs(yr.y)+s.z*Math.abs(yr.z),l=t.dot(yr),c=e.dot(yr),f=n.dot(yr);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>a)return!1}return!0}var Qm=new Ki,ba=new $,eu=new $,Qi=class{constructor(t=new $,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Qm.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ba.subVectors(t,this.center);let e=ba.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ba,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(eu.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ba.copy(t.center).add(eu)),this.expandByPoint(ba.copy(t.center).sub(eu))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},us=new $,nu=new $,jc=new $,Ws=new $,iu=new $,Kc=new $,su=new $,Tr=class{constructor(t=new $,e=new $(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,us)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=us.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(us.copy(this.origin).addScaledVector(this.direction,e),us.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){nu.copy(t).add(e).multiplyScalar(.5),jc.copy(e).sub(t).normalize(),Ws.copy(this.origin).sub(nu);let r=t.distanceTo(e)*.5,o=-this.direction.dot(jc),a=Ws.dot(this.direction),l=-Ws.dot(jc),c=Ws.lengthSq(),f=Math.abs(1-o*o),p,d,h,x;if(f>0)if(p=o*l-a,d=o*a-l,x=r*f,p>=0)if(d>=-x)if(d<=x){let g=1/f;p*=g,d*=g,h=p*(p+o*d+2*a)+d*(o*p+d+2*l)+c}else d=r,p=Math.max(0,-(o*d+a)),h=-p*p+d*(d+2*l)+c;else d=-r,p=Math.max(0,-(o*d+a)),h=-p*p+d*(d+2*l)+c;else d<=-x?(p=Math.max(0,-(-o*r+a)),d=p>0?-r:Math.min(Math.max(-r,-l),r),h=-p*p+d*(d+2*l)+c):d<=x?(p=0,d=Math.min(Math.max(-r,-l),r),h=d*(d+2*l)+c):(p=Math.max(0,-(o*r+a)),d=p>0?r:Math.min(Math.max(-r,-l),r),h=-p*p+d*(d+2*l)+c);else d=o>0?-r:r,p=Math.max(0,-(o*d+a)),h=-p*p+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(nu).addScaledVector(jc,d),h}intersectSphere(t,e){us.subVectors(t.center,this.origin);let n=us.dot(this.direction),s=us.dot(us)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,f=1/this.direction.y,p=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),f>=0?(r=(t.min.y-d.y)*f,o=(t.max.y-d.y)*f):(r=(t.max.y-d.y)*f,o=(t.min.y-d.y)*f),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),p>=0?(a=(t.min.z-d.z)*p,l=(t.max.z-d.z)*p):(a=(t.max.z-d.z)*p,l=(t.min.z-d.z)*p),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,us)!==null}intersectTriangle(t,e,n,s,r){iu.subVectors(e,t),Kc.subVectors(n,t),su.crossVectors(iu,Kc);let o=this.direction.dot(su),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ws.subVectors(this.origin,t);let l=a*this.direction.dot(Kc.crossVectors(Ws,Kc));if(l<0)return null;let c=a*this.direction.dot(iu.cross(Ws));if(c<0||l+c>o)return null;let f=-a*Ws.dot(su);return f<0?null:this.at(f/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ae=class i{constructor(t,e,n,s,r,o,a,l,c,f,p,d,h,x,g,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,f,p,d,h,x,g,m)}set(t,e,n,s,r,o,a,l,c,f,p,d,h,x,g,m){let u=this.elements;return u[0]=t,u[4]=e,u[8]=n,u[12]=s,u[1]=r,u[5]=o,u[9]=a,u[13]=l,u[2]=c,u[6]=f,u[10]=p,u[14]=d,u[3]=h,u[7]=x,u[11]=g,u[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/ao.setFromMatrixColumn(t,0).length(),r=1/ao.setFromMatrixColumn(t,1).length(),o=1/ao.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),f=Math.cos(r),p=Math.sin(r);if(t.order==="XYZ"){let d=o*f,h=o*p,x=a*f,g=a*p;e[0]=l*f,e[4]=-l*p,e[8]=c,e[1]=h+x*c,e[5]=d-g*c,e[9]=-a*l,e[2]=g-d*c,e[6]=x+h*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*f,h=l*p,x=c*f,g=c*p;e[0]=d+g*a,e[4]=x*a-h,e[8]=o*c,e[1]=o*p,e[5]=o*f,e[9]=-a,e[2]=h*a-x,e[6]=g+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*f,h=l*p,x=c*f,g=c*p;e[0]=d-g*a,e[4]=-o*p,e[8]=x+h*a,e[1]=h+x*a,e[5]=o*f,e[9]=g-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*f,h=o*p,x=a*f,g=a*p;e[0]=l*f,e[4]=x*c-h,e[8]=d*c+g,e[1]=l*p,e[5]=g*c+d,e[9]=h*c-x,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,h=o*c,x=a*l,g=a*c;e[0]=l*f,e[4]=g-d*p,e[8]=x*p+h,e[1]=p,e[5]=o*f,e[9]=-a*f,e[2]=-c*f,e[6]=h*p+x,e[10]=d-g*p}else if(t.order==="XZY"){let d=o*l,h=o*c,x=a*l,g=a*c;e[0]=l*f,e[4]=-p,e[8]=c*f,e[1]=d*p+g,e[5]=o*f,e[9]=h*p-x,e[2]=x*p-h,e[6]=a*f,e[10]=g*p+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(tg,t,eg)}lookAt(t,e,n){let s=this.elements;return ti.subVectors(t,e),ti.lengthSq()===0&&(ti.z=1),ti.normalize(),Xs.crossVectors(n,ti),Xs.lengthSq()===0&&(Math.abs(n.z)===1?ti.x+=1e-4:ti.z+=1e-4,ti.normalize(),Xs.crossVectors(n,ti)),Xs.normalize(),Qc.crossVectors(ti,Xs),s[0]=Xs.x,s[4]=Qc.x,s[8]=ti.x,s[1]=Xs.y,s[5]=Qc.y,s[9]=ti.y,s[2]=Xs.z,s[6]=Qc.z,s[10]=ti.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],f=n[1],p=n[5],d=n[9],h=n[13],x=n[2],g=n[6],m=n[10],u=n[14],v=n[3],w=n[7],M=n[11],y=n[15],C=s[0],E=s[4],R=s[8],_=s[12],b=s[1],A=s[5],S=s[9],L=s[13],U=s[2],I=s[6],T=s[10],D=s[14],B=s[3],O=s[7],H=s[11],j=s[15];return r[0]=o*C+a*b+l*U+c*B,r[4]=o*E+a*A+l*I+c*O,r[8]=o*R+a*S+l*T+c*H,r[12]=o*_+a*L+l*D+c*j,r[1]=f*C+p*b+d*U+h*B,r[5]=f*E+p*A+d*I+h*O,r[9]=f*R+p*S+d*T+h*H,r[13]=f*_+p*L+d*D+h*j,r[2]=x*C+g*b+m*U+u*B,r[6]=x*E+g*A+m*I+u*O,r[10]=x*R+g*S+m*T+u*H,r[14]=x*_+g*L+m*D+u*j,r[3]=v*C+w*b+M*U+y*B,r[7]=v*E+w*A+M*I+y*O,r[11]=v*R+w*S+M*T+y*H,r[15]=v*_+w*L+M*D+y*j,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],f=t[2],p=t[6],d=t[10],h=t[14],x=t[3],g=t[7],m=t[11],u=t[15];return x*(+r*l*p-s*c*p-r*a*d+n*c*d+s*a*h-n*l*h)+g*(+e*l*h-e*c*d+r*o*d-s*o*h+s*c*f-r*l*f)+m*(+e*c*p-e*a*h-r*o*p+n*o*h+r*a*f-n*c*f)+u*(-s*a*f-e*l*p+e*a*d+s*o*p-n*o*d+n*l*f)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],f=t[8],p=t[9],d=t[10],h=t[11],x=t[12],g=t[13],m=t[14],u=t[15],v=p*m*c-g*d*c+g*l*h-a*m*h-p*l*u+a*d*u,w=x*d*c-f*m*c-x*l*h+o*m*h+f*l*u-o*d*u,M=f*g*c-x*p*c+x*a*h-o*g*h-f*a*u+o*p*u,y=x*p*l-f*g*l-x*a*d+o*g*d+f*a*m-o*p*m,C=e*v+n*w+s*M+r*y;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/C;return t[0]=v*E,t[1]=(g*d*r-p*m*r-g*s*h+n*m*h+p*s*u-n*d*u)*E,t[2]=(a*m*r-g*l*r+g*s*c-n*m*c-a*s*u+n*l*u)*E,t[3]=(p*l*r-a*d*r-p*s*c+n*d*c+a*s*h-n*l*h)*E,t[4]=w*E,t[5]=(f*m*r-x*d*r+x*s*h-e*m*h-f*s*u+e*d*u)*E,t[6]=(x*l*r-o*m*r-x*s*c+e*m*c+o*s*u-e*l*u)*E,t[7]=(o*d*r-f*l*r+f*s*c-e*d*c-o*s*h+e*l*h)*E,t[8]=M*E,t[9]=(x*p*r-f*g*r-x*n*h+e*g*h+f*n*u-e*p*u)*E,t[10]=(o*g*r-x*a*r+x*n*c-e*g*c-o*n*u+e*a*u)*E,t[11]=(f*a*r-o*p*r-f*n*c+e*p*c+o*n*h-e*a*h)*E,t[12]=y*E,t[13]=(f*g*s-x*p*s+x*n*d-e*g*d-f*n*m+e*p*m)*E,t[14]=(x*a*s-o*g*s-x*n*l+e*g*l+o*n*m-e*a*m)*E,t[15]=(o*p*s-f*a*s+f*n*l-e*p*l-o*n*d+e*a*d)*E,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,f=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,f*a+n,f*l-s*o,0,c*l-s*a,f*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,f=o+o,p=a+a,d=r*c,h=r*f,x=r*p,g=o*f,m=o*p,u=a*p,v=l*c,w=l*f,M=l*p,y=n.x,C=n.y,E=n.z;return s[0]=(1-(g+u))*y,s[1]=(h+M)*y,s[2]=(x-w)*y,s[3]=0,s[4]=(h-M)*C,s[5]=(1-(d+u))*C,s[6]=(m+v)*C,s[7]=0,s[8]=(x+w)*E,s[9]=(m-v)*E,s[10]=(1-(d+g))*E,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=ao.set(s[0],s[1],s[2]).length(),o=ao.set(s[4],s[5],s[6]).length(),a=ao.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Li.copy(this);let c=1/r,f=1/o,p=1/a;return Li.elements[0]*=c,Li.elements[1]*=c,Li.elements[2]*=c,Li.elements[4]*=f,Li.elements[5]*=f,Li.elements[6]*=f,Li.elements[8]*=p,Li.elements[9]*=p,Li.elements[10]*=p,e.setFromRotationMatrix(Li),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Ni,l=!1){let c=this.elements,f=2*r/(e-t),p=2*r/(n-s),d=(e+t)/(e-t),h=(n+s)/(n-s),x,g;if(l)x=r/(o-r),g=o*r/(o-r);else if(a===Ni)x=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Oa)x=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=f,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=p,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Ni,l=!1){let c=this.elements,f=2/(e-t),p=2/(n-s),d=-(e+t)/(e-t),h=-(n+s)/(n-s),x,g;if(l)x=1/(o-r),g=o/(o-r);else if(a===Ni)x=-2/(o-r),g=-(o+r)/(o-r);else if(a===Oa)x=-1/(o-r),g=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=f,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=p,c[9]=0,c[13]=h,c[2]=0,c[6]=0,c[10]=x,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},ao=new $,Li=new ae,tg=new $(0,0,0),eg=new $(1,1,1),Xs=new $,Qc=new $,ti=new $,ap=new ae,cp=new _n,Cn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],f=s[9],p=s[2],d=s[6],h=s[10];switch(e){case"XYZ":this._y=Math.asin(Ee(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,h),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ee(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(a,h),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ee(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-p,h),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ee(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(d,h),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ee(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(a,h));break;case"XZY":this._z=Math.asin(-Ee(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-f,h),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return ap.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ap,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return cp.setFromEuler(this),this.setFromQuaternion(cp,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Cn.DEFAULT_ORDER="XYZ";var Ro=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},ng=0,lp=new $,co=new _n,ds=new ae,tl=new $,Sa=new $,ig=new $,sg=new _n,fp=new $(1,0,0),hp=new $(0,1,0),up=new $(0,0,1),dp={type:"added"},rg={type:"removed"},lo={type:"childadded",child:null},ru={type:"childremoved",child:null},Ve=class i extends vs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ng++}),this.uuid=xs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new $,e=new Cn,n=new _n,s=new $(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ae},normalMatrix:{value:new ye}}),this.matrix=new ae,this.matrixWorld=new ae,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ro,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return co.setFromAxisAngle(t,e),this.quaternion.multiply(co),this}rotateOnWorldAxis(t,e){return co.setFromAxisAngle(t,e),this.quaternion.premultiply(co),this}rotateX(t){return this.rotateOnAxis(fp,t)}rotateY(t){return this.rotateOnAxis(hp,t)}rotateZ(t){return this.rotateOnAxis(up,t)}translateOnAxis(t,e){return lp.copy(t).applyQuaternion(this.quaternion),this.position.add(lp.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(fp,t)}translateY(t){return this.translateOnAxis(hp,t)}translateZ(t){return this.translateOnAxis(up,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ds.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?tl.copy(t):tl.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Sa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ds.lookAt(Sa,tl,this.up):ds.lookAt(tl,Sa,this.up),this.quaternion.setFromRotationMatrix(ds),s&&(ds.extractRotation(s.matrixWorld),co.setFromRotationMatrix(ds),this.quaternion.premultiply(co.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(dp),lo.child=t,this.dispatchEvent(lo),lo.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(rg),ru.child=t,this.dispatchEvent(ru),ru.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ds.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ds.multiply(t.parent.matrixWorld)),t.applyMatrix4(ds),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(dp),lo.child=t,this.dispatchEvent(lo),lo.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sa,t,ig),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sa,sg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){let p=l[c];r(t.shapes,p)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),f=o(t.images),p=o(t.shapes),d=o(t.skeletons),h=o(t.animations),x=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),f.length>0&&(n.images=f),p.length>0&&(n.shapes=p),d.length>0&&(n.skeletons=d),h.length>0&&(n.animations=h),x.length>0&&(n.nodes=x)}return n.object=s,n;function o(a){let l=[];for(let c in a){let f=a[c];delete f.metadata,l.push(f)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Ve.DEFAULT_UP=new $(0,1,0);Ve.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ve.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Di=new $,ps=new $,ou=new $,ms=new $,fo=new $,ho=new $,pp=new $,au=new $,cu=new $,lu=new $,fu=new Re,hu=new Re,uu=new Re,gs=class i{constructor(t=new $,e=new $,n=new $){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Di.subVectors(t,e),s.cross(Di);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Di.subVectors(s,e),ps.subVectors(n,e),ou.subVectors(t,e);let o=Di.dot(Di),a=Di.dot(ps),l=Di.dot(ou),c=ps.dot(ps),f=ps.dot(ou),p=o*c-a*a;if(p===0)return r.set(0,0,0),null;let d=1/p,h=(c*l-a*f)*d,x=(o*f-a*l)*d;return r.set(1-h-x,x,h)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ms)===null?!1:ms.x>=0&&ms.y>=0&&ms.x+ms.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,ms)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ms.x),l.addScaledVector(o,ms.y),l.addScaledVector(a,ms.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return fu.setScalar(0),hu.setScalar(0),uu.setScalar(0),fu.fromBufferAttribute(t,e),hu.fromBufferAttribute(t,n),uu.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(fu,r.x),o.addScaledVector(hu,r.y),o.addScaledVector(uu,r.z),o}static isFrontFacing(t,e,n,s){return Di.subVectors(n,e),ps.subVectors(t,e),Di.cross(ps).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Di.subVectors(this.c,this.b),ps.subVectors(this.a,this.b),Di.cross(ps).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;fo.subVectors(s,n),ho.subVectors(r,n),au.subVectors(t,n);let l=fo.dot(au),c=ho.dot(au);if(l<=0&&c<=0)return e.copy(n);cu.subVectors(t,s);let f=fo.dot(cu),p=ho.dot(cu);if(f>=0&&p<=f)return e.copy(s);let d=l*p-f*c;if(d<=0&&l>=0&&f<=0)return o=l/(l-f),e.copy(n).addScaledVector(fo,o);lu.subVectors(t,r);let h=fo.dot(lu),x=ho.dot(lu);if(x>=0&&h<=x)return e.copy(r);let g=h*c-l*x;if(g<=0&&c>=0&&x<=0)return a=c/(c-x),e.copy(n).addScaledVector(ho,a);let m=f*x-h*p;if(m<=0&&p-f>=0&&h-x>=0)return pp.subVectors(r,s),a=(p-f)/(p-f+(h-x)),e.copy(s).addScaledVector(pp,a);let u=1/(m+g+d);return o=g*u,a=d*u,e.copy(n).addScaledVector(fo,o).addScaledVector(ho,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},S0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},qs={h:0,s:0,l:0},el={h:0,s:0,l:0};function du(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var qt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=De){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Pe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Pe.workingColorSpace){return this.r=t,this.g=e,this.b=n,Pe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Pe.workingColorSpace){if(t=qu(t,1),e=Ee(e,0,1),n=Ee(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=du(o,r,t+1/3),this.g=du(o,r,t),this.b=du(o,r,t-1/3)}return Pe.colorSpaceToWorking(this,s),this}setStyle(t,e=De){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=De){let n=S0[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ys(t.r),this.g=ys(t.g),this.b=ys(t.b),this}copyLinearToSRGB(t){return this.r=bo(t.r),this.g=bo(t.g),this.b=bo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=De){return Pe.workingToColorSpace(An.copy(this),t),Math.round(Ee(An.r*255,0,255))*65536+Math.round(Ee(An.g*255,0,255))*256+Math.round(Ee(An.b*255,0,255))}getHexString(t=De){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Pe.workingColorSpace){Pe.workingToColorSpace(An.copy(this),e);let n=An.r,s=An.g,r=An.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,f=(a+o)/2;if(a===o)l=0,c=0;else{let p=o-a;switch(c=f<=.5?p/(o+a):p/(2-o-a),o){case n:l=(s-r)/p+(s<r?6:0);break;case s:l=(r-n)/p+2;break;case r:l=(n-s)/p+4;break}l/=6}return t.h=l,t.s=c,t.l=f,t}getRGB(t,e=Pe.workingColorSpace){return Pe.workingToColorSpace(An.copy(this),e),t.r=An.r,t.g=An.g,t.b=An.b,t}getStyle(t=De){Pe.workingToColorSpace(An.copy(this),t);let e=An.r,n=An.g,s=An.b;return t!==De?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(qs),this.setHSL(qs.h+t,qs.s+e,qs.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(qs),t.getHSL(el);let n=Da(qs.h,el.h,e),s=Da(qs.s,el.s,e),r=Da(qs.l,el.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},An=new qt;qt.NAMES=S0;var og=0,mi=class extends vs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:og++}),this.uuid=xs(),this.name="",this.type="Material",this.blending=br,this.side=_s,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Sl,this.blendDst=wl,this.blendEquation=Js,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qt(0,0,0),this.blendAlpha=0,this.depthFunc=Sr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Eu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Mr,this.stencilZFail=Mr,this.stencilZPass=Mr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==br&&(n.blending=this.blending),this.side!==_s&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Sl&&(n.blendSrc=this.blendSrc),this.blendDst!==wl&&(n.blendDst=this.blendDst),this.blendEquation!==Js&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Sr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Eu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Mr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Mr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Mr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},xe=class extends mi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cn,this.combine=cf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var tn=new $,nl=new Yt,ag=0,ke=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ag++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Al,this.updateRanges=[],this.gpuType=Bi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)nl.fromBufferAttribute(this,e),nl.applyMatrix3(t),this.setXY(e,nl.x,nl.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)tn.fromBufferAttribute(this,e),tn.applyMatrix3(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)tn.fromBufferAttribute(this,e),tn.applyMatrix4(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)tn.fromBufferAttribute(this,e),tn.applyNormalMatrix(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)tn.fromBufferAttribute(this,e),tn.transformDirection(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Ui(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ue(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ui(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ue(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ui(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ue(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ui(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ue(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ui(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ue(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ue(e,this.array),n=Ue(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Ue(e,this.array),n=Ue(n,this.array),s=Ue(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Ue(e,this.array),n=Ue(n,this.array),s=Ue(s,this.array),r=Ue(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Al&&(t.usage=this.usage),t}};var ka=class extends ke{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Va=class extends ke{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Zt=class extends ke{constructor(t,e,n){super(new Float32Array(t),e,n)}},cg=0,di=new ae,pu=new Ve,uo=new $,ei=new Ki,wa=new Ki,un=new $,ue=class i extends vs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:cg++}),this.uuid=xs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Yu(t)?Va:ka)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ye().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return di.makeRotationFromQuaternion(t),this.applyMatrix4(di),this}rotateX(t){return di.makeRotationX(t),this.applyMatrix4(di),this}rotateY(t){return di.makeRotationY(t),this.applyMatrix4(di),this}rotateZ(t){return di.makeRotationZ(t),this.applyMatrix4(di),this}translate(t,e,n){return di.makeTranslation(t,e,n),this.applyMatrix4(di),this}scale(t,e,n){return di.makeScale(t,e,n),this.applyMatrix4(di),this}lookAt(t){return pu.lookAt(t),pu.updateMatrix(),this.applyMatrix4(pu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(uo).negate(),this.translate(uo.x,uo.y,uo.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Zt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ki);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new $(-1/0,-1/0,-1/0),new $(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];ei.setFromBufferAttribute(r),this.morphTargetsRelative?(un.addVectors(this.boundingBox.min,ei.min),this.boundingBox.expandByPoint(un),un.addVectors(this.boundingBox.max,ei.max),this.boundingBox.expandByPoint(un)):(this.boundingBox.expandByPoint(ei.min),this.boundingBox.expandByPoint(ei.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Qi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new $,1/0);return}if(t){let n=this.boundingSphere.center;if(ei.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];wa.setFromBufferAttribute(a),this.morphTargetsRelative?(un.addVectors(ei.min,wa.min),ei.expandByPoint(un),un.addVectors(ei.max,wa.max),ei.expandByPoint(un)):(ei.expandByPoint(wa.min),ei.expandByPoint(wa.max))}ei.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)un.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(un));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,f=a.count;c<f;c++)un.fromBufferAttribute(a,c),l&&(uo.fromBufferAttribute(t,c),un.add(uo)),s=Math.max(s,n.distanceToSquared(un))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ke(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let R=0;R<n.count;R++)a[R]=new $,l[R]=new $;let c=new $,f=new $,p=new $,d=new Yt,h=new Yt,x=new Yt,g=new $,m=new $;function u(R,_,b){c.fromBufferAttribute(n,R),f.fromBufferAttribute(n,_),p.fromBufferAttribute(n,b),d.fromBufferAttribute(r,R),h.fromBufferAttribute(r,_),x.fromBufferAttribute(r,b),f.sub(c),p.sub(c),h.sub(d),x.sub(d);let A=1/(h.x*x.y-x.x*h.y);isFinite(A)&&(g.copy(f).multiplyScalar(x.y).addScaledVector(p,-h.y).multiplyScalar(A),m.copy(p).multiplyScalar(h.x).addScaledVector(f,-x.x).multiplyScalar(A),a[R].add(g),a[_].add(g),a[b].add(g),l[R].add(m),l[_].add(m),l[b].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let R=0,_=v.length;R<_;++R){let b=v[R],A=b.start,S=b.count;for(let L=A,U=A+S;L<U;L+=3)u(t.getX(L+0),t.getX(L+1),t.getX(L+2))}let w=new $,M=new $,y=new $,C=new $;function E(R){y.fromBufferAttribute(s,R),C.copy(y);let _=a[R];w.copy(_),w.sub(y.multiplyScalar(y.dot(_))).normalize(),M.crossVectors(C,_);let A=M.dot(l[R])<0?-1:1;o.setXYZW(R,w.x,w.y,w.z,A)}for(let R=0,_=v.length;R<_;++R){let b=v[R],A=b.start,S=b.count;for(let L=A,U=A+S;L<U;L+=3)E(t.getX(L+0)),E(t.getX(L+1)),E(t.getX(L+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ke(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,h=n.count;d<h;d++)n.setXYZ(d,0,0,0);let s=new $,r=new $,o=new $,a=new $,l=new $,c=new $,f=new $,p=new $;if(t)for(let d=0,h=t.count;d<h;d+=3){let x=t.getX(d+0),g=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,g),o.fromBufferAttribute(e,m),f.subVectors(o,r),p.subVectors(s,r),f.cross(p),a.fromBufferAttribute(n,x),l.fromBufferAttribute(n,g),c.fromBufferAttribute(n,m),a.add(f),l.add(f),c.add(f),n.setXYZ(x,a.x,a.y,a.z),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,h=e.count;d<h;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),f.subVectors(o,r),p.subVectors(s,r),f.cross(p),n.setXYZ(d+0,f.x,f.y,f.z),n.setXYZ(d+1,f.x,f.y,f.z),n.setXYZ(d+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)un.fromBufferAttribute(t,e),un.normalize(),t.setXYZ(e,un.x,un.y,un.z)}toNonIndexed(){function t(a,l){let c=a.array,f=a.itemSize,p=a.normalized,d=new c.constructor(l.length*f),h=0,x=0;for(let g=0,m=l.length;g<m;g++){a.isInterleavedBufferAttribute?h=l[g]*a.data.stride+a.offset:h=l[g]*f;for(let u=0;u<f;u++)d[x++]=c[h++]}return new ke(d,f,p)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let f=0,p=c.length;f<p;f++){let d=c[f],h=t(d,n);l.push(h)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],f=[];for(let p=0,d=c.length;p<d;p++){let h=c[p];f.push(h.toJSON(t.data))}f.length>0&&(s[l]=f,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let f=s[c];this.setAttribute(c,f.clone(e))}let r=t.morphAttributes;for(let c in r){let f=[],p=r[c];for(let d=0,h=p.length;d<h;d++)f.push(p[d].clone(e));this.morphAttributes[c]=f}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,f=o.length;c<f;c++){let p=o[c];this.addGroup(p.start,p.count,p.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},mp=new ae,_r=new Tr,il=new Qi,gp=new $,sl=new $,rl=new $,ol=new $,mu=new $,al=new $,xp=new $,cl=new $,Kt=class extends Ve{constructor(t=new ue,e=new xe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){al.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let f=a[l],p=r[l];f!==0&&(mu.fromBufferAttribute(p,t),o?al.addScaledVector(mu,f):al.addScaledVector(mu.sub(e),f))}e.add(al)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),il.copy(n.boundingSphere),il.applyMatrix4(r),_r.copy(t.ray).recast(t.near),!(il.containsPoint(_r.origin)===!1&&(_r.intersectSphere(il,gp)===null||_r.origin.distanceToSquared(gp)>(t.far-t.near)**2))&&(mp.copy(r).invert(),_r.copy(t.ray).applyMatrix4(mp),!(n.boundingBox!==null&&_r.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,_r)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,f=r.attributes.uv1,p=r.attributes.normal,d=r.groups,h=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,g=d.length;x<g;x++){let m=d[x],u=o[m.materialIndex],v=Math.max(m.start,h.start),w=Math.min(a.count,Math.min(m.start+m.count,h.start+h.count));for(let M=v,y=w;M<y;M+=3){let C=a.getX(M),E=a.getX(M+1),R=a.getX(M+2);s=ll(this,u,t,n,c,f,p,C,E,R),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let x=Math.max(0,h.start),g=Math.min(a.count,h.start+h.count);for(let m=x,u=g;m<u;m+=3){let v=a.getX(m),w=a.getX(m+1),M=a.getX(m+2);s=ll(this,o,t,n,c,f,p,v,w,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let x=0,g=d.length;x<g;x++){let m=d[x],u=o[m.materialIndex],v=Math.max(m.start,h.start),w=Math.min(l.count,Math.min(m.start+m.count,h.start+h.count));for(let M=v,y=w;M<y;M+=3){let C=M,E=M+1,R=M+2;s=ll(this,u,t,n,c,f,p,C,E,R),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let x=Math.max(0,h.start),g=Math.min(l.count,h.start+h.count);for(let m=x,u=g;m<u;m+=3){let v=m,w=m+1,M=m+2;s=ll(this,o,t,n,c,f,p,v,w,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function lg(i,t,e,n,s,r,o,a){let l;if(t.side===vn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===_s,a),l===null)return null;cl.copy(a),cl.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(cl);return c<e.near||c>e.far?null:{distance:c,point:cl.clone(),object:i}}function ll(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,sl),i.getVertexPosition(l,rl),i.getVertexPosition(c,ol);let f=lg(i,t,e,n,sl,rl,ol,xp);if(f){let p=new $;gs.getBarycoord(xp,sl,rl,ol,p),s&&(f.uv=gs.getInterpolatedAttribute(s,a,l,c,p,new Yt)),r&&(f.uv1=gs.getInterpolatedAttribute(r,a,l,c,p,new Yt)),o&&(f.normal=gs.getInterpolatedAttribute(o,a,l,c,p,new $),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new $,materialIndex:0};gs.getNormal(sl,rl,ol,d.normal),f.face=d,f.barycoord=p}return f}var Fe=class i extends ue{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],f=[],p=[],d=0,h=0;x("z","y","x",-1,-1,n,e,t,o,r,0),x("z","y","x",1,-1,n,e,-t,o,r,1),x("x","z","y",1,1,t,n,e,s,o,2),x("x","z","y",1,-1,t,n,-e,s,o,3),x("x","y","z",1,-1,t,e,n,s,r,4),x("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Zt(c,3)),this.setAttribute("normal",new Zt(f,3)),this.setAttribute("uv",new Zt(p,2));function x(g,m,u,v,w,M,y,C,E,R,_){let b=M/E,A=y/R,S=M/2,L=y/2,U=C/2,I=E+1,T=R+1,D=0,B=0,O=new $;for(let H=0;H<T;H++){let j=H*A-L;for(let ht=0;ht<I;ht++){let st=ht*b-S;O[g]=st*v,O[m]=j*w,O[u]=U,c.push(O.x,O.y,O.z),O[g]=0,O[m]=0,O[u]=C>0?1:-1,f.push(O.x,O.y,O.z),p.push(ht/E),p.push(1-H/R),D+=1}}for(let H=0;H<R;H++)for(let j=0;j<E;j++){let ht=d+j+I*H,st=d+j+I*(H+1),et=d+(j+1)+I*(H+1),ct=d+(j+1)+I*H;l.push(ht,st,ct),l.push(st,et,ct),B+=6}a.addGroup(h,B,_),h+=B,d+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Lr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Rn(i){let t={};for(let e=0;e<i.length;e++){let n=Lr(i[e]);for(let s in n)t[s]=n[s]}return t}function fg(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Zu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Pe.workingColorSpace}var w0={clone:Lr,merge:Rn},hg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ug=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,en=class extends mi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=hg,this.fragmentShader=ug,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Lr(t.uniforms),this.uniformsGroups=fg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Ga=class extends Ve{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ae,this.projectionMatrix=new ae,this.projectionMatrixInverse=new ae,this.coordinateSystem=Ni,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ys=new $,yp=new Yt,_p=new Yt,on=class extends Ga{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=To*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(La*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return To*2*Math.atan(Math.tan(La*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ys.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ys.x,Ys.y).multiplyScalar(-t/Ys.z),Ys.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ys.x,Ys.y).multiplyScalar(-t/Ys.z)}getViewSize(t,e){return this.getViewBounds(t,yp,_p),e.subVectors(_p,yp)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(La*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},po=-90,mo=1,Il=class extends Ve{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new on(po,mo,t,e);s.layers=this.layers,this.add(s);let r=new on(po,mo,t,e);r.layers=this.layers,this.add(r);let o=new on(po,mo,t,e);o.layers=this.layers,this.add(o);let a=new on(po,mo,t,e);a.layers=this.layers,this.add(a);let l=new on(po,mo,t,e);l.layers=this.layers,this.add(l);let c=new on(po,mo,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Ni)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Oa)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,f]=this.children,p=t.getRenderTarget(),d=t.getActiveCubeFace(),h=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=g,t.setRenderTarget(n,5,s),t.render(e,f),t.setRenderTarget(p,d,h),t.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},Ha=class extends En{constructor(t=[],e=Ir,n,s,r,o,a,l,c,f){super(t,e,n,s,r,o,a,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Pl=class extends pi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Ha(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Fe(5,5,5),r=new en({name:"CubemapFromEquirect",uniforms:Lr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:vn,blending:bs});r.uniforms.tEquirect.value=e;let o=new Kt(s,r),a=e.minFilter;return e.minFilter===yi&&(e.minFilter=Fn),new Il(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},ne=class extends Ve{constructor(){super(),this.isGroup=!0,this.type="Group"}},dg={type:"move"},Io=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ne,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ne,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new $,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new $),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ne,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new $,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new $),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let g of t.hand.values()){let m=e.getJointPose(g,n),u=this._getHandJoint(c,g);m!==null&&(u.matrix.fromArray(m.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=m.radius),u.visible=m!==null}let f=c.joints["index-finger-tip"],p=c.joints["thumb-tip"],d=f.position.distanceTo(p.position),h=.02,x=.005;c.inputState.pinching&&d>h+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=h-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(dg)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ne;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}};var Wa=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new qt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Xa=class extends Ve{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Cn,this.environmentIntensity=1,this.environmentRotation=new Cn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},qa=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Al,this.updateRanges=[],this.version=0,this.uuid=xs()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=xs()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=xs()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Nn=new $,Po=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Nn.fromBufferAttribute(this,e),Nn.applyMatrix4(t),this.setXYZ(e,Nn.x,Nn.y,Nn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Nn.fromBufferAttribute(this,e),Nn.applyNormalMatrix(t),this.setXYZ(e,Nn.x,Nn.y,Nn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Nn.fromBufferAttribute(this,e),Nn.transformDirection(t),this.setXYZ(e,Nn.x,Nn.y,Nn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Ui(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ue(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Ue(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Ue(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Ue(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Ue(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Ui(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Ui(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Ui(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Ui(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ue(e,this.array),n=Ue(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ue(e,this.array),n=Ue(n,this.array),s=Ue(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ue(e,this.array),n=Ue(n,this.array),s=Ue(s,this.array),r=Ue(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new ke(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},an=class extends mi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new qt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},go,Ta=new $,xo=new $,yo=new $,_o=new Yt,Aa=new Yt,T0=new ae,fl=new $,Ea=new $,hl=new $,vp=new Yt,gu=new Yt,Mp=new Yt,dn=class extends Ve{constructor(t=new an){if(super(),this.isSprite=!0,this.type="Sprite",go===void 0){go=new ue;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new qa(e,5);go.setIndex([0,1,2,0,2,3]),go.setAttribute("position",new Po(n,3,0,!1)),go.setAttribute("uv",new Po(n,2,3,!1))}this.geometry=go,this.material=t,this.center=new Yt(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),xo.setFromMatrixScale(this.matrixWorld),T0.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),yo.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&xo.multiplyScalar(-yo.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;ul(fl.set(-.5,-.5,0),yo,o,xo,s,r),ul(Ea.set(.5,-.5,0),yo,o,xo,s,r),ul(hl.set(.5,.5,0),yo,o,xo,s,r),vp.set(0,0),gu.set(1,0),Mp.set(1,1);let a=t.ray.intersectTriangle(fl,Ea,hl,!1,Ta);if(a===null&&(ul(Ea.set(-.5,.5,0),yo,o,xo,s,r),gu.set(0,1),a=t.ray.intersectTriangle(fl,hl,Ea,!1,Ta),a===null))return;let l=t.ray.origin.distanceTo(Ta);l<t.near||l>t.far||e.push({distance:l,point:Ta.clone(),uv:gs.getInterpolation(Ta,fl,Ea,hl,vp,gu,Mp,new Yt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function ul(i,t,e,n,s,r){_o.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Aa.x=r*_o.x-s*_o.y,Aa.y=s*_o.x+r*_o.y):Aa.copy(_o),i.copy(t),i.x+=Aa.x,i.y+=Aa.y,i.applyMatrix4(T0)}var js=class extends En{constructor(t=null,e=1,n=1,s,r,o,a,l,c=Hn,f=Hn,p,d){super(null,o,a,l,c,f,s,r,p,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Lo=class extends ke{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},vo=new ae,bp=new ae,dl=[],Sp=new Ki,pg=new ae,Ca=new Kt,Ra=new Qi,Ge=class extends Kt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Lo(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,pg)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ki),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,vo),Sp.copy(t.boundingBox).applyMatrix4(vo),this.boundingBox.union(Sp)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Qi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,vo),Ra.copy(t.boundingSphere).applyMatrix4(vo),this.boundingSphere.union(Ra)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Ca.geometry=this.geometry,Ca.material=this.material,Ca.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ra.copy(this.boundingSphere),Ra.applyMatrix4(n),t.ray.intersectsSphere(Ra)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,vo),bp.multiplyMatrices(n,vo),Ca.matrixWorld=bp,Ca.raycast(t,dl);for(let o=0,a=dl.length;o<a;o++){let l=dl[o];l.instanceId=r,l.object=this,e.push(l)}dl.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Lo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new js(new Float32Array(s*this.count),s,this.count,mf,Bi));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},xu=new $,mg=new $,gg=new ye,Gn=class{constructor(t=new $(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=xu.subVectors(n,e).cross(mg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(xu),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||gg.getNormalMatrix(t),s=this.coplanarPoint(xu).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},vr=new Qi,xg=new Yt(.5,.5),pl=new $,Do=class{constructor(t=new Gn,e=new Gn,n=new Gn,s=new Gn,r=new Gn,o=new Gn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ni,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],f=r[4],p=r[5],d=r[6],h=r[7],x=r[8],g=r[9],m=r[10],u=r[11],v=r[12],w=r[13],M=r[14],y=r[15];if(s[0].setComponents(c-o,h-f,u-x,y-v).normalize(),s[1].setComponents(c+o,h+f,u+x,y+v).normalize(),s[2].setComponents(c+a,h+p,u+g,y+w).normalize(),s[3].setComponents(c-a,h-p,u-g,y-w).normalize(),n)s[4].setComponents(l,d,m,M).normalize(),s[5].setComponents(c-l,h-d,u-m,y-M).normalize();else if(s[4].setComponents(c-l,h-d,u-m,y-M).normalize(),e===Ni)s[5].setComponents(c+l,h+d,u+m,y+M).normalize();else if(e===Oa)s[5].setComponents(l,d,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),vr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),vr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(vr)}intersectsSprite(t){vr.center.set(0,0,0);let e=xg.distanceTo(t.center);return vr.radius=.7071067811865476+e,vr.applyMatrix4(t.matrixWorld),this.intersectsSphere(vr)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(pl.x=s.normal.x>0?t.max.x:t.min.x,pl.y=s.normal.y>0?t.max.y:t.min.y,pl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(pl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Uo=class extends mi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new qt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Ll=new $,Dl=new $,wp=new ae,Ia=new Tr,ml=new Qi,yu=new $,Tp=new $,Ya=class extends Ve{constructor(t=new ue,e=new Uo){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Ll.fromBufferAttribute(e,s-1),Dl.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Ll.distanceTo(Dl);t.setAttribute("lineDistance",new Zt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ml.copy(n.boundingSphere),ml.applyMatrix4(s),ml.radius+=r,t.ray.intersectsSphere(ml)===!1)return;wp.copy(s).invert(),Ia.copy(t.ray).applyMatrix4(wp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,f=n.index,d=n.attributes.position;if(f!==null){let h=Math.max(0,o.start),x=Math.min(f.count,o.start+o.count);for(let g=h,m=x-1;g<m;g+=c){let u=f.getX(g),v=f.getX(g+1),w=gl(this,t,Ia,l,u,v,g);w&&e.push(w)}if(this.isLineLoop){let g=f.getX(x-1),m=f.getX(h),u=gl(this,t,Ia,l,g,m,x-1);u&&e.push(u)}}else{let h=Math.max(0,o.start),x=Math.min(d.count,o.start+o.count);for(let g=h,m=x-1;g<m;g+=c){let u=gl(this,t,Ia,l,g,g+1,g);u&&e.push(u)}if(this.isLineLoop){let g=gl(this,t,Ia,l,x-1,h,x-1);g&&e.push(g)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function gl(i,t,e,n,s,r,o){let a=i.geometry.attributes.position;if(Ll.fromBufferAttribute(a,s),Dl.fromBufferAttribute(a,r),e.distanceSqToSegment(Ll,Dl,yu,Tp)>n)return;yu.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(yu);if(!(c<t.near||c>t.far))return{distance:c,point:Tp.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var No=class extends mi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new qt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ap=new ae,Cu=new Tr,xl=new Qi,yl=new $,Za=class extends Ve{constructor(t=new ue,e=new No){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),xl.copy(n.boundingSphere),xl.applyMatrix4(s),xl.radius+=r,t.ray.intersectsSphere(xl)===!1)return;Ap.copy(s).invert(),Cu.copy(t.ray).applyMatrix4(Ap);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,p=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),h=Math.min(c.count,o.start+o.count);for(let x=d,g=h;x<g;x++){let m=c.getX(x);yl.fromBufferAttribute(p,m),Ep(yl,m,l,s,t,e,this)}}else{let d=Math.max(0,o.start),h=Math.min(p.count,o.start+o.count);for(let x=d,g=h;x<g;x++)yl.fromBufferAttribute(p,x),Ep(yl,x,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Ep(i,t,e,n,s,r,o){let a=Cu.distanceSqToPoint(i);if(a<e){let l=new $;Cu.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var pn=class extends En{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ja=class extends En{constructor(t,e,n=er,s,r,o,a=Hn,l=Hn,c,f=wo,p=1){if(f!==wo&&f!==Go)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:p};super(d,s,r,o,a,l,f,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Co(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},$a=class extends En{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var Ar=class i extends ue{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new $,f=new Yt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let p=0,d=3;p<=e;p++,d+=3){let h=n+p/e*s;c.x=t*Math.cos(h),c.y=t*Math.sin(h),o.push(c.x,c.y,c.z),a.push(0,0,1),f.x=(o[d]/t+1)/2,f.y=(o[d+1]/t+1)/2,l.push(f.x,f.y)}for(let p=1;p<=e;p++)r.push(p,p+1,0);this.setIndex(r),this.setAttribute("position",new Zt(o,3)),this.setAttribute("normal",new Zt(a,3)),this.setAttribute("uv",new Zt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},we=class i extends ue{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let f=[],p=[],d=[],h=[],x=0,g=[],m=n/2,u=0;v(),o===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(f),this.setAttribute("position",new Zt(p,3)),this.setAttribute("normal",new Zt(d,3)),this.setAttribute("uv",new Zt(h,2));function v(){let M=new $,y=new $,C=0,E=(e-t)/n;for(let R=0;R<=r;R++){let _=[],b=R/r,A=b*(e-t)+t;for(let S=0;S<=s;S++){let L=S/s,U=L*l+a,I=Math.sin(U),T=Math.cos(U);y.x=A*I,y.y=-b*n+m,y.z=A*T,p.push(y.x,y.y,y.z),M.set(I,E,T).normalize(),d.push(M.x,M.y,M.z),h.push(L,1-b),_.push(x++)}g.push(_)}for(let R=0;R<s;R++)for(let _=0;_<r;_++){let b=g[_][R],A=g[_+1][R],S=g[_+1][R+1],L=g[_][R+1];(t>0||_!==0)&&(f.push(b,A,L),C+=3),(e>0||_!==r-1)&&(f.push(A,S,L),C+=3)}c.addGroup(u,C,0),u+=C}function w(M){let y=x,C=new Yt,E=new $,R=0,_=M===!0?t:e,b=M===!0?1:-1;for(let S=1;S<=s;S++)p.push(0,m*b,0),d.push(0,b,0),h.push(.5,.5),x++;let A=x;for(let S=0;S<=s;S++){let U=S/s*l+a,I=Math.cos(U),T=Math.sin(U);E.x=_*T,E.y=m*b,E.z=_*I,p.push(E.x,E.y,E.z),d.push(0,b,0),C.x=I*.5+.5,C.y=T*.5*b+.5,h.push(C.x,C.y),x++}for(let S=0;S<s;S++){let L=y+S,U=A+S;M===!0?f.push(U,U+1,L):f.push(U+1,U,L),R+=3}c.addGroup(u,R,M===!0?1:2),u+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ja=class i extends we{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Fo=class i extends ue{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),f(),this.setAttribute("position",new Zt(r,3)),this.setAttribute("normal",new Zt(r.slice(),3)),this.setAttribute("uv",new Zt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let w=new $,M=new $,y=new $;for(let C=0;C<e.length;C+=3)h(e[C+0],w),h(e[C+1],M),h(e[C+2],y),l(w,M,y,v)}function l(v,w,M,y){let C=y+1,E=[];for(let R=0;R<=C;R++){E[R]=[];let _=v.clone().lerp(M,R/C),b=w.clone().lerp(M,R/C),A=C-R;for(let S=0;S<=A;S++)S===0&&R===C?E[R][S]=_:E[R][S]=_.clone().lerp(b,S/A)}for(let R=0;R<C;R++)for(let _=0;_<2*(C-R)-1;_++){let b=Math.floor(_/2);_%2===0?(d(E[R][b+1]),d(E[R+1][b]),d(E[R][b])):(d(E[R][b+1]),d(E[R+1][b+1]),d(E[R+1][b]))}}function c(v){let w=new $;for(let M=0;M<r.length;M+=3)w.x=r[M+0],w.y=r[M+1],w.z=r[M+2],w.normalize().multiplyScalar(v),r[M+0]=w.x,r[M+1]=w.y,r[M+2]=w.z}function f(){let v=new $;for(let w=0;w<r.length;w+=3){v.x=r[w+0],v.y=r[w+1],v.z=r[w+2];let M=m(v)/2/Math.PI+.5,y=u(v)/Math.PI+.5;o.push(M,1-y)}x(),p()}function p(){for(let v=0;v<o.length;v+=6){let w=o[v+0],M=o[v+2],y=o[v+4],C=Math.max(w,M,y),E=Math.min(w,M,y);C>.9&&E<.1&&(w<.2&&(o[v+0]+=1),M<.2&&(o[v+2]+=1),y<.2&&(o[v+4]+=1))}}function d(v){r.push(v.x,v.y,v.z)}function h(v,w){let M=v*3;w.x=t[M+0],w.y=t[M+1],w.z=t[M+2]}function x(){let v=new $,w=new $,M=new $,y=new $,C=new Yt,E=new Yt,R=new Yt;for(let _=0,b=0;_<r.length;_+=9,b+=6){v.set(r[_+0],r[_+1],r[_+2]),w.set(r[_+3],r[_+4],r[_+5]),M.set(r[_+6],r[_+7],r[_+8]),C.set(o[b+0],o[b+1]),E.set(o[b+2],o[b+3]),R.set(o[b+4],o[b+5]),y.copy(v).add(w).add(M).divideScalar(3);let A=m(y);g(C,b+0,v,A),g(E,b+2,w,A),g(R,b+4,M,A)}}function g(v,w,M,y){y<0&&v.x===1&&(o[w]=v.x-1),M.x===0&&M.z===0&&(o[w]=y/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function u(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}},Ms=class i extends Fo{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var gi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let f=n[s],d=n[s+1]-f,h=(o-f)/d;return(s+h)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new Yt:new $);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new $,s=[],r=[],o=[],a=new $,l=new ae;for(let h=0;h<=t;h++){let x=h/t;s[h]=this.getTangentAt(x,new $)}r[0]=new $,o[0]=new $;let c=Number.MAX_VALUE,f=Math.abs(s[0].x),p=Math.abs(s[0].y),d=Math.abs(s[0].z);f<=c&&(c=f,n.set(1,0,0)),p<=c&&(c=p,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let h=1;h<=t;h++){if(r[h]=r[h-1].clone(),o[h]=o[h-1].clone(),a.crossVectors(s[h-1],s[h]),a.length()>Number.EPSILON){a.normalize();let x=Math.acos(Ee(s[h-1].dot(s[h]),-1,1));r[h].applyMatrix4(l.makeRotationAxis(a,x))}o[h].crossVectors(s[h],r[h])}if(e===!0){let h=Math.acos(Ee(r[0].dot(r[t]),-1,1));h/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(h=-h);for(let x=1;x<=t;x++)r[x].applyMatrix4(l.makeRotationAxis(s[x],h*x)),o[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Ka=class extends gi{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Yt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let f=Math.cos(this.aRotation),p=Math.sin(this.aRotation),d=l-this.aX,h=c-this.aY;l=d*f-h*p+this.aX,c=d*p+h*f+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Ul=class extends Ka{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Ju(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,f,p){let d=(o-r)/c-(a-r)/(c+f)+(a-o)/f,h=(a-o)/f-(l-o)/(f+p)+(l-a)/p;d*=f,h*=f,s(o,a,d,h)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var _l=new $,_u=new Ju,vu=new Ju,Mu=new Ju,ni=class extends gi{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new $){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,f;this.closed||a>0?c=s[(a-1)%r]:(_l.subVectors(s[0],s[1]).add(s[0]),c=_l);let p=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?f=s[(a+2)%r]:(_l.subVectors(s[r-1],s[r-2]).add(s[r-1]),f=_l),this.curveType==="centripetal"||this.curveType==="chordal"){let h=this.curveType==="chordal"?.5:.25,x=Math.pow(c.distanceToSquared(p),h),g=Math.pow(p.distanceToSquared(d),h),m=Math.pow(d.distanceToSquared(f),h);g<1e-4&&(g=1),x<1e-4&&(x=g),m<1e-4&&(m=g),_u.initNonuniformCatmullRom(c.x,p.x,d.x,f.x,x,g,m),vu.initNonuniformCatmullRom(c.y,p.y,d.y,f.y,x,g,m),Mu.initNonuniformCatmullRom(c.z,p.z,d.z,f.z,x,g,m)}else this.curveType==="catmullrom"&&(_u.initCatmullRom(c.x,p.x,d.x,f.x,this.tension),vu.initCatmullRom(c.y,p.y,d.y,f.y,this.tension),Mu.initCatmullRom(c.z,p.z,d.z,f.z,this.tension));return n.set(_u.calc(l),vu.calc(l),Mu.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new $().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Cp(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function yg(i,t){let e=1-i;return e*e*t}function _g(i,t){return 2*(1-i)*i*t}function vg(i,t){return i*i*t}function Ua(i,t,e,n){return yg(i,t)+_g(i,e)+vg(i,n)}function Mg(i,t){let e=1-i;return e*e*e*t}function bg(i,t){let e=1-i;return 3*e*e*i*t}function Sg(i,t){return 3*(1-i)*i*i*t}function wg(i,t){return i*i*i*t}function Na(i,t,e,n,s){return Mg(i,t)+bg(i,e)+Sg(i,n)+wg(i,s)}var Nl=class extends gi{constructor(t=new Yt,e=new Yt,n=new Yt,s=new Yt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Yt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Na(t,s.x,r.x,o.x,a.x),Na(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Fl=class extends gi{constructor(t=new $,e=new $,n=new $,s=new $){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new $){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Na(t,s.x,r.x,o.x,a.x),Na(t,s.y,r.y,o.y,a.y),Na(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Bl=class extends gi{constructor(t=new Yt,e=new Yt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Yt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Yt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ol=class extends gi{constructor(t=new $,e=new $){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new $){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new $){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},zl=class extends gi{constructor(t=new Yt,e=new Yt,n=new Yt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Yt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Ua(t,s.x,r.x,o.x),Ua(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Qa=class extends gi{constructor(t=new $,e=new $,n=new $){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new $){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Ua(t,s.x,r.x,o.x),Ua(t,s.y,r.y,o.y),Ua(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},kl=class extends gi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Yt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],f=s[o>s.length-2?s.length-1:o+1],p=s[o>s.length-3?s.length-1:o+2];return n.set(Cp(a,l.x,c.x,f.x,p.x),Cp(a,l.y,c.y,f.y,p.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Yt().fromArray(s))}return this}},Tg=Object.freeze({__proto__:null,ArcCurve:Ul,CatmullRomCurve3:ni,CubicBezierCurve:Nl,CubicBezierCurve3:Fl,EllipseCurve:Ka,LineCurve:Bl,LineCurve3:Ol,QuadraticBezierCurve:zl,QuadraticBezierCurve3:Qa,SplineCurve:kl});var tc=class i extends Fo{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},Er=class i extends ue{constructor(t=[new Yt(0,-.5),new Yt(.5,0),new Yt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Ee(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],f=1/e,p=new $,d=new Yt,h=new $,x=new $,g=new $,m=0,u=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:m=t[v+1].x-t[v].x,u=t[v+1].y-t[v].y,h.x=u*1,h.y=-m,h.z=u*0,g.copy(h),h.normalize(),l.push(h.x,h.y,h.z);break;case t.length-1:l.push(g.x,g.y,g.z);break;default:m=t[v+1].x-t[v].x,u=t[v+1].y-t[v].y,h.x=u*1,h.y=-m,h.z=u*0,x.copy(h),h.x+=g.x,h.y+=g.y,h.z+=g.z,h.normalize(),l.push(h.x,h.y,h.z),g.copy(x)}for(let v=0;v<=e;v++){let w=n+v*f*s,M=Math.sin(w),y=Math.cos(w);for(let C=0;C<=t.length-1;C++){p.x=t[C].x*M,p.y=t[C].y,p.z=t[C].x*y,o.push(p.x,p.y,p.z),d.x=v/e,d.y=C/(t.length-1),a.push(d.x,d.y);let E=l[3*C+0]*M,R=l[3*C+1],_=l[3*C+0]*y;c.push(E,R,_)}}for(let v=0;v<e;v++)for(let w=0;w<t.length-1;w++){let M=w+v*t.length,y=M,C=M+t.length,E=M+t.length+1,R=M+1;r.push(y,C,R),r.push(E,R,C)}this.setIndex(r),this.setAttribute("position",new Zt(o,3)),this.setAttribute("uv",new Zt(a,2)),this.setAttribute("normal",new Zt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}},Ie=class i extends Fo{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},He=class i extends ue{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,f=l+1,p=t/a,d=e/l,h=[],x=[],g=[],m=[];for(let u=0;u<f;u++){let v=u*d-o;for(let w=0;w<c;w++){let M=w*p-r;x.push(M,-v,0),g.push(0,0,1),m.push(w/a),m.push(1-u/l)}}for(let u=0;u<l;u++)for(let v=0;v<a;v++){let w=v+c*u,M=v+c*(u+1),y=v+1+c*(u+1),C=v+1+c*u;h.push(w,M,C),h.push(M,y,C)}this.setIndex(h),this.setAttribute("position",new Zt(x,3)),this.setAttribute("normal",new Zt(g,3)),this.setAttribute("uv",new Zt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Wn=class i extends ue{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],f=[],p=t,d=(e-t)/s,h=new $,x=new Yt;for(let g=0;g<=s;g++){for(let m=0;m<=n;m++){let u=r+m/n*o;h.x=p*Math.cos(u),h.y=p*Math.sin(u),l.push(h.x,h.y,h.z),c.push(0,0,1),x.x=(h.x/e+1)/2,x.y=(h.y/e+1)/2,f.push(x.x,x.y)}p+=d}for(let g=0;g<s;g++){let m=g*(n+1);for(let u=0;u<n;u++){let v=u+m,w=v,M=v+n+1,y=v+n+2,C=v+1;a.push(w,M,C),a.push(M,y,C)}}this.setIndex(a),this.setAttribute("position",new Zt(l,3)),this.setAttribute("normal",new Zt(c,3)),this.setAttribute("uv",new Zt(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var xi=class i extends ue{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,f=[],p=new $,d=new $,h=[],x=[],g=[],m=[];for(let u=0;u<=n;u++){let v=[],w=u/n,M=0;u===0&&o===0?M=.5/e:u===n&&l===Math.PI&&(M=-.5/e);for(let y=0;y<=e;y++){let C=y/e;p.x=-t*Math.cos(s+C*r)*Math.sin(o+w*a),p.y=t*Math.cos(o+w*a),p.z=t*Math.sin(s+C*r)*Math.sin(o+w*a),x.push(p.x,p.y,p.z),d.copy(p).normalize(),g.push(d.x,d.y,d.z),m.push(C+M,1-w),v.push(c++)}f.push(v)}for(let u=0;u<n;u++)for(let v=0;v<e;v++){let w=f[u][v+1],M=f[u][v],y=f[u+1][v],C=f[u+1][v+1];(u!==0||o>0)&&h.push(w,M,C),(u!==n-1||l<Math.PI)&&h.push(M,y,C)}this.setIndex(h),this.setAttribute("position",new Zt(x,3)),this.setAttribute("normal",new Zt(g,3)),this.setAttribute("uv",new Zt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var We=class i extends ue{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],c=[],f=new $,p=new $,d=new $;for(let h=0;h<=n;h++)for(let x=0;x<=s;x++){let g=x/s*r,m=h/n*Math.PI*2;p.x=(t+e*Math.cos(m))*Math.cos(g),p.y=(t+e*Math.cos(m))*Math.sin(g),p.z=e*Math.sin(m),a.push(p.x,p.y,p.z),f.x=t*Math.cos(g),f.y=t*Math.sin(g),d.subVectors(p,f).normalize(),l.push(d.x,d.y,d.z),c.push(x/s),c.push(h/n)}for(let h=1;h<=n;h++)for(let x=1;x<=s;x++){let g=(s+1)*h+x-1,m=(s+1)*(h-1)+x-1,u=(s+1)*(h-1)+x,v=(s+1)*h+x;o.push(g,m,v),o.push(m,u,v)}this.setIndex(o),this.setAttribute("position",new Zt(a,3)),this.setAttribute("normal",new Zt(l,3)),this.setAttribute("uv",new Zt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Cr=class i extends ue{constructor(t=new Qa(new $(-1,-1,0),new $(-1,1,0),new $(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new $,l=new $,c=new Yt,f=new $,p=[],d=[],h=[],x=[];g(),this.setIndex(x),this.setAttribute("position",new Zt(p,3)),this.setAttribute("normal",new Zt(d,3)),this.setAttribute("uv",new Zt(h,2));function g(){for(let w=0;w<e;w++)m(w);m(r===!1?e:0),v(),u()}function m(w){f=t.getPointAt(w/e,f);let M=o.normals[w],y=o.binormals[w];for(let C=0;C<=s;C++){let E=C/s*Math.PI*2,R=Math.sin(E),_=-Math.cos(E);l.x=_*M.x+R*y.x,l.y=_*M.y+R*y.y,l.z=_*M.z+R*y.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=f.x+n*l.x,a.y=f.y+n*l.y,a.z=f.z+n*l.z,p.push(a.x,a.y,a.z)}}function u(){for(let w=1;w<=e;w++)for(let M=1;M<=s;M++){let y=(s+1)*(w-1)+(M-1),C=(s+1)*w+(M-1),E=(s+1)*w+M,R=(s+1)*(w-1)+M;x.push(y,C,R),x.push(C,E,R)}}function v(){for(let w=0;w<=e;w++)for(let M=0;M<=s;M++)c.x=w/e,c.y=M/s,h.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Tg[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var Xn=class extends mi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new qt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Yf,this.normalScale=new Yt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var je=class extends mi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Yf,this.normalScale=new Yt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cn,this.combine=cf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Vl=class extends mi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=h0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Gl=class extends mi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function vl(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Ag(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Rr=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Hl=class extends Rr{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:wu,endingEnd:wu}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Tu:r=t,a=2*e-n;break;case Au:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Tu:o=t,l=2*n-e;break;case Au:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,f=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*f,this._offsetNext=o*f}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,f=this._offsetPrev,p=this._offsetNext,d=this._weightPrev,h=this._weightNext,x=(n-e)/(s-e),g=x*x,m=g*x,u=-d*m+2*d*g-d*x,v=(1+d)*m+(-1.5-2*d)*g+(-.5+d)*x+1,w=(-1-h)*m+(1.5+h)*g+.5*x,M=h*m-h*g;for(let y=0;y!==a;++y)r[y]=u*o[f+y]+v*o[c+y]+w*o[l+y]+M*o[p+y];return r}},Wl=class extends Rr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,f=(n-e)/(s-e),p=1-f;for(let d=0;d!==a;++d)r[d]=o[c+d]*p+o[l+d]*f;return r}},Xl=class extends Rr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ii=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=vl(e,this.TimeBufferType),this.values=vl(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:vl(t.times,Array),values:vl(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Xl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Wl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Hl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Fa:e=this.InterpolantFactoryMethodDiscrete;break;case Tl:e=this.InterpolantFactoryMethodLinear;break;case Ml:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Fa;case this.InterpolantFactoryMethodLinear:return Tl;case this.InterpolantFactoryMethodSmooth:return Ml}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Ag(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ml,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],f=t[a+1];if(c!==f&&(a!==1||c!==t[0]))if(s)l=!0;else{let p=a*n,d=p-n,h=p+n;for(let x=0;x!==n;++x){let g=e[p+x];if(g!==e[d+x]||g!==e[h+x]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let p=a*n,d=o*n;for(let h=0;h!==n;++h)e[d+h]=e[p+h]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};ii.prototype.ValueTypeName="";ii.prototype.TimeBufferType=Float32Array;ii.prototype.ValueBufferType=Float32Array;ii.prototype.DefaultInterpolation=Tl;var Ks=class extends ii{constructor(t,e,n){super(t,e,n)}};Ks.prototype.ValueTypeName="bool";Ks.prototype.ValueBufferType=Array;Ks.prototype.DefaultInterpolation=Fa;Ks.prototype.InterpolantFactoryMethodLinear=void 0;Ks.prototype.InterpolantFactoryMethodSmooth=void 0;var ql=class extends ii{constructor(t,e,n,s){super(t,e,n,s)}};ql.prototype.ValueTypeName="color";var Yl=class extends ii{constructor(t,e,n,s){super(t,e,n,s)}};Yl.prototype.ValueTypeName="number";var Zl=class extends Rr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let f=c+a;c!==f;c+=4)_n.slerpFlat(r,0,o,c-a,o,c,l);return r}},ec=class extends ii{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Zl(this.times,this.values,this.getValueSize(),t)}};ec.prototype.ValueTypeName="quaternion";ec.prototype.InterpolantFactoryMethodSmooth=void 0;var Qs=class extends ii{constructor(t,e,n){super(t,e,n)}};Qs.prototype.ValueTypeName="string";Qs.prototype.ValueBufferType=Array;Qs.prototype.DefaultInterpolation=Fa;Qs.prototype.InterpolantFactoryMethodLinear=void 0;Qs.prototype.InterpolantFactoryMethodSmooth=void 0;var Jl=class extends ii{constructor(t,e,n,s){super(t,e,n,s)}};Jl.prototype.ValueTypeName="vector";var bl={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},$l=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(f){a++,r===!1&&s.onStart!==void 0&&s.onStart(f,o,a),r=!0},this.itemEnd=function(f){o++,s.onProgress!==void 0&&s.onProgress(f,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,p){return c.push(f,p),this},this.removeHandler=function(f){let p=c.indexOf(f);return p!==-1&&c.splice(p,2),this},this.getHandler=function(f){for(let p=0,d=c.length;p<d;p+=2){let h=c[p],x=c[p+1];if(h.global&&(h.lastIndex=0),h.test(f))return x}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},A0=new $l,Bo=class{constructor(t){this.manager=t!==void 0?t:A0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Bo.DEFAULT_MATERIAL_NAME="__DEFAULT";var Mo=new WeakMap,jl=class extends Bo{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=bl.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let p=Mo.get(o);p===void 0&&(p=[],Mo.set(o,p)),p.push({onLoad:e,onError:s})}return o}let a=Ao("img");function l(){f(),e&&e(this);let p=Mo.get(this)||[];for(let d=0;d<p.length;d++){let h=p[d];h.onLoad&&h.onLoad(this)}Mo.delete(this),r.manager.itemEnd(t)}function c(p){f(),s&&s(p),bl.remove(`image:${t}`);let d=Mo.get(this)||[];for(let h=0;h<d.length;h++){let x=d[h];x.onError&&x.onError(p)}Mo.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function f(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),bl.add(`image:${t}`,a),r.manager.itemStart(t),a.src=t,a}};var nc=class extends Bo{constructor(t){super(t)}load(t,e,n,s){let r=new En,o=new jl(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},Oo=class extends Ve{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new qt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},ic=class extends Oo{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ve.DEFAULT_UP),this.updateMatrix(),this.groundColor=new qt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},bu=new ae,Rp=new $,Ip=new $,Kl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Yt(512,512),this.mapType=Fi,this.map=null,this.mapPass=null,this.matrix=new ae,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Do,this._frameExtents=new Yt(1,1),this._viewportCount=1,this._viewports=[new Re(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Rp.setFromMatrixPosition(t.matrixWorld),e.position.copy(Rp),Ip.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ip),e.updateMatrixWorld(),bu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(bu,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(bu)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Pp=new ae,Pa=new $,Su=new $,Ru=class extends Kl{constructor(){super(new on(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Yt(4,2),this._viewportCount=6,this._viewports=[new Re(2,1,1,1),new Re(0,1,1,1),new Re(3,1,1,1),new Re(1,1,1,1),new Re(3,0,1,1),new Re(1,0,1,1)],this._cubeDirections=[new $(1,0,0),new $(-1,0,0),new $(0,0,1),new $(0,0,-1),new $(0,1,0),new $(0,-1,0)],this._cubeUps=[new $(0,1,0),new $(0,1,0),new $(0,1,0),new $(0,1,0),new $(0,0,1),new $(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Pa.setFromMatrixPosition(t.matrixWorld),n.position.copy(Pa),Su.copy(n.position),Su.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Su),n.updateMatrixWorld(),s.makeTranslation(-Pa.x,-Pa.y,-Pa.z),Pp.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Pp,n.coordinateSystem,n.reversedDepth)}},tr=class extends Oo{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Ru}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},sc=class extends Ga{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=f*this.view.offsetY,l=a-f*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Iu=class extends Kl{constructor(){super(new sc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},rc=class extends Oo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ve.DEFAULT_UP),this.updateMatrix(),this.target=new Ve,this.shadow=new Iu}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Ql=class extends on{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var $u="\\[\\]\\.:\\/",Eg=new RegExp("["+$u+"]","g"),ju="[^"+$u+"]",Cg="[^"+$u.replace("\\.","")+"]",Rg=/((?:WC+[\/:])*)/.source.replace("WC",ju),Ig=/(WCOD+)?/.source.replace("WCOD",Cg),Pg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ju),Lg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ju),Dg=new RegExp("^"+Rg+Ig+Pg+Lg+"$"),Ug=["material","materials","bones","map"],Pu=class{constructor(t,e,n){let s=n||ze.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ze=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Eg,"")}static parseTrackName(t){let e=Dg.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Ug.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let f=0;f<t.length;f++)if(t[f].name===c){c=f;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ze.Composite=Pu;ze.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ze.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ze.prototype.GetterByBindingType=[ze.prototype._getValue_direct,ze.prototype._getValue_array,ze.prototype._getValue_arrayElement,ze.prototype._getValue_toArray];ze.prototype.SetterByBindingTypeAndVersioning=[[ze.prototype._setValue_direct,ze.prototype._setValue_direct_setNeedsUpdate,ze.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_array,ze.prototype._setValue_array_setNeedsUpdate,ze.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_arrayElement,ze.prototype._setValue_arrayElement_setNeedsUpdate,ze.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_fromArray,ze.prototype._setValue_fromArray_setNeedsUpdate,ze.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Yv=new Float32Array(1);var Lp=new ae,oc=class{constructor(t,e,n=0,s=1/0){this.ray=new Tr(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Ro,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Lp.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Lp),this}intersectObject(t,e=!0,n=[]){return Lu(t,this,n,e),n.sort(Dp),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Lu(t[s],this,n,e);return n.sort(Dp),n}};function Dp(i,t){return i.distance-t.distance}function Lu(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Lu(r[o],t,e,!0)}}function Ku(i,t,e,n){let s=Ng(n);switch(e){case Vu:return i*t;case mf:return i*t/s.components*s.byteLength;case gf:return i*t/s.components*s.byteLength;case Hu:return i*t*2/s.components*s.byteLength;case xf:return i*t*2/s.components*s.byteLength;case Gu:return i*t*3/s.components*s.byteLength;case qn:return i*t*4/s.components*s.byteLength;case yf:return i*t*4/s.components*s.byteLength;case fc:case hc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case uc:case dc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case vf:case bf:return Math.max(i,16)*Math.max(t,8)/4;case _f:case Mf:return Math.max(i,8)*Math.max(t,8)/2;case Sf:case wf:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Tf:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Af:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ef:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Cf:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Rf:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case If:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Pf:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Lf:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Df:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Uf:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Nf:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ff:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Bf:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Of:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case zf:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case kf:case Vf:case Gf:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Hf:case Wf:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Xf:case qf:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Ng(i){switch(i){case Fi:case Bu:return{byteLength:1,components:1};case zo:case Ou:case ko:return{byteLength:2,components:1};case df:case pf:return{byteLength:2,components:4};case er:case uf:case Bi:return{byteLength:4,components:1};case zu:case ku:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function $0(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function kg(i){let t=new WeakMap;function e(a,l){let c=a.array,f=a.usage,p=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,f),a.onUploadCallback();let h;if(c instanceof Float32Array)h=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)h=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?h=i.HALF_FLOAT:h=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)h=i.SHORT;else if(c instanceof Uint32Array)h=i.UNSIGNED_INT;else if(c instanceof Int32Array)h=i.INT;else if(c instanceof Int8Array)h=i.BYTE;else if(c instanceof Uint8Array)h=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)h=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:h,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:p}}function n(a,l,c){let f=l.array,p=l.updateRanges;if(i.bindBuffer(c,a),p.length===0)i.bufferSubData(c,0,f);else{p.sort((h,x)=>h.start-x.start);let d=0;for(let h=1;h<p.length;h++){let x=p[d],g=p[h];g.start<=x.start+x.count+1?x.count=Math.max(x.count,g.start+g.count-x.start):(++d,p[d]=g)}p.length=d+1;for(let h=0,x=p.length;h<x;h++){let g=p[h];i.bufferSubData(c,g.start*f.BYTES_PER_ELEMENT,f,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let f=t.get(a);(!f||f.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Vg=`#ifdef USE_ALPHAHASH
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
} // validated`,tx=`#ifdef USE_IRIDESCENCE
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
#endif`,ex=`#ifdef USE_BUMPMAP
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
#endif`,nx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ix=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,sx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,rx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ox=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ax=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,cx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,lx=`#if defined( USE_COLOR_ALPHA )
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
#endif`,fx=`#define PI 3.141592653589793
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
} // validated`,hx=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,ux=`vec3 transformedNormal = objectNormal;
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
#endif`,dx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,px=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,mx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,gx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,xx="gl_FragColor = linearToOutputTexel( gl_FragColor );",yx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,_x=`#ifdef USE_ENVMAP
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
#endif`,vx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Mx=`#ifdef USE_ENVMAP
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
#endif`,bx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Sx=`#ifdef USE_ENVMAP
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
#endif`,wx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Tx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ax=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ex=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Cx=`#ifdef USE_GRADIENTMAP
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
}`,Rx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ix=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Px=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Lx=`uniform bool receiveShadow;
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
#endif`,Dx=`#ifdef USE_ENVMAP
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
#endif`,Ux=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Nx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Fx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Bx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ox=`PhysicalMaterial material;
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
#endif`,zx=`struct PhysicalMaterial {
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
}`,kx=`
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
#endif`,Vx=`#if defined( RE_IndirectDiffuse )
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
#endif`,Gx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Hx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Wx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Yx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Zx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Jx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,$x=`#if defined( USE_POINTS_UV )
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
#endif`,jx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Kx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Qx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,t2=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,e2=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,n2=`#ifdef USE_MORPHTARGETS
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
#endif`,i2=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,s2=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,r2=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,o2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,a2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,c2=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,l2=`#ifdef USE_NORMALMAP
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
#endif`,f2=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,h2=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,u2=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,d2=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,p2=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,m2=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,g2=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,x2=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,y2=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,_2=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,v2=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,M2=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,b2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,S2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,w2=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,T2=`float getShadowMask() {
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
}`,A2=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,E2=`#ifdef USE_SKINNING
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
#endif`,C2=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,R2=`#ifdef USE_SKINNING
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
#endif`,I2=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,P2=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,L2=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,D2=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,U2=`#ifdef USE_TRANSMISSION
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
#endif`,N2=`#ifdef USE_TRANSMISSION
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
#endif`,F2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,B2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,O2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,z2=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,k2=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,V2=`uniform sampler2D t2D;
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
}`,G2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,H2=`#ifdef ENVMAP_TYPE_CUBE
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
}`,W2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,X2=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,q2=`#include <common>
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
}`,Y2=`#if DEPTH_PACKING == 3200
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
}`,Z2=`#define DISTANCE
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
}`,J2=`#define DISTANCE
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
}`,$2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,j2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,K2=`uniform float scale;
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
}`,Q2=`uniform vec3 diffuse;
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
}`,Te={alphahash_fragment:Vg,alphahash_pars_fragment:Gg,alphamap_fragment:Hg,alphamap_pars_fragment:Wg,alphatest_fragment:Xg,alphatest_pars_fragment:qg,aomap_fragment:Yg,aomap_pars_fragment:Zg,batching_pars_vertex:Jg,batching_vertex:$g,begin_vertex:jg,beginnormal_vertex:Kg,bsdfs:Qg,iridescence_fragment:tx,bumpmap_pars_fragment:ex,clipping_planes_fragment:nx,clipping_planes_pars_fragment:ix,clipping_planes_pars_vertex:sx,clipping_planes_vertex:rx,color_fragment:ox,color_pars_fragment:ax,color_pars_vertex:cx,color_vertex:lx,common:fx,cube_uv_reflection_fragment:hx,defaultnormal_vertex:ux,displacementmap_pars_vertex:dx,displacementmap_vertex:px,emissivemap_fragment:mx,emissivemap_pars_fragment:gx,colorspace_fragment:xx,colorspace_pars_fragment:yx,envmap_fragment:_x,envmap_common_pars_fragment:vx,envmap_pars_fragment:Mx,envmap_pars_vertex:bx,envmap_physical_pars_fragment:Dx,envmap_vertex:Sx,fog_vertex:wx,fog_pars_vertex:Tx,fog_fragment:Ax,fog_pars_fragment:Ex,gradientmap_pars_fragment:Cx,lightmap_pars_fragment:Rx,lights_lambert_fragment:Ix,lights_lambert_pars_fragment:Px,lights_pars_begin:Lx,lights_toon_fragment:Ux,lights_toon_pars_fragment:Nx,lights_phong_fragment:Fx,lights_phong_pars_fragment:Bx,lights_physical_fragment:Ox,lights_physical_pars_fragment:zx,lights_fragment_begin:kx,lights_fragment_maps:Vx,lights_fragment_end:Gx,logdepthbuf_fragment:Hx,logdepthbuf_pars_fragment:Wx,logdepthbuf_pars_vertex:Xx,logdepthbuf_vertex:qx,map_fragment:Yx,map_pars_fragment:Zx,map_particle_fragment:Jx,map_particle_pars_fragment:$x,metalnessmap_fragment:jx,metalnessmap_pars_fragment:Kx,morphinstance_vertex:Qx,morphcolor_vertex:t2,morphnormal_vertex:e2,morphtarget_pars_vertex:n2,morphtarget_vertex:i2,normal_fragment_begin:s2,normal_fragment_maps:r2,normal_pars_fragment:o2,normal_pars_vertex:a2,normal_vertex:c2,normalmap_pars_fragment:l2,clearcoat_normal_fragment_begin:f2,clearcoat_normal_fragment_maps:h2,clearcoat_pars_fragment:u2,iridescence_pars_fragment:d2,opaque_fragment:p2,packing:m2,premultiplied_alpha_fragment:g2,project_vertex:x2,dithering_fragment:y2,dithering_pars_fragment:_2,roughnessmap_fragment:v2,roughnessmap_pars_fragment:M2,shadowmap_pars_fragment:b2,shadowmap_pars_vertex:S2,shadowmap_vertex:w2,shadowmask_pars_fragment:T2,skinbase_vertex:A2,skinning_pars_vertex:E2,skinning_vertex:C2,skinnormal_vertex:R2,specularmap_fragment:I2,specularmap_pars_fragment:P2,tonemapping_fragment:L2,tonemapping_pars_fragment:D2,transmission_fragment:U2,transmission_pars_fragment:N2,uv_pars_fragment:F2,uv_pars_vertex:B2,uv_vertex:O2,worldpos_vertex:z2,background_vert:k2,background_frag:V2,backgroundCube_vert:G2,backgroundCube_frag:H2,cube_vert:W2,cube_frag:X2,depth_vert:q2,depth_frag:Y2,distanceRGBA_vert:Z2,distanceRGBA_frag:J2,equirect_vert:$2,equirect_frag:j2,linedashed_vert:K2,linedashed_frag:Q2,meshbasic_vert:t3,meshbasic_frag:e3,meshlambert_vert:n3,meshlambert_frag:i3,meshmatcap_vert:s3,meshmatcap_frag:r3,meshnormal_vert:o3,meshnormal_frag:a3,meshphong_vert:c3,meshphong_frag:l3,meshphysical_vert:f3,meshphysical_frag:h3,meshtoon_vert:u3,meshtoon_frag:d3,points_vert:p3,points_frag:m3,shadow_vert:g3,shadow_frag:x3,sprite_vert:y3,sprite_frag:_3},jt={common:{diffuse:{value:new qt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ye},alphaMap:{value:null},alphaMapTransform:{value:new ye},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ye}},envmap:{envMap:{value:null},envMapRotation:{value:new ye},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ye}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ye}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ye},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ye},normalScale:{value:new Yt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ye},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ye}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ye}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ye}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new qt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ye},alphaTest:{value:0},uvTransform:{value:new ye}},sprite:{diffuse:{value:new qt(16777215)},opacity:{value:1},center:{value:new Yt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ye},alphaMap:{value:null},alphaMapTransform:{value:new ye},alphaTest:{value:0}}},es={basic:{uniforms:Rn([jt.common,jt.specularmap,jt.envmap,jt.aomap,jt.lightmap,jt.fog]),vertexShader:Te.meshbasic_vert,fragmentShader:Te.meshbasic_frag},lambert:{uniforms:Rn([jt.common,jt.specularmap,jt.envmap,jt.aomap,jt.lightmap,jt.emissivemap,jt.bumpmap,jt.normalmap,jt.displacementmap,jt.fog,jt.lights,{emissive:{value:new qt(0)}}]),vertexShader:Te.meshlambert_vert,fragmentShader:Te.meshlambert_frag},phong:{uniforms:Rn([jt.common,jt.specularmap,jt.envmap,jt.aomap,jt.lightmap,jt.emissivemap,jt.bumpmap,jt.normalmap,jt.displacementmap,jt.fog,jt.lights,{emissive:{value:new qt(0)},specular:{value:new qt(1118481)},shininess:{value:30}}]),vertexShader:Te.meshphong_vert,fragmentShader:Te.meshphong_frag},standard:{uniforms:Rn([jt.common,jt.envmap,jt.aomap,jt.lightmap,jt.emissivemap,jt.bumpmap,jt.normalmap,jt.displacementmap,jt.roughnessmap,jt.metalnessmap,jt.fog,jt.lights,{emissive:{value:new qt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Te.meshphysical_vert,fragmentShader:Te.meshphysical_frag},toon:{uniforms:Rn([jt.common,jt.aomap,jt.lightmap,jt.emissivemap,jt.bumpmap,jt.normalmap,jt.displacementmap,jt.gradientmap,jt.fog,jt.lights,{emissive:{value:new qt(0)}}]),vertexShader:Te.meshtoon_vert,fragmentShader:Te.meshtoon_frag},matcap:{uniforms:Rn([jt.common,jt.bumpmap,jt.normalmap,jt.displacementmap,jt.fog,{matcap:{value:null}}]),vertexShader:Te.meshmatcap_vert,fragmentShader:Te.meshmatcap_frag},points:{uniforms:Rn([jt.points,jt.fog]),vertexShader:Te.points_vert,fragmentShader:Te.points_frag},dashed:{uniforms:Rn([jt.common,jt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Te.linedashed_vert,fragmentShader:Te.linedashed_frag},depth:{uniforms:Rn([jt.common,jt.displacementmap]),vertexShader:Te.depth_vert,fragmentShader:Te.depth_frag},normal:{uniforms:Rn([jt.common,jt.bumpmap,jt.normalmap,jt.displacementmap,{opacity:{value:1}}]),vertexShader:Te.meshnormal_vert,fragmentShader:Te.meshnormal_frag},sprite:{uniforms:Rn([jt.sprite,jt.fog]),vertexShader:Te.sprite_vert,fragmentShader:Te.sprite_frag},background:{uniforms:{uvTransform:{value:new ye},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Te.background_vert,fragmentShader:Te.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ye}},vertexShader:Te.backgroundCube_vert,fragmentShader:Te.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Te.cube_vert,fragmentShader:Te.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Te.equirect_vert,fragmentShader:Te.equirect_frag},distanceRGBA:{uniforms:Rn([jt.common,jt.displacementmap,{referencePosition:{value:new $},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Te.distanceRGBA_vert,fragmentShader:Te.distanceRGBA_frag},shadow:{uniforms:Rn([jt.lights,jt.fog,{color:{value:new qt(0)},opacity:{value:1}}]),vertexShader:Te.shadow_vert,fragmentShader:Te.shadow_frag}};es.physical={uniforms:Rn([es.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ye},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ye},clearcoatNormalScale:{value:new Yt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ye},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ye},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ye},sheen:{value:0},sheenColor:{value:new qt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ye},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ye},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ye},transmissionSamplerSize:{value:new Yt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ye},attenuationDistance:{value:0},attenuationColor:{value:new qt(0)},specularColor:{value:new qt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ye},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ye},anisotropyVector:{value:new Yt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ye}}]),vertexShader:Te.meshphysical_vert,fragmentShader:Te.meshphysical_frag};var Zf={r:0,b:0,g:0},Dr=new Cn,v3=new ae;function M3(i,t,e,n,s,r,o){let a=new qt(0),l=r===!0?0:1,c,f,p=null,d=0,h=null;function x(w){let M=w.isScene===!0?w.background:null;return M&&M.isTexture&&(M=(w.backgroundBlurriness>0?e:t).get(M)),M}function g(w){let M=!1,y=x(w);y===null?u(a,l):y&&y.isColor&&(u(y,1),M=!0);let C=i.xr.getEnvironmentBlendMode();C==="additive"?n.buffers.color.setClear(0,0,0,1,o):C==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(w,M){let y=x(M);y&&(y.isCubeTexture||y.mapping===cc)?(f===void 0&&(f=new Kt(new Fe(1,1,1),new en({name:"BackgroundCubeMaterial",uniforms:Lr(es.backgroundCube.uniforms),vertexShader:es.backgroundCube.vertexShader,fragmentShader:es.backgroundCube.fragmentShader,side:vn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(C,E,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(f)),Dr.copy(M.backgroundRotation),Dr.x*=-1,Dr.y*=-1,Dr.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Dr.y*=-1,Dr.z*=-1),f.material.uniforms.envMap.value=y,f.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(v3.makeRotationFromEuler(Dr)),f.material.toneMapped=Pe.getTransfer(y.colorSpace)!==Ne,(p!==y||d!==y.version||h!==i.toneMapping)&&(f.material.needsUpdate=!0,p=y,d=y.version,h=i.toneMapping),f.layers.enableAll(),w.unshift(f,f.geometry,f.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new Kt(new He(2,2),new en({name:"BackgroundMaterial",uniforms:Lr(es.background.uniforms),vertexShader:es.background.vertexShader,fragmentShader:es.background.fragmentShader,side:_s,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=Pe.getTransfer(y.colorSpace)!==Ne,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(p!==y||d!==y.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,p=y,d=y.version,h=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null))}function u(w,M){w.getRGB(Zf,Zu(i)),n.buffers.color.setClear(Zf.r,Zf.g,Zf.b,M,o)}function v(){f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(w,M=1){a.set(w),l=M,u(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(w){l=w,u(a,l)},render:g,addToRenderList:m,dispose:v}}function b3(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(b,A,S,L,U){let I=!1,T=p(L,S,A);r!==T&&(r=T,c(r.object)),I=h(b,L,S,U),I&&x(b,L,S,U),U!==null&&t.update(U,i.ELEMENT_ARRAY_BUFFER),(I||o)&&(o=!1,M(b,A,S,L),U!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function l(){return i.createVertexArray()}function c(b){return i.bindVertexArray(b)}function f(b){return i.deleteVertexArray(b)}function p(b,A,S){let L=S.wireframe===!0,U=n[b.id];U===void 0&&(U={},n[b.id]=U);let I=U[A.id];I===void 0&&(I={},U[A.id]=I);let T=I[L];return T===void 0&&(T=d(l()),I[L]=T),T}function d(b){let A=[],S=[],L=[];for(let U=0;U<e;U++)A[U]=0,S[U]=0,L[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:S,attributeDivisors:L,object:b,attributes:{},index:null}}function h(b,A,S,L){let U=r.attributes,I=A.attributes,T=0,D=S.getAttributes();for(let B in D)if(D[B].location>=0){let H=U[B],j=I[B];if(j===void 0&&(B==="instanceMatrix"&&b.instanceMatrix&&(j=b.instanceMatrix),B==="instanceColor"&&b.instanceColor&&(j=b.instanceColor)),H===void 0||H.attribute!==j||j&&H.data!==j.data)return!0;T++}return r.attributesNum!==T||r.index!==L}function x(b,A,S,L){let U={},I=A.attributes,T=0,D=S.getAttributes();for(let B in D)if(D[B].location>=0){let H=I[B];H===void 0&&(B==="instanceMatrix"&&b.instanceMatrix&&(H=b.instanceMatrix),B==="instanceColor"&&b.instanceColor&&(H=b.instanceColor));let j={};j.attribute=H,H&&H.data&&(j.data=H.data),U[B]=j,T++}r.attributes=U,r.attributesNum=T,r.index=L}function g(){let b=r.newAttributes;for(let A=0,S=b.length;A<S;A++)b[A]=0}function m(b){u(b,0)}function u(b,A){let S=r.newAttributes,L=r.enabledAttributes,U=r.attributeDivisors;S[b]=1,L[b]===0&&(i.enableVertexAttribArray(b),L[b]=1),U[b]!==A&&(i.vertexAttribDivisor(b,A),U[b]=A)}function v(){let b=r.newAttributes,A=r.enabledAttributes;for(let S=0,L=A.length;S<L;S++)A[S]!==b[S]&&(i.disableVertexAttribArray(S),A[S]=0)}function w(b,A,S,L,U,I,T){T===!0?i.vertexAttribIPointer(b,A,S,U,I):i.vertexAttribPointer(b,A,S,L,U,I)}function M(b,A,S,L){g();let U=L.attributes,I=S.getAttributes(),T=A.defaultAttributeValues;for(let D in I){let B=I[D];if(B.location>=0){let O=U[D];if(O===void 0&&(D==="instanceMatrix"&&b.instanceMatrix&&(O=b.instanceMatrix),D==="instanceColor"&&b.instanceColor&&(O=b.instanceColor)),O!==void 0){let H=O.normalized,j=O.itemSize,ht=t.get(O);if(ht===void 0)continue;let st=ht.buffer,et=ht.type,ct=ht.bytesPerElement,it=et===i.INT||et===i.UNSIGNED_INT||O.gpuType===uf;if(O.isInterleavedBufferAttribute){let F=O.data,Y=F.stride,J=O.offset;if(F.isInstancedInterleavedBuffer){for(let X=0;X<B.locationSize;X++)u(B.location+X,F.meshPerAttribute);b.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=F.meshPerAttribute*F.count)}else for(let X=0;X<B.locationSize;X++)m(B.location+X);i.bindBuffer(i.ARRAY_BUFFER,st);for(let X=0;X<B.locationSize;X++)w(B.location+X,j/B.locationSize,et,H,Y*ct,(J+j/B.locationSize*X)*ct,it)}else{if(O.isInstancedBufferAttribute){for(let F=0;F<B.locationSize;F++)u(B.location+F,O.meshPerAttribute);b.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=O.meshPerAttribute*O.count)}else for(let F=0;F<B.locationSize;F++)m(B.location+F);i.bindBuffer(i.ARRAY_BUFFER,st);for(let F=0;F<B.locationSize;F++)w(B.location+F,j/B.locationSize,et,H,j*ct,j/B.locationSize*F*ct,it)}}else if(T!==void 0){let H=T[D];if(H!==void 0)switch(H.length){case 2:i.vertexAttrib2fv(B.location,H);break;case 3:i.vertexAttrib3fv(B.location,H);break;case 4:i.vertexAttrib4fv(B.location,H);break;default:i.vertexAttrib1fv(B.location,H)}}}}v()}function y(){R();for(let b in n){let A=n[b];for(let S in A){let L=A[S];for(let U in L)f(L[U].object),delete L[U];delete A[S]}delete n[b]}}function C(b){if(n[b.id]===void 0)return;let A=n[b.id];for(let S in A){let L=A[S];for(let U in L)f(L[U].object),delete L[U];delete A[S]}delete n[b.id]}function E(b){for(let A in n){let S=n[A];if(S[b.id]===void 0)continue;let L=S[b.id];for(let U in L)f(L[U].object),delete L[U];delete S[b.id]}}function R(){_(),o=!0,r!==s&&(r=s,c(r.object))}function _(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:_,dispose:y,releaseStatesOfGeometry:C,releaseStatesOfProgram:E,initAttributes:g,enableAttribute:m,disableUnusedAttributes:v}}function S3(i,t,e){let n;function s(c){n=c}function r(c,f){i.drawArrays(n,c,f),e.update(f,n,1)}function o(c,f,p){p!==0&&(i.drawArraysInstanced(n,c,f,p),e.update(f,n,p))}function a(c,f,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,f,0,p);let h=0;for(let x=0;x<p;x++)h+=f[x];e.update(h,n,1)}function l(c,f,p,d){if(p===0)return;let h=t.get("WEBGL_multi_draw");if(h===null)for(let x=0;x<c.length;x++)o(c[x],f[x],d[x]);else{h.multiDrawArraysInstancedWEBGL(n,c,0,f,0,d,0,p);let x=0;for(let g=0;g<p;g++)x+=f[g]*d[g];e.update(x,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function w3(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let E=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(E){return!(E!==qn&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){let R=E===ko&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==Fi&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==Bi&&!R)}function l(E){if(E==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",f=l(c);f!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);let p=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),h=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),u=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),y=x>0,C=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:p,reversedDepthBuffer:d,maxTextures:h,maxVertexTextures:x,maxTextureSize:g,maxCubemapSize:m,maxAttributes:u,maxVertexUniforms:v,maxVaryings:w,maxFragmentUniforms:M,vertexTextures:y,maxSamples:C}}function T3(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Gn,a=new ye,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,d){let h=p.length!==0||d||n!==0||s;return s=d,n=p.length,h},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,d){e=f(p,d,0)},this.setState=function(p,d,h){let x=p.clippingPlanes,g=p.clipIntersection,m=p.clipShadows,u=i.get(p);if(!s||x===null||x.length===0||r&&!m)r?f(null):c();else{let v=r?0:n,w=v*4,M=u.clippingState||null;l.value=M,M=f(x,d,w,h);for(let y=0;y!==w;++y)M[y]=e[y];u.clippingState=M,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function f(p,d,h,x){let g=p!==null?p.length:0,m=null;if(g!==0){if(m=l.value,x!==!0||m===null){let u=h+g*4,v=d.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<u)&&(m=new Float32Array(u));for(let w=0,M=h;w!==g;++w,M+=4)o.copy(p[w]).applyMatrix4(v,a),o.normal.toArray(m,M),m[M+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,m}}function A3(i){let t=new WeakMap;function e(o,a){return a===lf?o.mapping=Ir:a===ff&&(o.mapping=Pr),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===lf||a===ff)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Pl(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Wo=4,E0=[.125,.215,.35,.446,.526,.582],Fr=20,Qu=new sc,C0=new qt,td=null,ed=0,nd=0,id=!1,Nr=(1+Math.sqrt(5))/2,Ho=1/Nr,R0=[new $(-Nr,Ho,0),new $(Nr,Ho,0),new $(-Ho,0,Nr),new $(Ho,0,Nr),new $(0,Nr,-Ho),new $(0,Nr,Ho),new $(-1,1,-1),new $(1,1,-1),new $(-1,1,1),new $(1,1,1)],E3=new $,jf=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=E3}=r;td=this._renderer.getRenderTarget(),ed=this._renderer.getActiveCubeFace(),nd=this._renderer.getActiveMipmapLevel(),id=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=L0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=P0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(td,ed,nd),this._renderer.xr.enabled=id,t.scissorTest=!1,Jf(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ir||t.mapping===Pr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),td=this._renderer.getRenderTarget(),ed=this._renderer.getActiveCubeFace(),nd=this._renderer.getActiveMipmapLevel(),id=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Fn,minFilter:Fn,generateMipmaps:!1,type:ko,format:qn,colorSpace:wr,depthBuffer:!1},s=I0(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=I0(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=C3(r)),this._blurMaterial=R3(r,t,e)}return s}_compileMaterial(t){let e=new Kt(this._lodPlanes[0],t);this._renderer.compile(e,Qu)}_sceneToCubeUV(t,e,n,s,r){let l=new on(90,1,e,n),c=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],p=this._renderer,d=p.autoClear,h=p.toneMapping;p.getClearColor(C0),p.toneMapping=Ss,p.autoClear=!1,p.state.buffers.depth.getReversed()&&(p.setRenderTarget(s),p.clearDepth(),p.setRenderTarget(null));let g=new xe({name:"PMREM.Background",side:vn,depthWrite:!1,depthTest:!1}),m=new Kt(new Fe,g),u=!1,v=t.background;v?v.isColor&&(g.color.copy(v),t.background=null,u=!0):(g.color.copy(C0),u=!0);for(let w=0;w<6;w++){let M=w%3;M===0?(l.up.set(0,c[w],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+f[w],r.y,r.z)):M===1?(l.up.set(0,0,c[w]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+f[w],r.z)):(l.up.set(0,c[w],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+f[w]));let y=this._cubeSize;Jf(s,M*y,w>2?y:0,y,y),p.setRenderTarget(s),u&&p.render(m,l),p.render(t,l)}m.geometry.dispose(),m.material.dispose(),p.toneMapping=h,p.autoClear=d,t.background=v}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Ir||t.mapping===Pr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=L0()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=P0());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Kt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;Jf(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,Qu)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=R0[(s-r-1)%R0.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let f=3,p=new Kt(this._lodPlanes[s],c),d=c.uniforms,h=this._sizeLods[n]-1,x=isFinite(r)?Math.PI/(2*h):2*Math.PI/(2*Fr-1),g=r/x,m=isFinite(r)?1+Math.floor(f*g):Fr;m>Fr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Fr}`);let u=[],v=0;for(let E=0;E<Fr;++E){let R=E/g,_=Math.exp(-R*R/2);u.push(_),E===0?v+=_:E<m&&(v+=2*_)}for(let E=0;E<u.length;E++)u[E]=u[E]/v;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=u,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:w}=this;d.dTheta.value=x,d.mipInt.value=w-n;let M=this._sizeLods[s],y=3*M*(s>w-Wo?s-w+Wo:0),C=4*(this._cubeSize-M);Jf(e,y,C,3*M,2*M),l.setRenderTarget(e),l.render(p,Qu)}};function C3(i){let t=[],e=[],n=[],s=i,r=i-Wo+1+E0.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>i-Wo?l=E0[o-i+Wo-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),f=-c,p=1+c,d=[f,f,p,f,p,p,f,f,p,p,f,p],h=6,x=6,g=3,m=2,u=1,v=new Float32Array(g*x*h),w=new Float32Array(m*x*h),M=new Float32Array(u*x*h);for(let C=0;C<h;C++){let E=C%3*2/3-1,R=C>2?0:-1,_=[E,R,0,E+2/3,R,0,E+2/3,R+1,0,E,R,0,E+2/3,R+1,0,E,R+1,0];v.set(_,g*x*C),w.set(d,m*x*C);let b=[C,C,C,C,C,C];M.set(b,u*x*C)}let y=new ue;y.setAttribute("position",new ke(v,g)),y.setAttribute("uv",new ke(w,m)),y.setAttribute("faceIndex",new ke(M,u)),t.push(y),s>Wo&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function I0(i,t,e){let n=new pi(i,t,e);return n.texture.mapping=cc,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Jf(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function R3(i,t,e){let n=new Float32Array(Fr),s=new $(0,1,0);return new en({name:"SphericalGaussianBlur",defines:{n:Fr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:dd(),fragmentShader:`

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
		`,blending:bs,depthTest:!1,depthWrite:!1})}function P0(){return new en({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:dd(),fragmentShader:`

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
		`,blending:bs,depthTest:!1,depthWrite:!1})}function L0(){return new en({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:dd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:bs,depthTest:!1,depthWrite:!1})}function dd(){return`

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
	`}function I3(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===lf||l===ff,f=l===Ir||l===Pr;if(c||f){let p=t.get(a),d=p!==void 0?p.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new jf(i)),p=c?e.fromEquirectangular(a,p):e.fromCubemap(a,p),p.texture.pmremVersion=a.pmremVersion,t.set(a,p),p.texture;if(p!==void 0)return p.texture;{let h=a.image;return c&&h&&h.height>0||f&&h&&s(h)?(e===null&&(e=new jf(i)),p=c?e.fromEquirectangular(a):e.fromCubemap(a),p.texture.pmremVersion=a.pmremVersion,t.set(a,p),a.addEventListener("dispose",r),p.texture):null}}}return a}function s(a){let l=0,c=6;for(let f=0;f<c;f++)a[f]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function P3(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Eo("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function L3(i,t,e,n){let s={},r=new WeakMap;function o(p){let d=p.target;d.index!==null&&t.remove(d.index);for(let x in d.attributes)t.remove(d.attributes[x]);d.removeEventListener("dispose",o),delete s[d.id];let h=r.get(d);h&&(t.remove(h),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(p,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function l(p){let d=p.attributes;for(let h in d)t.update(d[h],i.ARRAY_BUFFER)}function c(p){let d=[],h=p.index,x=p.attributes.position,g=0;if(h!==null){let v=h.array;g=h.version;for(let w=0,M=v.length;w<M;w+=3){let y=v[w+0],C=v[w+1],E=v[w+2];d.push(y,C,C,E,E,y)}}else if(x!==void 0){let v=x.array;g=x.version;for(let w=0,M=v.length/3-1;w<M;w+=3){let y=w+0,C=w+1,E=w+2;d.push(y,C,C,E,E,y)}}else return;let m=new(Yu(d)?Va:ka)(d,1);m.version=g;let u=r.get(p);u&&t.remove(u),r.set(p,m)}function f(p){let d=r.get(p);if(d){let h=p.index;h!==null&&d.version<h.version&&c(p)}else c(p);return r.get(p)}return{get:a,update:l,getWireframeAttribute:f}}function D3(i,t,e){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,h){i.drawElements(n,h,r,d*o),e.update(h,n,1)}function c(d,h,x){x!==0&&(i.drawElementsInstanced(n,h,r,d*o,x),e.update(h,n,x))}function f(d,h,x){if(x===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,d,0,x);let m=0;for(let u=0;u<x;u++)m+=h[u];e.update(m,n,1)}function p(d,h,x,g){if(x===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let u=0;u<d.length;u++)c(d[u]/o,h[u],g[u]);else{m.multiDrawElementsInstancedWEBGL(n,h,0,r,d,0,g,0,x);let u=0;for(let v=0;v<x;v++)u+=h[v]*g[v];e.update(u,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=f,this.renderMultiDrawInstances=p}function U3(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function N3(i,t,e){let n=new WeakMap,s=new Re;function r(o,a,l){let c=o.morphTargetInfluences,f=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,p=f!==void 0?f.length:0,d=n.get(a);if(d===void 0||d.count!==p){let _=function(){E.dispose(),n.delete(a),a.removeEventListener("dispose",_)};d!==void 0&&d.texture.dispose();let h=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],u=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],w=0;h===!0&&(w=1),x===!0&&(w=2),g===!0&&(w=3);let M=a.attributes.position.count*w,y=1;M>t.maxTextureSize&&(y=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let C=new Float32Array(M*y*4*p),E=new za(C,M,y,p);E.type=Bi,E.needsUpdate=!0;let R=w*4;for(let b=0;b<p;b++){let A=m[b],S=u[b],L=v[b],U=M*y*4*b;for(let I=0;I<A.count;I++){let T=I*R;h===!0&&(s.fromBufferAttribute(A,I),C[U+T+0]=s.x,C[U+T+1]=s.y,C[U+T+2]=s.z,C[U+T+3]=0),x===!0&&(s.fromBufferAttribute(S,I),C[U+T+4]=s.x,C[U+T+5]=s.y,C[U+T+6]=s.z,C[U+T+7]=0),g===!0&&(s.fromBufferAttribute(L,I),C[U+T+8]=s.x,C[U+T+9]=s.y,C[U+T+10]=s.z,C[U+T+11]=L.itemSize===4?s.w:1)}}d={count:p,texture:E,size:new Yt(M,y)},n.set(a,d),a.addEventListener("dispose",_)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let h=0;for(let g=0;g<c.length;g++)h+=c[g];let x=a.morphTargetsRelative?1:1-h;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function F3(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,f=l.geometry,p=t.get(l,f);if(s.get(p)!==c&&(t.update(p),s.set(p,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return p}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var j0=new En,D0=new Ja(1,1),K0=new za,Q0=new Rl,t1=new Ha,U0=[],N0=[],F0=new Float32Array(16),B0=new Float32Array(9),O0=new Float32Array(4);function qo(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=U0[s];if(r===void 0&&(r=new Float32Array(s),U0[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function cn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function ln(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Qf(i,t){let e=N0[t];e===void 0&&(e=new Int32Array(t),N0[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function B3(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function O3(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(cn(e,t))return;i.uniform2fv(this.addr,t),ln(e,t)}}function z3(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(cn(e,t))return;i.uniform3fv(this.addr,t),ln(e,t)}}function k3(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(cn(e,t))return;i.uniform4fv(this.addr,t),ln(e,t)}}function V3(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(cn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),ln(e,t)}else{if(cn(e,n))return;O0.set(n),i.uniformMatrix2fv(this.addr,!1,O0),ln(e,n)}}function G3(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(cn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),ln(e,t)}else{if(cn(e,n))return;B0.set(n),i.uniformMatrix3fv(this.addr,!1,B0),ln(e,n)}}function H3(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(cn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),ln(e,t)}else{if(cn(e,n))return;F0.set(n),i.uniformMatrix4fv(this.addr,!1,F0),ln(e,n)}}function W3(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function X3(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(cn(e,t))return;i.uniform2iv(this.addr,t),ln(e,t)}}function q3(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(cn(e,t))return;i.uniform3iv(this.addr,t),ln(e,t)}}function Y3(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(cn(e,t))return;i.uniform4iv(this.addr,t),ln(e,t)}}function Z3(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function J3(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(cn(e,t))return;i.uniform2uiv(this.addr,t),ln(e,t)}}function $3(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(cn(e,t))return;i.uniform3uiv(this.addr,t),ln(e,t)}}function j3(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(cn(e,t))return;i.uniform4uiv(this.addr,t),ln(e,t)}}function K3(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(D0.compareFunction=Wu,r=D0):r=j0,e.setTexture2D(t||r,s)}function Q3(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Q0,s)}function ty(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||t1,s)}function ey(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||K0,s)}function ny(i){switch(i){case 5126:return B3;case 35664:return O3;case 35665:return z3;case 35666:return k3;case 35674:return V3;case 35675:return G3;case 35676:return H3;case 5124:case 35670:return W3;case 35667:case 35671:return X3;case 35668:case 35672:return q3;case 35669:case 35673:return Y3;case 5125:return Z3;case 36294:return J3;case 36295:return $3;case 36296:return j3;case 35678:case 36198:case 36298:case 36306:case 35682:return K3;case 35679:case 36299:case 36307:return Q3;case 35680:case 36300:case 36308:case 36293:return ty;case 36289:case 36303:case 36311:case 36292:return ey}}function iy(i,t){i.uniform1fv(this.addr,t)}function sy(i,t){let e=qo(t,this.size,2);i.uniform2fv(this.addr,e)}function ry(i,t){let e=qo(t,this.size,3);i.uniform3fv(this.addr,e)}function oy(i,t){let e=qo(t,this.size,4);i.uniform4fv(this.addr,e)}function ay(i,t){let e=qo(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function cy(i,t){let e=qo(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function ly(i,t){let e=qo(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function fy(i,t){i.uniform1iv(this.addr,t)}function hy(i,t){i.uniform2iv(this.addr,t)}function uy(i,t){i.uniform3iv(this.addr,t)}function dy(i,t){i.uniform4iv(this.addr,t)}function py(i,t){i.uniform1uiv(this.addr,t)}function my(i,t){i.uniform2uiv(this.addr,t)}function gy(i,t){i.uniform3uiv(this.addr,t)}function xy(i,t){i.uniform4uiv(this.addr,t)}function yy(i,t,e){let n=this.cache,s=t.length,r=Qf(e,s);cn(n,r)||(i.uniform1iv(this.addr,r),ln(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||j0,r[o])}function _y(i,t,e){let n=this.cache,s=t.length,r=Qf(e,s);cn(n,r)||(i.uniform1iv(this.addr,r),ln(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Q0,r[o])}function vy(i,t,e){let n=this.cache,s=t.length,r=Qf(e,s);cn(n,r)||(i.uniform1iv(this.addr,r),ln(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||t1,r[o])}function My(i,t,e){let n=this.cache,s=t.length,r=Qf(e,s);cn(n,r)||(i.uniform1iv(this.addr,r),ln(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||K0,r[o])}function by(i){switch(i){case 5126:return iy;case 35664:return sy;case 35665:return ry;case 35666:return oy;case 35674:return ay;case 35675:return cy;case 35676:return ly;case 5124:case 35670:return fy;case 35667:case 35671:return hy;case 35668:case 35672:return uy;case 35669:case 35673:return dy;case 5125:return py;case 36294:return my;case 36295:return gy;case 36296:return xy;case 35678:case 36198:case 36298:case 36306:case 35682:return yy;case 35679:case 36299:case 36307:return _y;case 35680:case 36300:case 36308:case 36293:return vy;case 36289:case 36303:case 36311:case 36292:return My}}var rd=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=ny(e.type)}},od=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=by(e.type)}},ad=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},sd=/(\w+)(\])?(\[|\.)?/g;function z0(i,t){i.seq.push(t),i.map[t.id]=t}function Sy(i,t,e){let n=i.name,s=n.length;for(sd.lastIndex=0;;){let r=sd.exec(n),o=sd.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){z0(e,c===void 0?new rd(a,i,t):new od(a,i,t));break}else{let p=e.map[a];p===void 0&&(p=new ad(a),z0(e,p)),e=p}}}var Xo=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Sy(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function k0(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var wy=37297,Ty=0;function Ay(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var V0=new ye;function Ey(i){Pe._getMatrix(V0,Pe.workingColorSpace,i);let t=`mat3( ${V0.elements.map(e=>e.toFixed(4))} )`;switch(Pe.getTransfer(i)){case Ba:return[t,"LinearTransferOETF"];case Ne:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function G0(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Ay(i.getShaderSource(t),a)}else return r}function Cy(i,t){let e=Ey(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Ry(i,t){let e;switch(t){case i0:e="Linear";break;case s0:e="Reinhard";break;case r0:e="Cineon";break;case o0:e="ACESFilmic";break;case c0:e="AgX";break;case l0:e="Neutral";break;case a0:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var $f=new $;function Iy(){Pe.getLuminanceCoefficients($f);let i=$f.x.toFixed(4),t=$f.y.toFixed(4),e=$f.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Py(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(pc).join(`
`)}function Ly(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Dy(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function pc(i){return i!==""}function H0(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function W0(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Uy=/^[ \t]*#include +<([\w\d./]+)>/gm;function cd(i){return i.replace(Uy,Fy)}var Ny=new Map;function Fy(i,t){let e=Te[t];if(e===void 0){let n=Ny.get(t);if(n!==void 0)e=Te[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return cd(e)}var By=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function X0(i){return i.replace(By,Oy)}function Oy(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function q0(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function zy(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===ac?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Fp?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ts&&(t="SHADOWMAP_TYPE_VSM"),t}function ky(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ir:case Pr:t="ENVMAP_TYPE_CUBE";break;case cc:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Vy(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Pr:t="ENVMAP_MODE_REFRACTION";break}return t}function Gy(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case cf:t="ENVMAP_BLENDING_MULTIPLY";break;case e0:t="ENVMAP_BLENDING_MIX";break;case n0:t="ENVMAP_BLENDING_ADD";break}return t}function Hy(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Wy(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=zy(e),c=ky(e),f=Vy(e),p=Gy(e),d=Hy(e),h=Py(e),x=Ly(r),g=s.createProgram(),m,u,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(pc).join(`
`),m.length>0&&(m+=`
`),u=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(pc).join(`
`),u.length>0&&(u+=`
`)):(m=[q0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(pc).join(`
`),u=[q0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+f:"",e.envMap?"#define "+p:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ss?"#define TONE_MAPPING":"",e.toneMapping!==Ss?Te.tonemapping_pars_fragment:"",e.toneMapping!==Ss?Ry("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Te.colorspace_pars_fragment,Cy("linearToOutputTexel",e.outputColorSpace),Iy(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(pc).join(`
`)),o=cd(o),o=H0(o,e),o=W0(o,e),a=cd(a),a=H0(a,e),a=W0(a,e),o=X0(o),a=X0(a),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,u=["#define varying in",e.glslVersion===Xu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Xu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);let w=v+m+o,M=v+u+a,y=k0(s,s.VERTEX_SHADER,w),C=k0(s,s.FRAGMENT_SHADER,M);s.attachShader(g,y),s.attachShader(g,C),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function E(A){if(i.debug.checkShaderErrors){let S=s.getProgramInfoLog(g)||"",L=s.getShaderInfoLog(y)||"",U=s.getShaderInfoLog(C)||"",I=S.trim(),T=L.trim(),D=U.trim(),B=!0,O=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,y,C);else{let H=G0(s,y,"vertex"),j=G0(s,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+I+`
`+H+`
`+j)}else I!==""?console.warn("THREE.WebGLProgram: Program Info Log:",I):(T===""||D==="")&&(O=!1);O&&(A.diagnostics={runnable:B,programLog:I,vertexShader:{log:T,prefix:m},fragmentShader:{log:D,prefix:u}})}s.deleteShader(y),s.deleteShader(C),R=new Xo(s,g),_=Dy(s,g)}let R;this.getUniforms=function(){return R===void 0&&E(this),R};let _;this.getAttributes=function(){return _===void 0&&E(this),_};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(g,wy)),b},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Ty++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=y,this.fragmentShader=C,this}var Xy=0,ld=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new fd(t),e.set(t,n)),n}},fd=class{constructor(t){this.id=Xy++,this.code=t,this.usedTimes=0}};function qy(i,t,e,n,s,r,o){let a=new Ro,l=new ld,c=new Set,f=[],p=s.logarithmicDepthBuffer,d=s.vertexTextures,h=s.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(_){return c.add(_),_===0?"uv":`uv${_}`}function m(_,b,A,S,L){let U=S.fog,I=L.geometry,T=_.isMeshStandardMaterial?S.environment:null,D=(_.isMeshStandardMaterial?e:t).get(_.envMap||T),B=D&&D.mapping===cc?D.image.height:null,O=x[_.type];_.precision!==null&&(h=s.getMaxPrecision(_.precision),h!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",h,"instead."));let H=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,j=H!==void 0?H.length:0,ht=0;I.morphAttributes.position!==void 0&&(ht=1),I.morphAttributes.normal!==void 0&&(ht=2),I.morphAttributes.color!==void 0&&(ht=3);let st,et,ct,it;if(O){let Nt=es[O];st=Nt.vertexShader,et=Nt.fragmentShader}else st=_.vertexShader,et=_.fragmentShader,l.update(_),ct=l.getVertexShaderID(_),it=l.getFragmentShaderID(_);let F=i.getRenderTarget(),Y=i.state.buffers.depth.getReversed(),J=L.isInstancedMesh===!0,X=L.isBatchedMesh===!0,at=!!_.map,St=!!_.matcap,z=!!D,At=!!_.aoMap,It=!!_.lightMap,Lt=!!_.bumpMap,q=!!_.normalMap,Q=!!_.displacementMap,G=!!_.emissiveMap,tt=!!_.metalnessMap,lt=!!_.roughnessMap,gt=_.anisotropy>0,N=_.clearcoat>0,P=_.dispersion>0,W=_.iridescence>0,rt=_.sheen>0,k=_.transmission>0,K=gt&&!!_.anisotropyMap,xt=N&&!!_.clearcoatMap,nt=N&&!!_.clearcoatNormalMap,_t=N&&!!_.clearcoatRoughnessMap,Rt=W&&!!_.iridescenceMap,wt=W&&!!_.iridescenceThicknessMap,Pt=rt&&!!_.sheenColorMap,Vt=rt&&!!_.sheenRoughnessMap,Bt=!!_.specularMap,Ct=!!_.specularColorMap,kt=!!_.specularIntensityMap,Z=k&&!!_.transmissionMap,ft=k&&!!_.thicknessMap,ut=!!_.gradientMap,ot=!!_.alphaMap,pt=_.alphaTest>0,vt=!!_.alphaHash,Dt=!!_.extensions,yt=Ss;_.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(yt=i.toneMapping);let Et={shaderID:O,shaderType:_.type,shaderName:_.name,vertexShader:st,fragmentShader:et,defines:_.defines,customVertexShaderID:ct,customFragmentShaderID:it,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:h,batching:X,batchingColor:X&&L._colorsTexture!==null,instancing:J,instancingColor:J&&L.instanceColor!==null,instancingMorph:J&&L.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:F===null?i.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:wr,alphaToCoverage:!!_.alphaToCoverage,map:at,matcap:St,envMap:z,envMapMode:z&&D.mapping,envMapCubeUVHeight:B,aoMap:At,lightMap:It,bumpMap:Lt,normalMap:q,displacementMap:d&&Q,emissiveMap:G,normalMapObjectSpace:q&&_.normalMapType===d0,normalMapTangentSpace:q&&_.normalMapType===Yf,metalnessMap:tt,roughnessMap:lt,anisotropy:gt,anisotropyMap:K,clearcoat:N,clearcoatMap:xt,clearcoatNormalMap:nt,clearcoatRoughnessMap:_t,dispersion:P,iridescence:W,iridescenceMap:Rt,iridescenceThicknessMap:wt,sheen:rt,sheenColorMap:Pt,sheenRoughnessMap:Vt,specularMap:Bt,specularColorMap:Ct,specularIntensityMap:kt,transmission:k,transmissionMap:Z,thicknessMap:ft,gradientMap:ut,opaque:_.transparent===!1&&_.blending===br&&_.alphaToCoverage===!1,alphaMap:ot,alphaTest:pt,alphaHash:vt,combine:_.combine,mapUv:at&&g(_.map.channel),aoMapUv:At&&g(_.aoMap.channel),lightMapUv:It&&g(_.lightMap.channel),bumpMapUv:Lt&&g(_.bumpMap.channel),normalMapUv:q&&g(_.normalMap.channel),displacementMapUv:Q&&g(_.displacementMap.channel),emissiveMapUv:G&&g(_.emissiveMap.channel),metalnessMapUv:tt&&g(_.metalnessMap.channel),roughnessMapUv:lt&&g(_.roughnessMap.channel),anisotropyMapUv:K&&g(_.anisotropyMap.channel),clearcoatMapUv:xt&&g(_.clearcoatMap.channel),clearcoatNormalMapUv:nt&&g(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:_t&&g(_.clearcoatRoughnessMap.channel),iridescenceMapUv:Rt&&g(_.iridescenceMap.channel),iridescenceThicknessMapUv:wt&&g(_.iridescenceThicknessMap.channel),sheenColorMapUv:Pt&&g(_.sheenColorMap.channel),sheenRoughnessMapUv:Vt&&g(_.sheenRoughnessMap.channel),specularMapUv:Bt&&g(_.specularMap.channel),specularColorMapUv:Ct&&g(_.specularColorMap.channel),specularIntensityMapUv:kt&&g(_.specularIntensityMap.channel),transmissionMapUv:Z&&g(_.transmissionMap.channel),thicknessMapUv:ft&&g(_.thicknessMap.channel),alphaMapUv:ot&&g(_.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(q||gt),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!I.attributes.uv&&(at||ot),fog:!!U,useFog:_.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:_.flatShading===!0&&_.wireframe===!1,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:Y,skinning:L.isSkinnedMesh===!0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:j,morphTextureStride:ht,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&A.length>0,shadowMapType:i.shadowMap.type,toneMapping:yt,decodeVideoTexture:at&&_.map.isVideoTexture===!0&&Pe.getTransfer(_.map.colorSpace)===Ne,decodeVideoTextureEmissive:G&&_.emissiveMap.isVideoTexture===!0&&Pe.getTransfer(_.emissiveMap.colorSpace)===Ne,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===he,flipSided:_.side===vn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Dt&&_.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Dt&&_.extensions.multiDraw===!0||X)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Et.vertexUv1s=c.has(1),Et.vertexUv2s=c.has(2),Et.vertexUv3s=c.has(3),c.clear(),Et}function u(_){let b=[];if(_.shaderID?b.push(_.shaderID):(b.push(_.customVertexShaderID),b.push(_.customFragmentShaderID)),_.defines!==void 0)for(let A in _.defines)b.push(A),b.push(_.defines[A]);return _.isRawShaderMaterial===!1&&(v(b,_),w(b,_),b.push(i.outputColorSpace)),b.push(_.customProgramCacheKey),b.join()}function v(_,b){_.push(b.precision),_.push(b.outputColorSpace),_.push(b.envMapMode),_.push(b.envMapCubeUVHeight),_.push(b.mapUv),_.push(b.alphaMapUv),_.push(b.lightMapUv),_.push(b.aoMapUv),_.push(b.bumpMapUv),_.push(b.normalMapUv),_.push(b.displacementMapUv),_.push(b.emissiveMapUv),_.push(b.metalnessMapUv),_.push(b.roughnessMapUv),_.push(b.anisotropyMapUv),_.push(b.clearcoatMapUv),_.push(b.clearcoatNormalMapUv),_.push(b.clearcoatRoughnessMapUv),_.push(b.iridescenceMapUv),_.push(b.iridescenceThicknessMapUv),_.push(b.sheenColorMapUv),_.push(b.sheenRoughnessMapUv),_.push(b.specularMapUv),_.push(b.specularColorMapUv),_.push(b.specularIntensityMapUv),_.push(b.transmissionMapUv),_.push(b.thicknessMapUv),_.push(b.combine),_.push(b.fogExp2),_.push(b.sizeAttenuation),_.push(b.morphTargetsCount),_.push(b.morphAttributeCount),_.push(b.numDirLights),_.push(b.numPointLights),_.push(b.numSpotLights),_.push(b.numSpotLightMaps),_.push(b.numHemiLights),_.push(b.numRectAreaLights),_.push(b.numDirLightShadows),_.push(b.numPointLightShadows),_.push(b.numSpotLightShadows),_.push(b.numSpotLightShadowsWithMaps),_.push(b.numLightProbes),_.push(b.shadowMapType),_.push(b.toneMapping),_.push(b.numClippingPlanes),_.push(b.numClipIntersection),_.push(b.depthPacking)}function w(_,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),b.gradientMap&&a.enable(22),_.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),_.push(a.mask)}function M(_){let b=x[_.type],A;if(b){let S=es[b];A=w0.clone(S.uniforms)}else A=_.uniforms;return A}function y(_,b){let A;for(let S=0,L=f.length;S<L;S++){let U=f[S];if(U.cacheKey===b){A=U,++A.usedTimes;break}}return A===void 0&&(A=new Wy(i,b,_,r),f.push(A)),A}function C(_){if(--_.usedTimes===0){let b=f.indexOf(_);f[b]=f[f.length-1],f.pop(),_.destroy()}}function E(_){l.remove(_)}function R(){l.dispose()}return{getParameters:m,getProgramCacheKey:u,getUniforms:M,acquireProgram:y,releaseProgram:C,releaseShaderCache:E,programs:f,dispose:R}}function Yy(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Zy(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Y0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Z0(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(p,d,h,x,g,m){let u=i[t];return u===void 0?(u={id:p.id,object:p,geometry:d,material:h,groupOrder:x,renderOrder:p.renderOrder,z:g,group:m},i[t]=u):(u.id=p.id,u.object=p,u.geometry=d,u.material=h,u.groupOrder=x,u.renderOrder=p.renderOrder,u.z=g,u.group=m),t++,u}function a(p,d,h,x,g,m){let u=o(p,d,h,x,g,m);h.transmission>0?n.push(u):h.transparent===!0?s.push(u):e.push(u)}function l(p,d,h,x,g,m){let u=o(p,d,h,x,g,m);h.transmission>0?n.unshift(u):h.transparent===!0?s.unshift(u):e.unshift(u)}function c(p,d){e.length>1&&e.sort(p||Zy),n.length>1&&n.sort(d||Y0),s.length>1&&s.sort(d||Y0)}function f(){for(let p=t,d=i.length;p<d;p++){let h=i[p];if(h.id===null)break;h.id=null,h.object=null,h.geometry=null,h.material=null,h.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:f,sort:c}}function Jy(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Z0,i.set(n,[o])):s>=r.length?(o=new Z0,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function $y(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new $,color:new qt};break;case"SpotLight":e={position:new $,direction:new $,color:new qt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new $,color:new qt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new $,skyColor:new qt,groundColor:new qt};break;case"RectAreaLight":e={color:new qt,position:new $,halfWidth:new $,halfHeight:new $};break}return i[t.id]=e,e}}}function jy(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Yt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Yt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Yt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Ky=0;function Qy(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function t_(i){let t=new $y,e=jy(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new $);let s=new $,r=new ae,o=new ae;function a(c){let f=0,p=0,d=0;for(let _=0;_<9;_++)n.probe[_].set(0,0,0);let h=0,x=0,g=0,m=0,u=0,v=0,w=0,M=0,y=0,C=0,E=0;c.sort(Qy);for(let _=0,b=c.length;_<b;_++){let A=c[_],S=A.color,L=A.intensity,U=A.distance,I=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)f+=S.r*L,p+=S.g*L,d+=S.b*L;else if(A.isLightProbe){for(let T=0;T<9;T++)n.probe[T].addScaledVector(A.sh.coefficients[T],L);E++}else if(A.isDirectionalLight){let T=t.get(A);if(T.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let D=A.shadow,B=e.get(A);B.shadowIntensity=D.intensity,B.shadowBias=D.bias,B.shadowNormalBias=D.normalBias,B.shadowRadius=D.radius,B.shadowMapSize=D.mapSize,n.directionalShadow[h]=B,n.directionalShadowMap[h]=I,n.directionalShadowMatrix[h]=A.shadow.matrix,v++}n.directional[h]=T,h++}else if(A.isSpotLight){let T=t.get(A);T.position.setFromMatrixPosition(A.matrixWorld),T.color.copy(S).multiplyScalar(L),T.distance=U,T.coneCos=Math.cos(A.angle),T.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),T.decay=A.decay,n.spot[g]=T;let D=A.shadow;if(A.map&&(n.spotLightMap[y]=A.map,y++,D.updateMatrices(A),A.castShadow&&C++),n.spotLightMatrix[g]=D.matrix,A.castShadow){let B=e.get(A);B.shadowIntensity=D.intensity,B.shadowBias=D.bias,B.shadowNormalBias=D.normalBias,B.shadowRadius=D.radius,B.shadowMapSize=D.mapSize,n.spotShadow[g]=B,n.spotShadowMap[g]=I,M++}g++}else if(A.isRectAreaLight){let T=t.get(A);T.color.copy(S).multiplyScalar(L),T.halfWidth.set(A.width*.5,0,0),T.halfHeight.set(0,A.height*.5,0),n.rectArea[m]=T,m++}else if(A.isPointLight){let T=t.get(A);if(T.color.copy(A.color).multiplyScalar(A.intensity),T.distance=A.distance,T.decay=A.decay,A.castShadow){let D=A.shadow,B=e.get(A);B.shadowIntensity=D.intensity,B.shadowBias=D.bias,B.shadowNormalBias=D.normalBias,B.shadowRadius=D.radius,B.shadowMapSize=D.mapSize,B.shadowCameraNear=D.camera.near,B.shadowCameraFar=D.camera.far,n.pointShadow[x]=B,n.pointShadowMap[x]=I,n.pointShadowMatrix[x]=A.shadow.matrix,w++}n.point[x]=T,x++}else if(A.isHemisphereLight){let T=t.get(A);T.skyColor.copy(A.color).multiplyScalar(L),T.groundColor.copy(A.groundColor).multiplyScalar(L),n.hemi[u]=T,u++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=jt.LTC_FLOAT_1,n.rectAreaLTC2=jt.LTC_FLOAT_2):(n.rectAreaLTC1=jt.LTC_HALF_1,n.rectAreaLTC2=jt.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=p,n.ambient[2]=d;let R=n.hash;(R.directionalLength!==h||R.pointLength!==x||R.spotLength!==g||R.rectAreaLength!==m||R.hemiLength!==u||R.numDirectionalShadows!==v||R.numPointShadows!==w||R.numSpotShadows!==M||R.numSpotMaps!==y||R.numLightProbes!==E)&&(n.directional.length=h,n.spot.length=g,n.rectArea.length=m,n.point.length=x,n.hemi.length=u,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=w,n.pointShadowMap.length=w,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=w,n.spotLightMatrix.length=M+y-C,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=E,R.directionalLength=h,R.pointLength=x,R.spotLength=g,R.rectAreaLength=m,R.hemiLength=u,R.numDirectionalShadows=v,R.numPointShadows=w,R.numSpotShadows=M,R.numSpotMaps=y,R.numLightProbes=E,n.version=Ky++)}function l(c,f){let p=0,d=0,h=0,x=0,g=0,m=f.matrixWorldInverse;for(let u=0,v=c.length;u<v;u++){let w=c[u];if(w.isDirectionalLight){let M=n.directional[p];M.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),p++}else if(w.isSpotLight){let M=n.spot[h];M.position.setFromMatrixPosition(w.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),h++}else if(w.isRectAreaLight){let M=n.rectArea[x];M.position.setFromMatrixPosition(w.matrixWorld),M.position.applyMatrix4(m),o.identity(),r.copy(w.matrixWorld),r.premultiply(m),o.extractRotation(r),M.halfWidth.set(w.width*.5,0,0),M.halfHeight.set(0,w.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),x++}else if(w.isPointLight){let M=n.point[d];M.position.setFromMatrixPosition(w.matrixWorld),M.position.applyMatrix4(m),d++}else if(w.isHemisphereLight){let M=n.hemi[g];M.direction.setFromMatrixPosition(w.matrixWorld),M.direction.transformDirection(m),g++}}}return{setup:a,setupView:l,state:n}}function J0(i){let t=new t_(i),e=[],n=[];function s(f){c.camera=f,e.length=0,n.length=0}function r(f){e.push(f)}function o(f){n.push(f)}function a(){t.setup(e)}function l(f){t.setupView(e,f)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function e_(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new J0(i),t.set(s,[a])):r>=o.length?(a=new J0(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var n_=`void main() {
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
}`;function s_(i,t,e){let n=new Do,s=new Yt,r=new Yt,o=new Re,a=new Vl({depthPacking:u0}),l=new Gl,c={},f=e.maxTextureSize,p={[_s]:vn,[vn]:_s,[he]:he},d=new en({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Yt},radius:{value:4}},vertexShader:n_,fragmentShader:i_}),h=d.clone();h.defines.HORIZONTAL_PASS=1;let x=new ue;x.setAttribute("position",new ke(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new Kt(x,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ac;let u=this.type;this.render=function(C,E,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||C.length===0)return;let _=i.getRenderTarget(),b=i.getActiveCubeFace(),A=i.getActiveMipmapLevel(),S=i.state;S.setBlending(bs),S.buffers.depth.getReversed()===!0?S.buffers.color.setClear(0,0,0,0):S.buffers.color.setClear(1,1,1,1),S.buffers.depth.setTest(!0),S.setScissorTest(!1);let L=u!==ts&&this.type===ts,U=u===ts&&this.type!==ts;for(let I=0,T=C.length;I<T;I++){let D=C[I],B=D.shadow;if(B===void 0){console.warn("THREE.WebGLShadowMap:",D,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let O=B.getFrameExtents();if(s.multiply(O),r.copy(B.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/O.x),s.x=r.x*O.x,B.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/O.y),s.y=r.y*O.y,B.mapSize.y=r.y)),B.map===null||L===!0||U===!0){let j=this.type!==ts?{minFilter:Hn,magFilter:Hn}:{};B.map!==null&&B.map.dispose(),B.map=new pi(s.x,s.y,j),B.map.texture.name=D.name+".shadowMap",B.camera.updateProjectionMatrix()}i.setRenderTarget(B.map),i.clear();let H=B.getViewportCount();for(let j=0;j<H;j++){let ht=B.getViewport(j);o.set(r.x*ht.x,r.y*ht.y,r.x*ht.z,r.y*ht.w),S.viewport(o),B.updateMatrices(D,j),n=B.getFrustum(),M(E,R,B.camera,D,this.type)}B.isPointLightShadow!==!0&&this.type===ts&&v(B,R),B.needsUpdate=!1}u=this.type,m.needsUpdate=!1,i.setRenderTarget(_,b,A)};function v(C,E){let R=t.update(g);d.defines.VSM_SAMPLES!==C.blurSamples&&(d.defines.VSM_SAMPLES=C.blurSamples,h.defines.VSM_SAMPLES=C.blurSamples,d.needsUpdate=!0,h.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new pi(s.x,s.y)),d.uniforms.shadow_pass.value=C.map.texture,d.uniforms.resolution.value=C.mapSize,d.uniforms.radius.value=C.radius,i.setRenderTarget(C.mapPass),i.clear(),i.renderBufferDirect(E,null,R,d,g,null),h.uniforms.shadow_pass.value=C.mapPass.texture,h.uniforms.resolution.value=C.mapSize,h.uniforms.radius.value=C.radius,i.setRenderTarget(C.map),i.clear(),i.renderBufferDirect(E,null,R,h,g,null)}function w(C,E,R,_){let b=null,A=R.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(A!==void 0)b=A;else if(b=R.isPointLight===!0?l:a,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){let S=b.uuid,L=E.uuid,U=c[S];U===void 0&&(U={},c[S]=U);let I=U[L];I===void 0&&(I=b.clone(),U[L]=I,E.addEventListener("dispose",y)),b=I}if(b.visible=E.visible,b.wireframe=E.wireframe,_===ts?b.side=E.shadowSide!==null?E.shadowSide:E.side:b.side=E.shadowSide!==null?E.shadowSide:p[E.side],b.alphaMap=E.alphaMap,b.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,b.map=E.map,b.clipShadows=E.clipShadows,b.clippingPlanes=E.clippingPlanes,b.clipIntersection=E.clipIntersection,b.displacementMap=E.displacementMap,b.displacementScale=E.displacementScale,b.displacementBias=E.displacementBias,b.wireframeLinewidth=E.wireframeLinewidth,b.linewidth=E.linewidth,R.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let S=i.properties.get(b);S.light=R}return b}function M(C,E,R,_,b){if(C.visible===!1)return;if(C.layers.test(E.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&b===ts)&&(!C.frustumCulled||n.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,C.matrixWorld);let L=t.update(C),U=C.material;if(Array.isArray(U)){let I=L.groups;for(let T=0,D=I.length;T<D;T++){let B=I[T],O=U[B.materialIndex];if(O&&O.visible){let H=w(C,O,_,b);C.onBeforeShadow(i,C,E,R,L,H,B),i.renderBufferDirect(R,null,L,H,C,B),C.onAfterShadow(i,C,E,R,L,H,B)}}}else if(U.visible){let I=w(C,U,_,b);C.onBeforeShadow(i,C,E,R,L,I,null),i.renderBufferDirect(R,null,L,I,C,null),C.onAfterShadow(i,C,E,R,L,I,null)}}let S=C.children;for(let L=0,U=S.length;L<U;L++)M(S[L],E,R,_,b)}function y(C){C.target.removeEventListener("dispose",y);for(let R in c){let _=c[R],b=C.target.uuid;b in _&&(_[b].dispose(),delete _[b])}}}var r_={[tf]:ef,[nf]:of,[sf]:af,[Sr]:rf,[ef]:tf,[of]:nf,[af]:sf,[rf]:Sr};function o_(i,t){function e(){let Z=!1,ft=new Re,ut=null,ot=new Re(0,0,0,0);return{setMask:function(pt){ut!==pt&&!Z&&(i.colorMask(pt,pt,pt,pt),ut=pt)},setLocked:function(pt){Z=pt},setClear:function(pt,vt,Dt,yt,Et){Et===!0&&(pt*=yt,vt*=yt,Dt*=yt),ft.set(pt,vt,Dt,yt),ot.equals(ft)===!1&&(i.clearColor(pt,vt,Dt,yt),ot.copy(ft))},reset:function(){Z=!1,ut=null,ot.set(-1,0,0,0)}}}function n(){let Z=!1,ft=!1,ut=null,ot=null,pt=null;return{setReversed:function(vt){if(ft!==vt){let Dt=t.get("EXT_clip_control");vt?Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.ZERO_TO_ONE_EXT):Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.NEGATIVE_ONE_TO_ONE_EXT),ft=vt;let yt=pt;pt=null,this.setClear(yt)}},getReversed:function(){return ft},setTest:function(vt){vt?F(i.DEPTH_TEST):Y(i.DEPTH_TEST)},setMask:function(vt){ut!==vt&&!Z&&(i.depthMask(vt),ut=vt)},setFunc:function(vt){if(ft&&(vt=r_[vt]),ot!==vt){switch(vt){case tf:i.depthFunc(i.NEVER);break;case ef:i.depthFunc(i.ALWAYS);break;case nf:i.depthFunc(i.LESS);break;case Sr:i.depthFunc(i.LEQUAL);break;case sf:i.depthFunc(i.EQUAL);break;case rf:i.depthFunc(i.GEQUAL);break;case of:i.depthFunc(i.GREATER);break;case af:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ot=vt}},setLocked:function(vt){Z=vt},setClear:function(vt){pt!==vt&&(ft&&(vt=1-vt),i.clearDepth(vt),pt=vt)},reset:function(){Z=!1,ut=null,ot=null,pt=null,ft=!1}}}function s(){let Z=!1,ft=null,ut=null,ot=null,pt=null,vt=null,Dt=null,yt=null,Et=null;return{setTest:function(Nt){Z||(Nt?F(i.STENCIL_TEST):Y(i.STENCIL_TEST))},setMask:function(Nt){ft!==Nt&&!Z&&(i.stencilMask(Nt),ft=Nt)},setFunc:function(Nt,Ot,Jt){(ut!==Nt||ot!==Ot||pt!==Jt)&&(i.stencilFunc(Nt,Ot,Jt),ut=Nt,ot=Ot,pt=Jt)},setOp:function(Nt,Ot,Jt){(vt!==Nt||Dt!==Ot||yt!==Jt)&&(i.stencilOp(Nt,Ot,Jt),vt=Nt,Dt=Ot,yt=Jt)},setLocked:function(Nt){Z=Nt},setClear:function(Nt){Et!==Nt&&(i.clearStencil(Nt),Et=Nt)},reset:function(){Z=!1,ft=null,ut=null,ot=null,pt=null,vt=null,Dt=null,yt=null,Et=null}}}let r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap,f={},p={},d=new WeakMap,h=[],x=null,g=!1,m=null,u=null,v=null,w=null,M=null,y=null,C=null,E=new qt(0,0,0),R=0,_=!1,b=null,A=null,S=null,L=null,U=null,I=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),T=!1,D=0,B=i.getParameter(i.VERSION);B.indexOf("WebGL")!==-1?(D=parseFloat(/^WebGL (\d)/.exec(B)[1]),T=D>=1):B.indexOf("OpenGL ES")!==-1&&(D=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),T=D>=2);let O=null,H={},j=i.getParameter(i.SCISSOR_BOX),ht=i.getParameter(i.VIEWPORT),st=new Re().fromArray(j),et=new Re().fromArray(ht);function ct(Z,ft,ut,ot){let pt=new Uint8Array(4),vt=i.createTexture();i.bindTexture(Z,vt),i.texParameteri(Z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(Z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Dt=0;Dt<ut;Dt++)Z===i.TEXTURE_3D||Z===i.TEXTURE_2D_ARRAY?i.texImage3D(ft,0,i.RGBA,1,1,ot,0,i.RGBA,i.UNSIGNED_BYTE,pt):i.texImage2D(ft+Dt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,pt);return vt}let it={};it[i.TEXTURE_2D]=ct(i.TEXTURE_2D,i.TEXTURE_2D,1),it[i.TEXTURE_CUBE_MAP]=ct(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),it[i.TEXTURE_2D_ARRAY]=ct(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),it[i.TEXTURE_3D]=ct(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),F(i.DEPTH_TEST),o.setFunc(Sr),Lt(!1),q(Du),F(i.CULL_FACE),At(bs);function F(Z){f[Z]!==!0&&(i.enable(Z),f[Z]=!0)}function Y(Z){f[Z]!==!1&&(i.disable(Z),f[Z]=!1)}function J(Z,ft){return p[Z]!==ft?(i.bindFramebuffer(Z,ft),p[Z]=ft,Z===i.DRAW_FRAMEBUFFER&&(p[i.FRAMEBUFFER]=ft),Z===i.FRAMEBUFFER&&(p[i.DRAW_FRAMEBUFFER]=ft),!0):!1}function X(Z,ft){let ut=h,ot=!1;if(Z){ut=d.get(ft),ut===void 0&&(ut=[],d.set(ft,ut));let pt=Z.textures;if(ut.length!==pt.length||ut[0]!==i.COLOR_ATTACHMENT0){for(let vt=0,Dt=pt.length;vt<Dt;vt++)ut[vt]=i.COLOR_ATTACHMENT0+vt;ut.length=pt.length,ot=!0}}else ut[0]!==i.BACK&&(ut[0]=i.BACK,ot=!0);ot&&i.drawBuffers(ut)}function at(Z){return x!==Z?(i.useProgram(Z),x=Z,!0):!1}let St={[Js]:i.FUNC_ADD,[Op]:i.FUNC_SUBTRACT,[zp]:i.FUNC_REVERSE_SUBTRACT};St[kp]=i.MIN,St[Vp]=i.MAX;let z={[Gp]:i.ZERO,[Hp]:i.ONE,[Wp]:i.SRC_COLOR,[Sl]:i.SRC_ALPHA,[$p]:i.SRC_ALPHA_SATURATE,[Zp]:i.DST_COLOR,[qp]:i.DST_ALPHA,[Xp]:i.ONE_MINUS_SRC_COLOR,[wl]:i.ONE_MINUS_SRC_ALPHA,[Jp]:i.ONE_MINUS_DST_COLOR,[Yp]:i.ONE_MINUS_DST_ALPHA,[jp]:i.CONSTANT_COLOR,[Kp]:i.ONE_MINUS_CONSTANT_COLOR,[Qp]:i.CONSTANT_ALPHA,[t0]:i.ONE_MINUS_CONSTANT_ALPHA};function At(Z,ft,ut,ot,pt,vt,Dt,yt,Et,Nt){if(Z===bs){g===!0&&(Y(i.BLEND),g=!1);return}if(g===!1&&(F(i.BLEND),g=!0),Z!==Bp){if(Z!==m||Nt!==_){if((u!==Js||M!==Js)&&(i.blendEquation(i.FUNC_ADD),u=Js,M=Js),Nt)switch(Z){case br:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case mn:i.blendFunc(i.ONE,i.ONE);break;case Uu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Nu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",Z);break}else switch(Z){case br:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case mn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Uu:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Nu:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",Z);break}v=null,w=null,y=null,C=null,E.set(0,0,0),R=0,m=Z,_=Nt}return}pt=pt||ft,vt=vt||ut,Dt=Dt||ot,(ft!==u||pt!==M)&&(i.blendEquationSeparate(St[ft],St[pt]),u=ft,M=pt),(ut!==v||ot!==w||vt!==y||Dt!==C)&&(i.blendFuncSeparate(z[ut],z[ot],z[vt],z[Dt]),v=ut,w=ot,y=vt,C=Dt),(yt.equals(E)===!1||Et!==R)&&(i.blendColor(yt.r,yt.g,yt.b,Et),E.copy(yt),R=Et),m=Z,_=!1}function It(Z,ft){Z.side===he?Y(i.CULL_FACE):F(i.CULL_FACE);let ut=Z.side===vn;ft&&(ut=!ut),Lt(ut),Z.blending===br&&Z.transparent===!1?At(bs):At(Z.blending,Z.blendEquation,Z.blendSrc,Z.blendDst,Z.blendEquationAlpha,Z.blendSrcAlpha,Z.blendDstAlpha,Z.blendColor,Z.blendAlpha,Z.premultipliedAlpha),o.setFunc(Z.depthFunc),o.setTest(Z.depthTest),o.setMask(Z.depthWrite),r.setMask(Z.colorWrite);let ot=Z.stencilWrite;a.setTest(ot),ot&&(a.setMask(Z.stencilWriteMask),a.setFunc(Z.stencilFunc,Z.stencilRef,Z.stencilFuncMask),a.setOp(Z.stencilFail,Z.stencilZFail,Z.stencilZPass)),G(Z.polygonOffset,Z.polygonOffsetFactor,Z.polygonOffsetUnits),Z.alphaToCoverage===!0?F(i.SAMPLE_ALPHA_TO_COVERAGE):Y(i.SAMPLE_ALPHA_TO_COVERAGE)}function Lt(Z){b!==Z&&(Z?i.frontFace(i.CW):i.frontFace(i.CCW),b=Z)}function q(Z){Z!==Up?(F(i.CULL_FACE),Z!==A&&(Z===Du?i.cullFace(i.BACK):Z===Np?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Y(i.CULL_FACE),A=Z}function Q(Z){Z!==S&&(T&&i.lineWidth(Z),S=Z)}function G(Z,ft,ut){Z?(F(i.POLYGON_OFFSET_FILL),(L!==ft||U!==ut)&&(i.polygonOffset(ft,ut),L=ft,U=ut)):Y(i.POLYGON_OFFSET_FILL)}function tt(Z){Z?F(i.SCISSOR_TEST):Y(i.SCISSOR_TEST)}function lt(Z){Z===void 0&&(Z=i.TEXTURE0+I-1),O!==Z&&(i.activeTexture(Z),O=Z)}function gt(Z,ft,ut){ut===void 0&&(O===null?ut=i.TEXTURE0+I-1:ut=O);let ot=H[ut];ot===void 0&&(ot={type:void 0,texture:void 0},H[ut]=ot),(ot.type!==Z||ot.texture!==ft)&&(O!==ut&&(i.activeTexture(ut),O=ut),i.bindTexture(Z,ft||it[Z]),ot.type=Z,ot.texture=ft)}function N(){let Z=H[O];Z!==void 0&&Z.type!==void 0&&(i.bindTexture(Z.type,null),Z.type=void 0,Z.texture=void 0)}function P(){try{i.compressedTexImage2D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function W(){try{i.compressedTexImage3D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function rt(){try{i.texSubImage2D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function k(){try{i.texSubImage3D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function K(){try{i.compressedTexSubImage2D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function xt(){try{i.compressedTexSubImage3D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function nt(){try{i.texStorage2D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function _t(){try{i.texStorage3D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function Rt(){try{i.texImage2D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function wt(){try{i.texImage3D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function Pt(Z){st.equals(Z)===!1&&(i.scissor(Z.x,Z.y,Z.z,Z.w),st.copy(Z))}function Vt(Z){et.equals(Z)===!1&&(i.viewport(Z.x,Z.y,Z.z,Z.w),et.copy(Z))}function Bt(Z,ft){let ut=c.get(ft);ut===void 0&&(ut=new WeakMap,c.set(ft,ut));let ot=ut.get(Z);ot===void 0&&(ot=i.getUniformBlockIndex(ft,Z.name),ut.set(Z,ot))}function Ct(Z,ft){let ot=c.get(ft).get(Z);l.get(ft)!==ot&&(i.uniformBlockBinding(ft,ot,Z.__bindingPointIndex),l.set(ft,ot))}function kt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),f={},O=null,H={},p={},d=new WeakMap,h=[],x=null,g=!1,m=null,u=null,v=null,w=null,M=null,y=null,C=null,E=new qt(0,0,0),R=0,_=!1,b=null,A=null,S=null,L=null,U=null,st.set(0,0,i.canvas.width,i.canvas.height),et.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:F,disable:Y,bindFramebuffer:J,drawBuffers:X,useProgram:at,setBlending:At,setMaterial:It,setFlipSided:Lt,setCullFace:q,setLineWidth:Q,setPolygonOffset:G,setScissorTest:tt,activeTexture:lt,bindTexture:gt,unbindTexture:N,compressedTexImage2D:P,compressedTexImage3D:W,texImage2D:Rt,texImage3D:wt,updateUBOMapping:Bt,uniformBlockBinding:Ct,texStorage2D:nt,texStorage3D:_t,texSubImage2D:rt,texSubImage3D:k,compressedTexSubImage2D:K,compressedTexSubImage3D:xt,scissor:Pt,viewport:Vt,reset:kt}}function a_(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Yt,f=new WeakMap,p,d=new WeakMap,h=!1;try{h=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(N,P){return h?new OffscreenCanvas(N,P):Ao("canvas")}function g(N,P,W){let rt=1,k=gt(N);if((k.width>W||k.height>W)&&(rt=W/Math.max(k.width,k.height)),rt<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let K=Math.floor(rt*k.width),xt=Math.floor(rt*k.height);p===void 0&&(p=x(K,xt));let nt=P?x(K,xt):p;return nt.width=K,nt.height=xt,nt.getContext("2d").drawImage(N,0,0,K,xt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+k.width+"x"+k.height+") to ("+K+"x"+xt+")."),nt}else return"data"in N&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+k.width+"x"+k.height+")."),N;return N}function m(N){return N.generateMipmaps}function u(N){i.generateMipmap(N)}function v(N){return N.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?i.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(N,P,W,rt,k=!1){if(N!==null){if(i[N]!==void 0)return i[N];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let K=P;if(P===i.RED&&(W===i.FLOAT&&(K=i.R32F),W===i.HALF_FLOAT&&(K=i.R16F),W===i.UNSIGNED_BYTE&&(K=i.R8)),P===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(K=i.R8UI),W===i.UNSIGNED_SHORT&&(K=i.R16UI),W===i.UNSIGNED_INT&&(K=i.R32UI),W===i.BYTE&&(K=i.R8I),W===i.SHORT&&(K=i.R16I),W===i.INT&&(K=i.R32I)),P===i.RG&&(W===i.FLOAT&&(K=i.RG32F),W===i.HALF_FLOAT&&(K=i.RG16F),W===i.UNSIGNED_BYTE&&(K=i.RG8)),P===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(K=i.RG8UI),W===i.UNSIGNED_SHORT&&(K=i.RG16UI),W===i.UNSIGNED_INT&&(K=i.RG32UI),W===i.BYTE&&(K=i.RG8I),W===i.SHORT&&(K=i.RG16I),W===i.INT&&(K=i.RG32I)),P===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(K=i.RGB8UI),W===i.UNSIGNED_SHORT&&(K=i.RGB16UI),W===i.UNSIGNED_INT&&(K=i.RGB32UI),W===i.BYTE&&(K=i.RGB8I),W===i.SHORT&&(K=i.RGB16I),W===i.INT&&(K=i.RGB32I)),P===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),W===i.UNSIGNED_INT&&(K=i.RGBA32UI),W===i.BYTE&&(K=i.RGBA8I),W===i.SHORT&&(K=i.RGBA16I),W===i.INT&&(K=i.RGBA32I)),P===i.RGB&&(W===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),W===i.UNSIGNED_INT_10F_11F_11F_REV&&(K=i.R11F_G11F_B10F)),P===i.RGBA){let xt=k?Ba:Pe.getTransfer(rt);W===i.FLOAT&&(K=i.RGBA32F),W===i.HALF_FLOAT&&(K=i.RGBA16F),W===i.UNSIGNED_BYTE&&(K=xt===Ne?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function M(N,P){let W;return N?P===null||P===er||P===Vo?W=i.DEPTH24_STENCIL8:P===Bi?W=i.DEPTH32F_STENCIL8:P===zo&&(W=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):P===null||P===er||P===Vo?W=i.DEPTH_COMPONENT24:P===Bi?W=i.DEPTH_COMPONENT32F:P===zo&&(W=i.DEPTH_COMPONENT16),W}function y(N,P){return m(N)===!0||N.isFramebufferTexture&&N.minFilter!==Hn&&N.minFilter!==Fn?Math.log2(Math.max(P.width,P.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?P.mipmaps.length:1}function C(N){let P=N.target;P.removeEventListener("dispose",C),R(P),P.isVideoTexture&&f.delete(P)}function E(N){let P=N.target;P.removeEventListener("dispose",E),b(P)}function R(N){let P=n.get(N);if(P.__webglInit===void 0)return;let W=N.source,rt=d.get(W);if(rt){let k=rt[P.__cacheKey];k.usedTimes--,k.usedTimes===0&&_(N),Object.keys(rt).length===0&&d.delete(W)}n.remove(N)}function _(N){let P=n.get(N);i.deleteTexture(P.__webglTexture);let W=N.source,rt=d.get(W);delete rt[P.__cacheKey],o.memory.textures--}function b(N){let P=n.get(N);if(N.depthTexture&&(N.depthTexture.dispose(),n.remove(N.depthTexture)),N.isWebGLCubeRenderTarget)for(let rt=0;rt<6;rt++){if(Array.isArray(P.__webglFramebuffer[rt]))for(let k=0;k<P.__webglFramebuffer[rt].length;k++)i.deleteFramebuffer(P.__webglFramebuffer[rt][k]);else i.deleteFramebuffer(P.__webglFramebuffer[rt]);P.__webglDepthbuffer&&i.deleteRenderbuffer(P.__webglDepthbuffer[rt])}else{if(Array.isArray(P.__webglFramebuffer))for(let rt=0;rt<P.__webglFramebuffer.length;rt++)i.deleteFramebuffer(P.__webglFramebuffer[rt]);else i.deleteFramebuffer(P.__webglFramebuffer);if(P.__webglDepthbuffer&&i.deleteRenderbuffer(P.__webglDepthbuffer),P.__webglMultisampledFramebuffer&&i.deleteFramebuffer(P.__webglMultisampledFramebuffer),P.__webglColorRenderbuffer)for(let rt=0;rt<P.__webglColorRenderbuffer.length;rt++)P.__webglColorRenderbuffer[rt]&&i.deleteRenderbuffer(P.__webglColorRenderbuffer[rt]);P.__webglDepthRenderbuffer&&i.deleteRenderbuffer(P.__webglDepthRenderbuffer)}let W=N.textures;for(let rt=0,k=W.length;rt<k;rt++){let K=n.get(W[rt]);K.__webglTexture&&(i.deleteTexture(K.__webglTexture),o.memory.textures--),n.remove(W[rt])}n.remove(N)}let A=0;function S(){A=0}function L(){let N=A;return N>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+N+" texture units while this GPU supports only "+s.maxTextures),A+=1,N}function U(N){let P=[];return P.push(N.wrapS),P.push(N.wrapT),P.push(N.wrapR||0),P.push(N.magFilter),P.push(N.minFilter),P.push(N.anisotropy),P.push(N.internalFormat),P.push(N.format),P.push(N.type),P.push(N.generateMipmaps),P.push(N.premultiplyAlpha),P.push(N.flipY),P.push(N.unpackAlignment),P.push(N.colorSpace),P.join()}function I(N,P){let W=n.get(N);if(N.isVideoTexture&&tt(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&W.__version!==N.version){let rt=N.image;if(rt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(rt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{it(W,N,P);return}}else N.isExternalTexture&&(W.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+P)}function T(N,P){let W=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&W.__version!==N.version){it(W,N,P);return}e.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+P)}function D(N,P){let W=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&W.__version!==N.version){it(W,N,P);return}e.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+P)}function B(N,P){let W=n.get(N);if(N.version>0&&W.__version!==N.version){F(W,N,P);return}e.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+P)}let O={[$s]:i.REPEAT,[Zs]:i.CLAMP_TO_EDGE,[So]:i.MIRRORED_REPEAT},H={[Hn]:i.NEAREST,[f0]:i.NEAREST_MIPMAP_NEAREST,[lc]:i.NEAREST_MIPMAP_LINEAR,[Fn]:i.LINEAR,[hf]:i.LINEAR_MIPMAP_NEAREST,[yi]:i.LINEAR_MIPMAP_LINEAR},j={[p0]:i.NEVER,[v0]:i.ALWAYS,[m0]:i.LESS,[Wu]:i.LEQUAL,[g0]:i.EQUAL,[_0]:i.GEQUAL,[x0]:i.GREATER,[y0]:i.NOTEQUAL};function ht(N,P){if(P.type===Bi&&t.has("OES_texture_float_linear")===!1&&(P.magFilter===Fn||P.magFilter===hf||P.magFilter===lc||P.magFilter===yi||P.minFilter===Fn||P.minFilter===hf||P.minFilter===lc||P.minFilter===yi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(N,i.TEXTURE_WRAP_S,O[P.wrapS]),i.texParameteri(N,i.TEXTURE_WRAP_T,O[P.wrapT]),(N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY)&&i.texParameteri(N,i.TEXTURE_WRAP_R,O[P.wrapR]),i.texParameteri(N,i.TEXTURE_MAG_FILTER,H[P.magFilter]),i.texParameteri(N,i.TEXTURE_MIN_FILTER,H[P.minFilter]),P.compareFunction&&(i.texParameteri(N,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(N,i.TEXTURE_COMPARE_FUNC,j[P.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(P.magFilter===Hn||P.minFilter!==lc&&P.minFilter!==yi||P.type===Bi&&t.has("OES_texture_float_linear")===!1)return;if(P.anisotropy>1||n.get(P).__currentAnisotropy){let W=t.get("EXT_texture_filter_anisotropic");i.texParameterf(N,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(P.anisotropy,s.getMaxAnisotropy())),n.get(P).__currentAnisotropy=P.anisotropy}}}function st(N,P){let W=!1;N.__webglInit===void 0&&(N.__webglInit=!0,P.addEventListener("dispose",C));let rt=P.source,k=d.get(rt);k===void 0&&(k={},d.set(rt,k));let K=U(P);if(K!==N.__cacheKey){k[K]===void 0&&(k[K]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,W=!0),k[K].usedTimes++;let xt=k[N.__cacheKey];xt!==void 0&&(k[N.__cacheKey].usedTimes--,xt.usedTimes===0&&_(P)),N.__cacheKey=K,N.__webglTexture=k[K].texture}return W}function et(N,P,W){return Math.floor(Math.floor(N/W)/P)}function ct(N,P,W,rt){let K=N.updateRanges;if(K.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,P.width,P.height,W,rt,P.data);else{K.sort((wt,Pt)=>wt.start-Pt.start);let xt=0;for(let wt=1;wt<K.length;wt++){let Pt=K[xt],Vt=K[wt],Bt=Pt.start+Pt.count,Ct=et(Vt.start,P.width,4),kt=et(Pt.start,P.width,4);Vt.start<=Bt+1&&Ct===kt&&et(Vt.start+Vt.count-1,P.width,4)===Ct?Pt.count=Math.max(Pt.count,Vt.start+Vt.count-Pt.start):(++xt,K[xt]=Vt)}K.length=xt+1;let nt=i.getParameter(i.UNPACK_ROW_LENGTH),_t=i.getParameter(i.UNPACK_SKIP_PIXELS),Rt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,P.width);for(let wt=0,Pt=K.length;wt<Pt;wt++){let Vt=K[wt],Bt=Math.floor(Vt.start/4),Ct=Math.ceil(Vt.count/4),kt=Bt%P.width,Z=Math.floor(Bt/P.width),ft=Ct,ut=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,kt),i.pixelStorei(i.UNPACK_SKIP_ROWS,Z),e.texSubImage2D(i.TEXTURE_2D,0,kt,Z,ft,ut,W,rt,P.data)}N.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,nt),i.pixelStorei(i.UNPACK_SKIP_PIXELS,_t),i.pixelStorei(i.UNPACK_SKIP_ROWS,Rt)}}function it(N,P,W){let rt=i.TEXTURE_2D;(P.isDataArrayTexture||P.isCompressedArrayTexture)&&(rt=i.TEXTURE_2D_ARRAY),P.isData3DTexture&&(rt=i.TEXTURE_3D);let k=st(N,P),K=P.source;e.bindTexture(rt,N.__webglTexture,i.TEXTURE0+W);let xt=n.get(K);if(K.version!==xt.__version||k===!0){e.activeTexture(i.TEXTURE0+W);let nt=Pe.getPrimaries(Pe.workingColorSpace),_t=P.colorSpace===ws?null:Pe.getPrimaries(P.colorSpace),Rt=P.colorSpace===ws||nt===_t?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,P.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,P.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Rt);let wt=g(P.image,!1,s.maxTextureSize);wt=lt(P,wt);let Pt=r.convert(P.format,P.colorSpace),Vt=r.convert(P.type),Bt=w(P.internalFormat,Pt,Vt,P.colorSpace,P.isVideoTexture);ht(rt,P);let Ct,kt=P.mipmaps,Z=P.isVideoTexture!==!0,ft=xt.__version===void 0||k===!0,ut=K.dataReady,ot=y(P,wt);if(P.isDepthTexture)Bt=M(P.format===Go,P.type),ft&&(Z?e.texStorage2D(i.TEXTURE_2D,1,Bt,wt.width,wt.height):e.texImage2D(i.TEXTURE_2D,0,Bt,wt.width,wt.height,0,Pt,Vt,null));else if(P.isDataTexture)if(kt.length>0){Z&&ft&&e.texStorage2D(i.TEXTURE_2D,ot,Bt,kt[0].width,kt[0].height);for(let pt=0,vt=kt.length;pt<vt;pt++)Ct=kt[pt],Z?ut&&e.texSubImage2D(i.TEXTURE_2D,pt,0,0,Ct.width,Ct.height,Pt,Vt,Ct.data):e.texImage2D(i.TEXTURE_2D,pt,Bt,Ct.width,Ct.height,0,Pt,Vt,Ct.data);P.generateMipmaps=!1}else Z?(ft&&e.texStorage2D(i.TEXTURE_2D,ot,Bt,wt.width,wt.height),ut&&ct(P,wt,Pt,Vt)):e.texImage2D(i.TEXTURE_2D,0,Bt,wt.width,wt.height,0,Pt,Vt,wt.data);else if(P.isCompressedTexture)if(P.isCompressedArrayTexture){Z&&ft&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ot,Bt,kt[0].width,kt[0].height,wt.depth);for(let pt=0,vt=kt.length;pt<vt;pt++)if(Ct=kt[pt],P.format!==qn)if(Pt!==null)if(Z){if(ut)if(P.layerUpdates.size>0){let Dt=Ku(Ct.width,Ct.height,P.format,P.type);for(let yt of P.layerUpdates){let Et=Ct.data.subarray(yt*Dt/Ct.data.BYTES_PER_ELEMENT,(yt+1)*Dt/Ct.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pt,0,0,yt,Ct.width,Ct.height,1,Pt,Et)}P.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pt,0,0,0,Ct.width,Ct.height,wt.depth,Pt,Ct.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,pt,Bt,Ct.width,Ct.height,wt.depth,0,Ct.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Z?ut&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,pt,0,0,0,Ct.width,Ct.height,wt.depth,Pt,Vt,Ct.data):e.texImage3D(i.TEXTURE_2D_ARRAY,pt,Bt,Ct.width,Ct.height,wt.depth,0,Pt,Vt,Ct.data)}else{Z&&ft&&e.texStorage2D(i.TEXTURE_2D,ot,Bt,kt[0].width,kt[0].height);for(let pt=0,vt=kt.length;pt<vt;pt++)Ct=kt[pt],P.format!==qn?Pt!==null?Z?ut&&e.compressedTexSubImage2D(i.TEXTURE_2D,pt,0,0,Ct.width,Ct.height,Pt,Ct.data):e.compressedTexImage2D(i.TEXTURE_2D,pt,Bt,Ct.width,Ct.height,0,Ct.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Z?ut&&e.texSubImage2D(i.TEXTURE_2D,pt,0,0,Ct.width,Ct.height,Pt,Vt,Ct.data):e.texImage2D(i.TEXTURE_2D,pt,Bt,Ct.width,Ct.height,0,Pt,Vt,Ct.data)}else if(P.isDataArrayTexture)if(Z){if(ft&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ot,Bt,wt.width,wt.height,wt.depth),ut)if(P.layerUpdates.size>0){let pt=Ku(wt.width,wt.height,P.format,P.type);for(let vt of P.layerUpdates){let Dt=wt.data.subarray(vt*pt/wt.data.BYTES_PER_ELEMENT,(vt+1)*pt/wt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,vt,wt.width,wt.height,1,Pt,Vt,Dt)}P.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,wt.width,wt.height,wt.depth,Pt,Vt,wt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Bt,wt.width,wt.height,wt.depth,0,Pt,Vt,wt.data);else if(P.isData3DTexture)Z?(ft&&e.texStorage3D(i.TEXTURE_3D,ot,Bt,wt.width,wt.height,wt.depth),ut&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,wt.width,wt.height,wt.depth,Pt,Vt,wt.data)):e.texImage3D(i.TEXTURE_3D,0,Bt,wt.width,wt.height,wt.depth,0,Pt,Vt,wt.data);else if(P.isFramebufferTexture){if(ft)if(Z)e.texStorage2D(i.TEXTURE_2D,ot,Bt,wt.width,wt.height);else{let pt=wt.width,vt=wt.height;for(let Dt=0;Dt<ot;Dt++)e.texImage2D(i.TEXTURE_2D,Dt,Bt,pt,vt,0,Pt,Vt,null),pt>>=1,vt>>=1}}else if(kt.length>0){if(Z&&ft){let pt=gt(kt[0]);e.texStorage2D(i.TEXTURE_2D,ot,Bt,pt.width,pt.height)}for(let pt=0,vt=kt.length;pt<vt;pt++)Ct=kt[pt],Z?ut&&e.texSubImage2D(i.TEXTURE_2D,pt,0,0,Pt,Vt,Ct):e.texImage2D(i.TEXTURE_2D,pt,Bt,Pt,Vt,Ct);P.generateMipmaps=!1}else if(Z){if(ft){let pt=gt(wt);e.texStorage2D(i.TEXTURE_2D,ot,Bt,pt.width,pt.height)}ut&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Pt,Vt,wt)}else e.texImage2D(i.TEXTURE_2D,0,Bt,Pt,Vt,wt);m(P)&&u(rt),xt.__version=K.version,P.onUpdate&&P.onUpdate(P)}N.__version=P.version}function F(N,P,W){if(P.image.length!==6)return;let rt=st(N,P),k=P.source;e.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+W);let K=n.get(k);if(k.version!==K.__version||rt===!0){e.activeTexture(i.TEXTURE0+W);let xt=Pe.getPrimaries(Pe.workingColorSpace),nt=P.colorSpace===ws?null:Pe.getPrimaries(P.colorSpace),_t=P.colorSpace===ws||xt===nt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,P.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,P.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,_t);let Rt=P.isCompressedTexture||P.image[0].isCompressedTexture,wt=P.image[0]&&P.image[0].isDataTexture,Pt=[];for(let vt=0;vt<6;vt++)!Rt&&!wt?Pt[vt]=g(P.image[vt],!0,s.maxCubemapSize):Pt[vt]=wt?P.image[vt].image:P.image[vt],Pt[vt]=lt(P,Pt[vt]);let Vt=Pt[0],Bt=r.convert(P.format,P.colorSpace),Ct=r.convert(P.type),kt=w(P.internalFormat,Bt,Ct,P.colorSpace),Z=P.isVideoTexture!==!0,ft=K.__version===void 0||rt===!0,ut=k.dataReady,ot=y(P,Vt);ht(i.TEXTURE_CUBE_MAP,P);let pt;if(Rt){Z&&ft&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ot,kt,Vt.width,Vt.height);for(let vt=0;vt<6;vt++){pt=Pt[vt].mipmaps;for(let Dt=0;Dt<pt.length;Dt++){let yt=pt[Dt];P.format!==qn?Bt!==null?Z?ut&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Dt,0,0,yt.width,yt.height,Bt,yt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Dt,kt,yt.width,yt.height,0,yt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Z?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Dt,0,0,yt.width,yt.height,Bt,Ct,yt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Dt,kt,yt.width,yt.height,0,Bt,Ct,yt.data)}}}else{if(pt=P.mipmaps,Z&&ft){pt.length>0&&ot++;let vt=gt(Pt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ot,kt,vt.width,vt.height)}for(let vt=0;vt<6;vt++)if(wt){Z?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,Pt[vt].width,Pt[vt].height,Bt,Ct,Pt[vt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,kt,Pt[vt].width,Pt[vt].height,0,Bt,Ct,Pt[vt].data);for(let Dt=0;Dt<pt.length;Dt++){let Et=pt[Dt].image[vt].image;Z?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Dt+1,0,0,Et.width,Et.height,Bt,Ct,Et.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Dt+1,kt,Et.width,Et.height,0,Bt,Ct,Et.data)}}else{Z?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,Bt,Ct,Pt[vt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,kt,Bt,Ct,Pt[vt]);for(let Dt=0;Dt<pt.length;Dt++){let yt=pt[Dt];Z?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Dt+1,0,0,Bt,Ct,yt.image[vt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Dt+1,kt,Bt,Ct,yt.image[vt])}}}m(P)&&u(i.TEXTURE_CUBE_MAP),K.__version=k.version,P.onUpdate&&P.onUpdate(P)}N.__version=P.version}function Y(N,P,W,rt,k,K){let xt=r.convert(W.format,W.colorSpace),nt=r.convert(W.type),_t=w(W.internalFormat,xt,nt,W.colorSpace),Rt=n.get(P),wt=n.get(W);if(wt.__renderTarget=P,!Rt.__hasExternalTextures){let Pt=Math.max(1,P.width>>K),Vt=Math.max(1,P.height>>K);k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?e.texImage3D(k,K,_t,Pt,Vt,P.depth,0,xt,nt,null):e.texImage2D(k,K,_t,Pt,Vt,0,xt,nt,null)}e.bindFramebuffer(i.FRAMEBUFFER,N),G(P)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,rt,k,wt.__webglTexture,0,Q(P)):(k===i.TEXTURE_2D||k>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&k<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,rt,k,wt.__webglTexture,K),e.bindFramebuffer(i.FRAMEBUFFER,null)}function J(N,P,W){if(i.bindRenderbuffer(i.RENDERBUFFER,N),P.depthBuffer){let rt=P.depthTexture,k=rt&&rt.isDepthTexture?rt.type:null,K=M(P.stencilBuffer,k),xt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,nt=Q(P);G(P)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,nt,K,P.width,P.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,nt,K,P.width,P.height):i.renderbufferStorage(i.RENDERBUFFER,K,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,xt,i.RENDERBUFFER,N)}else{let rt=P.textures;for(let k=0;k<rt.length;k++){let K=rt[k],xt=r.convert(K.format,K.colorSpace),nt=r.convert(K.type),_t=w(K.internalFormat,xt,nt,K.colorSpace),Rt=Q(P);W&&G(P)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Rt,_t,P.width,P.height):G(P)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Rt,_t,P.width,P.height):i.renderbufferStorage(i.RENDERBUFFER,_t,P.width,P.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function X(N,P){if(P&&P.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,N),!(P.depthTexture&&P.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let rt=n.get(P.depthTexture);rt.__renderTarget=P,(!rt.__webglTexture||P.depthTexture.image.width!==P.width||P.depthTexture.image.height!==P.height)&&(P.depthTexture.image.width=P.width,P.depthTexture.image.height=P.height,P.depthTexture.needsUpdate=!0),I(P.depthTexture,0);let k=rt.__webglTexture,K=Q(P);if(P.depthTexture.format===wo)G(P)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,k,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,k,0);else if(P.depthTexture.format===Go)G(P)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,k,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,k,0);else throw new Error("Unknown depthTexture format")}function at(N){let P=n.get(N),W=N.isWebGLCubeRenderTarget===!0;if(P.__boundDepthTexture!==N.depthTexture){let rt=N.depthTexture;if(P.__depthDisposeCallback&&P.__depthDisposeCallback(),rt){let k=()=>{delete P.__boundDepthTexture,delete P.__depthDisposeCallback,rt.removeEventListener("dispose",k)};rt.addEventListener("dispose",k),P.__depthDisposeCallback=k}P.__boundDepthTexture=rt}if(N.depthTexture&&!P.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");let rt=N.texture.mipmaps;rt&&rt.length>0?X(P.__webglFramebuffer[0],N):X(P.__webglFramebuffer,N)}else if(W){P.__webglDepthbuffer=[];for(let rt=0;rt<6;rt++)if(e.bindFramebuffer(i.FRAMEBUFFER,P.__webglFramebuffer[rt]),P.__webglDepthbuffer[rt]===void 0)P.__webglDepthbuffer[rt]=i.createRenderbuffer(),J(P.__webglDepthbuffer[rt],N,!1);else{let k=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=P.__webglDepthbuffer[rt];i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,k,i.RENDERBUFFER,K)}}else{let rt=N.texture.mipmaps;if(rt&&rt.length>0?e.bindFramebuffer(i.FRAMEBUFFER,P.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,P.__webglFramebuffer),P.__webglDepthbuffer===void 0)P.__webglDepthbuffer=i.createRenderbuffer(),J(P.__webglDepthbuffer,N,!1);else{let k=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=P.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,k,i.RENDERBUFFER,K)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function St(N,P,W){let rt=n.get(N);P!==void 0&&Y(rt.__webglFramebuffer,N,N.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&at(N)}function z(N){let P=N.texture,W=n.get(N),rt=n.get(P);N.addEventListener("dispose",E);let k=N.textures,K=N.isWebGLCubeRenderTarget===!0,xt=k.length>1;if(xt||(rt.__webglTexture===void 0&&(rt.__webglTexture=i.createTexture()),rt.__version=P.version,o.memory.textures++),K){W.__webglFramebuffer=[];for(let nt=0;nt<6;nt++)if(P.mipmaps&&P.mipmaps.length>0){W.__webglFramebuffer[nt]=[];for(let _t=0;_t<P.mipmaps.length;_t++)W.__webglFramebuffer[nt][_t]=i.createFramebuffer()}else W.__webglFramebuffer[nt]=i.createFramebuffer()}else{if(P.mipmaps&&P.mipmaps.length>0){W.__webglFramebuffer=[];for(let nt=0;nt<P.mipmaps.length;nt++)W.__webglFramebuffer[nt]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(xt)for(let nt=0,_t=k.length;nt<_t;nt++){let Rt=n.get(k[nt]);Rt.__webglTexture===void 0&&(Rt.__webglTexture=i.createTexture(),o.memory.textures++)}if(N.samples>0&&G(N)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let nt=0;nt<k.length;nt++){let _t=k[nt];W.__webglColorRenderbuffer[nt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[nt]);let Rt=r.convert(_t.format,_t.colorSpace),wt=r.convert(_t.type),Pt=w(_t.internalFormat,Rt,wt,_t.colorSpace,N.isXRRenderTarget===!0),Vt=Q(N);i.renderbufferStorageMultisample(i.RENDERBUFFER,Vt,Pt,N.width,N.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+nt,i.RENDERBUFFER,W.__webglColorRenderbuffer[nt])}i.bindRenderbuffer(i.RENDERBUFFER,null),N.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),J(W.__webglDepthRenderbuffer,N,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(K){e.bindTexture(i.TEXTURE_CUBE_MAP,rt.__webglTexture),ht(i.TEXTURE_CUBE_MAP,P);for(let nt=0;nt<6;nt++)if(P.mipmaps&&P.mipmaps.length>0)for(let _t=0;_t<P.mipmaps.length;_t++)Y(W.__webglFramebuffer[nt][_t],N,P,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,_t);else Y(W.__webglFramebuffer[nt],N,P,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0);m(P)&&u(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(xt){for(let nt=0,_t=k.length;nt<_t;nt++){let Rt=k[nt],wt=n.get(Rt),Pt=i.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(Pt=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Pt,wt.__webglTexture),ht(Pt,Rt),Y(W.__webglFramebuffer,N,Rt,i.COLOR_ATTACHMENT0+nt,Pt,0),m(Rt)&&u(Pt)}e.unbindTexture()}else{let nt=i.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(nt=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(nt,rt.__webglTexture),ht(nt,P),P.mipmaps&&P.mipmaps.length>0)for(let _t=0;_t<P.mipmaps.length;_t++)Y(W.__webglFramebuffer[_t],N,P,i.COLOR_ATTACHMENT0,nt,_t);else Y(W.__webglFramebuffer,N,P,i.COLOR_ATTACHMENT0,nt,0);m(P)&&u(nt),e.unbindTexture()}N.depthBuffer&&at(N)}function At(N){let P=N.textures;for(let W=0,rt=P.length;W<rt;W++){let k=P[W];if(m(k)){let K=v(N),xt=n.get(k).__webglTexture;e.bindTexture(K,xt),u(K),e.unbindTexture()}}}let It=[],Lt=[];function q(N){if(N.samples>0){if(G(N)===!1){let P=N.textures,W=N.width,rt=N.height,k=i.COLOR_BUFFER_BIT,K=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xt=n.get(N),nt=P.length>1;if(nt)for(let Rt=0;Rt<P.length;Rt++)e.bindFramebuffer(i.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,xt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,xt.__webglMultisampledFramebuffer);let _t=N.texture.mipmaps;_t&&_t.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,xt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,xt.__webglFramebuffer);for(let Rt=0;Rt<P.length;Rt++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(k|=i.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(k|=i.STENCIL_BUFFER_BIT)),nt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,xt.__webglColorRenderbuffer[Rt]);let wt=n.get(P[Rt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,wt,0)}i.blitFramebuffer(0,0,W,rt,0,0,W,rt,k,i.NEAREST),l===!0&&(It.length=0,Lt.length=0,It.push(i.COLOR_ATTACHMENT0+Rt),N.depthBuffer&&N.resolveDepthBuffer===!1&&(It.push(K),Lt.push(K),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Lt)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,It))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),nt)for(let Rt=0;Rt<P.length;Rt++){e.bindFramebuffer(i.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.RENDERBUFFER,xt.__webglColorRenderbuffer[Rt]);let wt=n.get(P[Rt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,xt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.TEXTURE_2D,wt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,xt.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.resolveDepthBuffer===!1&&l){let P=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[P])}}}function Q(N){return Math.min(s.maxSamples,N.samples)}function G(N){let P=n.get(N);return N.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&P.__useRenderToTexture!==!1}function tt(N){let P=o.render.frame;f.get(N)!==P&&(f.set(N,P),N.update())}function lt(N,P){let W=N.colorSpace,rt=N.format,k=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||W!==wr&&W!==ws&&(Pe.getTransfer(W)===Ne?(rt!==qn||k!==Fi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),P}function gt(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(c.width=N.naturalWidth||N.width,c.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(c.width=N.displayWidth,c.height=N.displayHeight):(c.width=N.width,c.height=N.height),c}this.allocateTextureUnit=L,this.resetTextureUnits=S,this.setTexture2D=I,this.setTexture2DArray=T,this.setTexture3D=D,this.setTextureCube=B,this.rebindTextures=St,this.setupRenderTarget=z,this.updateRenderTargetMipmap=At,this.updateMultisampleRenderTarget=q,this.setupDepthRenderbuffer=at,this.setupFrameBufferTexture=Y,this.useMultisampledRTT=G}function c_(i,t){function e(n,s=ws){let r,o=Pe.getTransfer(s);if(n===Fi)return i.UNSIGNED_BYTE;if(n===df)return i.UNSIGNED_SHORT_4_4_4_4;if(n===pf)return i.UNSIGNED_SHORT_5_5_5_1;if(n===zu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ku)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Bu)return i.BYTE;if(n===Ou)return i.SHORT;if(n===zo)return i.UNSIGNED_SHORT;if(n===uf)return i.INT;if(n===er)return i.UNSIGNED_INT;if(n===Bi)return i.FLOAT;if(n===ko)return i.HALF_FLOAT;if(n===Vu)return i.ALPHA;if(n===Gu)return i.RGB;if(n===qn)return i.RGBA;if(n===wo)return i.DEPTH_COMPONENT;if(n===Go)return i.DEPTH_STENCIL;if(n===mf)return i.RED;if(n===gf)return i.RED_INTEGER;if(n===Hu)return i.RG;if(n===xf)return i.RG_INTEGER;if(n===yf)return i.RGBA_INTEGER;if(n===fc||n===hc||n===uc||n===dc)if(o===Ne)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===fc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===hc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===uc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===dc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===fc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===hc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===uc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===dc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===_f||n===vf||n===Mf||n===bf)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===_f)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===vf)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Mf)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===bf)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Sf||n===wf||n===Tf)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Sf||n===wf)return o===Ne?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Tf)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Af||n===Ef||n===Cf||n===Rf||n===If||n===Pf||n===Lf||n===Df||n===Uf||n===Nf||n===Ff||n===Bf||n===Of||n===zf)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Af)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ef)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Cf)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Rf)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===If)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Pf)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Lf)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Df)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Uf)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Nf)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ff)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Bf)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Of)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===zf)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===kf||n===Vf||n===Gf)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===kf)return o===Ne?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Vf)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Gf)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Hf||n===Wf||n===Xf||n===qf)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Hf)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Wf)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Xf)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===qf)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Vo?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var l_=`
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

}`,hd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new $a(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new en({vertexShader:l_,fragmentShader:f_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Kt(new He(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ud=class extends vs{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,f=null,p=null,d=null,h=null,x=null,g=typeof XRWebGLBinding<"u",m=new hd,u={},v=e.getContextAttributes(),w=null,M=null,y=[],C=[],E=new Yt,R=null,_=new on;_.viewport=new Re;let b=new on;b.viewport=new Re;let A=[_,b],S=new Ql,L=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(it){let F=y[it];return F===void 0&&(F=new Io,y[it]=F),F.getTargetRaySpace()},this.getControllerGrip=function(it){let F=y[it];return F===void 0&&(F=new Io,y[it]=F),F.getGripSpace()},this.getHand=function(it){let F=y[it];return F===void 0&&(F=new Io,y[it]=F),F.getHandSpace()};function I(it){let F=C.indexOf(it.inputSource);if(F===-1)return;let Y=y[F];Y!==void 0&&(Y.update(it.inputSource,it.frame,c||o),Y.dispatchEvent({type:it.type,data:it.inputSource}))}function T(){s.removeEventListener("select",I),s.removeEventListener("selectstart",I),s.removeEventListener("selectend",I),s.removeEventListener("squeeze",I),s.removeEventListener("squeezestart",I),s.removeEventListener("squeezeend",I),s.removeEventListener("end",T),s.removeEventListener("inputsourceschange",D);for(let it=0;it<y.length;it++){let F=C[it];F!==null&&(C[it]=null,y[it].disconnect(F))}L=null,U=null,m.reset();for(let it in u)delete u[it];t.setRenderTarget(w),h=null,d=null,p=null,s=null,M=null,ct.stop(),n.isPresenting=!1,t.setPixelRatio(R),t.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(it){r=it,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(it){a=it,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(it){c=it},this.getBaseLayer=function(){return d!==null?d:h},this.getBinding=function(){return p===null&&g&&(p=new XRWebGLBinding(s,e)),p},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(it){if(s=it,s!==null){if(w=t.getRenderTarget(),s.addEventListener("select",I),s.addEventListener("selectstart",I),s.addEventListener("selectend",I),s.addEventListener("squeeze",I),s.addEventListener("squeezestart",I),s.addEventListener("squeezeend",I),s.addEventListener("end",T),s.addEventListener("inputsourceschange",D),v.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(E),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let Y=null,J=null,X=null;v.depth&&(X=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Y=v.stencil?Go:wo,J=v.stencil?Vo:er);let at={colorFormat:e.RGBA8,depthFormat:X,scaleFactor:r};p=this.getBinding(),d=p.createProjectionLayer(at),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),M=new pi(d.textureWidth,d.textureHeight,{format:qn,type:Fi,depthTexture:new Ja(d.textureWidth,d.textureHeight,J,void 0,void 0,void 0,void 0,void 0,void 0,Y),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let Y={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};h=new XRWebGLLayer(s,e,Y),s.updateRenderState({baseLayer:h}),t.setPixelRatio(1),t.setSize(h.framebufferWidth,h.framebufferHeight,!1),M=new pi(h.framebufferWidth,h.framebufferHeight,{format:qn,type:Fi,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),ct.setContext(s),ct.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function D(it){for(let F=0;F<it.removed.length;F++){let Y=it.removed[F],J=C.indexOf(Y);J>=0&&(C[J]=null,y[J].disconnect(Y))}for(let F=0;F<it.added.length;F++){let Y=it.added[F],J=C.indexOf(Y);if(J===-1){for(let at=0;at<y.length;at++)if(at>=C.length){C.push(Y),J=at;break}else if(C[at]===null){C[at]=Y,J=at;break}if(J===-1)break}let X=y[J];X&&X.connect(Y)}}let B=new $,O=new $;function H(it,F,Y){B.setFromMatrixPosition(F.matrixWorld),O.setFromMatrixPosition(Y.matrixWorld);let J=B.distanceTo(O),X=F.projectionMatrix.elements,at=Y.projectionMatrix.elements,St=X[14]/(X[10]-1),z=X[14]/(X[10]+1),At=(X[9]+1)/X[5],It=(X[9]-1)/X[5],Lt=(X[8]-1)/X[0],q=(at[8]+1)/at[0],Q=St*Lt,G=St*q,tt=J/(-Lt+q),lt=tt*-Lt;if(F.matrixWorld.decompose(it.position,it.quaternion,it.scale),it.translateX(lt),it.translateZ(tt),it.matrixWorld.compose(it.position,it.quaternion,it.scale),it.matrixWorldInverse.copy(it.matrixWorld).invert(),X[10]===-1)it.projectionMatrix.copy(F.projectionMatrix),it.projectionMatrixInverse.copy(F.projectionMatrixInverse);else{let gt=St+tt,N=z+tt,P=Q-lt,W=G+(J-lt),rt=At*z/N*gt,k=It*z/N*gt;it.projectionMatrix.makePerspective(P,W,rt,k,gt,N),it.projectionMatrixInverse.copy(it.projectionMatrix).invert()}}function j(it,F){F===null?it.matrixWorld.copy(it.matrix):it.matrixWorld.multiplyMatrices(F.matrixWorld,it.matrix),it.matrixWorldInverse.copy(it.matrixWorld).invert()}this.updateCamera=function(it){if(s===null)return;let F=it.near,Y=it.far;m.texture!==null&&(m.depthNear>0&&(F=m.depthNear),m.depthFar>0&&(Y=m.depthFar)),S.near=b.near=_.near=F,S.far=b.far=_.far=Y,(L!==S.near||U!==S.far)&&(s.updateRenderState({depthNear:S.near,depthFar:S.far}),L=S.near,U=S.far),S.layers.mask=it.layers.mask|6,_.layers.mask=S.layers.mask&3,b.layers.mask=S.layers.mask&5;let J=it.parent,X=S.cameras;j(S,J);for(let at=0;at<X.length;at++)j(X[at],J);X.length===2?H(S,_,b):S.projectionMatrix.copy(_.projectionMatrix),ht(it,S,J)};function ht(it,F,Y){Y===null?it.matrix.copy(F.matrixWorld):(it.matrix.copy(Y.matrixWorld),it.matrix.invert(),it.matrix.multiply(F.matrixWorld)),it.matrix.decompose(it.position,it.quaternion,it.scale),it.updateMatrixWorld(!0),it.projectionMatrix.copy(F.projectionMatrix),it.projectionMatrixInverse.copy(F.projectionMatrixInverse),it.isPerspectiveCamera&&(it.fov=To*2*Math.atan(1/it.projectionMatrix.elements[5]),it.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(d===null&&h===null))return l},this.setFoveation=function(it){l=it,d!==null&&(d.fixedFoveation=it),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=it)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(S)},this.getCameraTexture=function(it){return u[it]};let st=null;function et(it,F){if(f=F.getViewerPose(c||o),x=F,f!==null){let Y=f.views;h!==null&&(t.setRenderTargetFramebuffer(M,h.framebuffer),t.setRenderTarget(M));let J=!1;Y.length!==S.cameras.length&&(S.cameras.length=0,J=!0);for(let z=0;z<Y.length;z++){let At=Y[z],It=null;if(h!==null)It=h.getViewport(At);else{let q=p.getViewSubImage(d,At);It=q.viewport,z===0&&(t.setRenderTargetTextures(M,q.colorTexture,q.depthStencilTexture),t.setRenderTarget(M))}let Lt=A[z];Lt===void 0&&(Lt=new on,Lt.layers.enable(z),Lt.viewport=new Re,A[z]=Lt),Lt.matrix.fromArray(At.transform.matrix),Lt.matrix.decompose(Lt.position,Lt.quaternion,Lt.scale),Lt.projectionMatrix.fromArray(At.projectionMatrix),Lt.projectionMatrixInverse.copy(Lt.projectionMatrix).invert(),Lt.viewport.set(It.x,It.y,It.width,It.height),z===0&&(S.matrix.copy(Lt.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),J===!0&&S.cameras.push(Lt)}let X=s.enabledFeatures;if(X&&X.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&g){p=n.getBinding();let z=p.getDepthInformation(Y[0]);z&&z.isValid&&z.texture&&m.init(z,s.renderState)}if(X&&X.includes("camera-access")&&g){t.state.unbindTexture(),p=n.getBinding();for(let z=0;z<Y.length;z++){let At=Y[z].camera;if(At){let It=u[At];It||(It=new $a,u[At]=It);let Lt=p.getCameraImage(At);It.sourceTexture=Lt}}}}for(let Y=0;Y<y.length;Y++){let J=C[Y],X=y[Y];J!==null&&X!==void 0&&X.update(J,F,c||o)}st&&st(it,F),F.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:F}),x=null}let ct=new $0;ct.setAnimationLoop(et),this.setAnimationLoop=function(it){st=it},this.dispose=function(){}}},Ur=new Cn,h_=new ae;function u_(i,t){function e(m,u){m.matrixAutoUpdate===!0&&m.updateMatrix(),u.value.copy(m.matrix)}function n(m,u){u.color.getRGB(m.fogColor.value,Zu(i)),u.isFog?(m.fogNear.value=u.near,m.fogFar.value=u.far):u.isFogExp2&&(m.fogDensity.value=u.density)}function s(m,u,v,w,M){u.isMeshBasicMaterial||u.isMeshLambertMaterial?r(m,u):u.isMeshToonMaterial?(r(m,u),p(m,u)):u.isMeshPhongMaterial?(r(m,u),f(m,u)):u.isMeshStandardMaterial?(r(m,u),d(m,u),u.isMeshPhysicalMaterial&&h(m,u,M)):u.isMeshMatcapMaterial?(r(m,u),x(m,u)):u.isMeshDepthMaterial?r(m,u):u.isMeshDistanceMaterial?(r(m,u),g(m,u)):u.isMeshNormalMaterial?r(m,u):u.isLineBasicMaterial?(o(m,u),u.isLineDashedMaterial&&a(m,u)):u.isPointsMaterial?l(m,u,v,w):u.isSpriteMaterial?c(m,u):u.isShadowMaterial?(m.color.value.copy(u.color),m.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function r(m,u){m.opacity.value=u.opacity,u.color&&m.diffuse.value.copy(u.color),u.emissive&&m.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(m.map.value=u.map,e(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,e(u.alphaMap,m.alphaMapTransform)),u.bumpMap&&(m.bumpMap.value=u.bumpMap,e(u.bumpMap,m.bumpMapTransform),m.bumpScale.value=u.bumpScale,u.side===vn&&(m.bumpScale.value*=-1)),u.normalMap&&(m.normalMap.value=u.normalMap,e(u.normalMap,m.normalMapTransform),m.normalScale.value.copy(u.normalScale),u.side===vn&&m.normalScale.value.negate()),u.displacementMap&&(m.displacementMap.value=u.displacementMap,e(u.displacementMap,m.displacementMapTransform),m.displacementScale.value=u.displacementScale,m.displacementBias.value=u.displacementBias),u.emissiveMap&&(m.emissiveMap.value=u.emissiveMap,e(u.emissiveMap,m.emissiveMapTransform)),u.specularMap&&(m.specularMap.value=u.specularMap,e(u.specularMap,m.specularMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest);let v=t.get(u),w=v.envMap,M=v.envMapRotation;w&&(m.envMap.value=w,Ur.copy(M),Ur.x*=-1,Ur.y*=-1,Ur.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Ur.y*=-1,Ur.z*=-1),m.envMapRotation.value.setFromMatrix4(h_.makeRotationFromEuler(Ur)),m.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=u.reflectivity,m.ior.value=u.ior,m.refractionRatio.value=u.refractionRatio),u.lightMap&&(m.lightMap.value=u.lightMap,m.lightMapIntensity.value=u.lightMapIntensity,e(u.lightMap,m.lightMapTransform)),u.aoMap&&(m.aoMap.value=u.aoMap,m.aoMapIntensity.value=u.aoMapIntensity,e(u.aoMap,m.aoMapTransform))}function o(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,u.map&&(m.map.value=u.map,e(u.map,m.mapTransform))}function a(m,u){m.dashSize.value=u.dashSize,m.totalSize.value=u.dashSize+u.gapSize,m.scale.value=u.scale}function l(m,u,v,w){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.size.value=u.size*v,m.scale.value=w*.5,u.map&&(m.map.value=u.map,e(u.map,m.uvTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,e(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function c(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.rotation.value=u.rotation,u.map&&(m.map.value=u.map,e(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,e(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function f(m,u){m.specular.value.copy(u.specular),m.shininess.value=Math.max(u.shininess,1e-4)}function p(m,u){u.gradientMap&&(m.gradientMap.value=u.gradientMap)}function d(m,u){m.metalness.value=u.metalness,u.metalnessMap&&(m.metalnessMap.value=u.metalnessMap,e(u.metalnessMap,m.metalnessMapTransform)),m.roughness.value=u.roughness,u.roughnessMap&&(m.roughnessMap.value=u.roughnessMap,e(u.roughnessMap,m.roughnessMapTransform)),u.envMap&&(m.envMapIntensity.value=u.envMapIntensity)}function h(m,u,v){m.ior.value=u.ior,u.sheen>0&&(m.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),m.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(m.sheenColorMap.value=u.sheenColorMap,e(u.sheenColorMap,m.sheenColorMapTransform)),u.sheenRoughnessMap&&(m.sheenRoughnessMap.value=u.sheenRoughnessMap,e(u.sheenRoughnessMap,m.sheenRoughnessMapTransform))),u.clearcoat>0&&(m.clearcoat.value=u.clearcoat,m.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(m.clearcoatMap.value=u.clearcoatMap,e(u.clearcoatMap,m.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,e(u.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(m.clearcoatNormalMap.value=u.clearcoatNormalMap,e(u.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===vn&&m.clearcoatNormalScale.value.negate())),u.dispersion>0&&(m.dispersion.value=u.dispersion),u.iridescence>0&&(m.iridescence.value=u.iridescence,m.iridescenceIOR.value=u.iridescenceIOR,m.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(m.iridescenceMap.value=u.iridescenceMap,e(u.iridescenceMap,m.iridescenceMapTransform)),u.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=u.iridescenceThicknessMap,e(u.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),u.transmission>0&&(m.transmission.value=u.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),u.transmissionMap&&(m.transmissionMap.value=u.transmissionMap,e(u.transmissionMap,m.transmissionMapTransform)),m.thickness.value=u.thickness,u.thicknessMap&&(m.thicknessMap.value=u.thicknessMap,e(u.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=u.attenuationDistance,m.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(m.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(m.anisotropyMap.value=u.anisotropyMap,e(u.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=u.specularIntensity,m.specularColor.value.copy(u.specularColor),u.specularColorMap&&(m.specularColorMap.value=u.specularColorMap,e(u.specularColorMap,m.specularColorMapTransform)),u.specularIntensityMap&&(m.specularIntensityMap.value=u.specularIntensityMap,e(u.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,u){u.matcap&&(m.matcap.value=u.matcap)}function g(m,u){let v=t.get(u).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function d_(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,w){let M=w.program;n.uniformBlockBinding(v,M)}function c(v,w){let M=s[v.id];M===void 0&&(x(v),M=f(v),s[v.id]=M,v.addEventListener("dispose",m));let y=w.program;n.updateUBOMapping(v,y);let C=t.render.frame;r[v.id]!==C&&(d(v),r[v.id]=C)}function f(v){let w=p();v.__bindingPointIndex=w;let M=i.createBuffer(),y=v.__size,C=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,y,C),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,w,M),M}function p(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(v){let w=s[v.id],M=v.uniforms,y=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let C=0,E=M.length;C<E;C++){let R=Array.isArray(M[C])?M[C]:[M[C]];for(let _=0,b=R.length;_<b;_++){let A=R[_];if(h(A,C,_,y)===!0){let S=A.__offset,L=Array.isArray(A.value)?A.value:[A.value],U=0;for(let I=0;I<L.length;I++){let T=L[I],D=g(T);typeof T=="number"||typeof T=="boolean"?(A.__data[0]=T,i.bufferSubData(i.UNIFORM_BUFFER,S+U,A.__data)):T.isMatrix3?(A.__data[0]=T.elements[0],A.__data[1]=T.elements[1],A.__data[2]=T.elements[2],A.__data[3]=0,A.__data[4]=T.elements[3],A.__data[5]=T.elements[4],A.__data[6]=T.elements[5],A.__data[7]=0,A.__data[8]=T.elements[6],A.__data[9]=T.elements[7],A.__data[10]=T.elements[8],A.__data[11]=0):(T.toArray(A.__data,U),U+=D.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,S,A.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,w,M,y){let C=v.value,E=w+"_"+M;if(y[E]===void 0)return typeof C=="number"||typeof C=="boolean"?y[E]=C:y[E]=C.clone(),!0;{let R=y[E];if(typeof C=="number"||typeof C=="boolean"){if(R!==C)return y[E]=C,!0}else if(R.equals(C)===!1)return R.copy(C),!0}return!1}function x(v){let w=v.uniforms,M=0,y=16;for(let E=0,R=w.length;E<R;E++){let _=Array.isArray(w[E])?w[E]:[w[E]];for(let b=0,A=_.length;b<A;b++){let S=_[b],L=Array.isArray(S.value)?S.value:[S.value];for(let U=0,I=L.length;U<I;U++){let T=L[U],D=g(T),B=M%y,O=B%D.boundary,H=B+O;M+=O,H!==0&&y-H<D.storage&&(M+=y-H),S.__data=new Float32Array(D.storage/Float32Array.BYTES_PER_ELEMENT),S.__offset=M,M+=D.storage}}}let C=M%y;return C>0&&(M+=y-C),v.__size=M,v.__cache={},this}function g(v){let w={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(w.boundary=4,w.storage=4):v.isVector2?(w.boundary=8,w.storage=8):v.isVector3||v.isColor?(w.boundary=16,w.storage=12):v.isVector4?(w.boundary=16,w.storage=16):v.isMatrix3?(w.boundary=48,w.storage=48):v.isMatrix4?(w.boundary=64,w.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),w}function m(v){let w=v.target;w.removeEventListener("dispose",m);let M=o.indexOf(w.__bindingPointIndex);o.splice(M,1),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function u(){for(let v in s)i.deleteBuffer(s[v]);o=[],s={},r={}}return{bind:l,update:c,dispose:u}}var Kf=class{constructor(t={}){let{canvas:e=M0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let h;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");h=n.getContextAttributes().alpha}else h=o;let x=new Uint32Array(4),g=new Int32Array(4),m=null,u=null,v=[],w=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ss,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let M=this,y=!1;this._outputColorSpace=De;let C=0,E=0,R=null,_=-1,b=null,A=new Re,S=new Re,L=null,U=new qt(0),I=0,T=e.width,D=e.height,B=1,O=null,H=null,j=new Re(0,0,T,D),ht=new Re(0,0,T,D),st=!1,et=new Do,ct=!1,it=!1,F=new ae,Y=new $,J=new Re,X={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},at=!1;function St(){return R===null?B:1}let z=n;function At(V,dt){return e.getContext(V,dt)}try{let V={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:p};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",ut,!1),e.addEventListener("webglcontextrestored",ot,!1),e.addEventListener("webglcontextcreationerror",pt,!1),z===null){let dt="webgl2";if(z=At(dt,V),z===null)throw At(dt)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(V){throw console.error("THREE.WebGLRenderer: "+V.message),V}let It,Lt,q,Q,G,tt,lt,gt,N,P,W,rt,k,K,xt,nt,_t,Rt,wt,Pt,Vt,Bt,Ct,kt;function Z(){It=new P3(z),It.init(),Bt=new c_(z,It),Lt=new w3(z,It,t,Bt),q=new o_(z,It),Lt.reversedDepthBuffer&&d&&q.buffers.depth.setReversed(!0),Q=new U3(z),G=new Yy,tt=new a_(z,It,q,G,Lt,Bt,Q),lt=new A3(M),gt=new I3(M),N=new kg(z),Ct=new b3(z,N),P=new L3(z,N,Q,Ct),W=new F3(z,P,N,Q),wt=new N3(z,Lt,tt),nt=new T3(G),rt=new qy(M,lt,gt,It,Lt,Ct,nt),k=new u_(M,G),K=new Jy,xt=new e_(It),Rt=new M3(M,lt,gt,q,W,h,l),_t=new s_(M,W,Lt),kt=new d_(z,Q,Lt,q),Pt=new S3(z,It,Q),Vt=new D3(z,It,Q),Q.programs=rt.programs,M.capabilities=Lt,M.extensions=It,M.properties=G,M.renderLists=K,M.shadowMap=_t,M.state=q,M.info=Q}Z();let ft=new ud(M,z);this.xr=ft,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let V=It.get("WEBGL_lose_context");V&&V.loseContext()},this.forceContextRestore=function(){let V=It.get("WEBGL_lose_context");V&&V.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(V){V!==void 0&&(B=V,this.setSize(T,D,!1))},this.getSize=function(V){return V.set(T,D)},this.setSize=function(V,dt,Tt=!0){if(ft.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}T=V,D=dt,e.width=Math.floor(V*B),e.height=Math.floor(dt*B),Tt===!0&&(e.style.width=V+"px",e.style.height=dt+"px"),this.setViewport(0,0,V,dt)},this.getDrawingBufferSize=function(V){return V.set(T*B,D*B).floor()},this.setDrawingBufferSize=function(V,dt,Tt){T=V,D=dt,B=Tt,e.width=Math.floor(V*Tt),e.height=Math.floor(dt*Tt),this.setViewport(0,0,V,dt)},this.getCurrentViewport=function(V){return V.copy(A)},this.getViewport=function(V){return V.copy(j)},this.setViewport=function(V,dt,Tt,bt){V.isVector4?j.set(V.x,V.y,V.z,V.w):j.set(V,dt,Tt,bt),q.viewport(A.copy(j).multiplyScalar(B).round())},this.getScissor=function(V){return V.copy(ht)},this.setScissor=function(V,dt,Tt,bt){V.isVector4?ht.set(V.x,V.y,V.z,V.w):ht.set(V,dt,Tt,bt),q.scissor(S.copy(ht).multiplyScalar(B).round())},this.getScissorTest=function(){return st},this.setScissorTest=function(V){q.setScissorTest(st=V)},this.setOpaqueSort=function(V){O=V},this.setTransparentSort=function(V){H=V},this.getClearColor=function(V){return V.copy(Rt.getClearColor())},this.setClearColor=function(){Rt.setClearColor(...arguments)},this.getClearAlpha=function(){return Rt.getClearAlpha()},this.setClearAlpha=function(){Rt.setClearAlpha(...arguments)},this.clear=function(V=!0,dt=!0,Tt=!0){let bt=0;if(V){let mt=!1;if(R!==null){let zt=R.texture.format;mt=zt===yf||zt===xf||zt===gf}if(mt){let zt=R.texture.type,$t=zt===Fi||zt===er||zt===zo||zt===Vo||zt===df||zt===pf,se=Rt.getClearColor(),Qt=Rt.getClearAlpha(),ce=se.r,fe=se.g,ee=se.b;$t?(x[0]=ce,x[1]=fe,x[2]=ee,x[3]=Qt,z.clearBufferuiv(z.COLOR,0,x)):(g[0]=ce,g[1]=fe,g[2]=ee,g[3]=Qt,z.clearBufferiv(z.COLOR,0,g))}else bt|=z.COLOR_BUFFER_BIT}dt&&(bt|=z.DEPTH_BUFFER_BIT),Tt&&(bt|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z.clear(bt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ut,!1),e.removeEventListener("webglcontextrestored",ot,!1),e.removeEventListener("webglcontextcreationerror",pt,!1),Rt.dispose(),K.dispose(),xt.dispose(),G.dispose(),lt.dispose(),gt.dispose(),W.dispose(),Ct.dispose(),kt.dispose(),rt.dispose(),ft.dispose(),ft.removeEventListener("sessionstart",Jt),ft.removeEventListener("sessionend",Wt),Me.stop()};function ut(V){V.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),y=!0}function ot(){console.log("THREE.WebGLRenderer: Context Restored."),y=!1;let V=Q.autoReset,dt=_t.enabled,Tt=_t.autoUpdate,bt=_t.needsUpdate,mt=_t.type;Z(),Q.autoReset=V,_t.enabled=dt,_t.autoUpdate=Tt,_t.needsUpdate=bt,_t.type=mt}function pt(V){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",V.statusMessage)}function vt(V){let dt=V.target;dt.removeEventListener("dispose",vt),Dt(dt)}function Dt(V){yt(V),G.remove(V)}function yt(V){let dt=G.get(V).programs;dt!==void 0&&(dt.forEach(function(Tt){rt.releaseProgram(Tt)}),V.isShaderMaterial&&rt.releaseShaderCache(V))}this.renderBufferDirect=function(V,dt,Tt,bt,mt,zt){dt===null&&(dt=X);let $t=mt.isMesh&&mt.matrixWorld.determinant()<0,se=Ht(V,dt,Tt,bt,mt);q.setMaterial(bt,$t);let Qt=Tt.index,ce=1;if(bt.wireframe===!0){if(Qt=P.getWireframeAttribute(Tt),Qt===void 0)return;ce=2}let fe=Tt.drawRange,ee=Tt.attributes.position,Ft=fe.start*ce,ie=(fe.start+fe.count)*ce;zt!==null&&(Ft=Math.max(Ft,zt.start*ce),ie=Math.min(ie,(zt.start+zt.count)*ce)),Qt!==null?(Ft=Math.max(Ft,0),ie=Math.min(ie,Qt.count)):ee!=null&&(Ft=Math.max(Ft,0),ie=Math.min(ie,ee.count));let ge=ie-Ft;if(ge<0||ge===1/0)return;Ct.setup(mt,bt,se,Tt,Qt);let Se,le=Pt;if(Qt!==null&&(Se=N.get(Qt),le=Vt,le.setIndex(Se)),mt.isMesh)bt.wireframe===!0?(q.setLineWidth(bt.wireframeLinewidth*St()),le.setMode(z.LINES)):le.setMode(z.TRIANGLES);else if(mt.isLine){let re=bt.linewidth;re===void 0&&(re=1),q.setLineWidth(re*St()),mt.isLineSegments?le.setMode(z.LINES):mt.isLineLoop?le.setMode(z.LINE_LOOP):le.setMode(z.LINE_STRIP)}else mt.isPoints?le.setMode(z.POINTS):mt.isSprite&&le.setMode(z.TRIANGLES);if(mt.isBatchedMesh)if(mt._multiDrawInstances!==null)Eo("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),le.renderMultiDrawInstances(mt._multiDrawStarts,mt._multiDrawCounts,mt._multiDrawCount,mt._multiDrawInstances);else if(It.get("WEBGL_multi_draw"))le.renderMultiDraw(mt._multiDrawStarts,mt._multiDrawCounts,mt._multiDrawCount);else{let re=mt._multiDrawStarts,Ce=mt._multiDrawCounts,_e=mt._multiDrawCount,hn=Qt?N.get(Qt).bytesPerElement:1,fs=G.get(bt).currentProgram.getUniforms();for(let kn=0;kn<_e;kn++)fs.setValue(z,"_gl_DrawID",kn),le.render(re[kn]/hn,Ce[kn])}else if(mt.isInstancedMesh)le.renderInstances(Ft,ge,mt.count);else if(Tt.isInstancedBufferGeometry){let re=Tt._maxInstanceCount!==void 0?Tt._maxInstanceCount:1/0,Ce=Math.min(Tt.instanceCount,re);le.renderInstances(Ft,ge,Ce)}else le.render(Ft,ge)};function Et(V,dt,Tt){V.transparent===!0&&V.side===he&&V.forceSinglePass===!1?(V.side=vn,V.needsUpdate=!0,Gt(V,dt,Tt),V.side=_s,V.needsUpdate=!0,Gt(V,dt,Tt),V.side=he):Gt(V,dt,Tt)}this.compile=function(V,dt,Tt=null){Tt===null&&(Tt=V),u=xt.get(Tt),u.init(dt),w.push(u),Tt.traverseVisible(function(mt){mt.isLight&&mt.layers.test(dt.layers)&&(u.pushLight(mt),mt.castShadow&&u.pushShadow(mt))}),V!==Tt&&V.traverseVisible(function(mt){mt.isLight&&mt.layers.test(dt.layers)&&(u.pushLight(mt),mt.castShadow&&u.pushShadow(mt))}),u.setupLights();let bt=new Set;return V.traverse(function(mt){if(!(mt.isMesh||mt.isPoints||mt.isLine||mt.isSprite))return;let zt=mt.material;if(zt)if(Array.isArray(zt))for(let $t=0;$t<zt.length;$t++){let se=zt[$t];Et(se,Tt,mt),bt.add(se)}else Et(zt,Tt,mt),bt.add(zt)}),u=w.pop(),bt},this.compileAsync=function(V,dt,Tt=null){let bt=this.compile(V,dt,Tt);return new Promise(mt=>{function zt(){if(bt.forEach(function($t){G.get($t).currentProgram.isReady()&&bt.delete($t)}),bt.size===0){mt(V);return}setTimeout(zt,10)}It.get("KHR_parallel_shader_compile")!==null?zt():setTimeout(zt,10)})};let Nt=null;function Ot(V){Nt&&Nt(V)}function Jt(){Me.stop()}function Wt(){Me.start()}let Me=new $0;Me.setAnimationLoop(Ot),typeof self<"u"&&Me.setContext(self),this.setAnimationLoop=function(V){Nt=V,ft.setAnimationLoop(V),V===null?Me.stop():Me.start()},ft.addEventListener("sessionstart",Jt),ft.addEventListener("sessionend",Wt),this.render=function(V,dt){if(dt!==void 0&&dt.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(y===!0)return;if(V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),dt.parent===null&&dt.matrixWorldAutoUpdate===!0&&dt.updateMatrixWorld(),ft.enabled===!0&&ft.isPresenting===!0&&(ft.cameraAutoUpdate===!0&&ft.updateCamera(dt),dt=ft.getCamera()),V.isScene===!0&&V.onBeforeRender(M,V,dt,R),u=xt.get(V,w.length),u.init(dt),w.push(u),F.multiplyMatrices(dt.projectionMatrix,dt.matrixWorldInverse),et.setFromProjectionMatrix(F,Ni,dt.reversedDepth),it=this.localClippingEnabled,ct=nt.init(this.clippingPlanes,it),m=K.get(V,v.length),m.init(),v.push(m),ft.enabled===!0&&ft.isPresenting===!0){let zt=M.xr.getDepthSensingMesh();zt!==null&&me(zt,dt,-1/0,M.sortObjects)}me(V,dt,0,M.sortObjects),m.finish(),M.sortObjects===!0&&m.sort(O,H),at=ft.enabled===!1||ft.isPresenting===!1||ft.hasDepthSensing()===!1,at&&Rt.addToRenderList(m,V),this.info.render.frame++,ct===!0&&nt.beginShadows();let Tt=u.state.shadowsArray;_t.render(Tt,V,dt),ct===!0&&nt.endShadows(),this.info.autoReset===!0&&this.info.reset();let bt=m.opaque,mt=m.transmissive;if(u.setupLights(),dt.isArrayCamera){let zt=dt.cameras;if(mt.length>0)for(let $t=0,se=zt.length;$t<se;$t++){let Qt=zt[$t];oe(bt,mt,V,Qt)}at&&Rt.render(V);for(let $t=0,se=zt.length;$t<se;$t++){let Qt=zt[$t];Ut(m,V,Qt,Qt.viewport)}}else mt.length>0&&oe(bt,mt,V,dt),at&&Rt.render(V),Ut(m,V,dt);R!==null&&E===0&&(tt.updateMultisampleRenderTarget(R),tt.updateRenderTargetMipmap(R)),V.isScene===!0&&V.onAfterRender(M,V,dt),Ct.resetDefaultState(),_=-1,b=null,w.pop(),w.length>0?(u=w[w.length-1],ct===!0&&nt.setGlobalState(M.clippingPlanes,u.state.camera)):u=null,v.pop(),v.length>0?m=v[v.length-1]:m=null};function me(V,dt,Tt,bt){if(V.visible===!1)return;if(V.layers.test(dt.layers)){if(V.isGroup)Tt=V.renderOrder;else if(V.isLOD)V.autoUpdate===!0&&V.update(dt);else if(V.isLight)u.pushLight(V),V.castShadow&&u.pushShadow(V);else if(V.isSprite){if(!V.frustumCulled||et.intersectsSprite(V)){bt&&J.setFromMatrixPosition(V.matrixWorld).applyMatrix4(F);let $t=W.update(V),se=V.material;se.visible&&m.push(V,$t,se,Tt,J.z,null)}}else if((V.isMesh||V.isLine||V.isPoints)&&(!V.frustumCulled||et.intersectsObject(V))){let $t=W.update(V),se=V.material;if(bt&&(V.boundingSphere!==void 0?(V.boundingSphere===null&&V.computeBoundingSphere(),J.copy(V.boundingSphere.center)):($t.boundingSphere===null&&$t.computeBoundingSphere(),J.copy($t.boundingSphere.center)),J.applyMatrix4(V.matrixWorld).applyMatrix4(F)),Array.isArray(se)){let Qt=$t.groups;for(let ce=0,fe=Qt.length;ce<fe;ce++){let ee=Qt[ce],Ft=se[ee.materialIndex];Ft&&Ft.visible&&m.push(V,$t,Ft,Tt,J.z,ee)}}else se.visible&&m.push(V,$t,se,Tt,J.z,null)}}let zt=V.children;for(let $t=0,se=zt.length;$t<se;$t++)me(zt[$t],dt,Tt,bt)}function Ut(V,dt,Tt,bt){let mt=V.opaque,zt=V.transmissive,$t=V.transparent;u.setupLightsView(Tt),ct===!0&&nt.setGlobalState(M.clippingPlanes,Tt),bt&&q.viewport(A.copy(bt)),mt.length>0&&te(mt,dt,Tt),zt.length>0&&te(zt,dt,Tt),$t.length>0&&te($t,dt,Tt),q.buffers.depth.setTest(!0),q.buffers.depth.setMask(!0),q.buffers.color.setMask(!0),q.setPolygonOffset(!1)}function oe(V,dt,Tt,bt){if((Tt.isScene===!0?Tt.overrideMaterial:null)!==null)return;u.state.transmissionRenderTarget[bt.id]===void 0&&(u.state.transmissionRenderTarget[bt.id]=new pi(1,1,{generateMipmaps:!0,type:It.has("EXT_color_buffer_half_float")||It.has("EXT_color_buffer_float")?ko:Fi,minFilter:yi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Pe.workingColorSpace}));let zt=u.state.transmissionRenderTarget[bt.id],$t=bt.viewport||A;zt.setSize($t.z*M.transmissionResolutionScale,$t.w*M.transmissionResolutionScale);let se=M.getRenderTarget(),Qt=M.getActiveCubeFace(),ce=M.getActiveMipmapLevel();M.setRenderTarget(zt),M.getClearColor(U),I=M.getClearAlpha(),I<1&&M.setClearColor(16777215,.5),M.clear(),at&&Rt.render(Tt);let fe=M.toneMapping;M.toneMapping=Ss;let ee=bt.viewport;if(bt.viewport!==void 0&&(bt.viewport=void 0),u.setupLightsView(bt),ct===!0&&nt.setGlobalState(M.clippingPlanes,bt),te(V,Tt,bt),tt.updateMultisampleRenderTarget(zt),tt.updateRenderTargetMipmap(zt),It.has("WEBGL_multisampled_render_to_texture")===!1){let Ft=!1;for(let ie=0,ge=dt.length;ie<ge;ie++){let Se=dt[ie],le=Se.object,re=Se.geometry,Ce=Se.material,_e=Se.group;if(Ce.side===he&&le.layers.test(bt.layers)){let hn=Ce.side;Ce.side=vn,Ce.needsUpdate=!0,Xt(le,Tt,bt,re,Ce,_e),Ce.side=hn,Ce.needsUpdate=!0,Ft=!0}}Ft===!0&&(tt.updateMultisampleRenderTarget(zt),tt.updateRenderTargetMipmap(zt))}M.setRenderTarget(se,Qt,ce),M.setClearColor(U,I),ee!==void 0&&(bt.viewport=ee),M.toneMapping=fe}function te(V,dt,Tt){let bt=dt.isScene===!0?dt.overrideMaterial:null;for(let mt=0,zt=V.length;mt<zt;mt++){let $t=V[mt],se=$t.object,Qt=$t.geometry,ce=$t.group,fe=$t.material;fe.allowOverride===!0&&bt!==null&&(fe=bt),se.layers.test(Tt.layers)&&Xt(se,dt,Tt,Qt,fe,ce)}}function Xt(V,dt,Tt,bt,mt,zt){V.onBeforeRender(M,dt,Tt,bt,mt,zt),V.modelViewMatrix.multiplyMatrices(Tt.matrixWorldInverse,V.matrixWorld),V.normalMatrix.getNormalMatrix(V.modelViewMatrix),mt.onBeforeRender(M,dt,Tt,bt,V,zt),mt.transparent===!0&&mt.side===he&&mt.forceSinglePass===!1?(mt.side=vn,mt.needsUpdate=!0,M.renderBufferDirect(Tt,dt,bt,mt,V,zt),mt.side=_s,mt.needsUpdate=!0,M.renderBufferDirect(Tt,dt,bt,mt,V,zt),mt.side=he):M.renderBufferDirect(Tt,dt,bt,mt,V,zt),V.onAfterRender(M,dt,Tt,bt,mt,zt)}function Gt(V,dt,Tt){dt.isScene!==!0&&(dt=X);let bt=G.get(V),mt=u.state.lights,zt=u.state.shadowsArray,$t=mt.state.version,se=rt.getParameters(V,mt.state,zt,dt,Tt),Qt=rt.getProgramCacheKey(se),ce=bt.programs;bt.environment=V.isMeshStandardMaterial?dt.environment:null,bt.fog=dt.fog,bt.envMap=(V.isMeshStandardMaterial?gt:lt).get(V.envMap||bt.environment),bt.envMapRotation=bt.environment!==null&&V.envMap===null?dt.environmentRotation:V.envMapRotation,ce===void 0&&(V.addEventListener("dispose",vt),ce=new Map,bt.programs=ce);let fe=ce.get(Qt);if(fe!==void 0){if(bt.currentProgram===fe&&bt.lightsStateVersion===$t)return wn(V,se),fe}else se.uniforms=rt.getUniforms(V),V.onBeforeCompile(se,M),fe=rt.acquireProgram(se,Qt),ce.set(Qt,fe),bt.uniforms=se.uniforms;let ee=bt.uniforms;return(!V.isShaderMaterial&&!V.isRawShaderMaterial||V.clipping===!0)&&(ee.clippingPlanes=nt.uniform),wn(V,se),bt.needsLights=Ze(V),bt.lightsStateVersion=$t,bt.needsLights&&(ee.ambientLightColor.value=mt.state.ambient,ee.lightProbe.value=mt.state.probe,ee.directionalLights.value=mt.state.directional,ee.directionalLightShadows.value=mt.state.directionalShadow,ee.spotLights.value=mt.state.spot,ee.spotLightShadows.value=mt.state.spotShadow,ee.rectAreaLights.value=mt.state.rectArea,ee.ltc_1.value=mt.state.rectAreaLTC1,ee.ltc_2.value=mt.state.rectAreaLTC2,ee.pointLights.value=mt.state.point,ee.pointLightShadows.value=mt.state.pointShadow,ee.hemisphereLights.value=mt.state.hemi,ee.directionalShadowMap.value=mt.state.directionalShadowMap,ee.directionalShadowMatrix.value=mt.state.directionalShadowMatrix,ee.spotShadowMap.value=mt.state.spotShadowMap,ee.spotLightMatrix.value=mt.state.spotLightMatrix,ee.spotLightMap.value=mt.state.spotLightMap,ee.pointShadowMap.value=mt.state.pointShadowMap,ee.pointShadowMatrix.value=mt.state.pointShadowMatrix),bt.currentProgram=fe,bt.uniformsList=null,fe}function be(V){if(V.uniformsList===null){let dt=V.currentProgram.getUniforms();V.uniformsList=Xo.seqWithValue(dt.seq,V.uniforms)}return V.uniformsList}function wn(V,dt){let Tt=G.get(V);Tt.outputColorSpace=dt.outputColorSpace,Tt.batching=dt.batching,Tt.batchingColor=dt.batchingColor,Tt.instancing=dt.instancing,Tt.instancingColor=dt.instancingColor,Tt.instancingMorph=dt.instancingMorph,Tt.skinning=dt.skinning,Tt.morphTargets=dt.morphTargets,Tt.morphNormals=dt.morphNormals,Tt.morphColors=dt.morphColors,Tt.morphTargetsCount=dt.morphTargetsCount,Tt.numClippingPlanes=dt.numClippingPlanes,Tt.numIntersection=dt.numClipIntersection,Tt.vertexAlphas=dt.vertexAlphas,Tt.vertexTangents=dt.vertexTangents,Tt.toneMapping=dt.toneMapping}function Ht(V,dt,Tt,bt,mt){dt.isScene!==!0&&(dt=X),tt.resetTextureUnits();let zt=dt.fog,$t=bt.isMeshStandardMaterial?dt.environment:null,se=R===null?M.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:wr,Qt=(bt.isMeshStandardMaterial?gt:lt).get(bt.envMap||$t),ce=bt.vertexColors===!0&&!!Tt.attributes.color&&Tt.attributes.color.itemSize===4,fe=!!Tt.attributes.tangent&&(!!bt.normalMap||bt.anisotropy>0),ee=!!Tt.morphAttributes.position,Ft=!!Tt.morphAttributes.normal,ie=!!Tt.morphAttributes.color,ge=Ss;bt.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(ge=M.toneMapping);let Se=Tt.morphAttributes.position||Tt.morphAttributes.normal||Tt.morphAttributes.color,le=Se!==void 0?Se.length:0,re=G.get(bt),Ce=u.state.lights;if(ct===!0&&(it===!0||V!==b)){let Un=V===b&&bt.id===_;nt.setState(bt,V,Un)}let _e=!1;bt.version===re.__version?(re.needsLights&&re.lightsStateVersion!==Ce.state.version||re.outputColorSpace!==se||mt.isBatchedMesh&&re.batching===!1||!mt.isBatchedMesh&&re.batching===!0||mt.isBatchedMesh&&re.batchingColor===!0&&mt.colorTexture===null||mt.isBatchedMesh&&re.batchingColor===!1&&mt.colorTexture!==null||mt.isInstancedMesh&&re.instancing===!1||!mt.isInstancedMesh&&re.instancing===!0||mt.isSkinnedMesh&&re.skinning===!1||!mt.isSkinnedMesh&&re.skinning===!0||mt.isInstancedMesh&&re.instancingColor===!0&&mt.instanceColor===null||mt.isInstancedMesh&&re.instancingColor===!1&&mt.instanceColor!==null||mt.isInstancedMesh&&re.instancingMorph===!0&&mt.morphTexture===null||mt.isInstancedMesh&&re.instancingMorph===!1&&mt.morphTexture!==null||re.envMap!==Qt||bt.fog===!0&&re.fog!==zt||re.numClippingPlanes!==void 0&&(re.numClippingPlanes!==nt.numPlanes||re.numIntersection!==nt.numIntersection)||re.vertexAlphas!==ce||re.vertexTangents!==fe||re.morphTargets!==ee||re.morphNormals!==Ft||re.morphColors!==ie||re.toneMapping!==ge||re.morphTargetsCount!==le)&&(_e=!0):(_e=!0,re.__version=bt.version);let hn=re.currentProgram;_e===!0&&(hn=Gt(bt,dt,mt));let fs=!1,kn=!1,Vs=!1,Oe=hn.getUniforms(),hi=re.uniforms;if(q.useProgram(hn.program)&&(fs=!0,kn=!0,Vs=!0),bt.id!==_&&(_=bt.id,kn=!0),fs||b!==V){q.buffers.depth.getReversed()&&V.reversedDepth!==!0&&(V._reversedDepth=!0,V.updateProjectionMatrix()),Oe.setValue(z,"projectionMatrix",V.projectionMatrix),Oe.setValue(z,"viewMatrix",V.matrixWorldInverse);let Vn=Oe.map.cameraPosition;Vn!==void 0&&Vn.setValue(z,Y.setFromMatrixPosition(V.matrixWorld)),Lt.logarithmicDepthBuffer&&Oe.setValue(z,"logDepthBufFC",2/(Math.log(V.far+1)/Math.LN2)),(bt.isMeshPhongMaterial||bt.isMeshToonMaterial||bt.isMeshLambertMaterial||bt.isMeshBasicMaterial||bt.isMeshStandardMaterial||bt.isShaderMaterial)&&Oe.setValue(z,"isOrthographic",V.isOrthographicCamera===!0),b!==V&&(b=V,kn=!0,Vs=!0)}if(mt.isSkinnedMesh){Oe.setOptional(z,mt,"bindMatrix"),Oe.setOptional(z,mt,"bindMatrixInverse");let Un=mt.skeleton;Un&&(Un.boneTexture===null&&Un.computeBoneTexture(),Oe.setValue(z,"boneTexture",Un.boneTexture,tt))}mt.isBatchedMesh&&(Oe.setOptional(z,mt,"batchingTexture"),Oe.setValue(z,"batchingTexture",mt._matricesTexture,tt),Oe.setOptional(z,mt,"batchingIdTexture"),Oe.setValue(z,"batchingIdTexture",mt._indirectTexture,tt),Oe.setOptional(z,mt,"batchingColorTexture"),mt._colorsTexture!==null&&Oe.setValue(z,"batchingColorTexture",mt._colorsTexture,tt));let ui=Tt.morphAttributes;if((ui.position!==void 0||ui.normal!==void 0||ui.color!==void 0)&&wt.update(mt,Tt,hn),(kn||re.receiveShadow!==mt.receiveShadow)&&(re.receiveShadow=mt.receiveShadow,Oe.setValue(z,"receiveShadow",mt.receiveShadow)),bt.isMeshGouraudMaterial&&bt.envMap!==null&&(hi.envMap.value=Qt,hi.flipEnvMap.value=Qt.isCubeTexture&&Qt.isRenderTargetTexture===!1?-1:1),bt.isMeshStandardMaterial&&bt.envMap===null&&dt.environment!==null&&(hi.envMapIntensity.value=dt.environmentIntensity),kn&&(Oe.setValue(z,"toneMappingExposure",M.toneMappingExposure),re.needsLights&&pe(hi,Vs),zt&&bt.fog===!0&&k.refreshFogUniforms(hi,zt),k.refreshMaterialUniforms(hi,bt,B,D,u.state.transmissionRenderTarget[V.id]),Xo.upload(z,be(re),hi,tt)),bt.isShaderMaterial&&bt.uniformsNeedUpdate===!0&&(Xo.upload(z,be(re),hi,tt),bt.uniformsNeedUpdate=!1),bt.isSpriteMaterial&&Oe.setValue(z,"center",mt.center),Oe.setValue(z,"modelViewMatrix",mt.modelViewMatrix),Oe.setValue(z,"normalMatrix",mt.normalMatrix),Oe.setValue(z,"modelMatrix",mt.matrixWorld),bt.isShaderMaterial||bt.isRawShaderMaterial){let Un=bt.uniformsGroups;for(let Vn=0,Jh=Un.length;Vn<Jh;Vn++){let gr=Un[Vn];kt.update(gr,hn),kt.bind(gr,hn)}}return hn}function pe(V,dt){V.ambientLightColor.needsUpdate=dt,V.lightProbe.needsUpdate=dt,V.directionalLights.needsUpdate=dt,V.directionalLightShadows.needsUpdate=dt,V.pointLights.needsUpdate=dt,V.pointLightShadows.needsUpdate=dt,V.spotLights.needsUpdate=dt,V.spotLightShadows.needsUpdate=dt,V.rectAreaLights.needsUpdate=dt,V.hemisphereLights.needsUpdate=dt}function Ze(V){return V.isMeshLambertMaterial||V.isMeshToonMaterial||V.isMeshPhongMaterial||V.isMeshStandardMaterial||V.isShadowMaterial||V.isShaderMaterial&&V.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(V,dt,Tt){let bt=G.get(V);bt.__autoAllocateDepthBuffer=V.resolveDepthBuffer===!1,bt.__autoAllocateDepthBuffer===!1&&(bt.__useRenderToTexture=!1),G.get(V.texture).__webglTexture=dt,G.get(V.depthTexture).__webglTexture=bt.__autoAllocateDepthBuffer?void 0:Tt,bt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(V,dt){let Tt=G.get(V);Tt.__webglFramebuffer=dt,Tt.__useDefaultFramebuffer=dt===void 0};let fi=z.createFramebuffer();this.setRenderTarget=function(V,dt=0,Tt=0){R=V,C=dt,E=Tt;let bt=!0,mt=null,zt=!1,$t=!1;if(V){let Qt=G.get(V);if(Qt.__useDefaultFramebuffer!==void 0)q.bindFramebuffer(z.FRAMEBUFFER,null),bt=!1;else if(Qt.__webglFramebuffer===void 0)tt.setupRenderTarget(V);else if(Qt.__hasExternalTextures)tt.rebindTextures(V,G.get(V.texture).__webglTexture,G.get(V.depthTexture).__webglTexture);else if(V.depthBuffer){let ee=V.depthTexture;if(Qt.__boundDepthTexture!==ee){if(ee!==null&&G.has(ee)&&(V.width!==ee.image.width||V.height!==ee.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");tt.setupDepthRenderbuffer(V)}}let ce=V.texture;(ce.isData3DTexture||ce.isDataArrayTexture||ce.isCompressedArrayTexture)&&($t=!0);let fe=G.get(V).__webglFramebuffer;V.isWebGLCubeRenderTarget?(Array.isArray(fe[dt])?mt=fe[dt][Tt]:mt=fe[dt],zt=!0):V.samples>0&&tt.useMultisampledRTT(V)===!1?mt=G.get(V).__webglMultisampledFramebuffer:Array.isArray(fe)?mt=fe[Tt]:mt=fe,A.copy(V.viewport),S.copy(V.scissor),L=V.scissorTest}else A.copy(j).multiplyScalar(B).floor(),S.copy(ht).multiplyScalar(B).floor(),L=st;if(Tt!==0&&(mt=fi),q.bindFramebuffer(z.FRAMEBUFFER,mt)&&bt&&q.drawBuffers(V,mt),q.viewport(A),q.scissor(S),q.setScissorTest(L),zt){let Qt=G.get(V.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Qt.__webglTexture,Tt)}else if($t){let Qt=dt;for(let ce=0;ce<V.textures.length;ce++){let fe=G.get(V.textures[ce]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+ce,fe.__webglTexture,Tt,Qt)}}else if(V!==null&&Tt!==0){let Qt=G.get(V.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Qt.__webglTexture,Tt)}_=-1},this.readRenderTargetPixels=function(V,dt,Tt,bt,mt,zt,$t,se=0){if(!(V&&V.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Qt=G.get(V).__webglFramebuffer;if(V.isWebGLCubeRenderTarget&&$t!==void 0&&(Qt=Qt[$t]),Qt){q.bindFramebuffer(z.FRAMEBUFFER,Qt);try{let ce=V.textures[se],fe=ce.format,ee=ce.type;if(!Lt.textureFormatReadable(fe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Lt.textureTypeReadable(ee)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}dt>=0&&dt<=V.width-bt&&Tt>=0&&Tt<=V.height-mt&&(V.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+se),z.readPixels(dt,Tt,bt,mt,Bt.convert(fe),Bt.convert(ee),zt))}finally{let ce=R!==null?G.get(R).__webglFramebuffer:null;q.bindFramebuffer(z.FRAMEBUFFER,ce)}}},this.readRenderTargetPixelsAsync=async function(V,dt,Tt,bt,mt,zt,$t,se=0){if(!(V&&V.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Qt=G.get(V).__webglFramebuffer;if(V.isWebGLCubeRenderTarget&&$t!==void 0&&(Qt=Qt[$t]),Qt)if(dt>=0&&dt<=V.width-bt&&Tt>=0&&Tt<=V.height-mt){q.bindFramebuffer(z.FRAMEBUFFER,Qt);let ce=V.textures[se],fe=ce.format,ee=ce.type;if(!Lt.textureFormatReadable(fe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Lt.textureTypeReadable(ee))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ft=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,Ft),z.bufferData(z.PIXEL_PACK_BUFFER,zt.byteLength,z.STREAM_READ),V.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+se),z.readPixels(dt,Tt,bt,mt,Bt.convert(fe),Bt.convert(ee),0);let ie=R!==null?G.get(R).__webglFramebuffer:null;q.bindFramebuffer(z.FRAMEBUFFER,ie);let ge=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await b0(z,ge,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,Ft),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,zt),z.deleteBuffer(Ft),z.deleteSync(ge),zt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(V,dt=null,Tt=0){let bt=Math.pow(2,-Tt),mt=Math.floor(V.image.width*bt),zt=Math.floor(V.image.height*bt),$t=dt!==null?dt.x:0,se=dt!==null?dt.y:0;tt.setTexture2D(V,0),z.copyTexSubImage2D(z.TEXTURE_2D,Tt,0,0,$t,se,mt,zt),q.unbindTexture()};let no=z.createFramebuffer(),ls=z.createFramebuffer();this.copyTextureToTexture=function(V,dt,Tt=null,bt=null,mt=0,zt=null){zt===null&&(mt!==0?(Eo("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),zt=mt,mt=0):zt=0);let $t,se,Qt,ce,fe,ee,Ft,ie,ge,Se=V.isCompressedTexture?V.mipmaps[zt]:V.image;if(Tt!==null)$t=Tt.max.x-Tt.min.x,se=Tt.max.y-Tt.min.y,Qt=Tt.isBox3?Tt.max.z-Tt.min.z:1,ce=Tt.min.x,fe=Tt.min.y,ee=Tt.isBox3?Tt.min.z:0;else{let ui=Math.pow(2,-mt);$t=Math.floor(Se.width*ui),se=Math.floor(Se.height*ui),V.isDataArrayTexture?Qt=Se.depth:V.isData3DTexture?Qt=Math.floor(Se.depth*ui):Qt=1,ce=0,fe=0,ee=0}bt!==null?(Ft=bt.x,ie=bt.y,ge=bt.z):(Ft=0,ie=0,ge=0);let le=Bt.convert(dt.format),re=Bt.convert(dt.type),Ce;dt.isData3DTexture?(tt.setTexture3D(dt,0),Ce=z.TEXTURE_3D):dt.isDataArrayTexture||dt.isCompressedArrayTexture?(tt.setTexture2DArray(dt,0),Ce=z.TEXTURE_2D_ARRAY):(tt.setTexture2D(dt,0),Ce=z.TEXTURE_2D),z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,dt.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,dt.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,dt.unpackAlignment);let _e=z.getParameter(z.UNPACK_ROW_LENGTH),hn=z.getParameter(z.UNPACK_IMAGE_HEIGHT),fs=z.getParameter(z.UNPACK_SKIP_PIXELS),kn=z.getParameter(z.UNPACK_SKIP_ROWS),Vs=z.getParameter(z.UNPACK_SKIP_IMAGES);z.pixelStorei(z.UNPACK_ROW_LENGTH,Se.width),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Se.height),z.pixelStorei(z.UNPACK_SKIP_PIXELS,ce),z.pixelStorei(z.UNPACK_SKIP_ROWS,fe),z.pixelStorei(z.UNPACK_SKIP_IMAGES,ee);let Oe=V.isDataArrayTexture||V.isData3DTexture,hi=dt.isDataArrayTexture||dt.isData3DTexture;if(V.isDepthTexture){let ui=G.get(V),Un=G.get(dt),Vn=G.get(ui.__renderTarget),Jh=G.get(Un.__renderTarget);q.bindFramebuffer(z.READ_FRAMEBUFFER,Vn.__webglFramebuffer),q.bindFramebuffer(z.DRAW_FRAMEBUFFER,Jh.__webglFramebuffer);for(let gr=0;gr<Qt;gr++)Oe&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,G.get(V).__webglTexture,mt,ee+gr),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,G.get(dt).__webglTexture,zt,ge+gr)),z.blitFramebuffer(ce,fe,$t,se,Ft,ie,$t,se,z.DEPTH_BUFFER_BIT,z.NEAREST);q.bindFramebuffer(z.READ_FRAMEBUFFER,null),q.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(mt!==0||V.isRenderTargetTexture||G.has(V)){let ui=G.get(V),Un=G.get(dt);q.bindFramebuffer(z.READ_FRAMEBUFFER,no),q.bindFramebuffer(z.DRAW_FRAMEBUFFER,ls);for(let Vn=0;Vn<Qt;Vn++)Oe?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,ui.__webglTexture,mt,ee+Vn):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,ui.__webglTexture,mt),hi?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Un.__webglTexture,zt,ge+Vn):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Un.__webglTexture,zt),mt!==0?z.blitFramebuffer(ce,fe,$t,se,Ft,ie,$t,se,z.COLOR_BUFFER_BIT,z.NEAREST):hi?z.copyTexSubImage3D(Ce,zt,Ft,ie,ge+Vn,ce,fe,$t,se):z.copyTexSubImage2D(Ce,zt,Ft,ie,ce,fe,$t,se);q.bindFramebuffer(z.READ_FRAMEBUFFER,null),q.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else hi?V.isDataTexture||V.isData3DTexture?z.texSubImage3D(Ce,zt,Ft,ie,ge,$t,se,Qt,le,re,Se.data):dt.isCompressedArrayTexture?z.compressedTexSubImage3D(Ce,zt,Ft,ie,ge,$t,se,Qt,le,Se.data):z.texSubImage3D(Ce,zt,Ft,ie,ge,$t,se,Qt,le,re,Se):V.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,zt,Ft,ie,$t,se,le,re,Se.data):V.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,zt,Ft,ie,Se.width,Se.height,le,Se.data):z.texSubImage2D(z.TEXTURE_2D,zt,Ft,ie,$t,se,le,re,Se);z.pixelStorei(z.UNPACK_ROW_LENGTH,_e),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,hn),z.pixelStorei(z.UNPACK_SKIP_PIXELS,fs),z.pixelStorei(z.UNPACK_SKIP_ROWS,kn),z.pixelStorei(z.UNPACK_SKIP_IMAGES,Vs),zt===0&&dt.generateMipmaps&&z.generateMipmap(Ce),q.unbindTexture()},this.initRenderTarget=function(V){G.get(V).__webglFramebuffer===void 0&&tt.setupRenderTarget(V)},this.initTexture=function(V){V.isCubeTexture?tt.setTextureCube(V,0):V.isData3DTexture?tt.setTexture3D(V,0):V.isDataArrayTexture||V.isCompressedArrayTexture?tt.setTexture2DArray(V,0):tt.setTexture2D(V,0),q.unbindTexture()},this.resetState=function(){C=0,E=0,R=null,q.reset(),Ct.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ni}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Pe._getDrawingBufferColorSpace(t),e.unpackColorSpace=Pe._getUnpackColorSpace()}};var Oi=-.44;function p_(i,t,e){t.position.copy(i.position),t.position.y=2*Oi-i.position.y;let n=i.getWorldDirection(new $);n.y*=-1,t.lookAt(n.add(t.position)),t.updateMatrixWorld(),t.projectionMatrix.copy(i.projectionMatrix);let s=new Gn(new $(0,1,0),-Oi).applyMatrix4(t.matrixWorldInverse),r=new Re(...s.normal,s.constant),o=new Re(Math.sign(r.x),Math.sign(r.y),1,1).applyMatrix4(i.projectionMatrixInverse);r.multiplyScalar(2/r.dot(o));let a=t.projectionMatrix.elements;a[2]=r.x,a[6]=r.y,a[10]=r.z+1,a[14]=r.w,t.projectionMatrixInverse.copy(t.projectionMatrix).invert(),e.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse)}function e1(i,t){let e=new on;e.layers.set(1);let n=t?352:768,s=new pi(n,Math.round(n*.625)),r=new ae,o={lakeImage:{value:s.texture},lakeView:{value:r}},a=new $,l=new _n,c,f=-1,p=0,d=0,h=-1;function x(u){for(let v of u.children)v.name==="water"||v.name==="meadow"||(v.traverse(w=>w.layers.enable(1)),v.name==="sky"&&(c=v.material.uniforms.image.value));h=-1}let g=-1;function m(u,v,w,M,y=0,C=!1){let E=M?.position.x||0,R=c?.version||0;if(h>=0&&w>=h&&d===v.aspect&&R===f&&y===g&&!(C&&w-h>(t?.54:.12))){let L=l.angleTo(v.quaternion);if(!(a.distanceToSquared(v.position)>(t?.038:4e-4)||L>(t?.02:.003)||Math.abs(E-p)>.14)||L<.12&&w-h<(t?.48:.04))return}h=w,d=v.aspect,f=R,p=E,g=y,a.copy(v.position),l.copy(v.quaternion),p_(v,e,r);let _=i.getRenderTarget(),b=i.shadowMap,{autoUpdate:A,needsUpdate:S}=b;try{b.autoUpdate=b.needsUpdate=!1,i.setRenderTarget(s),i.render(u,e)}finally{i.setRenderTarget(_),b.autoUpdate=A,b.needsUpdate=S}}return{uniforms:o,bind:x,update:m}}var mc=(i,t,e)=>Math.max(t,Math.min(i,e)),th=(i,t)=>Math.hypot(t.x-i.x,t.z-i.z),n1=()=>!0;function pd(i,t){return i.f<t.f||i.f===t.f&&(i.g>t.g||i.g===t.g&&i.id<t.id)}function m_(i,t){let e=i.length;for(;e;){let n=e-1>>1;if(!pd(t,i[n]))break;i[e]=i[n],e=n}i[e]=t}function g_(i){let t=i[0],e=i.pop();if(i.length){let n=0;for(;n*2+1<i.length;){let s=n*2+1;if(s+1<i.length&&pd(i[s+1],i[s])&&s++,!pd(i[s],e))break;i[n]=i[s],n=s}i[n]=e}return t}function i1({bounds:i,obstacles:t=[],walkable:e=n1,step:n=.36}){let{minX:s,minZ:r,maxX:o,maxZ:a}=i;if(!(o>s&&a>r&&n>0))throw RangeError("Invalid navigation bounds or step");let l=Math.ceil((o-s)/n)+1,c=Math.ceil((a-r)/n)+1,f=(o-s)/(l-1),p=(a-r)/(c-1),d=Math.min(.05,n/6),h=[],x=[];for(let I of t)I.r!=null?x.push({...I,r2:I.r*I.r}):h.push({x:I.x,z:I.z,rx:I.w/2,rz:I.d/2});function g(I){if(!I||!(I.x>=s&&I.x<=o&&I.z>=r&&I.z<=a))return!1;for(let T of h)if(Math.abs(I.x-T.x)<=T.rx&&Math.abs(I.z-T.z)<=T.rz)return!1;for(let T of x)if((I.x-T.x)**2+(I.z-T.z)**2<=T.r2)return!1;return!!e(I)}function m(I,T){let D=T.x-I.x,B=T.z-I.z,O=Math.abs(D),H=Math.abs(B),j=I.x+D/2,ht=I.z+B/2;for(let et of h)if(!(Math.abs(j-et.x)>et.rx+O/2||Math.abs(ht-et.z)>et.rz+H/2)&&Math.abs(D*(et.z-I.z)-B*(et.x-I.x))<=O*et.rz+H*et.rx)return et;let st=D*D+B*B;for(let et of x){if(Math.abs(j-et.x)>et.r+O/2||Math.abs(ht-et.z)>et.r+H/2)continue;let ct=st?mc(((et.x-I.x)*D+(et.z-I.z)*B)/st,0,1):0;if((I.x+D*ct-et.x)**2+(I.z+B*ct-et.z)**2<=et.r2)return et}return null}function u(I,T,D){if(I.x===T.x||I.z===T.z||D===0)return!0;let B=e({x:I.x,z:T.z}),O=e({x:T.x,z:I.z});if(B&&O)return!0;if(!B&&!O)return!1;let H={x:(I.x+T.x)/2,z:(I.z+T.z)/2};return e(H)&&u(I,H,D-1)&&u(H,T,D-1)}function v(I,T){if(T.x<s||T.x>o||T.z<r||T.z>a||m(I,T))return!1;if(e===n1)return!0;let D=Math.ceil(th(I,T)/d),B=I;for(let O=1;O<=D;O++){let H=O===D?T:{x:I.x+(T.x-I.x)*O/D,z:I.z+(T.z-I.z)*O/D};if(!e(H)||!u(B,H,8))return!1;B=H}return!0}let w=new Array(l*c);function M(I){if(w[I]===void 0){let T={x:s+I%l*f,z:r+Math.floor(I/l)*p};w[I]=g(T)?T:null}return w[I]}function y(I){let T=mc(I.x,s,o),D=mc(I.z,r,a);if(g({x:T,z:D}))return{x:T,z:D};let B=null,O=1/0;function H(st,et){let ct=(st-I.x)**2+(et-I.z)**2;ct<O&&g({x:st,z:et})&&(B={x:st,z:et},O=ct)}for(let st of h)if(!(Math.abs(T-st.x)>st.rx||Math.abs(D-st.z)>st.rz))for(let et of[-1,1])H(st.x+et*(st.rx+1e-5),D),H(T,st.z+et*(st.rz+1e-5));for(let st of x){let et=Math.hypot(T-st.x,D-st.z);if(et>st.r)continue;let ct=(st.r+1e-5)/(et||1);H(st.x+(et?T-st.x:1)*ct,st.z+(D-st.z)*ct)}for(let st=0;st<w.length;st++){let et=s+st%l*f-I.x,ct=r+Math.floor(st/l)*p-I.z;if(et*et+ct*ct>=O)continue;let it=M(st);it&&(O=et*et+ct*ct,B=it)}if(!B)return null;H(T,B.z),H(B.x,D);for(let st=n/2;st>5e-4;st/=2){let et=B;for(let ct=0;ct<8;ct++)H(et.x+st*E[ct],et.z+st*R[ct])}let j={x:B.x,z:B.z},ht={x:T,z:D};for(let st=0;st<16;st++){let et={x:(j.x+ht.x)/2,z:(j.z+ht.z)/2};g(et)?j=et:ht=et}return j}function C(I,T){let D=g(I)?{x:I.x,z:I.z}:y(I);if(!D)return null;let{x:B,z:O}=T;for(let H=0;H<4&&Math.hypot(B,O)>1e-5;H++){let j={x:D.x+B,z:D.z+O};if(v(D,j))return j;let ht=0,st=1;for(let ct=0;ct<17;ct++){let it=(ht+st)/2;v(D,{x:D.x+B*it,z:D.z+O*it})?ht=it:st=it}let et=m(D,{x:D.x+B*st,z:D.z+O*st});if(D={x:D.x+B*ht,z:D.z+O*ht},B*=1-ht,O*=1-ht,et?.r){let ct=D.x-et.x,it=D.z-et.z,F=(B*ct+O*it)/(ct*ct+it*it);B-=ct*F,O-=it*F}else if(et)Math.abs(D.x-et.x)-et.rx>=Math.abs(D.z-et.z)-et.rz?B=0:O=0;else{let ct=Math.abs(B)>1e-5&&v(D,{x:D.x+mc(B,-d,d),z:D.z}),it=Math.abs(O)>1e-5&&v(D,{x:D.x,z:D.z+mc(O,-d,d)});if(!ct&&!it)break;ct&&(!it||Math.abs(B)>=Math.abs(O))?O=0:B=0}}return D}let E=[1,1,0,-1,-1,-1,0,1],R=[0,1,1,1,0,-1,-1,-1],_=E.map((I,T)=>Math.hypot(I*f,R[T]*p)),b=new Uint8Array(w.length),A=new Uint8Array(w.length);function S(I,T,D){let B=1<<D;if(!(b[I]&B)){let O=1<<(D+4)%8;b[I]|=B,b[T]|=O,!(D%2&&(!M(I+E[D])||!M(I+R[D]*l)))&&M(T)&&v(M(I),M(T))&&(A[I]|=B,A[T]|=O)}return A[I]&B}function L(I){let T=[];for(let D=0;D<I.length-1;){let B=I.length-1;for(;B>D+1&&!v(I[D],I[B]);)B--;T.push({x:I[B].x,z:I[B].z}),D=B}return T}function U(I,T){let D=y(I),B=y(T);if(!D||!B)return null;if(th(D,B)<1e-5)return[];if(v(D,B))return[B];let O=new Float64Array(w.length).fill(1/0),H=new Int32Array(w.length),j=[];function ht(ct,it,F){F>=O[ct]||(O[ct]=F,H[ct]=it,m_(j,{id:ct,g:F,f:F+th(M(ct),B)}))}let st=Math.round((D.x-s)/f),et=Math.round((D.z-r)/p);for(let ct=Math.max(0,et-2);ct<=Math.min(c-1,et+2);ct++)for(let it=Math.max(0,st-2);it<=Math.min(l-1,st+2);it++){let F=ct*l+it,Y=M(F);Y&&v(D,Y)&&ht(F,-1,th(D,Y))}for(;j.length;){let{id:ct,g:it,f:F}=g_(j);if(it>O[ct])continue;if(F-it<n*3&&v(M(ct),B)){let X=[B];for(let at=ct;at!==-1;at=H[at])X.push(M(at));return X.push(D),L(X.reverse())}let Y=ct%l,J=Math.floor(ct/l);for(let X=0;X<8;X++){let at=Y+E[X],St=J+R[X];if(at<0||St<0||at>=l||St>=c)continue;let z=St*l+at,At=it+_[X];At<O[z]&&S(ct,z,X)&&ht(z,ct,At)}}return null}return{valid:g,nearest:y,slide:C,route:U,clear:v}}var nr=(i,t)=>(i-50)*(t==="hall"?.28:.55),ir=(i,t)=>t==="hall"?(i-73)*.43:(i-66)*.34,zi=({x:i,y:t},e)=>({x:nr(i,e),z:ir(t,e)}),Zo=({x:i,z:t},e)=>e==="hall"?{x:i/.28+50,y:t/.43+73}:{x:i/.55+50,y:t/.34+66},Yo=(i,t)=>Math.hypot(i.x-t.x,i.z-t.z),vi={x:20.2,z:-4.8},md=i=>.015+1.13*Math.max(0,1-((i-vi.x)/4.9)**2),Ke={y:2.48,z:-18.37,cart:-.39,feet:.72,west:-25.76,east:-4.58},Bn={x:-14,start:-9.9,crest:-15.37,stop:-16.16,end:-16.85},eh=i=>Ke.y*Math.min(1,Math.max(0,(Bn.start-i)/(Bn.start-Bn.crest)));function Br(i,t){return i==="bank"?-11.56+.62*Math.sin(t*.44)+.87*Math.cos(t*.23):i==="lake"?-10.2+.67*Math.sin(t*.33)+.21*Math.sin(t*1.4):i==="coast"?-11-.92*Math.sin(t*.32):i==="forest"?-14-1.2*Math.cos(t*.3):i==="town"?-35:-10+.8*Math.sin(t*.31)+.33*Math.cos(t*.9)}var nh=i=>20.8+.65*Math.sin(i*.33)+.25*Math.cos(i*.69),gd=i=>{let t=Math.min(1,Math.max(0,i));return t*t*(3-2*t)},gc=i=>2.62*gd((i-4.93)/6.33),ih={lodge:{x:-8.8,z:-5.74,w:8.76,d:4.92,step:{x:-8.4,z:-2.08}},windmill:{x:13.48,z:-5.63,r:2.32,step:{x:12.6,z:-2.78}}},s1=i=>gd((-i-1.3)/12.1),xc=(i,t)=>4.75*s1(i)*gd((t+9.4)/5.45),sh={x:-16.8,z:-1.95,w:3.64,d:2.83},r1={x:-14.15,z:-.5},Jo={x:-20.7,z:-3.56,size:7.7},$o=-11.42;function ns(i){let t=i==="lake"?17:-13,e=Br(i,t)+1;return{x:t,start:e,end:e-16*.58}}function rh(i,{x:t,z:e}){if(i==="bank")return gc(t);if(i==="forest"&&Math.abs(t-Bn.x)<=1.45)return eh(e);if(i==="lake"&&t<-1.3)return xc(t,e);if(i==="farm"&&Math.abs(e-vi.z)<1.7&&Math.abs(t-vi.x)<5.26)return md(t);if(i==="coast"||i==="lake"){let n=ns(i);if(Math.abs(t-n.x)<=1.7&&e>=n.end-.27&&e<n.start+.3)return .22*Math.min(1,(n.start+.3-e)*2.5)}return 0}function x_(i){if(i==="bank")return{bounds:{minX:-20,maxX:20,minZ:-10.6,maxZ:8.2},walkable:({x:r,z:o})=>o>=Br(i,r)+2.44};if(i==="hall")return{bounds:{minX:-11,maxX:11,minZ:-9,maxZ:6},walkable:()=>!0};let t=i==="farm",e=i==="lake"||i==="coast"?ns(i):null,n={minX:t?-24.5:-22,maxX:t?25.6:22,minZ:e?e.end+.2:i==="town"?-12.2:i==="forest"?Bn.stop-.18:-9.9,maxZ:8.35};function s({x:r,z:o}){return i==="forest"&&o<Bn.start?Math.abs(r-Bn.x)<=1.06&&o>=n.minZ:i==="lake"&&r<-1.3&&o<-9.03+5.3*Math.min(1,s1(r)*3.2)?!1:t&&r>=14.85&&Math.abs(o-vi.z)<=.99?!0:t&&r>Math.min(16.1,nh(o)-4.23)?!1:e&&Math.abs(r-e.x)<=1.02&&o>=e.end+.2&&o<=e.start+1?!0:o>=Br(i,r)+1.05}return{bounds:n,walkable:s}}function o1(i,t,e){let n=i1({...x_(i),obstacles:t}),s=(c,f)=>Object.assign(c,Zo(f,i));function r(c){let f=zi(c,i);n.valid(f)||s(c,n.nearest(f))}function o(c,f){let p=e.get(f);return p?Yo(zi(c,i),p):1/0}function a(c,f,p,d){let h=d?e.get(d):zi({x:f,y:p},i);if(!h)return null;r(c);let x=zi(c,i),g=n.route(x,h);if(!g)return null;let m=g.at(-1)||x;if(d&&Yo(m,h)>(h.tolerance??1.9))return null;let u=g.at(-2)||x,v=Yo(u,m),w=Math.min(v,h.reach??0);return v>0&&w>0&&(m.x+=(u.x-m.x)*w/v,m.z+=(u.z-m.z)*w/v),{...Zo(m,i),key:d?.key,points:g,anchor:h}}function l(c,f,p,d,h){let x=zi(c,i),g=x;if(f)for(;f.points.length&&h>0;){let v=f.points[0],w=Yo(v,g);if(w>h){g={x:g.x+(v.x-g.x)*h/w,z:g.z+(v.z-g.z)*h/w};break}g=f.points.shift(),h-=w}else if(p||d){let v=h/Math.hypot(p,d);g=n.slide(x,{x:p*v,z:d*v})}let m=Yo(g,x)>1e-5;m&&(s(c,g),c.heading=Math.atan2(g.x-x.x,g.z-x.z));let u=!!f&&!f.points.length;return u&&f.key&&Yo(f.anchor,g)>.02&&(c.heading=Math.atan2(f.anchor.x-g.x,f.anchor.z-g.z)),{arrived:u,moved:m}}return{fit:r,distance:o,plan:a,advance:l,clear:n.clear}}var{sin:ki,cos:a1,PI:si}=Math,{z:is,y:y_}=Ke,As=5.4,c1=-28,oh=5,l1=16773309,__=11352390,jo=16759627,ah=8209965,Es=4203320,v_=1586257,M_=1337465,Yn=[-1,1],In=i=>[i>>16,i>>8&255,i&255];function f1(i,t,e,n){let s=In(16111267),r=In(13279363),o=In(6509155),a=In(6633282),{x:l,start:c,crest:f,end:p}=Bn,d=Array.from({length:19},(h,x)=>c+(f-c)*x/18);for(let h=1;h<=5;h++)d.push(f+(p-f)*h/5);for(let h=1;h<d.length;h++){let x=d[h-1],g=d[h],m=eh(x),u=eh(g),v=(x+g)*.5,w=(M,y,C)=>[l+M,y,C];e.face(w(-1.46,m,x),w(1.46,m,x),w(1.46,u,g),h%2?r:s,w(-1.46,u,g));for(let M of Yn){let y=l+1.327*M,C=M*1.46;e.face(w(C,m,x),w(C,m-.36,x),w(C,u-.36,g),o,w(C,u,g)),e.trunk(y,m+.61,x,0,u-m,g-x,.071,.071,a,In(12286796),6),e.trunk(y,m+.14,x,0,u-m,g-x,.146,.146,o,s,6),(h%3===1||h===d.length-1)&&(e.box(y,(m+u)*.5+.36,v,.136,.89,.134,a),e.puff(y,(m+u)*.5+.84,v,.12,.129,.127,In(10838067),s),h>6&&e.box(y,(m+u)*.25-.69,v,.27,(m+u)*.5+1.12,.25,o))}}for(let h=0;h<=oh;h++){let x=c1+h*As;i.box(x,.39,is,1.04,2.94,2.8,r);for(let u of Yn){let v=is+u*1.39;i.box(x,1.2,v,.89,2.66,.38,In(10254707));for(let M of[.14,.61,2.41])i.box(x,M,v,1.29,.16,.54,s);let w=u>0?e:i;if(w.box(x,2.88,v,.45,1.02,.44,r),w.box(x,3.37,v,.57,.15,.52,s),u<0?h!==oh-1:h%2===0){w.trunk(x,3.39,v,0,.94,0,.096,.082,a,In(12155208)),w.box(x,4.28,v,.49,.09,.47,a),(u>0?n:t).trunk(x,4.3,v,0,.52,0,.17,.23,In(16749354),In(16772246));for(let y of Yn)for(let C of Yn)w.box(x+.173*y,4.56,v+.173*C,.035,.55,.035,a);w.trunk(x,4.8,v,0,.31,0,.39,0,In(2439510),In(6981022),6),w.puff(x,5.12,v,.074,.138,.074,In(14459204),s)}}if(h===oh)break;let g=x+As/2;i.box(g,2.29,is,As,.34,2.92,r);for(let u=0;u<12;u++)i.box(x+(u+.5)*As/12,2.462,is,As/12-.012,.036,2.73,In(u%2?14925198:16372900));for(let u of Yn){let v=is+1.41*u;i.box(g,2.525,v,As,.18,.24,s);let w=u>0?e:i,M=u<0&&h===oh-1?1.57:0;w.box(g-M/2,3.075,v,As-M,.095,.105,a),w.box(g-M/2,2.97,v,As-M,.064,.076,In(15510867));for(let y=1;y<(M?7:9);y++)w.box(x+As*y/9,2.81,v,.092,.47,.081,a)}let m=(u,v,w,M=1.44)=>[g+a1(u)*v,.46+ki(u)*w,is+M];for(let u=0;u<17;u++){let v=u*si/17,w=(u+1)*si/17,M=m(v,2.28,1.39),y=m(w,2.28,1.39);i.face(M,y,m(w,2.28,1.39,-1.44),o,m(v,2.28,1.39,-1.44)),i.face(M,y,[y[0],2.25,y[2]],r,[M[0],2.25,M[2]]);let C=w-.006;i.face(m(v,2.28,1.39,1.48),m(C,2.28,1.39,1.48),m(C,2.61,1.72,1.48),u%2?s:In(14595476),m(v,2.61,1.72,1.48))}}}var xd=.61;function b_(i,t){let e={yard:M_,forge:v_,farm:__}[t];return i("convoy-"+t,({add:n,box:s,oval:r})=>{s(ah,0,.43,0,2.36,.17,1.21);for(let o of Yn){s(Es,1.47,.57,o*.49,1.56,.096,.061);for(let a of Yn){let l=a*1.016,c=o*xd;s(ah,l,.852,c,.073,.82,.072),s(jo,l,.882,c,.1,.079,.1)}for(let a=0;a<3;a++)s(a%2?ah:11823933,0,.598+a*.135,o*xd,2.1,.129,.067);s(jo,0,.969,o*xd,2.12,.05,.084),s(e,0,.82,o*.66,.46,.58,.042),n(new Ie(.154).scale(.8,1.3,.26),jo,0,.82,o*.69),s(ah,o*1.019,.637,0,.076,.338,1.22);for(let a=0;a<6;a++)s(Es,-.82+a*.33,.532,o*.5,.05,.123,.04)}for(let o=0;o<9;o++){let a=o%2?l1:e,l=-.96+o*.24;n(new we(.679,.679,.245,18,1,!0,-si,si),a,l,1.13,0,0,0,-si/2);for(let c of Yn)s(a,l,1.091,c*.672,.241,.173,.038),r(a,l,1.01,c*.674,.126,.113,.031)}for(let o of Yn){n(new We(.677,.036,5,18,si),jo,o*1.081,1.13,0,0,si/2);for(let a=0;a<2;a++)s(10970419,o*.61,.84,a*.55-.265,.67,.66,.49);for(let a of[.62,1.05])s(15383666,o*.952,a,0,.05,.062,1.16)}for(let o of[-.76,.76])s(Es,o,.376,0,.08,.085,1.52)})}function S_(i){let s=new ne,r=i("post-pony",({box:a,oval:l,cone:c})=>{l(12284480,0,.85,0,.577,.397,.319),l(12284480,.38,1.166,0,.247,.525,.244,0,0,-.46),l(12284480,.656,1.51,0,.325,.299,.259),l(16768157,.915,1.363,0,.229,.188,.207),l(Es,-.617,.76,0,.137,.417,.125,0,0,-.37);for(let f=0;f<6;f++)l(Es,.096+f*.076,1.217+f*.098,0,.162,.21,.163);l(5844528,-.065,.851,0,.076,.413,.326),l(5844528,.299,.862,0,.062,.368,.317);for(let f of Yn)c(12284480,.543,1.827,f*.133,.081,.3,f*.2,0,.23),l(Es,.766,1.535,f*.245,.048,.076,.031),l(l1,.778,1.57,f*.276,.017,.019,.013),l(5844528,.932,1.385,f*.205,.031,.141,.019,0,0,-.42),l(5844528,.651,1.302,f*.213,.317,.025,.03,0,0,.22),l(Es,1.066,1.398,f*.131,.034,.028,.016),l(jo,.293,.88,f*.33,.06,.06,.032),a(11163963,.029,.79,f*.387,.66,.042,.042,.21);l(16768157,.938,1.54,0,.042,.14,.05,0,0,.21)});s.add(r);let o=[];for(let a of Yn)for(let l of Yn){let c=i("pony-leg",({oval:f,add:p})=>{f(12284480,0,-.18,0,.121,.27,.11),p(new we(.08,.065,.25,7),16768157,0,-.488,0),f(Es,.013,-.624,0,.094,.069,.096)});c.position.set(.347*a,.693,.181*l),s.add(c),o.push({leg:c,phase:(a<0?si/2:0)+(l>0?si:0)})}return{horse:s,walk(a){r.position.y=.022*ki(a*2),r.rotation.z=.018*ki(a*2);for(let{leg:l,phase:c}of o){let f=a+c;l.rotation.z=.36*ki(f),l.position.y=.692-.044*ki(f)**2+.105*Math.max(0,a1(f))}}}}function h1(i,t,e,n){let s=new ne,r=new an({map:e,color:16759368,transparent:!0,blending:mn,depthWrite:!1}),o=new Kt(new Ie(.113),new xe({color:16770436})),a=Array.from({length:3},(l,c)=>{let f=new ne,p=S_(t),d=[];p.horse.position.x=2.27,f.add(p.horse);for(let g of[-.764,.764])for(let m of Yn){let u=t("coach-wheel",({add:v,box:w})=>{v(new We(.333,.05,6,20),Es,0,0,0),v(new we(.108,.108,.16,9),jo,0,0,0,si/2);for(let M=0;M<5;M++)w(15247724,0,0,0,.635,.044,.061,M*si/5)});u.position.set(g,.38,m*.712),f.add(u),d.push(u)}let h=[];for(let g of Yn){let m=new dn(r),u=o.clone();m.position.set(.98,1.22,g*.757),u.position.copy(m.position),f.add(m,u),h.push(m)}let x={};for(let g of["yard","farm","forge"]){let m=x[g]=b_(t,g);f.add(m)}return s.add(f),{root:f,wheels:d,steed:p,covers:x,bulbs:h}});return s.visible=!1,s.traverse(l=>{l.layers.enable(1),n&&(l.castShadow=!1)}),i.add(s),{row:s,move(l,c,f){s.visible=!0;let p=f?f.pose.cart-Ke.west:l*1.26;a.forEach(({root:d,wheels:h,steed:x,covers:g,bulbs:m},u)=>{if(d.visible=!f||u===0,!d.visible)return;let v=f?f.pose.cart:c1+(p+u*12+3.91)%36-6;d.position.set(v,y_,is+(f?Ke.cart:0));for(let[w,M]of Object.entries(g))M.visible=w===c;for(let w of h)w.rotation.z=-p/.378;for(let w of m)w.scale.setScalar(.92+.085*ki(l*6+u));x.walk(p*4.9+u)})}}}function u1(i,t,e){let n=_i.clamp((1.21-i.aspect)/.74,0,1),s=e-t.start;if(t.ride){let r=t.ride,o=r.pose.cart+.69,a=4.64+.73*n,l=.6+.37*ki(s*.39);return i.position.set(o+l,5.27+.55*n,is+a),i.lookAt(o,4.11-.29*n,is),360/si*Math.atan(Math.max(3.7,3.91/i.aspect)/a)}if(t.relay){let r=t.relay===3?1:0;return i.position.set(-5.64+ki(s*.35)*.69,5.58+.82*r,-16.13+r),i.lookAt(-3.89,3.84+1.08*r-.52*n,-23.37),54+8*r+48*n}if(t.lens===0){let r=2.04*ki(2*si*1.26*s/12);return i.position.set(-10.24+r+n,4.75+.56*n,-12.77),i.lookAt(-14.07+r,3.43-.31*n,is),44+29*n}return t.lens===1?(i.position.set(12.69+.23*ki(s*.23),3.32,-13.8),i.lookAt(5.86+1.69*n,2.89,-19.82),64+20*n):(i.position.set(-.88+(.96-.55*n)*ki(s*.16),5.26+n*7.76,10.62+n*4.18),i.lookAt(-.82,2.35-.84*n,-5.8+1.5*n),52+n*35)}var{sin:de,cos:Le,abs:qe,sqrt:w_,hypot:yc,floor:_c,max:ch,min:vc,PI:Gi}=Math,Vi=Gi*2,ss=i=>ch(0,vc(1,i)),Je=i=>(i=ss(i),i*i*(3-2*i)),Zn=(i,t,e)=>i+(t-i)*e,Ye=(i,t,e)=>[Zn(i[0],t[0],e),Zn(i[1],t[1],e),Zn(i[2],t[2],e)],Mn=(i,t)=>[i[0]*t,i[1]*t,i[2]*t],Mt=i=>[i>>16&255,i>>8&255,i&255],sr=(i,t)=>{let e=Math.imul(i,1597334677)^Math.imul(t,3812015801);return e=Math.imul(e^e>>>16,2246822507),((e^e>>>13)>>>0)/4294967295};function Or(i,t){let e=_c(i),n=_c(t),s=Je(i-e),r=Je(t-n);return Zn(Zn(sr(e,n),sr(e+1,n),s),Zn(sr(e,n+1),sr(e+1,n+1),s),r)}var T_=Array.from({length:256},(i,t)=>new qt().setRGB(t/255,t/255,t/255,De).r);function yd(i,t,e=!1){let n=i.geometry,s=n.attributes.position,r=new Float32Array(s.count*2);for(let c=0;c<s.count;c++)r[2*c]=(s.getX(c)+s.getY(c)*.21)*t,r[2*c+1]=(s.getZ(c)+s.getY(c)*1.23)*t;n.setAttribute("uv",new ke(r,2));let o=256,a=new Uint8Array(o*o*4);for(let c=0;c<o;c++)for(let f=0;f<o;f++){let p=f/o,d=c/o,h=u=>{let v=p*u,w=d*u,M=_c(v),y=_c(w),C=(E,R)=>sr(E%u,R%u);return Zn(Zn(C(M,y),C(M+1,y),Je(v-M)),Zn(C(M,y+1),C(M+1,y+1),Je(v-M)),Je(w-y))},x=h(8)*.28+h(23)*.26+h(45)*.29+h(82)*.17,g=e?181+36*Je((x-.29)*8)+36*Je((x-.56)*24):186+42*x+22*Je((x-.43)*9)+5*sr(f,c),m=4*(f+o*c);a[m]=a[m+1]=a[m+2]=g,a[m+3]=255}let l=new js(a,o,o,qn);l.wrapS=l.wrapT=$s,l.magFilter=Fn,l.minFilter=yi,l.generateMipmaps=!0,l.needsUpdate=!0,i.material.map=l}var ri=class{xyz=[];colors=[];index=[];point(t,e,n,s){let r=this.xyz.length/3;this.xyz.push(t,e,n);for(let o=0;o<3;o++)this.colors.push(T_[vc(255,ch(0,s[o]|0))]);return r}strip(t,e,n,s){this.index.push(t,e,s,e,n,s)}face(t,e,n,s,r){let o=this.point(...t,s);this.point(...e,s),this.point(...n,s),this.index.push(o,o+1,o+2),r&&(this.point(...r,s),this.index.push(o,o+2,o+3))}puff(t,e,n,s,r,o,a,l,c=0,f=7,p=4){for(let d=0;d<=p;d++){let h=-Gi*.5+d*Gi/p,x=Le(h),g=de(h);for(let m=0;m<f;m++){let u=m*Vi/f+c+d*.35,v=x*de(u),w=x*Le(u),M=1+(.17*de(m*3+d*2+c)+.05*de(m*7+d))*x,y=ss(.48+.43*g-.21*v+.12*w+.08*de(m*5+d+c)),C=this.point(t+s*v*M,e+r*g*M,n+o*w*M,Ye(a,l,y));if(d){let E=m+1===f?C-f+1:C+1;this.strip(C-f,E-f,E,C)}}}}trunk(t,e,n,s,r,o,a,l,c,f,p=7){let d=yc(s,r,o),h=yc(s,r)||1,x=s===0&&r===0?1:r/h,g=-s/h,m=0,u=-o*g/d,v=o*x/d,w=(s*g-r*x)/d;for(let M=0;M<p;M++){let y=M*Vi/p,C=Le(y),E=de(y),R=C*x+E*u,_=C*g+E*v,b=C*m+E*w,A=Ye(c,f,ss(.5-.4*R+.3*_+.21*b)),S=this.point(t+a*R,e+a*_,n+a*b,A);this.point(t+s+l*R,e+r+l*_,n+o+l*b,A);let L=M===p-1?S-2*(p-1):S+2;this.strip(S,L,L+1,S+1)}}box(t,e,n,s,r,o,a){let l=t-s/2,c=t+s/2,f=e-r/2,p=e+r/2,d=n-o/2,h=n+o/2;this.face([l,f,h],[c,f,h],[c,p,h],a,[l,p,h]),this.face([c,f,d],[l,f,d],[l,p,d],Mn(a,.84),[c,p,d]),this.face([l,f,d],[l,f,h],[l,p,h],Mn(a,1.04),[l,p,d]),this.face([c,f,h],[c,f,d],[c,p,d],Mn(a,.76),[c,p,h]),this.face([l,p,h],[c,p,h],[c,p,d],Mn(a,1.18),[l,p,d]),this.face([l,f,h],[l,f,d],[c,f,d],Mn(a,.67),[c,f,h])}mesh(t,{ground:e=!1,sky:n=!1,shadows:s=!1}={}){let r=new ue;r.setAttribute("position",new Zt(this.xyz,3)),r.setAttribute("color",new Zt(this.colors,3)),r.setIndex(this.index);let o={vertexColors:!0,side:he,fog:!n};e&&r.computeVertexNormals();let a=new Kt(r,e?new je(o):new xe(o));return a.receiveShadow=e,a.castShadow=s,t.add(a),a}};function A_(i,t,e,n,s){let r=n?new nc().load(n):null;r&&(r.colorSpace=De,r.wrapS=So);let o=new Kt(new xi(334,32,20),new en({side:vn,depthWrite:!1,uniforms:{image:{value:r},night:s},vertexShader:`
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
        ${r?`vec2 uv=vec2(.50+atan(d.x,-d.z)*.544,.486+.51*tanh(2.7*d.y));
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
      }`}));o.renderOrder=-10,o.name="sky",i.add(o);let a=new ri,l=[[7904716,12047075,14218490],[4750511,9551312,11590372],[2912391,9224336,7322304]];for(let c=0;c<3;c++){let f=[151,105,78][c],p=384,d=9,[h,x,g]=l[c].map(Mt);for(let m=0;m<=d;m++){let u=m/d,v=u*u;for(let w=0;w<=p;w++){let M=Vi*w/p,y=de(M),C=-Le(M),E=c*18.52,R=(H,j=0)=>Or(y*H+E+j,C*H+E+j*.6),_=.5+.5*Le(M*11+E),b=1-qe(de(12*M+.42+E)),A=.11+.35*R(4)+.28*R(11)+.14*R(31)+.11*R(76)+.22*_+.25*b,S=t?Je((C+.81)*6):1,L=A*[20,11,6.5][c]*S,U=.28*v,I=f*(1-U)+R(9,u)*12,T=L*(1-u)+u*-2+de(u*Gi)*6*(R(61,U*8)-.52)-5*(1-S),D=ss(.07+.55*R(12,U*3)+.69*R(59,U*8)-.19*R(3)+.11*de(M*125+u*11)),B=Ye(h,x,D);c<2&&T>[13.1,10][c]+R(21,u)*3+R(87)*2.6&&(B=Ye(Mt(11323620),Mt(16449535),ss(.12+D))),c===2&&D<.33&&(B=Ye(B,Mt(4950174),.36)),B=Ye(B,g,.75*u*u);let O=a.point(y*I,T,C*I,B);w&&m&&a.strip(O-p-2,O-p-1,O,O-1)}}}for(let c=0;c<24&&!r;c++){let f=Vi*(c+e()*.65)/24,p=de(f)*182,d=Le(f)*182,h=18+e()*42;for(let x=0;x<8;x++){let g=x/8-.5,m=(1-qe(g)*1.6)*(3+e()*6);a.puff(p+Le(f)*g*43,h+m*.4,d-de(f)*g*43,8+e()*3,m,8,Mt(12639219),Mt(16777215),c+x,8)}}yd(a.mesh(i,{sky:!0}),.016)}function E_(i,t,e,n,s){let r=new ue,o=[],a=[],l=[];for(let p=0;p<104;p++){let d=p*4;for(let[h,x]of[[-1,-1],[1,-1],[1,1],[-1,1]])o.push(h,x,0),a.push(p);l.push(d,d+1,d+2,d,d+2,d+3)}r.setIndex(l),r.setAttribute("position",new Zt(o,3)),r.setAttribute("seed",new Zt(a,1));let c=new en({uniforms:{time:n,night:s},transparent:!0,depthWrite:!1,vertexShader:`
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
      }`}),f=new Kt(r,c);f.position.set(t,0,e+6),f.frustumCulled=!1,i.add(f)}function C_(i,t,e,n,s){let r=new He(1,1,44,24),{position:o,uv:a}=r.attributes;for(let f=0;f<o.count;f++){let p=a.getX(f)*2-1,d=1-a.getY(f),h=p*(1.94-.45*de(Gi*d)+.4*d*d),x=6.63-.14*p*p+.062*de(p*9)+.032*Le(17*p);o.setXYZ(f,t+h+.07*de(11*p+d*3),x-(x+.53)*d*d,e+2.49+3.53*d+.27*de(p*5)+.13*Le(18*p))}let l=new en({uniforms:{time:n,night:s},side:he,vertexShader:`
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
      }`}),c=new Kt(r,l);i.add(c)}function R_(i,t,e,n){let s={...e,night:n,time:{value:0},blue:{value:t?1:0},hull:{value:new Re(0,0,0,0)}};s.splash={value:new Yt(400,400)};let r=new Kt(new He(650,650),new en({uniforms:s,vertexShader:`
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
      }`}));return r.name="water",r.position.y=Oi,r.rotation.x=-Gi/2,i.add(r),s}function I_(i,t,e){let n=1e6;for(let s=1;s<e.length;s++){let[r,o,a]=e[s-1],[l,c,f]=e[s],p=l-r,d=c-o,h=ss(((i-r)*p+(t-o)*d)/(p*p+d*d));n=vc(n,yc(i-r-h*p,t-o-h*d)/Zn(a,f,h))}return n}function d1(i,t,e,n,s=[],r){let a=1842,l=()=>(a=Math.imul(1664525,a)+1013904223>>>0)/4294967296,c=(q,Q)=>Zn(q,Q,l()),f=q=>q[_c(l()*q.length)],p=t==="coast",d=t==="farm",h=t==="town",x=t==="forest",g=t==="lake",m=t==="bank",u={value:0};A_(i,p,l,n,u),a=1842;let v=R_(i,p,r,u),w=new ri,M=new ri,y=new ri,C=new ri,E=new ri,R=new ri,_=d?[[-12.5,-6,1.1],[-12,-3,.95],[-10,-2.8,.95],[-5,-3.2,.93],[-2,-2,1.2],[2.6,1,1.6],[5.5,1,1.35],[8,-.1,1.2],[12,-3.6,1.25],[15.5,-4.8,1.3],[27,-4.8,1.45]]:m?[[-10.4,-3,1.45],[-8.3,-2,1.53],[-4.2,-.29,1.03],[-1,1,1.43],[3,.48,1.12],[6.7,.22,1.05],[9,-.49,1.04],[12.5,-2.68,1.28],[13.5,-5.6,1.07]]:h?[[0,-30,2],[0,20,2.5]]:g?[[-17.1,.05,1.76],[-14.2,-.5,1.28],[-11.5,.26,1],[-8.55,1.15,1],[-4.7,2.3,.91],[0,3.5,1.08]]:x?[[-15,-13,1.5],[-11,-8,1],[-2,-4,1.2],[2,0,1.2],[5,4,1],[12,11,1.4]]:[],b=q=>Br(t,q);function A(q,Q){let G=d?qe(q-nh(Q))-3.2:90;return vc(Q-b(q),G,34-qe(q)+de(Q*.38),Q<0?100:(g?17:29)-Q+de(q*.41))}function S(q,Q){let G=A(q,Q);return(Je(ch(qe(q)-23,Q-11,x?-Q-10:0)/11)*(.9+2.5*Or(q*.18,Q*.18))+(g?xc(q,Q):m?gc(q):0))*Je(G/2)-1.9*Je((.34-G)*.85)}function L(q,Q){let G=I_(q,Q,_),tt=m&&Q>1?qe(q+.97-.77*de(Q*.56))/1.25:d&&Q>0?qe(q-3.3-.77*de(Q*.8))/1.23:99;return vc(G,tt)}let U=Mt(x?4100704:7187519),I=Mt(x?10934352:13953882),T=Mt(13869673),D=Mt(16768664),B=Mt(14726778),O=Mt(16770998),H=162,j=h?145:113;for(let q=0;q<=j;q++){let Q=Zn(h?-38:-17,32,q/j);for(let G=0;G<=H;G++){let tt=Zn(-37,37,G/H),lt=S(tt,Q),gt=A(tt,Q),N=Or(tt*.47,Q*.47),P=Or(tt*.13,Q*.13),W=l(),rt=ss(P*.47+N*.47+.27*W-.12),k=Je(.08+.64*Or(tt*.21+777,Q*.24)+.28*N+.25*W),K=Ye(U,I,rt),xt=L(tt,Q),nt=Je((1.18-xt+N*.22+W*.15-.18)*2.75);nt>0&&(K=Ye(K,Ye(T,D,k),nt)),p&&(K=Ye(Ye(B,O,rt),K,Je((qe(tt)-23+N*4)*.24)+Je((Q-14)*.1)*.36)),gt<.5&&(K=Ye(K,p?Mt(16118989):Ye(Mt(8026461),Mt(12961684),k),Je((.52-gt)*2)));let _t=M.point(tt,lt,Q,K);G&&q&&gt>-.9&&M.strip(_t-H-2,_t-1,_t,_t-H-1)}}let ht=M.mesh(i,{ground:!0});ht.name="terrain",ht.material.color.setHex(16776958),yd(ht,.135);function st(q,Q,G,tt,lt=0){let gt=[5268342,5724509,5928311][lt],N=[14277815,15060136,12503738][lt];y.puff(q,Q,G,tt*c(.72,1.25),tt*c(.54,1.34),tt*c(.6,1.2),Mt(gt),Mt(N),l()*10,6,3)}function et(q,Q,G,tt,lt){s.push({x:q+lt*G/2,z:Q+lt*tt/2,w:Math.abs(lt*G)+.86,d:Math.abs(lt*tt)+.86});let gt=Mt(6832171),N=Mt(15842419);for(let P=0;P<=lt;P++){let W=q+P*G,rt=Q+P*tt,k=S(W,rt);if(y.trunk(W,k-.1,rt,.02,1.14,0,.13,.095,gt,N),y.puff(W+.02,k+1.04,rt,.12,.073,.12,Mt(11565388),Mt(16768404),P,5,2),P===lt)break;for(let K of[.37,.77])y.trunk(W,k+K,rt,G,.03,tt,.079,.072,gt,N,6)}}let ct=new ri;function it(q,Q,G,tt){let lt=Mt(f([16772293,16180430,15650467])),gt=Mt(6899251),N=Mt(f([14908229,12409399,14836533,10962993])),P=tt,W=tt*1.06,rt=tt*.85;y.box(q,Q+W*.43,G,P*1.8,W*1.14,rt*1.86,lt);for(let k of[-1,1]){let K=G+k*rt;y.face([q-P,Q+W,K],[q+P,Q+W,K],[q,Q+1.87*W,K],lt),y.box(q,Q+W*.48,K,P*1.89,.064,.086,gt),y.box(q,Q+W,K,P*1.96,.087,.085,gt);for(let nt of[-.84,0,.84])y.box(q+P*nt,Q+W*.52,K,.075,W,.097,gt);for(let nt=0;nt<2;nt++){let _t=q+P*(nt?.48:-.48);y.box(_t,Q+W*.76,K,.24,.29,.108,Mt(5134433)),(!nt||q>0)&&ct.box(_t,Q+W*.76,K+.059*k,.184,.235,.019,Mt(nt?16761688:16768917)),y.box(_t,Q+W*.21,K,.24,.29,.108,Mt(7622978))}let xt=q+1.12*P*k;if(y.face([xt,Q+W*.94,G+rt*1.16],[xt,Q+W*.94,G-rt*1.16],[q,Q+W*1.93,G-rt*1.16],Mn(N,k===1?.8:1.1),[q,Q+W*1.93,G+rt*1.16]),g||x||m){let nt=q+k*.913*P;for(let _t of[.1,.54,.955])y.box(nt,Q+W*_t,G,.065,W*.08,rt*1.9,gt);for(let _t of[-.83,0,.83])y.box(nt,Q+W*.5,G+rt*_t,.085,W,.077,gt);for(let _t of[-.425,.425])y.box(nt,Q+W*.74,G+rt*_t,.082,W*.24,P*.215,Mt(4217201)),ct.box(nt+.048*k,Q+W*.74,G+rt*_t,.02,W*.198,P*.165,Mt(16764010)),y.box(nt,Q+W*.59,G+rt*_t,.138,W*.056,P*.33,Mt(9915174));for(let _t=1;_t<=5;_t++){let Rt=_t/6;y.box(Zn(xt,q,Rt),Q+W*(.951+.99*Rt),G,.09,.05,rt*2.32,Mn(N,k>0?.7:.945))}}}y.box(q,Q+W*1.92,G,.14,.084,rt*2.36,Mn(N,1.25)),y.box(q+P*.54,Q+W*1.46,G-rt*.35,.22,W*.89,.24,lt)}function F(q,Q,G,tt,lt=!1,gt=!0){Math.abs(q)<26&&Math.abs(G)<12&&s.push({x:q,z:G,r:.35+.078*tt});let N=Mt(4797506),P=Mt(12025169),W=l()*Vi;E.trunk(q,Q-.14,G,.06*tt*Le(W),tt*.6,tt*.06*de(W),tt*.074,tt*.033,N,P);let rt=Mt(lt?11093362:1334099),k=Mt(lt?16159419:f([6202932,3774536,8894516])),K=Mt(lt?16773624:14347620),xt=gt?12:5;for(let nt=0;nt<xt;nt++){let _t=nt*2.39+W,Rt=nt/xt,wt=tt*(.33-.27*Rt)*c(.72,1.15),Pt=q+wt*Le(_t),Vt=Q+tt*(.57+.34*Rt+l()*.09),Bt=G+wt*de(_t),Ct=tt*c(.16,.27)*(gt?1:1.2);if(nt<5){let ft=q+tt*.028*Le(W),ut=Q+tt*c(.22,.35),ot=G+tt*.028*de(W);E.trunk(ft,ut,ot,Pt-ft,Vt-ut,Bt-ot,tt*.044,tt*.011,N,P,5)}let kt=Ye(rt,k,Rt*.32),Z=Ye(k,K,.55+.43*Rt);if(E.puff(Pt,Vt,Bt,Ct*1.26,Ct*.86,Ct,kt,Z,_t,gt?8:5,gt?5:3),!!gt){for(let ft=0;ft<5;ft++){let ut=ft*1.25+_t,ot=Ct*c(.6,.96),pt=Ct*c(-.3,.6),vt=Pt+Le(ut)*ot,Dt=Vt+pt,yt=Bt+de(ut)*ot;E.puff(vt,Dt,yt,Ct*.6,Ct*.45,Ct*.59,Ye(rt,k,ss(.25+pt/Ct)),Ye(Z,K,l()*.8),ut,6,3)}for(let ft=0;ft<65;ft++){let ut=l()*Vi,ot=c(-1,1.3),pt=Ct*c(1.08,1.56),vt=Pt+pt*Le(ot)*de(ut),Dt=Vt+pt*.71*de(ot),yt=Bt+pt*Le(ot)*Le(ut),Et=Ct*c(.029,.081),Nt=.52*Et,Ot=Ye(k,K,ss(l()*.72+.14+de(ot)*.35)),Jt=.46*de(ut*8);E.face([vt-Et,Dt-Jt*Et,yt],[vt,Dt+Nt,yt+.01],[vt+Et,Dt+Jt*Et,yt-Nt],Ot,[vt,Dt-Nt,yt+.02])}}}}function Y(q,Q,G,tt,lt=1){Math.abs(q)<26&&Math.abs(G)<11&&s.push({x:q,z:G,r:.33+.059*tt});let gt=Mn(Mt(1460051),lt),N=Mn(Mt(7451484),lt);if(E.trunk(q,Q-.2,G,0,tt*.79,0,tt*.048,tt*.021,Mt(4337202),Mt(11170900),5),x&&tt>3.7){let P=sr(Math.floor(q*10),Math.floor(G*10))*Vi;for(let W=0;W<6;W++){let rt=tt*(.226-.024*W),k=tt*(.191+.127*W),K=P+2.4*W,xt=de(P)*.016*tt*W/5,nt=Ye(Mn(gt,.76),N,W*.094),_t=Ye(N,Mt(12445821),W*.058),Rt=E.point(q+xt,Q+k+tt*(.3-.012*W),G,_t);for(let wt=0;wt<=22;wt++){let Pt=Vi*wt/22+K,Vt=Le(Pt),Bt=de(Pt),Ct=(wt%2?.73:1)*(.95+.13*de(7*Pt+P)),kt=rt*Ct,Z=k+rt*(wt%2?.16:-.105)+.115*rt*de(3*Pt),ft=ss(.46-.3*Vt+.15*Bt+.14*Le(wt*3.57+P)),ut=E.point(q+xt+kt*Vt,Q+Z,G+kt*Bt,Ye(nt,_t,ft*.3));E.point(q+xt+kt*.64*Vt,Q+Z+.54*rt,G+kt*.64*Bt,Ye(nt,_t,ft)),wt&&(E.strip(ut-2,ut,ut+1,ut-1),E.index.push(ut-1,ut+1,Rt))}}return}for(let P=0;P<4;P++){let W=tt*(.255-.04*P);E.trunk(q,Q+tt*(.12+P*.157),G,0,tt*.4,0,W,0,gt,N,9)}}function J(q,Q,G,tt){let lt=S(q,Q),gt=l()*Vi;if(lt<-.05)return;let N=Mt(f([4756029,5607214,7841835,4687434])),P=Mt(f([11392059,15916911,13888340,9555541]));for(let K=0;K<4;K++){let xt=K*Vi/4+gt,nt=Le(xt),_t=de(xt),Rt=q+nt*G*.22,wt=Q+_t*G*.22,Pt=G*c(.12,.28),Vt=c(.45,1.3)*G,Bt=C.point(Rt-_t*Pt,lt-.02,wt+nt*Pt,N);C.point(Rt+_t*Pt,lt-.02,wt-nt*Pt,N),C.point(Rt+nt*G*.6,lt+Vt,wt+_t*G*.6,P),C.index.push(Bt,Bt+1,Bt+2)}if(!tt)return;let W=lt+G*1.3,rt=G*.45,k=Mt(tt);for(let K=0;K<5;K++){let xt=K*1.256+gt,nt=Le(xt)*rt,_t=de(xt)*rt,Rt=W-_t*.42+qe(nt)*.3;C.face([q,W,Q],[q+nt*.65-_t*.4,Rt,Q+_t*.65+nt*.3],[q+nt,Rt+rt*.14,Q+_t],k,[q+nt*.65+_t*.4,Rt,Q+_t*.65-nt*.3])}C.face([q-rt*.34,W,Q],[q,W+rt*.5,Q-rt*.25],[q+rt*.32,W,Q],[255,188,36],[q,W-rt*.12,Q+rt*.31])}for(let q=0;q<4200;q++){let Q=c(-27,27),G=c(-12,14),tt=L(Q,G),lt=A(Q,G);if(tt<1.12||lt<.18||p&&qe(Q)<22||d&&Q>-21&&Q<-3&&G>-2&&G<6.4||Or(Q*.31,G*.39)<.36&&lt>2&&tt>1.4)continue;let N=lt<1.9||tt<1.44||G<-7||qe(Q)>21,P=c(.09,.22)*(N?1.35:.87);if(J(Q,G,P),l()<(N?.19:.032)){let W=f([16775654,16775406,16767798,16750519,16742524,14137855]);for(let rt=0;rt<6;rt++)J(Q+c(-.41,.41),G+c(-.4,.4),c(.14,.29),W)}}if(_.length)for(let q=0;q<820;q++){let Q=c(-17,16),G=c(-10,12);if(L(Q,G)>.89||A(Q,G)<.6)continue;let tt=c(.04,.32);y.puff(Q,(g||m?S(Q,G):0)+.005,G,tt*1.4,.026+tt*.058,tt,Mn(Mt(14002295),c(.89,1)),Mt(16772547),q,6,2)}for(let q=0;q<78;q++){let Q=q*Vi/78,G=Le(Q)*c(26,33),tt=de(Q)*c(17,27),lt=S(G,tt);if(lt<0||p&&tt<-2||h&&tt<0||m&&tt>8&&qe(G)<24||g)continue;let gt=x&&G<-20&&tt<-8?Math.min(G,-29.8):G;q%5===0?F(gt,lt,tt,c(3.8,6),l()<.22,!1):Y(gt,lt,tt,c(3,8))}if(d||h)if(d){et(-23,-2.9,1.76,0,5),et(-6.4,-6.15,1.95,0,4),et(9.3,-6.4,1.77,0,4),et(-22.8,7.35,1.87,0,6),et(-4.7,7.35,1.69,0,3);for(let[q,Q,G,tt]of[[-20,-5.4,8,!0],[-25,-3,5],[-7.8,-7.7,5.65,!0],[14.6,-7.6,5.4],[26.2,6.9,5.8,!0],[10,10,4.2],[-17,10.4,5.6]])F(q,S(q,Q),Q,G,tt);for(let q=0;q<126;q++){let Q=c(-10,15),G=nh(Q)+f([-1,1])*c(3,3.75);qe(Q+4.8)>2&&st(G,-.18,Q,c(.21,.76))}for(let q=0;q<25;q++){let Q=(q-12)*.42,G=vi.x+Q,tt=vi.z,lt=md(G),gt=-1.2+1.97*w_(ch(0,1-(Q/3.46)**2));w.box(G,(lt+gt)/2,tt,.423,lt-gt,3.3,Mt(11380373));for(let N of[-1,1]){let P=tt+N*1.57;y.box(G,lt+.23,P,.415,.49,.29,Mn(Mt(14141094),c(.77,1.05))),y.box(G,lt+.51,P,.43,.12,.36,Mt(14734524)),y.box(G,gt+.11,P,.409,.29,.36,Mt(13154717)),q%6===0&&(y.box(G,lt+.31,P,.43,.76,.43,Mt(12893608)),y.box(G,lt+.71,P,.56,.15,.55,Mt(15127471)))}}}else for(let q of[-1,1]){F(q*24,0,2,7,!0);for(let Q of[5,15,23])F(q*Q,0,-13,c(4,6),l()<.62);for(let Q=0;Q<22;Q++){let G=q*(Q+.5)+q*2.7;y.box(G,1.42,-16,.996,3.1,1.74,Mt(Q%2?13287344:14076337)),y.box(G,3.29,-16,.61,.66,1.7,Mt(14999240))}}for(let q=0;q<110;q++){let Q=c(-31,31),G=b(Q)+c(-.33,.41);!h&&(!p||qe(Q)>22)&&st(Q,-.18,G,c(.11,.53),p?1:0)}let X,at;if(x){let q=new ri,Q=new ri;f1(y,ct,q,Q),X=q.mesh(i,{shadows:!0}),X.name="approach",at=Q.mesh(i),at.material.fog=!1;for(let G of[-1,1]){let tt=G<0?-29.23:.28;y.puff(tt,0,-18.5,3.32,2.45,2.82,Mt(2836313),Mt(11917684),G,9,5),y.box(tt,1.73,-18.37,2.77,1.48,3.67,Mt(9732477)),it(tt,4.66,-18.37,1.62);let lt=tt+G*3.23;y.box(lt,1.04,-18.43,5.35,3.06,3.44,Mt(7760498)),y.box(lt,4.56,-18.43,5.35,.6,3.68,Mt(11178095));for(let N of[-1,1])y.box(lt,3.44,-18.43+N*1.61,5.35,2.14,.47,Mt(9007985)),y.box(lt,4.38,-18.43+N*1.61,5.46,.21,.64,Mt(15844241));let gt=lt+G*2.46;y.box(gt,2.4,-18.43,.46,5,3.6,Mt(3557723));for(let N=0;N<4;N++){let P=-20.25+1.12*N,W=gt+G*.21*Le(N),rt=4.91+.76*de(N+.25);y.trunk(W,-.69,P,-.21*G,rt+1,.14,1.14,.92,Mt(2506323),Mt(6261113),9),y.puff(W,rt+.23,P,1.13,.44,1.14,Mt(2384729),Mt(9816411),N),E.puff(W+G*.29,rt+.41,P,.82,.4,.72,Mt(3306062),Mt(11852390),N),N%2===0&&E.puff(W+.5*G,rt*.55,P+.34,1.02,.35,.86,Mt(1923402),Mt(8958538),N)}for(let N=0;N<11;N++){let P=tt+G*(1.57+N*.42),W=-16.73+.26*de(N*3.24),rt=1.49+.56*Le(N*2.4)+N*.26;y.puff(P,rt*.44,W,.89,rt*.78,.83,Mt(2770524),Mt(7967620),N),E.puff(P,4.88,-17.04,.66,.49,.77,Mt(1333094),Mt(12242794),N),N%3===0&&E.puff(P,rt*1.15,W,.89,.39,1.03,Mt(2448465),Mt(11851114),N)}Y(lt,4.38,-18.4,3.86);for(let N of[-1,1]){let P=-18.37+N*1.42;y.box(tt,3.48,P,2.57,2.3,.58,Mt(14007186));for(let W of[2.45,4.48])y.box(tt,W,P,2.82,.19,.74,Mt(6898739));for(let W of[-1.16,.03,1.16])y.box(tt+W,3.53,P,.125,2.12,.68,Mt(7817017))}}for(let G=0;G<17;G++){let tt=-39+G*2.04,lt=-32+1.45*de(G),gt=2.1+1.05*Le(G*.58);y.puff(tt,0,lt,4.6,gt,4,Mt(2506072),Mt(8567653),G,9,5),Y(tt,gt*.7,lt-.9,c(3.72,7.22),.91),G%3!==0&&G<15&&it(tt,gt*.66,lt+1.62,c(.86,1.32))}for(let[G,tt,lt]of[[-23,-10.4,9],[-19.2,-10.6,7.2],[-17.9,-11.2,9.3],[-10.1,-10.92,7.7],[-8.65,-11.6,5.1],[-2.06,-11.39,8.37],[-.69,-11.65,5.06],[12.87,-11.3,6.68],[14.53,-11.4,9.19],[19.45,-11.44,8.28],[21,-10.33,6.41]])Y(G,S(G,tt),tt,lt,1.17);F(-17.78,0,-11.5,5.35,!0),F(3.11,0,-11.56,5.28,!0);for(let G=0;G<120;G++){let tt=c(-23,23),lt=c(-11.6,-10.33);if(qe(tt+14)<2.38)continue;let gt=c(.29,.87);E.puff(tt,S(tt,lt)+.14,lt,gt,gt*c(.44,1.21),gt,Mt(1529705),Mt(G%4===0?15906169:11328349),G)}for(let G of[-1,1]){let tt=-14+2.5*G;for(let lt=0;lt<6;lt++)y.box(tt,lt*.65+.32,-11,lt===0||lt===5?1.42:1.15,.64,1.25,Mt(lt%2?10922638:13158046));F(G*22.9,0,-5,9,G===1),F(G*25,0,4,7.5)}for(let G=0;G<15;G++){let tt=G*Gi/15,lt=(G+.97)*Gi/15,gt=(k,K,xt)=>[-14+K*Le(k),3.9+K*de(k),xt],N=gt(tt,1.96,-10.38),P=gt(lt,1.96,-10.38),W=gt(lt,3,-10.38),rt=gt(tt,3,-10.38);y.face(rt,N,P,Mt(G%3===0?12502429:14276016),W),y.face(N,gt(tt,1.96,-11.7),gt(lt,1.96,-11.7),Mt(8681833),P),l()<.74&&E.puff(...gt(tt,3,-10.85),.63,.36,.55,Mt(3366464),Mt(12241988),tt);for(let k=0;k<3;k++){let K=-14+2.84*Le(tt)+.11*k,xt=3.92+2.87*de(tt),nt=.4+1.2*sr(k,G);for(let _t=0;_t<7;_t++){let Rt=.14-.014*_t;E.puff(K+.076*de(_t),xt-_t*nt*.14,-10.32,Rt,.156,Rt*.7,Mt(_t>2?9722026:2517840),Mt(_t>2?16762622:11984737),_t,5,2)}}}}if(m){for(let[q,Q,G,tt]of[[-15,-5.68,8.2,1],[-19,-8,6],[-18,1,6.8],[-22,4,7.1,1],[17.9,-7.4,7,1],[20.8,-4,5],[21,3,5.4],[22,6,6.7,1]])F(q,S(q,Q),Q,G,tt);for(let[q,Q]of[[-16,-8.2],[-18.3,-5.9],[-13.9,-9.2],[-11.5,-8.65],[21,-9],[19,-8]])Y(q,S(q,Q),Q,c(4.6,7));et(-20,4.75,1.74,0,4),et(13.2,4.34,1.75,0,5);for(let q=0;q<116;q++){let Q=c(-23,23),G=b(Q)+c(.48,1.52);st(Q,S(Q,G)-.23,G,c(.32,.96),2)}for(let q=0;q<212;q++){let Q=c(-17.2,17.2),G=c(-8.8,7.41),tt=L(Q,G);if(tt<1.28||tt>2.05||qe(Q)<2.1)continue;let lt=f([16776415,16758734,16756564,14203391]);for(let gt=0;gt<5;gt++)J(Q+c(-.26,.26),G+c(-.26,.26),c(.14,.39),lt)}for(let q=0;q<2e3;q++){let Q=c(4,21),G=c(-9.2,4.03);if(L(Q,G)<1.53||yc(Q-13.48,G+5.63)<2.68||Or(Q*.26,G*.29)<.32)continue;let tt=S(Q,G),lt=c(.48,.96),gt=.12*de(Q*3+G)+.07,N=Mn(Mt(16764239),c(.81,1.09));C.face([Q-.029,tt-.04,G],[Q+.029,tt-.04,G],[Q+gt+.014,tt+lt,G],N,[Q+gt-.014,tt+lt,G]),C.face([Q,tt,G+.05],[Q+.31,tt+lt*.75,G],[Q,tt+lt*.23,G-.08],Mt(14993472));for(let P=-1;P<=1;P+=2){let W=Q+gt,rt=tt+lt;C.face([W-.054,rt,G+.035*P],[W+gt*.58,rt+.238,G],[W+.054,rt+.034,G-.035*P],Mt(16770963),[W,rt-.14,G])}}}if(x||g||d||m){let q=x?8:g?$o:m?-20:-21,Q=x?-24:m?-32:-55;for(let G=0;G<22;G++){let tt=c(-11,11),lt=c(4,8),gt=x&&q+tt<4?5*Je((4-q-tt)/4):0;y.puff(q+tt,0,Q-qe(tt)*.24-gt,c(2.5,4),lt,3.2,Mt(3295572),Mt(9610619),tt,8,5),Y(q+tt,lt*.76,Q-2-gt,c(2,4))}y.box(q,2.83,Q+1.12,5.3,6.94,2.2,Mt(4286066));for(let G of[-1,1])for(let tt=0;tt<17;tt++){let lt=tt*2.32+G,gt=q+G*(2.77+tt*.61+.42*Le(lt)),N=x?6*Je((3.4-gt)/3.13):0,P=Q+2.7-qe(gt-q)*.21+.58*de(lt)-N,W=6.23-tt*.2+1.32*Le(lt*.53);y.trunk(gt,-.7,P,.16*G,W+.7,-.41,1.58,1.12,Mt(2504779),Mt(8362883),7),y.puff(gt,W,P-.4,1.44,.62,1.52,Mt(3171412),Mt(10734939),lt),y.puff(gt,W*.26,P+1.1,1.39,W*.36,1.18,Mt(2440788),Mt(5339496),lt),y.puff(gt,W*.61,P+1.1,1.16,.41,.79,Mt(3435088),Mt(8565820),lt),tt%2&&Y(gt,W+.29,P-.72,2.32+.81*Le(lt))}if(g){for(let gt of[-1,1])for(let N=0;N<35;N++){let P=N*2.32+gt,W=q+gt*(2.95+c(.3,10)),rt=Q+5.42-qe(W-q)*.2+de(P)*.6,k=c(.63,2.1);st(W,-.55,rt,k,2),N%3===0&&Y(W,k*.4-.48,rt,c(.95,2.3)),N%4===1&&E.puff(W,k*.48,rt,1.12,.73,1,Mt(1660492),Mt(11395956),N),N%6===0&&F(W,4.9+.8*Le(P),rt-2.6,c(1.48,3.26),N===12||N===30,!1)}let G=q+5.67,tt=Q+6.16,lt=Mt(10050098);for(let gt=0;gt<15;gt++){let N=gt<10?1.06:1.06-(gt-9)*.195,P=tt-1.96+gt*.376;if(y.box(G,N,P,gt<10?5.7:1.75,.166,.376,Mn(lt,gt%2?1.12:1)),gt%3===1)for(let W of[-1,1]){let rt=G+W*(gt<10?2.7:.78);y.trunk(rt,-1,P,0,1.81+N,0,.118,.13,Mt(5516835),Mt(12747846)),y.puff(rt,N+.85,P,.18,.082,.18,Mt(11963212),Mt(16768413))}}it(G,1.22,tt-.49,1.79),y.box(G,1.8,tt+1.05,.73,1.24,.17,Mt(6570283)),y.box(G-.24,1.77,tt+1.16,.094,.13,.064,Mt(16763737)),y.box(G-1.95,2.63,tt+.94,.09,3.3,.09,lt),y.box(G-2.32,3.78,tt+.94,.78,.676,.071,Mt(12138797)),y.box(G-2.32,3.78,tt+.99,.43,.28,.052,Mt(16772794)),y.box(G+1.87,1.47,tt+.51,.69,.67,.78,lt),y.box(G+1.87,1.48,tt+.51,.135,.712,.81,Mt(16757335))}C_(i,q,Q,v.time,u),(x||m)&&E_(i,q,Q,v.time,u),v.splash.value.set(q,Q+6);for(let G=0;G<24;G++){let tt=q+(G-12)*.19;R.puff(tt,c(-.39,-.24),Q+c(5.3,6.6),.55,c(.31,.83),.95,Mt(9231327),Mt(16777215),tt,6,3)}}if(p||g){let{x:q,start:Q}=ns(t),G=Q-1;if(g){F(Jo.x,S(Jo.x,Jo.z),Jo.z,Jo.size,!0),et(-22.95,-3.6,0,1.89,4),et(-22.95,3.96,1.78,3);for(let gt=0;gt<53;gt++){let N=c(-26,-10),P=c(-8.45,-5.7);st(N,S(N,P)-.18,P,c(.41,1.37),2)}for(let gt=0;gt<235;gt++){let N=c(-20.1,-2.3),P=c(-3.63,5.21);if(L(N,P)<1.24||N<-14.5&&P<.4)continue;let W=f([16774393,15259903,10001151,16766308,16748208]);for(let rt=0;rt<4;rt++)J(N+c(-.25,.25),P+c(-.25,.25),c(.16,.33),W)}}else F(-24,0,-4.8,6),F(24.5,0,-3,6);for(let gt=0;gt<17;gt++){let N=G+1-gt*.58;if(w.box(q,.14,N,3.4,.16,.56,Mn(Mt(11303239),c(.8,1.14))),gt%4===0)for(let P of[-1,1])y.trunk(q+P*1.52,-1,N,0,1.93,0,.15,.16,Mt(6700074),Mt(13608556)),y.puff(q+P*1.52,.92,N,.17,.055,.17,Mt(9393724),Mt(15650452))}for(let gt of[-1,1])for(let N=0;N<16;N+=4){if(!g&&gt<0&&N===8)continue;let P=q+gt*1.52,W=Q-N*.58;for(let rt=0;rt<6;rt++){let k=K=>.88-.21*de(Gi*K/6);y.trunk(P,k(rt),W-rt*2.32/6,0,k(rt+1)-k(rt),-2.32/6,.032,.032,Mt(7618848),Mt(15649414),5)}}let tt=q+2.86,lt=G-3.8;for(let gt=0;gt<=14;gt++){let N=gt/7-1,P=.78*(1-N*N),W=.14+.18*N*N,rt=[[-P,W],[-P*.95,W-.08],[-P*.84,-.23],[-P*.55,-.6],[P*.55,-.6],[P*.84,-.23],[P*.95,W-.08],[P,W],[P*.86,W],[P*.62,-.21],[-P*.62,-.21],[-P*.86,W]],k=[15908467,2781291,7684403,5845289,7684403,2781291,15908467,16767650,9786680,6501935,9786680,16767650];for(let K=0;K<rt.length;K++){let[xt,nt]=rt[K],_t=rt.length,Rt=R.point(tt+xt,nt,lt+N*1.82,Mt(k[K]));if(gt){let wt=K===_t-1?Rt-_t+1:Rt+1;R.strip(Rt-_t,wt-_t,wt,Rt)}}}for(let gt of[-.56,.56])R.box(tt,.088,lt+gt,1.28,.083,.31,Mt(14788455));R.trunk(tt-.73,.15,lt,.93,.045,2.18,.031,.042,Mt(7815466),Mt(15313514))}if(!h)for(let[q,Q,G]of[[-8,-29,2.9],[g?-18:-14,-38,1.9],[g?2.1:7,g?-18.6:-20,1.66],[39,-24,2.3]])R.puff(q,-.35,Q,G*.48,G*.112,G*.19,Mt(4533287),Mt(13270590),3,8,3),R.trunk(q,-.3,Q,0,G,0,.027,.02,Mt(4533287),Mt(15642455),4),R.face([q,-.24+G,Q],[q,G*.2-.24,Q],[q-G*.41,G*.2-.29,Q],Mt(16774877)),R.face([q+.04,G*.73-.24,Q],[q+.04,G*.21-.24,Q],[q+G*.3,G*.29-.24,Q],Mt(16372885));if(!p&&!x){let q=h?0:g?24:m?1.62:21,Q=h?-24:g?-47:m?-49:-36,G=(lt,gt)=>h?0:3.1-5*Je((yc((lt-q)*.76,gt-Q)-8.8)/8);if(!h){let lt=new ri;for(let gt=0;gt<=28;gt++)for(let N=0;N<=46;N++){let P=q+N-23,W=Q+(gt-14)*1.29,rt=G(P,W),k=lt.point(P,rt,W,Ye(Mt(3705952),Mt(12246104),l()));N&&gt&&lt.strip(k-48,k-1,k,k-47)}lt.mesh(i)}let tt=e("castle");tt.position.set(q,G(q,Q),Q),tt.rotation.y=h||m?0:-.25,tt.scale.setScalar(h||m?1:g?.91:.77),i.add(tt);for(let lt=0;lt<16;lt++){let gt=lt/15*Gi-Gi/2,N=q+(h?13.5:15.4)*de(gt),P=Q+(h?4:10.18)*Le(gt)+c(.2,1.58);if(h&&qe(N)<6.5||(g||m)&&qe(N-q)<2.35)continue;let W=G(N,P);if(lt%3===0)F(N,W,P,c(2.9,4.1),l()>.42,!1);else if(h&&lt%4===1){let rt=e("cottage");rt.position.set(N,W-.1,P),rt.scale.setScalar(c(.48,.67)),rt.rotation.y=c(-.6,.6),i.add(rt)}else it(N,W,P,c(.9,1.43));for(let rt=0;rt<3;rt++){let k=N+c(-1.82,1.9),K=P+c(.95,2.6);(!g||qe(k-q)>1.8)&&Y(k,G(k,K)-.12,K,c(1.3,3.2))}}if(g||m){for(let lt=0;lt<126;lt++){let gt=-1.65+lt*3.3/125,N=c(13.36,15.37),P=q+N*de(gt)/.76,W=Q+N*Le(gt);qe(P-q)<1.9||(st(P,-.38,W,c(.38,1.28),lt%4===0?1:2),lt%2===0&&E.puff(P,.414,W-.43,.95,.67,.91,Mt(2377531),Mt(11459912),gt,6,3))}for(let lt=0;lt<24;lt++){let gt=Q+8.2+lt*.315,N=3.15-3.05*Je((gt-Q-9)/6.4);y.box(q,N*.5-.32,gt,2.35,N+.64,.365,Mt(lt%3?14794641:16179121));for(let P of[-1,1]){let W=q+P*1.2;y.box(W,N+.098,gt,.29,.36,.33,Mt(11835002)),lt%6===0&&(y.box(W,N+.42,gt,.43,1.13,.43,Mt(12296581)),y.puff(W,N+1.05,gt,.26,.25,.28,Mt(12949067),Mt(16777151)))}}for(let lt=0;lt<16;lt++){let gt=Q+15.8+lt*.39;if(y.box(q,.009,gt,3,.19,.382,Mt(lt%2?11036740:13404232)),lt%5===0)for(let N of[-1,1])y.box(q+N*1.34,-.13,gt,.23,1.68,.24,Mt(7291689))}}}if(p){y.puff(25,-2,-50,19,4.7,9,Mt(3229269),Mt(9681497),3,18,7);for(let G=0;G<5;G++){let tt=2.05-.23*G,lt=Mt(G%2?14891321:16773589);y.trunk(25,G*1.65+1,-50,0,1.68,0,tt,tt-.22,Mn(lt,.6),lt,14)}y.trunk(25,9.2,-50,0,.34,0,1.42,1.42,Mt(2438993),Mt(6316662),14),y.trunk(25,9.54,-50,0,1.25,0,.78,.78,Mt(16222533),Mt(16776389),14),y.trunk(25,10.79,-50,0,1.56,0,1.34,0,Mt(9449775),Mt(15554388),12);for(let G=0;G<14;G++)Y(25+c(-10,10),.79,-50+c(-3,3),c(2.1,4.2))}C.mesh(i).name="meadow",w.index.length&&w.mesh(i,{shadows:!0}),y.mesh(i,{shadows:!0}).name="masonry";let St=E.mesh(i,{shadows:!0});St.name="grove",yd(St,.23,!0);let z=R.index.length?R.mesh(i):null,At=i.children.filter(q=>q!==at&&q.material?.isMeshBasicMaterial).map(q=>q.material),It=new qt(.12,.168,.37),Lt=ct.index.length?ct.mesh(i):null;return Lt&&(Lt.visible=!1,Lt.material.fog=!1),(q,Q,G,tt=0,lt=!1)=>{if(u.value!==tt){u.value=tt,Lt&&(Lt.visible=tt>.43,Lt.material.color.setScalar(Je((tt-.43)*2.5)));for(let gt of At)gt.color.setHex(16777215).lerp(It,tt)}X&&(X.visible=!lt,at.visible=!lt&&Lt.visible,at.material.color.copy(Lt.material.color)),v.time.value=q,Q?v.hull.value.set(Q.position.x,Q.position.z,Q.rotation.y,G):v.hull.value.w=0,z&&(z.position.y=.055*de(1.25*q))}}var _d=new Map,Pn=Math.PI,lh=2*Pn,{cos:Qo,sin:Mc}=Math,$e=[-1,1],Ko=16772553,ve=6567978,oi=9720631,fh=4007472,rr=12020536,ai=16430914,Jn=3424346,hh=[12010537,14112306,14966580,14640955,13060395,13783092,15825990],vd=[3360898,3889045,5270956,5334944,3559303],p1=[1591161,2315405,2125482,2979756,3040151],$n=[11180686,12825242,13417631,12102303,13681063],bn=[15326928,16379611,15787998,16181454,15129022],Md=[6656824,11257414,4618556,9549109],bd=[16773577,16743309,16759879,15948694,16760022];function P_(){let t=new Uint8Array(65536),e=37;for(let s=0;s<128;s++)for(let r=0;r<128;r++){e=e*16807%2147483647;let o=4*(r+s*128),a=232+6*Mc((r+3*Qo(s*.19635))*.3927)+5*Qo(s*.7854+r*.09817)+12*e/2147483647;t[o]=t[o+1]=t[o+2]=a,t[o+3]=255}let n=new js(t,128,128);return n.wrapS=n.wrapT=$s,n.magFilter=Fn,n.minFilter=yi,n.generateMipmaps=n.needsUpdate=!0,n}var m1=new je({vertexColors:!0,map:P_(),side:he}),Sd={value:0};m1.onBeforeCompile=i=>{i.uniforms.windowLight=Sd,i.vertexShader=`attribute float glass; varying float lantern;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 lantern=glass;`),i.fragmentShader=`uniform float windowLight; varying float lantern;
`+i.fragmentShader.replace("#include <emissivemap_fragment>",`
    #include <emissivemap_fragment>
    totalEmissiveRadiance+=vec3(1.3,.58,.085)*lantern*windowLight;`)};function L_(i){let t=new ne;t.name=i;let e=193;function n(){return e=e*16807%2147483647,e/2147483647}let s=F=>F[Math.floor(n()*F.length)],r=new Map;function o(F){return r.has(F)||r.set(F,new qt(Math.abs(F)).multiplyScalar(F<0?1.9:1)),r.get(F)}let a=[],l=[],c=[],f=[],p=[],d=new ae,h=(...F)=>new $(...F);function x(F,Y,J,X,at,St=1,z=0){let At=d;d=At.clone().multiply(new ae().makeTranslation(F,Y,J)).multiply(new ae().makeRotationY(X)),z&&d.multiply(new ae().makeRotationZ(z)),St!==1&&d.scale(h(St,St,St)),at(),d=At}function g(F,Y,J,X,at,St=1,z=1){let At=a.length/3,It=o(F),Lt=h(...Y),q=Lt.distanceTo(h(...J))*.65,Q=Lt.distanceTo(h(...at||X))*.65;function G(tt,lt,gt,N){Lt.set(...tt).applyMatrix4(d),a.push(Lt.x,Lt.y,Lt.z),l.push(It.r*N,It.g*N,It.b*N),p.push(F<0||F===3559545||F===3164279?N:F===3424347?.75*N:0),f.push(lt,gt)}G(Y,0,0,St),G(J,q,0,St),G(X,q,Q,z),c.push(At,At+1,At+2),at&&(G(at,0,Q,z),c.push(At,At+2,At+3))}function m(F){let Y=new ue;Y.setAttribute("position",new Zt(a,3)),Y.setAttribute("color",new Zt(l,3)),Y.setAttribute("glass",new Zt(p,1)),Y.setAttribute("uv",new Zt(f,2)),Y.setIndex(c),Y.computeVertexNormals();let J=new Kt(Y,m1);return J.name=F,J.castShadow=J.receiveShadow=!0,a=[],l=[],c=[],f=[],p=[],t.add(J),J}function u(F,Y,J,X,at,St,z,At=.85,It=1){let Lt=Y-at/2,q=Y+at/2,Q=J-St/2,G=J+St/2,tt=X+z/2,lt=X-z/2;g(F,[Lt,Q,tt],[q,Q,tt],[q,G,tt],[Lt,G,tt],At,It),g(F,[q,Q,lt],[Lt,Q,lt],[Lt,G,lt],[q,G,lt],At,It),g(F,[q,Q,tt],[q,Q,lt],[q,G,lt],[q,G,tt],At,It),g(F,[Lt,Q,lt],[Lt,Q,tt],[Lt,G,tt],[Lt,G,lt],At,It),g(F,[Lt,G,tt],[q,G,tt],[q,G,lt],[Lt,G,lt]),g(F,[q,Q,tt],[Lt,Q,tt],[Lt,Q,lt],[q,Q,lt],.65,.65)}function v(F,Y,J,X,at=X){let St=h(...Y),z=h(...J),At=z.clone().sub(St),It=z.add(St).multiplyScalar(.5),Lt=new _n().setFromUnitVectors(h(0,1,0),At.clone().normalize()),q=d;d=q.clone().multiply(new ae().compose(It,Lt,h(1,1,1))),u(F,0,0,0,X,At.length(),at),d=q}function w(F,Y,J,X,at,St,z,At=12,It=.87,Lt=1,q=!0){let Q=(G,tt,lt)=>[Y+tt*Mc(lh*(G-.5)/At),lt,X+tt*Qo(lh*(G-.5)/At)];for(let G=0;G<At;G++){let tt=Q(G,at,J),lt=Q(G+1,at,J),gt=Q(G+1,St,J+z),N=Q(G,St,J+z),P=Array.isArray(F)?s(F):F;g(P,tt,lt,gt,St?N:null,It,Lt),q&&(g(P,lt,tt,[Y,J,X]),St&&g(P,N,gt,[Y,J+z,X]))}}function M(F,Y,J,X,at,St=at,z=at){let At=[Y-at,J,X],It=[Y,J,X+z],Lt=[Y+at,J,X],q=[Y,J,X-z];for(let Q of $e){let G=[Y,J+Q*St,X],tt=Q===1?1.2:.62;g(F,At,It,G,null,.93,tt),g(F,It,Lt,G,null,.92,tt),g(F,Lt,q,G,null,.93,tt),g(F,q,At,G,null,.9,tt)}}function y(F,Y,J,X,at,St,z=$n){for(let At=0;At<St;At++){let It=X/St;u(s(z),F-X/2+It*(At+.5),Y,J+n()*.015,It-.014,at-.014,.075,.75,1.05)}}function C(F,Y,J,X,at=8){u(ve,F,Y-.06,J,X,.16,.24),u(rr,F,Y,J,X+.05,.055,.265);let St=s(bd);for(let z=0;z<at;z++){let At=F+(z/(at-1)-.5)*X*.94,It=Y+.05+.035*n(),Lt=J+.03*n();M(s(Md),At,It,Lt,.119,.087,.13),M(z%3===0?s(bd):St,At,It+.067,Lt+.057,.055,.061,.052),z%3===1&&M(s(Md),At,It-.07,Lt+.1,.046,.13,.06)}}function E(F,Y,J,X=.57,at=.71,St=!0){u(fh,F,Y,J,X+.14,at+.14,.08),u(-16760145,F,Y,J+.05,X,at,.035,1.15,.61);for(let z of $e)u(ve,F+z*(X/2+.028),Y,J+.071,.08,at+.12,.09),u(oi,F,Y+z*(at/2+.047),J+.07,X+.21,.092,.14);u(ve,F,Y,J+.087,.035,at,.06),u(ve,F,Y+.03,J+.09,X,.036,.06),St&&C(F,Y-at/2-.07,J+.18,X+.17)}function R(F,Y,J,X,at,St,z=11){for(let At=0;At<z;At++){let It=At*Pn/z,Lt=(At+1)*Pn/z,q=(Q,G)=>[Y+G*Qo(Q),J+G*Mc(Q),X];g(Array.isArray(F)?s(F):F,q(It,at),q(It,St),q(Lt,St),q(Lt,at),.8,1)}}function _(F,Y,J,X,at,St){u(F,Y,J+St/2,X,at*2,St,.04);for(let z=0;z<10;z++){let At=It=>[Y+at*Qo(It*Pn/10),J+St+at*Mc(It*Pn/10),X+.02];g(F,[Y,J+St,X+.02],At(z),At(z+1))}}function b(F,Y){u(s($n),F,.06,Y+.17,1.08,.12,.45),u(s($n),F,.139,Y+.11,.93,.062,.33),_(fh,F,.15,Y+.025,.454,1.02-.15);for(let X=-3;X<=3;X++){let at=.106*X,St=1.02-.17+Math.sqrt(.367**2-at**2);u([rr,oi,10771251,12810045][X+3&3],F+at,.17+St/2,Y+.07,.099,St,.042)}for(let X of $e)u(ve,F+X*.419,.594,Y+.089,.099,.85,.113);R(ve,F,1.02,Y+.148,.37,.47),R(oi,F,1.02,Y+.15,.465,.51);for(let X of[.46,.88])u(Jn,F-.23,X,Y+.107,.25,.044,.039),M(Jn,F-.09,X,Y+.11,.06,.045,.016);u(fh,F+.245,.65,Y+.117,.081,.162,.04),M(ai,F+.245,.681,Y+.169,.064)}function A(F,Y,J){u(Jn,F,Y+.17,J+.089,.048,.041,.24),u(-16757810,F,Y,J+.17,.123,.18,.13),w(Jn,F,Y+.09,J+.17,.138,.032,.092,6),w(Jn,F,Y-.134,J+.17,.046,.11,.046,6),M(ai,F,Y-.16,J+.17,.034,.06)}function S(F,Y){w(11424566,F,0,Y,.154,.216,.29,8),w(15305554,F,.244,Y,.232,.232,.073,8);for(let J=0;J<25;J++){let X=J*.85,at=J<4?.134:.06,St=F+Qo(X)*at,z=.317+J*.061,At=Y+Mc(X)*at;M(s(Md),St,z,At,.08+n()*.061,.115,.083),J%4===1&&M(s(bd),St+.05,z+.026,At+.074,.059,.064,.06)}}function L(F,Y,J,X=.46){u(9537159,F,J-1.025,Y,X,2.05,X);for(let at=0;at<7;at++){let St=J-.1-at*.165;u(s($n),F,St,Y,X+.019,.149,X+.021),u(s($n),F+(at%2?1:-1)*X*.213,St,Y+X*.5,X*.55,.145,.05)}u(oi,F,J-.01,Y,X+.1,.073,X+.1),u($n[2],F,J+.05,Y,X+.13,.086,X+.13),u(fh,F,J+.097,Y,X*.82,.018,X*.82)}function U(F,Y,J,X,at,St,z,At=8){let It=Math.max(3,Math.round(X/.311)),Lt=z;for(let q of $e){let Q=F-X/2,G=F+X/2,tt=J+q*at/2;g(ve,[Q,Y,tt],[G,Y,tt],[G,Y+St,J],[Q,Y+St,J]),u(ve,F,Y-.02,tt,X+.06,.115,.128),u(Lt[2],F,Y+.046,tt,X+.099,.047,.153);for(let lt=0;lt<At;lt++){let gt=lt/At,N=(lt+1)/At,P=J+(1-gt)*q*at/2,W=Y+gt*St,rt=Y+N*St,k=J+(1-N)*q*at/2,K=lt%2*.5;for(let xt=0;xt<It+K;xt++){let nt=Math.max(Q,Q+(xt-K)*X/It)+.004,_t=Math.min(G,Q+(xt+1-K)*X/It)-.004,Rt=s(Lt),wt=[nt,W+.061,P],Pt=[_t,W+.061,P];g(Rt,wt,Pt,[_t,rt+.025,k],[nt,rt+.025,k],1.24,.68),g(Rt,[nt,W+.019,P],[_t,W+.019,P],Pt,wt,.48,.64)}}for(let lt of $e){let gt=F+lt*(X*.5+.021);v(ve,[gt,Y-.03,tt],[gt,Y+St-.018,J],.14),v(Lt[2],[gt,Y+.038,tt],[gt,Y+St+.038,J],.093)}}for(let q=0;q<It;q++)u(s(Lt),F-X/2+(q+.5)*X/It,Y+St+.061,J,X/It-.006,.117,.18)}function I(F,Y,J,X,at,St,z=Ko){for(let At of $e)g(z,[F-X/2,Y,J+At*at/2],[F+X/2,Y,J+At*at/2],[F,Y+St,J+At*at/2],null,.96,.68);g(z,[F-X/2,Y,J-at/2],[F+X/2,Y,J-at/2],[F+X/2,Y,J+at/2],[F-X/2,Y,J+at/2])}function T(F,Y,J,X,at,St){x(F,Y,J,0,()=>{u(Ko,0,-.34,-.365,X,.68,.73),I(0,0,-.365,X,.73,at);for(let z of $e)u(ve,z*X*.467,-.329,.022,.078,.69,.099),v(ve,[z*X/2,-.035,.055],[0,at-.072,.055],.094);u(ve,0,.14,.029,.07,.32,.096),u(ve,0,-.014,.03,X,.078,.105),E(0,-.328,.032,X*.56,.419,X>1),x(0,0,-.286,Pn/2,()=>U(0,-.055,0,1.03,X+.18,at+.119,St,4))})}function D(F){u(Ko,0,1.86/2,0,3.74,1.86,2.51,.79,.99),u(ve,0,.215,0,3.74+.069,.43,2.51+.069);for(let St of $e)x(0,0,St*2.51/2,St>0?0:Pn,()=>{for(let z=0;z<2;z++)y(0,.107+z*.207,.029,3.74,.206,10+z);u(oi,0,.441,.056,3.74,.067,.088);for(let z of[-1.78,-.62,.62,1.78]){u(ve,z,1.153,.043,.114,1.51,.113);let At=z<0?1:-1;v(ve,[z,1.42,.05],[z+At*.363,1.774,.05],.081)}for(let z of $e)E(z*1.163,1.066,.031,.6,.715);if(St>0){b(0,.071);for(let z of $e)A(z*.621,1.235,.123);for(let z of $e)v(ve,[z*.55,1.437,.1],[z*.55,1.68,.41],.065);for(let z=-3;z<=3;z++){let At=z*.224;g(s(F),[At-.111,1.641,.599],[At+.111,1.641,.599],[At+.111,1.827,.09],[At-.111,1.827,.09])}u(ve,0,1.62,.57,1.58,.09,.085)}else E(0,1.058,.03,.58,.64,!1)}),x(St*3.74/2,0,0,St*Pn/2,()=>{I(0,1.86-.019,-.04,2.51,.074,1.52);for(let z=0;z<2;z++)y(0,.109+z*.208,.03,2.51,.206,6+z);u(oi,0,.446,.056,2.51,.068,.089),u(ve,0,1.86-.071,.02,2.51,.143,.115);for(let z of $e)u(ve,z*1.177,1.13,.029,.114,1.473,.113),v(ve,[z*1.12,1.78,.045],[z*.534,2.44,.045],.089),E(z*.568,1.093,.031,.534,.637),u(oi,z*.77,2.061,.028,.082,.36,.09);u(ve,0,1.161,.039,.101,1.448,.088),E(0,2.208,.047,.477,.529,!1)});U(0,1.86,0,3.74+.47,2.51+.513,1.52,F),T(0,2.596,1.409,1.23,.67,F),S(-1.73,1.448),S(1.739,1.463),L(1.166,-.319,3.86)}function B(){u(Ko,0,.93,-.31,3.49,1.86,2.24),u($n[1],0,.188,-.31,3.49+.07,.376,2.24+.07);for(let J of $e){x(J*3.49/2,0,-.31,J*Pn/2,()=>{I(0,1.84,-.01,2.24,.015,1.39),E(0,2.17,.02,.44,.48,!1),E(0,1.028,.03,.69,.68,!1),u(ve,0,1.784,.05,2.24,.146,.127),y(0,.223,.043,2.24,.29,6)});for(let X of[.809,-1.435])u(ve,J*1.699,1.131,X,.157,1.531,.126)}u(ve,0,1.146,.809,.125,1.579,.132),U(0,1.86,-.31,3.49+.6,2.24+.43,1.396,vd),T(-.846,2.543,.881,.852,.479,vd),L(.897,.232,4.045,.58),b(-.843,.856),A(-.264,1.222,.919);for(let J of[.095,1.817])u(ve,J,.838,1.647,.134,1.676,.141),u($n[0],J,.138,1.647,.19,.277,.202),v(ve,[J,1.255,1.65],[J,1.819,1.166],.103);u(ve,.931,1.595,1.675,2.018,.111,.121);for(let J=0;J<9;J++){let X=-.116+J*.235;g(s(vd),[X,1.618,1.795],[X+.234,1.618,1.795],[X+.234,1.992,.757],[X,1.992,.757],1.2,.8)}u(7894138,.948,.77,.932,1.172,1.54,.514);for(let J=0;J<5;J++)y(.948,.143+.287*J,1.207,1.168,.277,3+J%2);_(4335158,.948,.248,1.269,.455,.452),_(-16337690,.948,.269,1.286,.34,.284),R($n,.948,.692,1.299,.421,.55,8);for(let J=0;J<7;J++)M(-16751882,.641+J*.106,.49,1.364,.111,.193+n()*.236,.083);u(Jn,.928,.277,1.398,1.08,.142,.433),w(oi,.387,0,1.765,.209,.172,.349,8),u(Jn,.387,.426,1.764,.216,.171,.246),u(5466245,.387,.554,1.764,.472,.113,.282),M(7835822,.639,.554,1.764,.194,.059,.117),v(ve,[-1.69,1.652,.825],[-1.69,1.652,1.635],.071),u(rr,-1.69,1.309,1.483,.598,.44,.093),u(Jn,-1.69,1.278,1.543,.183,.171,.059),u(Jn,-1.69,1.401,1.543,.357,.086,.059),M(Jn,-1.514,1.401,1.545,.103,.041,.022),u(Jn,-1.69,1.203,1.543,.259,.057,.06),u(Jn,-1.69,1.554,1.483,.044,.184,.047)}function O(){u(Ko,0,.924,-.51,3.476,1.848,1.768),U(0,1.861,-.51,3.965,2.186,1.183,hh,6),T(0,2.401,.506,.84,.449,hh);for(let J of $e)x(J*1.738,0,-.51,J*Pn/2,()=>{I(0,1.833,-.021,1.768,.04,1.18),E(0,1.025,.031,.64,.742);for(let X of[-.833,.833])u(ve,X,.926,.018,.116,1.85,.108)}),u(ve,J*1.63,.762,1.46,.099,1.524,.102),v(ve,[J*1.63,1.186,1.458],[J*1.63,1.568,.83],.076);for(let J of[-1.034,0,1.034])E(J,1.072,.392,.528,.655,!1);u(ve,0,1.483,1.59,3.61,.111,.119);let F=14368307,Y=16773063;for(let J=0;J<11;J++){let X=J%2?Y:F,at=-1.909+J*.347,St=at+.347,z=[[2.083,.309],[1.853,.564],[1.689,.937],[1.593,1.321],[1.563,1.716],[1.426,1.745]];for(let At=0;At<z.length-1;At++){let[It,Lt]=z[At],[q,Q]=z[At+1];g(X,[at,q,Q],[St,q,Q],[St,It,Lt],[at,It,Lt],1,.95)}g(X,[at+.078,1.338,1.743],[St-.078,1.338,1.743],[St,1.426,1.745],[at,1.426,1.745])}u(ve,0,.323,1.226,3.178,.646,.661);for(let J=0;J<5;J++){let X=(J-2)*.617;u(rr,X,.706,1.249,.6,.16,.656);for(let at=0;at<3;at++)u(at%2?oi:rr,X,.13+at*.17,1.558,.58,.149,.088);for(let at of $e)u(ve,X+at*.257,.382,1.615,.06,.649,.054);for(let at=0;at<9;at++){let St=[16747046,14955558,9029701,9843313,16764462][J],z=X+(at%3-1)*.178,At=1.249+(Math.floor(at/3)-1)*.165;M(St,z,.816+n()*.061,At,.102,.102,.112)}}for(let J of $e)C(J*1.712,.396,1.724,.571,7)}function H(F,Y,J,X,at,St){w(ve,0,F-.068,0,Y,Y,.095,St);for(let z=0;z<at;z++){let At=Y*(1-z/at),It=Y*(1-(z+1)/at);w(X,0,F+z*J/at,0,At,It*.957,J/at,St,1.13,.744,!1)}w(ai,0,F+J-.19,0,.118,.022,.443,7),M(ai,0,F+J+.085,0,.115,.136,.115)}function j(){w($n,0,0,0,1.356,1.315,.386,16),w(Ko,0,.359,0,1.296,.92,3.723,16,.88,1.109),w(oi,0,.366,0,1.326,1.318,.093,16),w(ve,0,3.9,0,1.043,1.063,.163,16);for(let F=0;F<16;F++)x(0,0,0,F*lh/16,()=>{F===0&&b(0,1.261),F%4===2&&E(0,1.073,1.17,.433,.61),F%2===0&&E(0,3.206,1.017,.305,.623,!1),v(ve,[0,1.434,1.167],[0,2.032,1.605],.09),u(ve,0,2.323,1.6,.085,.625,.08),v(oi,[0,2.626,1.601],[.613,2.626,1.481],.075),v(oi,[0,2.294,1.601],[.613,2.294,1.481],.047)});w(rr,0,2.007,0,1.683,1.683,.115,16),A(.54,1.23,1.202),H(4,1.29,1.254,hh,6,16),m("tower");for(let F=0;F<4;F++)x(0,0,0,0,()=>{u(ve,0,1.178,0,.103,2.362,.107),u(oi,.493,1.484,0,.066,1.749,.073),u(16770993,.254,1.488,-.012,.482,1.729,.039);for(let Y=0;Y<6;Y++)u(rr,.251,.642+Y*.335,.031,.581,.04,.059);for(let Y of[.744,2.211])u(14378049,.246,Y,.02,.428,.085,.018)},1,F*Pn/2+Pn/4);u(ve,0,0,-.387,.216,.208,.795),M(rr,0,0,.048,.277,.277,.167),M(ai,0,0,.21,.117,.117,.103),m("sails").position.set(0,3.584,1.844)}function ht(F,Y,J,X,at){let St=F-X/2,z=F+X/2,At=Y-at,It=At+X*.39;u(ai,F,Y,J,X+.28,.066,.074),g(2186410,[St,It,J],[z,It,J],[z,Y,J],[St,Y,J],.72,1.2),g(2186410,[St,It,J],[z,It,J],[F,At,J]);for(let Lt of $e){let q=F+Lt*X*.453;v(ai,[q,Y,J+.02],[q,It,J+.02],.038),v(ai,[q,It,J+.02],[F,At+.068,J+.02],.038)}M(ai,F,Y-at*.424,J+.076,X*.154,X*.442,.064),M(16766066,F,Y-at*.424,J+.108,X*.321,X*.112,.072)}function st(F,Y,J,X,at=0){x(F,0,Y,at,()=>{u(bn[0],0,X/2,0,J,X,.749,.58,1.088),u(10655636,0,.285,0,J,.57,.9),u(bn[2],0,X-.225,0,J,.179,.97),u(10984594,0,X-.367,0,J,.103,.946);let St=Math.ceil(J/.674);for(let z=0;z<St;z++){let At=(z+.5-St*.5)*J/St;u(s(bn),At,X+.185,0,.36,.429,.676),z%2&&u(Jn,At,X-.871,.378,.079,.415,.04)}for(let z of $e){let At=z*J*.264;u(bn[2],At,X*.418,.41,.306,X*.835,.332),u(bn[0],At,X*.783,.428,.407,.174,.381)}})}function et(F,Y,J,X,at,St,z=!1){x(F,J,Y,0,()=>{let At=X<.75?10:14;w(bn,0,0,0,X,X,at,At,.7,1.139),w($n,0,0,0,X*1.083,X*1.053,at*.133,At),w(12035223,0,at*.438,0,X*1.04,X*1.04,at*.019,At),w(bn[1],0,at*.766,0,X,X*1.124,at*.056,At),w(bn,0,at*.822,0,X*1.123,X*1.123,at*.178,At),w($n[0],0,at*.815,0,X*1.128,X*1.128,.081,At);for(let It=0;It<At;It+=2)x(0,0,0,It*lh/At,()=>{_(3424347,0,at*.857,X*1.112,X*.116,at*.08),_(3559545,0,at*.53,X*.99,X*.092,at*.115),u(bn[2],0,at*.523,X,.28*X,.064,.121)});if(H(at,X*1.35,St,p1,5,At),z){let It=at+St+.58;w(ai,0,It-.524,0,.038,.038,.787,6),M(ai,0,It+.278,0,.082,.145,.082),g(2256830,[0,It-.21,0],[.65,It-.296,.11],[.65,It+.124,.11],[0,It+.174,0]),g(2855381,[.65,It-.296,.11],[1.337,It-.163,0],[1.337,It+.176,0],[.65,It+.124,.11]),M(ai,.337,It-.089,.117,.148,.155,.039)}})}function ct(F,Y,J,X,at,St,z){x(F,Y,J,0,()=>{u(bn[1],0,St*.5,0,X,St,at,.68,1.12),u(bn[0],0,St-.219,0,X+.326,.286,at+.326),u(11509913,0,St-.454,0,X+.23,.097,at+.23);for(let At of $e)x(0,0,At*at*.5,At===1?0:Pn,()=>{let It=Math.floor(X/.752);for(let Lt=0;Lt<It;Lt++){let q=(Lt+.5-It*.5)*X/It;_(3164279,q,St-1.719,.031,.153,.731),u(bn[2],q,St-1.757,.068,.438,.092,.165),u(-16760393,q,St-1.486,.055,.076,.335,.018)}}),x(At*X*.5,0,0,At*Pn/2,()=>{I(0,St-.026,-.063,at,.124,z,bn[0]);for(let It of[-.8,0,.8])_(3164279,It,St-1.688,.03,.15,.713)});U(0,St,0,X+.473,at+.472,z,p1,5)})}function it(){u(11641748,0,.123,0,17.928,.246,9.324),st(0,-4.396,17.367,3.073,Pn);for(let F of $e)st(F*8.634,0,8.792,2.847,F*Pn/2),st(F*5.282,4.396,6.892,2.978),et(F*8.628,4.396,0,1.078,4.173,2.529),et(F*8.628,-4.396,0,.855,4.834,2.357),et(F*5.84,-2.754,0,1.165,5.859,3.127,!0),et(F*3.089,2.835,0,.809,4.764,2.18),et(F*1.917,4.63,0,.871,4.211,2.664),ht(F*1.917,3.352,5.563,.882,2.681),ht(F*6.825,2.431,5.011,.673,1.934);ct(0,0,-.332,10.734,3.992,4.441,1.847),ct(0,1.681,-1.641,5.598,3.412,5.172,1.94),et(0,-2.618,5.451,1.244,3.61,3.146,!0);for(let F of $e)et(F*2.634,-.443,3.981,.779,3.48,2.732);u(bn[2],0,1.891,4.507,3.879,3.782,1.356),u(bn[1],0,3.687,4.569,3.69,.211,1.46);for(let F=-3;F<=3;F++)u(bn[1],F*.548,3.977,4.569,.327,.398,1.283);_(2432820,0,.046,5.223,1.049,1.49),R($n,0,1.536,5.257,1.026,1.298,13),R(bn,0,1.536,5.267,1.293,1.374,13);for(let F of $e)u($n[2],F*1.167,.769,5.253,.264,1.538,.179);for(let F=-5;F<=5;F++){let Y=F*.181,J=1.53+Math.sqrt(1.016-Y*Y);u(8605762,Y,J*.5,5.262,.162,J,.026)}for(let F of[.61,1.535])u(Jn,0,F,5.299,2.058,.117,.061);M(ai,0,3.152,5.257,.264,.326,.131),M(4486580,0,3.152,5.368,.143,.194,.072)}switch(i){case"mill":j();break;case"market":O();break;case"smith":B();break;case"castle":it();break;default:D(hh)}return c.length&&m("architecture"),t}function Cs(i="cottage"){return _d.has(i)||_d.set(i,L_(i)),_d.get(i).clone()}var wd=new Map,{sin:Be,cos:gn,PI:zr,exp:g1,sqrt:D_}=Math,ea=zr*2,U_=new je({vertexColors:!0,side:he}),jn=16774363,Mi=16761432,x1=16770987,uh=16764842,bc=7616555,or=1649232,Sc=12112614,ta=1148537,Rs=[-1,1];function y1(i,t){let e=i==="baker",n=i==="steward",s=document.createElement("canvas");s.width=1024,s.height=384;let r=s.getContext("2d");r.translate(512,192);function o(p,d,...h){let x=r.createLinearGradient(0,p,0,d);return h.forEach((g,m)=>x.addColorStop(m/(h.length-1),g)),x}function a(p,d,h,x,g){r.fillStyle=g,r.beginPath(),r.ellipse(p,d,h,x,0,0,ea),r.fill()}function l(p,d,h){let x=new Path2D(p);h?(r.strokeStyle=d,r.lineWidth=h,r.lineCap="round",r.stroke(x)):(r.fillStyle=d,r.fill(x))}r.fillStyle=o(-146,180,"#e99371","#ffdcc0","#ffe0c1","#fbc7a4"),r.fillRect(-512,-192,1024,384);let c=n?["#172546","#1f6cc5","#91eaff"]:e?["#462017","#bd6321","#ffda56"]:["#11283c","#097665","#98efaf"];for(let p of Rs){r.save(),r.scale(p,1);let d=r.createRadialGradient(90,68,2,90,68,48);if(d.addColorStop(0,n?"#fc927252":"#ff7757b5"),d.addColorStop(1,"#ff927000"),a(90,68,49,28,d),l(n?"M21 -18Q54 -29 98 -36L55 -25Q34 -19 21 -13Z":e?"M28 -25Q59 -48 92 -24Q61 -39 28 -20Z":"M24 -14Q63 -37 99 -34Q63 -31 24 -9Z",n?"#a05a28":e?"#8b3e1d":"#625477"),n&&(r.translate(0,5),r.scale(1,.77)),t)l("M23 39Q62 6 103 42Q68 19 23 44Z","#381b29");else{let h=e?"M23 42C25 -11 81 -19 98 13Q108 31 92 54Q63 66 27 52Z":"M23 44Q39 -5 93 5Q107 31 92 54Q64 65 27 51Z";l(h,o(0,29,"#c497a8","#fffefc")),r.save(),r.clip(new Path2D(h)),a(59,30,28,35,"#221936"),a(59,30,25,32,o(6,56,...c)),a(59,24,14,22,c[0]),l("M39 44Q56 55 79 42Q60 65 39 44Z",c[2]),a(49,14,8.5,9,"#fff"),a(72,44,4,4.2,"#fff"),a(63,8,2.6,2.6,"#fff9dc"),r.restore(),l(e?"M22 41C21 -10 74 -24 99 5L110 4L102 13L110 15L103 24C83 -10 39 0 22 41Z":"M22 44Q31 -5 95 -3L108 -9L102 6L112 3L99 16Q52 -4 22 44Z","#352238"),l("M91 54L81 57","#8c4641",2)}r.restore()}a(-1,70,3,2.4,"#ed906a"),l(e?"M-19 102Q0 111 19 102Q5 134 -19 102Z":n?"M-22 103Q1 115 21 99":"M-16 103Q0 111 16 103","#a84e43",e?0:3.3),e&&l("M-11 111Q0 108 10 112Q0 121 -11 111Z","#ffac92");let f=new pn(s);return f.colorSpace=De,new je({map:f,emissiveMap:f,emissive:16777215,emissiveIntensity:.22})}function N_(i){let t=i==="steward",e=i==="baker",n=i==="guard",s=t?15972168:e?12740909:15331327,r=t?13138217:e?9257758:9019332,o=t?2180501:e?12928302:ta,a=t?or:e?9057317:738904,l=t?1.055:e?.983:1.025,c=new ne,f=[];function p(I,T,D,B,O){let H=new ne,j=new $(D,B,O);H.name=T,H.position.copy(j),I&&H.position.sub(I.base),(I?.node||c).add(H);let ht={node:H,base:j,xyz:[],rgb:[],index:[]};return f.push(ht),ht}let d=p(null,"body",0,.82,0),h=p(d,"head",0,1.43,0);function x(I,T,D,B,O,H=!0){let j=new qt(B),ht=I.xyz.length/3;for(let st=0;st<=D;st++)for(let et=0;et<T;et++){let[ct,it,F,Y=1]=O(H?et*ea/T:et*2/(T-1)-1,st/D,st);if(I.xyz.push(ct-I.base.x,it-I.base.y,F-I.base.z),I.rgb.push(j.r*Y,j.g*Y,j.b*Y),st<D&&(H||et<T-1)){let J=ht+st*T+et,X=ht+st*T+(et+1)%T;I.index.push(J,X,X+T,J,X+T,J+T)}}}function g(I,T,D,B,O,H,j=H,ht=H,st=0,et=10){x(I,et,Math.ceil(et*.65),T,(ct,it)=>{let F=(it-.5)*zr,Y=gn(F),J=H*Y*Be(ct),X=j*Be(F);return[D+J*gn(st)-X*Be(st),B+J*Be(st)+X*gn(st),O+ht*Y*gn(ct),.76+.3*it]})}function m(I,T,D,B=16,O=0){x(I,B,D.length-1,T,(H,j,ht)=>{let[st,et,ct,it=0,F=0]=D[ht],Y=Be(8*H)*O;return[it+(et+Y)*Be(H),st,F+(ct+Y)*gn(H),.88+.14*j-Y*8]})}function u(I,T,D,B,O=B,H=[0,0,1],j=!1){let ht=new ni(D.map(F=>new $(...F))),st=new $(...H),et,ct,it;x(I,j?8:6,j?10:6,T,(F,Y)=>{if(F===0){let at=ht.getTangent(Y);et=ht.getPoint(Y),ct=at.clone().cross(st).normalize(),it=ct.clone().cross(at)}let J=j?.016+Math.pow(Be(Y*zr),.67)*(1.15-.5*Y):1,X=et.clone().addScaledVector(ct,B*Be(F)*J).addScaledVector(it,O*gn(F)*J);return[X.x,X.y,X.z,j?.68+.31*gn(F)**2+.68*g1(-170*(Y-.35)**2):1]})}function v(I,T,D,B,O){for(let H=0;H<4;H++){let j=H*zr/2;g(I,H%2?Mi:x1,T+Be(j)*O*.47,D+gn(j)*O*.47,B,O*.26,O*.65,.012,-j,8)}g(I,Mi,T,D,B+.011,O*.41)}let w=1.68,M=new ue,y=[],C=[],E=[],R=44,_=26;for(let I=0;I<=_;I++)for(let T=0;T<=R;T++){let D=ea*(T/R-.5),B=2*I/_-1,O=D_(1-B*B);if(y.push(.373*O*Be(D)*(B<-.5?1-.76*(B+.5)**2:1),w-h.base.y+B*.365,.349*O*gn(D)+.035*Math.min(B,0)**2+.011*g1(-((D/.11)**2)-((B+.35)/.11)**2)),C.push(T/R,I/_),T&&I){let H=I*(R+1)+T;E.push(H-R-2,H-R-1,H,H-R-2,H,H-1)}}M.setAttribute("position",new Zt(y,3)),M.setAttribute("uv",new Zt(C,2)),M.setIndex(E),M.computeVertexNormals();let b=[y1(i,!1),y1(i,!0)],A=new Kt(M,b[0]);A.name="face",h.node.add(A);function S(I,T){let D=(1.93-.68*gn(I)+.058*Be(I*5))*T;return[.406*Be(D)*Be(I),w+.409*gn(D),.395*Be(D)*gn(I)-.027]}x(h,32,11,r,(I,T)=>S(I,1-T));for(let I=0;I<19;I++){let T=ea*I/19;u(h,s,[.04,.32,.62,.91,1.09].map(D=>S(T+.16*Be(D*zr),D)),.093,.038,[Be(T),.4,gn(T)],!0)}for(let I=-3;I<=3;I++){if(n&&I===0)continue;let T=I*.101,D=t?-.154:e?.067:0,B=w+(I===0?-.018:.055+.032*Be(I*4));u(h,s,[[D*.38,2.073,.055],[D*.68+T*.16,2.015,.245],[T*.77+D*.18,1.915,.351-T*T*.69],[T,1.817,.385-T*T*1.17],[T+(t?.047:I*.012),B,.368-T*T*1.44]],.092,.038,[0,.38,1],!0)}for(let I of Rs)if(g(h,uh,I*.35,1.608,.046,.046,.068,.055),g(h,Mi,I*.367,1.554,.09,.021),u(h,s,[[I*.1,2.06,.02],[I*.3,1.91,.16],[I*.36,1.697,.19],[I*.334,1.553,.175],[I*(n?.287:.347),n?1.27:1.452,.158]],.074,.069,[I,.1,.68],!0),e){for(let T=0;T<6;T++)g(h,T%2?s:11688738,I*(.358+.025*(T%2)),1.563-T*.064,-.036,.087-T*.004,.084,.09,I*(T%2?.57:-.57));g(h,o,I*.381,1.197,-.03,.072,.045,.077),g(h,s,I*.39,1.119,-.025,.069,.091,.073)}if(e){m(h,jn,[[1.875,.456,.439],[1.986,.452,.426],[2.076,.431,.395]]),g(h,jn,0,2.077,-.026,.459,.244,.427,0,18);for(let I=0;I<10;I++)g(h,jn,.307*Be(I*ea/10),2.096,.294*gn(I*ea/10)-.022,.164,.183,.166);for(let I=0;I<3;I++)for(let T of Rs)g(h,Mi,.156+.035*I+T*.024,1.934+.044*I,.415-.021*I,.021,.041,.014,-.63-T*.53)}if(n){let I=p(h,"tail",0,1.95,-.316);for(let T=-2;T<=2;T++)u(I,T%2?12966399:s,[[0,1.939,-.31],[T*.052,2.02,-.55],[T*.09,1.757,-.67],[T*.104,1.32,-.621],[T*.142,1.048+.069*T,-.524]],.121,.12,[0,0,-1],!0);for(let T of Rs)g(h,ta,T*.112,2.033,-.413,.168,.069,.11,T*.53);v(h,-.287,1.792,.273,.066)}m(d,uh,[[1.16,.09,.08],[1.42,.093,.089]]),m(d,n?Sc:o,[[.77,.21,.16],[.928,.172,.134],[1.129,.221,.164],[1.218,.238,.15],[1.282,.106,.122]]);let L=t?.334:e?.451:.584,U=e?.347:t?.314:.283;if(m(d,n?or:o,[[L,U,U*.81],[L+.15,U-.045,U*.73],[.82,.204,.156],[.93,.166,.131]],32,.008),m(d,e?x1:Mi,[[L+.025,U+.001,U*.815],[L+.064,U-.009,U*.802]],32,.008),m(d,e?jn:bc,[[.816,.222,.176],[.859,.213,.17],[.919,.201,.164],[.92,.16,.131]]),g(d,Mi,0,.864,.18,.053,.041,.019),e){let I=function(T,D){let B=T*.808,O=.844-(.327-.059*T*T)*D,H=.221+.126*D;return[Be(B)*H,O,gn(B)*H*.86+.007]};for(let T of Rs)u(d,jn,[[T*.157,1.231,.119],[T*.115,1.12,.151],[T*.09,.89,.176]],.033,.018);g(d,jn,0,1.019,.141,.149,.176,.051),x(d,20,7,jn,I,!1);for(let T=-4;T<=4;T++)g(d,jn,...I(T/4,1),.042,.039,.021);for(let T of Rs)g(d,jn,T*.088,.887,-.172,.112,.061,.052,T*.42)}else{let I=function(T,D){return[T*(.218+.225*(1-D)),.43+.816*D+.026*gn(6*T)*D-.047*T*T*(1-D),-.188-(1-D)*.139+.067*T*T-.034*gn(4*zr*T)*(1-.6*D)]};g(d,t?or:ta,0,1.191,-.141,.243,.065,.088),x(d,37,10,t?or:ta,(T,D)=>[...I(T,D),.76+.25*D+.19*gn(4*zr*T)],!1),x(d,37,1,Mi,(T,D)=>{let[B,O,H]=I(T,.032+D*.036);return[B,O,H-.005]},!1),v(d,0,.88,-.295,.126);for(let T of Rs)u(d,Mi,[[T*.208,1.221,.067],[T*.117,1.073,.14],[T*.021,.929,.149]],.014,.013),u(d,Mi,[[T*.04,.82,.168],[T*.066,(L+.82)*.5,.218],[T*.114,L+.037,.233]],.011,.009),t&&g(d,jn,T*.042,1.145,.18,.043,.099,.021,T*.29)}m(d,n?ta:jn,[[1.178,.178,.173],[1.213,.237,.167],[1.288,.129,.137]]),v(d,0,1.192,.213,.077),g(d,t?3181279:e?12991012:ta,0,1.192,.243,.025,.032,.017);for(let I of Rs){let T=p(d,"leg"+I,.116*I,.787,0),D=I*.12;g(T,t?or:jn,D,.528,0,.092,.276,.096),m(T,n?or:bc,[[.056,.094,.094,D],[.172,.079,.084,D],[.39,.094,.098,D],[.454,.099,.104,D]]),m(T,n?Sc:Mi,[[.39,.1,.101,D],[.436,.102,.109,D]]),g(T,n?or:bc,D,.088,.054,.111,.088,.154),g(T,3744818,D,.034,.057,.112,.034,.156),n&&g(T,Sc,D,.114,.121,.109,.065,.096);let B=p(d,"arm"+I,I*.224,1.184,0),O=p(B,"hand"+I,I*.286,1.005,0);g(B,n?or:e?jn:o,I*.248,1.099,0,.091,.157,.105,I*.316),n&&(g(B,Sc,I*.262,1.177,0,.14,.104,.161,I*.22),g(B,Mi,I*.284,1.127,0,.123,.03,.152,I*.22)),m(O,n?Sc:e?jn:o,[[.823,.087,.091,I*.338,.032],[.921,.094,.096,I*.316,.016],[1.056,.074,.077,I*.283]]),m(O,e?o:Mi,[[.814,.091,.099,I*.337,.035],[.853,.089,.095,I*.334,.03]]),g(O,n?bc:uh,I*.354,.769,.059,.069,.082,.074),g(O,n?bc:uh,I*.332,.785,.111,.035,.046,.038)}for(let I of f){let T=new ue;T.setAttribute("position",new Zt(I.xyz,3)),T.setAttribute("color",new Zt(I.rgb,3)),T.setIndex(I.index),T.computeVertexNormals();let D=new Kt(T,U_);D.castShadow=!0,I.node.add(D)}return c.scale.setScalar(l),{root:c,eyes:b}}function na(i){if(!["baker","guard","steward"].includes(i))throw new Error("Unknown court resident: "+i);wd.has(i)||wd.set(i,N_(i));let t=wd.get(i),e=t.root.clone(),n=d=>e.getObjectByName(d),s=n("body"),r=n("head"),o=n("face"),a=n("tail"),l=Rs.map(d=>({s:d,leg:n("leg"+d),arm:n("arm"+d),hand:n("hand"+d)})),c=i==="guard"?1.7:i==="baker"?3.8:.13,f=0;function p(d,h,x,g=0){let m=d+c,u=h?Be(8*m):0;f+=((x?1:0)-f)*.19;let v=f;o.material=t.eyes[m%4.23<.125?1:0],s.position.y=.82+(h?.048*Math.abs(u):0),r.position.y=.61+.007*Be(m*2.7),s.rotation.y=-u*.091-g*.29,r.rotation.set(.025*Be(m*2.6)+v*.091,.138*Be(m*1.3)*(1-v),.027*Be(2*m)+v*.07),a&&(a.rotation.x=.06*Be(3*m)+u*.121);for(let{s:w,leg:M,arm:y,hand:C}of l){M.rotation.x=w*u*.44,y.rotation.x=-w*u*.38-.038;let E=w===1?v:0;y.rotation.z=E*1.01+w*.029*Be(2.7*m),C.rotation.z=E*(1.42+.27*Be(7*m)),C.rotation.x=-.104-.48*E,g&&(y.rotation.x-=g*(w===1?1.31:.35),y.rotation.z+=g*w*.21,C.rotation.x-=g*(w===1?.43:1.82))}}return p(0,!1,!1),{root:e,animate:p}}var _1={sword:"\u65C5\u4EBA\u77ED\u5251",hoe:"\u9504\u5934",water:"\u6D12\u6C34\u58F6",axe:"\u4F10\u6728\u65A7",pick:"\u77FF\u9550",rod:"\u9493\u7AFF",seeds:"\u79CD\u5B50\u888B",wood:"\u6728\u6750",stone:"\u77F3\u6599",crystal:"\u661F\u6676",coin:"\u91D1\u5E01",bread:"\u9762\u5305",carrot:"\u80E1\u841D\u535C",wheat:"\u5C0F\u9EA6",berry:"\u8349\u8393",fish:"\u9C9C\u9C7C",egg:"\u9E21\u86CB",milk:"\u725B\u5976"};var Is={carrot:{time:2,cost:6},wheat:{time:1,cost:4},berry:{time:3,cost:9}},v1={cottage:{name:"\u5C71\u9E93\u6C11\u5C45",cost:{coin:85,wood:5,stone:3},benefit:"\u6BCF\u7EA7\u5BB9\u7EB3 4 \u4EBA\uFF0C\u6BCF\u5929\u5438\u5F15\u65B0\u5C45\u6C11\u3002",points:2},mill:{name:"\u98CE\u8F66\u78E8\u574A",cost:{coin:120,wood:8,stone:4,wheat:2},benefit:"\u6BCF\u7EA7\u6BCF\u5929\u7528 1 \u4EFD\u5C0F\u9EA6\u70E4 2 \u4E2A\u9762\u5305\uFF0C\u89E3\u9501\u5976\u725B\u3002",points:3},smith:{name:"\u661F\u706B\u953B\u9020\u574A",cost:{coin:155,wood:4,stone:7,crystal:1},benefit:"\u6BCF\u7EA7\u589E\u52A0 5 \u70B9\u653B\u51FB\u529B\uFF0C\u56DE\u98CE\u65A9\u989D\u5916\u589E\u52A0 3 \u70B9\u4F24\u5BB3\u3002\u5EFA\u6210\u540E\u53EF\u5347\u7EA7\u6D12\u6C34\u58F6\u3002",points:4},market:{name:"\u6E56\u7554\u96C6\u5E02",cost:{coin:100,wood:6,stone:2,carrot:2},benefit:"\u6BCF\u7EA7\u63D0\u5347 10% \u552E\u4EF7\uFF0C\u589E\u52A0\u6BCF\u65E5\u7A0E\u6536\u3002",points:3}},Td={slime:{name:"\u9732\u73E0\u56E2\u5B50",hp:32,atk:5,xp:17,reward:{coin:15,crystal:1}},mushroom:{name:"\u8DF3\u8DF3\u83C7",hp:46,atk:9,xp:26,reward:{coin:21,wood:3,berry:1}},wolf:{name:"\u971C\u5F71\u72FC",hp:85,atk:13,xp:48,reward:{coin:40,stone:4,crystal:2}}},wc=[["forest","slime",29,62],["forest","mushroom",68,55],["forest","wolf",54,41],["coast","slime",70,60],["coast","mushroom",25,49]];function M1(i,t){let e=i.plots[t];return e.type==="grass"?["\u7FFB\u571F","hoe"]:e.type==="soil"?["\u79CD"+_1[i.sowing],"seeds"]:e.age>=Is[e.type].time?["\u6536\u83B7"+_1[e.type],"harvest"]:e.water?["\u8FD8\u9700 "+(Is[e.type].time-e.age)+" \u5929 \xB7 \u5DF2\u6D47\u6C34","wait"]:["\u6D47\u6C34","water"]}var ia={baker:{name:"\u9EA6\u7A57",role:"\u9762\u5305\u5E08",bit:1,icon:"wheat",project:"\u5171\u98DF\u957F\u684C",star:"\u4E30\u7A57",cost:{wheat:2,egg:1},condition:"\u6536\u83B7 3 \u4EFD\u4F5C\u7269",progress:i=>Math.min(3,i.stats.harvest),target:3,story:"\u6E05\u6668\u7684\u7B2C\u4E00\u7089\u9762\u5305\uFF0C\u603B\u6709\u4E2A\u5B69\u5B50\u8DB4\u5728\u7A97\u8FB9\u7B49\u3002\u501F\u6211\u4E9B\u65B0\u9EA6\u548C\u9E21\u86CB\u5427\uFF0C\u6211\u60F3\u5728\u949F\u697C\u4E0B\u6446\u4E00\u5F20\u957F\u684C\uFF0C\u8C01\u90FD\u80FD\u6765\u5403\u3002",thanks:"\u6709\u4EBA\u5F00\u59CB\u5F80\u957F\u684C\u4E0A\u653E\u81EA\u5BB6\u679C\u9171\u4E86\u3002\u7B49\u6625\u5929\u8FC7\u53BB\uFF0C\u54B1\u4EEC\u518D\u70E4\u4E00\u7089\u8349\u8393\u6D3E\u3002",gift:"\u4ECA\u5929\u7684\u519C\u7530\u5168\u90E8\u6D47\u6C34\uFF0C\u65B0\u64AD\u7684\u79CD\u5B50\u4E5F\u80FD\u5F97\u5230\u704C\u6E89\u3002",hint:"\u5728\u519C\u5E84\u6536\u9EA6\uFF0C\u7528 1 \u4EFD\u5C0F\u9EA6\u5582\u9E21\u53D6\u86CB\u3002",stops:[[-5.4,-1.4],[-3.7,-3.8],[-5.7,.5]],routine:["\u51C6\u5907\u65E9\u9910","\u5206\u9001\u5348\u9910","\u6536\u62FE\u9910\u5177"]},steward:{name:"\u6D1B\u6069",role:"\u6267\u653F\u5B98",bit:4,icon:"cottage",project:"\u6E56\u706F\u8857\u5E02",star:"\u5320\u5FC3",cost:{fish:1,berry:1},condition:"\u5EFA\u9020 1 \u680B\u5C71\u9E93\u6C11\u5C45",progress:i=>Number(i.plotsTown.some(t=>t?.type==="cottage")),target:1,story:"\u65B0\u4F4F\u6237\u642C\u6765\u540E\uFF0C\u901A\u5F80\u6E56\u8FB9\u7684\u8DEF\u8FD8\u662F\u9ED1\u7684\u3002\u6211\u6253\u7B97\u529E\u4E00\u573A\u591C\u5E02\uFF0C\u7528\u70E4\u9C7C\u548C\u8349\u8393\u62DB\u5F85\u6765\u88C5\u706F\u7684\u5DE5\u5320\u3002",thanks:"\u6628\u591C\u6211\u4ECE\u57CE\u697C\u671B\u4E0B\u53BB\uFF0C\u6E56\u5CB8\u4E0A\u5168\u662F\u91D1\u8272\u7684\u5C0F\u706F\u3002\u6728\u5320\u4EEC\u8BF4\uFF0C\u4EE5\u540E\u4F60\u8981\u52A8\u5DE5\uFF0C\u5C3D\u7BA1\u6765\u627E\u4ED6\u4EEC\u3002",gift:"\u4ECA\u5929\u65B0\u5EFA\u548C\u5347\u7EA7\u5EFA\u7B51\u7684\u91D1\u5E01\u8D39\u7528\u51CF\u5C11 25%\uFF0C\u6750\u6599\u7528\u91CF\u4E0D\u53D8\u3002",hint:"\u6309 B \u5EFA\u6C11\u5C45\uFF0C\u5728\u955C\u6708\u6E56\u9493\u9C7C\uFF0C\u56DE\u519C\u5E84\u91C7\u8349\u8393\u3002",stops:[[1.65,-3.4],[1.86,-1.6],[-1.95,-3.9]],routine:["\u6838\u5BF9\u6237\u7C4D","\u63A5\u89C1\u65C5\u4EBA","\u70B9\u4EAE\u8857\u706F"]},guard:{name:"\u5E0C\u96C5",role:"\u5DE1\u6797\u9A91\u58EB",bit:2,icon:"crystal",project:"\u5C71\u8DEF\u70FD\u706B",star:"\u5B88\u671B",cost:{wood:2,crystal:1},condition:"\u51FB\u8D25 2 \u53EA\u9B54\u7269",progress:i=>Math.min(2,i.stats.kill),target:2,story:"\u96FE\u4E00\u91CD\uFF0C\u8FDE\u9A6C\u513F\u4E5F\u8BA4\u4E0D\u51FA\u5F52\u9014\u3002\u628A\u661F\u6676\u9576\u5728\u5C71\u53E3\u7684\u706F\u67F1\u4E0A\uFF0C\u5DE1\u6797\u961F\u5C31\u80FD\u62A4\u9001\u6700\u540E\u4E00\u73ED\u8D27\u8F66\u56DE\u57CE\u4E86\u3002",thanks:"\u6797\u95F4\u7684\u706F\u4E00\u76CF\u63A5\u4E00\u76CF\u4EAE\u4E86\u3002\u542C\u89C1\u5C71\u9698\u90A3\u8FB9\u7684\u53F7\u58F0\u4E86\u5417\uFF1F\u4ED6\u4EEC\u5E73\u5B89\u56DE\u6765\u4E86\u3002",gift:"\u4ECA\u5929\u653B\u51FB\u529B\u63D0\u9AD8 6 \u70B9\uFF0C\u661F\u8292\u65A9\u6D88\u8017 3 \u70B9\u4F53\u529B\uFF0C\u95EA\u907F\u6D88\u8017 2 \u70B9\u4F53\u529B\uFF0C\u91D1\u8272\u53CD\u51FB\u65F6\u673A\u5EF6\u957F 0.2 \u79D2\u3002",hint:"\u53BB\u96FE\u6749\u5C71\u8C37\u4F10\u6728\u3001\u51FB\u8D25\u9732\u73E0\u56E2\u5B50\u6216\u5F00\u91C7\u661F\u5CA9\u3002",stops:[[5.7,-.65],[5.25,-3.9],[4.1,-.4]],routine:["\u4EA4\u63A5\u6668\u5C97","\u6821\u9605\u5DE1\u903B\u56FE","\u5B88\u591C\u5DE1\u67E5"]}},Ad=Object.keys(ia);var Ed=(i,t)=>!!(i.charter&ia[t].bit);var{PI:b1,sin:Sn,cos:ra}=Math,sa=16760132,Ps=6698537,B_=1466997,O_=11873344,Cc=16769441,Ls={x:-4.85,z:-9.76};function S1(i,t,e){let n=_i.clamp((1.18-i.aspect)/.72,0,1),s=(e-t.start)*.22;return t.lens===0?(i.position.set(-4.14+.27*Sn(s),1.95+n*.34,-2.27+n*2.33),i.lookAt(-4.59,1.15-n*.1,-9.38),42+n*13):t.lens===1?(i.position.set(.27*Sn(s*.6),1.46,-6.48+n*.5),i.lookAt(0,5.35,-18),53+n*12):(i.position.set(-1.84+1.66*Sn(s*.58),6.93+.32*Sn(s),-5.01),i.lookAt(.04,9.52,-25.32),47+n*19)}function z_(i){return i("feast-counter",({add:t,box:e,cone:n,oval:s})=>{let r=(o,a,l,c,f,p)=>t(new we(f,f,c,9),p,o,a,l);for(let o of[-1,1]){for(let a of[-.86,.86]){r(o*1.66,1.53,a,3.06,.08,Ps);for(let l of[.12,.86,2.55,2.86])r(o*1.66,l,a,.088,.104,sa);e(Ps,o*1.43,2.67,a,.076,.78,.11,-o*.72)}e(Ps,0,2.89,o*.85,3.84,.123,.14);for(let a=0;a<11;a++){let l=(a-5)*.35,c=a%2?Cc:O_;t(new Fe(.352,.093,1.55),c,l,3.19,o*.64,.495*o),e(c,l,2.699,1.31*o,.351,.26,.069),s(c,l,2.584,1.31*o,.175,.109,.035),a%2===0&&e(sa,l,2.676,o*1.347,.069,.069,.018,b1/4)}n(sa,1.83*o,3.69,0,.094,.33)}e(Ps,0,3.558,0,4,.091,.13),e(Ps,0,.47,.84,3.45,.86,.79),e(B_,0,.58,1.25,3.4,.66,.048);for(let o=-5;o<=5;o++){let a=o*.303;e(o%2?Cc:sa,a,.577,1.277,.121,.121,.024,b1/4),e(Cc,a,.278,1.28,.204,.032,.018)}for(let o of[.12,.823,.97])e(o===.823?sa:Ps,0,o,1.28,3.59,.061,.12);e(14519370,0,.933,.88,3.64,.118,1.05);for(let o=0;o<4;o++){let a=-1.28+o*.199;s(14581803,a,1.11,.98,.107,.118,.358,-.22,0,.06);for(let l of[.86,1.02,1.16])s(Cc,a+.012,1.212+.16*(l-.98),l,.084,.015,.031,-.18,.32)}t(new we(.34,.22,.28,16),12675893,-.115,1.147,.9),r(-.115,1.29,.9,.054,.363,sa),r(-.115,1.319,.9,.018,.314,16746035);for(let o of[-1,1])s(Ps,-.115+o*.391,1.215,.9,.118,.039,.043);r(.958,1.047,.98,.097,.405,Cc);for(let o=0;o<14;o++){let a=o*2.4,l=.079*Math.sqrt(o);s(o%3===2?16488752:15480384,.95+l*ra(a),1.219-l*.31,.98+l*Sn(a),.086,.085,.083),s(8894786,.95+l*ra(a),1.304-l*.31,.98+l*Sn(a),.044,.018,.035)}for(let o of[-1,1]){let a=1.84*o;r(a,.234,1.04,.448,.266,11358265),r(a,.46,1.04,.079,.3,15376474);for(let l=0;l<10;l++){let c=l*2.4;s(l%2?2193479:6658110,a+.19*Sn(c),.55,1+.19*ra(c),.092,.212,.105,0,c,.6*Sn(c)),s(l%2?16755791:16738678,a+.204*Sn(c),.74+.087*Sn(l),1+.204*ra(c),.1,.09,.09)}}})}function k_(i){let e=[[0,-.47],[.22,-.47],[.24,-.39],[.32,-.29],[.39,.12],[.36,.32],[.27,.44],[.26,.49],[0,.49]],n=new Er(e.map(([x,g])=>new Yt(x,g)),9),s=[],r=[9643810,12861469,16764498,16775855,16752437,15882013,16760131,9909808,14966823];for(let x=0;x<n.attributes.position.count;x++)s.push(...new qt(r[x%e.length]).toArray());n.setAttribute("color",new Zt(s,3));let o=new Ge(n,new xe({vertexColors:!0,fog:!1,side:he}),128),a=new Ge(new He(1,1),new en({transparent:!0,depthWrite:!1,blending:mn,vertexShader:`varying vec2 v;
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
      }`}),128);for(let x of[o,a])x.frustumCulled=!1,x.instanceMatrix.setUsage(Ts),x.layers.enable(1),i.add(x);let l=new Ve,c={baker:new qt(1,1,1),steward:new qt(.26,1.22,5.15),guard:new qt(1.08,.44,2.71)},f=0,p=-1,d=[];function h(x,g,m,u,v,w="baker"){l.position.set(x,g,m),l.rotation.set(.05*Sn(g),g*.25,v),l.scale.setScalar(u),l.updateMatrix(),o.setMatrixAt(f,l.matrix),o.setColorAt(f,c[w]),a.setMatrixAt(f++,l.matrix)}return(x,g,m)=>{let u=x.scene==="town",v=x.scene==="lake",w=x.daily.feast&&(u||v);if(p!==x.lanterns&&(p=x.lanterns,d=Ad.filter(M=>p&ia[M].bit),d.length||d.push("baker")),f=0,u&&x.charter){for(let M of[-1,1])h(Ls.x+M*1.62,2.135,Ls.z+1.28,.62,.067*Sn(g*2+M));if(m>.42)for(let M=-8;M<=8;M++)h(M*1.27,3.88+.0196*M*M,-13.85,.46+(M%2===0?.12:0),.094*Sn(g*1.46+M),d[(M+8)%d.length])}if(w)for(let M=0;M<86;M++){let y=(g*(.025+.014*(M*.132%1))+M*.617)%1,C=(.46+.51*(M*.74%1))*Math.min(1,y*9,(1-y)*7),E=34*(M*.4561%1)-16+y*3.5+.65*Sn(M*3+g*.62),R=1.44+y*18+.33*ra(M+g),_=-10.25-28*(M*.319%1)-y*2.4,b=M%4?x.daily.feast:"baker";v?h(19.7+E,2.62+R,-28+_*.54,C*.96,.14*Sn(g+M),b):h(E,R,_,C,.134*Sn(g+M),b)}for(let M of[o,a])M.visible=f>0,M.count=f,f&&(M.instanceMatrix.needsUpdate=!0);f&&(o.instanceColor.needsUpdate=!0),a.visible=f>0&&m>.34}}function w1(i,t){let e=k_(i),n=new tr(16758120,0,7.55,1.55);n.position.set(Ls.x+.36,2.65,Ls.z+3.18);let s=new tr(16759125,0,9.5,1.7);s.position.set(0,2.22,-13.33),i.add(n,s);let r=t("feast-cord",({box:f})=>{for(let p=-8;p<8;p++){let d=p+.5;f(Ps,d*1.27,4.31+.0196*d*d,-13.85,1.316,.032,.032,Math.atan(.0392*d/1.27))}for(let p of[-1,1])f(Ps,10.16*p,2.83,-13.85,.085,5.69,.085)});i.add(r);let o={},a=null;function l(f){let p=f.daily.feast||Ad.find(h=>Ed(f,h));a=o[p]??=na(p),a.root.position.set(-.23,0,-.015),a.root.rotation.y=.23;let d=new ne;return d.add(z_(t),a.root),d}function c(f,p,d,h){if(e(f,p,d),r.visible=!!(f.scene==="town"&&f.charter&&d>.42),n.intensity=0,s.intensity=0,f.scene!=="town"||!f.charter)return;let x=Math.hypot(h.x-Ls.x,h.z-Ls.z)<4.2;a?.animate(p,!1,x&&Sn(p*.96)>-.18),n.intensity=(2.36+6.8*d)*(1+.033*ra(p*3)),s.intensity=d*22}return{place:l,animate:c}}var{sin:rs,cos:Ds,PI:oa}=Math,os=(i,t,e)=>new $(i,t,e),Us=oa*2,V_=i=>Math.min(1,Math.max(0,i));function Ns(i,t,e){let n=V_((e-i)/(t-i));return n*n*(3-2*n)}var ci=16103238,Rc=16772249,kr=11033639,T1=12216874,Cd=6631708,dh=4342875,ph=8623023,Rd=15463935;function A1(i,{joint:t,wire:e,oval:n,add:s,surface:r,loft:o}){let a={};function l(O){let H=t(null,0,0,0,"tool-"+O);return a[O]=H.node,H.node.visible=!1,H.node.rotation.order="YXZ",H}function c(O,H,j,ht,st,et=st){s(O,new we(et,st,ht,14),H,[0,0,j],[oa/2,0,0])}let f=l("rod");c(f,Cd,.018,.53,.039),c(f,kr,-.254,.036,.05);for(let O=0;O<10;O++)c(f,O%2?12219197:ci,-.214+.039*O,.015,.042);n(f,dh,0,-.096,.103,.063,.105,.105);for(let O of[-1,1])s(f,new We(.085,.014,6,22),ci,[O*.056,-.096,.103],[0,oa/2,0]),n(f,kr,O*.064,-.096,.103,.018,.038,.038);let p=O=>-.23*Math.pow(O/2.59,3);for(let O=0;O<12;O++){let H=.25+.195*O,j=H+.195;e(f,O%3===2?9584422:T1,[[0,p(H),H],[0,p(j),j]],.033-O*.00185,2),O%3===2&&(e(f,ci,[[0,p(j-.05),j-.05],[0,p(j),j]],.039-O*.00185,2),s(f,new We(.028,.008,5,10),Rc,[0,p(j)-.04,j]))}function d(O,H){let j=l(O);c(j,T1,H*.5-.113,H+.226,.037,.029),c(j,Cd,-.036,.29,.042);for(let ht=0;ht<6;ht++)c(j,9454626,-.157+ht*.048,.033,.043);return c(j,ci,-.19,.033,.047),c(j,kr,.114,.028,.045),c(j,ci,.133,.012,.046),e(j,14916163,[[.034,.012,.14],[.031,.011,H-.108]],.0038,2),c(j,dh,H-.065,.177,.062,.076),c(j,kr,H-.165,.034,.066),c(j,ci,H-.148,.012,.068),c(j,ph,H+.044,.06,.077,.064),j}for(let O of["hoe","wood"]){let ht=function(st,et){let ct=et*et,it=-.012-et*.329+(H?0:.09*ct*st*st),F=.067+.152*et,Y=.048*(1-et)+.005;return H?[F,.024*et,.014-.026*et,Y,it]:[Y,0,0,F,it]},H=O==="hoe",j=d(O,1.095);for(let st of[-1,1])for(let[et,ct,it]of[[0,.22,dh],[.22,.81,ph],[.81,1,Rd]])r(j,10,3,(F,Y)=>{let J=2*F-1,X=et+(ct-et)*Y,[at,St,z,At,It]=ht(J,X),Lt=H?J*at:st*at,q=H?st*At:J*At;return[Lt+St,It,1.095+q+z,it,.77+.19*X+.13*Ds(J*3.6)]},!1),r(j,1,4,(F,Y)=>{let J=et+(ct-et)*Y,[X,at,St,z,At]=ht(st,J);return[(H?st:2*F-1)*X+at,At,1.095+(H?2*F-1:st)*z+St,it,.58]},!1);for(let st of[-1,1])n(j,ci,.073*st,0,1.089,.009,.022,.021,void 0,8)}let h=d("stone",1.055);for(let O of[-1,1]){for(let[H,j,ht]of[[0,.28,dh],[.28,.75,ph],[.75,1,Rd]])r(h,10,6,(st,et)=>{let ct=H+(j-H)*et,it=.072*(1-ct**1.48)+.003;return[it*Ds(Us*st),O*.396*ct,1.055+it*1.36*rs(Us*st)-.192*ct*ct,ht,.85+.14*Ds(Us*st)]});n(h,ci,.075*O,0,1.05,.011,.025,.025,void 0,8)}let x=d("harvest",.51);for(let O of[-1,1])for(let[H,j,ht]of[[0,.66,ph],[.66,1,Rd]])r(x,26,2,(st,et)=>{let ct=st*3.65,it=.104*(1-st*st),F=.317-it*(H+(j-H)*et);return[F*Ds(ct)-.26,.016*O*(1-st)*(1-.7*et),.548+rs(ct)*F,ht,.88+.12*rs(st*11)]},!1);let g=l("seeds");o(g,15582073,[[-.26,.01,.01],[-.246,.124,.093],[-.188,.147,.109],[-.09,.134,.092],[-.016,.068,.063],[.04,.091,.076],[.057,.04,.049]]),n(g,10444080,0,.045,0,.082,.015,.067);for(let O=0;O<8;O++)n(g,ci,.061*rs(O*2.4),.056,.042*Ds(O*2.4),.02,.017,.016,void 0,7);for(let O of[-1,1])n(g,6459450,.037*O,-.139,.102,.048,.024,.014,[0,0,O*.58],10),n(g,9650721,.043*O,-.015,.068,.053,.018,.013,[0,0,O*.37],8);e(g,4292675,[[0,-.202,.11],[0,-.15,.108]],.007,2),e(g,9650721,Array.from({length:17},(O,H)=>[.076*Ds(H*oa/8),-.016,.071*rs(H*oa/8)]),.014,16);let m=os(0,-.058,.595);for(let[O,H]of[4234168,1476469,2707359].entries()){let j=l("water"+O);o(j,H,[[-.476,.017,.017],[-.463,.214,.216],[-.439,.233,.235],[-.356,.218,.222],[-.186,.188,.189],[-.162,.174,.178],[-.153,.159,.161]],24);for(let[st,et]of[[-.445,.234],[-.182,.194]]){o(j,ci,[[st-.022,et,et],[st-.013,et+.008,et+.008],[st+.014,et+.007,et+.007],[st+.022,et,et]]);for(let ct=0;ct<10;ct++)n(j,Rc,et*1.035*rs(Us*ct/10),st,et*1.035*Ds(Us*ct/10),.012,.012,.012,void 0,7)}n(j,1260383,0,-.155,0,.166,.021,.166),n(j,5630956,0,-.149,0,.148,.021,.147),e(j,ci,[[0,-.19,-.157],[0,-.047,-.122],[0,0,0],[0,-.047,.122],[0,-.19,.157]],.024,16),e(j,Cd,[[0,-.018,-.076],[0,.001,0],[0,-.018,.076]],.026,7),e(j,H,[[0,-.216,-.18],[0,-.214,-.336],[0,-.354,-.311],[0,-.394,-.218]],.026,12),r(j,14,6,(st,et)=>{let ct=Us*st,it=.087-et*.049;return[it*Ds(ct),-.373+.308*et+.81*it*rs(ct),.148+.446*et-.588*it*rs(ct),H]});let ht=(st,et,ct,it)=>s(j,new we(et,et*.87,ct,16),st,[0,m.y+.591*it,m.z+.807*it],[.938,0,0]);ht(kr,.064,.095,-.039),ht(ci,.113,.052,-.006),ht(Rc,.094,.011,.022);for(let st=0;st<9;st++){let et=st===8?0:.063;n(j,kr,et*Ds(Us*st/8),m.y+.02+.807*et*rs(Us*st/8),m.z+.026-.591*et*rs(Us*st/8),.012,.012,.011,void 0,7)}for(let st of[-1,1]){n(j,kr,.207*st,-.311,0,.029,.102,.093),n(j,1130843,.228*st,-.311,0,.016,.086,.076);for(let et=0;et<4;et++)n(j,ci,.245*st,-.311,0,.014,.097,et%2?.011:.022,[et*oa/4,0,0],9);n(j,O===0?Rc:O===1?6488024:15768019,.26*st,-.311,0,.009,.023,.023,void 0,8);for(let et=0;et<O;et++)for(let ct of[-1,1])n(j,Rc,.194*st,-.3-et*.047,.102*ct,.012,.026,.012,[ct*.36,0,0],7)}}let u=os(),v=os(),w=os(),M=os(),y=os();function C({arm:O,forearm:H,hx:j},ht){let st=H.node,et=O.node,ct=Math.sign(j),it=et.position,F=M.set(j-ct*.238,-.155,.033),Y=st.position.length(),J=F.length();u.subVectors(ht,it);let X=Math.min(Y+J-.001,u.length());u.normalize();let at=(Y*Y-J*J+X*X)/(2*X);v.set(ct*.85,-1,-.64),v.addScaledVector(u,-v.dot(u)).normalize(),w.copy(u).multiplyScalar(at).addScaledVector(v,Math.sqrt(Math.max(0,Y*Y-at*at))),et.quaternion.setFromUnitVectors(y.copy(st.position).normalize(),w.clone().normalize()),y.subVectors(ht,it).sub(w).normalize(),y.applyQuaternion(et.quaternion.clone().invert()),st.quaternion.setFromUnitVectors(F.normalize(),y)}let E=null,R=!1;function _(O){return R?E.localToWorld(O.copy(m)):null}let b=os(),A=os(),S=os(),L=os();function U(O){if(E&&(E.visible=!1),R=!1,!O)return null;let{kind:H,progress:j}=O;if(E=a[H==="water"?"water"+(O.tier||0):H],!E)return null;E.visible=!0,R=H==="water";let ht=Ns(0,.19,j)*(1-Ns(.78,1,j)),st=Ns(.23,.54,j)*(1-Ns(.59,.94,j)),et=Ns(.02,.235,j)*(1-Ns(.23,.54,j)),ct=Ns(.08,.31,j)*(1-Ns(.74,.94,j)),it=H==="harvest",F=H==="seeds",Y=Ns(.23,.72,j),J=R?ct*.25:F?st*.52:st,X=R?-.14*ct:F?.31*et-.32*st:it?(.4-.76*Y)*ht:.19*et-.16*st;return{weight:J,twist:X,windup:et,ready:ht,impact:st,pour:ct,arc:Y,scatter:F,reap:it}}function I(O,H){if(!H)return;let{weight:j,windup:ht,ready:st,impact:et,pour:ct,arc:it,scatter:F,reap:Y}=H,J=i.node;if(R)E.rotation.set(.05+1.04*ct,-.24*ct,0,"YXZ"),S.set(.305,.106+.092*ct,.146+.127*ct),A.set(-.29-.14*ct,-.057+.089*ct,.085-.13*ct),b.copy(S);else if(F)E.rotation.set(-.11,-.05,.07,"YXZ"),A.set(-.285,.13,.229),S.set(.139+.205*it,.086+.098*ht,.177+.148*et),b.copy(A);else if(Y)E.rotation.set(.12+.39*et,(.87-1.41*it)*st,.09,"YXZ"),S.set(.28-.236*it,.077-.05*et,.152+.115*st),A.set(-.269-.19*et,-.04+.141*et,.096-.153*et),b.copy(S);else{let X=E===a.hoe,at=E===a.stone,St=X?.417:at?-.105:-.021;E.rotation.set(-.05-.98*ht+(St+.05)*et,.12+.37*ht-.2*et,.05-.13*et,"YXZ"),b.set(.03+.07*ht,.093+.17*ht+.008*et,.235+.014*ht),L.set(0,0,1).applyQuaternion(E.quaternion).applyQuaternion(J.quaternion.clone().invert()),A.copy(b).addScaledVector(L,-.054),S.copy(b).addScaledVector(L,.059)}C(O[0],A),C(O[1],S),J.updateMatrix(),J.parent.updateMatrix(),E.position.copy(b).applyMatrix4(J.matrix).applyMatrix4(J.parent.matrix),E.scale.setScalar(.09+.91*(.91*st+.09))}function T(O,H){let j=i.node;f.node.visible=!0,E=f.node,E.rotation.set(-H.pitch,.07+.28*H.wind,0,"YXZ"),b.set(.016+.12*H.wind,.14+.137*H.wind+.091*H.back,.221-.017*H.wind),L.set(0,0,1).applyQuaternion(E.quaternion).applyQuaternion(j.quaternion.clone().invert()),C(O[0],A.copy(b).addScaledVector(L,-.064)),C(O[1],S.copy(b).addScaledVector(L,.07)),j.updateMatrix(),j.parent.updateMatrix(),E.position.copy(b).applyMatrix4(j.matrix).applyMatrix4(j.parent.matrix)}let D=O=>f.node.localToWorld(O.set(0,p(2.59)-.04,2.59));function B(O,H){for(let j=0;j<2;j++)C(O[j],i.node.worldToLocal(b.copy(H[j])))}return{prepare:U,grip:I,spout:_,cast:T,tip:D,row:B}}function E1(i){let t=document.createElement("canvas");t.width=1536,t.height=512;let e=t.getContext("2d");e.translate(768,256),e.scale(1536/(Math.PI*2*325),512/640),e.lineCap=e.lineJoin="round";function n(l,c,f,p){let d=new Path2D(l);c&&(e.fillStyle=c,e.fill(d)),f&&(e.strokeStyle=f,e.lineWidth=p,e.stroke(d))}function s(l,c,f,p,d,h=0){e.beginPath(),e.ellipse(l,c,f,p,h,0,Math.PI*2),e.fillStyle=d,e.fill()}function r(l,c,...f){let p=e.createLinearGradient(0,l,0,c);return f.forEach((d,h)=>p.addColorStop(h/(f.length-1),d)),p}function o(l,c,f,p,d){e.save(),e.translate(l,c),e.scale(f,p);let h=e.createRadialGradient(0,0,0,0,0,1);h.addColorStop(0,d),h.addColorStop(1,"rgba(255,130,90,0)"),s(0,0,1,1,h),e.restore()}e.fillStyle=r(-180,315,"#bf6e5b","#ffdec6","#fff0d6","#ffcbad"),e.fillRect(-1100,-325,2200,650);for(let l of[-1,1]){e.save(),e.scale(l,1),o(170,118,93,56,"#ff89688b");for(let c=0;c<4;c++)n("M"+(148+c*15)+" 119l-8 15",null,"#ef825b99",3.5);if(n("M47 -41Q110 -89 188 -46Q124 -72 47 -34Z","#763d2b"),i)n("M42 75Q106 106 201 57L189 74L209 70Q123 124 42 75Z","#3f2022");else{let c="M43 76C44 -4 134 -34 187 22Q212 58 189 92Q126 128 53 94Z";n(c,r(4,44,"#d8b9bd","#fffefa")),e.save(),e.clip(new Path2D(c)),s(116,52,55.5,66,"#291b26"),s(116,52,49,61,r(4,102,"#151729","#116456","#4cbf79","#e5ff89")),s(116,47,26,39,"#102129"),n("M80 76Q115 102 152 72Q116 124 80 76Z","#cfff9a"),s(115,92,8,6,"#fff8bc"),s(146,64,6,8,"#a1faff"),s(92,29,18,19,"#fff"),s(110,15,5,6,"#fff"),s(139,83,7,8,"#fff"),e.restore(),n("M42 75C40 0 123 -51 187 6L206 -1L197 13L216 11L198 29L203 59C186 -10 80 -16 42 75Z","#351b22"),n("M190 90Q178 101 160 104",null,"#704134",4),n("M66 6Q88 -21 135 -23",null,"#bc7254",3)}e.restore()}o(0,120,28,21,"#ed885c9e"),s(-3,115,4,5,"#fff9eb"),n("M-39 173Q0 199 39 173Q8 210 -39 173","#ab4941","#8e4438",4),n("M-9 201Q0 204 9 201",null,"#fffcde",4);let a=new pn(t);return a.colorSpace=De,a}function C1(){let{sin:i,cos:t,PI:e,pow:n,exp:s}=Math,r=e*2,o=(...k)=>new $(...k),a=16762188,l=16770976,c=12282661,f=554343,p=477508,d=1679991,h=16774358,x=16769199,g=16764586,m=16774623,u=15260098,v=8929578,w=4989983,M=9257768,y=new ne;y.name="\u827E\u7433";let C=[];function E(k,K,xt,nt,_t){let Rt=new ne;Rt.name=_t;let wt=o(K,xt,nt);Rt.position.copy(wt).sub(k?.pivot||o()),(k?.node||y).add(Rt);let Pt={node:Rt,pivot:wt,pos:[],norm:[],colors:[],idx:[]};return C.push(Pt),Pt}let R=E(null,0,.736,0,"pelvis"),_=E(R,0,.82,0,"spine"),b=E(_,0,1.45,0,"head"),A=E(b,0,1.724,-.218,"ponytail"),S=E(b,0,1.73,-.24,"ribbon"),L=E(b,0,1.56,-.225,"loose hair"),U=1.095;R.node.scale.set(.885,U,.92),_.node.scale.y=1/U,b.node.scale.set(.845,.764,.821),S.node.position.y+=.059,S.node.scale.set(1.12,1.05,1),A.node.position.y+=.035,A.node.scale.set(1.09,1.14,1.07),L.node.scale.set(1.025,1.16,1.03);let I=new Xn({vertexColors:!0,side:he,roughness:.78});I.onBeforeCompile=k=>{k.fragmentShader=k.fragmentShader.replace("#include <opaque_fragment>",`
      float facing = abs(dot(normal, normalize(vViewPosition)));
      float edge = 1.0 - smoothstep(0.08, 0.37, facing);
      float inkShade = smoothstep(-0.19, -0.06, dot(normal, vec3(-0.44,0.79,0.42)));
      outgoingLight *= mix(vec3(.77,.73,.82),vec3(1.04,1.02,1.),inkShade);
      outgoingLight *= mix(vec3(1.), vec3(.38,.24,.26), edge);
      #include <opaque_fragment>`)};function T(k,K,xt,nt,_t=[0,0,0]){let Rt=new ae().makeRotationFromEuler(new Cn(..._t));Rt.setPosition(o(...nt).sub(k.pivot)),K.applyMatrix4(Rt);let wt=k.pos.length/3,{position:Pt,normal:Vt}=K.attributes;k.pos.push(...Pt.array),k.norm.push(...Vt.array);let Bt=new qt(xt);for(let Ct=0;Ct<Pt.count;Ct++)k.colors.push(Bt.r,Bt.g,Bt.b);for(let Ct of K.index.array)k.idx.push(wt+Ct)}function D(k,K,xt,nt,_t,Rt,wt,Pt,Vt,Bt=14){T(k,new xi(1,Bt,Bt>14?12:8).scale(Rt,wt,Pt),K,[xt,nt,_t],Vt)}function B(k,K,xt,nt=.005,_t=10){let Rt=new ni(xt.map(wt=>o(...wt)));T(k,new Cr(Rt,_t,nt,6),K,[0,0,0])}function O(k,K,xt,nt,_t=!0,Rt=!1){let wt=[],Pt=[],Vt=[],Bt=[];for(let ft=0;ft<=xt;ft++)for(let ut=0;ut<=K;ut++){let ot=ut/K,pt=ft/xt,[vt,Dt,yt,Et,Nt=1]=nt(ot,pt),Ot=new qt(Et).multiplyScalar(Nt);if(wt.push(vt-k.pivot.x,Dt-k.pivot.y,yt-k.pivot.z),Pt.push(Ot.r,Ot.g,Ot.b),Bt.push(ot,pt),ut&&ft){let Jt=ft*(K+1)+ut;Vt.push(Jt-K-2,Jt-K-1,Jt,Jt-K-2,Jt,Jt-1)}}let Ct=new ue;Ct.setAttribute("position",new Zt(wt,3)),Ct.setIndex(Vt),Ct.computeVertexNormals();let kt=Ct.attributes.normal;if(_t)for(let ft=0;ft<=xt;ft++){let ut=ft*(K+1),ot=o().fromBufferAttribute(kt,ut).add(o().fromBufferAttribute(kt,ut+K)).normalize();kt.setXYZ(ut,ot.x,ot.y,ot.z),kt.setXYZ(ut+K,ot.x,ot.y,ot.z)}if(Rt)return Ct.setAttribute("uv",new Zt(Bt,2)),Ct;let Z=k.pos.length/3;k.pos.push(...wt),k.norm.push(...kt.array),k.colors.push(...Pt);for(let ft of Vt)k.idx.push(ft+Z)}function H(k,K,xt,nt=20){O(k,nt,xt.length-1,(_t,Rt)=>{let[wt,Pt,Vt,Bt=0,Ct=0,kt=1]=xt[Math.round(Rt*(xt.length-1))];return[Bt+Pt*i(_t*r),wt,Ct+Vt*t(_t*r),K,kt]})}function j(k,K,xt,nt,_t,Rt=[0,0,1],wt=!1,Pt=12){let Vt=new ni(xt.map(ft=>o(...ft))),Bt=o(...Rt).normalize(),Ct,kt,Z;O(k,wt?12:8,Pt,(ft,ut)=>{if(ft===0){let Wt=Vt.getTangent(ut);Ct=Vt.getPoint(ut),kt=o().crossVectors(Wt,Bt).normalize(),Z=o().crossVectors(kt,Wt).normalize()}let ot=i(r*ft),pt=t(r*ft),vt=.009+n(Math.max(0,i(e*ut)),.71)*(1.2-.48*ut),Dt=Ct.clone().addScaledVector(kt,nt*vt*ot).addScaledVector(Z,_t*vt*pt);if(!wt)return[Dt.x,Dt.y,Dt.z,K];let yt=1-ot*ot,Et=Dt.y-1.668+.027*ot*ot+.013*i(Dt.x*63+Dt.z*7),Nt=s(-(Et*Et)*950),Ot=.51+.52*yt+.35*i(e*ut)+yt*Nt,Jt=new qt(K).multiplyScalar(Ot);return Jt.lerp(new qt(16761738),(.43*Nt+.086*s(-((ut-.76)**2)*85))*yt),[Dt.x,Dt.y,Dt.z,Jt]})}let ht=E1(!1),st=E1(!0),et=new Xn({map:ht,roughness:1,emissiveMap:ht,emissive:16777215,emissiveIntensity:.24}),ct=1.476,it=new Kt(O(b,64,40,(k,K)=>{let xt=(k-.5)*r,nt=2*K-1,_t=Math.sqrt(Math.max(0,1-nt*nt)),Rt=.009*s(-((xt/.09)**2)-((nt+.37)/.102)**2),wt=1-.49*n(Math.max(0,(-nt-.24)/.76),1.65);return[.32*_t*i(xt)*wt,ct+.32*nt,.301*_t*t(xt)+Rt+.071*n(Math.max(0,-nt),2),16777215]},!0,!0),et);it.castShadow=!0,b.node.add(it);for(let k of[-1,1])D(b,g,k*.299,1.405,.072,.043,.064,.044,[0,0,-k*.33]),D(b,16030594,k*.319,1.402,.104,.021,.035,.013),D(b,a,k*.317,1.36,.103,.016,.016,.016);function F(k,K,xt=0){let nt=1.93-.72*t(k)+.07*i(k*7),_t=.003+K*nt;return[(.356+xt)*i(_t)*i(k),ct+(.361+xt)*t(_t),(.352+xt)*i(_t)*t(k)-.016]}O(b,64,18,(k,K)=>{let xt=r*k;return[...F(xt,K),7418911,.87+.13*t(xt*17+.8*K)]});for(let k=0;k<22;k++){let K=(k+.4)*r/22,xt=[i(K),.23,t(K)],nt=[0,.26,.54,.87,1.08].map((_t,Rt)=>F(K+.15*i(e*_t),_t,Rt===4?-.016:.004));j(b,[M,8402713,10178091][k%3],nt,.066,.026,xt,!0)}[[[-.068,1.826,.048],[-.12,1.783,.181],[-.22,1.65,.248],[-.258,1.511,.229],[-.281,1.449,.184]],[[-.048,1.822,.064],[-.088,1.777,.206],[-.167,1.673,.281],[-.18,1.594,.295],[-.224,1.506,.241]],[[-.048,1.826,.094],[.032,1.787,.193],[.145,1.696,.267],[.227,1.564,.243],[.292,1.491,.191]],[[-.01,1.821,.095],[.038,1.763,.227],[.092,1.692,.298],[.149,1.595,.296],[.184,1.551,.259]],[[-.045,1.831,.091],[-.043,1.774,.238],[-.09,1.675,.32],[-.109,1.598,.337],[-.15,1.531,.292]],[[-.029,1.833,.094],[.036,1.761,.242],[.059,1.665,.335],[.051,1.593,.346],[.02,1.514,.308]],[[-.042,1.831,.09],[-.012,1.761,.256],[-.035,1.655,.345],[-.045,1.568,.343],[-.006,1.488,.319]]].forEach((k,K)=>j(b,[8667429,M,9586729,10111271,10308397,9191202,10506032][K],k,K>3?.056:.067,.028,[0,.45,1],!0,26)),j(b,11033400,[[.031,1.797,.178],[.109,1.728,.271],[.193,1.638,.292],[.238,1.535,.255],[.266,1.515,.231]],.016,.011,[0,.31,1],!0,23),j(b,10310968,[[-.044,1.809,.155],[-.075,1.72,.31],[-.069,1.615,.36],[-.083,1.546,.332],[-.112,1.509,.308]],.015,.008,[0,.31,1],!0,23),j(b,10044712,[[-.111,1.802,.092],[-.071,1.838,.099],[.02,1.855,.099],[.133,1.832,.078],[.194,1.789,.072]],.009,.006,[0,0,1],!0,22);for(let k of[-1,1])j(b,M,[[k*.085,1.821,.06],[k*.235,1.737,.169],[k*.32,1.557,.175],[k*.303,1.365,.144],[k*.35,1.312,.109]],.064,.051,[k,0,.55],!0,16),j(b,9519913,[[k*.251,1.634,.192],[k*.29,1.495,.19],[k*.269,1.376,.176],[k*.223,1.291,.148],[k*.266,1.201,.119]],.038,.026,[k,0,.61],!0,16),j(b,8469027,[[k*.265,1.558,.171],[k*.302,1.407,.141],[k*.272,1.324,.127],[k*.292,1.244,.102]],.02,.02,[k,0,.45],!0),j(b,7615005,[[k*.295,1.565,-.06],[k*.315,1.422,-.114],[k*.28,1.304,-.154],[k*.319,1.24,-.144]],.041,.036,[k,0,-.35],!0);B(b,c,[[-.288,1.56,.236],[-.235,1.6,.28],[-.181,1.651,.3]],.006);for(let k=0;k<3;k++){let K=-.28+k*.03,xt=1.57+k*.025,nt=.256+k*.022;for(let _t of[-1,1])D(b,_t===1?l:a,K+(_t>0?.022:.003),xt+(_t>0?0:.021),nt,.013,.027,.009,[0,-.5,_t===1?-1.52:-.28],9)}D(A,7352861,0,1.637,-.439,.147,.189,.135);for(let k=0;k<12;k++){let K=k*r/12,xt=i(K),nt=t(K),_t=1.257+.082*i(k*2.9);j(A,[9191716,10375216,8139294][k%3],[[0,1.708,-.182],[.098*xt,1.764+.06*nt,-.378],[.16*xt,1.62,-.453-.135*nt],[.158*xt+.026,1.461,-.492-.154*nt],[.15*xt-.009,_t+.049,-.519-.111*nt],[.202*xt-.033,_t,-.565-.115*nt]],.087,.058,[xt,.15,-nt],!0,18)}for(let k of[-1,1])D(S,p,.135*k,1.795,-.254,.147,.08,.047,[0,0,.39*k]),D(S,d,.159*k,1.81,-.251,.15,.078,.036,[0,0,.4*k]),B(S,a,[[0,1.76,-.202],[k*.103,1.841,-.207],[k*.246,1.906,-.227],[k*.284,1.87,-.239]],.006),j(A,f,[[.013*k,1.777,-.24],[k*.139,1.715,-.294],[k*.217,1.556,-.353],[k*.245,1.449,-.435]],.058,.019,[k,0,-1]),D(S,f,.15*k,1.781,-.283,.126,.035,.04,[0,0,.25*k]);D(S,1222263,0,1.779,-.231,.053,.058,.069);for(let k=0;k<=15;k++){let K=(k/15-.5)*e,xt=i(K),nt=t(K),_t=.827+.095*i(k*2.2),Rt=i(k*1.4),wt=[[.219*xt,1.742,-.22*nt],[.33*xt,1.523,-.345*nt],[.331*xt+.025*Rt,1.324,-.31*nt-.039],[.345*xt-.033*Rt,1.169,-.238*nt-.086],[.31*xt+.06*t(k),_t+.163,-.25*nt-.092],[.379*xt-.038*t(k),_t+.062,-.245*nt-.141],[.307*xt-.093*t(k),_t,-.258*nt-.127]];j(L,[8336675,9981488,9848104][k%3],wt,.087,.062,[xt,0,-nt],!0,31);let Pt=wt.map(([Vt,Bt,Ct],kt)=>{let Z=.015+.053*i(e*kt/6);return[Vt+Z*xt-.043*nt*t(kt+k),Bt,Ct-Z*nt]});j(L,k%2?7419172:11821374,Pt,.013,.011,[xt,0,-nt],!0,25)}for(let k of[-1,1])j(L,M,[[k*.288,1.56,.133],[k*.32,1.391,.11],[k*.262,1.223,.167],[k*.237,1.108,.236],[k*.283,.985,.205],[k*.211,.869,.189]],.046,.034,[k,0,.5],!0,28),j(L,10244403,[[k*.322,1.419,.1],[k*.287,1.225,.159],[k*.279,1.12,.213],[k*.31,.989,.179],[k*.272,.92,.171]],.016,.014,[k,0,.5],!0,24);H(_,g,[[1.052,.084,.084],[1.127,.064,.068],[1.196,.058,.061,0,0,.88],[1.247,.069,.064,0,0,.74]]);let J=2306647,X=11084092,at=13447495,St=16776435;function z(k,K=!1){let xt=E(R,0,.79,0,"skirt"),nt=E(_,0,.91,0,"blouse"),_t=K?m:k?J:h,Rt=K?.447:k?.455:.568;function wt(Z,ft,ut=0){let ot=Z*r,pt=k?16:13;if(K){let yt=Nt=>Math.sign(Nt)*n(Math.abs(Nt),.81),Et=.171+.043*i(e*.5*Math.min(1,ft*2.1))-.014*n(ft,3);return[yt(i(ot))*(Et+ut),.847-(.847-Rt)*ft,yt(t(ot))*(.76*Et+ut),_t]}let vt=.57*t(pt*ot)+.29*i(pt*ot*2)+.14*i(pt*ot*3),Dt=.158+(.149+.019*vt)*n(ft,1.35)+ut;return[i(ot)*Dt,.847-(.847-Rt)*ft+.005*ft*vt,t(ot)*Dt*.82-.012*ft,_t,.87+.19*vt]}O(xt,96,8,wt);let Pt=(Z,ft,ut)=>O(xt,96,1,(ot,pt)=>{let vt=wt(ot,Z+pt*ft,.003);return vt[3]=ut,vt});if(K?Pt(.974,.006,u):k?(Pt(.945,.011,4413827),Pt(.979,.021,1515581)):(Pt(.87,.036,16302688),Pt(.97,.03,x),O(xt,96,2,(Z,ft)=>{let[ut,ot,pt]=wt(Z,.95+ft*.05,-.015);return[ut,ot-ft*(.017+.008*i(24*r*Z)),pt,16775137]})),O(xt,96,1,(Z,ft)=>{let[ut,ot,pt]=wt(Z,1);return[ut*ft,ot+.057*(1-ft),pt*ft,K?u:k?1317942:6306344]}),H(xt,k?1515063:w,[[.602,.158,.116],[.72,.187,.134],[.798,.142,.116]]),H(nt,k?St:h,[[.794,.152,.129],[.85,.157,.116],[.867,.168,.131],[.886,.16,.126],[.96,.189,.141],[1.034,.198,.138],[1.085,.18,.106],[1.114,.094,.081],[1.115,.06,.059]],26),K){let ft=function(ot,pt){return .5*i(22*ot+t(7*pt))+.25*t(31*ot+7*pt)+.25*i(13*ot-8*pt)},ut=function(ot,pt,vt,Dt,yt){O(nt,108,18,(Et,Nt)=>{let Ot=Et*r,Jt=Nt*r,Wt=ft(Ot,Jt),Me=Dt*(1+.087*Wt);return[(ot+Me*t(Jt))*i(Ot),vt+yt*i(Jt)*(1+.128*Wt)+.009*t(6*Ot),(pt+Me*t(Jt))*t(Ot),16774368,.96+.09*Wt]})};H(nt,m,[[.66,.214,.179],[.98,.182,.151],[1.11,.174,.145]]),O(nt,100,30,(ot,pt)=>{let vt=.047+(r-.094)*ot,Dt=ft(vt,pt*4.8),yt=.22+.012*t(r*pt)-.021*s(-((pt-.4)**2)*27)+.006*Dt;return[yt*i(vt),.66+.448*pt+.012*Dt,.82*yt*t(vt),16774368,.94+.092*Dt]},!1),ut(.189,.156,.664,.055,.045),ut(.165,.14,1.111,.105,.085);for(let ot=0;ot<28;ot++){let pt=r*ot/28,vt=.041+.011*t(11*pt);D(nt,ot%2?16775147:16773079,.226*i(pt),1.076+.012*t(9*pt),.201*t(pt),vt,.059,vt,[0,0,.21*i(pt)],10)}for(let ot of[-1,1]){B(nt,m,[[ot*.016,.67,.192],[ot*.011,.831,.188],[ot*.013,.933,.171],[ot*.016,1.044,.187]],.013);for(let pt=0;pt<9;pt++){let vt=.042+.033*t(pt*3.4);D(nt,16774368,ot*.032,.687+.045*pt,.174+.007*t(pt*.65),.031,.041,.023,[0,0,ot*vt],8)}}for(let ot of[.809,.941]){for(let pt of[-1,1])D(nt,w,pt*.066,ot,.186,.034,.032,.014,[0,0,.7*pt]),D(nt,v,pt*.066,ot,.192,.027,.025,.013,[0,0,.7*pt]),D(nt,l,pt*.074,ot,.205,.005,.005,.004),B(nt,c,[[pt*.056,ot,.201],[pt*.034,ot+.012,.212],[pt*.015,ot,.213]],.007);D(nt,w,0,ot,.213,.054,.019,.016),D(nt,12151093,0,ot+.003,.218,.05,.013,.014);for(let pt of[-.023,.023])B(nt,a,[[pt,ot-.017,.223],[pt,ot,.234],[pt,ot+.017,.222]],.005)}}else if(k){H(xt,1581892,[[.81,.167,.134],[.849,.166,.132],[.867,.162,.127]]),B(nt,13092279,[[.01,.86,.128],[.01,.98,.145],[.01,1.084,.107]],.004);for(let Z=0;Z<3;Z++)D(nt,14076070,0,.895+.045*Z,.137+.006*Z,.008,.008,.005);for(let Z of[-1,1])j(nt,15855853,[[Z*.06,1.132,.038],[Z*.11,1.088,.092],[Z*.118,1.018,.128]],.065,.021,[0,.33,1]),B(nt,12238023,[[Z*.01,1.071,.127],[Z*.08,1.034,.127],[Z*.116,1.02,.132],[Z*.146,1.086,.093]],.0035),D(nt,X,Z*.058,1.041,.16,.066,.039,.021,[0,-Z*.32,Z*.25]),D(nt,at,Z*.066,1.049,.173,.055,.027,.018,[0,-Z*.34,Z*.28]),D(nt,7017e3,Z*.076,1.038,.186,.035,.012,.008,[0,-Z*.4,.14*Z]),j(nt,X,[[Z*.008,1.048,.16],[Z*.036,1.004,.162],[Z*.053,.946,.16],[Z*.087,.922,.16]],.028,.011),B(nt,at,[[Z*.009,1.024,.175],[Z*.03,.99,.176],[Z*.044,.951,.17]],.004);D(nt,at,0,1.043,.187,.026,.03,.021)}else{let Z=function(ft,ut,ot=0){let pt=.071+ut*ut*.995,vt=pt+ft*(r-2*pt),Dt=t(9*vt)*ut*.008,yt=.117+ut*.258+Dt+ot,Et=1.155-ut*(.203-.064*t(vt))+.009*ut*t(vt*6)+.038*i(ut*e);return[yt*i(vt),Et,(.132+.12*ut+Dt+ot)*t(vt)-ut*.026,f,.91+.12*t(9*vt)]};H(nt,1657665,[[.815,.169,.141],[.87,.17,.147],[.908,.181,.144],[.916,.183,.143]]),H(nt,v,[[.795,.175,.142],[.837,.174,.139],[.882,.178,.154]]);for(let ft of[.806,.868])H(nt,w,[[ft,.178,.152],[ft+.009,.179,.155]]);for(let ft of[-1,1])B(nt,v,[[ft*.127,1.095,.105],[ft*.107,.97,.127],[ft*.106,.904,.125],[ft*.101,.85,.125]],.028,7),B(nt,a,[[ft*.111,1.029,.123],[ft*.089,.971,.145],[ft*.088,.885,.142]],.005);B(nt,a,[[-.041,.838,.16],[-.034,.866,.16],[.035,.866,.16],[.043,.836,.16],[.037,.803,.16],[-.033,.803,.16],[-.041,.838,.16]],.008,22),B(nt,l,[[-.039,.84,.163],[-.014,.84,.163]],.005),D(xt,w,-.202,.718,.145,.116,.115,.071,[0,-.42,-.18]),D(xt,v,-.202,.719,.151,.11,.11,.069,[0,-.42,-.18]),D(xt,10702380,-.219,.755,.18,.11,.066,.052,[0,-.42,-.14]),B(xt,c,[[-.308,.75,.149],[-.256,.696,.199],[-.155,.698,.234],[-.118,.742,.213]],.006),D(xt,a,-.225,.704,.221,.014,.028,.01,[0,-.26,.49]),D(xt,l,-.204,.709,.228,.011,.023,.008,[0,-.23,-.74]),O(nt,52,10,Z,!1),O(nt,52,1,(ft,ut)=>[...Z(ft,.922+ut*.066,.003).slice(0,3),a],!1);for(let ft of[0,1]){let ut=Array.from({length:12},(ot,pt)=>Z(ft,pt/11,.003).slice(0,3));B(nt,a,ut,.006,16);for(let ot=0;ot<3;ot++){let pt=Z(ft===0?.062+.03*ot:.938-.03*ot,.78,.006);D(nt,l,...pt.slice(0,3),.006,.018,.009,[.42,1.18,ft?-.45:.45],8)}}D(nt,p,0,1.117,-.123,.186,.087,.098),D(nt,f,0,1.139,-.124,.197,.069,.104),H(nt,p,[[1.072,.177,.139],[1.11,.178,.146],[1.159,.134,.139],[1.165,.094,.093]]),H(nt,1146731,[[1.114,.174,.151],[1.146,.164,.151],[1.167,.105,.11]]),D(nt,c,0,1.1,.151,.052,.043,.019);for(let ft=0;ft<8;ft++)D(nt,a,.032*i(ft*e/4),1.1+.032*t(ft*e/4),.164,.014,.013,.012,At,8);D(nt,l,0,1.1,.175,.027,.027,.019),D(nt,16227618,0,1.1,.19,.018,.018,.009)}let Vt=[],Bt=[];for(let Z of[-1,1]){let ft=E(R,Z*.102,.701,0,"thigh"),ut=E(ft,Z*.106,.4,0,"shin"),ot=.106*Z;if(D(ft,g,ot,.539,.003,.075,.198,.077),D(ut,g,ot,.337,0,.069,.165,.073),D(ft,k?1317942:w,ot,.642,-.001,.09,.097,.092),K){H(ut,m,[[.083,.078,.083,ot],[.148,.069,.077,ot],[.163,.072,.079,ot],[.189,.069,.075,ot],[.287,.086,.092,ot],[.364,.086,.091,ot],[.392,.081,.086,ot]]),H(ut,m,[[.36,.087,.092,ot],[.369,.092,.097,ot],[.396,.092,.096,ot],[.398,.063,.064,ot]]),H(ut,u,[[.355,.087,.092,ot],[.362,.087,.094,ot]]);let Et=ot+Z*.039;B(ut,c,[[Et-.021,.354,.098],[Et-.021,.387,.098],[Et+.021,.387,.079],[Et+.021,.354,.079],[Et-.021,.354,.098]],.006),D(ut,a,Et,.372,.097,.016,.012,.006),H(ut,u,[[.15,.074,.082,ot],[.164,.075,.083,ot]]),D(ut,14134372,ot+Z*.066,.161,.043,.012,.013,.012)}else if(k)H(ut,J,[[.073,.059,.066,ot],[.184,.055,.062,ot],[.294,.071,.077,ot],[.356,.069,.075,ot]]),H(ut,1647424,[[.341,.072,.08,ot],[.365,.073,.08,ot]]),H(ut,5002353,[[.348,.073,.081,ot],[.352,.073,.081,ot]]);else{H(ut,v,[[.069,.075,.08,ot],[.161,.072,.077,ot],[.174,.081,.085,ot],[.192,.077,.077,ot],[.345,.089,.096,ot]]);for(let Et of[.177,.247,.33])H(ut,w,[[Et-.011,.092,.094,ot],[Et+.023,.092,.094,ot]]),H(ut,Et>.3?10244408:v,[[Et-.003,.093,.096,ot],[Et+.017,.093,.096,ot],[Et+.037,.09,.093,ot]]),Et<.3&&B(ut,a,[[ot-.021,Et+.004,.096],[ot-.014,Et+.025,.096],[ot+.019,Et+.025,.096],[ot+.019,Et-.004,.096],[ot-.021,Et-.004,.096]],.005);H(ut,10047798,[[.336,.102,.104,ot],[.381,.102,.105,ot],[.383,.069,.072,ot]])}let pt=K?m:k?5779239:7878943;if(H(ut,K?14140329:3874848,[[0,0,0,ot,.044],[0,.066,.112,ot,.044],[.009,.084,.135,ot,.043],[.036,.086,.135,ot,.043],[.045,.078,.126,ot,.043]]),K){let Et=[[.031,.086,.138,.042],[.056,.086,.134,.042],[.081,.083,.119,.043],[.1,.077,.099,.035],[.119,.073,.082,.016],[.136,.071,.077,0]],Nt=Ot=>Math.acos((.059-Ot[3])/Ot[2]);for(let Ot of[!0,!1])O(ut,16,Et.length-1,(Jt,Wt)=>{let Me=Et[Math.round(Wt*(Et.length-1))],[me,Ut,oe,te]=Me,Xt=Nt(Me),Gt=Ot?(2*Jt-1)*Xt:Xt+Jt*(r-2*Xt);return[ot+Ut*i(Gt),me,te+oe*t(Gt),Ot?1644831:pt]},!1)}else H(ut,pt,[[.031,.086,.138,ot,.042],[.06,.086,.132,ot,.042],[.09,.077,.108,ot,.028],[.128,.069,.077,ot,0],[.14,.053,.058,ot,-.005]]),D(ut,pt,ot,.077,.074,.082,.043,.102),B(ut,k?7815210:10311473,[[ot-.067,.087,.086],[ot,.121,.081],[ot+.067,.087,.086]],.012);let vt=E(_,.182*Z,1.059,0,"arm"),Dt=E(vt,.238*Z,.859,0,"forearm");if(D(vt,g,.211*Z,.934,0,.049,.127,.053,[0,0,.25*Z]),!K){k?D(vt,St,.213*Z,.995,0,.076,.107,.079,[0,0,.29*Z]):D(vt,h,.232*Z,.941,0,.083,.098,.086,[0,0,.19*Z]);let Et=k?.913:.834,Nt=k?.226*Z:.235*Z;H(vt,k?15132909:x,[[Et,.063,.066,Nt],[Et+.01,.067,.07,Nt],[Et+.036,.069,.072,Nt],[Et+.043,.052,.057,Nt]]),k&&H(vt,St,[[Et,.065,.068,Nt],[Et+.018,.069,.072,Nt]])}let yt=Z*(k?.284:.31);if(D(Dt,g,(.238*Z+yt)*.5,.794,.013,.045,.107,.047,[0,0,Z*(k?.24:.34)]),K){let Et=function(Nt,Ot,Jt,Wt,Me){H(Nt,m,Ot);for(let me=0;me<Me;me++){let Ut=Jt+(Wt-Jt)*me/(Me-1),oe=.0135+.003*i(me*3.4);O(Nt,20,1,(te,Xt)=>{let Gt=.001+oe*Xt*(1+.27*t(5*te*r)),be=Ut+i(te*r)*Gt,wn=Ot.findIndex(ls=>ls[0]>be),Ht=Ot[wn-1],pe=Ot[wn],Ze=(be-Ht[0])/(pe[0]-Ht[0]),fi=ls=>Ht[ls]*(1-Ze)+pe[ls]*Ze,no=Z*(me*2.39996+.9+Gt*t(te*r)/fi(1));return[fi(3)+(fi(1)+.002)*i(no),be,fi(4)+(fi(2)+.002)*t(no),Xt?me%2?15957905:13456224:a]})}};H(Dt,m,[[.725,.058,.055,yt,.024],[.759,.061,.059,yt,.024]]),Et(Dt,[[.735,.053,.061,yt,.022],[.756,.071,.069,yt,.024],[.785,.084,.08,.287*Z,.019],[.871,.076,.078,.246*Z,0],[.894,.06,.061,.24*Z,0]],.777,.852,8),Et(vt,[[.843,.058,.061,.249*Z,0],[.911,.083,.083,.231*Z,0],[1.018,.077,.079,.209*Z,0],[1.063,.058,.056,.19*Z,0],[1.08,.003,.003,.186*Z,0]],.897,1.021,12)}D(Dt,g,yt,.704,.033,.053,.066,.051),D(Dt,g,yt-Z*.027,.715,.066,.025,.036,.024,[0,0,Z*.31]),Vt.push({arm:vt,forearm:Dt,hx:yt}),Bt.push({thigh:ft,shin:ut})}let Ct=E(Vt[1].forearm,Vt[1].hx,.704,.033,"sword"),kt=Vt[1].hx;B(Ct,w,[[kt,.704,-.092],[kt,.704,.147]],.021),D(Ct,a,kt,.704,-.089,.034,.034,.036),B(Ct,a,[[kt-.119,.704,.183],[kt-.066,.704,.151],[kt,.704,.146],[kt+.065,.704,.151],[kt+.119,.704,.183]],.019),D(Ct,c,kt,.707,.155,.056,.035,.042),D(Ct,4515546,kt,.733,.155,.028,.017,.025);for(let Z of[-1,1])O(Ct,2,3,(ft,ut)=>{let ot=[.164,.243,.708,.846][Math.round(ut*3)],pt=[.042,.066,.044,.001][Math.round(ut*3)];return[kt+(ft*2-1)*pt,.704+Z*pt*(ft===.5?.34:0),ot,ft===0?9091816:15006975]},!1);return Ct.node.visible=!1,{shirt:nt,waist:xt,legs:Bt,arms:Vt,sword:Ct}}let At=[0,0,0],It=z(!0),Lt=z(!1),q=z(!1,!0),Q=A1(_,{joint:E,wire:B,oval:D,add:T,surface:O,loft:H});for(let k of C){if(!k.idx.length)continue;let K=new ue;K.setAttribute("position",new Zt(k.pos,3)),K.setAttribute("normal",new Zt(k.norm,3)),K.setAttribute("color",new Zt(k.colors,3)),K.setIndex(k.idx);let xt=new Kt(K,I);xt.castShadow=!0,k.node.add(xt),k.pos=k.norm=k.colors=k.idx=null}let G=q.waist.node.children[0].geometry.attributes.position,tt=G.array.slice(),lt,gt=-1,N=!1,P=0;function W(k){lt=k==="winter"?q:k?It:Lt,b.node.position.y=lt===q?.589:lt===It?.544:.563,L.node.visible=lt===q,S.node.visible=A.node.visible=!L.node.visible;for(let K of[It,Lt,q]){let xt=lt===K;K.shirt.node.visible=K.waist.node.visible=xt,K.arms.forEach(({arm:nt})=>nt.node.visible=xt),K.legs.forEach(({thigh:nt})=>nt.node.visible=xt)}}function rt(k,K,xt,nt=0,_t=null,Rt=null,wt=null,Pt=null,Vt=!1){let Bt=!!(Rt?.battle||Rt?.guard),Ct=Rt?.dash,kt=Ct&&k<Ct.until?i(e*Ct.progress):0,Z=Rt&&Rt.hit>k?i(e*(Rt.hit-k)/.31):0,ft=Q.prepare(!K&&!xt&&!nt?_t:null);xt&&!N&&(gt=k),N=xt;let ut=Rt?.cut,ot=xt?Rt?.swing??Math.min(1,ut?(k-ut.time)/(ut.until-ut.time):(k-gt)/.31):0,pt=i(e*ot),vt=11*k,Dt=K?i(vt):0,yt=i(2.5*k),{arms:Et,legs:Nt,sword:Ot,waist:Jt}=lt,Wt=lt===q;if(R.node.rotation.y=.133*Dt,_.node.position.y=.084+.006*yt,_.node.rotation.set((K?.085:0)+.14*pt,-.225*Dt-.76*pt,.016*yt),b.node.rotation.set(-.075+.023*yt-(K?.094:0),.078*Dt+.505*pt+.068*i(1.27*k),-.029*yt),A.node.rotation.set(.061*yt+(K?.15*t(vt*2):0),.13*Dt+.092*i(2*k),.03*Dt),L.node.rotation.set(.054*yt+(K?.13:0),.084*Dt,.048*Dt),Bt&&(_.node.rotation.x+=.05+.48*kt-.29*Z,_.node.rotation.y+=.22*kt,b.node.rotation.x-=.16*kt+.12*Z,L.node.rotation.x-=.41*kt,A.node.rotation.x-=.48*kt),ft&&(_.node.rotation.set(.39*ft.weight-.1*ft.windup,ft.twist,-ft.twist*.16),b.node.rotation.set(.064*ft.weight+.09*ft.ready,-.48*ft.twist,ft.twist*.12),A.node.rotation.x-=.18*ft.weight,L.node.rotation.x-=.28*ft.weight),Jt.node.rotation.x=(K&&!Wt?-.071*Math.abs(Dt):0)+.018*yt,Wt&&P!==Dt){for(let Ut=0;Ut<tt.length;Ut+=3){let oe=Math.tanh(tt[Ut]*13),te=Math.max(0,-tt[Ut+1]-.093);G.array[Ut+2]=tt[Ut+2]-oe*te*Dt*.452}G.needsUpdate=!0,P=Dt}let Me=1/0;if(Nt.forEach(({thigh:Ut,shin:oe},te)=>{let Xt=vt+e*te,Gt=Ct&&k<Ct.until?i(e*Ct.progress):0,be=(ft?.weight||0)*.392+(Bt?.08:0)+Gt*(te===0?.38:.15),wn=K?-(Wt?.435:.54)*i(Xt)-.022:(te===0?.056:-.061)-be+(te===0?.31:-.11)*Gt,Ht=K?.51*Math.max(0,t(Xt)):.012+1.72*be;Ut.node.rotation.x=wn,Ut.node.rotation.y=Vt?te===0?-.22:.1:0,Ut.node.rotation.z=Vt?te===0?-.064:.014:0,oe.node.rotation.x=Ht;let pe=wn+Ht,Ze=.701-.301*t(wn)-.4*t(pe)-i(pe)*(pe>0?.157:-.068);Me=Math.min(Me,Ze)}),R.node.position.y=(.736-Me)*U+.139*kt,Et.forEach(({arm:Ut,forearm:oe},te)=>{let Xt=te?1:-1;Ut.node.rotation.set(-.45*Dt*Xt+.022,0,Xt*(-.027+.025*yt)),oe.node.rotation.set(-.15-(K?.26:0),0,-Xt*.06),nt&&(Ut.node.rotation.x-=.67*nt,Ut.node.rotation.z-=Xt*.43*nt,oe.node.rotation.set(-1.28*nt,-Xt*.54*nt,-Xt*.31*nt))}),b.node.rotation.x+=nt*.34,_.node.rotation.x+=nt*.11,Rt?.release){let Ut=Rt.release;Et[0].arm.node.rotation.x-=1.63*Ut,Et[0].forearm.node.rotation.x-=.55*Ut,Et[0].arm.node.rotation.z-=.23*Ut,b.node.rotation.x-=.18*Ut,_.node.rotation.y-=.14*Ut}if(Q.grip(Et,ft),Pt){let Ut=i(k*4.42);_.node.rotation.x=.136+.168*Ut,b.node.rotation.x-=.127*Ut,L.node.rotation.x-=.173*Ut,A.node.rotation.x-=.11*Ut,Q.row(Et,Pt)}if(wt){let{lean:Ut,wind:oe,back:te,tug:Xt}=wt;_.node.rotation.set(Ut,.32*oe-.16*te,.04*Xt),b.node.rotation.x+=.24-.31*oe-.16*te-Ut,A.node.rotation.x-=.34*oe+.22*te,L.node.rotation.x-=.26*oe+.18*te,Q.cast(Et,wt)}Ot.node.visible=!!xt||Bt,Bt&&!xt&&(Et[1].arm.node.rotation.set(-.43+.78*kt,.15,.25+.47*kt),Et[1].forearm.node.rotation.set(-.48,.39,-.16),Et[0].arm.node.rotation.x=-.39-.49*kt,Et[0].forearm.node.rotation.x=-.74,Ot.node.rotation.set(1.29+.28*kt,.28+.51*kt,.15)),Rt?.guard&&(b.node.rotation.x-=.33,_.node.rotation.x-=.14,xt||(Et[1].arm.node.rotation.x-=.36,Et[1].forearm.node.rotation.x-=.37,Ot.node.rotation.x-=.83)),xt&&(Et[1].arm.node.rotation.set(-.61-.5*pt,.53-1.12*ot,.13+.63*pt),Et[1].forearm.node.rotation.set(-.27,.3*pt,-.19),Ot.node.rotation.set(.21+1.66*ot,.86-1.51*ot,.24),Et[0].arm.node.rotation.x=.55*pt),Vt&&(_.node.rotation.y+=.066,b.node.rotation.y-=.24,b.node.rotation.z+=.077,Et[0].arm.node.rotation.z-=.1,Et[0].forearm.node.rotation.x-=.31,Et[1].arm.node.rotation.x+=.19,L.node.rotation.z+=.065);let me=nt>.68||k%4.8<.115||(k+1.52)%7.25<.092?st:ht;et.map=et.emissiveMap=me}return W(!0),rt(1,!1,!1),{root:y,animate:rt,setOutfit:W,spout:Q.spout,rodTip:Q.tip}}var Id=new Map,G_=new je({vertexColors:!0,side:he}),{PI:Wr,sin:Qe,cos:xn,sqrt:H_}=Math,mh=2*Wr,nn=[-1,1],ar=2627888,sn=16773079,aa=16775923,R1=16755761,Vr=15764020,gh=11225633,Gr=16747657,Ic=8799791,Pc=3100334,Lc=2110329,Hr=14019583,Pd=5697535,W_={cat:.9,hen:.71,chick:.44,cow:1.32,wolf:1.59,mushroom:1.12,slime:.98},X_=i=>new $(...i);function q_(i){let t=[],e=[],n=[],s=new Map;function r(A){return s.has(A)||s.set(A,new qt(Math.abs(A)).multiplyScalar(A<0?1.73:1)),s.get(A)}function o(A,S,L,U){let I=t.length/3;for(let T=0;T<=S;T++){let D=T/S;for(let B=0;B<A;B++){let O=mh*B/A,[H,j,ht,st=.82+.23*D]=U(O,D),et=r(typeof L=="function"?L(O,D):L);if(t.push(H,j,ht),e.push(et.r*st,et.g*st,et.b*st),T<S){let ct=I+T*A+B,it=I+T*A+(B+1)%A;n.push(ct,it,it+A,ct,it+A,ct+A)}}}}function a(A,S,L,U,I,T=I,D=I,B=0,O=10){o(O,Math.max(5,Math.round(O*.61)),A,(H,j)=>{let ht=(j-.5)*Wr,st=I*xn(ht)*Qe(H),et=T*Qe(ht);return[S+st*xn(B)-et*Qe(B),L+st*Qe(B)+et*xn(B),U+D*xn(ht)*xn(H)]})}function l(A,S,L,U=7,I=0){let T=new ni(S.map(X_)),D=I||Math.max(4,2*S.length),B=T.computeFrenetFrames(D,!1),O=T.getPoints(D),H=typeof L=="number"?[.32*L,L,L,L,.32*L]:L;o(U,D,A,(j,ht)=>{let st=Math.round(ht*D),et=ht*(H.length-1),ct=Math.floor(et),it=_i.lerp(H[ct],H[Math.min(ct+1,H.length-1)],et-ct);return[...O[st].clone().addScaledVector(B.normals[st],xn(j)*it).addScaledVector(B.binormals[st],Qe(j)*it).toArray(),.91+Qe(ht*Wr)*.132]})}function c(A,S,L,U){l(A,[S,L],[U*.84,U,U*.81,U*.5,1e-4],7,4)}function f(A,S,L,U=1,I=12019495){a(ar,A,S,L,.057*U,.076*U,.033*U,0,12),a(I,A,S-.027*U,L+.018*U,.044*U,.045*U,.022*U),a(ar,A,S+.009*U,L+.029*U,.034*U,.047*U,.015*U),a(-aa,A-.016*U,S+.033*U,L+.045*U,.017*U,.02*U,.009*U,0,8),a(-sn,A+.016*U,S-.043*U,L+.042*U,.008*U,.009*U,.006*U,0,6)}function p(A,S,L,U=!1){l(ar,[[-L,A,S],[0,A+(U?1:-1)*L*.45,S+.01],[L,A,S]],L*.112)}function d(A,S,L,U,I,T,D,B){let O=A*S;o(12,8,D,(H,j)=>{let ht=(1-j**1.41)**.76;return[O+A*(j*.078+I*ht*Qe(H)),L+T*j,U+I*.558*ht*xn(H)-j*.047]}),o(10,6,B,(H,j)=>{let ht=(1-j**1.26)**.74;return[O+A*(j*.064+I*.632*ht*Qe(H)),L+.018+T*.763*j,U+I*.5*ht+I*.182*ht*xn(H)-j*.025]})}function h(A,S,L,U,I){a(I,A,S,L,U*.98,U*.688,U*1.24);for(let T of nn)a(I,A+T*U*.409,S*.884,L+U*.697,U*.494,U*.55,U*.6,0,7)}function x(){l((S,L)=>L>.73?sn:Qe(32*L)>.34?gh:Vr,[[-.164,.167,-.129],[-.351,.17,-.195],[-.481,.29,-.12],[-.456,.507,-.173],[-.553,.571,-.156]],[.058,.081,.078,.084,.093,.095,.088,.062,.003],12,32),a(Vr,0,.327,-.059,.246,.282,.262,0,16),a(sn,0,.353,.113,.181,.225,.142);for(let S of nn){a(Vr,S*.159,.177,-.048,.138,.17,.193),h(S*.208,.064,.114,.097,sn),l((L,U)=>U>.67?sn:U>.441&&U<.573?gh:Vr,[[S*.105,.38,.18],[S*.108,.219,.212],[S*.099,.089,.26]],.074,9,9),h(S*.096,.064,.283,.09,sn);for(let L of[0,1])c(sn,[S*.076,.469-L*.057,.215],[S*(.167-.035*L),.354-L*.045,.259],.061);d(S,.181,.74,.149,.136,.246,Vr,Gr)}a(Vr,0,.645,.17,.323,.248,.252,0,22),a(sn,0,.556,.303,.243,.132,.138,0,16);for(let S of nn){c(Vr,[S*.235,.602,.202],[S*.342,.576,.198],.061),c(sn,[S*.222,.546,.211],[S*.305,.518,.223],.053);for(let L=0;L<2;L++)l(gh,[[S*.27,.684-.068*L,.037],[S*.308,.684-.068*L,.18],[S*.256,.66-.068*L,.317]],[.001,.028,.021,.001]);f(.129*S,.649,.399,1.076),a(sn,S*.053,.568,.417,.068,.048,.039),l(ar,[[0,.564,.462],[S*.03,.542,.454],[S*.067,.555,.445]],.0078);for(let L=0;L<2;L++){let U=.573-.034*L;l(8864300,[[S*.168,U,.406],[S*.245,U-.005,.387],[S*.361,U+.035-.071*L,.358]],.0047,5)}}for(let S=-1;S<=1;S++){let L=.067*S;o(8,9,gh,(U,I)=>{let T=L*(.84+I*.16)+.024*Qe(U)*Qe(Wr*I),D=.739+.032*Math.abs(S)+(.131-.031*Math.abs(S))*I,B=.17+.252*H_(1-((D-.645)/.248)**2-(T/.323)**2);return[T,D,B+.002+.006*xn(U)]})}a(Gr,0,.586,.463,.037,.022,.018)}function g(A){let S=A?16763714:sn,L=A?16759081:16046006,U=14758966;for(let D of nn){l(R1,[[D*.121,.192,0],[D*.123,.023,.04]],.029);for(let B=-1;B<=1;B++)l(R1,[[D*.123,.025,.039],[D*.126+B*.071,.019,.178-Math.abs(B)*.03]],.019,5)}a(S,0,.342,-.029,.287,.265,.339,0,17),a(sn,0,.272,.168,.209,.171,.139);for(let D of nn){a(L,D*.24,.354,-.084,.097,.154,.207,.34*D);for(let B=0;B<3;B++){let O=.267+B*.078;l(S,[[D*.283,O,.063],[D*.317,O+.013,-.11],[D*.276,O+.083,-.269]],[.034,.073,.073,.039,.002],8)}}for(let D=-1;D<=1;D++)l(A?16759857:14795442,[[0,.35,-.18],[D*.079,.505,-.373],[D*.125,.608,-.493],[D*.158,.568,-.588]],[.063,.084,.095,.054,.003]);let I=A?.284:.209;if(a(S,0,.6,.155,I,I*.967,I,0,18),A)for(let D=0;D<2;D++)c(16760377,[0,.842,.168],[.053+D*.043,.935,-.014+D*.112],.047);else{for(let D=0;D<3;D++)a(U,0,.793-.019*D,.286-D*.107,.059,.108,.079);for(let D of nn)a(U,.042*D,.502,.344,.048,.084,.047,.32*D)}for(let D of nn)A?(l(ar,[[D*.071,.619,.431],[D*.129,.655,.411],[D*.177,.621,.379]],.014),a(Gr,D*.158,.562,.383,.042,.018,.022)):f(D*.108,.639,.328,.788);let T=I+.141;a(11355945,0,.571,T+.034,.084,.045,.067),c(16758312,[0,.597,T-.005],[0,.586,T+.152],.072),c(15432482,[0,.533,T-.006],[0,.532,T+.118],.057)}function m(){for(let S of nn)for(let L of nn){let U=S*.224,I=L*.352;l(sn,[[U,.75,I],[U,.483,I-L*.042],[U,.317,I],[U,.116,I+.031]],[.142,.144,.096,.073,.079],10,9),a(5847096,U,.073,I+.051,.092,.073,.12)}a((S,L)=>Qe(S*4.52+Qe(L*10)*.62)+Qe(L*13.8+S*.67)>.691?Ic:sn,0,.647,0,.388,.363,.612,0,36),l(sn,[[0,.931,-.435],[.228,.923,-.591],[.46,.733,-.681],[.498,.468,-.612]],.027),c(Ic,[.493,.49,-.618],[.548,.262,-.589],.059),a(sn,0,.856,.352,.292,.321,.301),a(11939378,0,.776,.433,.339,.089,.294),a(M,0,.702,.718,.046),l(M,[[0,.705,.717],[0,.591,.728],[0,.507,.725]],[.005,.073,.076,.084,.102,.115,.001],11,10),a(8994849,0,.48,.723,.044);for(let S of nn)a(Ic,S*.319,1.089,.472,.198,.099,.095,S*.342),a(Gr,S*.349,1.102,.513,.124,.072,.058,S*.342),l(16373395,[[S*.218,1.164,.454],[S*.266,1.225,.474],[S*.284,1.364,.416]],[.078,.071,.039,.001],9);a(sn,0,1.014,.535,.333,.291,.294,0,20);for(let S of nn){S===1&&a(Ic,.169,1.031,.702,.136,.16,.105),f(S*.154,1.029,.79,1.142);for(let L=0;L<2;L++)c(sn,[S*.053,1.27,.62],[S*(.121+L*.033),1.169,.766],.075)}a(Gr,0,.907,.816,.213,.117,.135,0,16);for(let S of nn)a(Ic,S*.108,.939,.93,.03,.019,.015,S*.55);p(.886,.94,.059)}function u(){l((A,S)=>S>.597?Hr:Pc,[[0,.78,-.54],[.36,.9,-.669],[.594,1.178,-.644],[.547,1.368,-.495],[.335,1.435,-.342]],[.071,.165,.246,.212,.206,.124,.001],12,21),a(Lc,0,.682,-.066,.313,.344,.656,0,17);for(let A of nn)for(let S of nn){let L=A*.244,U=S*.432;l((I,T)=>T>.74?Hr:Pc,[[L,.772,U],[L,.544,U-S*.087],[L,.345,U+S*.025],[L,.109,U+S*.056]],[.079,.187,.184,.117,.079,.092],11,11),h(L,.085,U+.079+S*.06,.117,Hr);for(let I=-1;I<=1;I++)c(Lc,[L+I*.06,.064,U+.177+S*.06],[L+I*.06,.023,U+.248+S*.06],.024);l(-Pd,[[L+A*.106,.343,U+.047],[L+A*.161,.411,U+.031],[L+A*.128,.446,U-.008],[L+A*.171,.54,U-.033]],.019)}a(Pc,0,.827,.409,.391,.414,.34),a(Hr,0,.687,.561,.317,.305,.252);for(let A of nn){for(let S=0;S<3;S++)c(Hr,[A*(.071+.099*S),.856,.701-S*.042],[A*(.122+.144*S),.394+.104*S,.701-S*.124],.118);d(A,.269,1.32,.516,.161,.356,Lc,10000054)}a(Pc,0,1.127,.512,.454,.399,.383,0,22),a(Hr,0,.943,.696,.357,.166,.221);for(let A of nn){for(let S=0;S<3;S++)c(S===2?Hr:Pc,[A*.296,1.19-S*.124,.525],[A*(.576-S*.022),1.187-S*.106,.467],.121);c(Lc,[A*.048,1.389,.53],[A*.126,1.572,.312],.122),f(A*.196,1.116,.852,1.385,16758566),l(ar,[[A*.073,1.171,.914],[A*.193,1.197,.894],[A*.327,1.261,.777]],.025),l(-Pd,[[A*.344,1.091,.755],[A*.417,1.064,.698],[A*.387,1.11,.725],[A*.486,1.14,.611]],.018),l(-Pd,[[0,1.497,.686],[A*.077,1.368,.817],[0,1.239,.892]],.027)}a(8005949,0,.862,.889,.124,.066,.057);for(let A of nn)a(aa,A*.075,.958,.874,.117,.081,.106),c(aa,[A*.091,.898,.928],[A*.091,.821,.949],.029);a(ar,0,.993,.993,.069,.044,.046),a(aa,-.013,1.004,1.03,.019,.007,.007)}function v(){let A=(S,L)=>{let U=.643*xn(L*Wr*.5);return[U*Qe(S),.586+.054*xn(3*S)*(1-L)+.54*Qe(L*Wr*.5),U*xn(S)]};for(let S of nn)a(9389605,S*.23,.079,.023,.143,.079,.171),a(12875830,S*.196,.148,.01,.107,.063,.124),a(sn,S*.369,.352,.149,.087,.094,.089);a(sn,0,.394,.016,.354,.299,.323,0,17);for(let S of nn)f(S*.132,.421,.316,.927),l(ar,[[S*.051,.448,.346],[S*.127,.486,.33],[S*.21,.53,.247]],.014),a(Gr,S*.209,.346,.272,.049,.026,.031);p(.33,.342,.064,!0),o(36,4,(S,L)=>Math.round(S/mh*36)%2?14129520:16239006,(S,L)=>{let U=.641*L;return[U*Qe(S),.754-.171*L+.054*xn(3*S)*L,U*xn(S),.94]}),o(36,12,14887719,A);for(let S=0;S<9;S++){let L=S*mh/9,U=.292+.099*(S%2);o(14,3,16770737,(I,T)=>{let[D,B,O]=A(L+.217*xn(I)*T,U+.124*Qe(I)*T);return[D*1.009,B+.003,O*1.009,1.52]})}o(22,4,16772547,(S,L)=>{let[U,I,T]=A(S,1-L*.244);return[U*1.007,I+.005,T*1.007,1.52]})}function w(){o(32,18,2148351,(A,S)=>{let L=(S-.5)*Wr,U=.472*xn(L)*(1-.293*Qe(L)),I=.368+.395*Qe(L);return[U*Qe(A),Math.max(0,I),U*xn(A),1.164+.43*xn(S*mh)]});for(let A of nn){f(A*.142,.4,.442,.86,1786516),l(Lc,[[A*.069,.443,.462],[A*.181,.499,.413]],.012),a(Gr,A*.253,.325,.416,.059,.033,.023),a(-10088447,A*.354,.178,.253,.052,.029,.064);let S=A>0?10804515:8701489;l(S,[[.02,.836,0],[A*.113,.94,.016],[A*.249,.965,.021],[A*.326,1,.01]],[.006,.068,.09,.054,.002],9),l(5801749,[[0,.856,.021],[A*.132,.928,.093],[A*.276,.981,.058]],.008)}l(8497949,[[0,.714,0],[.036,.833,0],[.079,.889,0]],.028),p(.327,.49,.068),a(-aa,-.201,.618,.264,.081,.034,.055,.567),a(-aa,-.273,.557,.258,.021),a(-10874367,.311,.552,.214,.057,.026,.046,-.751)}let M=16168245;switch(i){case"cat":x();break;case"hen":g(!1);break;case"chick":g(!0);break;case"cow":m();break;case"wolf":u();break;case"mushroom":v();break;case"slime":w();break;default:throw new RangeError("Unknown actor "+i)}let y=new ue;y.setAttribute("position",new Zt(t,3)),y.setAttribute("color",new Zt(e,3)),y.setIndex(n),y.computeVertexNormals(),y.computeBoundingBox();let{min:C,max:E}=y.boundingBox,R=W_[i]/(E.y-C.y);y.translate(0,-C.y,0),y.scale(R,R,R);let _=new Kt(y,G_);_.castShadow=_.receiveShadow=!0;let b=new ne;return b.name=i,b.add(_),b}function I1(i){return Id.has(i)||Id.set(i,q_(i)),Id.get(i).clone()}var{PI:Nc,sin:cr,cos:Ld}=Math,xh=2*Nc,lr=4926764,On=8863783,yh=11823411,Hi=15707489,Y_=2893376,Dc=1215874,Uc=1069156,fr=15309620,ca=16765540,Z_=16773326,Dd=7554862,P1=16760144,Xr=[-1,1],_h=i=>new $(...i),J_=(i,t,e)=>i+(t-i)*e;function $_(){let i=[],t=[],e=[],n=new Map;function s(y,C,E,R,_,b=.89,A=1){let S=i.length/3;n.has(y)||n.set(y,new qt(y));let L=n.get(y);function U(I,T){i.push(...I),t.push(L.r*T,L.g*T,L.b*T)}U(C,b),U(E,b),U(R,A),e.push(S,S+1,S+2),_&&(U(_,A),e.push(S,S+2,S+3))}function r(y,C,E,R,_=R,b=7){let A=_h(C),S=_h(E),L=S.clone().sub(A).normalize(),U=new $(0,1,0);Math.abs(L.y)>.95&&U.set(0,0,1),U.cross(L).normalize();let I=L.clone().cross(U),T=(D,B,O)=>D.clone().addScaledVector(U,B*Ld(xh*O/b)).addScaledVector(I,B*cr(xh*O/b)).toArray();for(let D=0;D<b;D++){let B=T(A,R,D),O=T(A,R,D+1),H=T(S,_,D+1),j=T(S,_,D);s(y,B,O,H,j),s(y,O,B,C),s(y,j,H,E)}}function o(y,C,E,R,_,b,A){let S=C-_/2,L=C+_/2,U=E-b/2,I=E+b/2,T=R+A/2,D=R-A/2;s(y,[S,U,T],[L,U,T],[L,I,T],[S,I,T]),s(y,[L,U,D],[S,U,D],[S,I,D],[L,I,D]),s(y,[L,U,T],[L,U,D],[L,I,D],[L,I,T]),s(y,[S,U,D],[S,U,T],[S,I,T],[S,I,D]),s(y,[S,I,T],[L,I,T],[L,I,D],[S,I,D],1),s(y,[L,U,T],[S,U,T],[S,U,D],[L,U,D],.65,.65)}function a(y,C,E,R,_,b,A=b,S=9){r(y,[C,R,E],[C,R+_,E],b,A,S)}let l=[[-3.75,1.18,.3],[-3.32,1.44,.2],[-2.78,1.65,.11],[-2.05,1.75,.04],[-1.25,1.82,0],[0,1.86,0],[1.2,1.76,.015],[2.13,1.52,.095],[2.95,1.07,.21],[3.62,.51,.39],[4,.055,.56]],c=([y,C,E],R,_,b)=>[R*C*b,_+E*Math.max(0,_/.93),y*(.865+.135*b)],f=(y,C,E,R,_,b,A,S,L=.87)=>{s(R,c(C,y,_,A),c(E,y,_,A),c(E,y,b,S),c(C,y,b,S),L)};for(let y=1;y<l.length;y++){let C=l[y-1],E=l[y];s(lr,c(C,-1,.86,.98),c(C,1,.86,.98),c(E,1,.86,.98),c(E,-1,.86,.98));for(let R=0;R<10;R++){let _=(R-5)*.195,b=_+.191;s([13601609,14064217,14654544][(y+R)%3],c(C,_,.89,1),c(C,b,.89,1),c(E,b,.89,1),c(E,_,.89,1))}for(let R of Xr){f(R,C,E,lr,-.76,.89,.55,.98),f(R,C,E,Uc,-.48,.09,.78,.895),f(R,C,E,fr,.09,.15,.895,.91);for(let _=0;_<4;_++)f(R,C,E,[10374441,11951153,10900266][(y+_)%3],.15+_*.127,.273+_*.127,.91+_*.017,.927+_*.017,.71);f(R,C,E,Uc,.658,.89,.978,1),f(R,C,E,Dc,.7,.86,.99,1.004);for(let[_,b,A,S]of[[.64,.99,.043,fr],[.895,1,.068,lr],[.954,1,.036,Hi]])r(S,c(C,R,_,b),c(E,R,_,b),A);if(!(R===1&&(y===5||y===6))){let _=c(C,R,.92,1),b=c(E,R,.92,1),A=[_[0],_[1]+.32,_[2]],S=[b[0],b[1]+.32,b[2]];r(On,A,S,.052),r(Hi,[A[0],A[1]+.044,A[2]],[S[0],S[1]+.044,S[2]],.025),r(On,_,A,.068),r(On,b,S,.068)}if(r(yh,c(E,R,.035,.893),c(E,R,.657,.993),.046),y>1&&y<9){let _=c(C,R,.414,.95),b=c(E,R,.414,.95),A=_h(_).lerp(_h(b),.5),S=new $(b[2]-_[2],0,_[0]-b[0]).normalize().multiplyScalar(R),L=(U,I,T)=>r(U,A.toArray(),A.clone().addScaledVector(S,T).toArray(),I,I,10);L(lr,.192,.035),L(ca,.156,.058),L(Uc,.111,.066)}}}for(let y of[l[0],l.at(-1)]){let C=(E,R,_)=>c(y,E,R,_);s(On,C(-1,-.76,.55),C(1,-.76,.55),C(1,.89,1),C(-1,.89,1)),r(fr,C(-1,.91,1),C(1,.91,1),.061)}r(lr,[0,-.4,3.79],[0,1.8,4.14],.12,.085),r(ca,[0,1.75,4.14],[0,1.92,4.16],.132,.04),r(On,[0,.58,-3.52],[0,1.47,-3.94],.074),o(Uc,0,.15,-3.79,.15,1.19,.5),o(lr,0,1.035,-2.67,2.67,.34,1.85),o(16770215,0,1.65,-2.67,2.41,1.16,1.61);for(let y of Xr){for(let E of[-3.48,-2.68,-1.86])o(On,1.2*y,1.66,E,.12,1.29,.13);for(let E of[-3.07,-2.26])o(lr,1.214*y,1.77,E,.08,.57,.58),o(P1,1.256*y,1.77,E,.018,.45,.44),o(On,1.281*y,1.77,E,.036,.46,.04),o(Hi,1.281*y,1.77,E,.036,.04,.43);let C=-2.67+y*.81;s(Hi,[-1.18,2.22,C],[1.18,2.22,C],[0,2.79,C]),o(On,0,2.2,C,2.48,.1,.13);for(let E of[-.81,.81])o(lr,E,1.77,C,.51,.61,.11),o(P1,E,1.77,C,.37,.47,.13),o(On,E,1.77,C,.046,.47,.15),o(On,E,1.77,C,.37,.04,.15);o(On,0,1.67,C,.68,1.06,.1),o(yh,0,1.67,C,.51,1,.14),o(fr,.17,1.67,C,.086,.09,.21);for(let E=0;E<6;E++){let R=[y*E*.24,2.86-E*.105,-2.67],_=[y*(E+1)*.24,2.75-E*.105,-2.67];for(let b=0;b<7;b++){let A=-3.72+b*.3,S=A+.299;s([Uc,Dc,2650734,1213307][(b+E*3)%4],[_[0],_[1],A],[_[0],_[1],S],[R[0],R[1],S],[R[0],R[1],A],.66,1.12)}}for(let E of[-3.73,-1.61])r(On,[0,2.82,E],[1.46*y,2.18,E],.076),r(Hi,[0,2.88,E],[1.46*y,2.24,E],.033)}r(fr,[0,2.88,-3.76],[0,2.88,-1.58],.077);function p(y,C,E,R){let _=R/2;o(yh,y,C+_,E,R,R,R);for(let b of Xr){let A=E+_*b;for(let S of[y-_,y+_])o(Hi,S,C+_,A,.072,R,.067);for(let S of[C+.03,C+R-.03])o(Hi,y,S,A,R,.073,.067),o(Hi,y+_*b,S,E,.073,.073,R);r(Hi,[y-_,C+.05,A],[y+_,C+R-.05,A],.05,.05,4),r(Hi,[y+_*b,C+.05,E-_],[y+_*b,C+R-.05,E+_],.05,.05,4),o(On,y+_*.62*b,C+R,E,.048,.037,R)}}p(-.96,.91,-1.15,.79),p(-.17,.91,-1.2,.69),p(-.88,1.7,-1.18,.53),p(1.02,.91,1.37,.72),p(.38,.91,1.44,.51);for(let[y,C]of[[.95,-1.16],[.64,-.58],[-1.04,.82],[-.55,1.5]]){a(yh,y,C,.89,.36,.257,.31,10),a(12743742,y,C,1.25,.36,.31,.257,10);for(let E of[1.03,1.44])a(Y_,y,C,E,.061,.293,.293,10);a(Hi,y,C,1.609,.014,.232,.232,10)}let d=-.15;a(On,0,d,.88,5.66,.144,.082);for(let y of[1.08,1.18,2.12,5.7,5.95,6.42])a(fr,0,d,y,.072,y<2?.158:.114);a(ca,0,d,6.5,.19,.114,.013);function h(y,C,E=0){let R=cr(Nc*C)*(.54+.24*(1-y*y));return[y*(1.96+.12*C)+.11*R,J_(2.37,5.71,C)+.18*(1-C)*(1-y*y),d+.132-.53*y+R+.013*cr(4*xh*y)*cr(Nc*C)+E]}let x=y=>h(y,1.024,-.045);r(On,x(-1.08),x(1.08),.073);for(let y of Xr){r(fr,x(y),x(1.072*y),.089);for(let[C,E]of[[[0,5.93,d],[y*1.76,1.15,-1.25]],[[0,5.65,d],[y*1.23,2.26,-3.56]],[x(y),[y*1.69,1.17,-1.79]],[h(y,0),[y*1.44,1.19,2.1]]])r(Dd,C,E,.02,.02,5);for(let C=0;C<8;C++)r(Dd,h(y,C/8),h(y,(C+1)/8),.023,.023,4)}let g=[16773072,16774352,16774879,16771513];for(let y=0;y<16;y++){let C=y/16,E=(y+1)/16;for(let R=0;R<20;R++){let _=R/10-1,b=_+.1,A=R===0||R===19||y===0?Dc:y===1?ca:g[R%4];s(A,h(_,C),h(b,C),h(b,E),h(_,E),.87+.12*C,.9+.12*E),y===15&&R%2===0&&r(Dd,h(_,1),x(_),.029)}}function m(y,C,E,R,_){for(let b=0;b<_*2;b++){let A=_===4?7:3,S=(L,U)=>{let I=b*Nc/_,T=(b+1)*Nc/_,D=(b%2?E:C)*L/A,B=(b%2?C:E)*U/A;return y(D*cr(I)+B*cr(T),D*Ld(I)+B*Ld(T))};for(let L=0;L<A;L++)for(let U=0;L+U<A;U++){let I=S(L,U),T=S(L+1,U),D=S(L,U+1);s(R,I,T,D,null,1,1),L+U<A-1&&s(R,T,S(L+1,U+1),D,null,1,1)}}}for(let y of Xr){let C=(E,R,_,b)=>m((A,S)=>h(A*.48,.55+S*.313,b*y),R,_,E,4);C(Dc,1.17,.42,.024),C(ca,.82,.29,.036),C(Z_,.39,.12,.048)}function u(y,C,E=0){return[-.07-y*(1.78+.31*Math.abs(C)),6.14+C*.34-.16*y+.075*cr(xh*y),d+.197*cr(y*5.06)+E]}for(let y=0;y<14;y++){let C=y/14,E=(y+1)/14;for(let R of Xr)s(y===0?fr:Dc,u(C,0),u(E,0),u(E,R),u(C,R),.91,1.14)}for(let y of Xr)m((C,E)=>u(.37+C*.14,E*.78,.04*y),1,.4,ca,5);let v=new ue;v.setAttribute("position",new Zt(i,3)),v.setAttribute("color",new Zt(t,3)),v.setIndex(e),v.computeVertexNormals(),v.computeBoundingBox();let w=new ne,M=new Kt(v,new je({vertexColors:!0,side:he}));return w.name="Windport cargo sloop",M.name="Hull, cargo and rigging",M.castShadow=M.receiveShadow=!0,w.add(M),w}var L1;function D1(){return L1??=$_(),L1.clone()}function vh(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new ue,c=0;for(let f=0;f<i.length;++f){let p=i[f],d=0;if(e!==(p.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let h in p.attributes){if(!n.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have compatible attributes; make sure "'+h+'" attribute exists among all geometries, or in none of them.'),null;r[h]===void 0&&(r[h]=[]),r[h].push(p.attributes[h]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of attributes."),null;if(a!==p.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let h in p.morphAttributes){if(!s.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+".  .morphAttributes must be consistent throughout all geometries."),null;o[h]===void 0&&(o[h]=[]),o[h].push(p.morphAttributes[h])}if(t){let h;if(e)h=p.index.count;else if(p.attributes.position!==void 0)h=p.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,h,f),c+=h}}if(e){let f=0,p=[];for(let d=0;d<i.length;++d){let h=i[d].index;for(let x=0;x<h.count;++x)p.push(h.getX(x)+f);f+=i[d].attributes.position.count}l.setIndex(p)}for(let f in r){let p=U1(r[f]);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" attribute."),null;l.setAttribute(f,p)}for(let f in o){let p=o[f][0].length;if(p===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[f]=[];for(let d=0;d<p;++d){let h=[];for(let g=0;g<o[f].length;++g)h.push(o[f][g][d]);let x=U1(h);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" morphAttribute."),null;l.morphAttributes[f].push(x)}}return l}function U1(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let f=i[c];if(t===void 0&&(t=f.array.constructor),t!==f.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=f.itemSize),e!==f.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=f.normalized),n!==f.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=f.gpuType),s!==f.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=f.count*e}let o=new t(r),a=new ke(o,e,n),l=0;for(let c=0;c<i.length;++c){let f=i[c];if(f.isInterleavedBufferAttribute){let p=l/e;for(let d=0,h=f.count;d<h;d++)for(let x=0;x<e;x++){let g=f.getComponent(d,x);a.setComponent(d+p,x,g)}}else o.set(f.array,l);l+=f.count*e}return s!==void 0&&(a.gpuType=s),a}var{PI:Xi,sin:Wi,cos:qr}=Math,F1=Xi*2,Yr="#173764",Si="#16335a",Ln="#f8c668",as="#fff2b9",Fs=4809090,rn=15180357,hr=16768416,Zr=16770245,j_=9991533;function ha(i,t,e,n){let s=document.createElement("canvas");s.width=i*e,s.height=t*e;let r=s.getContext("2d");r.scale(e,e),r.translate(i/2,0),r.lineJoin="round";let o=124;n(r,()=>(o=Math.imul(o,1664525)+1013904223>>>0)/4294967296);let a=new pn(s);return a.colorSpace=De,a.anisotropy=4,a}function wi(i,t,e,n,s,...r){let o=i.createLinearGradient(t,e,n,s);return r.forEach((a,l)=>o.addColorStop(l/(r.length-1),a)),o}function Ae(i,t,...e){i.fillStyle=t,i.fillRect(...e)}function Sh(i,t,e,n){t&&(i.fillStyle=t,i.fill()),e&&(i.strokeStyle=e,i.lineWidth=n,i.stroke())}function yn(i,t,...e){i.beginPath();for(let[n,s]of t)i.lineTo(n,s);e[0]&&i.closePath(),Sh(i,...e)}function zn(i,t,...e){i.beginPath(),i.arc(0,0,t,0,F1),Sh(i,...e)}function bh(i,t,e){i.save();for(let n=0;n<t;n++)e(n),i.rotate(F1/t);i.restore()}function la(i,t){i.save(),i.scale(t,t),zn(i,.59,Yr,Ln,.05),bh(i,8,e=>{let n=e%2?.71:1;yn(i,[[0,0],[-.14,-.34],[0,-n],[.14,-.34]],e%2?"#e69b48":as,Si,.018),yn(i,[[0,0],[0,-n],[.14,-.34]],e%2?"#bb5b38":"#ef9e38")}),zn(i,.19,as,Si,.04),zn(i,.105,"#47e4ea"),i.restore()}function K_(i){i.save(),i.translate(0,7.55);for(let[t,e]of[[3.84,"#5c4c58"],[3.76,"#ffe2ab"],[3.62,"#d79861"],[3.53,"#fff0b0"],[3.46,Si],[3.34,"#659fff"]])zn(i,t,e);bh(i,48,t=>{yn(i,[[0,-3.44],[.2,-3.24],[0,-3.03],[-.2,-3.24]],t%2?"#ffcf55":"#9bfaff",Si,.039)}),zn(i,3.04,Yr,as,.064),bh(i,12,t=>{i.beginPath(),i.moveTo(0,-.48),i.bezierCurveTo(-.28,-1.1,-1.13,-2.68,0,-2.98),i.bezierCurveTo(1.13,-2.68,.28,-1.1,0,-.48),Sh(i,wi(i,0,-3,0,-.66,"#ffffda",t%2?"#46dfec":"#89beff","#344eaa"),as,.051),yn(i,[[0,-2.71],[.33,-2.34],[0,-1.4],[-.33,-2.34]],t%2?"#5caefa":"#62f7e7",Si,.046),yn(i,[[0,-2.71],[.12,-2.31],[0,-2.06],[-.12,-2.31]],as),yn(i,[[0,-.85],[0,-1.46]],null,Si,.045),yn(i,[[-.43,-1.82],[0,-1.67],[.43,-1.82]],null,Si,.04),i.save(),i.rotate(Xi/12),i.translate(0,-2.65),zn(i,.118,Ln),zn(i,.056,"#fffcdd"),i.restore()}),zn(i,1.24,"#2065b5",Si,.14),zn(i,1.27,null,as,.053),la(i,1.7),i.restore()}function Q_(i,t,e,n,s,r){i.save(),i.translate(t,0);let o=e+n*1.6;i.beginPath(),i.moveTo(-n,s),i.lineTo(-n,o),i.bezierCurveTo(-n,e+.79*n,-.52*n,e+n*.41,0,e),i.bezierCurveTo(.52*n,e+n*.41,n,e+.79*n,n,o),i.lineTo(n,s),i.closePath();for(let[l,c]of[["#816970",.74],["#fff4d4",.62],["#b49489",.41],["#ffda91",.23],[Si,.14]])Sh(i,null,l,c);i.clip(),Ae(i,wi(i,0,e,0,s,"#324595","#348bd7","#80eff2","#fffaaf","#ffbb7b","#307ed4"),-n,e,2*n,s-e);for(let l=0;l<42;l++){let c=r()*2*n-n,f=r()*(s-e)+e;Ae(i,"#fffcdc",c,f,.09,.025),Ae(i,"#fffcdc",c+.032,f-.05,.025,.13)}let a=s-1.52;i.save(),i.translate(0,a-.77),zn(i,.64,"#fffddb",Ln,.06),i.restore();for(let l of[-1,1])yn(i,[[l*n*1.2,a-2.3],[l*.56*n,a-1.35],[l*.65*n,a-.94],[-l*.17*n,a]],"#269ea2","#3276a1",.042),yn(i,[[l*n*1.2,a-1.24],[l*.34*n,a-.31],[l*.07*n,a]],"#32528a");Ae(i,"#2889c7",-n,a,2*n,1.52);for(let l=0;l<80;l++){let c=r()*2*n-n;Ae(i,Math.abs(c)<.4?as:"#66eed8",c,a+r()*1.42,.18*r()+.05,.046)}for(let l=e-2;l<s+2;l+=1.38)for(let c of[-1,1])yn(i,[[-2,l-c*3],[2,l+c*3]],null,"#16427bbd",.028);for(let l of[-1,1])Ae(i,Si,n*l-.128,o,.255,s-o),Ae(i,Ln,n*l-.06,o,.12,s-o);for(let l=0;l<3;l++)Ae(i,Si,-n,s-l*2.4-.045,2*n,.079);i.translate(0,o+.4),zn(i,n*.54,"#65f6f4",Si,.05),la(i,n*.78),i.restore()}function N1(i){return ha(28,14,i==="north"?96:60,(t,e)=>{Ae(t,"#ac8881",-14,0,28,14);for(let n=0;n<22;n++)for(let s=-9;s<=9;s++){let r=(s-.5*(n%2))*1.67,o=n*.65;Ae(t,["#fde2be","#f2dcc1","#ecd2ba","#f3dfca"][Math.floor(e()*4)],r,o,1.647,.63),Ae(t,"#fff4dd",r,o,1.65,.036)}Ae(t,wi(t,0,0,0,14,"#695271bb","#fff9ca4a","#d48d4235","#39294b9f"),-14,0,28,14);for(let n=-2;n<=2;n++){if(i==="north"&&n===0)continue;let s=i==="north"&&Math.abs(n)===1?n*5.87:n*5.43;if(i==="south"&&!n){t.save(),t.translate(0,9.76),zn(t,2.47,"#854434",Ln,.12),Ae(t,"#814331",-2.47,0,4.94,4.24);for(let r=-7;r<=7;r++){let o=Math.sqrt(6.100900000000001-(r*.313)**2);Ae(t,"#513744",r*.313,-o,.038,o+4.24)}for(let r of[0,3.22])Ae(t,Yr,-2.48,r,4.96,.26);la(t,1.1),t.restore()}else for(let r of[-1,1])Q_(t,s+r*1.09,3.6+Math.abs(n)*.39,.91,11.56,e)}i==="north"&&K_(t);for(let n of[-1,1]){let s=i==="south"?2.52:0;t.save(),t.scale(n,1),Ae(t,wi(t,0,11.75,0,14,"#503448","#af6541","#683945","#44283b"),s,11.75,14,2.25);for(let r of[11.8,12.06,13.66])Ae(t,"#edb559",s,r,14,.067);for(let r=.8;r<14;r+=1.52)r<s+.6||(t.save(),t.translate(r,12.86),Ae(t,"#633740",-.68,-.67,1.36,1.34),yn(t,[[-.61,0],[0,-.6],[.61,0],[0,.6]],"#8f4e39","#ffba65",.03),la(t,.43),t.restore());t.restore()}})}function tv(){return ha(30,30,72,(i,t)=>{Ae(i,"#806050",-15,0,30,30);for(let e=0;e<24;e++)for(let n=-12;n<12;n++){let s=n*1.25,r=e*1.25;Ae(i,(n+e)%2?"#dcb495":"#fae1be",s,r,1.234,1.234),Ae(i,"#fff6dc",s,r,1.22,.035),yn(i,[[s-.18,r],[s,r-.18],[s+.18,r],[s,r+.18]],"#835e57",Ln,.026);for(let o=0;o<5;o++){let a=s+t()*.79,l=r+t();yn(i,[[a,l],[a+.27,l+.08],[a+.45,l+.04]],null,"#fde8c26e",.022)}}for(let e of[-1,1]){i.save(),i.scale(e,1),Ae(i,wi(i,7,0,14,0,"#553a6a00","#3a203f88"),5,0,10,30);for(let n of[7.31,7.5,10.98,11.16])Ae(i,Yr,n,0,.064,30);i.restore()}Ae(i,"#6c4658",-2.97,0,5.94,30),Ae(i,wi(i,-2.9,0,2.9,0,Yr,"#2d6393","#275791",Yr),-2.9,0,5.8,30);for(let e of[-1,1]){i.save(),i.scale(e,1);for(let n of[2.08,2.24,2.69,2.81])Ae(i,Ln,n,0,.055,30);for(let n=0;n<50;n++){let s=n*.6;yn(i,[[2.45,s-.22],[2.63,s],[2.45,s+.22],[2.3,s]],n%4?"#a66c48":as,Ln,.027)}i.restore()}for(let e=0;e<6;e++)i.save(),i.translate(0,2+e*5),zn(i,1.9,null,"#91cfda",.025),zn(i,1.75,null,Ln,.043),bh(i,16,n=>{i.save(),i.translate(0,-1.42),yn(i,[[-.12,0],[0,-.29],[.12,0],[0,.35]],n%2?"#78aaa5":Ln),i.restore()}),la(i,1.29),i.restore();for(let e=-1;e<=1;e++){i.save(),i.translate(e*7,2.8),i.transform(1,0,-.56,1,0,0);let n=wi(i,0,0,0,15,"#65fcfb00","#ccffff42","#ffe69385","#ffedc100");for(let s=-2;s<3;s++)Ae(i,n,s*.98,0,.83,15);for(let s=0;s<8;s++)Ae(i,"#435ba419",-1.96,s*1.74,4.75,.09);i.restore()}for(let e of[-1,1])for(let n of[-11,-5,1,7]){i.save(),i.translate(8.95*e,n+15);let s=i.createRadialGradient(0,0,.64,0,0,1.92);s.addColorStop(0,"#31173888"),s.addColorStop(1,"#48244800"),Ae(i,s,-2,-2,4,4),i.restore()}Ae(i,wi(i,0,2,0,4.65,"#372342b4","#42254900"),-15,2,30,2.65),Ae(i,wi(i,0,23,0,26,"#42254900","#37234289"),-15,23,30,3)})}function fa(i){let t=[];function e(l,c,f,p,d,h){let x=l.index?l.toNonIndexed():l;x.deleteAttribute("uv");let g=new Float32Array(x.attributes.position.count*3),m=new qt(c);for(let u=0;u<g.length;u+=3)m.toArray(g,u);x.setAttribute("color",new ke(g,3)),h&&x.applyQuaternion(new _n().setFromEuler(new Cn(...h))),x.translate(f,p,d),t.push(x)}let n=(l,c,f,p,d,h,x,g)=>e(new Fe(d,h,x),l,c,f,p,g),s=(l,c,f,p,d,h,x=d,g=12)=>e(new we(x,d,h,g),l,c,f,p),r=(l,c,f,p,d,h,x=d)=>e(new Ie().scale(d,h,x),l,c,f,p);function o(l,c,f,p=14){let d=new ni(c.map(h=>new $(...h)));e(new Cr(d,p,f,6,!1),l,0,0,0)}i({box:n,drum:s,gem:r,curve:o});let a=new Kt(vh(t),new je({vertexColors:!0}));return t.forEach(l=>l.dispose()),a}function bi(i,t,e,n,s,r=0){return t.position.set(e,n,s),t.rotation.y=r,i.add(t),t}function Ud(i,t,e,n,s,r,o){let a=new xe({map:t});return bi(i,new Kt(new He(e,n),a),s,r,o)}function ev(){return fa(({box:i,drum:t,gem:e})=>{i(Fs,0,.13,0,1.65,.26,1.65),i(Zr,0,.34,0,1.45,.17,1.45),t(rn,0,.48,0,.8,.14,.66),t(Fs,0,.83,0,.65,.66,.53),t(hr,0,1.24,0,.62,.19,.56),t(Zr,0,4.83,0,.5,7.1,.4);for(let n=0;n<8;n++){let s=qr(n*Xi/4),r=Wi(n*Xi/4);t(16374703,.45*s,4.65,.45*r,.091,6.5,.071,7),e(16233285,.54*s,1.82,.54*r,.13,.34)}for(let[n,s]of[[1.42,.6],[2.18,.54],[7.48,.55],[7.7,.56],[8.29,.72]])t(rn,0,n,0,s,.092);t(Fs,0,7.99,0,.49,.52,.67),t(hr,0,8.52,0,.67,.43,1),i(Zr,0,8.89,0,1.81,.34,1.81)})}function nv(){return fa(({drum:i,gem:t})=>{i(rn,0,2.36,0,.028,3.74),t(rn,0,.57,0,.18,.26),i(Fs,0,.37,0,.37,.29,.08,8),i(16765532,0,.23,0,.38,.074,.38,8),i(16774573,0,-.05,0,.21,.54,.29,8);for(let e=0;e<4;e++)i(8737334,.244*qr(e*Xi/2),-.05,.244*Wi(e*Xi/2),.025,.56);i(rn,0,-.37,0,.16,.14,.32,8),t(16757825,0,-.47,0,.095,.21)})}function iv(){return fa(({curve:i,box:t,drum:e})=>{for(let n of[-1,1])for(let[s,r,o,a]of[[j_,.14,.27,0],[hr,0,.19,.14],[rn,-.1,.058,.3]])i(s,[[3*n,8.74+r,a],[2.63*n,10+r,a],[1.47*n,11.21+r,a],[0,11.92+r,a]],o);t(Zr,0,13,0,6.03,2.02,.64),t(rn,0,12.05,0,6,.13,.73),e(rn,0,10.8,.02,.027,2.4)})}function sv(){return fa(({box:i,drum:t})=>{i(7487798,0,.58,0,6.24,1.12,.89),i(rn,0,1.13,0,6.42,.16,.99),i(15975576,0,1.26,0,6.58,.15,1.1);for(let e=-2;e<=2;e++)i(Fs,e*1.18,.6,.46,.97,.79,.09),i(rn,e*1.18,.6,.51,.35,.35,.04,[0,0,Xi/4]);for(let e of[-1,1]){for(let n=0;n<11;n++){let s=e*(1.1+n*.18),r=(n%3-1)*.21,o=.27+.39*qr(n*2.7)**2;t(16772284,s,1.33+o*.5,r,.072,o),t(16761957,s,1.33+o+.067,r,.059,.193,0)}i(9188664,e*.36,1.49,0,.75,.14,.84,[-.2,0,-e*.19]),i(16773064,e*.36,1.63,-.02,.72,.16,.77,[-.2,0,-e*.16]);for(let n=-2;n<=2;n++)i(11966057,e*.35,1.73+.023*n,.12*n,.5,.02,.029,[-.2,0,-e*.16])}})}function rv(){let i=ha(2,6,172,n=>{Ae(n,wi(n,0,0,0,6,"#173969","#027888","#004361"),-1,0,2,6);for(let s of[-1,1]){Ae(n,Ln,.84*s,0,.037,6),Ae(n,Ln,.92*s,0,.068,6),yn(n,[[0,5.68],[s*.9,5.1],[s*.9,4.98],[0,5.52]],Ln);for(let r=0;r<5;r++){let o=3.61+r*.24;yn(n,[[.15*s,o],[.68*s,o-.51],[.61*s,o-.23],[.15*s,o+.12]],as)}}n.translate(0,2.13),zn(n,.72,null,Ln,.036),la(n,.89),yn(n,[[0,1.04],[.09,1.9],[0,2.88],[-.09,1.9]],Ln),Ae(n,Ln,-1,-1.82,2,.064)}),t=new He(2,6,28,18),e=t.attributes.position;for(let n=0;n<e.count;n++){let s=e.getX(n),r=e.getY(n);e.setXYZ(n,s,r+Math.abs(s)*.53*(3-r)/6,.065*Wi(s*12.57)+.04*r)}return t.computeVertexNormals(),new Kt(t,new je({map:i,side:he}))}function ov(){return ha(2,2,96,i=>{let t=i.createRadialGradient(0,1,0,0,1,1);for(let[e,n]of[[0,"#ffffff"],[.23,"#fffbd996"],[.6,"#ffeea53a"],[1,"#ffe69400"]])t.addColorStop(e,n);Ae(i,t,-1,0,2,2)})}function Mh(i,t,e,n,s,r,o=16764268){let a=new dn(new an({map:t,color:o,blending:mn,transparent:!0,depthWrite:!1}));return a.scale.set(r,r,1),bi(i,a,e,n,s)}function av(i){let t=ha(4,8,64,n=>{Ae(n,wi(n,0,0,0,8,"#ffffef99","#ffebb53d","#ffebbd15","#ffebbd00"),-2,0,4,8),n.globalCompositeOperation="destination-in",Ae(n,wi(n,-2,0,2,0,"#ffff0000","#ffffff79","#ffffffec","#ffffff7a","#ffffff00"),-2,0,4,8)}),e=new xe({map:t,blending:mn,transparent:!0,side:he,depthWrite:!1,opacity:.54});for(let n=0;n<6;n++){let s=new He([3.2,1.3,4.1][n%3],11.5),r=s.attributes.position;for(let o=0;o<4;o++)r.getY(o)<0&&r.setXYZ(o,r.getX(o)*1.48-6,r.getY(o),12);bi(i,new Kt(s,e),[-6.1,-3.17,1.7,5.9,6.8,10.84][n],4.95,-12)}}function cv(i,t){let e=[];for(let r=0;r<210;r++)e.push(11.7*Wi(r*7.62),4.65+4.4*qr(r*2.661),-3+9.64*Wi(r*9.36));let n=new ue;n.setAttribute("position",new Zt(e,3));let s=new Za(n,new No({size:.154,color:16771993,map:t,transparent:!0,blending:mn,depthWrite:!1}));return i.add(s),s}function B1(i,t,e,n){let s=Ud(i,tv(),30,30,0,-.005,0);s.rotation.x=-Xi/2;let r=ev(),o=nv(),a=iv(),l=rv(),c=ov(),f=N1("side"),p=[],d=[],h=[],x=g("north",0,-13,0);g("south",0,11,Xi);function g(M,y,C,E){let R=M==="side",_=bi(i,new ne,y,0,C,E);p.push({panel:_,dx:Wi(E),dz:qr(E)}),Ud(_,R?f:N1(M),28,14,0,7,0);let b=fa(({box:A,curve:S,drum:L})=>{for(let U of[-1,1]){let I=M==="north"?[8.16,13.52]:[2.95,8.16,13.52];for(let T of I){A(Zr,T*U,6.73,.088,.5,13.47,.45),A(hr,T*U,6.6,.36,.093,13.06,.1);for(let D of[.63,2.18,8.41,9.03])A(D===2.18?rn:Zr,T*U,D,.15,.72,.27,.72),A(rn,T*U,D+.13,.15,.68,.048,.75)}M==="north"&&(S(rn,[[U*4.22,4.11,.21],[U*4.12,7.54,.21],[U*3.14,9.55,.21],[0,11.51,.21]],.094),L(rn,U*3.65,2.1,.92,.41,4,.27),L(Fs,U*3.65,.19,.92,.57,.38,.44),L(hr,U*3.65,4.1,.92,.31,.15,.46),L(rn,U*3.73,4.34,1.25,.165,.36,.049)),A(12022850,U*8.16,9.82,.79,2.47,.09,.16);for(let T of[6.94,9.38])L(rn,U*T,9.82,.79,.12,.23)}A(rn,0,11.52,.2,28,.19,.52),A(hr,0,11.8,.17,28,.32,.64),M!=="south"&&A(13737840,0,2.26,.21,28,.15,.56)});_.add(b);for(let A of[-1,1]){bi(_,l.clone(),A*8.16,6.77,.85);for(let S of[M==="north"?3.73:3.04,12.98]){let L=4.67+(S<4?.35:0);bi(_,o.clone(),S*A,L,1.26),Mh(_,c,S*A,L,1.48,2.4)}}return _}bi(x,sv(),0,0,.86),av(x);let m=Mh(x,c,0,6.51,.36,9.9,16772309);m.material.opacity=.25;for(let[M,y,C]of[[1,-5.8,16760134],[2,0,4840447],[4,5.8,16745655]]){let E=bi(x,new ne,y,2.6,1.42);E.add(fa(({drum:b,gem:A})=>{y?(b(Fs,0,-2.48,0,.68,.24,.62),b(Zr,0,-1.78,0,.53,1.22,.34),b(rn,0,-1.16,0,.4,.23,.49)):b(Fs,0,-1.22,0,.49,.18),b(hr,0,-1,0,.54,.17,.43),b(Fs,0,-.49,0,.37,.96,.24),b(rn,0,-.06,0,.2,.27,.53),b(hr,0,.084,0,.52,.08);for(let S of[-1,1])A(rn,S*.42,.27,0,.094,.24)}));let R=bi(E,new Kt(new Ie(.37),new Xn({color:C,flatShading:!0})),0,.6,0);R.scale.y=1.29;let _=Mh(E,c,0,.6,.21,3.4,C);h.push({crystal:R,shine:_,bit:M,tone:C})}for(let M of[-1,1]){let y=g("side",M*14,-1,-M*Xi/2);for(let C of[-8,-2,4])bi(y,a.clone(),C*M,0,5.04,0),bi(y,o.clone(),C*M,5.58,5.06),Mh(y,c,C*M,5.58,5.06,2.5);for(let C of[-11,-5,1,7]){let E=bi(i,r.clone(),M*8.95,0,C);d.push(E),t.push({x:E.position.x,z:C,r:1.25})}}let u=Ud(i,ha(30,30,16,(M,y)=>{Ae(M,Yr,-15,0,30,30);for(let C=0;C<700;C++)Ae(M,as,y()*30-15,y()*30,.085,.065)}),30,30,0,13.95,0);u.rotation.x=Xi/2;let v=cv(i,c),w=new $;return(M,y,C=n)=>{y.getWorldDirection(w);let E=y.position;for(let{panel:R,dx:_,dz:b}of p)R.visible=(E.x-R.position.x)*_+(E.z-R.position.z)*b>1.42;for(let R of d){let _=R.position.x-E.x,b=R.position.z-E.z,A=_*w.x+b*w.z,S=Math.abs(_*w.z-b*w.x);R.visible=A>0&&(S>1.45||A>11.3)}v.position.x=Wi(M*.27)*.65,v.position.y=Wi(M*.49)*.43,v.position.z=qr(M*.27)*.72,v.material.opacity=.83+.16*Wi(M*1.54);for(let{crystal:R,shine:_,bit:b,tone:A}of h){let S=C.charter&b,L=M*1.72+b;R.rotation.y=M*.79,R.position.y=.69+Wi(L)*.075,R.material.emissive.setHex(S?A:0),R.material.emissiveIntensity=.76+.18*qr(L),_.material.opacity=S?.88+.08*Wi(L):.08}}}var Fc=[{name:"\u53E4\u62F1\u53F0",x:34,y:51,foe:0,bit:1},{name:"\u98DE\u6CC9\u53F0",x:62.5,y:59,foe:1,bit:2},{name:"\u96EA\u677E\u53F0",x:44,y:41,foe:2,bit:4}];var wh=(i,t)=>!!(i.daily.fires&t.bit),O1=(i,t)=>!!(i.beacons&t.bit);function z1(i,t){let{from:e,to:n}=i,s=Math.max(0,Math.min(1,((t-i.time)/(i.at-i.time)-.3)/.7));return{x:e.x+(n.x-e.x)*s,z:e.z+(n.z-e.z)*s,y:1.56-.66*s+4.76*s*(1-s)}}var Th=[-.51,2.31];var lv=[3.22,6.52,9.43,12.61,15.18,17.96];var SS=lv.length;var k1=(i,t)=>Math.abs(i.pos-Th[t])<=.57,V1=i=>i.waves[i.resolved];var{PI:qi,sin:Yi,cos:$r}=Math,G1=3154488,Ch=16772548,Jr=4795753,Ah=9132220,fv=1608069,Bc=16759882,ur=5897192,Eh=16767316,Oc=16732779;function Fd(i){let t=new ne,e=i("twilight-owl",({add:s,oval:r,cone:o})=>{r(Jr,0,-.08,0,.355,.435,.32),r(Ch,0,-.106,.116,.29,.354,.25);for(let a=-2;a<=2;a++){let l=a*.09;r(a%2?Ah:Jr,l,-.42,-.14,.067,.235,.077,.76,0,a*.18),r(16764827,l,-.2+Math.abs(l)*.35,.347-.27*Math.abs(l),.038,.078,.018,0,0,a*.2)}r(Jr,0,.155,0,.482,.384,.414);for(let a of[-1,1]){for(let l=0;l<3;l++)r(l===1?Ah:Jr,(.309+l*.04)*a,.41-l*.067,0,.092,.268-.034*l,.095,-.23,0,-(.5+.28*l)*a);r(16755820,a*.176,.153,.32,.229,.207,.126),r(Ch,a*.17,.169,.342,.208,.189,.124),r(G1,a*.159,.15,.414,.14,.148,.069),r(16750624,a*.159,.149,.46,.099,.115,.035),r(G1,a*.154,.158,.481,.064,.081,.032),r(16777215,a*.15+.032,.2,.513,.027,.03,.013),r(Jr,a*.194,.307,.428,.262,.046,.041,0,0,.43*a),r(Bc,a*.195,.35,.425,.225,.021,.02,0,0,.43*a);for(let l=0;l<3;l++)r(Bc,a*(.094+l*.055),-.457,.151,.036,.052,.069)}o(Bc,0,.027,.471,.069,.154,qi+.46),s(new Ie(.091).scale(.72,1.21,.38),ur,0,.409,.353),r(fv,0,-.129,.071,.401,.084,.318),s(new Ie(.087),Bc,0,-.148,.39)});t.add(e);let n=[];for(let s of[-1,1]){let r=new ne,o=new ne;r.position.set(s*.26,.025,0),o.position.set(s*.413,.108,0),r.add(i("plume-inner"+s,({oval:a})=>{for(let l=0;l<4;l++)a(l%2?Ah:Jr,s*(.173+.082*l),-.033+.026*l,-.055,.096,.219,.134,0,0,s*(-.12-.1*l));a(6307217,s*.22,.097,0,.33,.146,.137,0,0,.2*s),a(Bc,s*.298,.116,.128,.15,.023,.026,0,0,.2*s)})),o.add(i("plume-outer"+s,({oval:a})=>{for(let l=0;l<5;l++){let c=(.58-.18*l)*s,f=s*(.105+.046*l),p=-.133+l*.063,d=.235+l*.041;a(l%2?Ah:Jr,f,p,-.056,.089,d,.084,0,0,c-qi/2*s),a(l%2?16353424:16573362,f+d*$r(c)*.77*s,p+d*Yi(c)*s*.77,-.004,.045,.068,.045,0,0,c-qi/2*s)}})),r.add(o),t.add(r),n.push({arm:r,tip:o,s})}return{bird:t,flap(s,r){t.rotation.set(.14+.067*Yi(s*9),-.15+.23*$r(s*1.76),.084*Yi(s*4)+r);for(let{arm:o,tip:a,s:l}of n)o.rotation.z=l*(.13+.57*Yi(s*8.2)),a.rotation.z=l*(.04+.53*Yi(s*8.2-1.15)),a.rotation.y=l*(-.23+.23*$r(s*8.2))}}}function H1(i,t,e){let n=new ne,s=Fd(t),r=new Ie(1),o=new ae;function a(R,_=1){return new xe({color:R,transparent:!0,opacity:_,side:he,depthWrite:!1})}let l=()=>new dn(new an({map:e,transparent:!0,blending:mn,depthWrite:!1})),c=new Kt(r,a(16776164)),f=l(),p=new Ge(r,a(Oc),12),d=new Ge(r,a(Eh),21);p.frustumCulled=d.frustumCulled=!1;let h=new ne,x=new Kt(new We(.413,.018,6,42),a(ur)),g=new Kt(new We(.514,.045,6,54),a(Ch)),m=new Kt(new Ar(.5,36),a(ur,.19)),u=l(),v=new Kt(new Wn(.344,.405,32),a(ur,.82));v.rotation.x=-qi/2,h.add(x,g,m,u);for(let R=0;R<8;R++){let _=R*qi/4,b=new Kt(r,x.material);b.position.set(.517*Yi(_),.517*$r(_),0),b.scale.set(.049,R%2?.088:.145,.053),b.rotation.z=-_,h.add(b)}let w=new Kt(new We(.91,.046,6,44,qi*1.11),a(Ch)),M=l(),y=new Kt(new He(5.56,1.8),a(4071222,.69));y.rotation.x=-qi/2,y.position.set(.09,.021,Ke.cart),y.material.map=e;let C=y.clone();C.position.x=2.27,C.scale.x=.43,n.add(s.bird,M,c,f,p,h,v,w,d,y,C),n.visible=!1,n.traverse(R=>{R.castShadow=!1,R.raycast=()=>{}}),i.add(n);function E(R,_){if(n.visible=!!R,!R)return;let b=R.pose,{owl:A,flight:S,impact:L,rebound:U}=b,I=V1(R),T=R.last;n.position.set(b.cart,Ke.y,Ke.z),s.bird.position.set(A.x,A.y,A.z);let D=U?Yi(qi*Math.min(1,Math.max(0,(R.age-T.at-.34)*2.31))):0;s.flap(_,D*1.35),M.position.set(A.x,A.y-.39,A.z+.39),M.material.color.setHex(U?ur:Oc),M.scale.setScalar(R.ready&&b.u<.61?b.u*1.78:0);let B=b.glow?Eh:U?ur:Oc;if(c.visible=f.visible=p.visible=b.showShard,b.showShard){c.position.copy(b.shard),c.scale.set(.099,.236,.114),c.rotation.y=_*7,f.material.color.setHex(B),f.position.copy(b.shard),f.scale.setScalar(1.12),p.material.color.setHex(B);for(let O=0;O<12;O++){let H=Math.max(0,Math.min(1,S+(U?1:-1)*O*.034)),j=.102*(1-O/12);o.makeScale(j,j*1.28,j),o.setPosition(A.x+(b.aim-A.x)*H+j*.44*Yi(_*22+O),A.y-.38-.66*H+.36*Yi(H*qi),A.z+(.88-A.z)*H),p.setMatrixAt(O,o)}p.instanceMatrix.needsUpdate=!0}if(v.visible=R.target!==null,v.position.set(R.pos,.035,Ke.feet),h.visible=R.ready&&!!I&&R.age>=I.begin,h.visible){let O=b.glow?Eh:k1(R,I.post)?ur:Oc;h.position.set(Th[I.post],2.417,.79),h.scale.setScalar(.75),h.rotation.z=-_*1.25,h.rotation.x=-.56,x.material.color.setHex(O),m.material.color.setHex(O),g.material.color.setHex(O),g.scale.setScalar(1.41-.68*b.u),u.scale.setScalar(b.glow?1.87:1.32),u.material.opacity=b.glow?.76:.35,u.material.color.setHex(O)}if(w.visible=b.swing!==null,w.visible&&(w.position.set(R.pos+.15*b.side,1.27,.97),w.rotation.set(-.45,.27,(1.42-b.swing*qi)*b.side),w.material.opacity=Yi(b.swing*qi)),d.visible=L<1,d.visible){d.material.color.setHex(T.counter?Eh:T.block?ur:Oc),d.material.opacity=1-L*L;for(let O=0;O<21;O++){let H=O*2.4+_*.66,j=(1-L)*(.04+.066*(O%3)/2),ht=(.29+Math.sqrt(L)*(.55+.43*$r(O)))*(T.counter?1.4:1);o.makeScale(j,j*1.86,j),o.setPosition(Th[T.post]+$r(H)*ht,2.39+Yi(H)*ht-.51*L*L,.92+.28*$r(O*22)),d.setMatrixAt(O,o)}d.instanceMatrix.needsUpdate=!0}}return{tick:E}}var Zi=16102733,W1=12153655,Ti=8865593,jr=4860723,hv=2308699,X1=1409924,Rh=16772036,uv=12399679,Bd=13081988,zc=[-1,1];function Ih(i,t,e,n=!1){let s=new ne,r=Cs("cottage");r.scale.setScalar(.944),r.position.x=-.55;let o=t("relay-pier",({box:h,oval:x,add:g})=>{h(Ti,0,-.263,0,7.4,.3,5.56);for(let m=0;m<24;m++)h(m%2?14920043:16764559,-3.57+m*.31,-.063,0,.302,.125,5.77);for(let m of zc){for(let u of[-3.51,-1.92,-.32,1.24,3.49]){h(Bd,u,-1.99,m*2.6,.52,3.68,.49),h(8873335,u,-.63,m*2.6,.65,.25,.62);for(let v of zc)h(jr,u+.33*v,-.878,m*2.6,.17,1.18,.17,-v*.68)}for(let u=0;u<=6;u++)h(Ti,3.56*m,.406,u*.84-2.6,.146,.913,.146),x(Zi,3.56*m,.892,u*.84-2.6,.108,.1,.108);for(let u of[.35,.755])h(Ti,3.565*m,u,0,.112,.096,5.7)}for(let m=0;m<5;m++)h(Ti,1.57+.24*m,-.052,3.48,.234,.1,1.31);for(let m=0;m<=3;m++){let u=-3.42+m*1.39;if(h(Ti,u,.41,2.79,.135,.823,.137),x(Zi,u,.865,2.79,.116,.107,.116),m<3)for(let v of[.31,.72])h(Ti,u+.695,v,2.79,1.39,.102,.102)}for(let m=0;m<3;m++){let u=-2.58+m*.67,v=m===1?.605:0;h(13338179,u,v+.312,2.19,.628,.617,.611);for(let w of zc)h(Zi,u+w*.19,v+.32,2.19,.054,.648,.631),h(Ti,u,v+.317+w*.278,2.52,.619,.07,.05)}h(jr,1.243,1.12,2.38,.14,2.25,.136),h(Ti,.913,2.13,2.38,.94,.112,.144),h(X1,.738,1.65,2.39,.527,.827,.082),g(new Ie(.211).scale(.8,1.26,.38),Zi,.738,1.675,2.46)}),a=t("relay-stable",({add:h,box:x,oval:g})=>{for(let u of zc)for(let v of[-.93,1.17])x(Ti,2.37+u*.79,.935,v,.147,1.87,.14),x(Bd,2.37+u*.79,.16,v,.246,.32,.242);x(jr,2.37,1.85,.1,1.85,.13,2.41);for(let u=0;u<9;u++){let v=u%2?Rh:X1,w=2.37-.9+.225*u;h(new Fe(.227,.113,2.96),v,w,2.054,.07,.23),g(v,w,1.711,1.5,.116,.186,.091)}for(let u=0;u<4;u++)x(u%2?12284995:Ti,2.37,.14+u*.159,1.18,1.57,.153,.094);x(Zi,2.37,.754,1.18,1.64,.056,.147),g(12284480,2.37,.84,.624,.374,.459,.548)}),l=t("stable-pony",({oval:h})=>{h(13994053,0,.14,.18,.293,.376,.266,.43),h(Rh,0,-.038,.424,.273,.179,.192),h(jr,0,.476,.101,.146,.109,.245),h(Rh,0,.259,.442,.051,.155,.021);for(let x of zc)h(Ti,.165*x,.458,.085,.062,.187,.068,0,0,-.29*x),h(jr,.187*x,.244,.355,.047,.056,.031),h(Rh,.186*x,.264,.388,.014,.017,.008),h(jr,.127*x,-.035,.593,.026,.029,.017)});l.position.set(2.37,1.11,.8);let c=t("relay-spire",({box:h,add:x,oval:g})=>{let m=(u,v,w,M,y)=>x(new we(w,M,y,8),u,-2.78,v,-.54,0,Math.PI/8);m(Bd,1.61,.67,.8,3.22);for(let u of[.28,1.78,3.07,3.31,4.42])m(u===3.31?Zi:jr,u,.82,.82,.142);for(let u=0;u<8;u++){let v=u*Math.PI/4+Math.PI/8,w=-2.78+Math.sin(v)*.673,M=-.54+Math.cos(v)*.673;h(Ti,w,3.853,M,.091,1.13,.091)}m(2648961,4.827,.474,1.052,.785),m(hv,5.737,.051,.482,1.117),m(Zi,6.38,.068,.062,.55),g(Zi,-2.78,6.72,-.54,.098,.111,.098),h(uv,-2.38,6.406,-.54,.76,.364,.051),h(Zi,-2.446,6.415,-.51,.169,.169,.043,.785)}),f=t("relay-bell",({add:h,oval:x})=>{h(new we(.219,.385,.57,12),Zi,0,-.471,0),h(new we(.397,.457,.089,12),W1,0,-.795,0),x(Zi,0,-.213,0,.23,.18,.227),x(W1,0,-.885,0,.108,.111,.1)});f.position.set(-2.78,4.391,-.54),n||s.position.set(-3.85,Ke.y,-23.68),s.add(r,o,a,l,c,f),o.visible=!n;let p=new Ge(new tc(1,0),new xe({color:16768987,transparent:!0,opacity:.195,depthWrite:!1}),9),d=new ae;return p.frustumCulled=!1,s.add(p),s.traverse(h=>{h.layers.enable(1),e&&(h.castShadow=!1)}),i.add(s),(h,x)=>{if(s.visible=h>0,!!s.visible){a.visible=l.visible=h>=2,l.rotation.set(.1+.083*Math.sin(x*2.45),-.32+.22*Math.sin(x*.94),.04*Math.cos(x)),c.visible=f.visible=h>=3,f.rotation.z=.37*Math.sin(x*3.56);for(let g=0;g<p.count;g++){let m=(.21*x+g/9)%1,u=.264*Math.sin(Math.PI*m)**.66;d.makeScale(u*1.33,u,u),d.setPosition(.56+m*m*1.26+.147*m*Math.sin(x*1.63+g),3.69+m*2.89,-.31-.39*m),p.setMatrixAt(g,d)}p.instanceMatrix.needsUpdate=!0}}}var{sin:Kn,cos:Bs,PI:ua}=Math,Ph=16759894,Od=12022844,q1=2700362,dv=1275008,Lh=()=>{},Y1=i=>Math.min(1,Math.max(0,i));function pv(){let i=document.createElement("canvas");i.width=i.height=96;let t=i.getContext("2d"),e=t.createRadialGradient(48,48,0,48,48,48);for(let[n,s]of[[0,1],[.18,.56],[.5,.17],[1,0]])e.addColorStop(n,"rgba(255,255,255,"+s+")");return t.fillStyle=e,t.fillRect(0,0,96,96),new pn(i)}function Z1(i){let t=new ue,e=13,n=[],s=[],r=[],o=(i?[16759841,16774266,16776930,16767282,16747809]:[13184805,16667425,16748583,16734755,16730393]).map(d=>new qt(d));for(let d=0;d<5;d++)for(let h=0;h<e;h++){s.push(0,0,0),r.push(...o[d].toArray());let x=h+d*e,g=(h+1)%e+d*e;d&&n.push(x-e,g-e,x,g-e,g,x)}t.setAttribute("position",new Zt(s,3)),t.setAttribute("color",new Zt(r,3)),t.setIndex(n);let a=new Kt(t,new xe({side:he,vertexColors:!0,transparent:!i,opacity:i?1:.52,depthWrite:i}));a.raycast=Lh,a.frustumCulled=!1;let l=[.39,.465,.32,.195,0],c=[0,.26,.59,.83,1.36],f=t.attributes.position;function p(d,h){let x=(i?.78:1)*h,g=i?.76:1;for(let m=0;m<5;m++)for(let u=0;u<e;u++){let v=2*ua*u/e,w=l[m]*g*(1+.14*Kn(v*4-m*.57+d*4)),M=m*m/16,y=m===3?.3*Kn(4*v+d*6):m===2?.12*Bs(3*v+d*7):0;f.setXYZ(m*e+u,w*Bs(v)+M*(.145+.185*Kn(d*4-m)),(c[m]+y)*x,w*Kn(v)+M*.176*Bs(d*6))}f.needsUpdate=!0}return{m:a,move:p}}function J1(i,t){return i("valley-post-"+t,({add:e,box:n,cone:s})=>{let r=(o,a,l,c,f=c)=>e(new we(c,f,l,8),o,0,a,0,0,ua/8);r(7431286,.088,.19,.87,.93),r(14795418,.228,.13,.8,.84),r(7697799,.36,.16,.69,.72),r(12688250,.51,.15,.64,.68),r(6379884,.71,.26,.55,.58);for(let o=0;o<8;o++){let a=o*ua/4,l=Kn(a),c=Bs(a),f=t?.91:.79+.078*Kn(27*a);e(new Fe(.334,.91,.19),o%2?13285277:14797740,.45*l,f,.45*c,0,a),t?(e(new Fe(.256,.65,.04),dv,.56*l,1.038,.56*c,0,a),e(new Ie(.12).scale(.78,1.44,.47),Ph,.59*l,.98,.59*c,0,a),e(new Fe(.054,.91,.058),Od,.594*Kn(a+.34),.914,.594*Bs(a+.34),0,a+.34)):e(new Ms(.159,0),o%2?6586956:8816505,.66*l,.385,.66*c,a)}if(t){r(Od,.622,.07,.64),r(q1,1.39,.19,.68,.6),r(Ph,1.54,.112,.7),r(q1,1.73,.32,.836,.55),r(Ph,1.92,.082,.87),r(3153707,1.973,.043,.752);for(let o=0;o<8;o++){let a=ua*o/4,l=Kn(a),c=Bs(a);s(Od,.76*l,2.038,.76*c,.113,.4),e(new Ie(.063),Ph,.76*l,2.238,.76*c),e(new we(.08,.089,1.1,6),6897209,0,2.017,.04,ua*.49,a)}}else r(9339004,1.22,.14,.5),n(5585717,0,1.39,0,.25,.23,1.24,.18),n(9667966,.16,1.37,0,.79,.27,.42,-.19),n(6901833,-.16,1.53,.1,.24,.21,.85,.11)})}function $1(i,t,e,n){let s=pv(),r={map:s,blending:mn,transparent:!0,depthWrite:!1},o=new an({...r,color:16745784}),a=new xe({...r,color:16751168}),l=new He(7.6,7.6),c=new Ie(1),f=new xe({color:16766576}),p=new ae,d=Fc.map((S,L)=>{let U=new ne,I=new ne,T=J1(t,!1),D=J1(t,!0);U.add(T,D,I);let B=new dn(o.clone());B.position.y=2.55,B.raycast=Lh;let O=new Kt(l,a.clone());O.rotation.x=-ua/2,O.position.y=.064,O.raycast=Lh;let H=new Ge(c,f,25);H.raycast=Lh,H.frustumCulled=!1;let j=Z1(!0),ht=Z1(!1);j.m.position.y=ht.m.position.y=2.04,I.add(B,O,j.m,ht.m,H);function st(et,ct,it){if(!I.visible)return;let F=et+49*L,Y=Math.exp(-3*Math.max(0,it)),J=1+.086*Kn(F*8)+.07*Kn(F*13.5)+Y*.85;B.material.opacity=.62+.16*ct,B.scale.setScalar(3.63*J),O.material.opacity=(.32+.39*ct)*J,j.move(F,J),ht.move(F+.074,J);for(let X=0;X<25;X++){let at=(F*(.52+.17*Kn(X))+X*.613)%1,St=X*4.1+2*at,z=(.28+.13*Bs(X*6.1)+.36*at)*(1+2*Y),At=.036*(1-.71*at);p.makeScale(At,At*1.84,At),p.setPosition(z*Kn(St)+.27*at,2.14+2.78*at,z*Bs(St)),H.setMatrixAt(X,p)}H.instanceMatrix.needsUpdate=!0}return{root:U,broken:T,built:D,warm:I,animate:st}}),h=new tr(16755793,0,6.65,1.45),x=new ne,g=na("guard"),m=e.clone();m.position.y=.043,g.root.add(m),n&&g.root.traverse(S=>S.castShadow=!1);let u=new ne,v=new Ge(c,new xe({color:6158572}),17);v.frustumCulled=!1;let w=new dn(new an({...r,color:7471103})),M=new Kt(c,new xe({color:16776148}));u.add(v,w,M),x.add(g.root,u),x.visible=h.visible=!1,i.add(x,h);let y=-1,C=-10,E=null,R,_;function b(S,L){let U=d[L],I=Fc[L];return U.built.visible=O1(S,I),U.broken.visible=!U.built.visible,U.warm.visible=wh(S,I),U.root}function A(S,L,U,I,T,D){let B=S.scene==="forest",O=B?D?.ride:null;if(O&&(R??=H1(i,t,s)),B&&S.relay&&(_??=Ih(i,t,n)),_?.(B?S.relay:0,U),R?.tick(O,U),E&&(E.row.visible=!1),x.visible=B&&!!(L?.escort||O),h.visible=!1,!B)return;if(S.daily.fires===7&&!D?.relay&&(E??=h1(i,t,s,n),E.move(D?.convoy?U-D.start+2.39:U,S.daily.convoy??"yard",O)),(D?.relay||O)&&(h.visible=!0,h.position.set(O?O.pose.cart+.75:-4.01,5.47,O?Ke.z+2.11:-20.42),h.intensity=3.22+5.1*I),O){u.visible=!1,g.root.position.set(O.pose.cart-1.83,Ke.y,Ke.z+.04),g.root.rotation.y=1.23,g.animate(U,O.ready,!O.ready,O.last?.counter?1-O.pose.impact:0);return}let H=64;for(let[F,Y]of d.entries()){if(!Y.root.parent||!Y.warm.visible)continue;Y.animate(U,I,y===F?U-C:100);let J=Y.root.position.distanceToSquared(T);!D?.relay&&J<H&&(H=J,h.position.copy(Y.root.position),h.position.y=2.68,h.intensity=5.4+6.22*I+.82*Kn(U*11),h.visible=!0)}if(!x.visible)return;let j=L.escort,{x:ht,z:st}=zi(j),et=L.battle?.arrow;g.root.position.set(ht,rh("forest",{x:ht,z:st}),st);let ct=j.heading-g.root.rotation.y;g.root.rotation.y+=Math.atan2(Kn(ct),Bs(ct))*(et?.87:.36);let it=et?Math.min(Y1((U-et.time)*6),Y1((et.at-U)*3.6)):0;if(g.animate(U,j.walking,U-C<1.7&&!j.walking&&!L.battle,it),u.visible=!!et,!!et){for(let F=16;F>=0;F--){let Y=z1(et,U-F*.019),J=.106*(1-F/18);p.makeScale(J,J,J),p.setPosition(Y.x,Y.y,Y.z),v.setMatrixAt(F,p),F||w.position.set(Y.x,Y.y,Y.z)}v.instanceMatrix.needsUpdate=!0,M.position.copy(w.position),M.rotation.y=U*8,M.scale.set(.14,.25,.14),w.scale.setScalar(1.4+it*.53)}}return{place:b,tick:A,ignite(S,L){y=S,C=L},get wagon(){return E?.row.visible?E.row.children[0]:null}}}var j1=ns("lake"),Os={x:j1.x-3.46,z:j1.end+1.63},Dh=$o+2.01-Os.x,Uh=-44.3-Os.z,K1=Math.hypot(Dh,Uh),Nh=Math.atan2(Dh,Uh),mv=3.08;var zd=i=>Math.min(i.post?.trips||0,3);function Fh(i,t=0){let e=t*mv*Math.max(0,Math.min(1,i*7,(1-i)*7));return{x:Os.x+i*Dh-e*Uh/K1,z:Os.z+i*Uh+e*Dh/K1}}var Q1={name:"\u66AE\u7FBD\u67AD",hp:144,atk:15,xp:32,reward:{berry:1,coin:18}};var tm=i=>Math.min(3,i.eastTrades||0);var{PI:gv,sin:Ji,cos:nm}=Math,Bh=16773326,em=1473409,da=16758596,kc=13055046,Vc=11888178,pa=6041650,Gc=i=>Math.min(1,Math.max(0,i)),dr=i=>Gc(i)**2*(3-2*Gc(i));function im(i,t){let e=new ne,n=Ih(e,i,t,!0);e.scale.setScalar(1.22),e.add(i("letters-counter",({box:l,oval:c,add:f})=>{for(let p of[-2.46,.79])l(Vc,p,.94,1.81,.108,1.89,.108),l(da,p,1.73,1.8,.167,.13,.17),c(da,p,1.94,1.8,.104,.163,.104);for(let p=0;p<13;p++){let d=-2.46+p*.27,h=p%2?Bh:em;f(new Fe(.272,.071,1.09),h,d,2.038,1.421,.376),c(h,d,1.821,1.917,.136,.164,.065)}l(Vc,-.78,.364,1.868,2.06,.709,.57),l(pa,-.78,.737,1.868,2.16,.089,.633);for(let p=0;p<8;p++)l(p%2?Bh:16767891,-1.42,.812+p*.046,1.858,.413,.041,.312,p%2?.026:-.026);l(kc,.64,.606,1.916,.562,1.212,.427),l(pa,.64,1.26,1.916,.668,.144,.54),l(da,.64,1.04,2.138,.426,.122,.046),l(pa,.64,1.04,2.172,.359,.058,.027),l(Bh,.64,.676,2.159,.344,.258,.045),c(kc,.64,.676,2.193,.063,.069,.03);for(let p=0;p<3;p++){let d=-3.12+.63*p;l(Vc,d,.32,1.61,.61,.63,.69);for(let h of[-1,1])l(pa,d+h*.196,.325,1.61,.059,.642,.709);for(let h=0;h<7;h++)c(p===0?kc:p===1?da:9223755,d+.171*nm(h*2.4),.661+.037*h,1.63+.17*Ji(h*2.4),.103,.099,.105)}}));let s=Cs("mill");s.scale.setScalar(1.36),s.rotation.y=-.3;let r=[];for(let l=0;l<3;l++){let c=i("bank-trade-flag-"+l,({box:f,oval:p})=>{f(pa,0,1.29,0,.083,2.58,.083),f(Vc,.345,2.38,0,.985,.074,.089),p(da,0,2.61,0,.099,.127,.099);let d=[em,kc,4087722][l];f(d,.408,1.99,0,.596,.818,.058),f(d,.408,1.586,0,.415,.415,.056,.785);for(let h of[-1,1])f(da,.409,1.957,.033*h,.236,.236,.022,.785)});c.position.set(-2.8+l*.61,0,1.97),c.scale.setScalar(.86),s.add(c),r.push(c)}let o=Fd(i),a=new ne;return a.add(o.bird),o.bird.add(i("missing-postbag",({box:l,oval:c})=>{l(pa,.065,-.237,.388,.55,.049,.043,-.43),l(Vc,.27,-.326,.37,.41,.267,.104,-.12),l(Bh,.28,-.287,.433,.322,.177,.037,-.12),c(kc,.28,-.293,.465,.046,.042,.015)})),t&&a.traverse(l=>l.castShadow=!1),{lodge:e,windmill:s,foe:a,animate(l,c,f){n(l.relay,c);for(let[d,h]of r.entries())h.visible=tm(l)>d;let p=f&&f.pitch<0?Math.min(1,-f.pitch*5):0;o.flap(c,0),o.bird.position.y=1.35+.113*Ji(4*c)-.73*p}}}var kd=ih.windmill.step,xv=gc(kd.x)+1.29,Gd=i=>dr(i/.85)*(1-dr((i-1.13)/.92));function Vd(i){let t=Gc((i-.84)/8),e=Ji(t*gv);return{x:kd.x-.41-10.6*t-3.5*e+.91*e*Ji(10*t),y:xv+.32*Gd(i)+5.71*t+2.8*e+.66*Ji(t*13),z:kd.z-.32-39*t}}function sm(i,t){let e=dr((t-1)/6.7),n=dr((t-5.2)/4.3),s=Vd(t);return i.position.set(10.13-8.19*e,5.19+3.5*e,2.32-21*e),i.lookAt(s.x-.65*(1-e),s.y+.38+1.36*e-3.25*n,s.z-1.15),49+19*Gc(1.21-i.aspect)}function rm(i){let t=new ue;t.setAttribute("position",new Zt([0,0,-.6,.764,.15,.31,.12,-.04,.14,0,-.213,.35],3)),t.setIndex([0,1,2,0,2,3]),t.addGroup(0,3,0),t.addGroup(3,3,1);let e=c=>new xe({color:c,side:he,fog:!1}),n=e(16750933),s=e(16776148),r=new ne,o=new ne;for(let c of[-1,1]){let f=new Kt(t,[s,n]);f.scale.x=c,o.add(f)}let a=new Ge(new Ie(1),e(16769675),49);a.frustumCulled=!1;let l=new ae;return r.visible=!1,r.add(a,o),i.add(r),c=>{if(r.visible=c!=null,!r.visible)return;let f=Vd(c),p=Gc((c-.84)/8);o.position.set(f.x,f.y,f.z),o.scale.setScalar((.28+dr((c-.8)*1.12)*1.13)*(1-dr((c-8.11)/.73))),o.rotation.set(.34+.21*Ji(c*3),.32+.31*Ji(c*1.71),.43*Ji(c*1.6));for(let d of o.children)d.rotation.z=d.scale.x*(.07+.23*Ji(c*7+p));for(let d=0;d<a.count;d++){let h=d/46,x=Vd(c-h*1.43),g=(.048+.041*Ji(c*4+d*7))*(1-h*.86)*dr(c-1)*(1-dr(c-h-7.8));l.makeScale(g,1.73*g,g),l.setPosition(x.x+h*Ji(d*1.6)*.63,x.y+.58*h*nm(d*4+c),x.z+.13),a.setMatrixAt(d,l)}a.instanceMatrix.needsUpdate=!0}}var $i=15376960,cs=16768640,zs=7354918,om=3097170,yv=14862500,_v=Math.PI*2;function am(i,t){let e=_i.clamp((1.2-i.aspect)/.74,0,1);if(t.lens){i.position.set(-13.65,6.92,-3.64);let s=t.lens===2;return s?i.lookAt($o,4,-53):i.lookAt(24,6.58,-46),(s?22:25)+e*(s?19:23)}let n=.14+.358*e;return i.position.set(-12.98-7.62*e,8.25+.27*e,10.6),i.lookAt(i.position.x+Math.sin(n)*25,i.position.y-1.68-1.12*e,10.6-Math.cos(n)*25),54+e*9}function cm(i,t){let e=new ne,n=t("wind-house-"+i,({add:f,box:p,oval:d,cone:h})=>{for(let x=0;x<3;x++)p(x===2?15191979:x===1?11968907:8878705,0,.073+x*.15,0,3.66-x*.29,.16,2.83-x*.37);for(let x of[-1,1]){let g=x*1.19;for(let m of[-.61,.61]){let u=i?2.66:1.04+.42*x+m*.53;p(12028775,g,.56,m,.6,.24,.6),p(om,g,.72,m,.52,.115,.52);for(let v=0;v<Math.round(u/.34);v++){let w=v%2?.412:.438;p([yv,16771257,15519139][v%3],g,.94+.333*v,m,w,.326,w)}if(!i){p(8030800,g,.79+Math.round(u/.34)*.333,m,.49,.1,.5,-.08);for(let v=0;v<4;v++)d(v%2?10007873:6652996,g+.11*v-.19,.75+Math.round(u/.34)*.333-.037*v,m+.19,.119,.159,.087);continue}p(zs,g,2.15,m,.464,2.71,.464),p(15386256,g,2.17,m,.47,2.47,.49);for(let v of[.91,2.77,3.13,3.39])p(zs,g,v,m,.54,.113,.54),p($i,g,v+.069,m,.55,.031,.55);p(om,g,2.01,m,.31,1.23,.514),p(1275780,g,2.01,m,.259,1.18,.52),p($i,g,2.07,m,.22,.22,.54,Math.PI/4),p(cs,g,2.07,m,.12,.12,.55,Math.PI/4);for(let v of[-.34,.34])d(cs,g,2.07+v,m,.033,.135,.28);p(zs,g*.74,3.06,m,.17,1.08,.217,x*.73),p(zs,g,3.53,m,1.06,.22,.25),p($i,g,3.64,m,1.13,.058,.27)}if(i){p(zs,g,3.51,0,.55,.22,2.73),p(zs,g*.56,3.65,0,1.4,.26,.35);for(let m of[-1.2,1.2])d(cs,1.56*x,3.65,m,.081,.15,.081),p($i,1.56*x,3.43,m,.021,.4,.021),h(15305021,1.56*x,3.21,m,.102,.23),d(cs,1.56*x,3.06,m,.049,.064,.049)}}if(!i){p(zs,-.23,.65,0,2.37,.28,.4,-.14),p(9659459,.91,1.01,.13,.26,1.43,.3,-.65);for(let x of[-1,1])p(11309164,.57*x,.56,.82,.53,.24,.36,x*.16);f(new We(.23,.062,8,20),$i,-.17,1.05,0);return}p(zs,0,3.78,0,3.82,.24,2.91),p($i,0,3.93,0,3.98,.095,3.02);for(let x=0;x<7;x++){let g=2.1*(1-x/7)**1.48+.11,m=2.1*(1-(x+1)/7)**1.48+.11,u=new we(m*1.414,g*1.414,.325,4,1,!1,Math.PI/4).scale(1,1,.755);f(u,[2179431,1532298,2260384,3380903,2459545,3836329,2193032][x],0,4.133+x*.282,0);for(let v of[-1,1])for(let w of[-1,1]){let M=new $(v*g,3.98+x*.282,w*.755*g),y=new $(v*m,4.29+x*.282,w*.755*m),C=M.clone().lerp(y,.5),E=new _n().setFromUnitVectors(new $(0,1,0),y.clone().sub(M).normalize());f(new we(.04,.047,M.distanceTo(y)+.03,6).applyQuaternion(E),$i,C.x,C.y,C.z)}}h($i,0,6.33,0,.16,.77),d(cs,0,6.53,0,.11,.13,.11),f(new We(.206,.037,7,24),$i,0,6.86,0),d(cs,0,6.89,0,.056,.347,.054),d(cs,0,6.89,0,.27,.04,.044),p($i,0,3.78,1.51,.411,.411,.17,Math.PI/4),p(4571325,0,3.78,1.61,.252,.252,.085,Math.PI/4)});e.add(n);let s=new ne;s.position.y=i?3.5:1.02,i||(s.position.x=-.23);let r=t("wind-bronze-"+i,({add:f,oval:p})=>{let d=i?15770928:6717297,h=[[.032,-.12],[.26,-.19],[.43,-.35],[.458,-.6],[.49,-.95],[.54,-1.16],[.661,-1.32],[.661,-1.39],[.573,-1.39],[.444,-1.19],[.367,-.38],[0,-.23]];f(new Er(h.map(x=>new Yt(...x)),32),d,0,0,0);for(let[x,g]of[[.456,-.46],[.498,-.95],[.535,-1.12],[.65,-1.36]])f(new We(x,.032,6,28),i?cs:12228950,0,g,0,Math.PI/2);if(i)for(let x=0;x<12;x++){let g=_v*x/12;p(x%2?cs:9063715,.479*Math.sin(g),-.719,.479*Math.cos(g),.068,x%2?.129:.164,.066)}f(new We(.146,.049,8,16),d,0,-.12,0)});if(i||(r.position.y=.13,r.rotation.z=1.37,r.scale.setScalar(.83)),s.add(r),e.add(s),!i)return{root:e};let o=t("wind-tongue",({box:f,oval:p})=>{f(zs,0,-.85,0,.047,1.5,.047),p(8993047,0,-1.46,0,.14,.171,.149),f($i,0,-1.82,0,.036,.57,.036),p(cs,0,-2.08,0,.103,.112,.104);for(let d of[-1,1])f(14370605,.076*d,-2.328,0,.093,.408,.039,d*.26)});s.add(o);let a=t("wind-glint",({oval:f})=>{f(16771956,0,0,0,.037,.135,.034),f(16774592,0,0,0,.116,.034,.034)}),l=Array.from({length:24},()=>{let f=a.clone();return f.castShadow=!1,f.raycast=()=>{},e.add(f),f});function c(f,p){let d=Math.sin(f*1.85)*.038+Math.sin(p*6.23)*.56*Math.exp(-p*.88);s.rotation.z=d,o.rotation.z=-d*1.44;for(let[h,x]of l.entries()){let g=(p-h*.045)/2.29;if(x.visible=g>=0&&g<1,!x.visible)continue;let m=h*2.4+g*3,u=5.35*g+.34;x.position.set(u*Math.cos(m),2.23+Math.sin(h*9)*g+3*g*g,u*Math.sin(m)),x.scale.setScalar(Math.sin(g*Math.PI)*1.35),x.rotation.y=f+h}}return{root:e,tick:c}}var Dn=16760914,Ai=6698273,ga=13596984,Oh=16773074,Kr=1206135,xa=12662322,{PI:mr,sin:pr,cos:ma}=Math;function lm(i,t){return t("post-house-"+i,({box:e,oval:n,add:s,cone:r})=>{for(let o=0;o<2;o++)e(o?14140571:9208684,0,.093+o*.18,0,1.46-o*.24,.19,1.2-o*.2);e(Ai,0,.71,0,.49,.81,.49),e(Kr,0,.74,0,.52,.41,.52);for(let o of[.51,.96,1.12])e(Dn,0,o,0,.54,.06,.54);e(xa,0,1.63,0,1.12,1,.76),e(7678006,0,1.63,.38,.92,.8,.044),e(xa,0,1.62,.39,.84,.72,.05),e(Dn,0,1.84,.456,.58,.13,.06),e(Ai,0,1.84,.49,.51,.071,.025),e(Oh,0,1.51,.446,.41,.241,.037);for(let o of[-1,1])e(ga,.094*o,1.552,.469,.24,.023,.02,.52*o);if(e(Kr,0,2.16,0,1.34,.126,.96),s(new we(.096,1.07,.57,4,1,!1,mr/4).scale(1,1,.69),2261637,0,2.48,0),r(Dn,0,2.85,0,.122,.38),i>1)for(let o=0;o<2;o++){let a=o?-.83:.83;e(ga,a,.36,0,.51,.52,.67);for(let l=0;l<5;l++)n(o?16158106:16770962,a+.21*pr(l*2.4),.73,.21*ma(l*2.4),.12,.21,.12)}i>2&&(e(Ai,.63,2.57,0,.073,2.92,.073),e(xa,.98,3.59,0,.77,.72,.056),e(Dn,.98,3.6,0,.28,.28,.065,mr/4),n(Dn,.63,4.06,0,.099,.125,.099))})}function fm(i,t){let e=new ne,n=new ne,s=new ne;e.add(n),i.add(s),s.visible=!1;let r=t("paper-gull",({box:d,add:h,oval:x})=>{let g=m=>.977*(1-.69*m*m-.23*m*m*m);for(let m=0;m<18;m++){let u=-1+(m+.5)/9,v=u*2.02,w=g(u),M=.23*u*u+.085*u;d(m%3===1?14653523:15117669,0,.316+M,v,w*1.86,.121,.23);for(let y of[-1,1]){let C=Math.atan((g(u+.038)-g(u-.038))/.15352)*y;for(let[E,R,_,b]of[[-.18,.77,.28,Ai],[.017,.89,.162,8534301],[.18,.96,.18,Kr],[.31,1,.132,2394264],[.405,1.02,.066,Dn],[.487,1.03,.124,Ai],[.56,1.04,.06,ga]])h(new Fe(.134,_,.284),b,y*w*R,E+M,v,0,C,-y*.21);m%4===0&&x(Dn,y*(w+.074),M+.215,v,.055,.068,.068)}}for(let m of[-1,1])d(Ai,m,.753,.149,.093,.49,.112),d(Dn,m,.964,.149,.136,.086,.142);d(Ai,0,.26,-1.98,1.08,.72,.114),d(Kr,0,.36,-2.05,.96,.358,.061),d(Dn,0,.39,-2.09,.269,.269,.07,mr/4),d(Ai,0,.48,1.98,.203,1.23,.16,-.02),x(Dn,0,1.12,1.98,.16,.182,.174);for(let m of[-1,1]){let u=m*.384;d(ga,u,.767,-1.24,.66,.576,.659);for(let v of[.53,1.018])d(Ai,u,v,-1.24,.68,.068,.687);for(let v of[-1.51,-.964])d(16764803,u,.76,v,.696,.63,.075);d(Kr,u,.767,-1.24,.111,.68,.738),d(Dn,u,.75,-1.632,.124,.121,.053,mr/4)}d(Ai,.626,1.308,1.02,.052,1.67,.051),d(xa,.65,1.87,.66,.062,.412,.75),d(Oh,.65,1.86,.669,.072,.21,.345),x(Dn,.626,2.23,1.02,.087,.103,.087)});n.add(r);let o=[],a=[],l=new $,c=new $;for(let d of[-1,1]){let h=t("river-oar-"+d,({box:x,oval:g})=>{x(ga,.62*d,0,0,2.77,.062,.062),g(Ai,-.67*d,0,0,.135,.046,.046),g(15180633,1.93*d,0,0,.404,.065,.166),x(Kr,1.99*d,0,0,.155,.119,.335),g(Dn,0,0,0,.13,.137,.14)});h.position.set(d,1.027,.149),a.push(new $),n.add(h),o.push(h)}let f=[];for(let d=0;d<5;d++){let h=t("letter-marker",({box:g,oval:m,add:u,cone:v})=>{for(let w of[-1,1]){let M=w*1.42;m(Kr,M,.026,0,.26,.263,.265),g(Ai,M,.475,0,.059,.925,.058),g(Dn,M,.88,0,.21,.071,.215),m(Oh,M,1.16,0,.17,.269,.165),v(xa,M,1.48,0,.265,.31)}u(new We(1.294,.044,6,44),Dn,0,1.026,0);for(let w of[2.34,2.53])m(16770702,0,w,0,.073,.133,.072)}),x=t("wind-letter",({box:g,oval:m})=>{g(11294505,0,0,0,1.026,.679,.08),g(Oh,0,0,0,.961,.59,.103);for(let u of[-1,1]){g(ga,u*.232,.146,-.056,.551,.035,.032,.54*u),g(14594408,u*.287,-.155,-.057,.442,.021,.032,-.659*u);for(let v=0;v<3;v++)m(16772509,u*(.62-v*.025),.151-v*.107,0,.19-v*.036,.081,.069,0,0,.37*u)}m(xa,0,-.018,-.077,.122,.125,.054),g(Dn,0,-.012,-.135,.107,.115,.023,mr/4)});h.castShadow=x.castShadow=!1,s.add(h,x),f.push({lantern:h,letter:x})}function p(d,h,x){let g=d?Fh(d.t,d.lane):Os,m=_i.smoothstep(d?.t||0,.851,.985),u=_i.lerp(Nh,-mr-.115,m),v=(d?.turn||0)*(1-m);e.position.set(g.x,Oi+.038*pr(2.5*h),g.z),e.rotation.y=d?u-v*.265:mr,n.rotation.set(.042*pr(2.73*h),0,.028*ma(2.97*h)+v*.092);for(let[R,_]of o.entries()){let b=R?1:-1;if(!d){_.rotation.set(0,b*1.48,-b*.245);continue}let A=h*4.42,S=.182*pr(A)*(1+b*v*.22),L=.35+.096*ma(A);c.set(b*Math.sqrt(.67*.67-L*L-S*S),-L,-S),a[R].copy(_.position).sub(c),n.localToWorld(a[R]),_.quaternion.setFromUnitVectors(l.set(b,0,0),c.normalize())}if(s.visible=!!d,!d)return;for(let R=0;R<f.length;R++){let _=d.gates[R],{lantern:b,letter:A}=f[R],S=d.t-_.t;b.visible=S<.052,A.visible=_.hit?S<.049:S<.05,b.position.set(_.x,Oi+.063*pr(h*3+R),_.z),b.rotation.y=Nh;let L=_.hit?Math.max(0,S)/.049:0;A.position.copy(b.position),A.position.y+=1.37+.173*pr(h*2.6+R)+3*L,A.rotation.set(0,Nh+L*mr*2,.158*ma(h*2.53+R)),A.scale.setScalar(1-L)}let w=Math.max(0,1-x.aspect),M=7.45+6*w,y=Fh(d.t,d.lane*.39),C=Fh(d.t,d.lane*.52),E=2.86*Math.max(0,1-d.t*6)**2;return x.position.set(C.x-M*pr(u)-E,4.73+1.95*w,C.z-M*ma(u)),x.lookAt(y.x+3.01*pr(u),1.018,y.z+3.01*ma(u)),e.position}return{boat:e,tick:p,course:s,hands:a}}var zh=wc.length,vv=zh+1,hm=[...wc,["forest","wolf",44,60],["bank","owl",44,68]];var Mv={name:"\u971C\u51A0\u72FC",hp:182,atk:19,xp:70,reward:{coin:105,crystal:3,wood:5}},um=i=>i===vv?Q1:i===zh?Mv:Td[wc[i][1]];var Qr=i=>Math.max(0,Math.min(i,1));function dm(i){let{battle:t,impact:e,now:n,cut:s}=i;if(!t)return null;let r=t.threat||e?.attack;if(!r)return null;let o=n-r.at,a=Qr((n-r.began)/(r.at-r.began)),l=Qr(a*1.75)*Qr(-o/.3),c=Math.sin(Math.PI*Qr((o+.23)/.62)),f=Math.sin(Math.PI*Qr((o+.62)/.62)),p=s?.index===t.index?Math.sin(Math.PI*Qr((n-s.time)/.31)):0,d=r.kind==="lane",h=r.kind==="ring",x=(d?Math.min(3.15,r.length*.46)*c-.23*l:0)-.17*p;return{dx:Math.sin(r.aim)*x,dz:Math.cos(r.aim)*x,aim:r.aim,lift:h?f*1.72:d?c*.36:f*.55,roll:p*.18+(d?0:l*.1),pitch:d?-.19*c+.16*l:0,turn:h?2*Math.PI*Qr((o+.62)/.72):0,squash:1-(d?.13:.24)*l+.16*f-.15*p}}var{sin:Ei,cos:to,PI:eo}=Math,bv=eo*2,Vh=i=>Math.max(0,Math.min(i,1)),kh=(i,t=1)=>new xe({color:i,side:he,transparent:!0,opacity:t,depthWrite:!1}),Hd=i=>{let t=new ne;return i.add(t),t};function ya(i,t,e){let n=new Kt(t,e);return i.add(n),n}function Sv(i){let t={radius:{value:1},reach:{value:0},phase:{value:0},clock:{value:0},state:{value:0}},e=new en({uniforms:t,transparent:!0,depthWrite:!1,side:he,vertexShader:`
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
    `}),n=ya(i,new He(11,16).rotateX(-eo/2).translate(0,0,2),e);return n.renderOrder=3,(s,r)=>{let o=s?.threat;n.visible=!!o,o&&(n.position.set(o.start.x,.074,o.start.z),n.rotation.y=o.aim,t.radius.value=o.radius,t.reach.value=o.length,t.phase.value=Vh((r-o.began)/(o.at-o.began)),t.clock.value=r,t.state.value=s.parry?2:r>=o.gold?1:0)}}function Wd(i,t){let e=[],n=[];for(let r=0;r<=46;r++){let o=r/46,a=(o-.5)*3.92,l=Ei(o*eo);for(let f of[t,t-i*l])e.push(Ei(a)*f,.18*Ei(2*a),to(a)*f);let c=r*2;r&&n.push(c-2,c-1,c,c,c-1,c+1)}let s=new ue;return s.setAttribute("position",new Zt(e,3)),s.setIndex(n),s}function pm(i){let t=Hd(i),e=Sv(t),n=[1,-1].map(x=>{let g=Hd(t),m=Hd(g),u=ya(m,Wd(.34,1),kh(16765274)),v=ya(m,Wd(.064,1.008),kh(16776683)),w=ya(m,Wd(.031,1.09),kh(16770965));return{side:x,pivot:g,arc:m,band:u,core:v,fine:w}}),s=ya(t,new Wn(.959,1,80).rotateX(-eo/2),kh(16773038)),r=ya(t,new Ie(.51),new Xn({color:8385791,emissive:1410518,roughness:.2})),o=new Ge(new Ie,new xe,224);o.instanceMatrix.setUsage(Ts),o.frustumCulled=!1,t.add(o);let a=new Ve,l=new qt;function c(x,g,m,u,v,w,M,y,C=0){a.position.set(x,g,m),a.scale.set(u,v,w),a.rotation.set(0,C,M,"YXZ"),a.updateMatrix(),o.setMatrixAt(o.count,a.matrix),o.setColorAt(o.count++,l.setHex(y))}function f(x,g,m,u,v){c(x,g,m,.15*u,u,.15*u,0,v),c(x,g,m,.73*u,.12*u,.12*u,0,16776418),c(x,g,m,.12*u,.12*u,.73*u,0,16776418)}function p(x,g,m,u,v){if(!(g<0||g>=1))for(let w=0;w<m;w++){let M=2.4*w,y=.13+(w%6*.45+.51)*g,C=x.x+to(M)*y,E=x.z+Ei(M)*y,R=v+g*(1.4+.53*(w%5))-g*g*1.62,_=(.07+.031*(w%4))*(1-g*g);w%3===0?f(C,R,E,_*1.8,u):c(C,R,E,_*.39,_*1.7,_*.32,M+g*5,w%2?u:16776161)}}function d(x,g){if(g<0||g>=1)return;let m=x.to.x-x.from.x,u=x.to.z-x.from.z,v=Math.atan2(m,u),w=Math.hypot(m,u);for(let M=-2;M<=2;M++){let y=Vh((1-g)*1.4)*Vh(x.progress*2.2),C=.46+.16*g-.034*Math.abs(M),E=Ei(g*eo+M)*.33;c(x.from.x+m*C+E*to(v),.83+.26*M,x.from.z+u*C-E*Ei(v),.063*y,.054*y,w*.54*y,0,M===0?16776418:7864314,v)}p(x.from,g,11,7405557,.28)}function h({attack:x,counter:g},m){if(m<0||m>=1)return;let{start:u,end:v,length:w,aim:M}=x,y=Ei(Math.sqrt(m)*eo),C=w?1.95:x.radius;s.visible=!0,s.material.color.setHex(g?9175030:16771489),s.position.set(u.x,.13,u.z),s.scale.setScalar(.26+m*C),s.material.opacity=1-m*m;for(let E=0;E<24;E++){let R=E/24,_=R*bv,b=(E%2?1:-1)*(.74+.16*Ei(E*8)),A=w?u.x+(v.x-u.x)*R+to(M)*b:u.x+C*to(_)*(.67+.32*m),S=w?u.z+(v.z-u.z)*R-Ei(M)*b:u.z+C*Ei(_)*(.67+.32*m),L=y*(E%3===0?.64:.37),U=x.kind==="ring"&&!g?16759370:6610175;c(A,L*.8,S,.29*L,L,.3*L,.28*to(_),E%2?16774617:U,_)}}return function(g){if(t.visible=!!g&&(!!g.battle||g.now-g.defeat?.time<.92),!t.visible)return;let{battle:m,cut:u,dash:v,impact:w,defeat:M,now:y}=g;e(m,y),s.visible=!1,r.visible=!1,o.count=0;let C=m?.threat;if(C?.kind==="pool"){let R=Vh(1-(C.at-y)/.75);r.position.set(C.start.x,.46+3.22*(1-R*R),C.start.z),r.rotation.y=y*2,r.scale.set(.8,1.32,.8),r.visible=!0;for(let _=0;_<5;_++)f(C.start.x+.54*Ei(_*3+y),r.position.y+_*.23,C.start.z+.54*to(_*3+y),.12,9108223)}w&&h(w,(y-w.time)/.61),v&&d(v,(y-v.time)/.62);let E=u?(y-u.time)/(u.until-u.time):2;for(let{side:R,pivot:_,arc:b,band:A,core:S,fine:L}of n){if(_.visible=E>=0&&E<1&&(R===1||u.kind!=="normal"),!_.visible)continue;let U=u.to.x-u.from.x,I=u.to.z-u.from.z,T=Math.min(2.34,Math.max(1.3,Math.hypot(U,I)*.78)),D=u.kind==="counter"?2617316:u.kind==="skill"?16752924:16770731;_.position.set(u.to.x-U*.27,1.03,u.to.z-I*.27),_.rotation.y=Math.atan2(U,I),b.rotation.set(.16,R*(E-.46)*2.26,R*(R===1?.42:.61),"ZXY"),b.scale.setScalar(T*(.74+.35*Ei(eo*E))),A.material.color.setHex(D),L.material.color.setHex(D),S.material.opacity=1-E*E,A.material.opacity=.78*(1-E*E),L.material.opacity=1-E,R===1&&p(u.to,E,14,D,1.09)}M&&p(M.at,(y-M.time)/.87,32,16766028,.46),o.visible=o.count>0,o.visible&&(o.instanceMatrix.needsUpdate=!0,o.instanceColor.needsUpdate=!0)}}var Xd=new Map,Yd="#edaa46",gm="#fff1aa",wv="#224375",qd="#1b2a54";function mm(i,t){let e=document.createElement("canvas");return e.width=i,e.height=t,e.getContext("2d")}function Hc(i,t,e,n){i.fillStyle=gm,i.beginPath();for(let s=0;s<8;s++){let r=s*Math.PI/4,o=s%2?n*.29:n;i.lineTo(t+o*Math.sin(r),e-o*Math.cos(r)*1.25)}i.fill()}function Tv(i){let t=(n,s)=>{i.fillStyle=n,i.fill(new Path2D(s))},e=i.createLinearGradient(0,0,194,10);[qd,"#2966a2",wv,"#447abe",qd].forEach((n,s)=>e.addColorStop(s/4,n)),t(Yd,"M0 0H192V230L96 302 0 230Z"),t(e,"M5 0H187V226L96 292 5 226Z"),i.strokeStyle=gm,i.lineWidth=2,i.stroke(new Path2D("M14 0V219L96 279 178 219V0 M5 14H187"));for(let n of[1,-1])i.save(),i.translate(96,0),i.scale(n,1),t("#f2f9ff","M-1 111L21 109 61 77 57 131 74 149 55 148 67 170 36 164 43 177 22 188 12 205 -1 215Z"),t(Yd,"M35 112L52 94 48 124Z"),t("#6cb8da","M-1 106L18 107 39 133 16 150 -1 180Z"),t(qd,"M16 150L44 143 35 155 23 157Z M-1 195L10 195 -1 206Z"),i.restore();Hc(i,96,61,24),Hc(i,96,126,12),Hc(i,96,245,13);for(let n of[35,157])for(let s of[49,203])Hc(i,n,s,6)}function Av(i){let t=e=>24+110*Math.sin(e*Math.PI/960);i.lineWidth=6,i.strokeStyle="#885337",i.beginPath();for(let e=0;e<=960;e+=4)i.lineTo(e,t(e));i.stroke();for(let e=0;e<13;e++){let n=48+72*e;i.save(),i.translate(n,t(n)),i.rotate(Math.atan(.36*Math.cos(n*Math.PI/960))),i.fillStyle=Yd,i.beginPath(),i.moveTo(-31,0),i.lineTo(31,0),i.lineTo(0,90),i.fill(),i.fillStyle=["#227885","#c45344","#3867a1"][e%3],i.beginPath(),i.moveTo(-27,4),i.lineTo(27,4),i.lineTo(0,79),i.fill(),Hc(i,0,27,12),i.restore()}}function xm(i){if(!Xd.has(i)){let t=i==="wolf",e=t?mm(192,304):mm(960,232);t?Tv(e):Av(e),Xd.set(i,e.canvas)}return Xd.get(i)}var Xc=3.35,ym=12219965,Wc=15971917,Gh=1979985,Zd=3168132;function _m(i,t,e){let n=new pn(xm(i));n.colorSpace=De;let s=new Xn({map:n,side:he,alphaTest:.45,roughness:.82}),r=new He(t,e,i==="wolf"?9:40,12),o=new Kt(r,s);o.castShadow=!0;let{position:a,uv:l}=r.attributes;return o.userData.ripple=(c,f)=>{for(let p=0;p<l.count;p++){let d=l.getX(p),h=1-l.getY(p),x=Math.sin(d*t*3.8+f+c*2.2+h*3.3),g=i==="wolf"?h*(.12*x+.21+.06*Math.sin(c)):Math.sin(d*Math.PI)*(.12+.13*x*h);a.setZ(p,g)}a.needsUpdate=!0,r.computeVertexNormals()},o}function Ev(){let i=document.createElement("canvas");i.width=i.height=128;let t=i.getContext("2d"),e=t.createRadialGradient(64,64,0,64,64,64);e.addColorStop(0,"#fffce5"),e.addColorStop(.24,"#ffcb61ac"),e.addColorStop(1,"#ff873000"),t.fillStyle=e,t.fillRect(0,0,128,128);let n=new pn(i);return n.colorSpace=De,n}function vm(i){let t=Ev(),e=new an({map:t,blending:mn,transparent:!0,depthWrite:!1}),n=new xe({map:t,blending:mn,transparent:!0,depthWrite:!1}),s=new Kt(new we(.19,.15,.5,6),new xe({color:16772231})),r=new Kt(new He(4.5,4.5),n);r.raycast=()=>{},r.rotation.x=-Math.PI/2,r.position.y=.043;let o=_m("bunting",Xc*2,1.56);o.raycast=()=>{},o.position.set(Xc,3.49,0);let a=[-1,1].map(f=>{let p=new ne,d=i("patrol-lamp",({add:u,box:v,oval:w,cone:M})=>{let y=(C,E,R,_,b=E)=>u(new we(E,b,R,8),C,0,_,0);y(13151621,.44,.22,.11,.52),y(Gh,.34,.51,.47,.38),y(Wc,.35,.07,.73),y(Zd,.2,.24,.89,.35),y(Gh,.093,2.59,2.26,.126);for(let C of[1.04,1.31,3.32,3.54])y(Wc,.151,.079,C);y(Zd,.31,.24,3.7,.114),y(Wc,.34,.08,3.84);for(let C=0;C<6;C++){let E=C*Math.PI/3;v(Gh,.19*Math.sin(E),4.12,.19*Math.cos(E),.033,.54,.033)}y(ym,.36,.045,4.4),M(Zd,0,4.64,0,.37,.48),w(Wc,0,4.9,0,.072,.13,.072)}),h=i("patrol-beam",({box:u,oval:v})=>{u(Gh,.62,3.46,0,1.5,.077,.072),v(Wc,1.36,3.46,0,.093,.094,.093),u(ym,.3,3.24,0,.74,.05,.05,.65)});h.scale.x=f;let x=_m("wolf",1.05,1.77);x.position.set(f*.723,2.56,.1);let g=s.clone();g.position.y=4.12;let m=new dn(e);return m.raycast=()=>{},m.position.set(0,4.11,.21),m.scale.setScalar(2.2),p.add(d,g,m,r.clone(),h,x),f<0&&p.add(o),{lamp:p,flag:x,cross:h}});function l(f,p){let{lamp:d,flag:h,cross:x}=a[f];return h.visible=x.visible=p>=2,o.visible=p>=3,d}function c(f,p){let d=.96+.04*Math.sin(3.4*f);e.opacity=(.36+.6*p)*d,n.opacity=(.04+.59*p)*d;for(let[h,{flag:x}]of a.entries())x.visible&&x.userData.ripple(f,h*1.6);o.visible&&o.userData.ripple(f,0)}return{place:l,animate:c}}var Mm={farm:{name:"\u661F\u843D\u6CB3\u6E7E",species:["\u6EAA\u7EB9\u9CAB","\u67AB\u9526\u9CA4"],speed:1.02,gift:"\u9C9C\u9C7C \xD71 \xB7 \u5C0F\u9EA6\u79CD\u5B50 \xD72"},lake:{name:"\u955C\u6708\u6E56\u5FC3",species:["\u6708\u955C\u9CDF","\u661F\u5C3E\u9C9F"],speed:1.12,gift:"\u9C9C\u9C7C \xD71 \xB7 \u661F\u6676 \xD71"},coast:{name:"\u98CE\u5E06\u6E2F\u6E7E",species:["\u9752\u5E06\u9CAD","\u73CA\u745A\u9CB7"],speed:1.22,gift:"\u9C9C\u9C7C \xD72"}},Cv=Object.keys(Mm),mw=Cv.flatMap(i=>Mm[i].species),bm=[["#679e81","#d88a3d","#214d51",13,16],["#f4dfab","#d73c27","#fb9a32",32,33],["#62b7cc","#426dbb","#c45480",27,24],["#535ca0","#3cb9da","#ffe794",65,59],["#3d93b1","#23867b","#123773",21,27],["#ef836b","#b3425f","#ffd15c",41,37]];var Sm=[{name:"\u6F6E\u6C50\u9C7C\u644A",cost:{coin:80,wood:4,fish:3}},{name:"\u6F6E\u6C50\u9C7C\u5E02",cost:{coin:160,stone:4,wood:6,fish:4,crystal:2}}],Rv=1.02;var Iv=12,Pv=5;function Lv(i){let t=Math.abs(i.p-i.goal);return t<=Pv?2:t<=Iv?1:0}function wm(i){let t=f=>Math.max(0,Math.min(1,f)),e=f=>{let p=t(f);return p*p*(3-2*p)},n=i.t/Rv,s=i.flight,r=e(n/.29)*(1-e((n-.29)/.25)),o=e(s/.36)*(1-.58*e((s-.6)/.4)),a=i.stage==="wait"&&Lv(i)?.5+.5*Math.sin(i.t*17):0,l=.34+1.46*r+o*.91-.088*a+.046*Math.sin(3*i.t),c=e((n-.47)/.53);return{pitch:l,wind:r,back:o,tug:a,launch:c,flight:s,lean:.085-.19*r-.22*o+.15*Math.sin(Math.PI*c)}}var{sin:_a,cos:Dv,PI:Wh}=Math,Hh=()=>new $,Jd=(i,t,e)=>i+(t-i)*e;function Tm(i,t){return t("tide"+i,({box:e,oval:n,add:s,cone:r})=>{e(10639920,0,.16,0,3.91,.32,2.27);for(let c of[-1.7,1.7])for(let f of[-.85,.85]){e(2245714,c,1.4,f,.137,2.8,.137);for(let p of[.45,2.27])e(16167763,c,p,f,.2,.1,.2)}for(let c=-5;c<=5;c++){let f=c%2===0?2463118:16771770;s(new Fe(.387,.115,2.81),f,c*.38,2.67,0,.19),e(f,c*.38,2.29,1.36,.383,.34,.096),n(f,c*.38,2.12,1.36,.19,.121,.049)}e(10639920,0,.66,.66,3.55,.69,.9);for(let c=-4;c<=4;c++)e(c%2?13140547:13138233,c*.38,.66,1.12,.368,.6,.06);e(16167763,0,.99,1.12,3.57,.076,.13);for(let c of[-.98,.05,.98]){e(15201272,c,1.04,.68,.9,.1,.83);for(let f=0;f<3;f++)n(c<0?7517411:c===.05?16029037:9427894,c,1.126,.42+.256*f,.324,.095,.103)}for(let c of[-1,1])e(2245714,c*1.6,1.99,1.23,.035,.67,.035),n(16750657,c*1.6,1.79,1.23,.16,.234,.159),e(16167763,c*1.6,1.79,1.23,.33,.059,.31);if(i>=2){e(2245714,0,2.96,0,2.18,.61,.18),n(16767590,0,3.01,.11,.47,.228,.061),r(16762200,-.43,3.03,.115,.23,.3,0,0,-Wh/2),n(2245714,.29,3.06,.173,.046,.046,.016);for(let c of[-1,1])for(let f=0;f<3;f++){let p=.6-f*.72;s(new we(.37,.33,.65,12),10639920,c*2.06,.325,p);for(let d of[.17,.53])s(new we(.378,.377,.049,12),2245714,c*2.06,d,p);n(7985129,c*2.06,.65,p,.322,.05,.322)}}})}function Am(i,t){let e=new ne;e.visible=!1,i.add(e);let n=t("line-float",({oval:g,box:m})=>{m(4597789,0,.13,0,.025,.55,.025),g(16774872,0,.045,0,.115,.144,.115),g(15943970,0,.135,0,.108,.102,.108),g(16762691,0,.395,0,.038,.07,.038)}),s=bm.map(([g,m,u],v)=>{let w=t("caught-"+v,({oval:M,cone:y})=>{let C=[.17,.183,.134,.119,.13,.19][v];M(g,0,0,0,.116,C,.4),M(16772287,0,-C*.42,.01,.111,C*.68,.34);for(let E of[-1,1]){y(m,0,E*.079,-.438,.109,.31,Wh/2-E*.46),M(1647666,E*.083,.033,.266,.039,.04,.04),M(16447455,E*.107,.05,.273,.012,.016,.011),M(m,E*.107,-.03,-.02,.028,.064,.137,-.42);for(let R=0;R<4;R++)M(u,E*.103,.052,.127-R*.08,.016,.031,.024)}M(m,0,C*.91,0,.03,.075,.17)});return e.add(w),w}),r=new Float32Array(87),o=new ue;o.setAttribute("position",new ke(r,3).setUsage(Ts));let a=new Ya(o,new Uo({color:16776169,transparent:!0,opacity:.93}));a.frustumCulled=!1,e.add(n,a);let l=[0,1,2].map(()=>{let g=new Kt(new Wn(.952,1,48).rotateX(-Wh/2),new xe({transparent:!0,depthWrite:!1,color:14942207,side:he}));return e.add(g),g}),c=new Ge(new Ie(.043),new xe({color:14090239}),24);c.frustumCulled=!1,e.add(c);let f=new ae,p=Hh(),d=Hh(),h=Hh(),x=Hh();return(g,m,u)=>{if(e.visible=!!g,!g)return;let{launch:v,flight:w,tug:M}=m,{x:y,z:C}=u.root.position,E=g.scene==="farm"?1:0,R=E?0:-1,_=E?5.67:5.23;h.set(y+E*_,Oi,C+R*_),u.rodTip(p);let b=3.02*4*w*(1-w),A=_a(g.t*3)*.073;d.copy(p),d.y-=.54,d.lerp(h,v),d.y+=1.32*4*v*(1-v),d.y+=v*(.048*_a(g.t*4.7)-.19*M),d.x+=A*R*v,d.z+=A*E*v,x.set(y+E*1.21,1.26,C+R*1.21),d.lerp(x,w),d.y+=b,n.position.copy(d),n.visible=!g.result?.quality||!w,n.rotation.z=.23*_a(g.t*4)+.62*M;for(let[L,U]of s.entries())U.visible=L===g.result?.i&&w>0,U.visible&&(U.position.copy(d),U.rotation.set(-1.18+w*.39,u.root.rotation.y+Wh+.28*_a(w*15),.6*_a(17*w),"YXZ"),U.scale.setScalar(.95+Math.min(g.result.cm,85)*.005));for(let L=0;L<=28;L++){let U=L/28,I=U*(1-U)*4*(.23+.44*(1-v))*(1-w);o.attributes.position.setXYZ(L,Jd(p.x,d.x,U),Jd(p.y,d.y,U)-I,Jd(p.z,d.z,U))}o.attributes.position.needsUpdate=!0;for(let[L,U]of l.entries()){let I=(g.t*.79+L/3)%1;U.visible=v===1&&w<.64,U.position.set(h.x,Oi+.073,h.z),U.scale.setScalar(.14+I*(1.1+M*.28)+w*1.4),U.material.opacity=(1-I)*.87*(1-w)}let S=w>0?w*1.45:(g.t-1.015)*1.95;if(c.visible=S>0&&S<1,c.visible){for(let L=0;L<24;L++){let U=L*2.4,I=(.56+.24*(L%4))*S,T=(.46+.16*(L%5))*4*S*(1-S);f.makeScale(1-S,1.74*(1-S),1-S),f.setPosition(h.x+I*_a(U),Oi+T,h.z+I*Dv(U)),c.setMatrixAt(L,f)}c.instanceMatrix.needsUpdate=!0}}}var{sin:li,cos:Ci,PI:Em}=Math,va=Em*2,$d=new Map,Uv=new je({vertexColors:!0,side:he}),jd=Array.from({length:256},(i,t)=>new qt().setRGB(t/255,0,0,De).r);function Nv(i,t,e){let n=[],s=[],r=[],o=7919,a=()=>(o=Math.imul(1664525,o)+1013904223>>>0)/4294967296,l=R=>R[Math.floor(a()*R.length)];function c(R,_,b,A,S=1){return s.push(jd[A>>16&255]*S,jd[A>>8&255]*S,jd[A&255]*S),n.push(R,_,b)/3-1}function f(R,_,b,A){r.push(R,_,A,_,b,A)}function p(R,_,b,A=7){let S=n.length/3;for(let[L,U,I,T,D=0,B=0]of b)for(let O=0;O<A;O++){let H=O*va/A,j=c(R+D+U*li(H),L,_+B+I*Ci(H),T,.96-.1*li(H));if(j-S>=A){let ht=O===A-1?j+1-A:j+1;f(j-A,ht-A,ht,j)}}}function d(R,_,b,A,S,L,U,I=5){p(R,b,[[_-S,0,0,U],[_-S*.23,A,L,U],[_+S*.44,A*.82,L*.82,U],[_+S,0,0,U]],I)}function h(R,_,b,A,S,L,U,I,T,D,B=!1){let O=li(A),H=Ci(A),j=B?10:5;for(let ht=0;ht<=j;ht++){let st=ht/j,et=li(Em*st),ct=R+S*st*O,it=b+S*st*H,F=_+L*st+I*et,Y=U*et*(B&&ht%2===0?.27:1),J=ht<j*.4?T:D,X=c(ct-Y*H,F-Y*.23,it+Y*O,J,.82);c(ct,F+Y*.27,it,J,1.18),c(ct+Y*H,F-Y*.32,it-Y*O,J,.93),ht&&(f(X-3,X,X+1,X-2),f(X-2,X+1,X+2,X-1))}}function x(R,_,b,A){for(let S=0;S<5;S++){let L=va*S/5,U=(D,B)=>c(R+A*D*li(B),_+A*D*(.27-.52*Ci(B)),b+A*D*Ci(B),16775653),I=U(.1,L),T=U(1,L);f(I,U(.62,L-.61),U(.93,L-.33),T),f(I,T,U(.93,L+.33),U(.62,L+.61))}d(R,_+.014,b,A*.29,A*.28,A*.3,16762147)}let g=i==="grass",m=g?7646531:e?7357235:11760707,u=g?5539386:e?4467241:8274985,v=36,w=16;for(let R=0;R<=w;R++)for(let _=0;_<=v;_++){let b=_/v*2-1,A=R/w*2-1,S=b*(1.59-.115*Math.abs(A)**16),L=A*(1.14-.085*Math.abs(b)**22),U=Math.max(Math.abs(b),Math.abs(A)),I=(.5+.5*Ci(S*6.18))*(1-U**12),T=g?.011:.154+.073*I-.211*U**16+.021*a(),D=Is[i]?.25*Math.max(0,Ci(S*6.18))*Math.max(0,-Ci(L*6.1)):0,B=c(S,T,L,U===1?u:m,.73+.28*I+.23*a()-D);_&&R&&f(B-v-2,B-1,B,B-v-1)}if(g){for(let R of[-1,1])for(let _ of[-1,1])p(R*1.48,_,[[0,.083,.083,5780250],[.27,.085,.085,11696702],[.282,0,0,16763523]],5);for(let R=0;R<21;R++){let _=(a()-.5)*2.8,b=(a()-.5)*1.84;for(let A=0;A<5;A++)h(_,.01,b,A*2.51,.17,.07+.19*a(),.037,.048,3765555,10340921);R%5===0&&x(_,.174,b,.067)}}else{for(let R=0;R<38;R++){let _=(a()-.5)*2.9,b=(a()-.5)*1.99,A=.02+.045*a();d(_,.151+.061*(.5+.5*Ci(_*6.18)),b,A,.72*A,A*.86,a()<.76?u:e?9991264:14263405,4)}if(e)for(let R of[-1,1])for(let _=0;_<8;_++){let b=R*.51+.045*li(_*1.7),A=.245*_-.84;d(b,.167,A,.067,.011,.164,7819844,6),_%3&&d(b+.017,.176,A,.014,.006,.059,12097921,5)}}function M(R,_){for(let b=-2;b<=2;b++){let A=R*.93+b*.144,S=_+.29*li(b*2.4+R)+a()*.062,L=.044*b+.04*(a()-.5),U=.09*(a()-.5),I=.79+.21*a(),T=A+L,D=S+U,B=l([16768054,16760099,16768347]);p(A,S,[[.15,.032,.032,12878872],[I,.023,.023,16768598,L,U]],4);for(let O=0;O<3;O++)h(A+L*O*.22,.25+O*.16,S+U*O*.22,b+O*2.3,.251,.32,.069,.08,12882967,16767810);for(let O=0;O<7;O++){let H=b+O*2.4,j=.059*li(H),ht=.059*Ci(H),st=I+O*.047,et=T+L*.22*O,ct=D+U*.22*O;p(et,ct,[[st-.084,0,0,13930509],[st,.078,.078,B,j*.56,ht*.56],[st+.1,0,0,16772225,j,ht]],5),O>=4&&h(et+j*.67,st+.024,ct+ht*.67,H,.06,.185,.012,.024,B,16772502)}}}function y(R,_,b){let A=b?1:.69;p(R,_,[[.146,.13,.13,11812884],[.28,.185,.183,15884306],[.37,.212,.201,16741909],[.43,.187,.172,16749093],[.472,.078,.065,16759614],[.48,0,0,16761933]].map(([S,L,U,I])=>[.17+(S-.17)*A,L*A,U*A,I]),10);for(let S of[-1,1])for(let L=0;L<2;L++){let U=_+S*(.187+.014*L)*A,I=.17+(.122+.081*L)*A,T=R+.042*S*(L?1:-1);f(c(T-.067,I,U-.012*S,13059860),c(T,I+.013,U,14571796),c(T+.084,I,U-.022*S,13059860),c(T,I-.007,U,13059860))}for(let S=0;S<8;S++){let L=S*2.4+_,U=S<3?.21:.398;h(R,.17+.266*A,_,L,U*A,(S<3?.54:.24)*A,.139*A,.135*A,2451747,l([5483810,9881898,6862387]),!0)}}function C(R,_,b){for(let S=0;S<6;S++){let L=S*va/6+.21*R;h(R,.21,_,L,.43,.422+.065*li(L*3),.19,.158,1662008,l([4433719,8374326,3707724]))}let A=.45*R+.27*_;for(let S=0;S<3;S++){let L=A+S*va/3,U=.32*li(L),I=.32*Ci(L),T=R+U,D=_+I,B=.47+.05*li(S*4.83+R);p(R,_,[[.21,.018,.018,4162599],[B+.17,.015,.015,5748277,U,I]],4);let O=b?l([15019060,16725298,14226725]):13888112,H=b?1:.71;p(T,D,[[B-.21*H,.025,.025,b?10031915:9678651],[B-.058*H,.145*H,.145*H,O],[B+.089*H,.17*H,.17*H,O],[B+.152*H,.103*H,.103*H,b?16738388:15596716],[B+.16*H,0,0,O]],8);for(let j=0;j<5;j++){let ht=j*va/5;if(h(T,B+.16*H,D,ht,.179*H,-.047*H,.054,.038,2980146,10212167),b)for(let[st,et,ct]of[[ht,.045,.161],[ht+.49,-.054,.143]])d(T+ct*li(st),B+et,D+ct*Ci(st),.013,.022,.014,16767593,3)}}for(let[S,L,U,I]of[[.12,.055,.766,.119],[-.191,-.06,.72,.098]])p(R,_,[[.215,.019,.019,2451242],[U,.013,.013,7253028,S,L]],4),x(R+S,U,_+L,I)}if(Is[i]){let R=t>=Is[i].time;for(let _=0;_<6;_++){let b=_%3-1+.048*li(_*1.72),A=(_<3?-.515:.515)+.054*Ci(_*4.52);if(t)if(i==="wheat")M(b,A);else if(i==="carrot")y(b,A,R);else if(t===1)for(let S=0;S<5;S++)h(b,.19,A,_+S*2.4,.293,.293,.112,.13,2648115,7257646);else C(b,A,R);else for(let S=0;S<4;S++)h(b,.194,A,_+S*2.4,.194,.125+.104*a(),.09,.075,4686118,10475073)}}let E=new ue;return E.setAttribute("position",new Zt(n,3)),E.setAttribute("color",new Zt(s,3)),E.setIndex(r),E.computeVertexNormals(),E.computeBoundingSphere(),E}function Cm(i){let t=Is[i.type]?Math.min(i.age,Is[i.type].time):0,e=!!i.water,n=i.type+":"+t+":"+e;$d.has(n)||$d.set(n,Nv(i.type,t,e));let s=new Kt($d.get(n),Uv);return s.castShadow=s.receiveShadow=!0,s}var Kd;function Rm(){if(!Kd){let i=document.createElement("canvas");i.width=i.height=96;let t=i.getContext("2d");t.beginPath(),t.moveTo(48,8),t.bezierCurveTo(41,25,18,43,18,57),t.bezierCurveTo(18,97,78,97,78,57),t.bezierCurveTo(78,43,55,25,48,8);let e=t.createLinearGradient(36,20,48,90);e.addColorStop(0,"#5ff4ff"),e.addColorStop(.64,"#138bea"),e.addColorStop(1,"#77f7ff"),t.lineJoin="round",t.strokeStyle="#11527d",t.lineWidth=14,t.stroke(),t.strokeStyle="#f5ffff",t.lineWidth=8,t.stroke(),t.fillStyle=e,t.fill(),t.beginPath(),t.ellipse(36,50,5,10,.44,0,va),t.fillStyle="white",t.fill();let n=new pn(i);n.colorSpace=De,Kd=new an({map:n,depthWrite:!1})}return new dn(Kd)}var{sin:Ri,cos:ji,PI:Qd,min:qh,max:Pm,hypot:Fv}=Math,bw=2*Qd,Xh=i=>Pm(0,qh(1,i)),qc=i=>4*i*(1-i),Im=[16759346,16772493,16765530],Bv=[13233490,8833090,5281087],Ov=[7751467,9852718,14391639],zv=[8493484,13688289,5400710],kv=[15243072,16767626,10771498];function Lm(i){let t=new ne;t.name="Farm action effects",t.visible=!1,i.add(t);let e=new xe,n=new je,s=new xe({transparent:!0,opacity:.92,depthWrite:!1,side:he}),r=[];function o(S,L,U){let I=new Ge(S,L,U);return I.instanceMatrix.setUsage(Ts),I.frustumCulled=!1,I.count=0,r.push(I),t.add(I),I}let a=o(new we(1,1,1,6,1,!0),e,240),l=o(new xi(1,7,5),e,160),c=o(new Wn(.91,1,32).rotateX(-Qd/2),s,20),f=o(new Ie,e,160),p=o(new Ms,n,160),d=o(new Fe,n,125),h=new Ve,x=new qt,g=new $(0,1,0),m=new $,u=new $,v=new $,w=new $;function M(S,L){h.updateMatrix(),S.setMatrixAt(S.count,h.matrix),S.setColorAt(S.count++,x.setHex(L))}function y(S,L,U,I,T,D,B,O,H=0,j=0,ht=0){h.position.set(U,I,T),h.rotation.set(H,j,ht),h.scale.set(D,B,O),M(S,L)}function C(S,L,U,I){m.subVectors(L,S);let T=m.length();T<.001||(h.position.lerpVectors(S,L,.5),h.quaternion.setFromUnitVectors(g,m.multiplyScalar(1/T)),h.scale.set(U,T+U*.48,U),M(a,I))}function E(S,L,U,I,T=16773796){y(f,T,S,L,U,.23*I,I,.23*I),y(f,16776161,S,L,U,I*.78,.19*I,.2*I),y(f,16776161,S,L,U,.2*I,.19*I,I*.78)}function R(S,L,U,I){let T=S.x-w.x,D=S.z-w.z,B=Fv(T,D),O=.113+qh(.095,B*.014),H=Xh((B-1.1)/2.2),j=.13*Pm(0,w.y-S.y)+qh(1.85,.265*B*H),ht=Xh((L-.29)/O),st=Xh((L-.76)/O);if(ht>st){for(let ct=-1;ct<=1;ct++){let it=U+.78+2.12*ct,F=ct?.32:.075,Y=T+F*ji(it),J=D+F*Ri(it),X=j+(.017+.055*H)*ct,at=B>3?16:10;for(let St=0;St<=at;St++){let z=st+(ht-st)*St/at,At=.016*Ri(21*z-46*L+it)*z;if(v.set(w.x+Y*z+At,w.y+(S.y+.037-w.y)*z+X*qc(z),w.z+J*z),St){let It=ji(18*z-L*43+it)>.64,Lt=(ct?.018:.038)*(1.1-.32*z+.08*I);C(u,v,Lt,It?14221311:ct<0?6023679:ct?9371638:2014447)}u.copy(v)}}for(let ct=0;ct<8;ct++){let it=(L*4+ct*.127+U)%1;if(it<st||it>ht)continue;let F=ct*2.4+U,Y=.036+.021*ji(F),J=w.y+(S.y-w.y)*it+(j+.04+(.06+.09*H)*ji(F))*qc(it);y(l,ct%2?15400959:5693439,w.x+it*(T+.46*ji(F)),J,w.z+it*(D+.46*Ri(F)),Y,Y*1.29,Y)}}let et=Xh((L-.29-O)/(.71-O));if(!(!et||et===1)){for(let ct=0;ct<3;ct++){let it=(et-.21*ct)/.58;if(it<0||it>1)continue;let F=.09+it*.97;y(c,ct===1?3335666:14680063,S.x,S.y+.028+ct*.005,S.z,F,1,F*.86)}for(let ct=0;ct<19;ct++){let it=(et-ct%5*.115)/.54;if(it<0||it>1)continue;let F=ct*2.4+U,Y=(.69+.36*Ri(ct*7))*(it+.06),J=S.x+ji(F)*Y,X=S.z+Ri(F)*Y,at=S.y+.036+(.37+.21*Ri(ct*1.3))*qc(it),St=.055*(1-it*it);ct%6===0?E(J,at,X,St*2.74,15073278):y(l,ct%2?4512255:12517375,J,at,X,St,St*1.51,St,F*.2,0,-.6*ji(F))}}}function _(S,L,U){for(let I=0;I<15;I++){let T=(U-.23-I*.013)/.39;if(T<0||T>1)continue;let D=I*2.4,B=.25+.75*(I%5)/4,O=S.x+(L.x+1.24*B*ji(D)-S.x)*T,H=S.z+(L.z+B*.86*Ri(D)-S.z)*T,j=(S.y+1.04)*(1-T)+L.y*T+(.44+.13*Ri(I))*qc(T);y(p,Im[I%3],O,j,H,.045,.085,.044,D+T*8,2*D,D)}}function b(S,L,U,I,T){let D=S==="harvest",B=S==="wood",O=S==="stone",H=S==="seeds",j=H?9:D?25:20;for(let ht=0;ht<j;ht++){let st=(U-.51-.022*(ht%5))/.4;if(st<=0||st>=1)continue;let et=ht*2.4+I,ct=(D?.33:.08)+(.78+.42*Ri(et*6))*st,it=L.x+ct*ji(et),F=L.z+ct*.82*Ri(et),Y=D?1.1+Ri(ht)*.48:H?.16:.54+.36*ji(2*ht),J=L.y+.05+Y*qc(st)+(O||B?.52:D?.36:0)*(1-st),X=(1-st*st)*(.08+.024*ji(et));if((O||D)&&ht%3===0)E(it,J,F,.29*Ri(Qd*st),O?11533055:16768849);else if(D){let at=ht%2?Bv[ht%3]:T==="berry"?16734317:T==="carrot"?16751934:Im[ht%3];y(p,at,it,J,F,X*.73,X*1.57,X*.41,et+st*6,et*.8,st*4+ht)}else if(B)y(d,kv[ht%3],it,J,F,X,X*2.7,X*.62,et+st*9,et,st*8);else{let at=X*(H?.5:1.22);y(p,O?zv[ht%3]:Ov[ht%3],it,J,F,at,at*.88,at*.75,et+st*8,et*.8,st*5)}}}let A=!1;return function(L,U){if(t.visible=!!L,!L){A=!1;return}let{kind:I,targets:T,origin:D,progress:B,tier:O=0,crop:H}=L;for(let j of r)j.count=0;I==="water"?((B<=.76||!A)&&(U?w.copy(U):w.set(D.x,D.y+.96,D.z)),A=!0):A=!1;for(let j=0;j<qh(5,T.length);j++){let ht=T[j];I==="water"?R(ht,B,j*2.4,O):(I==="seeds"&&_(D,ht,B),b(I,ht,B,j*.77,H))}for(let j of r)j.visible=j.count>0,j.visible&&(j.instanceMatrix.needsUpdate=!0,j.instanceColor.needsUpdate=!0)}}var Yc=new $;function Ii(i,t,e,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;Yc.copy(t),Yc[n]=0,Yc.normalize();let c=.5*o/(o+a),f=1-Yc.angleTo(i)/l;return Math.sign(Yc[e])===1?f*c:a/(o+a)+c+c*(1-f)}var Yh=class i extends Fe{constructor(t=1,e=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new $,c=new $,f=new $(t,e,n).divideScalar(2).subScalar(r),p=this.attributes.position.array,d=this.attributes.normal.array,h=this.attributes.uv.array,x=p.length/6,g=new $,m=.5/o;for(let u=0,v=0;u<p.length;u+=3,v+=2)switch(l.fromArray(p,u),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),p[u+0]=f.x*Math.sign(l.x)+c.x*r,p[u+1]=f.y*Math.sign(l.y)+c.y*r,p[u+2]=f.z*Math.sign(l.z)+c.z*r,d[u+0]=c.x,d[u+1]=c.y,d[u+2]=c.z,Math.floor(u/x)){case 0:g.set(1,0,0),h[v+0]=Ii(g,c,"z","y",r,n),h[v+1]=1-Ii(g,c,"y","z",r,e);break;case 1:g.set(-1,0,0),h[v+0]=1-Ii(g,c,"z","y",r,n),h[v+1]=1-Ii(g,c,"y","z",r,e);break;case 2:g.set(0,1,0),h[v+0]=1-Ii(g,c,"x","z",r,t),h[v+1]=Ii(g,c,"z","x",r,n);break;case 3:g.set(0,-1,0),h[v+0]=1-Ii(g,c,"x","z",r,t),h[v+1]=1-Ii(g,c,"z","x",r,n);break;case 4:g.set(0,0,1),h[v+0]=1-Ii(g,c,"x","y",r,t),h[v+1]=1-Ii(g,c,"y","x",r,e);break;case 5:g.set(0,0,-1),h[v+0]=Ii(g,c,"x","y",r,t),h[v+1]=1-Ii(g,c,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};var fn=(i,t,e)=>Math.max(t,Math.min(e,i)),Zh=Math.PI*2,Vv=new Xn({vertexColors:!0,roughness:.87,side:he}),Dm=new xe({visible:!1}),tp=new Map;function Qn(i,t){if(!tp.has(i)){let e=[],n=(l,c,f,p,d,h=0,x=0,g=0)=>{l.index&&(l=l.toNonIndexed()),l.deleteAttribute("uv");let m=new qt(c),u=new Float32Array(l.attributes.position.count*3);for(let v=0;v<u.length;v+=3)m.toArray(u,v);l.setAttribute("color",new ke(u,3)),e.push(l.rotateX(h).rotateY(x).rotateZ(g).translate(f,p,d))};t({box:(l,c,f,p,d,h,x,g=0)=>n(new Fe(d,h,x),l,c,f,p,0,0,g),add:n,oval:(l,c,f,p,d,h,x,g=0,m=0,u=0)=>n(new xi(1,7,5).scale(d,h,x),l,c,f,p,g,m,u),cone:(l,c,f,p,d,h,x=0,g=0,m=0)=>n(new ja(d,h,7),l,c,f,p,x,g,m)});let a=new Kt(vh(e),Vv);a.receiveShadow=a.castShadow=!0,tp.set(i,a)}return tp.get(i).clone()}function Gv(){let i=new ne,t=Qn("dais",({add:n})=>{let s=(r,o,a,l)=>n(new we(r,r+.035,o,16),l,0,a,0);s(1.21,.13,.067,3887982),s(1.15,.08,.17,14986327),s(.97,.17,.29,15391405),s(.76,.12,.41,1323621),s(.41,.51,.73,2714507),s(.56,.08,1,15250013),s(.72,.07,1.08,16764792)}),e=Qn("armillary",({add:n,oval:s})=>{for(let r=0;r<3;r++)n(new We(.8+r*.13,.032,6,48),r===1?16165680:16768136,0,0,0,.62*r,-r*.72,r);for(let r=0;r<8;r++)s(16768902,1.06*Math.sin(r*Zh/8),1.06*Math.cos(r*Zh/8),0,.063,.063,.063);n(new Ie(.44).scale(.75,1.32,.75),5895918,0,0,0)});return e.position.y=2.17,i.add(t,e),i}function Hv(i){let t=new ne,e=new xe({color:16768115,transparent:!0,depthWrite:!1,side:he}),n=new Kt(new Wn(.952,1,64),e);n.rotation.x=-Math.PI/2;let s=n.clone(),r=new Ge(new Ie(.095),e,29);r.frustumCulled=!1;let o=new ae;return t.add(n,s,r),t.visible=!1,i.add(t),(a,l)=>{if(t.visible=l>=0&&l<1,!t.visible)return 0;let c=Math.sin(Math.PI*l)**.65;t.position.copy(a),t.position.y+=.054,e.opacity=c,n.scale.setScalar(.51+1.28*l),s.scale.setScalar(.42+.98*l);for(let f=0;f<r.count;f++){let p=f*2.4+l*Zh,d=(f/r.count+l)%1,h=.87+.42*Math.sin(f*10+d*3),x=.83*Math.sin(Math.PI*d);o.makeScale(x*.57,x*1.68,x*.57).setPosition(h*Math.sin(p),d*3.8,h*Math.cos(p)),r.setMatrixAt(f,o)}return r.instanceMatrix.needsUpdate=!0,Math.min(1,c*1.24)}}function ks(i){return Qn(i,({box:t,cone:e,oval:n,add:s})=>{if(i==="crown"){s(new We(.316,.042,6,20),16762700,0,1.32,.53,Math.PI/2);for(let r=0;r<9;r++){let o=Zh*r/9,a=r===0?.295:.173,l=.306*Math.sin(o),c=.53+.306*Math.cos(o);s(new Ie(1).scale(.069,a,.066),r%2?5036794:16767589,l,1.34+a*.62,c,0,o,0)}for(let r of[-1,1])for(let o=0;o<3;o++)s(new Ie(1).scale(.088,.41-.06*o,.13),o===1?16186623:6940927,r*(.361+.06*o),1.13-.13*o,.11-.16*o,-.48,0,-r*.37)}else if(i==="site"){t(13545592,0,.04,0,4.9,.08,3.6);for(let r of[-1,1]){t(16768926,r*2.38,.11,0,.11,.17,3.6),t(16768926,0,.11,r*1.72,4.92,.17,.11);for(let o of[-1,1])t(8937779,r*2.4,.3,o*1.74,.19,.6,.19)}}else if(i==="chest"){s(new Yh(1.4,1,1,2,.16),11425321,0,.5,0);for(let r of[-.53,.53])t(14658630,r,.51,0,.14,1.02,1.01);t(7090976,0,.6,0,1.4,.1,1.01),t(16302406,0,.57,.54,.29,.3,.1)}else if(i==="stone")for(let r=-1;r<=1;r++)s(new Ms(r===0?.81:.65),8950435,r*.64,.3,Math.cos(r)*.14),s(new Ie(.62).scale(.43,1.45,.52),4969709,r*.37,.94-Math.abs(r)*.16,0,0,0,-r*.46);else if(i==="wood")for(let r=0;r<3;r++){let o=r===0?-.34:r===1?.34:0,a=r===2?.9:.315;s(new we(.33,.32,1.8,9),8868919,o,a,0,Math.PI/2),s(new we(.24,.25,1.82,9),15055993,o,a,0,Math.PI/2)}else if(i==="fish")n(16053485,0,.2,0,.22,.32,.22),n(16733510,0,.36,0,.23,.19,.23),t(5714474,0,.69,0,.04,.4,.04);else{t(7881250,0,1,0,.21,2,.22),t(12025666,0,1.62,0,1.65,.43,.26,.07),t(9724722,.1,1.12,0,1.3,.33,.26,-.06);for(let r of[1.64,1.11])n(15120484,0,r,.15,.049,.05,.05);e(14398317,0,2.1,0,.2,.24)}})}var ep=new Map;function Wv(){let i=new Re,t=new $,e=new WeakSet;function n(r){r.traverse(({material:o})=>{if(!o||e.has(o))return;e.add(o);let a=o.onBeforeCompile.bind(o),l=o.customProgramCacheKey();o.onBeforeCompile=(c,f)=>{a(c,f),c.uniforms.playerWindow={value:i},c.fragmentShader=`uniform vec4 playerWindow;
`+c.fragmentShader.replace("#include <opaque_fragment>",`
          if(1./gl_FragCoord.w < playerWindow.w - .28){
            vec2 delta=(gl_FragCoord.xy-playerWindow.xy)/playerWindow.z;
            float distHero=length(vec2(delta.x*1.52,delta.y));
            float noise=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.0671,.00584))));
            if(distHero < .76+.27*noise) discard;
          }
          #include <opaque_fragment>`)},o.customProgramCacheKey=()=>l+"-sightline",o.needsUpdate=!0})}function s(r,o,a){if(r.updateMatrixWorld(),!a){i.set(0,0,1,-1);return}t.copy(a),t.y+=1.16,t.applyMatrix4(r.matrixWorldInverse);let l=-t.z;t.applyMatrix4(r.projectionMatrix),i.set((1+t.x)*.5*o.width,(1+t.y)*.5*o.height,.79*o.height*r.projectionMatrix.elements[5]/l,l)}return{attach:n,update:s}}function Xv(i){if(!ep.has(i)){let e=document.createElement("canvas");e.width=384,e.height=112;let n=e.getContext("2d");n.font='bold 47px "Noto Sans CJK SC", sans-serif';let s=Math.min(370,n.measureText(i).width+62);n.fillStyle="rgba(20,50,44,.91)",n.strokeStyle="#efd08d",n.lineWidth=4,n.beginPath(),n.roundRect((384-s)/2,4,s,78,32),n.fill(),n.stroke(),n.fillStyle="#ffe6a8",n.textBaseline="middle",n.textAlign="center",n.fillText(i,192,44),n.beginPath(),n.moveTo(176,84),n.lineTo(192,104),n.lineTo(208,84),n.fill();let r=new pn(e);r.colorSpace=De,ep.set(i,new an({map:r,transparent:!0,depthWrite:!1}))}let t=new dn(ep.get(i));return t.scale.set(3.55,1.04,1),t}function qv(i){let t=new Set,e=new Set;i.traverse(n=>{n.geometry&&e.add(n.geometry),n.material&&t.add(n.material)}),i.clear();for(let n of e)n.dispose();for(let n of t)n.map?.dispose(),n.uniforms?.image?.value?.dispose(),n.dispose()}window.createLake3=(i,t)=>{let e=new Kf({antialias:!0,alpha:!1,powerPreference:"high-performance"}),n=new on(46,1,.1,500),s=new Xa;s.background=new qt(10282749),s.fog=new Wa(12183797,28,110);let r=new ne,o=new ne,a=C1();a.root.scale.setScalar(1.17),s.add(r,o,a.root);let l=new rc(16775399,2.1);l.position.set(-24,35,15);let c=e.getContext(),f=c.getExtension("WEBGL_debug_renderer_info"),p=f&&/swiftshader|llvmpipe/i.test(c.getParameter(f.UNMASKED_RENDERER_WEBGL));e.shadowMap.enabled=!0,e.shadowMap.type=ac,e.shadowMap.autoUpdate=!p,p&&a.root.traverse(yt=>yt.castShadow=!1),l.castShadow=!0,l.shadow.mapSize.setScalar(p?1024:2048),Object.assign(l.shadow.camera,{left:-29,right:29,bottom:-22,top:22,far:95}),l.shadow.bias=-28e-5,l.shadow.normalBias=.025;let d=new ic(15137279,16768428,1.65);l.layers.enable(1),d.layers.enable(1);let h=e1(e,p);s.add(l,d);let x=new Kt(new Wn(.41,.5,40),new xe({color:16772489,side:he}));x.rotation.x=-Math.PI/2,s.add(x);let g=new Ge(new xi(.075,6,4),new xe({color:16774061}),64);g.count=0,g.frustumCulled=!1,s.add(g);let m=Wv(),u=new ae,v=new Kt(new Ar(.4,28),new xe({transparent:!0,color:4144677,opacity:.22,depthWrite:!1}));v.rotation.x=-Math.PI/2,s.add(v);let w=new $,M=new $(0,0,1);function y(yt,Et,Nt){T==="lake"&&Et<-1.2||T==="forest"&&Nt<Bn.start||T==="bank"?(w.set(Ct(Et-.05,Nt)-Ct(Et+.05,Nt),.1,Ct(Et,Nt-.05)-Ct(Et,Nt+.05)).normalize(),yt.quaternion.setFromUnitVectors(M,w)):yt.rotation.set(-Math.PI/2,0,0)}let C,E,R,_,b,A,S=new qt(7375556),L=new qt(6642053),U=new qt(9150711),I,T,D,B,O,H,j=[],ht=[],st=[],et,ct=[],it,F,Y=null,J,X=[],at=[],St=[],z,At=0,It=-10,Lt=Hv(s),q=pm(s),Q=Am(s,Qn),G=0,tt=null,lt=null,gt=Lm(s),N=new $,P={wood:ks("wood"),stone:ks("stone")};for(let yt of Object.values(P))yt.visible=!1,yt.castShadow=!p,s.add(yt);let W=null;function rt(yt,Et){tt??={distance:O,angle:B,rot:D};let Nt=zi(Et),Ot=Math.atan2(Nt.x-yt.center.x,Nt.z-yt.center.z),Jt=Math.atan2(Math.sin(Ot-D),Math.cos(Ot-D)),Wt=Jt-Math.sign(Jt||1)*fn(Math.abs(Jt),1.1,Math.PI-1.1);W={start:O,angle:B,rot:D,turn:Wt,t:0,target:(yt.elite?10.1:9.1)+Math.max(0,1-n.aspect)*9,tilt:.515}}function k(yt){let Et=yt===5?14.7:yt===3?11.2:8.3,Nt=yt>1?Math.max(0,Math.min(1.6/n.aspect,1.52)-1):0;W={start:O,angle:B,t:0,target:Et*(1+Nt),tilt:yt>1?.435:.51}}let K=new oc,xt=new Yt,nt=new Gn(new $(0,1,0),0),_t=new $;function Rt(){let yt=i.clientWidth,Et=i.clientHeight;e.setPixelRatio(Math.min(p?1:1.6,devicePixelRatio,Math.sqrt((p?91e4:3e6)/(yt*Et)))),e.setSize(yt,Et,!1),n.aspect=yt/Et,n.updateProjectionMatrix()}function wt(){W=null,G=0,tt=null,D=0,B=T==="forest"?.41:T==="town"?.31:.255,O=T==="town"?21:16.8,T==="bank"&&(B=.216,O=17.94),T==="hall"&&(B=.235,O=13.6),et&&(O=3.82,B=.132,D=-.359)}function Pt(yt){yt&&!et?(et={rot:D,angle:B,distance:O},wt(),a.root.rotation.y=0):!yt&&et&&({rot:D,angle:B,distance:O}=et,et=null),st.forEach(({badge:Et})=>Et.visible=!yt)}function Vt(yt){a.setOutfit(yt==="winter"?"winter":yt==="school")}function Bt(yt,Et){if(H=yt,yt.charter&&!R&&(R=w1(s,Qn)),It=-10,T!==yt.scene){qv(r),T=yt.scene,ct=[],I=T==="hall"?B1(r,ct,t,yt):d1(r,T,Cs,t("sky.webp"),ct,h.uniforms),T!=="hall"&&h.bind(r),s.background.setHex(T==="hall"?16772309:10282749);for(let Jt of r.children)["grove","masonry"].includes(Jt.name)&&m.attach(Jt);Y=null,wt()}Vt(yt.outfit),j=[],ht=[],st=[],X=[],at=[],St=[],z=null,o.clear();let Nt=[...ct],Ot=new Map;F=J=C=null,E&&(E.course.visible=!1);for(let Jt of Et){let[Wt,Me]=Jt.key.split(":"),me=Number(Me),Ut,oe="",te=2.68,Xt=nr(Jt.x,T),Gt=ir(Jt.y,T),be;if(Wt==="hall"){Ut=new ne,oe="\u661F\u8F89\u5927\u5385",Xt=0,Gt=-14.6,te=3.62;let Ht=Qn("portal",({box:pe})=>pe(16777215,0,2.7,0,4.5,5.4,.2));Ht.castShadow=!1,Ht.material=Dm,Ut.add(Ht),be={x:0,z:-12}}else if(Wt==="npc"){let Ht=na(Me);Ut=Ht.root,oe=ia[Me].name,te=2.89,be={x:Xt,z:Gt,reach:1.74};let pe=v.clone();pe.position.y=.036,Ut.add(pe),p&&Ut.traverse(Ze=>Ze.castShadow=!1),St.push({npc:Ht,o:Jt,anchor:be})}else if(Wt==="dial")Ut=Gv(),z=Ut.children[1],oe="\u661F\u76D8",te=3.9,Gt=-8,Nt.push({x:Xt,z:Gt,r:1.54}),be={x:Xt,z:Gt+1.9};else if(Wt==="crop"){if(Ut=Cm(yt.plots[me]),Gt-=.75,M1(yt,me)[1]==="water"){be={x:Xt+.67,z:Gt-1.39};let Ht=Rm();Ut.add(Ht),at.push({drop:Ht,index:me,x:Xt,z:Gt})}else be={x:Xt,z:Gt,reach:1.45};yt.plots[me].type!=="grass"&&X.push({x:Xt,z:Gt})}else if(Wt==="home")Ut=Cs("cottage"),Ut.scale.setScalar(1.55),Ut.rotation.y=.19,Xt=-12.7,Gt=-7.25,oe="\u56DE\u5BB6",te=4.3,Nt.push({x:Xt,z:Gt,w:7.15,d:6.1}),be={x:Xt+.35,z:Gt+3.42};else if(Wt==="lodge"||Wt==="windmill"){b??=im(Qn,p);let Ht=ih[Wt];Xt=Ht.x,Gt=Ht.z,Ut=b[Wt],oe=Jt.title,te=Wt==="lodge"?3.32:2.44,Wt==="windmill"&&ht.push(Ut.getObjectByName("sails")),Nt.push(Ht),be=Ht.step,m.attach(Ut)}else if(Wt==="pet"||Wt==="mob"){let Ht=Wt==="pet"?Me==="hen"&&Jt.w<3?"chick":Me:hm[me][1];Ut=Ht==="owl"?b.foe:I1(Ht);let pe=Wt==="mob"&&me===zh;pe&&Ut.add(ks("crown")),Wt==="mob"&&(oe=um(me).name,te=pe?2.68:Ht==="owl"?2.75:Ht==="wolf"?2.22:1.76),Ht==="cat"&&(Xt=6.7,Gt=2.6),be={x:Xt,z:Gt,reach:Wt==="mob"?2.2:1.18},j.push({m:Ut,mob:Wt==="mob",i:me,key:Ht,x:Xt,z:Gt,size:pe?1.29:1})}else if(Wt==="watch")lt??=vm(Qn),Ut=lt.place(me,yt.patrolWins),Xt=me?Xc:-Xc,Gt=-2.6,Nt.push({x:Xt,z:Gt,r:.76}),be={x:Xt,z:Gt+1.03};else if(Wt==="beacon"){_??=$1(s,Qn,v,p),Ut=_.place(yt,me);let Ht=Fc[me],pe=wh(yt,Ht);te=pe?4:yt.beacons&Ht.bit?2.86:2.28,pe||(oe=Ht.name+(yt.daily.fires!==void 0&&!yt.mobHp[Ht.foe]?" \xB7 \u70B9\u706B":"")),Nt.push({x:Xt,z:Gt,r:1.19}),be={x:Xt,z:Gt+1.85}}else if(Wt==="site"){let Ht=yt.plotsTown[me];if(Ht){Ut=Cs(Ht.type),Ut.scale.setScalar(1.1+.13*Ht.lv),oe=v1[Ht.type].name+" "+Ht.lv,te=4.7;let pe=Ut.getObjectByName("sails");pe&&ht.push(pe)}else Ut=ks("site"),oe="\uFF0B \u5EFA\u9020",te=1.25;if(Gt-=.45,Ht){let pe=3.6*Ut.scale.x+.65;Nt.push({x:Xt,z:Gt,w:4.1*Ut.scale.x+.75,d:pe}),be={x:Xt,z:Gt+pe/2+.24}}}else if(Wt==="shop")Ut=Cs("market"),oe="\u5546\u5E97",Gt=-10,te=3.7,T==="town"&&(Xt=-10.4,Gt=-10.6),T==="coast"&&(Xt=-6.5,Gt=-6.3),Nt.push({x:Xt,z:Gt,w:4.8,d:3.86}),be={x:Xt,z:Gt+2.17};else if(Wt==="bridge")Ut=ks("sign"),Xt=15.18,Gt=vi.z-1.43,oe="\u98CE\u5E06\u6E2F",be={x:25.26,z:vi.z};else if(Wt==="pass"){Ut=ks("sign"),Xt=Bn.x+1.28,Gt=Bn.stop,oe=yt.daily.fires===7?"\u4E94\u5B54\u6865":"\u677E\u98CE\u9A7F",be={x:Bn.x,z:Gt};let Ht=Qn("pass-through",({box:pe})=>pe(16777215,-1.28,-.78,4,2.98,3.8,.26));Ht.castShadow=!1,Ht.material=Dm,Ut.add(Ht)}else if(Wt==="cargo"){let Ht=ns(T);Ut=D1(),F=Ut,Xt=-17.25,Gt=-16.65,F.traverse(pe=>pe.layers.enable(1)),p&&Ut.traverse(pe=>pe.castShadow=!1),oe=yt.daily.shipped?"\u5DF2\u53D1\u8239":"\u4EA4\u8D27",te=2.9,be={x:Ht.x,z:Ht.start-5.6}}else if(Wt==="sign")Ut=ks("sign"),Xt=10.2,Gt=-.8,oe="\u65C5\u884C",Nt.push({x:Xt,z:Gt,r:.48}),be={x:Xt,z:Gt+.87};else if(Wt==="ferry")E??=fm(s,Qn),Ut=E.boat,Xt=Os.x,Gt=Os.z,te=2.45,Ut.traverse(Ht=>Ht.layers.enable(1)),oe="\u90AE\u821F",be={x:ns("lake").x,z:Gt};else if(Wt==="fair")Ut=R.place(yt),oe="\u706F\u5BB4",Xt=Ls.x,Gt=Ls.z,te=4.02,Nt.push({x:Xt,z:Gt+.2,w:4.04,d:2.61}),be={x:Xt+1.06,z:Gt+2.14};else if(Wt==="post"){let Ht=zd(yt);Ut=lm(Ht,Qn),oe="\u90AE\u9A7F",Xt=4.74,Gt=-9.55,te=Ht===3?4.61:3.68,Nt.push({x:Xt,z:Gt,w:2.42,d:1.58}),be={x:Xt,z:Gt+1.35}}else if(Wt==="bell")C=cm(!!yt.belfry,Qn),Ut=C.root,Xt=sh.x,Gt=sh.z,oe="\u98CE\u94C3\u5CAC",te=yt.belfry?4.78:2.99,Nt.push(sh),be=r1;else if(Wt==="booth")Ut=Tm(yt.fishery,Qn),oe=Sm[yt.fishery-1].name,Xt=7.9,Gt=-6.32,te=3.72,be={x:Xt,z:Gt+2.2},Nt.push({x:Xt,z:Gt,w:5.4,d:3.49});else if(Wt==="fish")if(Ut=ks("fish"),oe="\u9493\u9C7C",te=1.6,T==="farm")Xt=17.8,be={x:15.45,z:Gt};else if(T==="lake"){let Ht=ns(T);Xt=Ht.x,Gt=Ht.end-1.2,be={x:Xt,z:Ht.end+.54}}else Gt=Br(T,Xt)-.64,be={x:Xt,z:Gt+1.94};else if(["wood","stone","chest"].includes(Wt)&&!yt.daily[Jt.key]){Ut=ks(Wt),Xt=nr(Jt.ax),Gt=ir(Jt.ay);let Ht=Wt==="stone"?1.4:1.11;Nt.push({x:Xt,z:Gt,r:Ht}),be={x:Xt,z:Gt,tolerance:2.4},Wt==="chest"&&(oe="\u63A2\u7D22",te=1.7)}if(!Ut)continue;Ot.set(Jt,be||{x:Xt,z:Gt}),["home","shop","site","cargo","booth","bell","beacon"].includes(Wt)&&m.attach(Ut);let wn=T==="lake"||T==="bank"||Wt==="pass"?Ct(Xt,Gt):0;if(Ut.position.set(Xt,wn,Gt),te+=wn,Ut.userData.key=Jt.key,o.add(Ut),oe){let Ht=Xv(oe);Ht.position.set(Xt,te,Gt+(Wt==="home"||Wt==="windmill"||Wt==="lodge"?2.85:.2)),Ht.userData.key=Jt.key,Wt==="cargo"&&(J=Ht,Ht.position.set(-14.52,te,-14.6)),(Wt==="bridge"||Wt==="hall"||Wt==="pass")&&(Ht.material.depthTest=!1,Ht.renderOrder=4),Wt==="npc"&&(St.at(-1).badge=Ht),o.add(Ht),st.push({badge:Ht,h:te})}}it=o1(T,Nt,Ot),o.updateMatrixWorld(),e.shadowMap.needsUpdate=!0}function Ct(yt,Et){return T==="farm"&&X.some(Nt=>Math.abs(yt-Nt.x)<1.53&&Math.abs(Et-Nt.z)<1.08)?.212:rh(T,{x:yt,z:Et})}function kt(yt,Et,Nt,Ot){if(x.visible=!!Nt,g.count=0,!Nt)return;let Jt=nr(Nt.x,T),Wt=ir(Nt.y,T);x.position.set(Jt,Ct(Jt,Wt)+.066,Wt),y(x,Jt,Wt);let Me=.43+Ot*1.6%.72;for(let me of Nt.points){let Ut=me.x-yt,oe=me.z-Et,te=Math.hypot(Ut,oe);for(;Me<te&&g.count<64;Me+=.72){let Xt=yt+Ut*Me/te,Gt=Et+oe*Me/te;g.setMatrixAt(g.count++,u.makeTranslation(Xt,Ct(Xt,Gt)+.16,Gt))}Me-=te,yt=me.x,Et=me.z}g.instanceMatrix.needsUpdate=!0}function Z(yt,Et,Nt,Ot,Jt,Wt=null,Me=null,me=null,Ut=null,oe=null){let te=Me?.battle,Xt=T==="hall"&&!et?fn(Math.atan(.36/n.aspect)*360/Math.PI,46,78):T==="bank"&&!et?fn(Math.atan(.54/n.aspect)*360/Math.PI,46,75):46,Gt=Ut?.letter?Math.min(Ot-Ut.start,10):null;Gt!==null&&(A??=rm(s)),A?.(Gt);let be=Gt!==null?sm(n,Gt):oe?53+Math.max(0,1-n.aspect)*24:Ut?.convoy?u1(n,Ut,Ot):Ut?.feast?S1(n,Ut,Ot):Ut?am(n,Ut):46+(Xt-46)*fn((O-8)/5.6,0,1);n.fov!==be&&(n.fov=be,n.updateProjectionMatrix());let wn=T==="lake"&&E?.tick(oe,Ot,n),Ht=Ut?.ride,pe=Ht?Ht.pose.cart+Ht.pos:oe?wn.x:nr(yt.x,T),Ze=Ht?Ke.z+Ke.feet:oe?wn.z:ir(yt.y,T),fi=Ht?Ke.y:oe?wn.y+.38:Ct(pe,Ze);a.root.position.set(pe,fi,Ze),v.position.set(pe,fi+.028,Ze),y(v,pe,Ze),C?.tick?.(Ot,Ot-(Ut?.struck??-15));let no=a.root.rotation.y,ls=(et?0:yt.heading||0)-no;a.root.rotation.y+=Math.atan2(Math.sin(ls),Math.cos(ls))*(Nt?1:Wt||te?.8:.4),(Et||Nt||et)&&(It=-10);let V=me&&wm(me);V&&(a.root.rotation.y=yt.heading),oe&&(a.root.rotation.y=E.boat.rotation.y),Ht&&(a.root.rotation.y=Ht.heading),Gt!==null&&(a.root.rotation.y=-2.63);let dt=Ht?{guard:!0,swing:Ht.pose.swing}:Gt!==null?{release:Gd(Gt)}:Me;if(a.animate(Ot,Ht?Ht.ready:Et>0,Ht?Ht.pose.swing!==null:Nt,Lt(a.root.position,(Ot-It)/2.75),Wt,dt,V,oe?E.hands:null,!!et),Q(me,V,a),q(Me),Wt&&(Wt.origin.y=fi),gt(Wt,a.spout(N)),P.wood.visible=P.stone.visible=!1,Wt?.applied&&P[Wt.kind]){let Ft=P[Wt.kind],ie=Wt.targets[0],ge=fn((Wt.progress-.6)/.4,0,1),Se=ge*ge*(3-2*ge);Ft.visible=!0,Ft.position.set(ie.x+(pe-ie.x)*Se*.67,(T==="lake"?Ct(ie.x,ie.z):0)+.63*Math.sin(ge*Math.PI),ie.z+(Ze-ie.z)*Se*.67),Ft.scale.setScalar(1-Se),Ft.rotation.y=ge*.87}let Tt=fn(Ot-At,0,.22);if(At=Ot,!te&&tt&&!(Me?.defeat&&Ot-Me.defeat.time<.52)&&(W={start:O,angle:B,rot:D,t:0,target:tt.distance,tilt:tt.angle,turn:tt.rot-D},tt=null),W){let Ft=W.t=Math.min(1,W.t+Tt*1.23),ie=Ft*Ft*(3-2*Ft);O=W.start+(W.target-W.start)*ie,B=W.angle+(W.tilt-W.angle)*ie,W.turn&&(D=W.rot+W.turn*ie),Ft===1&&(W=null)}for(let{drop:Ft,index:ie,x:ge,z:Se}of at)Ft.position.y=1.06+.075*Math.sin(2.7*Ot+ge),Ft.visible=!(Wt?.kind==="water"&&Wt.targets.some(le=>le.x===ge&&le.z===Se)),Ft.scale.setScalar((H.plots[ie].age?.55:.49)*fn(O/12,.76,1.26));for(let{npc:Ft,o:ie,anchor:ge,badge:Se}of St){let le=Ft.root.position;ge.x=nr(ie.x,T),ge.z=ir(ie.y,T);let re=ge.x-le.x,Ce=ge.z-le.z,_e=Math.hypot(re,Ce),hn=_e>.015,fs=Math.hypot(pe-le.x,Ze-le.z)<4.1;if(hn){let Oe=Math.min(1,Tt*2.25/_e);le.x+=re*Oe,le.z+=Ce*Oe,Se.position.x=le.x,Se.position.z=le.z+.2}let Vs=(hn?Math.atan2(re,Ce):fs?Math.atan2(pe-le.x,Ze-le.z):Math.atan2(-le.x,13))-Ft.root.rotation.y;Ft.root.rotation.y+=Math.atan2(Math.sin(Vs),Math.cos(Vs))*.28,Ft.animate(Ot,hn,!hn&&fs)}z&&(z.rotation.set(.28*Math.sin(Ot),Ot*.68,.37),z.position.y=2.17+Math.sin(Ot*1.72)*.08);let bt=te&&dm(Me);T==="bank"&&b.animate(H,Ot,bt);for(let{m:Ft,mob:ie,key:ge,i:Se,x:le,z:re,size:Ce}of j)if(ie&&bt&&Se===te.index){Ft.position.set(le+bt.dx,bt.lift,re+bt.dz),Ft.rotation.set(bt.pitch,bt.aim+bt.turn,bt.roll,"YXZ");let _e=Ce/Math.sqrt(bt.squash);Ft.scale.set(_e,bt.squash*Ce,_e)}else Ft.position.set(le,ie&&ge!=="wolf"?.16+.16*Math.sin(Ot*3+le):0,re),Ft.rotation.set(0,ie?Math.atan2(pe-le,Ze-re):Math.sin(Ot*.78+le)*.32,0),Ft.scale.set(Ce,Ce*(1+.025*Math.sin(Ot*3+le)),Ce);for(let Ft of ht)Ft.rotation.z=Ot*.38+(T==="bank"&&H.daily.east?.pay?Ot*.32:0);for(let{badge:Ft,h:ie}of st)if(Ft.position.y=ie+.063*Math.sin(Ot*2+Ft.position.x),Ft.visible=!et&&!me&&!Ut&&!oe,T==="bank"&&te&&(Ft.visible=!1),Ft.userData.key.startsWith("mob:")&&(Ft.visible=!et&&!te&&!me&&!Ut),Ft.userData.key.startsWith("beacon:")&&(Ft.visible=!et&&!te&&!Ut),T==="hall"){let ge=fn(n.position.distanceTo(Ft.position)/14,.5,1);Ft.scale.set(3.55*ge,1.04*ge,1)}let mt=0;if(F){let Ft=H.daily.shipped?fn((Ot-(Y??Ot-13))/12,0,1):0,ie=Ft*Ft*(3-2*Ft);mt=4*Ft*(1-Ft)*fn((Ft-.17)*3,0,1),F.position.set(-17.25-ie*17,-.44+.065*Math.sin(Ot*1.35),-16.65-ie*22),F.rotation.set(Math.sin(Ot*1.82)*.013,-Math.min(1,Ft*1.8)*2.5,Math.sin(Ot*1.25)*.022),J&&(J.visible=!et&&!me&&(!H.daily.shipped||Ft>=.7))}kt(pe,Ze,Jt,Ot);let zt=(T==="farm"?2.65*fn((pe+9)/9,.28,1):T==="coast"?3.9:0)*fn((O-9)/7,0,1)*Math.min(n.aspect/1.6,1);G=fn(G+(te?1:-1)*Tt*2.1,0,1);let $t=te?G*.46:0,se=pe-zt*Math.cos(D)*(1-G)+((te?.center.x??pe)-pe)*$t,Qt=Ze+zt*Math.sin(D)*(1-G)+((te?.center.z??Ze)-Ze)*$t,ce=((et?1.045:1.13)+Math.max(0,O-5)*.15)*(1-G)+G*.68+fi,fe=O*Math.cos(B);!Ut&&!oe&&(n.position.set(se+fe*Math.sin(D),ce+O*Math.sin(B),Qt+fe*Math.cos(D)),T==="lake"&&(n.position.y=Math.max(n.position.y,xc(n.position.x,n.position.z)+1.48)),T==="bank"&&(n.position.y=Math.max(n.position.y,Ct(n.position.x,n.position.z)+1.44)),n.lookAt(se,ce,Qt));for(let Ft of o.children){let ie=Ft.userData.key;ie?.startsWith("watch:")&&(Ft.visible=!Ut?.feast),ie==="pass"&&(Ft.visible=!Ut&&!te&&!et),ie==="fish"&&(Ft.visible=!me&&!et&&!Ut&&!oe),ie==="ferry"&&!Ft.isSprite&&(Ft.visible=!me),!Ft.isSprite&&(T==="coast"&&(ie==="shop"||ie==="booth")||T==="farm"&&ie==="stone:9")&&(Ft.visible=!me)}if(me){let Ft=T==="farm",ie=fn((n.aspect-.45)/.62,0,1),ge=Ft?-.87+.19*ie:T==="lake"?.68+.21*ie:-.67-.2*ie,Se=9.28+Math.max(0,1-n.aspect)*11,le=pe+(Ft?2.62:0),re=Ze-(Ft?0:2.62),Ce=(Ft?.34:.268)+.047*(1-ie),_e=.65*Math.max(V.wind,V.back);n.position.set(le+Se*Math.cos(Ce)*Math.sin(ge),.41+_e*.45+Se*Math.sin(Ce),re+Se*Math.cos(Ce)*Math.cos(ge)),n.lookAt(le,.41+_e,re)}let ee=T==="hall"?0:fn((H.minutes-1020)/173,0,1);T==="hall"?I(Ot,n,H):oe?I(Ot,E.boat,1,ee):I?.(Ot,F,mt,ee,!!(Ht||Ut?.relay)),m.update(n,e.domElement,oe||Ut?.convoy||Ut?.letter?null:a.root.position),s.fog.far=T==="lake"?136:110,s.fog.color.setHex(12183797).lerp(L,ee),l.color.setHex(16775399).lerp(U,ee),d.color.setHex(15137279).lerp(S,ee),d.groundColor.setHex(16768428).lerp(L,ee),Sd.value=Math.min(1,ee*1.48),R?.animate(H,Ot,ee,a.root.position),_?.tick(H,et?null:Me,Ot,ee,a.root.position,Ut),T==="town"&&H.patrolWins&&lt.animate(Ot,ee),l.intensity=2.1-ee*1.1,d.intensity=1.65-.47*ee,T!=="hall"&&h.update(s,n,Ot,oe?E.boat:_?.wagon??F,ee,T==="lake"&&H.daily.feast),e.render(s,n)}function ft(yt,Et){xt.set(yt/i.clientWidth*2-1,1-Et/i.clientHeight*2),K.setFromCamera(xt,n);let Nt=K.intersectObjects(o.children.filter(Jt=>Jt.visible&&!(H.daily.shipped&&Jt===F)),!0)[0];if(Nt){let Jt=Nt.object;for(;Jt&&!Jt.userData.key;)Jt=Jt.parent;if(Jt)return{key:Jt.userData.key}}if(T==="lake"||T==="bank"){let Jt=K.intersectObject(r.getObjectByName("terrain"),!1)[0]?.point;if(Jt&&(T==="bank"||Jt.x<-1.3))return Zo(Jt,T)}let Ot=K.ray.intersectPlane(nt,_t);if(!(!Ot||Math.abs(Ot.x)>36||Math.abs(Ot.z)>22)){if(T==="farm"&&Ot.x>15&&Math.abs(Ot.z-vi.z)<2.2){if(Ot.x>23.8)return{key:"bridge"};Ot.z=vi.z}return Zo(Ot,T)}}function ut(yt,Et){W=tt=null,D-=yt*.006,B=fn(B+Et*.005,.065,1.17)}function ot(yt){W=tt=null,O=fn(O*Math.exp(yt*.0011),3.35,T==="hall"?13.6:29)}function pt(yt,Et){let Nt=nr(yt,T),Ot=ir(Et,T);return _t.set(Nt,2.25+(T==="lake"?Ct(Nt,Ot):0),Ot).project(n),[fn(50+_t.x*50,9,91),fn(50-_t.y*50,18,84)]}function vt(yt,Et){return[yt*Math.cos(D)+Et*Math.sin(D),Et*Math.cos(D)-yt*Math.sin(D)]}e.domElement.style.removeProperty("display"),i.append(e.domElement);function Dt(yt,Et){_?.ignite(yt,Et),tt=null,W={start:O,angle:B,rot:D,t:0,target:10.62+Math.max(0,1-n.aspect)*3.6,tilt:.244,turn:-D+.46}}return{rotate:ut,zoom:ot,reset:wt,resize:Rt,sync:Bt,draw:Z,pick:ft,direction:vt,outfit:Vt,labelPoint:pt,portrait:Pt,frameField:k,frameBattle:rt,ignite:Dt,get walker(){return it},depart(yt){Y=yt},pray(yt){It=yt}}};})();
