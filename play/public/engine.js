(()=>{/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var hd=0,bf=1,fd=2;var wa=1,ud=2,Li=3,ji=0,an=1,ae=2,ts=0,Js=1,Di=2,Sf=3,wf=4,dd=5,Ms=100,pd=101,md=102,gd=103,xd=104,_d=200,yd=201,vd=202,Md=203,Cc=204,Rc=205,bd=206,Sd=207,wd=208,Td=209,Ed=210,Ad=211,Cd=212,Rd=213,Id=214,sl=0,rl=1,ol=2,$s=3,al=4,cl=5,ll=6,hl=7,fl=0,Pd=1,Ld=2,es=0,Dd=1,Ud=2,Nd=3,Fd=4,Bd=5,Od=6,zd=7;var Tf=300,nr=301,ir=302,ul=303,dl=304,Ta=306,bs=1e3,vs=1001,Wr=1002,In=1003,kd=1004;var Ea=1005;var Sn=1006,pl=1007;var ii=1008;var vi=1009,Ef=1010,Af=1011,so=1012,ml=1013,Es=1014,Mi=1015,ro=1016,gl=1017,xl=1018,oo=1020,Cf=35902,Rf=35899,If=1021,Pf=1022,Ln=1023,Xr=1026,ao=1027,_l=1028,yl=1029,Lf=1030,vl=1031;var Ml=1033,Aa=33776,Ca=33777,Ra=33778,Ia=33779,bl=35840,Sl=35841,wl=35842,Tl=35843,El=36196,Al=37492,Cl=37496,Rl=37808,Il=37809,Pl=37810,Ll=37811,Dl=37812,Ul=37813,Nl=37814,Fl=37815,Bl=37816,Ol=37817,zl=37818,kl=37819,Vl=37820,Gl=37821,Hl=36492,Wl=36494,Xl=36495,ql=36283,Yl=36284,Zl=36285,Jl=36286;var $o=2300,Ic=2301,Ec=2302,df=2400,pf=2401,mf=2402;var Vd=3200,Gd=3201;var $l=0,Hd=1,ns="",xe="srgb",Ks="srgb-linear",Ko="linear",ve="srgb";var Zs=7680;var gf=519,Wd=512,Xd=513,qd=514,Df=515,Yd=516,Zd=517,Jd=518,$d=519,Pc=35044,sr=35048;var Uf="300 es",_i=2e3,jo=2001;var Qi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},fn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Du=1234567,qo=Math.PI/180,qr=180/Math.PI;function $i(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(fn[i&255]+fn[i>>8&255]+fn[i>>16&255]+fn[i>>24&255]+"-"+fn[t&255]+fn[t>>8&255]+"-"+fn[t>>16&15|64]+fn[t>>24&255]+"-"+fn[e&63|128]+fn[e>>8&255]+"-"+fn[e>>16&255]+fn[e>>24&255]+fn[n&255]+fn[n>>8&255]+fn[n>>16&255]+fn[n>>24&255]).toLowerCase()}function ue(i,t,e){return Math.max(t,Math.min(e,i))}function Nf(i,t){return(i%t+t)%t}function G0(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function H0(i,t,e){return i!==t?(e-i)/(t-i):0}function Yo(i,t,e){return(1-e)*i+e*t}function W0(i,t,e,n){return Yo(i,t,1-Math.exp(-e*n))}function X0(i,t=1){return t-Math.abs(Nf(i,t*2)-t)}function q0(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Y0(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Z0(i,t){return i+Math.floor(Math.random()*(t-i+1))}function J0(i,t){return i+Math.random()*(t-i)}function $0(i){return i*(.5-Math.random())}function K0(i){i!==void 0&&(Du=i);let t=Du+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function j0(i){return i*qo}function Q0(i){return i*qr}function tm(i){return(i&i-1)===0&&i!==0}function em(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function nm(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function im(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),f=o((t-n)/2),d=r((n-t)/2),g=o((n-t)/2);switch(s){case"XYX":i.set(a*h,c*u,c*f,a*l);break;case"YZY":i.set(c*f,a*h,c*u,a*l);break;case"ZXZ":i.set(c*u,c*f,a*h,a*l);break;case"XZX":i.set(a*h,c*g,c*d,a*l);break;case"YXY":i.set(c*d,a*h,c*g,a*l);break;case"ZYZ":i.set(c*g,c*d,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function xi(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ye(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var As={DEG2RAD:qo,RAD2DEG:qr,generateUUID:$i,clamp:ue,euclideanModulo:Nf,mapLinear:G0,inverseLerp:H0,lerp:Yo,damp:W0,pingpong:X0,smoothstep:q0,smootherstep:Y0,randInt:Z0,randFloat:J0,randFloatSpread:$0,seededRandom:K0,degToRad:j0,radToDeg:Q0,isPowerOfTwo:tm,ceilPowerOfTwo:em,floorPowerOfTwo:nm,setQuaternionFromProperEuler:im,normalize:ye,denormalize:xi},Xt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ue(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ue(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},sn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],d=r[o+1],g=r[o+2],x=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=g,t[e+3]=x;return}if(u!==x||c!==f||l!==d||h!==g){let p=1-a,m=c*f+l*d+h*g+u*x,y=m>=0?1:-1,R=1-m*m;if(R>Number.EPSILON){let S=Math.sqrt(R),E=Math.atan2(S,m*y);p=Math.sin(p*E)/S,a=Math.sin(a*E)/S}let w=a*y;if(c=c*p+f*w,l=l*p+d*w,h=h*p+g*w,u=u*p+x*w,p===1-a){let S=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=S,l*=S,h*=S,u*=S}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return t[e]=a*g+h*u+c*d-l*f,t[e+1]=c*g+h*f+l*u-a*d,t[e+2]=l*g+h*d+a*f-c*u,t[e+3]=h*g-a*u-c*f-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),f=c(n/2),d=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"YZX":this._x=f*h*u+l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u-f*d*g;break;case"XZY":this._x=f*h*u-l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ue(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,f=Math.sin(e*h)/l;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},K=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Uu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Uu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this.z=ue(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this.z=ue(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ue(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return zh.copy(this).projectOnVector(t),this.sub(zh)}reflect(t){return this.sub(zh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ue(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},zh=new K,Uu=new sn,re=class i{constructor(t,e,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],x=s[0],p=s[3],m=s[6],y=s[1],R=s[4],w=s[7],S=s[2],E=s[5],C=s[8];return r[0]=o*x+a*y+c*S,r[3]=o*p+a*R+c*E,r[6]=o*m+a*w+c*C,r[1]=l*x+h*y+u*S,r[4]=l*p+h*R+u*E,r[7]=l*m+h*w+u*C,r[2]=f*x+d*y+g*S,r[5]=f*p+d*R+g*E,r[8]=f*m+d*w+g*C,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,f=a*c-h*r,d=l*r-o*c,g=e*u+n*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=u*x,t[1]=(s*l-h*n)*x,t[2]=(a*n-s*o)*x,t[3]=f*x,t[4]=(h*e-s*c)*x,t[5]=(s*r-a*e)*x,t[6]=d*x,t[7]=(n*c-l*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(kh.makeScale(t,e)),this}rotate(t){return this.premultiply(kh.makeRotation(-t)),this}translate(t,e){return this.premultiply(kh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},kh=new re;function Ff(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Yr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Kd(){let i=Yr("canvas");return i.style.display="block",i}var Nu={};function Zr(i){i in Nu||(Nu[i]=!0,console.warn(i))}function jd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Fu=new re().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Bu=new re().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function sm(){let i={enabled:!0,workingColorSpace:Ks,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ve&&(s.r=Ki(s.r),s.g=Ki(s.g),s.b=Ki(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ve&&(s.r=Hr(s.r),s.g=Hr(s.g),s.b=Hr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ns?Ko:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Zr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Zr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ks]:{primaries:t,whitePoint:n,transfer:Ko,toXYZ:Fu,fromXYZ:Bu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:xe},outputColorSpaceConfig:{drawingBufferColorSpace:xe}},[xe]:{primaries:t,whitePoint:n,transfer:ve,toXYZ:Fu,fromXYZ:Bu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:xe}}}),i}var pe=sm();function Ki(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Hr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Tr,Lc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Tr===void 0&&(Tr=Yr("canvas")),Tr.width=t.width,Tr.height=t.height;let s=Tr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Tr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Yr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ki(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ki(e[n]/255)*255):e[n]=Ki(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},rm=0,Jr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:rm++}),this.uuid=$i(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Vh(s[o].image)):r.push(Vh(s[o]))}else r=Vh(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Vh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Lc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var om=0,Gh=new K,dn=class i extends Qi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=vs,s=vs,r=Sn,o=ii,a=Ln,c=vi,l=i.DEFAULT_ANISOTROPY,h=ns){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:om++}),this.uuid=$i(),this.name="",this.source=new Jr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Xt(0,0),this.repeat=new Xt(1,1),this.center=new Xt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new re,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Gh).x}get height(){return this.source.getSize(Gh).y}get depth(){return this.source.getSize(Gh).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Tf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case bs:t.x=t.x-Math.floor(t.x);break;case vs:t.x=t.x<0?0:1;break;case Wr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case bs:t.y=t.y-Math.floor(t.y);break;case vs:t.y=t.y<0?0:1;break;case Wr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};dn.DEFAULT_IMAGE=null;dn.DEFAULT_MAPPING=Tf;dn.DEFAULT_ANISOTROPY=1;var _e=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],g=c[9],x=c[2],p=c[6],m=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(g+p)<.1&&Math.abs(l+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let R=(l+1)/2,w=(d+1)/2,S=(m+1)/2,E=(h+f)/4,C=(u+x)/4,P=(g+p)/4;return R>w&&R>S?R<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(R),s=E/n,r=C/n):w>S?w<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),n=E/s,r=P/s):S<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),n=C/r,s=P/r),this.set(n,s,r,e),this}let y=Math.sqrt((p-g)*(p-g)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(p-g)/y,this.y=(u-x)/y,this.z=(f-h)/y,this.w=Math.acos((l+d+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this.z=ue(this.z,t.z,e.z),this.w=ue(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this.z=ue(this.z,t,e),this.w=ue(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ue(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Dc=class extends Qi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Sn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new _e(0,0,t,e),this.scissorTest=!1,this.viewport=new _e(0,0,t,e);let s={width:t,height:e,depth:n.depth},r=new dn(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:Sn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Jr(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},$n=class extends Dc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Qo=class extends dn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=In,this.minFilter=In,this.wrapR=vs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Uc=class extends dn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=In,this.minFilter=In,this.wrapR=vs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ii=class{constructor(t=new K(1/0,1/0,1/0),e=new K(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(pi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(pi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=pi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,pi):pi.fromBufferAttribute(r,o),pi.applyMatrix4(t.matrixWorld),this.expandByPoint(pi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Qa.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Qa.copy(n.boundingBox)),Qa.applyMatrix4(t.matrixWorld),this.union(Qa)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,pi),pi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Fo),tc.subVectors(this.max,Fo),Er.subVectors(t.a,Fo),Ar.subVectors(t.b,Fo),Cr.subVectors(t.c,Fo),ps.subVectors(Ar,Er),ms.subVectors(Cr,Ar),Ws.subVectors(Er,Cr);let e=[0,-ps.z,ps.y,0,-ms.z,ms.y,0,-Ws.z,Ws.y,ps.z,0,-ps.x,ms.z,0,-ms.x,Ws.z,0,-Ws.x,-ps.y,ps.x,0,-ms.y,ms.x,0,-Ws.y,Ws.x,0];return!Hh(e,Er,Ar,Cr,tc)||(e=[1,0,0,0,1,0,0,0,1],!Hh(e,Er,Ar,Cr,tc))?!1:(ec.crossVectors(ps,ms),e=[ec.x,ec.y,ec.z],Hh(e,Er,Ar,Cr,tc))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,pi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(pi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Wi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Wi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Wi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Wi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Wi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Wi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Wi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Wi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Wi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Wi=[new K,new K,new K,new K,new K,new K,new K,new K],pi=new K,Qa=new Ii,Er=new K,Ar=new K,Cr=new K,ps=new K,ms=new K,Ws=new K,Fo=new K,tc=new K,ec=new K,Xs=new K;function Hh(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Xs.fromArray(i,r);let a=s.x*Math.abs(Xs.x)+s.y*Math.abs(Xs.y)+s.z*Math.abs(Xs.z),c=t.dot(Xs),l=e.dot(Xs),h=n.dot(Xs);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var am=new Ii,Bo=new K,Wh=new K,Pi=class{constructor(t=new K,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):am.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Bo.subVectors(t,this.center);let e=Bo.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Bo,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Wh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Bo.copy(t.center).add(Wh)),this.expandByPoint(Bo.copy(t.center).sub(Wh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Xi=new K,Xh=new K,nc=new K,gs=new K,qh=new K,ic=new K,Yh=new K,js=class{constructor(t=new K,e=new K(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Xi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Xi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Xi.copy(this.origin).addScaledVector(this.direction,e),Xi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Xh.copy(t).add(e).multiplyScalar(.5),nc.copy(e).sub(t).normalize(),gs.copy(this.origin).sub(Xh);let r=t.distanceTo(e)*.5,o=-this.direction.dot(nc),a=gs.dot(this.direction),c=-gs.dot(nc),l=gs.lengthSq(),h=Math.abs(1-o*o),u,f,d,g;if(h>0)if(u=o*c-a,f=o*a-c,g=r*h,u>=0)if(f>=-g)if(f<=g){let x=1/h;u*=x,f*=x,d=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=g?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Xh).addScaledVector(nc,f),d}intersectSphere(t,e){Xi.subVectors(t.center,this.origin);let n=Xi.dot(this.direction),s=Xi.dot(Xi)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Xi)!==null}intersectTriangle(t,e,n,s,r){qh.subVectors(e,t),ic.subVectors(n,t),Yh.crossVectors(qh,ic);let o=this.direction.dot(Yh),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;gs.subVectors(this.origin,t);let c=a*this.direction.dot(ic.crossVectors(gs,ic));if(c<0)return null;let l=a*this.direction.dot(qh.cross(gs));if(l<0||c+l>o)return null;let h=-a*gs.dot(Yh);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ne=class i{constructor(t,e,n,s,r,o,a,c,l,h,u,f,d,g,x,p){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,u,f,d,g,x,p)}set(t,e,n,s,r,o,a,c,l,h,u,f,d,g,x,p){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=c,m[2]=l,m[6]=h,m[10]=u,m[14]=f,m[3]=d,m[7]=g,m[11]=x,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Rr.setFromMatrixColumn(t,0).length(),r=1/Rr.setFromMatrixColumn(t,1).length(),o=1/Rr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,d=o*u,g=a*h,x=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=d+g*l,e[5]=f-x*l,e[9]=-a*c,e[2]=x-f*l,e[6]=g+d*l,e[10]=o*c}else if(t.order==="YXZ"){let f=c*h,d=c*u,g=l*h,x=l*u;e[0]=f+x*a,e[4]=g*a-d,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-g,e[6]=x+f*a,e[10]=o*c}else if(t.order==="ZXY"){let f=c*h,d=c*u,g=l*h,x=l*u;e[0]=f-x*a,e[4]=-o*u,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*h,e[9]=x-f*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let f=o*h,d=o*u,g=a*h,x=a*u;e[0]=c*h,e[4]=g*l-d,e[8]=f*l+x,e[1]=c*u,e[5]=x*l+f,e[9]=d*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let f=o*c,d=o*l,g=a*c,x=a*l;e[0]=c*h,e[4]=x-f*u,e[8]=g*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=d*u+g,e[10]=f-x*u}else if(t.order==="XZY"){let f=o*c,d=o*l,g=a*c,x=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=f*u+x,e[5]=o*h,e[9]=d*u-g,e[2]=g*u-d,e[6]=a*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(cm,t,lm)}lookAt(t,e,n){let s=this.elements;return zn.subVectors(t,e),zn.lengthSq()===0&&(zn.z=1),zn.normalize(),xs.crossVectors(n,zn),xs.lengthSq()===0&&(Math.abs(n.z)===1?zn.x+=1e-4:zn.z+=1e-4,zn.normalize(),xs.crossVectors(n,zn)),xs.normalize(),sc.crossVectors(zn,xs),s[0]=xs.x,s[4]=sc.x,s[8]=zn.x,s[1]=xs.y,s[5]=sc.y,s[9]=zn.y,s[2]=xs.z,s[6]=sc.z,s[10]=zn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],x=n[6],p=n[10],m=n[14],y=n[3],R=n[7],w=n[11],S=n[15],E=s[0],C=s[4],P=s[8],_=s[12],v=s[1],b=s[5],M=s[9],D=s[13],O=s[2],A=s[6],T=s[10],F=s[14],k=s[3],G=s[7],Z=s[11],j=s[15];return r[0]=o*E+a*v+c*O+l*k,r[4]=o*C+a*b+c*A+l*G,r[8]=o*P+a*M+c*T+l*Z,r[12]=o*_+a*D+c*F+l*j,r[1]=h*E+u*v+f*O+d*k,r[5]=h*C+u*b+f*A+d*G,r[9]=h*P+u*M+f*T+d*Z,r[13]=h*_+u*D+f*F+d*j,r[2]=g*E+x*v+p*O+m*k,r[6]=g*C+x*b+p*A+m*G,r[10]=g*P+x*M+p*T+m*Z,r[14]=g*_+x*D+p*F+m*j,r[3]=y*E+R*v+w*O+S*k,r[7]=y*C+R*b+w*A+S*G,r[11]=y*P+R*M+w*T+S*Z,r[15]=y*_+R*D+w*F+S*j,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],f=t[10],d=t[14],g=t[3],x=t[7],p=t[11],m=t[15];return g*(+r*c*u-s*l*u-r*a*f+n*l*f+s*a*d-n*c*d)+x*(+e*c*d-e*l*f+r*o*f-s*o*d+s*l*h-r*c*h)+p*(+e*l*u-e*a*d-r*o*u+n*o*d+r*a*h-n*l*h)+m*(-s*a*h-e*c*u+e*a*f+s*o*u-n*o*f+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],f=t[10],d=t[11],g=t[12],x=t[13],p=t[14],m=t[15],y=u*p*l-x*f*l+x*c*d-a*p*d-u*c*m+a*f*m,R=g*f*l-h*p*l-g*c*d+o*p*d+h*c*m-o*f*m,w=h*x*l-g*u*l+g*a*d-o*x*d-h*a*m+o*u*m,S=g*u*c-h*x*c-g*a*f+o*x*f+h*a*p-o*u*p,E=e*y+n*R+s*w+r*S;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/E;return t[0]=y*C,t[1]=(x*f*r-u*p*r-x*s*d+n*p*d+u*s*m-n*f*m)*C,t[2]=(a*p*r-x*c*r+x*s*l-n*p*l-a*s*m+n*c*m)*C,t[3]=(u*c*r-a*f*r-u*s*l+n*f*l+a*s*d-n*c*d)*C,t[4]=R*C,t[5]=(h*p*r-g*f*r+g*s*d-e*p*d-h*s*m+e*f*m)*C,t[6]=(g*c*r-o*p*r-g*s*l+e*p*l+o*s*m-e*c*m)*C,t[7]=(o*f*r-h*c*r+h*s*l-e*f*l-o*s*d+e*c*d)*C,t[8]=w*C,t[9]=(g*u*r-h*x*r-g*n*d+e*x*d+h*n*m-e*u*m)*C,t[10]=(o*x*r-g*a*r+g*n*l-e*x*l-o*n*m+e*a*m)*C,t[11]=(h*a*r-o*u*r-h*n*l+e*u*l+o*n*d-e*a*d)*C,t[12]=S*C,t[13]=(h*x*s-g*u*s+g*n*f-e*x*f-h*n*p+e*u*p)*C,t[14]=(g*a*s-o*x*s-g*n*c+e*x*c+o*n*p-e*a*p)*C,t[15]=(o*u*s-h*a*s+h*n*c-e*u*c-o*n*f+e*a*f)*C,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,f=r*l,d=r*h,g=r*u,x=o*h,p=o*u,m=a*u,y=c*l,R=c*h,w=c*u,S=n.x,E=n.y,C=n.z;return s[0]=(1-(x+m))*S,s[1]=(d+w)*S,s[2]=(g-R)*S,s[3]=0,s[4]=(d-w)*E,s[5]=(1-(f+m))*E,s[6]=(p+y)*E,s[7]=0,s[8]=(g+R)*C,s[9]=(p-y)*C,s[10]=(1-(f+x))*C,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Rr.set(s[0],s[1],s[2]).length(),o=Rr.set(s[4],s[5],s[6]).length(),a=Rr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],mi.copy(this);let l=1/r,h=1/o,u=1/a;return mi.elements[0]*=l,mi.elements[1]*=l,mi.elements[2]*=l,mi.elements[4]*=h,mi.elements[5]*=h,mi.elements[6]*=h,mi.elements[8]*=u,mi.elements[9]*=u,mi.elements[10]*=u,e.setFromRotationMatrix(mi),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=_i,c=!1){let l=this.elements,h=2*r/(e-t),u=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s),g,x;if(c)g=r/(o-r),x=o*r/(o-r);else if(a===_i)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===jo)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=_i,c=!1){let l=this.elements,h=2/(e-t),u=2/(n-s),f=-(e+t)/(e-t),d=-(n+s)/(n-s),g,x;if(c)g=1/(o-r),x=o/(o-r);else if(a===_i)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===jo)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Rr=new K,mi=new ne,cm=new K(0,0,0),lm=new K(1,1,1),xs=new K,sc=new K,zn=new K,Ou=new ne,zu=new sn,pn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(ue(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ue(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ue(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ue(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(ue(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-ue(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Ou.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ou,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return zu.setFromEuler(this),this.setFromQuaternion(zu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};pn.DEFAULT_ORDER="XYZ";var $r=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},hm=0,ku=new K,Ir=new sn,qi=new ne,rc=new K,Oo=new K,fm=new K,um=new sn,Vu=new K(1,0,0),Gu=new K(0,1,0),Hu=new K(0,0,1),Wu={type:"added"},dm={type:"removed"},Pr={type:"childadded",child:null},Zh={type:"childremoved",child:null},Le=class i extends Qi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:hm++}),this.uuid=$i(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new K,e=new pn,n=new sn,s=new K(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ne},normalMatrix:{value:new re}}),this.matrix=new ne,this.matrixWorld=new ne,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new $r,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ir.setFromAxisAngle(t,e),this.quaternion.multiply(Ir),this}rotateOnWorldAxis(t,e){return Ir.setFromAxisAngle(t,e),this.quaternion.premultiply(Ir),this}rotateX(t){return this.rotateOnAxis(Vu,t)}rotateY(t){return this.rotateOnAxis(Gu,t)}rotateZ(t){return this.rotateOnAxis(Hu,t)}translateOnAxis(t,e){return ku.copy(t).applyQuaternion(this.quaternion),this.position.add(ku.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Vu,t)}translateY(t){return this.translateOnAxis(Gu,t)}translateZ(t){return this.translateOnAxis(Hu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(qi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?rc.copy(t):rc.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Oo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?qi.lookAt(Oo,rc,this.up):qi.lookAt(rc,Oo,this.up),this.quaternion.setFromRotationMatrix(qi),s&&(qi.extractRotation(s.matrixWorld),Ir.setFromRotationMatrix(qi),this.quaternion.premultiply(Ir.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Wu),Pr.child=t,this.dispatchEvent(Pr),Pr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(dm),Zh.child=t,this.dispatchEvent(Zh),Zh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),qi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),qi.multiply(t.parent.matrixWorld)),t.applyMatrix4(qi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Wu),Pr.child=t,this.dispatchEvent(Pr),Pr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Oo,t,fm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Oo,um,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Le.DEFAULT_UP=new K(0,1,0);Le.DEFAULT_MATRIX_AUTO_UPDATE=!0;Le.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var gi=new K,Yi=new K,Jh=new K,Zi=new K,Lr=new K,Dr=new K,Xu=new K,$h=new K,Kh=new K,jh=new K,Qh=new _e,tf=new _e,ef=new _e,Ji=class i{constructor(t=new K,e=new K,n=new K){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),gi.subVectors(t,e),s.cross(gi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){gi.subVectors(s,e),Yi.subVectors(n,e),Jh.subVectors(t,e);let o=gi.dot(gi),a=gi.dot(Yi),c=gi.dot(Jh),l=Yi.dot(Yi),h=Yi.dot(Jh),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(l*c-a*h)*f,g=(o*h-a*c)*f;return r.set(1-d-g,g,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Zi)===null?!1:Zi.x>=0&&Zi.y>=0&&Zi.x+Zi.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,Zi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Zi.x),c.addScaledVector(o,Zi.y),c.addScaledVector(a,Zi.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return Qh.setScalar(0),tf.setScalar(0),ef.setScalar(0),Qh.fromBufferAttribute(t,e),tf.fromBufferAttribute(t,n),ef.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Qh,r.x),o.addScaledVector(tf,r.y),o.addScaledVector(ef,r.z),o}static isFrontFacing(t,e,n,s){return gi.subVectors(n,e),Yi.subVectors(t,e),gi.cross(Yi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return gi.subVectors(this.c,this.b),Yi.subVectors(this.a,this.b),gi.cross(Yi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Lr.subVectors(s,n),Dr.subVectors(r,n),$h.subVectors(t,n);let c=Lr.dot($h),l=Dr.dot($h);if(c<=0&&l<=0)return e.copy(n);Kh.subVectors(t,s);let h=Lr.dot(Kh),u=Dr.dot(Kh);if(h>=0&&u<=h)return e.copy(s);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(Lr,o);jh.subVectors(t,r);let d=Lr.dot(jh),g=Dr.dot(jh);if(g>=0&&d<=g)return e.copy(r);let x=d*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(Dr,a);let p=h*g-d*u;if(p<=0&&u-h>=0&&d-g>=0)return Xu.subVectors(r,s),a=(u-h)/(u-h+(d-g)),e.copy(s).addScaledVector(Xu,a);let m=1/(p+x+f);return o=x*m,a=f*m,e.copy(n).addScaledVector(Lr,o).addScaledVector(Dr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Qd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},_s={h:0,s:0,l:0},oc={h:0,s:0,l:0};function nf(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Zt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=xe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,pe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=pe.workingColorSpace){return this.r=t,this.g=e,this.b=n,pe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=pe.workingColorSpace){if(t=Nf(t,1),e=ue(e,0,1),n=ue(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=nf(o,r,t+1/3),this.g=nf(o,r,t),this.b=nf(o,r,t-1/3)}return pe.colorSpaceToWorking(this,s),this}setStyle(t,e=xe){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=xe){let n=Qd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ki(t.r),this.g=Ki(t.g),this.b=Ki(t.b),this}copyLinearToSRGB(t){return this.r=Hr(t.r),this.g=Hr(t.g),this.b=Hr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=xe){return pe.workingToColorSpace(un.copy(this),t),Math.round(ue(un.r*255,0,255))*65536+Math.round(ue(un.g*255,0,255))*256+Math.round(ue(un.b*255,0,255))}getHexString(t=xe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=pe.workingColorSpace){pe.workingToColorSpace(un.copy(this),e);let n=un.r,s=un.g,r=un.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=pe.workingColorSpace){return pe.workingToColorSpace(un.copy(this),e),t.r=un.r,t.g=un.g,t.b=un.b,t}getStyle(t=xe){pe.workingToColorSpace(un.copy(this),t);let e=un.r,n=un.g,s=un.b;return t!==xe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(_s),this.setHSL(_s.h+t,_s.s+e,_s.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(_s),t.getHSL(oc);let n=Yo(_s.h,oc.h,e),s=Yo(_s.s,oc.s,e),r=Yo(_s.l,oc.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},un=new Zt;Zt.NAMES=Qd;var pm=0,Kn=class extends Qi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:pm++}),this.uuid=$i(),this.name="",this.type="Material",this.blending=Js,this.side=ji,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Cc,this.blendDst=Rc,this.blendEquation=Ms,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Zt(0,0,0),this.blendAlpha=0,this.depthFunc=$s,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=gf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Zs,this.stencilZFail=Zs,this.stencilZPass=Zs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Js&&(n.blending=this.blending),this.side!==ji&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Cc&&(n.blendSrc=this.blendSrc),this.blendDst!==Rc&&(n.blendDst=this.blendDst),this.blendEquation!==Ms&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==$s&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==gf&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Zs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Zs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Zs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Me=class extends Kn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pn,this.combine=fl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Oe=new K,ac=new Xt,mm=0,Ce=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:mm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Pc,this.updateRanges=[],this.gpuType=Mi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ac.fromBufferAttribute(this,e),ac.applyMatrix3(t),this.setXY(e,ac.x,ac.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.applyMatrix3(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.applyMatrix4(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.applyNormalMatrix(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.transformDirection(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=xi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ye(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=xi(e,this.array)),e}setX(t,e){return this.normalized&&(e=ye(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=xi(e,this.array)),e}setY(t,e){return this.normalized&&(e=ye(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=xi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ye(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=xi(e,this.array)),e}setW(t,e){return this.normalized&&(e=ye(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ye(e,this.array),n=ye(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=ye(e,this.array),n=ye(n,this.array),s=ye(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=ye(e,this.array),n=ye(n,this.array),s=ye(s,this.array),r=ye(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Pc&&(t.usage=this.usage),t}};var ta=class extends Ce{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var ea=class extends Ce{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Yt=class extends Ce{constructor(t,e,n){super(new Float32Array(t),e,n)}},gm=0,Jn=new ne,sf=new Le,Ur=new K,kn=new Ii,zo=new Ii,Ze=new K,se=class i extends Qi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:gm++}),this.uuid=$i(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ff(t)?ea:ta)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new re().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Jn.makeRotationFromQuaternion(t),this.applyMatrix4(Jn),this}rotateX(t){return Jn.makeRotationX(t),this.applyMatrix4(Jn),this}rotateY(t){return Jn.makeRotationY(t),this.applyMatrix4(Jn),this}rotateZ(t){return Jn.makeRotationZ(t),this.applyMatrix4(Jn),this}translate(t,e,n){return Jn.makeTranslation(t,e,n),this.applyMatrix4(Jn),this}scale(t,e,n){return Jn.makeScale(t,e,n),this.applyMatrix4(Jn),this}lookAt(t){return sf.lookAt(t),sf.updateMatrix(),this.applyMatrix4(sf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ur).negate(),this.translate(Ur.x,Ur.y,Ur.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Yt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ii);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new K(-1/0,-1/0,-1/0),new K(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];kn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ze.addVectors(this.boundingBox.min,kn.min),this.boundingBox.expandByPoint(Ze),Ze.addVectors(this.boundingBox.max,kn.max),this.boundingBox.expandByPoint(Ze)):(this.boundingBox.expandByPoint(kn.min),this.boundingBox.expandByPoint(kn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Pi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new K,1/0);return}if(t){let n=this.boundingSphere.center;if(kn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];zo.setFromBufferAttribute(a),this.morphTargetsRelative?(Ze.addVectors(kn.min,zo.min),kn.expandByPoint(Ze),Ze.addVectors(kn.max,zo.max),kn.expandByPoint(Ze)):(kn.expandByPoint(zo.min),kn.expandByPoint(zo.max))}kn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Ze.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ze));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Ze.fromBufferAttribute(a,l),c&&(Ur.fromBufferAttribute(t,l),Ze.add(Ur)),s=Math.max(s,n.distanceToSquared(Ze))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ce(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let P=0;P<n.count;P++)a[P]=new K,c[P]=new K;let l=new K,h=new K,u=new K,f=new Xt,d=new Xt,g=new Xt,x=new K,p=new K;function m(P,_,v){l.fromBufferAttribute(n,P),h.fromBufferAttribute(n,_),u.fromBufferAttribute(n,v),f.fromBufferAttribute(r,P),d.fromBufferAttribute(r,_),g.fromBufferAttribute(r,v),h.sub(l),u.sub(l),d.sub(f),g.sub(f);let b=1/(d.x*g.y-g.x*d.y);isFinite(b)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(b),p.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(b),a[P].add(x),a[_].add(x),a[v].add(x),c[P].add(p),c[_].add(p),c[v].add(p))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let P=0,_=y.length;P<_;++P){let v=y[P],b=v.start,M=v.count;for(let D=b,O=b+M;D<O;D+=3)m(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let R=new K,w=new K,S=new K,E=new K;function C(P){S.fromBufferAttribute(s,P),E.copy(S);let _=a[P];R.copy(_),R.sub(S.multiplyScalar(S.dot(_))).normalize(),w.crossVectors(E,_);let b=w.dot(c[P])<0?-1:1;o.setXYZW(P,R.x,R.y,R.z,b)}for(let P=0,_=y.length;P<_;++P){let v=y[P],b=v.start,M=v.count;for(let D=b,O=b+M;D<O;D+=3)C(t.getX(D+0)),C(t.getX(D+1)),C(t.getX(D+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ce(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new K,r=new K,o=new K,a=new K,c=new K,l=new K,h=new K,u=new K;if(t)for(let f=0,d=t.count;f<d;f+=3){let g=t.getX(f+0),x=t.getX(f+1),p=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,p),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,p),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ze.fromBufferAttribute(t,e),Ze.normalize(),t.setXYZ(e,Ze.x,Ze.y,Ze.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h),d=0,g=0;for(let x=0,p=c.length;x<p;x++){a.isInterleavedBufferAttribute?d=c[x]*a.data.stride+a.offset:d=c[x]*h;for(let m=0;m<h;m++)f[g++]=l[d++]}return new Ce(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let f=l[h],d=t(f,n);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let d=l[u];h.push(d.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},qu=new ne,qs=new js,cc=new Pi,Yu=new K,lc=new K,hc=new K,fc=new K,rf=new K,uc=new K,Zu=new K,dc=new K,jt=class extends Le{constructor(t=new se,e=new Me){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){uc.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(rf.fromBufferAttribute(u,t),o?uc.addScaledVector(rf,h):uc.addScaledVector(rf.sub(e),h))}e.add(uc)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),cc.copy(n.boundingSphere),cc.applyMatrix4(r),qs.copy(t.ray).recast(t.near),!(cc.containsPoint(qs.origin)===!1&&(qs.intersectSphere(cc,Yu)===null||qs.origin.distanceToSquared(Yu)>(t.far-t.near)**2))&&(qu.copy(r).invert(),qs.copy(t.ray).applyMatrix4(qu),!(n.boundingBox!==null&&qs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,qs)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let p=f[g],m=o[p.materialIndex],y=Math.max(p.start,d.start),R=Math.min(a.count,Math.min(p.start+p.count,d.start+d.count));for(let w=y,S=R;w<S;w+=3){let E=a.getX(w),C=a.getX(w+1),P=a.getX(w+2);s=pc(this,m,t,n,l,h,u,E,C,P),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let p=g,m=x;p<m;p+=3){let y=a.getX(p),R=a.getX(p+1),w=a.getX(p+2);s=pc(this,o,t,n,l,h,u,y,R,w),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let p=f[g],m=o[p.materialIndex],y=Math.max(p.start,d.start),R=Math.min(c.count,Math.min(p.start+p.count,d.start+d.count));for(let w=y,S=R;w<S;w+=3){let E=w,C=w+1,P=w+2;s=pc(this,m,t,n,l,h,u,E,C,P),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let p=g,m=x;p<m;p+=3){let y=p,R=p+1,w=p+2;s=pc(this,o,t,n,l,h,u,y,R,w),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function xm(i,t,e,n,s,r,o,a){let c;if(t.side===an?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===ji,a),c===null)return null;dc.copy(a),dc.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(dc);return l<e.near||l>e.far?null:{distance:l,point:dc.clone(),object:i}}function pc(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,lc),i.getVertexPosition(c,hc),i.getVertexPosition(l,fc);let h=xm(i,t,e,n,lc,hc,fc,Zu);if(h){let u=new K;Ji.getBarycoord(Zu,lc,hc,fc,u),s&&(h.uv=Ji.getInterpolatedAttribute(s,a,c,l,u,new Xt)),r&&(h.uv1=Ji.getInterpolatedAttribute(r,a,c,l,u,new Xt)),o&&(h.normal=Ji.getInterpolatedAttribute(o,a,c,l,u,new K),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new K,materialIndex:0};Ji.getNormal(lc,hc,fc,f.normal),h.face=f,h.barycoord=u}return h}var $e=class i extends se{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Yt(l,3)),this.setAttribute("normal",new Yt(h,3)),this.setAttribute("uv",new Yt(u,2));function g(x,p,m,y,R,w,S,E,C,P,_){let v=w/C,b=S/P,M=w/2,D=S/2,O=E/2,A=C+1,T=P+1,F=0,k=0,G=new K;for(let Z=0;Z<T;Z++){let j=Z*b-D;for(let mt=0;mt<A;mt++){let tt=mt*v-M;G[x]=tt*y,G[p]=j*R,G[m]=O,l.push(G.x,G.y,G.z),G[x]=0,G[p]=0,G[m]=E>0?1:-1,h.push(G.x,G.y,G.z),u.push(mt/C),u.push(1-Z/P),F+=1}}for(let Z=0;Z<P;Z++)for(let j=0;j<C;j++){let mt=f+j+A*Z,tt=f+j+A*(Z+1),nt=f+(j+1)+A*(Z+1),at=f+(j+1)+A*Z;c.push(mt,tt,at),c.push(tt,nt,at),k+=6}a.addGroup(d,k,_),d+=k,f+=F}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function rr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function xn(i){let t={};for(let e=0;e<i.length;e++){let n=rr(i[e]);for(let s in n)t[s]=n[s]}return t}function _m(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Bf(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:pe.workingColorSpace}var tp={clone:rr,merge:xn},ym=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,vm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,rn=class extends Kn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ym,this.fragmentShader=vm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=rr(t.uniforms),this.uniformsGroups=_m(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},na=class extends Le{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ne,this.projectionMatrix=new ne,this.projectionMatrixInverse=new ne,this.coordinateSystem=_i,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ys=new K,Ju=new Xt,$u=new Xt,Je=class extends na{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=qr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(qo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return qr*2*Math.atan(Math.tan(qo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ys.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ys.x,ys.y).multiplyScalar(-t/ys.z),ys.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ys.x,ys.y).multiplyScalar(-t/ys.z)}getViewSize(t,e){return this.getViewBounds(t,Ju,$u),e.subVectors($u,Ju)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(qo*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Nr=-90,Fr=1,Nc=class extends Le{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Je(Nr,Fr,t,e);s.layers=this.layers,this.add(s);let r=new Je(Nr,Fr,t,e);r.layers=this.layers,this.add(r);let o=new Je(Nr,Fr,t,e);o.layers=this.layers,this.add(o);let a=new Je(Nr,Fr,t,e);a.layers=this.layers,this.add(a);let c=new Je(Nr,Fr,t,e);c.layers=this.layers,this.add(c);let l=new Je(Nr,Fr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===_i)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===jo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},ia=class extends dn{constructor(t=[],e=nr,n,s,r,o,a,c,l,h){super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Fc=class extends $n{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ia(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new $e(5,5,5),r=new rn({name:"CubemapFromEquirect",uniforms:rr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:an,blending:ts});r.uniforms.tEquirect.value=e;let o=new jt(s,r),a=e.minFilter;return e.minFilter===ii&&(e.minFilter=Sn),new Nc(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},ie=class extends Le{constructor(){super(),this.isGroup=!0,this.type="Group"}},Mm={type:"move"},Kr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ie,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ie,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new K,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new K),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ie,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new K,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new K),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let x of t.hand.values()){let p=e.getJointPose(x,n),m=this._getHandJoint(l,x);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;l.inputState.pinching&&f>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Mm)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ie;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}};var sa=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Zt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ra=class extends Le{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new pn,this.environmentIntensity=1,this.environmentRotation=new pn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},oa=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Pc,this.updateRanges=[],this.version=0,this.uuid=$i()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=$i()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=$i()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},bn=new K,jr=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)bn.fromBufferAttribute(this,e),bn.applyMatrix4(t),this.setXYZ(e,bn.x,bn.y,bn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)bn.fromBufferAttribute(this,e),bn.applyNormalMatrix(t),this.setXYZ(e,bn.x,bn.y,bn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)bn.fromBufferAttribute(this,e),bn.transformDirection(t),this.setXYZ(e,bn.x,bn.y,bn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=xi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ye(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=ye(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ye(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ye(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ye(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=xi(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=xi(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=xi(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=xi(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ye(e,this.array),n=ye(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ye(e,this.array),n=ye(n,this.array),s=ye(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=ye(e,this.array),n=ye(n,this.array),s=ye(s,this.array),r=ye(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Ce(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},jn=class extends Kn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Zt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Br,ko=new K,Or=new K,zr=new K,kr=new Xt,Vo=new Xt,ep=new ne,mc=new K,Go=new K,gc=new K,Ku=new Xt,of=new Xt,ju=new Xt,yi=class extends Le{constructor(t=new jn){if(super(),this.isSprite=!0,this.type="Sprite",Br===void 0){Br=new se;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new oa(e,5);Br.setIndex([0,1,2,0,2,3]),Br.setAttribute("position",new jr(n,3,0,!1)),Br.setAttribute("uv",new jr(n,2,3,!1))}this.geometry=Br,this.material=t,this.center=new Xt(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Or.setFromMatrixScale(this.matrixWorld),ep.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),zr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Or.multiplyScalar(-zr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;xc(mc.set(-.5,-.5,0),zr,o,Or,s,r),xc(Go.set(.5,-.5,0),zr,o,Or,s,r),xc(gc.set(.5,.5,0),zr,o,Or,s,r),Ku.set(0,0),of.set(1,0),ju.set(1,1);let a=t.ray.intersectTriangle(mc,Go,gc,!1,ko);if(a===null&&(xc(Go.set(-.5,.5,0),zr,o,Or,s,r),of.set(0,1),a=t.ray.intersectTriangle(mc,gc,Go,!1,ko),a===null))return;let c=t.ray.origin.distanceTo(ko);c<t.near||c>t.far||e.push({distance:c,point:ko.clone(),uv:Ji.getInterpolation(ko,mc,Go,gc,Ku,of,ju,new Xt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function xc(i,t,e,n,s,r){kr.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Vo.x=r*kr.x-s*kr.y,Vo.y=s*kr.x+r*kr.y):Vo.copy(kr),i.copy(t),i.x+=Vo.x,i.y+=Vo.y,i.applyMatrix4(ep)}var Ss=class extends dn{constructor(t=null,e=1,n=1,s,r,o,a,c,l=In,h=In,u,f){super(null,o,a,c,l,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Qr=class extends Ce{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Vr=new ne,Qu=new ne,_c=[],td=new Ii,bm=new ne,Ho=new jt,Wo=new Pi,Qn=class extends jt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Qr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,bm)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ii),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Vr),td.copy(t.boundingBox).applyMatrix4(Vr),this.boundingBox.union(td)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Pi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Vr),Wo.copy(t.boundingSphere).applyMatrix4(Vr),this.boundingSphere.union(Wo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Ho.geometry=this.geometry,Ho.material=this.material,Ho.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Wo.copy(this.boundingSphere),Wo.applyMatrix4(n),t.ray.intersectsSphere(Wo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Vr),Qu.multiplyMatrices(n,Vr),Ho.matrixWorld=Qu,Ho.raycast(t,_c);for(let o=0,a=_c.length;o<a;o++){let c=_c[o];c.instanceId=r,c.object=this,e.push(c)}_c.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Qr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ss(new Float32Array(s*this.count),s,this.count,_l,Mi));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},af=new K,Sm=new K,wm=new re,Rn=class{constructor(t=new K(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=af.subVectors(n,e).cross(Sm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(af),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||wm.getNormalMatrix(t),s=this.coplanarPoint(af).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ys=new Pi,Tm=new Xt(.5,.5),yc=new K,to=class{constructor(t=new Rn,e=new Rn,n=new Rn,s=new Rn,r=new Rn,o=new Rn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=_i,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],f=r[6],d=r[7],g=r[8],x=r[9],p=r[10],m=r[11],y=r[12],R=r[13],w=r[14],S=r[15];if(s[0].setComponents(l-o,d-h,m-g,S-y).normalize(),s[1].setComponents(l+o,d+h,m+g,S+y).normalize(),s[2].setComponents(l+a,d+u,m+x,S+R).normalize(),s[3].setComponents(l-a,d-u,m-x,S-R).normalize(),n)s[4].setComponents(c,f,p,w).normalize(),s[5].setComponents(l-c,d-f,m-p,S-w).normalize();else if(s[4].setComponents(l-c,d-f,m-p,S-w).normalize(),e===_i)s[5].setComponents(l+c,d+f,m+p,S+w).normalize();else if(e===jo)s[5].setComponents(c,f,p,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ys.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ys.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ys)}intersectsSprite(t){Ys.center.set(0,0,0);let e=Tm.distanceTo(t.center);return Ys.radius=.7071067811865476+e,Ys.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ys)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(yc.x=s.normal.x>0?t.max.x:t.min.x,yc.y=s.normal.y>0?t.max.y:t.min.y,yc.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(yc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var eo=class extends Kn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Zt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Bc=new K,Oc=new K,ed=new ne,Xo=new js,vc=new Pi,cf=new K,nd=new K,aa=class extends Le{constructor(t=new se,e=new eo){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Bc.fromBufferAttribute(e,s-1),Oc.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Bc.distanceTo(Oc);t.setAttribute("lineDistance",new Yt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),vc.copy(n.boundingSphere),vc.applyMatrix4(s),vc.radius+=r,t.ray.intersectsSphere(vc)===!1)return;ed.copy(s).invert(),Xo.copy(t.ray).applyMatrix4(ed);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let x=d,p=g-1;x<p;x+=l){let m=h.getX(x),y=h.getX(x+1),R=Mc(this,t,Xo,c,m,y,x);R&&e.push(R)}if(this.isLineLoop){let x=h.getX(g-1),p=h.getX(d),m=Mc(this,t,Xo,c,x,p,g-1);m&&e.push(m)}}else{let d=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let x=d,p=g-1;x<p;x+=l){let m=Mc(this,t,Xo,c,x,x+1,x);m&&e.push(m)}if(this.isLineLoop){let x=Mc(this,t,Xo,c,g-1,d,g-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Mc(i,t,e,n,s,r,o){let a=i.geometry.attributes.position;if(Bc.fromBufferAttribute(a,s),Oc.fromBufferAttribute(a,r),e.distanceSqToSegment(Bc,Oc,cf,nd)>n)return;cf.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(cf);if(!(l<t.near||l>t.far))return{distance:l,point:nd.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var no=class extends Kn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Zt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},id=new ne,xf=new js,bc=new Pi,Sc=new K,ca=class extends Le{constructor(t=new se,e=new no){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),bc.copy(n.boundingSphere),bc.applyMatrix4(s),bc.radius+=r,t.ray.intersectsSphere(bc)===!1)return;id.copy(s).invert(),xf.copy(t.ray).applyMatrix4(id);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){let f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let g=f,x=d;g<x;g++){let p=l.getX(g);Sc.fromBufferAttribute(u,p),sd(Sc,p,c,s,t,e,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let g=f,x=d;g<x;g++)Sc.fromBufferAttribute(u,g),sd(Sc,g,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function sd(i,t,e,n,s,r,o){let a=xf.distanceSqToPoint(i);if(a<e){let c=new K;xf.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var mn=class extends dn{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},la=class extends dn{constructor(t,e,n=Es,s,r,o,a=In,c=In,l,h=Xr,u=1){if(h!==Xr&&h!==ao)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Jr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},ha=class extends dn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var fa=class i extends se{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new K,h=new Xt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=n+u/e*s;l.x=t*Math.cos(d),l.y=t*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Yt(o,3)),this.setAttribute("normal",new Yt(a,3)),this.setAttribute("uv",new Yt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},we=class i extends se{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],g=0,x=[],p=n/2,m=0;y(),o===!1&&(t>0&&R(!0),e>0&&R(!1)),this.setIndex(h),this.setAttribute("position",new Yt(u,3)),this.setAttribute("normal",new Yt(f,3)),this.setAttribute("uv",new Yt(d,2));function y(){let w=new K,S=new K,E=0,C=(e-t)/n;for(let P=0;P<=r;P++){let _=[],v=P/r,b=v*(e-t)+t;for(let M=0;M<=s;M++){let D=M/s,O=D*c+a,A=Math.sin(O),T=Math.cos(O);S.x=b*A,S.y=-v*n+p,S.z=b*T,u.push(S.x,S.y,S.z),w.set(A,C,T).normalize(),f.push(w.x,w.y,w.z),d.push(D,1-v),_.push(g++)}x.push(_)}for(let P=0;P<s;P++)for(let _=0;_<r;_++){let v=x[_][P],b=x[_+1][P],M=x[_+1][P+1],D=x[_][P+1];(t>0||_!==0)&&(h.push(v,b,D),E+=3),(e>0||_!==r-1)&&(h.push(b,M,D),E+=3)}l.addGroup(m,E,0),m+=E}function R(w){let S=g,E=new Xt,C=new K,P=0,_=w===!0?t:e,v=w===!0?1:-1;for(let M=1;M<=s;M++)u.push(0,p*v,0),f.push(0,v,0),d.push(.5,.5),g++;let b=g;for(let M=0;M<=s;M++){let O=M/s*c+a,A=Math.cos(O),T=Math.sin(O);C.x=_*T,C.y=p*v,C.z=_*A,u.push(C.x,C.y,C.z),f.push(0,v,0),E.x=A*.5+.5,E.y=T*.5*v+.5,d.push(E.x,E.y),g++}for(let M=0;M<s;M++){let D=S+M,O=b+M;w===!0?h.push(O,O+1,D):h.push(O+1,O,D),P+=3}l.addGroup(m,P,w===!0?1:2),m+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ua=class i extends we{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},da=class i extends se{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new Yt(r,3)),this.setAttribute("normal",new Yt(r.slice(),3)),this.setAttribute("uv",new Yt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let R=new K,w=new K,S=new K;for(let E=0;E<e.length;E+=3)d(e[E+0],R),d(e[E+1],w),d(e[E+2],S),c(R,w,S,y)}function c(y,R,w,S){let E=S+1,C=[];for(let P=0;P<=E;P++){C[P]=[];let _=y.clone().lerp(w,P/E),v=R.clone().lerp(w,P/E),b=E-P;for(let M=0;M<=b;M++)M===0&&P===E?C[P][M]=_:C[P][M]=_.clone().lerp(v,M/b)}for(let P=0;P<E;P++)for(let _=0;_<2*(E-P)-1;_++){let v=Math.floor(_/2);_%2===0?(f(C[P][v+1]),f(C[P+1][v]),f(C[P][v])):(f(C[P][v+1]),f(C[P+1][v+1]),f(C[P+1][v]))}}function l(y){let R=new K;for(let w=0;w<r.length;w+=3)R.x=r[w+0],R.y=r[w+1],R.z=r[w+2],R.normalize().multiplyScalar(y),r[w+0]=R.x,r[w+1]=R.y,r[w+2]=R.z}function h(){let y=new K;for(let R=0;R<r.length;R+=3){y.x=r[R+0],y.y=r[R+1],y.z=r[R+2];let w=p(y)/2/Math.PI+.5,S=m(y)/Math.PI+.5;o.push(w,1-S)}g(),u()}function u(){for(let y=0;y<o.length;y+=6){let R=o[y+0],w=o[y+2],S=o[y+4],E=Math.max(R,w,S),C=Math.min(R,w,S);E>.9&&C<.1&&(R<.2&&(o[y+0]+=1),w<.2&&(o[y+2]+=1),S<.2&&(o[y+4]+=1))}}function f(y){r.push(y.x,y.y,y.z)}function d(y,R){let w=y*3;R.x=t[w+0],R.y=t[w+1],R.z=t[w+2]}function g(){let y=new K,R=new K,w=new K,S=new K,E=new Xt,C=new Xt,P=new Xt;for(let _=0,v=0;_<r.length;_+=9,v+=6){y.set(r[_+0],r[_+1],r[_+2]),R.set(r[_+3],r[_+4],r[_+5]),w.set(r[_+6],r[_+7],r[_+8]),E.set(o[v+0],o[v+1]),C.set(o[v+2],o[v+3]),P.set(o[v+4],o[v+5]),S.copy(y).add(R).add(w).divideScalar(3);let b=p(S);x(E,v+0,y,b),x(C,v+2,R,b),x(P,v+4,w,b)}}function x(y,R,w,S){S<0&&y.x===1&&(o[R]=y.x-1),w.x===0&&w.z===0&&(o[R]=S/2/Math.PI+.5)}function p(y){return Math.atan2(y.z,-y.x)}function m(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}},Qs=class i extends da{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var ti=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new Xt:new K);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new K,s=[],r=[],o=[],a=new K,c=new ne;for(let d=0;d<=t;d++){let g=d/t;s[d]=this.getTangentAt(g,new K)}r[0]=new K,o[0]=new K;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(ue(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(ue(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},pa=class extends ti{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new Xt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},zc=class extends pa{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Of(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let f=(o-r)/l-(a-r)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+u)+(c-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var wc=new K,lf=new Of,hf=new Of,ff=new Of,Vn=class extends ti{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new K){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(wc.subVectors(s[0],s[1]).add(s[0]),l=wc);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(wc.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=wc),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),p=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),g<1e-4&&(g=x),p<1e-4&&(p=x),lf.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,g,x,p),hf.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,g,x,p),ff.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,g,x,p)}else this.curveType==="catmullrom"&&(lf.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),hf.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),ff.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(lf.calc(c),hf.calc(c),ff.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new K().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function rd(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function Em(i,t){let e=1-i;return e*e*t}function Am(i,t){return 2*(1-i)*i*t}function Cm(i,t){return i*i*t}function Zo(i,t,e,n){return Em(i,t)+Am(i,e)+Cm(i,n)}function Rm(i,t){let e=1-i;return e*e*e*t}function Im(i,t){let e=1-i;return 3*e*e*i*t}function Pm(i,t){return 3*(1-i)*i*i*t}function Lm(i,t){return i*i*i*t}function Jo(i,t,e,n,s){return Rm(i,t)+Im(i,e)+Pm(i,n)+Lm(i,s)}var kc=class extends ti{constructor(t=new Xt,e=new Xt,n=new Xt,s=new Xt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Xt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Jo(t,s.x,r.x,o.x,a.x),Jo(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Vc=class extends ti{constructor(t=new K,e=new K,n=new K,s=new K){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new K){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Jo(t,s.x,r.x,o.x,a.x),Jo(t,s.y,r.y,o.y,a.y),Jo(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Gc=class extends ti{constructor(t=new Xt,e=new Xt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Xt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Xt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Hc=class extends ti{constructor(t=new K,e=new K){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new K){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new K){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Wc=class extends ti{constructor(t=new Xt,e=new Xt,n=new Xt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Xt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Zo(t,s.x,r.x,o.x),Zo(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ma=class extends ti{constructor(t=new K,e=new K,n=new K){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new K){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Zo(t,s.x,r.x,o.x),Zo(t,s.y,r.y,o.y),Zo(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Xc=class extends ti{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Xt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(rd(a,c.x,l.x,h.x,u.x),rd(a,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Xt().fromArray(s))}return this}},Dm=Object.freeze({__proto__:null,ArcCurve:zc,CatmullRomCurve3:Vn,CubicBezierCurve:kc,CubicBezierCurve3:Vc,EllipseCurve:pa,LineCurve:Gc,LineCurve3:Hc,QuadraticBezierCurve:Wc,QuadraticBezierCurve3:ma,SplineCurve:Xc});var ga=class i extends se{constructor(t=[new Xt(0,-.5),new Xt(.5,0),new Xt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=ue(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],h=1/e,u=new K,f=new Xt,d=new K,g=new K,x=new K,p=0,m=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:p=t[y+1].x-t[y].x,m=t[y+1].y-t[y].y,d.x=m*1,d.y=-p,d.z=m*0,x.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case t.length-1:c.push(x.x,x.y,x.z);break;default:p=t[y+1].x-t[y].x,m=t[y+1].y-t[y].y,d.x=m*1,d.y=-p,d.z=m*0,g.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),c.push(d.x,d.y,d.z),x.copy(g)}for(let y=0;y<=e;y++){let R=n+y*h*s,w=Math.sin(R),S=Math.cos(R);for(let E=0;E<=t.length-1;E++){u.x=t[E].x*w,u.y=t[E].y,u.z=t[E].x*S,o.push(u.x,u.y,u.z),f.x=y/e,f.y=E/(t.length-1),a.push(f.x,f.y);let C=c[3*E+0]*w,P=c[3*E+1],_=c[3*E+0]*S;l.push(C,P,_)}}for(let y=0;y<e;y++)for(let R=0;R<t.length-1;R++){let w=R+y*t.length,S=w,E=w+t.length,C=w+t.length+1,P=w+1;r.push(S,E,P),r.push(C,P,E)}this.setIndex(r),this.setAttribute("position",new Yt(o,3)),this.setAttribute("uv",new Yt(a,2)),this.setAttribute("normal",new Yt(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}},He=class i extends da{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},on=class i extends se{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=t/a,f=e/c,d=[],g=[],x=[],p=[];for(let m=0;m<h;m++){let y=m*f-o;for(let R=0;R<l;R++){let w=R*u-r;g.push(w,-y,0),x.push(0,0,1),p.push(R/a),p.push(1-m/c)}}for(let m=0;m<c;m++)for(let y=0;y<a;y++){let R=y+l*m,w=y+l*(m+1),S=y+1+l*(m+1),E=y+1+l*m;d.push(R,w,E),d.push(w,S,E)}this.setIndex(d),this.setAttribute("position",new Yt(g,3)),this.setAttribute("normal",new Yt(x,3)),this.setAttribute("uv",new Yt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},ei=class i extends se{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],c=[],l=[],h=[],u=t,f=(e-t)/s,d=new K,g=new Xt;for(let x=0;x<=s;x++){for(let p=0;p<=n;p++){let m=r+p/n*o;d.x=u*Math.cos(m),d.y=u*Math.sin(m),c.push(d.x,d.y,d.z),l.push(0,0,1),g.x=(d.x/e+1)/2,g.y=(d.y/e+1)/2,h.push(g.x,g.y)}u+=f}for(let x=0;x<s;x++){let p=x*(n+1);for(let m=0;m<n;m++){let y=m+p,R=y,w=y+n+1,S=y+n+2,E=y+1;a.push(R,w,E),a.push(w,S,E)}}this.setIndex(a),this.setAttribute("position",new Yt(c,3)),this.setAttribute("normal",new Yt(l,3)),this.setAttribute("uv",new Yt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var ni=class i extends se{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new K,f=new K,d=[],g=[],x=[],p=[];for(let m=0;m<=n;m++){let y=[],R=m/n,w=0;m===0&&o===0?w=.5/e:m===n&&c===Math.PI&&(w=-.5/e);for(let S=0;S<=e;S++){let E=S/e;u.x=-t*Math.cos(s+E*r)*Math.sin(o+R*a),u.y=t*Math.cos(o+R*a),u.z=t*Math.sin(s+E*r)*Math.sin(o+R*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),p.push(E+w,1-R),y.push(l++)}h.push(y)}for(let m=0;m<n;m++)for(let y=0;y<e;y++){let R=h[m][y+1],w=h[m][y],S=h[m+1][y],E=h[m+1][y+1];(m!==0||o>0)&&d.push(R,w,E),(m!==n-1||c<Math.PI)&&d.push(w,S,E)}this.setIndex(d),this.setAttribute("position",new Yt(g,3)),this.setAttribute("normal",new Yt(x,3)),this.setAttribute("uv",new Yt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var gn=class i extends se{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],l=[],h=new K,u=new K,f=new K;for(let d=0;d<=n;d++)for(let g=0;g<=s;g++){let x=g/s*r,p=d/n*Math.PI*2;u.x=(t+e*Math.cos(p))*Math.cos(x),u.y=(t+e*Math.cos(p))*Math.sin(x),u.z=e*Math.sin(p),a.push(u.x,u.y,u.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),f.subVectors(u,h).normalize(),c.push(f.x,f.y,f.z),l.push(g/s),l.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=s;g++){let x=(s+1)*d+g-1,p=(s+1)*(d-1)+g-1,m=(s+1)*(d-1)+g,y=(s+1)*d+g;o.push(x,p,y),o.push(p,m,y)}this.setIndex(o),this.setAttribute("position",new Yt(a,3)),this.setAttribute("normal",new Yt(c,3)),this.setAttribute("uv",new Yt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var tr=class i extends se{constructor(t=new ma(new K(-1,-1,0),new K(-1,1,0),new K(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new K,c=new K,l=new Xt,h=new K,u=[],f=[],d=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new Yt(u,3)),this.setAttribute("normal",new Yt(f,3)),this.setAttribute("uv",new Yt(d,2));function x(){for(let R=0;R<e;R++)p(R);p(r===!1?e:0),y(),m()}function p(R){h=t.getPointAt(R/e,h);let w=o.normals[R],S=o.binormals[R];for(let E=0;E<=s;E++){let C=E/s*Math.PI*2,P=Math.sin(C),_=-Math.cos(C);c.x=_*w.x+P*S.x,c.y=_*w.y+P*S.y,c.z=_*w.z+P*S.z,c.normalize(),f.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,u.push(a.x,a.y,a.z)}}function m(){for(let R=1;R<=e;R++)for(let w=1;w<=s;w++){let S=(s+1)*(R-1)+(w-1),E=(s+1)*R+(w-1),C=(s+1)*R+w,P=(s+1)*(R-1)+w;g.push(S,E,P),g.push(E,C,P)}}function y(){for(let R=0;R<=e;R++)for(let w=0;w<=s;w++)l.x=R/e,l.y=w/s,d.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Dm[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var Pn=class extends Kn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Zt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$l,this.normalScale=new Xt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Ne=class extends Kn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$l,this.normalScale=new Xt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pn,this.combine=fl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},qc=class extends Kn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Vd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Yc=class extends Kn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Tc(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Um(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var er=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Zc=class extends er{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:df,endingEnd:df}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case pf:r=t,a=2*e-n;break;case mf:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case pf:o=t,c=2*n-e;break;case mf:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-e)/(s-e),x=g*g,p=x*g,m=-f*p+2*f*x-f*g,y=(1+f)*p+(-1.5-2*f)*x+(-.5+f)*g+1,R=(-1-d)*p+(1.5+d)*x+.5*g,w=d*p-d*x;for(let S=0;S!==a;++S)r[S]=m*o[h+S]+y*o[l+S]+R*o[c+S]+w*o[u+S];return r}},Jc=class extends er{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[l+f]*u+o[c+f]*h;return r}},$c=class extends er{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Gn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Tc(e,this.TimeBufferType),this.values=Tc(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Tc(t.times,Array),values:Tc(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new $c(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Jc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Zc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case $o:e=this.InterpolantFactoryMethodDiscrete;break;case Ic:e=this.InterpolantFactoryMethodLinear;break;case Ec:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return $o;case this.InterpolantFactoryMethodLinear:return Ic;case this.InterpolantFactoryMethodSmooth:return Ec}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&Um(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ec,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let u=a*n,f=u-n,d=u+n;for(let g=0;g!==n;++g){let x=e[u+g];if(x!==e[f+g]||x!==e[d+g]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Gn.prototype.ValueTypeName="";Gn.prototype.TimeBufferType=Float32Array;Gn.prototype.ValueBufferType=Float32Array;Gn.prototype.DefaultInterpolation=Ic;var ws=class extends Gn{constructor(t,e,n){super(t,e,n)}};ws.prototype.ValueTypeName="bool";ws.prototype.ValueBufferType=Array;ws.prototype.DefaultInterpolation=$o;ws.prototype.InterpolantFactoryMethodLinear=void 0;ws.prototype.InterpolantFactoryMethodSmooth=void 0;var Kc=class extends Gn{constructor(t,e,n,s){super(t,e,n,s)}};Kc.prototype.ValueTypeName="color";var jc=class extends Gn{constructor(t,e,n,s){super(t,e,n,s)}};jc.prototype.ValueTypeName="number";var Qc=class extends er{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)sn.slerpFlat(r,0,o,l-a,o,l,c);return r}},xa=class extends Gn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Qc(this.times,this.values,this.getValueSize(),t)}};xa.prototype.ValueTypeName="quaternion";xa.prototype.InterpolantFactoryMethodSmooth=void 0;var Ts=class extends Gn{constructor(t,e,n){super(t,e,n)}};Ts.prototype.ValueTypeName="string";Ts.prototype.ValueBufferType=Array;Ts.prototype.DefaultInterpolation=$o;Ts.prototype.InterpolantFactoryMethodLinear=void 0;Ts.prototype.InterpolantFactoryMethodSmooth=void 0;var tl=class extends Gn{constructor(t,e,n,s){super(t,e,n,s)}};tl.prototype.ValueTypeName="vector";var Ac={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},el=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let d=l[u],g=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},np=new el,io=class{constructor(t){this.manager=t!==void 0?t:np,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};io.DEFAULT_MATERIAL_NAME="__DEFAULT";var Gr=new WeakMap,nl=class extends io{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=Ac.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let u=Gr.get(o);u===void 0&&(u=[],Gr.set(o,u)),u.push({onLoad:e,onError:s})}return o}let a=Yr("img");function c(){h(),e&&e(this);let u=Gr.get(this)||[];for(let f=0;f<u.length;f++){let d=u[f];d.onLoad&&d.onLoad(this)}Gr.delete(this),r.manager.itemEnd(t)}function l(u){h(),s&&s(u),Ac.remove(`image:${t}`);let f=Gr.get(this)||[];for(let d=0;d<f.length;d++){let g=f[d];g.onError&&g.onError(u)}Gr.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Ac.add(`image:${t}`,a),r.manager.itemStart(t),a.src=t,a}};var _a=class extends io{constructor(t){super(t)}load(t,e,n,s){let r=new dn,o=new nl(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},ya=class extends Le{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Zt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},va=class extends ya{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Le.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Zt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},uf=new ne,od=new K,ad=new K,_f=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Xt(512,512),this.mapType=vi,this.map=null,this.mapPass=null,this.matrix=new ne,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new to,this._frameExtents=new Xt(1,1),this._viewportCount=1,this._viewports=[new _e(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;od.setFromMatrixPosition(t.matrixWorld),e.position.copy(od),ad.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(ad),e.updateMatrixWorld(),uf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(uf,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(uf)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Ma=class extends na{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},yf=class extends _f{constructor(){super(new Ma(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ba=class extends ya{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Le.DEFAULT_UP),this.updateMatrix(),this.target=new Le,this.shadow=new yf}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var il=class extends Je{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var zf="\\[\\]\\.:\\/",Nm=new RegExp("["+zf+"]","g"),kf="[^"+zf+"]",Fm="[^"+zf.replace("\\.","")+"]",Bm=/((?:WC+[\/:])*)/.source.replace("WC",kf),Om=/(WCOD+)?/.source.replace("WCOD",Fm),zm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",kf),km=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",kf),Vm=new RegExp("^"+Bm+Om+zm+km+"$"),Gm=["material","materials","bones","map"],vf=class{constructor(t,e,n){let s=n||Ae.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ae=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Nm,"")}static parseTrackName(t){let e=Vm.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Gm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ae.Composite=vf;Ae.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ae.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ae.prototype.GetterByBindingType=[Ae.prototype._getValue_direct,Ae.prototype._getValue_array,Ae.prototype._getValue_arrayElement,Ae.prototype._getValue_toArray];Ae.prototype.SetterByBindingTypeAndVersioning=[[Ae.prototype._setValue_direct,Ae.prototype._setValue_direct_setNeedsUpdate,Ae.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_array,Ae.prototype._setValue_array_setNeedsUpdate,Ae.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_arrayElement,Ae.prototype._setValue_arrayElement_setNeedsUpdate,Ae.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_fromArray,Ae.prototype._setValue_fromArray_setNeedsUpdate,Ae.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Fy=new Float32Array(1);var cd=new ne,Sa=class{constructor(t,e,n=0,s=1/0){this.ray=new js(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new $r,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return cd.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(cd),this}intersectObject(t,e=!0,n=[]){return Mf(t,this,n,e),n.sort(ld),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Mf(t[s],this,n,e);return n.sort(ld),n}};function ld(i,t){return i.distance-t.distance}function Mf(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Mf(r[o],t,e,!0)}}function Vf(i,t,e,n){let s=Hm(n);switch(e){case If:return i*t;case _l:return i*t/s.components*s.byteLength;case yl:return i*t/s.components*s.byteLength;case Lf:return i*t*2/s.components*s.byteLength;case vl:return i*t*2/s.components*s.byteLength;case Pf:return i*t*3/s.components*s.byteLength;case Ln:return i*t*4/s.components*s.byteLength;case Ml:return i*t*4/s.components*s.byteLength;case Aa:case Ca:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ra:case Ia:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Sl:case Tl:return Math.max(i,16)*Math.max(t,8)/4;case bl:case wl:return Math.max(i,8)*Math.max(t,8)/2;case El:case Al:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Cl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Rl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Il:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Pl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ll:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Dl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ul:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Nl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Fl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Bl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Ol:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case zl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case kl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Vl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Gl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Hl:case Wl:case Xl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case ql:case Yl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Zl:case Jl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Hm(i){switch(i){case vi:case Ef:return{byteLength:1,components:1};case so:case Af:case ro:return{byteLength:2,components:1};case gl:case xl:return{byteLength:2,components:4};case Es:case ml:case Mi:return{byteLength:4,components:1};case Cf:case Rf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Ep(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Zm(i){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,u=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){let g=u[f],x=u[d];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){let x=u[d];i.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Jm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,$m=`#ifdef USE_ALPHAHASH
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
#endif`,Km=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,jm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Qm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,t1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,e1=`#ifdef USE_AOMAP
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
#endif`,n1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,i1=`#ifdef USE_BATCHING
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
#endif`,s1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,r1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,o1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,a1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,c1=`#ifdef USE_IRIDESCENCE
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
#endif`,l1=`#ifdef USE_BUMPMAP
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
#endif`,h1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,f1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,u1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,d1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,p1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,m1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,g1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,x1=`#if defined( USE_COLOR_ALPHA )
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
#endif`,_1=`#define PI 3.141592653589793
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
} // validated`,y1=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,v1=`vec3 transformedNormal = objectNormal;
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
#endif`,M1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,b1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,S1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,w1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,T1="gl_FragColor = linearToOutputTexel( gl_FragColor );",E1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,A1=`#ifdef USE_ENVMAP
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
#endif`,C1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,R1=`#ifdef USE_ENVMAP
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
#endif`,I1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,P1=`#ifdef USE_ENVMAP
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
#endif`,L1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,D1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,U1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,N1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,F1=`#ifdef USE_GRADIENTMAP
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
}`,B1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,O1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,z1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,k1=`uniform bool receiveShadow;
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
#endif`,V1=`#ifdef USE_ENVMAP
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
#endif`,G1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,H1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,W1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,X1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,q1=`PhysicalMaterial material;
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
#endif`,Y1=`struct PhysicalMaterial {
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
}`,Z1=`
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
#endif`,J1=`#if defined( RE_IndirectDiffuse )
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
#endif`,$1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,K1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,j1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Q1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,eg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ng=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ig=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,sg=`#if defined( USE_POINTS_UV )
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
#endif`,rg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,og=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ag=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,cg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,lg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hg=`#ifdef USE_MORPHTARGETS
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
#endif`,fg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ug=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,dg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,pg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,mg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,xg=`#ifdef USE_NORMALMAP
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
#endif`,_g=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,yg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,vg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Mg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,bg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Sg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,wg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Tg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Eg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ag=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Cg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Rg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ig=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Pg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Lg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Dg=`float getShadowMask() {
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
}`,Ug=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ng=`#ifdef USE_SKINNING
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
#endif`,Fg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Bg=`#ifdef USE_SKINNING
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
#endif`,Og=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,zg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,kg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Vg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Gg=`#ifdef USE_TRANSMISSION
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
#endif`,Hg=`#ifdef USE_TRANSMISSION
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
#endif`,Wg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Zg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Jg=`uniform sampler2D t2D;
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
}`,$g=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Kg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,jg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Qg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tx=`#include <common>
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
}`,ex=`#if DEPTH_PACKING == 3200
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
}`,nx=`#define DISTANCE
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
}`,ix=`#define DISTANCE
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
}`,sx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,rx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ox=`uniform float scale;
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
}`,ax=`uniform vec3 diffuse;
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
}`,cx=`#include <common>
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
}`,lx=`uniform vec3 diffuse;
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
}`,hx=`#define LAMBERT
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
}`,fx=`#define LAMBERT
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
}`,ux=`#define MATCAP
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
}`,dx=`#define MATCAP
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
}`,px=`#define NORMAL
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
}`,mx=`#define NORMAL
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
}`,gx=`#define PHONG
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
}`,xx=`#define PHONG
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
}`,_x=`#define STANDARD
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
}`,yx=`#define STANDARD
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
}`,vx=`#define TOON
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
}`,Mx=`#define TOON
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
}`,bx=`uniform float size;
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
}`,Sx=`uniform vec3 diffuse;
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
}`,wx=`#include <common>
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
}`,Tx=`uniform vec3 color;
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
}`,Ex=`uniform float rotation;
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
}`,Ax=`uniform vec3 diffuse;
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
}`,le={alphahash_fragment:Jm,alphahash_pars_fragment:$m,alphamap_fragment:Km,alphamap_pars_fragment:jm,alphatest_fragment:Qm,alphatest_pars_fragment:t1,aomap_fragment:e1,aomap_pars_fragment:n1,batching_pars_vertex:i1,batching_vertex:s1,begin_vertex:r1,beginnormal_vertex:o1,bsdfs:a1,iridescence_fragment:c1,bumpmap_pars_fragment:l1,clipping_planes_fragment:h1,clipping_planes_pars_fragment:f1,clipping_planes_pars_vertex:u1,clipping_planes_vertex:d1,color_fragment:p1,color_pars_fragment:m1,color_pars_vertex:g1,color_vertex:x1,common:_1,cube_uv_reflection_fragment:y1,defaultnormal_vertex:v1,displacementmap_pars_vertex:M1,displacementmap_vertex:b1,emissivemap_fragment:S1,emissivemap_pars_fragment:w1,colorspace_fragment:T1,colorspace_pars_fragment:E1,envmap_fragment:A1,envmap_common_pars_fragment:C1,envmap_pars_fragment:R1,envmap_pars_vertex:I1,envmap_physical_pars_fragment:V1,envmap_vertex:P1,fog_vertex:L1,fog_pars_vertex:D1,fog_fragment:U1,fog_pars_fragment:N1,gradientmap_pars_fragment:F1,lightmap_pars_fragment:B1,lights_lambert_fragment:O1,lights_lambert_pars_fragment:z1,lights_pars_begin:k1,lights_toon_fragment:G1,lights_toon_pars_fragment:H1,lights_phong_fragment:W1,lights_phong_pars_fragment:X1,lights_physical_fragment:q1,lights_physical_pars_fragment:Y1,lights_fragment_begin:Z1,lights_fragment_maps:J1,lights_fragment_end:$1,logdepthbuf_fragment:K1,logdepthbuf_pars_fragment:j1,logdepthbuf_pars_vertex:Q1,logdepthbuf_vertex:tg,map_fragment:eg,map_pars_fragment:ng,map_particle_fragment:ig,map_particle_pars_fragment:sg,metalnessmap_fragment:rg,metalnessmap_pars_fragment:og,morphinstance_vertex:ag,morphcolor_vertex:cg,morphnormal_vertex:lg,morphtarget_pars_vertex:hg,morphtarget_vertex:fg,normal_fragment_begin:ug,normal_fragment_maps:dg,normal_pars_fragment:pg,normal_pars_vertex:mg,normal_vertex:gg,normalmap_pars_fragment:xg,clearcoat_normal_fragment_begin:_g,clearcoat_normal_fragment_maps:yg,clearcoat_pars_fragment:vg,iridescence_pars_fragment:Mg,opaque_fragment:bg,packing:Sg,premultiplied_alpha_fragment:wg,project_vertex:Tg,dithering_fragment:Eg,dithering_pars_fragment:Ag,roughnessmap_fragment:Cg,roughnessmap_pars_fragment:Rg,shadowmap_pars_fragment:Ig,shadowmap_pars_vertex:Pg,shadowmap_vertex:Lg,shadowmask_pars_fragment:Dg,skinbase_vertex:Ug,skinning_pars_vertex:Ng,skinning_vertex:Fg,skinnormal_vertex:Bg,specularmap_fragment:Og,specularmap_pars_fragment:zg,tonemapping_fragment:kg,tonemapping_pars_fragment:Vg,transmission_fragment:Gg,transmission_pars_fragment:Hg,uv_pars_fragment:Wg,uv_pars_vertex:Xg,uv_vertex:qg,worldpos_vertex:Yg,background_vert:Zg,background_frag:Jg,backgroundCube_vert:$g,backgroundCube_frag:Kg,cube_vert:jg,cube_frag:Qg,depth_vert:tx,depth_frag:ex,distanceRGBA_vert:nx,distanceRGBA_frag:ix,equirect_vert:sx,equirect_frag:rx,linedashed_vert:ox,linedashed_frag:ax,meshbasic_vert:cx,meshbasic_frag:lx,meshlambert_vert:hx,meshlambert_frag:fx,meshmatcap_vert:ux,meshmatcap_frag:dx,meshnormal_vert:px,meshnormal_frag:mx,meshphong_vert:gx,meshphong_frag:xx,meshphysical_vert:_x,meshphysical_frag:yx,meshtoon_vert:vx,meshtoon_frag:Mx,points_vert:bx,points_frag:Sx,shadow_vert:wx,shadow_frag:Tx,sprite_vert:Ex,sprite_frag:Ax},Ht={common:{diffuse:{value:new Zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new re},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new re}},envmap:{envMap:{value:null},envMapRotation:{value:new re},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new re}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new re}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new re},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new re},normalScale:{value:new Xt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new re},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new re}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new re}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new re}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Zt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0},uvTransform:{value:new re}},sprite:{diffuse:{value:new Zt(16777215)},opacity:{value:1},center:{value:new Xt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new re},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0}}},Ui={basic:{uniforms:xn([Ht.common,Ht.specularmap,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.fog]),vertexShader:le.meshbasic_vert,fragmentShader:le.meshbasic_frag},lambert:{uniforms:xn([Ht.common,Ht.specularmap,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.fog,Ht.lights,{emissive:{value:new Zt(0)}}]),vertexShader:le.meshlambert_vert,fragmentShader:le.meshlambert_frag},phong:{uniforms:xn([Ht.common,Ht.specularmap,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.fog,Ht.lights,{emissive:{value:new Zt(0)},specular:{value:new Zt(1118481)},shininess:{value:30}}]),vertexShader:le.meshphong_vert,fragmentShader:le.meshphong_frag},standard:{uniforms:xn([Ht.common,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.roughnessmap,Ht.metalnessmap,Ht.fog,Ht.lights,{emissive:{value:new Zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:le.meshphysical_vert,fragmentShader:le.meshphysical_frag},toon:{uniforms:xn([Ht.common,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.gradientmap,Ht.fog,Ht.lights,{emissive:{value:new Zt(0)}}]),vertexShader:le.meshtoon_vert,fragmentShader:le.meshtoon_frag},matcap:{uniforms:xn([Ht.common,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.fog,{matcap:{value:null}}]),vertexShader:le.meshmatcap_vert,fragmentShader:le.meshmatcap_frag},points:{uniforms:xn([Ht.points,Ht.fog]),vertexShader:le.points_vert,fragmentShader:le.points_frag},dashed:{uniforms:xn([Ht.common,Ht.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:le.linedashed_vert,fragmentShader:le.linedashed_frag},depth:{uniforms:xn([Ht.common,Ht.displacementmap]),vertexShader:le.depth_vert,fragmentShader:le.depth_frag},normal:{uniforms:xn([Ht.common,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,{opacity:{value:1}}]),vertexShader:le.meshnormal_vert,fragmentShader:le.meshnormal_frag},sprite:{uniforms:xn([Ht.sprite,Ht.fog]),vertexShader:le.sprite_vert,fragmentShader:le.sprite_frag},background:{uniforms:{uvTransform:{value:new re},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:le.background_vert,fragmentShader:le.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new re}},vertexShader:le.backgroundCube_vert,fragmentShader:le.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:le.cube_vert,fragmentShader:le.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:le.equirect_vert,fragmentShader:le.equirect_frag},distanceRGBA:{uniforms:xn([Ht.common,Ht.displacementmap,{referencePosition:{value:new K},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:le.distanceRGBA_vert,fragmentShader:le.distanceRGBA_frag},shadow:{uniforms:xn([Ht.lights,Ht.fog,{color:{value:new Zt(0)},opacity:{value:1}}]),vertexShader:le.shadow_vert,fragmentShader:le.shadow_frag}};Ui.physical={uniforms:xn([Ui.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new re},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new re},clearcoatNormalScale:{value:new Xt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new re},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new re},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new re},sheen:{value:0},sheenColor:{value:new Zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new re},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new re},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new re},transmissionSamplerSize:{value:new Xt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new re},attenuationDistance:{value:0},attenuationColor:{value:new Zt(0)},specularColor:{value:new Zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new re},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new re},anisotropyVector:{value:new Xt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new re}}]),vertexShader:le.meshphysical_vert,fragmentShader:le.meshphysical_frag};var Kl={r:0,b:0,g:0},or=new pn,Cx=new ne;function Rx(i,t,e,n,s,r,o){let a=new Zt(0),c=r===!0?0:1,l,h,u=null,f=0,d=null;function g(R){let w=R.isScene===!0?R.background:null;return w&&w.isTexture&&(w=(R.backgroundBlurriness>0?e:t).get(w)),w}function x(R){let w=!1,S=g(R);S===null?m(a,c):S&&S.isColor&&(m(S,1),w=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||w)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function p(R,w){let S=g(w);S&&(S.isCubeTexture||S.mapping===Ta)?(h===void 0&&(h=new jt(new $e(1,1,1),new rn({name:"BackgroundCubeMaterial",uniforms:rr(Ui.backgroundCube.uniforms),vertexShader:Ui.backgroundCube.vertexShader,fragmentShader:Ui.backgroundCube.fragmentShader,side:an,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,C,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),or.copy(w.backgroundRotation),or.x*=-1,or.y*=-1,or.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(or.y*=-1,or.z*=-1),h.material.uniforms.envMap.value=S,h.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Cx.makeRotationFromEuler(or)),h.material.toneMapped=pe.getTransfer(S.colorSpace)!==ve,(u!==S||f!==S.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=S,f=S.version,d=i.toneMapping),h.layers.enableAll(),R.unshift(h,h.geometry,h.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new jt(new on(2,2),new rn({name:"BackgroundMaterial",uniforms:rr(Ui.background.uniforms),vertexShader:Ui.background.vertexShader,fragmentShader:Ui.background.fragmentShader,side:ji,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=pe.getTransfer(S.colorSpace)!==ve,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(u!==S||f!==S.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=S,f=S.version,d=i.toneMapping),l.layers.enableAll(),R.unshift(l,l.geometry,l.material,0,0,null))}function m(R,w){R.getRGB(Kl,Bf(i)),n.buffers.color.setClear(Kl.r,Kl.g,Kl.b,w,o)}function y(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(R,w=1){a.set(R),c=w,m(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(R){c=R,m(a,c)},render:x,addToRenderList:p,dispose:y}}function Ix(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(v,b,M,D,O){let A=!1,T=u(D,M,b);r!==T&&(r=T,l(r.object)),A=d(v,D,M,O),A&&g(v,D,M,O),O!==null&&t.update(O,i.ELEMENT_ARRAY_BUFFER),(A||o)&&(o=!1,w(v,b,M,D),O!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(O).buffer))}function c(){return i.createVertexArray()}function l(v){return i.bindVertexArray(v)}function h(v){return i.deleteVertexArray(v)}function u(v,b,M){let D=M.wireframe===!0,O=n[v.id];O===void 0&&(O={},n[v.id]=O);let A=O[b.id];A===void 0&&(A={},O[b.id]=A);let T=A[D];return T===void 0&&(T=f(c()),A[D]=T),T}function f(v){let b=[],M=[],D=[];for(let O=0;O<e;O++)b[O]=0,M[O]=0,D[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:b,enabledAttributes:M,attributeDivisors:D,object:v,attributes:{},index:null}}function d(v,b,M,D){let O=r.attributes,A=b.attributes,T=0,F=M.getAttributes();for(let k in F)if(F[k].location>=0){let Z=O[k],j=A[k];if(j===void 0&&(k==="instanceMatrix"&&v.instanceMatrix&&(j=v.instanceMatrix),k==="instanceColor"&&v.instanceColor&&(j=v.instanceColor)),Z===void 0||Z.attribute!==j||j&&Z.data!==j.data)return!0;T++}return r.attributesNum!==T||r.index!==D}function g(v,b,M,D){let O={},A=b.attributes,T=0,F=M.getAttributes();for(let k in F)if(F[k].location>=0){let Z=A[k];Z===void 0&&(k==="instanceMatrix"&&v.instanceMatrix&&(Z=v.instanceMatrix),k==="instanceColor"&&v.instanceColor&&(Z=v.instanceColor));let j={};j.attribute=Z,Z&&Z.data&&(j.data=Z.data),O[k]=j,T++}r.attributes=O,r.attributesNum=T,r.index=D}function x(){let v=r.newAttributes;for(let b=0,M=v.length;b<M;b++)v[b]=0}function p(v){m(v,0)}function m(v,b){let M=r.newAttributes,D=r.enabledAttributes,O=r.attributeDivisors;M[v]=1,D[v]===0&&(i.enableVertexAttribArray(v),D[v]=1),O[v]!==b&&(i.vertexAttribDivisor(v,b),O[v]=b)}function y(){let v=r.newAttributes,b=r.enabledAttributes;for(let M=0,D=b.length;M<D;M++)b[M]!==v[M]&&(i.disableVertexAttribArray(M),b[M]=0)}function R(v,b,M,D,O,A,T){T===!0?i.vertexAttribIPointer(v,b,M,O,A):i.vertexAttribPointer(v,b,M,D,O,A)}function w(v,b,M,D){x();let O=D.attributes,A=M.getAttributes(),T=b.defaultAttributeValues;for(let F in A){let k=A[F];if(k.location>=0){let G=O[F];if(G===void 0&&(F==="instanceMatrix"&&v.instanceMatrix&&(G=v.instanceMatrix),F==="instanceColor"&&v.instanceColor&&(G=v.instanceColor)),G!==void 0){let Z=G.normalized,j=G.itemSize,mt=t.get(G);if(mt===void 0)continue;let tt=mt.buffer,nt=mt.type,at=mt.bytesPerElement,B=nt===i.INT||nt===i.UNSIGNED_INT||G.gpuType===ml;if(G.isInterleavedBufferAttribute){let H=G.data,I=H.stride,U=G.offset;if(H.isInstancedInterleavedBuffer){for(let N=0;N<k.locationSize;N++)m(k.location+N,H.meshPerAttribute);v.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let N=0;N<k.locationSize;N++)p(k.location+N);i.bindBuffer(i.ARRAY_BUFFER,tt);for(let N=0;N<k.locationSize;N++)R(k.location+N,j/k.locationSize,nt,Z,I*at,(U+j/k.locationSize*N)*at,B)}else{if(G.isInstancedBufferAttribute){for(let H=0;H<k.locationSize;H++)m(k.location+H,G.meshPerAttribute);v.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let H=0;H<k.locationSize;H++)p(k.location+H);i.bindBuffer(i.ARRAY_BUFFER,tt);for(let H=0;H<k.locationSize;H++)R(k.location+H,j/k.locationSize,nt,Z,j*at,j/k.locationSize*H*at,B)}}else if(T!==void 0){let Z=T[F];if(Z!==void 0)switch(Z.length){case 2:i.vertexAttrib2fv(k.location,Z);break;case 3:i.vertexAttrib3fv(k.location,Z);break;case 4:i.vertexAttrib4fv(k.location,Z);break;default:i.vertexAttrib1fv(k.location,Z)}}}}y()}function S(){P();for(let v in n){let b=n[v];for(let M in b){let D=b[M];for(let O in D)h(D[O].object),delete D[O];delete b[M]}delete n[v]}}function E(v){if(n[v.id]===void 0)return;let b=n[v.id];for(let M in b){let D=b[M];for(let O in D)h(D[O].object),delete D[O];delete b[M]}delete n[v.id]}function C(v){for(let b in n){let M=n[b];if(M[v.id]===void 0)continue;let D=M[v.id];for(let O in D)h(D[O].object),delete D[O];delete M[v.id]}}function P(){_(),o=!0,r!==s&&(r=s,l(r.object))}function _(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:_,dispose:S,releaseStatesOfGeometry:E,releaseStatesOfProgram:C,initAttributes:x,enableAttribute:p,disableUnusedAttributes:y}}function Px(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function a(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];e.update(d,n,1)}function c(l,h,u,f){if(u===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<l.length;g++)o(l[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*f[x];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Lx(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let C=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(C){return!(C!==Ln&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){let P=C===ro&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==vi&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==Mi&&!P)}function c(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),R=i.getParameter(i.MAX_VARYING_VECTORS),w=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=g>0,E=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:y,maxVaryings:R,maxFragmentUniforms:w,vertexTextures:S,maxSamples:E}}function Dx(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Rn,a=new re,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,x=u.clipIntersection,p=u.clipShadows,m=i.get(u);if(!s||g===null||g.length===0||r&&!p)r?h(null):l();else{let y=r?0:n,R=y*4,w=m.clippingState||null;c.value=w,w=h(g,f,R,d);for(let S=0;S!==R;++S)w[S]=e[S];m.clippingState=w,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,g){let x=u!==null?u.length:0,p=null;if(x!==0){if(p=c.value,g!==!0||p===null){let m=d+x*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(p===null||p.length<m)&&(p=new Float32Array(m));for(let R=0,w=d;R!==x;++R,w+=4)o.copy(u[R]).applyMatrix4(y,a),o.normal.toArray(p,w),p[w+3]=o.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,p}}function Ux(i){let t=new WeakMap;function e(o,a){return a===ul?o.mapping=nr:a===dl&&(o.mapping=ir),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===ul||a===dl)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Fc(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var lo=4,ip=[.125,.215,.35,.446,.526,.582],lr=20,Gf=new Ma,sp=new Zt,Hf=null,Wf=0,Xf=0,qf=!1,cr=(1+Math.sqrt(5))/2,co=1/cr,rp=[new K(-cr,co,0),new K(cr,co,0),new K(-co,0,cr),new K(co,0,cr),new K(0,cr,-co),new K(0,cr,co),new K(-1,1,-1),new K(1,1,-1),new K(-1,1,1),new K(1,1,1)],Nx=new K,th=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=Nx}=r;Hf=this._renderer.getRenderTarget(),Wf=this._renderer.getActiveCubeFace(),Xf=this._renderer.getActiveMipmapLevel(),qf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=cp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ap(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Hf,Wf,Xf),this._renderer.xr.enabled=qf,t.scissorTest=!1,jl(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===nr||t.mapping===ir?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Hf=this._renderer.getRenderTarget(),Wf=this._renderer.getActiveCubeFace(),Xf=this._renderer.getActiveMipmapLevel(),qf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Sn,minFilter:Sn,generateMipmaps:!1,type:ro,format:Ln,colorSpace:Ks,depthBuffer:!1},s=op(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=op(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Fx(r)),this._blurMaterial=Bx(r,t,e)}return s}_compileMaterial(t){let e=new jt(this._lodPlanes[0],t);this._renderer.compile(e,Gf)}_sceneToCubeUV(t,e,n,s,r){let c=new Je(90,1,e,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(sp),u.toneMapping=es,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let x=new Me({name:"PMREM.Background",side:an,depthWrite:!1,depthTest:!1}),p=new jt(new $e,x),m=!1,y=t.background;y?y.isColor&&(x.color.copy(y),t.background=null,m=!0):(x.color.copy(sp),m=!0);for(let R=0;R<6;R++){let w=R%3;w===0?(c.up.set(0,l[R],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[R],r.y,r.z)):w===1?(c.up.set(0,0,l[R]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[R],r.z)):(c.up.set(0,l[R],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[R]));let S=this._cubeSize;jl(s,w*S,R>2?S:0,S,S),u.setRenderTarget(s),m&&u.render(p,c),u.render(t,c)}p.geometry.dispose(),p.material.dispose(),u.toneMapping=d,u.autoClear=f,t.background=y}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===nr||t.mapping===ir;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=cp()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ap());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new jt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;jl(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,Gf)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=rp[(s-r-1)%rp.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new jt(this._lodPlanes[s],l),f=l.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*lr-1),x=r/g,p=isFinite(r)?1+Math.floor(h*x):lr;p>lr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${lr}`);let m=[],y=0;for(let C=0;C<lr;++C){let P=C/x,_=Math.exp(-P*P/2);m.push(_),C===0?y+=_:C<p&&(y+=2*_)}for(let C=0;C<m.length;C++)m[C]=m[C]/y;f.envMap.value=t.texture,f.samples.value=p,f.weights.value=m,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:R}=this;f.dTheta.value=g,f.mipInt.value=R-n;let w=this._sizeLods[s],S=3*w*(s>R-lo?s-R+lo:0),E=4*(this._cubeSize-w);jl(e,S,E,3*w,2*w),c.setRenderTarget(e),c.render(u,Gf)}};function Fx(i){let t=[],e=[],n=[],s=i,r=i-lo+1+ip.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>i-lo?c=ip[o-i+lo-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,x=3,p=2,m=1,y=new Float32Array(x*g*d),R=new Float32Array(p*g*d),w=new Float32Array(m*g*d);for(let E=0;E<d;E++){let C=E%3*2/3-1,P=E>2?0:-1,_=[C,P,0,C+2/3,P,0,C+2/3,P+1,0,C,P,0,C+2/3,P+1,0,C,P+1,0];y.set(_,x*g*E),R.set(f,p*g*E);let v=[E,E,E,E,E,E];w.set(v,m*g*E)}let S=new se;S.setAttribute("position",new Ce(y,x)),S.setAttribute("uv",new Ce(R,p)),S.setAttribute("faceIndex",new Ce(w,m)),t.push(S),s>lo&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function op(i,t,e){let n=new $n(i,t,e);return n.texture.mapping=Ta,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function jl(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Bx(i,t,e){let n=new Float32Array(lr),s=new K(0,1,0);return new rn({name:"SphericalGaussianBlur",defines:{n:lr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:nu(),fragmentShader:`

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
		`,blending:ts,depthTest:!1,depthWrite:!1})}function ap(){return new rn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:nu(),fragmentShader:`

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
		`,blending:ts,depthTest:!1,depthWrite:!1})}function cp(){return new rn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:nu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ts,depthTest:!1,depthWrite:!1})}function nu(){return`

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
	`}function Ox(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===ul||c===dl,h=c===nr||c===ir;if(l||h){let u=t.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new th(i)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return l&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new th(i)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function zx(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Zr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function kx(i,t,e,n){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function c(u){let f=u.attributes;for(let d in f)t.update(f[d],i.ARRAY_BUFFER)}function l(u){let f=[],d=u.index,g=u.attributes.position,x=0;if(d!==null){let y=d.array;x=d.version;for(let R=0,w=y.length;R<w;R+=3){let S=y[R+0],E=y[R+1],C=y[R+2];f.push(S,E,E,C,C,S)}}else if(g!==void 0){let y=g.array;x=g.version;for(let R=0,w=y.length/3-1;R<w;R+=3){let S=R+0,E=R+1,C=R+2;f.push(S,E,E,C,C,S)}}else return;let p=new(Ff(f)?ea:ta)(f,1);p.version=x;let m=r.get(u);m&&t.remove(m),r.set(u,p)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function Vx(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){i.drawElements(n,d,r,f*o),e.update(d,n,1)}function l(f,d,g){g!==0&&(i.drawElementsInstanced(n,d,r,f*o,g),e.update(d,n,g))}function h(f,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,g);let p=0;for(let m=0;m<g;m++)p+=d[m];e.update(p,n,1)}function u(f,d,g,x){if(g===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<f.length;m++)l(f[m]/o,d[m],x[m]);else{p.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,x,0,g);let m=0;for(let y=0;y<g;y++)m+=d[y]*x[y];e.update(m,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Gx(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Hx(i,t,e){let n=new WeakMap,s=new _e;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let _=function(){C.dispose(),n.delete(a),a.removeEventListener("dispose",_)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],R=0;d===!0&&(R=1),g===!0&&(R=2),x===!0&&(R=3);let w=a.attributes.position.count*R,S=1;w>t.maxTextureSize&&(S=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);let E=new Float32Array(w*S*4*u),C=new Qo(E,w,S,u);C.type=Mi,C.needsUpdate=!0;let P=R*4;for(let v=0;v<u;v++){let b=p[v],M=m[v],D=y[v],O=w*S*4*v;for(let A=0;A<b.count;A++){let T=A*P;d===!0&&(s.fromBufferAttribute(b,A),E[O+T+0]=s.x,E[O+T+1]=s.y,E[O+T+2]=s.z,E[O+T+3]=0),g===!0&&(s.fromBufferAttribute(M,A),E[O+T+4]=s.x,E[O+T+5]=s.y,E[O+T+6]=s.z,E[O+T+7]=0),x===!0&&(s.fromBufferAttribute(D,A),E[O+T+8]=s.x,E[O+T+9]=s.y,E[O+T+10]=s.z,E[O+T+11]=D.itemSize===4?s.w:1)}}f={count:u,texture:C,size:new Xt(w,S)},n.set(a,f),a.addEventListener("dispose",_)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let x=0;x<l.length;x++)d+=l[x];let g=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Wx(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return u}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var Ap=new dn,lp=new la(1,1),Cp=new Qo,Rp=new Uc,Ip=new ia,hp=[],fp=[],up=new Float32Array(16),dp=new Float32Array(9),pp=new Float32Array(4);function fo(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=hp[s];if(r===void 0&&(r=new Float32Array(s),hp[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function We(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Xe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function nh(i,t){let e=fp[t];e===void 0&&(e=new Int32Array(t),fp[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Xx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function qx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(We(e,t))return;i.uniform2fv(this.addr,t),Xe(e,t)}}function Yx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(We(e,t))return;i.uniform3fv(this.addr,t),Xe(e,t)}}function Zx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(We(e,t))return;i.uniform4fv(this.addr,t),Xe(e,t)}}function Jx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(We(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Xe(e,t)}else{if(We(e,n))return;pp.set(n),i.uniformMatrix2fv(this.addr,!1,pp),Xe(e,n)}}function $x(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(We(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Xe(e,t)}else{if(We(e,n))return;dp.set(n),i.uniformMatrix3fv(this.addr,!1,dp),Xe(e,n)}}function Kx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(We(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Xe(e,t)}else{if(We(e,n))return;up.set(n),i.uniformMatrix4fv(this.addr,!1,up),Xe(e,n)}}function jx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Qx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(We(e,t))return;i.uniform2iv(this.addr,t),Xe(e,t)}}function t2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(We(e,t))return;i.uniform3iv(this.addr,t),Xe(e,t)}}function e2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(We(e,t))return;i.uniform4iv(this.addr,t),Xe(e,t)}}function n2(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function i2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(We(e,t))return;i.uniform2uiv(this.addr,t),Xe(e,t)}}function s2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(We(e,t))return;i.uniform3uiv(this.addr,t),Xe(e,t)}}function r2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(We(e,t))return;i.uniform4uiv(this.addr,t),Xe(e,t)}}function o2(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(lp.compareFunction=Df,r=lp):r=Ap,e.setTexture2D(t||r,s)}function a2(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Rp,s)}function c2(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Ip,s)}function l2(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Cp,s)}function h2(i){switch(i){case 5126:return Xx;case 35664:return qx;case 35665:return Yx;case 35666:return Zx;case 35674:return Jx;case 35675:return $x;case 35676:return Kx;case 5124:case 35670:return jx;case 35667:case 35671:return Qx;case 35668:case 35672:return t2;case 35669:case 35673:return e2;case 5125:return n2;case 36294:return i2;case 36295:return s2;case 36296:return r2;case 35678:case 36198:case 36298:case 36306:case 35682:return o2;case 35679:case 36299:case 36307:return a2;case 35680:case 36300:case 36308:case 36293:return c2;case 36289:case 36303:case 36311:case 36292:return l2}}function f2(i,t){i.uniform1fv(this.addr,t)}function u2(i,t){let e=fo(t,this.size,2);i.uniform2fv(this.addr,e)}function d2(i,t){let e=fo(t,this.size,3);i.uniform3fv(this.addr,e)}function p2(i,t){let e=fo(t,this.size,4);i.uniform4fv(this.addr,e)}function m2(i,t){let e=fo(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function g2(i,t){let e=fo(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function x2(i,t){let e=fo(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function _2(i,t){i.uniform1iv(this.addr,t)}function y2(i,t){i.uniform2iv(this.addr,t)}function v2(i,t){i.uniform3iv(this.addr,t)}function M2(i,t){i.uniform4iv(this.addr,t)}function b2(i,t){i.uniform1uiv(this.addr,t)}function S2(i,t){i.uniform2uiv(this.addr,t)}function w2(i,t){i.uniform3uiv(this.addr,t)}function T2(i,t){i.uniform4uiv(this.addr,t)}function E2(i,t,e){let n=this.cache,s=t.length,r=nh(e,s);We(n,r)||(i.uniform1iv(this.addr,r),Xe(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Ap,r[o])}function A2(i,t,e){let n=this.cache,s=t.length,r=nh(e,s);We(n,r)||(i.uniform1iv(this.addr,r),Xe(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Rp,r[o])}function C2(i,t,e){let n=this.cache,s=t.length,r=nh(e,s);We(n,r)||(i.uniform1iv(this.addr,r),Xe(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Ip,r[o])}function R2(i,t,e){let n=this.cache,s=t.length,r=nh(e,s);We(n,r)||(i.uniform1iv(this.addr,r),Xe(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Cp,r[o])}function I2(i){switch(i){case 5126:return f2;case 35664:return u2;case 35665:return d2;case 35666:return p2;case 35674:return m2;case 35675:return g2;case 35676:return x2;case 5124:case 35670:return _2;case 35667:case 35671:return y2;case 35668:case 35672:return v2;case 35669:case 35673:return M2;case 5125:return b2;case 36294:return S2;case 36295:return w2;case 36296:return T2;case 35678:case 36198:case 36298:case 36306:case 35682:return E2;case 35679:case 36299:case 36307:return A2;case 35680:case 36300:case 36308:case 36293:return C2;case 36289:case 36303:case 36311:case 36292:return R2}}var Zf=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=h2(e.type)}},Jf=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=I2(e.type)}},$f=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Yf=/(\w+)(\])?(\[|\.)?/g;function mp(i,t){i.seq.push(t),i.map[t.id]=t}function P2(i,t,e){let n=i.name,s=n.length;for(Yf.lastIndex=0;;){let r=Yf.exec(n),o=Yf.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){mp(e,l===void 0?new Zf(a,i,t):new Jf(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new $f(a),mp(e,u)),e=u}}}var ho=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);P2(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function gp(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var L2=37297,D2=0;function U2(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var xp=new re;function N2(i){pe._getMatrix(xp,pe.workingColorSpace,i);let t=`mat3( ${xp.elements.map(e=>e.toFixed(4))} )`;switch(pe.getTransfer(i)){case Ko:return[t,"LinearTransferOETF"];case ve:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function _p(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+U2(i.getShaderSource(t),a)}else return r}function F2(i,t){let e=N2(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function B2(i,t){let e;switch(t){case Dd:e="Linear";break;case Ud:e="Reinhard";break;case Nd:e="Cineon";break;case Fd:e="ACESFilmic";break;case Od:e="AgX";break;case zd:e="Neutral";break;case Bd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ql=new K;function O2(){pe.getLuminanceCoefficients(Ql);let i=Ql.x.toFixed(4),t=Ql.y.toFixed(4),e=Ql.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function z2(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Pa).join(`
`)}function k2(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function V2(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Pa(i){return i!==""}function yp(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function vp(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var G2=/^[ \t]*#include +<([\w\d./]+)>/gm;function Kf(i){return i.replace(G2,W2)}var H2=new Map;function W2(i,t){let e=le[t];if(e===void 0){let n=H2.get(t);if(n!==void 0)e=le[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Kf(e)}var X2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Mp(i){return i.replace(X2,q2)}function q2(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function bp(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Y2(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===wa?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===ud?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Li&&(t="SHADOWMAP_TYPE_VSM"),t}function Z2(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case nr:case ir:t="ENVMAP_TYPE_CUBE";break;case Ta:t="ENVMAP_TYPE_CUBE_UV";break}return t}function J2(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case ir:t="ENVMAP_MODE_REFRACTION";break}return t}function $2(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case fl:t="ENVMAP_BLENDING_MULTIPLY";break;case Pd:t="ENVMAP_BLENDING_MIX";break;case Ld:t="ENVMAP_BLENDING_ADD";break}return t}function K2(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function j2(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=Y2(e),l=Z2(e),h=J2(e),u=$2(e),f=K2(e),d=z2(e),g=k2(r),x=s.createProgram(),p,m,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Pa).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Pa).join(`
`),m.length>0&&(m+=`
`)):(p=[bp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Pa).join(`
`),m=[bp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==es?"#define TONE_MAPPING":"",e.toneMapping!==es?le.tonemapping_pars_fragment:"",e.toneMapping!==es?B2("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",le.colorspace_pars_fragment,F2("linearToOutputTexel",e.outputColorSpace),O2(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Pa).join(`
`)),o=Kf(o),o=yp(o,e),o=vp(o,e),a=Kf(a),a=yp(a,e),a=vp(a,e),o=Mp(o),a=Mp(a),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,p=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",e.glslVersion===Uf?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Uf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let R=y+p+o,w=y+m+a,S=gp(s,s.VERTEX_SHADER,R),E=gp(s,s.FRAGMENT_SHADER,w);s.attachShader(x,S),s.attachShader(x,E),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function C(b){if(i.debug.checkShaderErrors){let M=s.getProgramInfoLog(x)||"",D=s.getShaderInfoLog(S)||"",O=s.getShaderInfoLog(E)||"",A=M.trim(),T=D.trim(),F=O.trim(),k=!0,G=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,S,E);else{let Z=_p(s,S,"vertex"),j=_p(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+A+`
`+Z+`
`+j)}else A!==""?console.warn("THREE.WebGLProgram: Program Info Log:",A):(T===""||F==="")&&(G=!1);G&&(b.diagnostics={runnable:k,programLog:A,vertexShader:{log:T,prefix:p},fragmentShader:{log:F,prefix:m}})}s.deleteShader(S),s.deleteShader(E),P=new ho(s,x),_=V2(s,x)}let P;this.getUniforms=function(){return P===void 0&&C(this),P};let _;this.getAttributes=function(){return _===void 0&&C(this),_};let v=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=s.getProgramParameter(x,L2)),v},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=D2++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=S,this.fragmentShader=E,this}var Q2=0,jf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Qf(t),e.set(t,n)),n}},Qf=class{constructor(t){this.id=Q2++,this.code=t,this.usedTimes=0}};function t_(i,t,e,n,s,r,o){let a=new $r,c=new jf,l=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(_){return l.add(_),_===0?"uv":`uv${_}`}function p(_,v,b,M,D){let O=M.fog,A=D.geometry,T=_.isMeshStandardMaterial?M.environment:null,F=(_.isMeshStandardMaterial?e:t).get(_.envMap||T),k=F&&F.mapping===Ta?F.image.height:null,G=g[_.type];_.precision!==null&&(d=s.getMaxPrecision(_.precision),d!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",d,"instead."));let Z=A.morphAttributes.position||A.morphAttributes.normal||A.morphAttributes.color,j=Z!==void 0?Z.length:0,mt=0;A.morphAttributes.position!==void 0&&(mt=1),A.morphAttributes.normal!==void 0&&(mt=2),A.morphAttributes.color!==void 0&&(mt=3);let tt,nt,at,B;if(G){let Ut=Ui[G];tt=Ut.vertexShader,nt=Ut.fragmentShader}else tt=_.vertexShader,nt=_.fragmentShader,c.update(_),at=c.getVertexShaderID(_),B=c.getFragmentShaderID(_);let H=i.getRenderTarget(),I=i.state.buffers.depth.getReversed(),U=D.isInstancedMesh===!0,N=D.isBatchedMesh===!0,Y=!!_.map,$=!!_.matcap,L=!!F,st=!!_.aoMap,lt=!!_.lightMap,ot=!!_.bumpMap,ut=!!_.normalMap,St=!!_.displacementMap,vt=!!_.emissiveMap,Dt=!!_.metalnessMap,qt=!!_.roughnessMap,Vt=_.anisotropy>0,q=_.clearcoat>0,z=_.dispersion>0,pt=_.iridescence>0,X=_.sheen>0,ht=_.transmission>0,et=Vt&&!!_.anisotropyMap,gt=q&&!!_.clearcoatMap,Mt=q&&!!_.clearcoatNormalMap,Rt=q&&!!_.clearcoatRoughnessMap,Lt=pt&&!!_.iridescenceMap,wt=pt&&!!_.iridescenceThicknessMap,It=X&&!!_.sheenColorMap,Ot=X&&!!_.sheenRoughnessMap,Pt=!!_.specularMap,Ct=!!_.specularColorMap,it=!!_.specularIntensityMap,W=ht&&!!_.transmissionMap,rt=ht&&!!_.thicknessMap,J=!!_.gradientMap,yt=!!_.alphaMap,ct=_.alphaTest>0,xt=!!_.alphaHash,Tt=!!_.extensions,bt=es;_.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(bt=i.toneMapping);let Nt={shaderID:G,shaderType:_.type,shaderName:_.name,vertexShader:tt,fragmentShader:nt,defines:_.defines,customVertexShaderID:at,customFragmentShaderID:B,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:d,batching:N,batchingColor:N&&D._colorsTexture!==null,instancing:U,instancingColor:U&&D.instanceColor!==null,instancingMorph:U&&D.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:H===null?i.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:Ks,alphaToCoverage:!!_.alphaToCoverage,map:Y,matcap:$,envMap:L,envMapMode:L&&F.mapping,envMapCubeUVHeight:k,aoMap:st,lightMap:lt,bumpMap:ot,normalMap:ut,displacementMap:f&&St,emissiveMap:vt,normalMapObjectSpace:ut&&_.normalMapType===Hd,normalMapTangentSpace:ut&&_.normalMapType===$l,metalnessMap:Dt,roughnessMap:qt,anisotropy:Vt,anisotropyMap:et,clearcoat:q,clearcoatMap:gt,clearcoatNormalMap:Mt,clearcoatRoughnessMap:Rt,dispersion:z,iridescence:pt,iridescenceMap:Lt,iridescenceThicknessMap:wt,sheen:X,sheenColorMap:It,sheenRoughnessMap:Ot,specularMap:Pt,specularColorMap:Ct,specularIntensityMap:it,transmission:ht,transmissionMap:W,thicknessMap:rt,gradientMap:J,opaque:_.transparent===!1&&_.blending===Js&&_.alphaToCoverage===!1,alphaMap:yt,alphaTest:ct,alphaHash:xt,combine:_.combine,mapUv:Y&&x(_.map.channel),aoMapUv:st&&x(_.aoMap.channel),lightMapUv:lt&&x(_.lightMap.channel),bumpMapUv:ot&&x(_.bumpMap.channel),normalMapUv:ut&&x(_.normalMap.channel),displacementMapUv:St&&x(_.displacementMap.channel),emissiveMapUv:vt&&x(_.emissiveMap.channel),metalnessMapUv:Dt&&x(_.metalnessMap.channel),roughnessMapUv:qt&&x(_.roughnessMap.channel),anisotropyMapUv:et&&x(_.anisotropyMap.channel),clearcoatMapUv:gt&&x(_.clearcoatMap.channel),clearcoatNormalMapUv:Mt&&x(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Rt&&x(_.clearcoatRoughnessMap.channel),iridescenceMapUv:Lt&&x(_.iridescenceMap.channel),iridescenceThicknessMapUv:wt&&x(_.iridescenceThicknessMap.channel),sheenColorMapUv:It&&x(_.sheenColorMap.channel),sheenRoughnessMapUv:Ot&&x(_.sheenRoughnessMap.channel),specularMapUv:Pt&&x(_.specularMap.channel),specularColorMapUv:Ct&&x(_.specularColorMap.channel),specularIntensityMapUv:it&&x(_.specularIntensityMap.channel),transmissionMapUv:W&&x(_.transmissionMap.channel),thicknessMapUv:rt&&x(_.thicknessMap.channel),alphaMapUv:yt&&x(_.alphaMap.channel),vertexTangents:!!A.attributes.tangent&&(ut||Vt),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!A.attributes.color&&A.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!A.attributes.uv&&(Y||yt),fog:!!O,useFog:_.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:_.flatShading===!0&&_.wireframe===!1,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:I,skinning:D.isSkinnedMesh===!0,morphTargets:A.morphAttributes.position!==void 0,morphNormals:A.morphAttributes.normal!==void 0,morphColors:A.morphAttributes.color!==void 0,morphTargetsCount:j,morphTextureStride:mt,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&b.length>0,shadowMapType:i.shadowMap.type,toneMapping:bt,decodeVideoTexture:Y&&_.map.isVideoTexture===!0&&pe.getTransfer(_.map.colorSpace)===ve,decodeVideoTextureEmissive:vt&&_.emissiveMap.isVideoTexture===!0&&pe.getTransfer(_.emissiveMap.colorSpace)===ve,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===ae,flipSided:_.side===an,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Tt&&_.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Tt&&_.extensions.multiDraw===!0||N)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Nt.vertexUv1s=l.has(1),Nt.vertexUv2s=l.has(2),Nt.vertexUv3s=l.has(3),l.clear(),Nt}function m(_){let v=[];if(_.shaderID?v.push(_.shaderID):(v.push(_.customVertexShaderID),v.push(_.customFragmentShaderID)),_.defines!==void 0)for(let b in _.defines)v.push(b),v.push(_.defines[b]);return _.isRawShaderMaterial===!1&&(y(v,_),R(v,_),v.push(i.outputColorSpace)),v.push(_.customProgramCacheKey),v.join()}function y(_,v){_.push(v.precision),_.push(v.outputColorSpace),_.push(v.envMapMode),_.push(v.envMapCubeUVHeight),_.push(v.mapUv),_.push(v.alphaMapUv),_.push(v.lightMapUv),_.push(v.aoMapUv),_.push(v.bumpMapUv),_.push(v.normalMapUv),_.push(v.displacementMapUv),_.push(v.emissiveMapUv),_.push(v.metalnessMapUv),_.push(v.roughnessMapUv),_.push(v.anisotropyMapUv),_.push(v.clearcoatMapUv),_.push(v.clearcoatNormalMapUv),_.push(v.clearcoatRoughnessMapUv),_.push(v.iridescenceMapUv),_.push(v.iridescenceThicknessMapUv),_.push(v.sheenColorMapUv),_.push(v.sheenRoughnessMapUv),_.push(v.specularMapUv),_.push(v.specularColorMapUv),_.push(v.specularIntensityMapUv),_.push(v.transmissionMapUv),_.push(v.thicknessMapUv),_.push(v.combine),_.push(v.fogExp2),_.push(v.sizeAttenuation),_.push(v.morphTargetsCount),_.push(v.morphAttributeCount),_.push(v.numDirLights),_.push(v.numPointLights),_.push(v.numSpotLights),_.push(v.numSpotLightMaps),_.push(v.numHemiLights),_.push(v.numRectAreaLights),_.push(v.numDirLightShadows),_.push(v.numPointLightShadows),_.push(v.numSpotLightShadows),_.push(v.numSpotLightShadowsWithMaps),_.push(v.numLightProbes),_.push(v.shadowMapType),_.push(v.toneMapping),_.push(v.numClippingPlanes),_.push(v.numClipIntersection),_.push(v.depthPacking)}function R(_,v){a.disableAll(),v.supportsVertexTextures&&a.enable(0),v.instancing&&a.enable(1),v.instancingColor&&a.enable(2),v.instancingMorph&&a.enable(3),v.matcap&&a.enable(4),v.envMap&&a.enable(5),v.normalMapObjectSpace&&a.enable(6),v.normalMapTangentSpace&&a.enable(7),v.clearcoat&&a.enable(8),v.iridescence&&a.enable(9),v.alphaTest&&a.enable(10),v.vertexColors&&a.enable(11),v.vertexAlphas&&a.enable(12),v.vertexUv1s&&a.enable(13),v.vertexUv2s&&a.enable(14),v.vertexUv3s&&a.enable(15),v.vertexTangents&&a.enable(16),v.anisotropy&&a.enable(17),v.alphaHash&&a.enable(18),v.batching&&a.enable(19),v.dispersion&&a.enable(20),v.batchingColor&&a.enable(21),v.gradientMap&&a.enable(22),_.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reversedDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),_.push(a.mask)}function w(_){let v=g[_.type],b;if(v){let M=Ui[v];b=tp.clone(M.uniforms)}else b=_.uniforms;return b}function S(_,v){let b;for(let M=0,D=h.length;M<D;M++){let O=h[M];if(O.cacheKey===v){b=O,++b.usedTimes;break}}return b===void 0&&(b=new j2(i,v,_,r),h.push(b)),b}function E(_){if(--_.usedTimes===0){let v=h.indexOf(_);h[v]=h[h.length-1],h.pop(),_.destroy()}}function C(_){c.remove(_)}function P(){c.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:w,acquireProgram:S,releaseProgram:E,releaseShaderCache:C,programs:h,dispose:P}}function e_(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function n_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Sp(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function wp(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,f,d,g,x,p){let m=i[t];return m===void 0?(m={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:x,group:p},i[t]=m):(m.id=u.id,m.object=u,m.geometry=f,m.material=d,m.groupOrder=g,m.renderOrder=u.renderOrder,m.z=x,m.group=p),t++,m}function a(u,f,d,g,x,p){let m=o(u,f,d,g,x,p);d.transmission>0?n.push(m):d.transparent===!0?s.push(m):e.push(m)}function c(u,f,d,g,x,p){let m=o(u,f,d,g,x,p);d.transmission>0?n.unshift(m):d.transparent===!0?s.unshift(m):e.unshift(m)}function l(u,f){e.length>1&&e.sort(u||n_),n.length>1&&n.sort(f||Sp),s.length>1&&s.sort(f||Sp)}function h(){for(let u=t,f=i.length;u<f;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function i_(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new wp,i.set(n,[o])):s>=r.length?(o=new wp,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function s_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new K,color:new Zt};break;case"SpotLight":e={position:new K,direction:new K,color:new Zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new K,color:new Zt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new K,skyColor:new Zt,groundColor:new Zt};break;case"RectAreaLight":e={color:new Zt,position:new K,halfWidth:new K,halfHeight:new K};break}return i[t.id]=e,e}}}function r_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var o_=0;function a_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function c_(i){let t=new s_,e=r_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new K);let s=new K,r=new ne,o=new ne;function a(l){let h=0,u=0,f=0;for(let _=0;_<9;_++)n.probe[_].set(0,0,0);let d=0,g=0,x=0,p=0,m=0,y=0,R=0,w=0,S=0,E=0,C=0;l.sort(a_);for(let _=0,v=l.length;_<v;_++){let b=l[_],M=b.color,D=b.intensity,O=b.distance,A=b.shadow&&b.shadow.map?b.shadow.map.texture:null;if(b.isAmbientLight)h+=M.r*D,u+=M.g*D,f+=M.b*D;else if(b.isLightProbe){for(let T=0;T<9;T++)n.probe[T].addScaledVector(b.sh.coefficients[T],D);C++}else if(b.isDirectionalLight){let T=t.get(b);if(T.color.copy(b.color).multiplyScalar(b.intensity),b.castShadow){let F=b.shadow,k=e.get(b);k.shadowIntensity=F.intensity,k.shadowBias=F.bias,k.shadowNormalBias=F.normalBias,k.shadowRadius=F.radius,k.shadowMapSize=F.mapSize,n.directionalShadow[d]=k,n.directionalShadowMap[d]=A,n.directionalShadowMatrix[d]=b.shadow.matrix,y++}n.directional[d]=T,d++}else if(b.isSpotLight){let T=t.get(b);T.position.setFromMatrixPosition(b.matrixWorld),T.color.copy(M).multiplyScalar(D),T.distance=O,T.coneCos=Math.cos(b.angle),T.penumbraCos=Math.cos(b.angle*(1-b.penumbra)),T.decay=b.decay,n.spot[x]=T;let F=b.shadow;if(b.map&&(n.spotLightMap[S]=b.map,S++,F.updateMatrices(b),b.castShadow&&E++),n.spotLightMatrix[x]=F.matrix,b.castShadow){let k=e.get(b);k.shadowIntensity=F.intensity,k.shadowBias=F.bias,k.shadowNormalBias=F.normalBias,k.shadowRadius=F.radius,k.shadowMapSize=F.mapSize,n.spotShadow[x]=k,n.spotShadowMap[x]=A,w++}x++}else if(b.isRectAreaLight){let T=t.get(b);T.color.copy(M).multiplyScalar(D),T.halfWidth.set(b.width*.5,0,0),T.halfHeight.set(0,b.height*.5,0),n.rectArea[p]=T,p++}else if(b.isPointLight){let T=t.get(b);if(T.color.copy(b.color).multiplyScalar(b.intensity),T.distance=b.distance,T.decay=b.decay,b.castShadow){let F=b.shadow,k=e.get(b);k.shadowIntensity=F.intensity,k.shadowBias=F.bias,k.shadowNormalBias=F.normalBias,k.shadowRadius=F.radius,k.shadowMapSize=F.mapSize,k.shadowCameraNear=F.camera.near,k.shadowCameraFar=F.camera.far,n.pointShadow[g]=k,n.pointShadowMap[g]=A,n.pointShadowMatrix[g]=b.shadow.matrix,R++}n.point[g]=T,g++}else if(b.isHemisphereLight){let T=t.get(b);T.skyColor.copy(b.color).multiplyScalar(D),T.groundColor.copy(b.groundColor).multiplyScalar(D),n.hemi[m]=T,m++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ht.LTC_FLOAT_1,n.rectAreaLTC2=Ht.LTC_FLOAT_2):(n.rectAreaLTC1=Ht.LTC_HALF_1,n.rectAreaLTC2=Ht.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let P=n.hash;(P.directionalLength!==d||P.pointLength!==g||P.spotLength!==x||P.rectAreaLength!==p||P.hemiLength!==m||P.numDirectionalShadows!==y||P.numPointShadows!==R||P.numSpotShadows!==w||P.numSpotMaps!==S||P.numLightProbes!==C)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=p,n.point.length=g,n.hemi.length=m,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=R,n.pointShadowMap.length=R,n.spotShadow.length=w,n.spotShadowMap.length=w,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=R,n.spotLightMatrix.length=w+S-E,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=C,P.directionalLength=d,P.pointLength=g,P.spotLength=x,P.rectAreaLength=p,P.hemiLength=m,P.numDirectionalShadows=y,P.numPointShadows=R,P.numSpotShadows=w,P.numSpotMaps=S,P.numLightProbes=C,n.version=o_++)}function c(l,h){let u=0,f=0,d=0,g=0,x=0,p=h.matrixWorldInverse;for(let m=0,y=l.length;m<y;m++){let R=l[m];if(R.isDirectionalLight){let w=n.directional[u];w.direction.setFromMatrixPosition(R.matrixWorld),s.setFromMatrixPosition(R.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(p),u++}else if(R.isSpotLight){let w=n.spot[d];w.position.setFromMatrixPosition(R.matrixWorld),w.position.applyMatrix4(p),w.direction.setFromMatrixPosition(R.matrixWorld),s.setFromMatrixPosition(R.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(p),d++}else if(R.isRectAreaLight){let w=n.rectArea[g];w.position.setFromMatrixPosition(R.matrixWorld),w.position.applyMatrix4(p),o.identity(),r.copy(R.matrixWorld),r.premultiply(p),o.extractRotation(r),w.halfWidth.set(R.width*.5,0,0),w.halfHeight.set(0,R.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),g++}else if(R.isPointLight){let w=n.point[f];w.position.setFromMatrixPosition(R.matrixWorld),w.position.applyMatrix4(p),f++}else if(R.isHemisphereLight){let w=n.hemi[x];w.direction.setFromMatrixPosition(R.matrixWorld),w.direction.transformDirection(p),x++}}}return{setup:a,setupView:c,state:n}}function Tp(i){let t=new c_(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function l_(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Tp(i),t.set(s,[a])):r>=o.length?(a=new Tp(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var h_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,f_=`uniform sampler2D shadow_pass;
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
}`;function u_(i,t,e){let n=new to,s=new Xt,r=new Xt,o=new _e,a=new qc({depthPacking:Gd}),c=new Yc,l={},h=e.maxTextureSize,u={[ji]:an,[an]:ji,[ae]:ae},f=new rn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Xt},radius:{value:4}},vertexShader:h_,fragmentShader:f_}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new se;g.setAttribute("position",new Ce(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new jt(g,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=wa;let m=this.type;this.render=function(E,C,P){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||E.length===0)return;let _=i.getRenderTarget(),v=i.getActiveCubeFace(),b=i.getActiveMipmapLevel(),M=i.state;M.setBlending(ts),M.buffers.depth.getReversed()===!0?M.buffers.color.setClear(0,0,0,0):M.buffers.color.setClear(1,1,1,1),M.buffers.depth.setTest(!0),M.setScissorTest(!1);let D=m!==Li&&this.type===Li,O=m===Li&&this.type!==Li;for(let A=0,T=E.length;A<T;A++){let F=E[A],k=F.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",F,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let G=k.getFrameExtents();if(s.multiply(G),r.copy(k.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/G.x),s.x=r.x*G.x,k.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/G.y),s.y=r.y*G.y,k.mapSize.y=r.y)),k.map===null||D===!0||O===!0){let j=this.type!==Li?{minFilter:In,magFilter:In}:{};k.map!==null&&k.map.dispose(),k.map=new $n(s.x,s.y,j),k.map.texture.name=F.name+".shadowMap",k.camera.updateProjectionMatrix()}i.setRenderTarget(k.map),i.clear();let Z=k.getViewportCount();for(let j=0;j<Z;j++){let mt=k.getViewport(j);o.set(r.x*mt.x,r.y*mt.y,r.x*mt.z,r.y*mt.w),M.viewport(o),k.updateMatrices(F,j),n=k.getFrustum(),w(C,P,k.camera,F,this.type)}k.isPointLightShadow!==!0&&this.type===Li&&y(k,P),k.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(_,v,b)};function y(E,C){let P=t.update(x);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new $n(s.x,s.y)),f.uniforms.shadow_pass.value=E.map.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(C,null,P,f,x,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(C,null,P,d,x,null)}function R(E,C,P,_){let v=null,b=P.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(b!==void 0)v=b;else if(v=P.isPointLight===!0?c:a,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){let M=v.uuid,D=C.uuid,O=l[M];O===void 0&&(O={},l[M]=O);let A=O[D];A===void 0&&(A=v.clone(),O[D]=A,C.addEventListener("dispose",S)),v=A}if(v.visible=C.visible,v.wireframe=C.wireframe,_===Li?v.side=C.shadowSide!==null?C.shadowSide:C.side:v.side=C.shadowSide!==null?C.shadowSide:u[C.side],v.alphaMap=C.alphaMap,v.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,v.map=C.map,v.clipShadows=C.clipShadows,v.clippingPlanes=C.clippingPlanes,v.clipIntersection=C.clipIntersection,v.displacementMap=C.displacementMap,v.displacementScale=C.displacementScale,v.displacementBias=C.displacementBias,v.wireframeLinewidth=C.wireframeLinewidth,v.linewidth=C.linewidth,P.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let M=i.properties.get(v);M.light=P}return v}function w(E,C,P,_,v){if(E.visible===!1)return;if(E.layers.test(C.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&v===Li)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,E.matrixWorld);let D=t.update(E),O=E.material;if(Array.isArray(O)){let A=D.groups;for(let T=0,F=A.length;T<F;T++){let k=A[T],G=O[k.materialIndex];if(G&&G.visible){let Z=R(E,G,_,v);E.onBeforeShadow(i,E,C,P,D,Z,k),i.renderBufferDirect(P,null,D,Z,E,k),E.onAfterShadow(i,E,C,P,D,Z,k)}}}else if(O.visible){let A=R(E,O,_,v);E.onBeforeShadow(i,E,C,P,D,A,null),i.renderBufferDirect(P,null,D,A,E,null),E.onAfterShadow(i,E,C,P,D,A,null)}}let M=E.children;for(let D=0,O=M.length;D<O;D++)w(M[D],C,P,_,v)}function S(E){E.target.removeEventListener("dispose",S);for(let P in l){let _=l[P],v=E.target.uuid;v in _&&(_[v].dispose(),delete _[v])}}}var d_={[sl]:rl,[ol]:ll,[al]:hl,[$s]:cl,[rl]:sl,[ll]:ol,[hl]:al,[cl]:$s};function p_(i,t){function e(){let W=!1,rt=new _e,J=null,yt=new _e(0,0,0,0);return{setMask:function(ct){J!==ct&&!W&&(i.colorMask(ct,ct,ct,ct),J=ct)},setLocked:function(ct){W=ct},setClear:function(ct,xt,Tt,bt,Nt){Nt===!0&&(ct*=bt,xt*=bt,Tt*=bt),rt.set(ct,xt,Tt,bt),yt.equals(rt)===!1&&(i.clearColor(ct,xt,Tt,bt),yt.copy(rt))},reset:function(){W=!1,J=null,yt.set(-1,0,0,0)}}}function n(){let W=!1,rt=!1,J=null,yt=null,ct=null;return{setReversed:function(xt){if(rt!==xt){let Tt=t.get("EXT_clip_control");xt?Tt.clipControlEXT(Tt.LOWER_LEFT_EXT,Tt.ZERO_TO_ONE_EXT):Tt.clipControlEXT(Tt.LOWER_LEFT_EXT,Tt.NEGATIVE_ONE_TO_ONE_EXT),rt=xt;let bt=ct;ct=null,this.setClear(bt)}},getReversed:function(){return rt},setTest:function(xt){xt?H(i.DEPTH_TEST):I(i.DEPTH_TEST)},setMask:function(xt){J!==xt&&!W&&(i.depthMask(xt),J=xt)},setFunc:function(xt){if(rt&&(xt=d_[xt]),yt!==xt){switch(xt){case sl:i.depthFunc(i.NEVER);break;case rl:i.depthFunc(i.ALWAYS);break;case ol:i.depthFunc(i.LESS);break;case $s:i.depthFunc(i.LEQUAL);break;case al:i.depthFunc(i.EQUAL);break;case cl:i.depthFunc(i.GEQUAL);break;case ll:i.depthFunc(i.GREATER);break;case hl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}yt=xt}},setLocked:function(xt){W=xt},setClear:function(xt){ct!==xt&&(rt&&(xt=1-xt),i.clearDepth(xt),ct=xt)},reset:function(){W=!1,J=null,yt=null,ct=null,rt=!1}}}function s(){let W=!1,rt=null,J=null,yt=null,ct=null,xt=null,Tt=null,bt=null,Nt=null;return{setTest:function(Ut){W||(Ut?H(i.STENCIL_TEST):I(i.STENCIL_TEST))},setMask:function(Ut){rt!==Ut&&!W&&(i.stencilMask(Ut),rt=Ut)},setFunc:function(Ut,Ft,zt){(J!==Ut||yt!==Ft||ct!==zt)&&(i.stencilFunc(Ut,Ft,zt),J=Ut,yt=Ft,ct=zt)},setOp:function(Ut,Ft,zt){(xt!==Ut||Tt!==Ft||bt!==zt)&&(i.stencilOp(Ut,Ft,zt),xt=Ut,Tt=Ft,bt=zt)},setLocked:function(Ut){W=Ut},setClear:function(Ut){Nt!==Ut&&(i.clearStencil(Ut),Nt=Ut)},reset:function(){W=!1,rt=null,J=null,yt=null,ct=null,xt=null,Tt=null,bt=null,Nt=null}}}let r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap,h={},u={},f=new WeakMap,d=[],g=null,x=!1,p=null,m=null,y=null,R=null,w=null,S=null,E=null,C=new Zt(0,0,0),P=0,_=!1,v=null,b=null,M=null,D=null,O=null,A=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),T=!1,F=0,k=i.getParameter(i.VERSION);k.indexOf("WebGL")!==-1?(F=parseFloat(/^WebGL (\d)/.exec(k)[1]),T=F>=1):k.indexOf("OpenGL ES")!==-1&&(F=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),T=F>=2);let G=null,Z={},j=i.getParameter(i.SCISSOR_BOX),mt=i.getParameter(i.VIEWPORT),tt=new _e().fromArray(j),nt=new _e().fromArray(mt);function at(W,rt,J,yt){let ct=new Uint8Array(4),xt=i.createTexture();i.bindTexture(W,xt),i.texParameteri(W,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(W,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Tt=0;Tt<J;Tt++)W===i.TEXTURE_3D||W===i.TEXTURE_2D_ARRAY?i.texImage3D(rt,0,i.RGBA,1,1,yt,0,i.RGBA,i.UNSIGNED_BYTE,ct):i.texImage2D(rt+Tt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ct);return xt}let B={};B[i.TEXTURE_2D]=at(i.TEXTURE_2D,i.TEXTURE_2D,1),B[i.TEXTURE_CUBE_MAP]=at(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),B[i.TEXTURE_2D_ARRAY]=at(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),B[i.TEXTURE_3D]=at(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),H(i.DEPTH_TEST),o.setFunc($s),ot(!1),ut(bf),H(i.CULL_FACE),st(ts);function H(W){h[W]!==!0&&(i.enable(W),h[W]=!0)}function I(W){h[W]!==!1&&(i.disable(W),h[W]=!1)}function U(W,rt){return u[W]!==rt?(i.bindFramebuffer(W,rt),u[W]=rt,W===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=rt),W===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=rt),!0):!1}function N(W,rt){let J=d,yt=!1;if(W){J=f.get(rt),J===void 0&&(J=[],f.set(rt,J));let ct=W.textures;if(J.length!==ct.length||J[0]!==i.COLOR_ATTACHMENT0){for(let xt=0,Tt=ct.length;xt<Tt;xt++)J[xt]=i.COLOR_ATTACHMENT0+xt;J.length=ct.length,yt=!0}}else J[0]!==i.BACK&&(J[0]=i.BACK,yt=!0);yt&&i.drawBuffers(J)}function Y(W){return g!==W?(i.useProgram(W),g=W,!0):!1}let $={[Ms]:i.FUNC_ADD,[pd]:i.FUNC_SUBTRACT,[md]:i.FUNC_REVERSE_SUBTRACT};$[gd]=i.MIN,$[xd]=i.MAX;let L={[_d]:i.ZERO,[yd]:i.ONE,[vd]:i.SRC_COLOR,[Cc]:i.SRC_ALPHA,[Ed]:i.SRC_ALPHA_SATURATE,[wd]:i.DST_COLOR,[bd]:i.DST_ALPHA,[Md]:i.ONE_MINUS_SRC_COLOR,[Rc]:i.ONE_MINUS_SRC_ALPHA,[Td]:i.ONE_MINUS_DST_COLOR,[Sd]:i.ONE_MINUS_DST_ALPHA,[Ad]:i.CONSTANT_COLOR,[Cd]:i.ONE_MINUS_CONSTANT_COLOR,[Rd]:i.CONSTANT_ALPHA,[Id]:i.ONE_MINUS_CONSTANT_ALPHA};function st(W,rt,J,yt,ct,xt,Tt,bt,Nt,Ut){if(W===ts){x===!0&&(I(i.BLEND),x=!1);return}if(x===!1&&(H(i.BLEND),x=!0),W!==dd){if(W!==p||Ut!==_){if((m!==Ms||w!==Ms)&&(i.blendEquation(i.FUNC_ADD),m=Ms,w=Ms),Ut)switch(W){case Js:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Di:i.blendFunc(i.ONE,i.ONE);break;case Sf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case wf:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}else switch(W){case Js:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Di:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Sf:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case wf:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}y=null,R=null,S=null,E=null,C.set(0,0,0),P=0,p=W,_=Ut}return}ct=ct||rt,xt=xt||J,Tt=Tt||yt,(rt!==m||ct!==w)&&(i.blendEquationSeparate($[rt],$[ct]),m=rt,w=ct),(J!==y||yt!==R||xt!==S||Tt!==E)&&(i.blendFuncSeparate(L[J],L[yt],L[xt],L[Tt]),y=J,R=yt,S=xt,E=Tt),(bt.equals(C)===!1||Nt!==P)&&(i.blendColor(bt.r,bt.g,bt.b,Nt),C.copy(bt),P=Nt),p=W,_=!1}function lt(W,rt){W.side===ae?I(i.CULL_FACE):H(i.CULL_FACE);let J=W.side===an;rt&&(J=!J),ot(J),W.blending===Js&&W.transparent===!1?st(ts):st(W.blending,W.blendEquation,W.blendSrc,W.blendDst,W.blendEquationAlpha,W.blendSrcAlpha,W.blendDstAlpha,W.blendColor,W.blendAlpha,W.premultipliedAlpha),o.setFunc(W.depthFunc),o.setTest(W.depthTest),o.setMask(W.depthWrite),r.setMask(W.colorWrite);let yt=W.stencilWrite;a.setTest(yt),yt&&(a.setMask(W.stencilWriteMask),a.setFunc(W.stencilFunc,W.stencilRef,W.stencilFuncMask),a.setOp(W.stencilFail,W.stencilZFail,W.stencilZPass)),vt(W.polygonOffset,W.polygonOffsetFactor,W.polygonOffsetUnits),W.alphaToCoverage===!0?H(i.SAMPLE_ALPHA_TO_COVERAGE):I(i.SAMPLE_ALPHA_TO_COVERAGE)}function ot(W){v!==W&&(W?i.frontFace(i.CW):i.frontFace(i.CCW),v=W)}function ut(W){W!==hd?(H(i.CULL_FACE),W!==b&&(W===bf?i.cullFace(i.BACK):W===fd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):I(i.CULL_FACE),b=W}function St(W){W!==M&&(T&&i.lineWidth(W),M=W)}function vt(W,rt,J){W?(H(i.POLYGON_OFFSET_FILL),(D!==rt||O!==J)&&(i.polygonOffset(rt,J),D=rt,O=J)):I(i.POLYGON_OFFSET_FILL)}function Dt(W){W?H(i.SCISSOR_TEST):I(i.SCISSOR_TEST)}function qt(W){W===void 0&&(W=i.TEXTURE0+A-1),G!==W&&(i.activeTexture(W),G=W)}function Vt(W,rt,J){J===void 0&&(G===null?J=i.TEXTURE0+A-1:J=G);let yt=Z[J];yt===void 0&&(yt={type:void 0,texture:void 0},Z[J]=yt),(yt.type!==W||yt.texture!==rt)&&(G!==J&&(i.activeTexture(J),G=J),i.bindTexture(W,rt||B[W]),yt.type=W,yt.texture=rt)}function q(){let W=Z[G];W!==void 0&&W.type!==void 0&&(i.bindTexture(W.type,null),W.type=void 0,W.texture=void 0)}function z(){try{i.compressedTexImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function pt(){try{i.compressedTexImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function X(){try{i.texSubImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function ht(){try{i.texSubImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function et(){try{i.compressedTexSubImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function gt(){try{i.compressedTexSubImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Mt(){try{i.texStorage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Rt(){try{i.texStorage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Lt(){try{i.texImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function wt(){try{i.texImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function It(W){tt.equals(W)===!1&&(i.scissor(W.x,W.y,W.z,W.w),tt.copy(W))}function Ot(W){nt.equals(W)===!1&&(i.viewport(W.x,W.y,W.z,W.w),nt.copy(W))}function Pt(W,rt){let J=l.get(rt);J===void 0&&(J=new WeakMap,l.set(rt,J));let yt=J.get(W);yt===void 0&&(yt=i.getUniformBlockIndex(rt,W.name),J.set(W,yt))}function Ct(W,rt){let yt=l.get(rt).get(W);c.get(rt)!==yt&&(i.uniformBlockBinding(rt,yt,W.__bindingPointIndex),c.set(rt,yt))}function it(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},G=null,Z={},u={},f=new WeakMap,d=[],g=null,x=!1,p=null,m=null,y=null,R=null,w=null,S=null,E=null,C=new Zt(0,0,0),P=0,_=!1,v=null,b=null,M=null,D=null,O=null,tt.set(0,0,i.canvas.width,i.canvas.height),nt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:H,disable:I,bindFramebuffer:U,drawBuffers:N,useProgram:Y,setBlending:st,setMaterial:lt,setFlipSided:ot,setCullFace:ut,setLineWidth:St,setPolygonOffset:vt,setScissorTest:Dt,activeTexture:qt,bindTexture:Vt,unbindTexture:q,compressedTexImage2D:z,compressedTexImage3D:pt,texImage2D:Lt,texImage3D:wt,updateUBOMapping:Pt,uniformBlockBinding:Ct,texStorage2D:Mt,texStorage3D:Rt,texSubImage2D:X,texSubImage3D:ht,compressedTexSubImage2D:et,compressedTexSubImage3D:gt,scissor:It,viewport:Ot,reset:it}}function m_(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Xt,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(q,z){return d?new OffscreenCanvas(q,z):Yr("canvas")}function x(q,z,pt){let X=1,ht=Vt(q);if((ht.width>pt||ht.height>pt)&&(X=pt/Math.max(ht.width,ht.height)),X<1)if(typeof HTMLImageElement<"u"&&q instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&q instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&q instanceof ImageBitmap||typeof VideoFrame<"u"&&q instanceof VideoFrame){let et=Math.floor(X*ht.width),gt=Math.floor(X*ht.height);u===void 0&&(u=g(et,gt));let Mt=z?g(et,gt):u;return Mt.width=et,Mt.height=gt,Mt.getContext("2d").drawImage(q,0,0,et,gt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ht.width+"x"+ht.height+") to ("+et+"x"+gt+")."),Mt}else return"data"in q&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ht.width+"x"+ht.height+")."),q;return q}function p(q){return q.generateMipmaps}function m(q){i.generateMipmap(q)}function y(q){return q.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:q.isWebGL3DRenderTarget?i.TEXTURE_3D:q.isWebGLArrayRenderTarget||q.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function R(q,z,pt,X,ht=!1){if(q!==null){if(i[q]!==void 0)return i[q];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+q+"'")}let et=z;if(z===i.RED&&(pt===i.FLOAT&&(et=i.R32F),pt===i.HALF_FLOAT&&(et=i.R16F),pt===i.UNSIGNED_BYTE&&(et=i.R8)),z===i.RED_INTEGER&&(pt===i.UNSIGNED_BYTE&&(et=i.R8UI),pt===i.UNSIGNED_SHORT&&(et=i.R16UI),pt===i.UNSIGNED_INT&&(et=i.R32UI),pt===i.BYTE&&(et=i.R8I),pt===i.SHORT&&(et=i.R16I),pt===i.INT&&(et=i.R32I)),z===i.RG&&(pt===i.FLOAT&&(et=i.RG32F),pt===i.HALF_FLOAT&&(et=i.RG16F),pt===i.UNSIGNED_BYTE&&(et=i.RG8)),z===i.RG_INTEGER&&(pt===i.UNSIGNED_BYTE&&(et=i.RG8UI),pt===i.UNSIGNED_SHORT&&(et=i.RG16UI),pt===i.UNSIGNED_INT&&(et=i.RG32UI),pt===i.BYTE&&(et=i.RG8I),pt===i.SHORT&&(et=i.RG16I),pt===i.INT&&(et=i.RG32I)),z===i.RGB_INTEGER&&(pt===i.UNSIGNED_BYTE&&(et=i.RGB8UI),pt===i.UNSIGNED_SHORT&&(et=i.RGB16UI),pt===i.UNSIGNED_INT&&(et=i.RGB32UI),pt===i.BYTE&&(et=i.RGB8I),pt===i.SHORT&&(et=i.RGB16I),pt===i.INT&&(et=i.RGB32I)),z===i.RGBA_INTEGER&&(pt===i.UNSIGNED_BYTE&&(et=i.RGBA8UI),pt===i.UNSIGNED_SHORT&&(et=i.RGBA16UI),pt===i.UNSIGNED_INT&&(et=i.RGBA32UI),pt===i.BYTE&&(et=i.RGBA8I),pt===i.SHORT&&(et=i.RGBA16I),pt===i.INT&&(et=i.RGBA32I)),z===i.RGB&&(pt===i.UNSIGNED_INT_5_9_9_9_REV&&(et=i.RGB9_E5),pt===i.UNSIGNED_INT_10F_11F_11F_REV&&(et=i.R11F_G11F_B10F)),z===i.RGBA){let gt=ht?Ko:pe.getTransfer(X);pt===i.FLOAT&&(et=i.RGBA32F),pt===i.HALF_FLOAT&&(et=i.RGBA16F),pt===i.UNSIGNED_BYTE&&(et=gt===ve?i.SRGB8_ALPHA8:i.RGBA8),pt===i.UNSIGNED_SHORT_4_4_4_4&&(et=i.RGBA4),pt===i.UNSIGNED_SHORT_5_5_5_1&&(et=i.RGB5_A1)}return(et===i.R16F||et===i.R32F||et===i.RG16F||et===i.RG32F||et===i.RGBA16F||et===i.RGBA32F)&&t.get("EXT_color_buffer_float"),et}function w(q,z){let pt;return q?z===null||z===Es||z===oo?pt=i.DEPTH24_STENCIL8:z===Mi?pt=i.DEPTH32F_STENCIL8:z===so&&(pt=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):z===null||z===Es||z===oo?pt=i.DEPTH_COMPONENT24:z===Mi?pt=i.DEPTH_COMPONENT32F:z===so&&(pt=i.DEPTH_COMPONENT16),pt}function S(q,z){return p(q)===!0||q.isFramebufferTexture&&q.minFilter!==In&&q.minFilter!==Sn?Math.log2(Math.max(z.width,z.height))+1:q.mipmaps!==void 0&&q.mipmaps.length>0?q.mipmaps.length:q.isCompressedTexture&&Array.isArray(q.image)?z.mipmaps.length:1}function E(q){let z=q.target;z.removeEventListener("dispose",E),P(z),z.isVideoTexture&&h.delete(z)}function C(q){let z=q.target;z.removeEventListener("dispose",C),v(z)}function P(q){let z=n.get(q);if(z.__webglInit===void 0)return;let pt=q.source,X=f.get(pt);if(X){let ht=X[z.__cacheKey];ht.usedTimes--,ht.usedTimes===0&&_(q),Object.keys(X).length===0&&f.delete(pt)}n.remove(q)}function _(q){let z=n.get(q);i.deleteTexture(z.__webglTexture);let pt=q.source,X=f.get(pt);delete X[z.__cacheKey],o.memory.textures--}function v(q){let z=n.get(q);if(q.depthTexture&&(q.depthTexture.dispose(),n.remove(q.depthTexture)),q.isWebGLCubeRenderTarget)for(let X=0;X<6;X++){if(Array.isArray(z.__webglFramebuffer[X]))for(let ht=0;ht<z.__webglFramebuffer[X].length;ht++)i.deleteFramebuffer(z.__webglFramebuffer[X][ht]);else i.deleteFramebuffer(z.__webglFramebuffer[X]);z.__webglDepthbuffer&&i.deleteRenderbuffer(z.__webglDepthbuffer[X])}else{if(Array.isArray(z.__webglFramebuffer))for(let X=0;X<z.__webglFramebuffer.length;X++)i.deleteFramebuffer(z.__webglFramebuffer[X]);else i.deleteFramebuffer(z.__webglFramebuffer);if(z.__webglDepthbuffer&&i.deleteRenderbuffer(z.__webglDepthbuffer),z.__webglMultisampledFramebuffer&&i.deleteFramebuffer(z.__webglMultisampledFramebuffer),z.__webglColorRenderbuffer)for(let X=0;X<z.__webglColorRenderbuffer.length;X++)z.__webglColorRenderbuffer[X]&&i.deleteRenderbuffer(z.__webglColorRenderbuffer[X]);z.__webglDepthRenderbuffer&&i.deleteRenderbuffer(z.__webglDepthRenderbuffer)}let pt=q.textures;for(let X=0,ht=pt.length;X<ht;X++){let et=n.get(pt[X]);et.__webglTexture&&(i.deleteTexture(et.__webglTexture),o.memory.textures--),n.remove(pt[X])}n.remove(q)}let b=0;function M(){b=0}function D(){let q=b;return q>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+q+" texture units while this GPU supports only "+s.maxTextures),b+=1,q}function O(q){let z=[];return z.push(q.wrapS),z.push(q.wrapT),z.push(q.wrapR||0),z.push(q.magFilter),z.push(q.minFilter),z.push(q.anisotropy),z.push(q.internalFormat),z.push(q.format),z.push(q.type),z.push(q.generateMipmaps),z.push(q.premultiplyAlpha),z.push(q.flipY),z.push(q.unpackAlignment),z.push(q.colorSpace),z.join()}function A(q,z){let pt=n.get(q);if(q.isVideoTexture&&Dt(q),q.isRenderTargetTexture===!1&&q.isExternalTexture!==!0&&q.version>0&&pt.__version!==q.version){let X=q.image;if(X===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(X.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{B(pt,q,z);return}}else q.isExternalTexture&&(pt.__webglTexture=q.sourceTexture?q.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,pt.__webglTexture,i.TEXTURE0+z)}function T(q,z){let pt=n.get(q);if(q.isRenderTargetTexture===!1&&q.version>0&&pt.__version!==q.version){B(pt,q,z);return}e.bindTexture(i.TEXTURE_2D_ARRAY,pt.__webglTexture,i.TEXTURE0+z)}function F(q,z){let pt=n.get(q);if(q.isRenderTargetTexture===!1&&q.version>0&&pt.__version!==q.version){B(pt,q,z);return}e.bindTexture(i.TEXTURE_3D,pt.__webglTexture,i.TEXTURE0+z)}function k(q,z){let pt=n.get(q);if(q.version>0&&pt.__version!==q.version){H(pt,q,z);return}e.bindTexture(i.TEXTURE_CUBE_MAP,pt.__webglTexture,i.TEXTURE0+z)}let G={[bs]:i.REPEAT,[vs]:i.CLAMP_TO_EDGE,[Wr]:i.MIRRORED_REPEAT},Z={[In]:i.NEAREST,[kd]:i.NEAREST_MIPMAP_NEAREST,[Ea]:i.NEAREST_MIPMAP_LINEAR,[Sn]:i.LINEAR,[pl]:i.LINEAR_MIPMAP_NEAREST,[ii]:i.LINEAR_MIPMAP_LINEAR},j={[Wd]:i.NEVER,[$d]:i.ALWAYS,[Xd]:i.LESS,[Df]:i.LEQUAL,[qd]:i.EQUAL,[Jd]:i.GEQUAL,[Yd]:i.GREATER,[Zd]:i.NOTEQUAL};function mt(q,z){if(z.type===Mi&&t.has("OES_texture_float_linear")===!1&&(z.magFilter===Sn||z.magFilter===pl||z.magFilter===Ea||z.magFilter===ii||z.minFilter===Sn||z.minFilter===pl||z.minFilter===Ea||z.minFilter===ii)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(q,i.TEXTURE_WRAP_S,G[z.wrapS]),i.texParameteri(q,i.TEXTURE_WRAP_T,G[z.wrapT]),(q===i.TEXTURE_3D||q===i.TEXTURE_2D_ARRAY)&&i.texParameteri(q,i.TEXTURE_WRAP_R,G[z.wrapR]),i.texParameteri(q,i.TEXTURE_MAG_FILTER,Z[z.magFilter]),i.texParameteri(q,i.TEXTURE_MIN_FILTER,Z[z.minFilter]),z.compareFunction&&(i.texParameteri(q,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(q,i.TEXTURE_COMPARE_FUNC,j[z.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(z.magFilter===In||z.minFilter!==Ea&&z.minFilter!==ii||z.type===Mi&&t.has("OES_texture_float_linear")===!1)return;if(z.anisotropy>1||n.get(z).__currentAnisotropy){let pt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(q,pt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(z.anisotropy,s.getMaxAnisotropy())),n.get(z).__currentAnisotropy=z.anisotropy}}}function tt(q,z){let pt=!1;q.__webglInit===void 0&&(q.__webglInit=!0,z.addEventListener("dispose",E));let X=z.source,ht=f.get(X);ht===void 0&&(ht={},f.set(X,ht));let et=O(z);if(et!==q.__cacheKey){ht[et]===void 0&&(ht[et]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,pt=!0),ht[et].usedTimes++;let gt=ht[q.__cacheKey];gt!==void 0&&(ht[q.__cacheKey].usedTimes--,gt.usedTimes===0&&_(z)),q.__cacheKey=et,q.__webglTexture=ht[et].texture}return pt}function nt(q,z,pt){return Math.floor(Math.floor(q/pt)/z)}function at(q,z,pt,X){let et=q.updateRanges;if(et.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,z.width,z.height,pt,X,z.data);else{et.sort((wt,It)=>wt.start-It.start);let gt=0;for(let wt=1;wt<et.length;wt++){let It=et[gt],Ot=et[wt],Pt=It.start+It.count,Ct=nt(Ot.start,z.width,4),it=nt(It.start,z.width,4);Ot.start<=Pt+1&&Ct===it&&nt(Ot.start+Ot.count-1,z.width,4)===Ct?It.count=Math.max(It.count,Ot.start+Ot.count-It.start):(++gt,et[gt]=Ot)}et.length=gt+1;let Mt=i.getParameter(i.UNPACK_ROW_LENGTH),Rt=i.getParameter(i.UNPACK_SKIP_PIXELS),Lt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,z.width);for(let wt=0,It=et.length;wt<It;wt++){let Ot=et[wt],Pt=Math.floor(Ot.start/4),Ct=Math.ceil(Ot.count/4),it=Pt%z.width,W=Math.floor(Pt/z.width),rt=Ct,J=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,it),i.pixelStorei(i.UNPACK_SKIP_ROWS,W),e.texSubImage2D(i.TEXTURE_2D,0,it,W,rt,J,pt,X,z.data)}q.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,Mt),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Rt),i.pixelStorei(i.UNPACK_SKIP_ROWS,Lt)}}function B(q,z,pt){let X=i.TEXTURE_2D;(z.isDataArrayTexture||z.isCompressedArrayTexture)&&(X=i.TEXTURE_2D_ARRAY),z.isData3DTexture&&(X=i.TEXTURE_3D);let ht=tt(q,z),et=z.source;e.bindTexture(X,q.__webglTexture,i.TEXTURE0+pt);let gt=n.get(et);if(et.version!==gt.__version||ht===!0){e.activeTexture(i.TEXTURE0+pt);let Mt=pe.getPrimaries(pe.workingColorSpace),Rt=z.colorSpace===ns?null:pe.getPrimaries(z.colorSpace),Lt=z.colorSpace===ns||Mt===Rt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,z.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,z.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Lt);let wt=x(z.image,!1,s.maxTextureSize);wt=qt(z,wt);let It=r.convert(z.format,z.colorSpace),Ot=r.convert(z.type),Pt=R(z.internalFormat,It,Ot,z.colorSpace,z.isVideoTexture);mt(X,z);let Ct,it=z.mipmaps,W=z.isVideoTexture!==!0,rt=gt.__version===void 0||ht===!0,J=et.dataReady,yt=S(z,wt);if(z.isDepthTexture)Pt=w(z.format===ao,z.type),rt&&(W?e.texStorage2D(i.TEXTURE_2D,1,Pt,wt.width,wt.height):e.texImage2D(i.TEXTURE_2D,0,Pt,wt.width,wt.height,0,It,Ot,null));else if(z.isDataTexture)if(it.length>0){W&&rt&&e.texStorage2D(i.TEXTURE_2D,yt,Pt,it[0].width,it[0].height);for(let ct=0,xt=it.length;ct<xt;ct++)Ct=it[ct],W?J&&e.texSubImage2D(i.TEXTURE_2D,ct,0,0,Ct.width,Ct.height,It,Ot,Ct.data):e.texImage2D(i.TEXTURE_2D,ct,Pt,Ct.width,Ct.height,0,It,Ot,Ct.data);z.generateMipmaps=!1}else W?(rt&&e.texStorage2D(i.TEXTURE_2D,yt,Pt,wt.width,wt.height),J&&at(z,wt,It,Ot)):e.texImage2D(i.TEXTURE_2D,0,Pt,wt.width,wt.height,0,It,Ot,wt.data);else if(z.isCompressedTexture)if(z.isCompressedArrayTexture){W&&rt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,yt,Pt,it[0].width,it[0].height,wt.depth);for(let ct=0,xt=it.length;ct<xt;ct++)if(Ct=it[ct],z.format!==Ln)if(It!==null)if(W){if(J)if(z.layerUpdates.size>0){let Tt=Vf(Ct.width,Ct.height,z.format,z.type);for(let bt of z.layerUpdates){let Nt=Ct.data.subarray(bt*Tt/Ct.data.BYTES_PER_ELEMENT,(bt+1)*Tt/Ct.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ct,0,0,bt,Ct.width,Ct.height,1,It,Nt)}z.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ct,0,0,0,Ct.width,Ct.height,wt.depth,It,Ct.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ct,Pt,Ct.width,Ct.height,wt.depth,0,Ct.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else W?J&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ct,0,0,0,Ct.width,Ct.height,wt.depth,It,Ot,Ct.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ct,Pt,Ct.width,Ct.height,wt.depth,0,It,Ot,Ct.data)}else{W&&rt&&e.texStorage2D(i.TEXTURE_2D,yt,Pt,it[0].width,it[0].height);for(let ct=0,xt=it.length;ct<xt;ct++)Ct=it[ct],z.format!==Ln?It!==null?W?J&&e.compressedTexSubImage2D(i.TEXTURE_2D,ct,0,0,Ct.width,Ct.height,It,Ct.data):e.compressedTexImage2D(i.TEXTURE_2D,ct,Pt,Ct.width,Ct.height,0,Ct.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):W?J&&e.texSubImage2D(i.TEXTURE_2D,ct,0,0,Ct.width,Ct.height,It,Ot,Ct.data):e.texImage2D(i.TEXTURE_2D,ct,Pt,Ct.width,Ct.height,0,It,Ot,Ct.data)}else if(z.isDataArrayTexture)if(W){if(rt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,yt,Pt,wt.width,wt.height,wt.depth),J)if(z.layerUpdates.size>0){let ct=Vf(wt.width,wt.height,z.format,z.type);for(let xt of z.layerUpdates){let Tt=wt.data.subarray(xt*ct/wt.data.BYTES_PER_ELEMENT,(xt+1)*ct/wt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,xt,wt.width,wt.height,1,It,Ot,Tt)}z.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,wt.width,wt.height,wt.depth,It,Ot,wt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Pt,wt.width,wt.height,wt.depth,0,It,Ot,wt.data);else if(z.isData3DTexture)W?(rt&&e.texStorage3D(i.TEXTURE_3D,yt,Pt,wt.width,wt.height,wt.depth),J&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,wt.width,wt.height,wt.depth,It,Ot,wt.data)):e.texImage3D(i.TEXTURE_3D,0,Pt,wt.width,wt.height,wt.depth,0,It,Ot,wt.data);else if(z.isFramebufferTexture){if(rt)if(W)e.texStorage2D(i.TEXTURE_2D,yt,Pt,wt.width,wt.height);else{let ct=wt.width,xt=wt.height;for(let Tt=0;Tt<yt;Tt++)e.texImage2D(i.TEXTURE_2D,Tt,Pt,ct,xt,0,It,Ot,null),ct>>=1,xt>>=1}}else if(it.length>0){if(W&&rt){let ct=Vt(it[0]);e.texStorage2D(i.TEXTURE_2D,yt,Pt,ct.width,ct.height)}for(let ct=0,xt=it.length;ct<xt;ct++)Ct=it[ct],W?J&&e.texSubImage2D(i.TEXTURE_2D,ct,0,0,It,Ot,Ct):e.texImage2D(i.TEXTURE_2D,ct,Pt,It,Ot,Ct);z.generateMipmaps=!1}else if(W){if(rt){let ct=Vt(wt);e.texStorage2D(i.TEXTURE_2D,yt,Pt,ct.width,ct.height)}J&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,It,Ot,wt)}else e.texImage2D(i.TEXTURE_2D,0,Pt,It,Ot,wt);p(z)&&m(X),gt.__version=et.version,z.onUpdate&&z.onUpdate(z)}q.__version=z.version}function H(q,z,pt){if(z.image.length!==6)return;let X=tt(q,z),ht=z.source;e.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture,i.TEXTURE0+pt);let et=n.get(ht);if(ht.version!==et.__version||X===!0){e.activeTexture(i.TEXTURE0+pt);let gt=pe.getPrimaries(pe.workingColorSpace),Mt=z.colorSpace===ns?null:pe.getPrimaries(z.colorSpace),Rt=z.colorSpace===ns||gt===Mt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,z.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,z.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Rt);let Lt=z.isCompressedTexture||z.image[0].isCompressedTexture,wt=z.image[0]&&z.image[0].isDataTexture,It=[];for(let xt=0;xt<6;xt++)!Lt&&!wt?It[xt]=x(z.image[xt],!0,s.maxCubemapSize):It[xt]=wt?z.image[xt].image:z.image[xt],It[xt]=qt(z,It[xt]);let Ot=It[0],Pt=r.convert(z.format,z.colorSpace),Ct=r.convert(z.type),it=R(z.internalFormat,Pt,Ct,z.colorSpace),W=z.isVideoTexture!==!0,rt=et.__version===void 0||X===!0,J=ht.dataReady,yt=S(z,Ot);mt(i.TEXTURE_CUBE_MAP,z);let ct;if(Lt){W&&rt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,yt,it,Ot.width,Ot.height);for(let xt=0;xt<6;xt++){ct=It[xt].mipmaps;for(let Tt=0;Tt<ct.length;Tt++){let bt=ct[Tt];z.format!==Ln?Pt!==null?W?J&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Tt,0,0,bt.width,bt.height,Pt,bt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Tt,it,bt.width,bt.height,0,bt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):W?J&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Tt,0,0,bt.width,bt.height,Pt,Ct,bt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Tt,it,bt.width,bt.height,0,Pt,Ct,bt.data)}}}else{if(ct=z.mipmaps,W&&rt){ct.length>0&&yt++;let xt=Vt(It[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,yt,it,xt.width,xt.height)}for(let xt=0;xt<6;xt++)if(wt){W?J&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,It[xt].width,It[xt].height,Pt,Ct,It[xt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,it,It[xt].width,It[xt].height,0,Pt,Ct,It[xt].data);for(let Tt=0;Tt<ct.length;Tt++){let Nt=ct[Tt].image[xt].image;W?J&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Tt+1,0,0,Nt.width,Nt.height,Pt,Ct,Nt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Tt+1,it,Nt.width,Nt.height,0,Pt,Ct,Nt.data)}}else{W?J&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,Pt,Ct,It[xt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,it,Pt,Ct,It[xt]);for(let Tt=0;Tt<ct.length;Tt++){let bt=ct[Tt];W?J&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Tt+1,0,0,Pt,Ct,bt.image[xt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Tt+1,it,Pt,Ct,bt.image[xt])}}}p(z)&&m(i.TEXTURE_CUBE_MAP),et.__version=ht.version,z.onUpdate&&z.onUpdate(z)}q.__version=z.version}function I(q,z,pt,X,ht,et){let gt=r.convert(pt.format,pt.colorSpace),Mt=r.convert(pt.type),Rt=R(pt.internalFormat,gt,Mt,pt.colorSpace),Lt=n.get(z),wt=n.get(pt);if(wt.__renderTarget=z,!Lt.__hasExternalTextures){let It=Math.max(1,z.width>>et),Ot=Math.max(1,z.height>>et);ht===i.TEXTURE_3D||ht===i.TEXTURE_2D_ARRAY?e.texImage3D(ht,et,Rt,It,Ot,z.depth,0,gt,Mt,null):e.texImage2D(ht,et,Rt,It,Ot,0,gt,Mt,null)}e.bindFramebuffer(i.FRAMEBUFFER,q),vt(z)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,X,ht,wt.__webglTexture,0,St(z)):(ht===i.TEXTURE_2D||ht>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ht<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,X,ht,wt.__webglTexture,et),e.bindFramebuffer(i.FRAMEBUFFER,null)}function U(q,z,pt){if(i.bindRenderbuffer(i.RENDERBUFFER,q),z.depthBuffer){let X=z.depthTexture,ht=X&&X.isDepthTexture?X.type:null,et=w(z.stencilBuffer,ht),gt=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Mt=St(z);vt(z)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Mt,et,z.width,z.height):pt?i.renderbufferStorageMultisample(i.RENDERBUFFER,Mt,et,z.width,z.height):i.renderbufferStorage(i.RENDERBUFFER,et,z.width,z.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,gt,i.RENDERBUFFER,q)}else{let X=z.textures;for(let ht=0;ht<X.length;ht++){let et=X[ht],gt=r.convert(et.format,et.colorSpace),Mt=r.convert(et.type),Rt=R(et.internalFormat,gt,Mt,et.colorSpace),Lt=St(z);pt&&vt(z)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Lt,Rt,z.width,z.height):vt(z)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Lt,Rt,z.width,z.height):i.renderbufferStorage(i.RENDERBUFFER,Rt,z.width,z.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function N(q,z){if(z&&z.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,q),!(z.depthTexture&&z.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let X=n.get(z.depthTexture);X.__renderTarget=z,(!X.__webglTexture||z.depthTexture.image.width!==z.width||z.depthTexture.image.height!==z.height)&&(z.depthTexture.image.width=z.width,z.depthTexture.image.height=z.height,z.depthTexture.needsUpdate=!0),A(z.depthTexture,0);let ht=X.__webglTexture,et=St(z);if(z.depthTexture.format===Xr)vt(z)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ht,0,et):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ht,0);else if(z.depthTexture.format===ao)vt(z)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ht,0,et):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ht,0);else throw new Error("Unknown depthTexture format")}function Y(q){let z=n.get(q),pt=q.isWebGLCubeRenderTarget===!0;if(z.__boundDepthTexture!==q.depthTexture){let X=q.depthTexture;if(z.__depthDisposeCallback&&z.__depthDisposeCallback(),X){let ht=()=>{delete z.__boundDepthTexture,delete z.__depthDisposeCallback,X.removeEventListener("dispose",ht)};X.addEventListener("dispose",ht),z.__depthDisposeCallback=ht}z.__boundDepthTexture=X}if(q.depthTexture&&!z.__autoAllocateDepthBuffer){if(pt)throw new Error("target.depthTexture not supported in Cube render targets");let X=q.texture.mipmaps;X&&X.length>0?N(z.__webglFramebuffer[0],q):N(z.__webglFramebuffer,q)}else if(pt){z.__webglDepthbuffer=[];for(let X=0;X<6;X++)if(e.bindFramebuffer(i.FRAMEBUFFER,z.__webglFramebuffer[X]),z.__webglDepthbuffer[X]===void 0)z.__webglDepthbuffer[X]=i.createRenderbuffer(),U(z.__webglDepthbuffer[X],q,!1);else{let ht=q.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,et=z.__webglDepthbuffer[X];i.bindRenderbuffer(i.RENDERBUFFER,et),i.framebufferRenderbuffer(i.FRAMEBUFFER,ht,i.RENDERBUFFER,et)}}else{let X=q.texture.mipmaps;if(X&&X.length>0?e.bindFramebuffer(i.FRAMEBUFFER,z.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,z.__webglFramebuffer),z.__webglDepthbuffer===void 0)z.__webglDepthbuffer=i.createRenderbuffer(),U(z.__webglDepthbuffer,q,!1);else{let ht=q.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,et=z.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,et),i.framebufferRenderbuffer(i.FRAMEBUFFER,ht,i.RENDERBUFFER,et)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function $(q,z,pt){let X=n.get(q);z!==void 0&&I(X.__webglFramebuffer,q,q.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),pt!==void 0&&Y(q)}function L(q){let z=q.texture,pt=n.get(q),X=n.get(z);q.addEventListener("dispose",C);let ht=q.textures,et=q.isWebGLCubeRenderTarget===!0,gt=ht.length>1;if(gt||(X.__webglTexture===void 0&&(X.__webglTexture=i.createTexture()),X.__version=z.version,o.memory.textures++),et){pt.__webglFramebuffer=[];for(let Mt=0;Mt<6;Mt++)if(z.mipmaps&&z.mipmaps.length>0){pt.__webglFramebuffer[Mt]=[];for(let Rt=0;Rt<z.mipmaps.length;Rt++)pt.__webglFramebuffer[Mt][Rt]=i.createFramebuffer()}else pt.__webglFramebuffer[Mt]=i.createFramebuffer()}else{if(z.mipmaps&&z.mipmaps.length>0){pt.__webglFramebuffer=[];for(let Mt=0;Mt<z.mipmaps.length;Mt++)pt.__webglFramebuffer[Mt]=i.createFramebuffer()}else pt.__webglFramebuffer=i.createFramebuffer();if(gt)for(let Mt=0,Rt=ht.length;Mt<Rt;Mt++){let Lt=n.get(ht[Mt]);Lt.__webglTexture===void 0&&(Lt.__webglTexture=i.createTexture(),o.memory.textures++)}if(q.samples>0&&vt(q)===!1){pt.__webglMultisampledFramebuffer=i.createFramebuffer(),pt.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,pt.__webglMultisampledFramebuffer);for(let Mt=0;Mt<ht.length;Mt++){let Rt=ht[Mt];pt.__webglColorRenderbuffer[Mt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,pt.__webglColorRenderbuffer[Mt]);let Lt=r.convert(Rt.format,Rt.colorSpace),wt=r.convert(Rt.type),It=R(Rt.internalFormat,Lt,wt,Rt.colorSpace,q.isXRRenderTarget===!0),Ot=St(q);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ot,It,q.width,q.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.RENDERBUFFER,pt.__webglColorRenderbuffer[Mt])}i.bindRenderbuffer(i.RENDERBUFFER,null),q.depthBuffer&&(pt.__webglDepthRenderbuffer=i.createRenderbuffer(),U(pt.__webglDepthRenderbuffer,q,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(et){e.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture),mt(i.TEXTURE_CUBE_MAP,z);for(let Mt=0;Mt<6;Mt++)if(z.mipmaps&&z.mipmaps.length>0)for(let Rt=0;Rt<z.mipmaps.length;Rt++)I(pt.__webglFramebuffer[Mt][Rt],q,z,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Rt);else I(pt.__webglFramebuffer[Mt],q,z,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0);p(z)&&m(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(gt){for(let Mt=0,Rt=ht.length;Mt<Rt;Mt++){let Lt=ht[Mt],wt=n.get(Lt),It=i.TEXTURE_2D;(q.isWebGL3DRenderTarget||q.isWebGLArrayRenderTarget)&&(It=q.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(It,wt.__webglTexture),mt(It,Lt),I(pt.__webglFramebuffer,q,Lt,i.COLOR_ATTACHMENT0+Mt,It,0),p(Lt)&&m(It)}e.unbindTexture()}else{let Mt=i.TEXTURE_2D;if((q.isWebGL3DRenderTarget||q.isWebGLArrayRenderTarget)&&(Mt=q.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Mt,X.__webglTexture),mt(Mt,z),z.mipmaps&&z.mipmaps.length>0)for(let Rt=0;Rt<z.mipmaps.length;Rt++)I(pt.__webglFramebuffer[Rt],q,z,i.COLOR_ATTACHMENT0,Mt,Rt);else I(pt.__webglFramebuffer,q,z,i.COLOR_ATTACHMENT0,Mt,0);p(z)&&m(Mt),e.unbindTexture()}q.depthBuffer&&Y(q)}function st(q){let z=q.textures;for(let pt=0,X=z.length;pt<X;pt++){let ht=z[pt];if(p(ht)){let et=y(q),gt=n.get(ht).__webglTexture;e.bindTexture(et,gt),m(et),e.unbindTexture()}}}let lt=[],ot=[];function ut(q){if(q.samples>0){if(vt(q)===!1){let z=q.textures,pt=q.width,X=q.height,ht=i.COLOR_BUFFER_BIT,et=q.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,gt=n.get(q),Mt=z.length>1;if(Mt)for(let Lt=0;Lt<z.length;Lt++)e.bindFramebuffer(i.FRAMEBUFFER,gt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Lt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,gt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Lt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,gt.__webglMultisampledFramebuffer);let Rt=q.texture.mipmaps;Rt&&Rt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,gt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,gt.__webglFramebuffer);for(let Lt=0;Lt<z.length;Lt++){if(q.resolveDepthBuffer&&(q.depthBuffer&&(ht|=i.DEPTH_BUFFER_BIT),q.stencilBuffer&&q.resolveStencilBuffer&&(ht|=i.STENCIL_BUFFER_BIT)),Mt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,gt.__webglColorRenderbuffer[Lt]);let wt=n.get(z[Lt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,wt,0)}i.blitFramebuffer(0,0,pt,X,0,0,pt,X,ht,i.NEAREST),c===!0&&(lt.length=0,ot.length=0,lt.push(i.COLOR_ATTACHMENT0+Lt),q.depthBuffer&&q.resolveDepthBuffer===!1&&(lt.push(et),ot.push(et),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,ot)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,lt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Mt)for(let Lt=0;Lt<z.length;Lt++){e.bindFramebuffer(i.FRAMEBUFFER,gt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Lt,i.RENDERBUFFER,gt.__webglColorRenderbuffer[Lt]);let wt=n.get(z[Lt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,gt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Lt,i.TEXTURE_2D,wt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,gt.__webglMultisampledFramebuffer)}else if(q.depthBuffer&&q.resolveDepthBuffer===!1&&c){let z=q.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[z])}}}function St(q){return Math.min(s.maxSamples,q.samples)}function vt(q){let z=n.get(q);return q.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&z.__useRenderToTexture!==!1}function Dt(q){let z=o.render.frame;h.get(q)!==z&&(h.set(q,z),q.update())}function qt(q,z){let pt=q.colorSpace,X=q.format,ht=q.type;return q.isCompressedTexture===!0||q.isVideoTexture===!0||pt!==Ks&&pt!==ns&&(pe.getTransfer(pt)===ve?(X!==Ln||ht!==vi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",pt)),z}function Vt(q){return typeof HTMLImageElement<"u"&&q instanceof HTMLImageElement?(l.width=q.naturalWidth||q.width,l.height=q.naturalHeight||q.height):typeof VideoFrame<"u"&&q instanceof VideoFrame?(l.width=q.displayWidth,l.height=q.displayHeight):(l.width=q.width,l.height=q.height),l}this.allocateTextureUnit=D,this.resetTextureUnits=M,this.setTexture2D=A,this.setTexture2DArray=T,this.setTexture3D=F,this.setTextureCube=k,this.rebindTextures=$,this.setupRenderTarget=L,this.updateRenderTargetMipmap=st,this.updateMultisampleRenderTarget=ut,this.setupDepthRenderbuffer=Y,this.setupFrameBufferTexture=I,this.useMultisampledRTT=vt}function g_(i,t){function e(n,s=ns){let r,o=pe.getTransfer(s);if(n===vi)return i.UNSIGNED_BYTE;if(n===gl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===xl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Cf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Rf)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ef)return i.BYTE;if(n===Af)return i.SHORT;if(n===so)return i.UNSIGNED_SHORT;if(n===ml)return i.INT;if(n===Es)return i.UNSIGNED_INT;if(n===Mi)return i.FLOAT;if(n===ro)return i.HALF_FLOAT;if(n===If)return i.ALPHA;if(n===Pf)return i.RGB;if(n===Ln)return i.RGBA;if(n===Xr)return i.DEPTH_COMPONENT;if(n===ao)return i.DEPTH_STENCIL;if(n===_l)return i.RED;if(n===yl)return i.RED_INTEGER;if(n===Lf)return i.RG;if(n===vl)return i.RG_INTEGER;if(n===Ml)return i.RGBA_INTEGER;if(n===Aa||n===Ca||n===Ra||n===Ia)if(o===ve)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Aa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ca)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ra)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Aa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ca)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ra)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ia)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===bl||n===Sl||n===wl||n===Tl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===bl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Sl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===wl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Tl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===El||n===Al||n===Cl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===El||n===Al)return o===ve?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Cl)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Rl||n===Il||n===Pl||n===Ll||n===Dl||n===Ul||n===Nl||n===Fl||n===Bl||n===Ol||n===zl||n===kl||n===Vl||n===Gl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Rl)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Il)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Pl)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ll)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Dl)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ul)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Nl)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Fl)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Bl)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ol)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===zl)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===kl)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Vl)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Gl)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Hl||n===Wl||n===Xl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Hl)return o===ve?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Wl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Xl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ql||n===Yl||n===Zl||n===Jl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===ql)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Yl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Zl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Jl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===oo?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var x_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,__=`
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

}`,tu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new ha(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new rn({vertexShader:x_,fragmentShader:__,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new jt(new on(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},eu=class extends Qi{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,g=null,x=typeof XRWebGLBinding<"u",p=new tu,m={},y=e.getContextAttributes(),R=null,w=null,S=[],E=[],C=new Xt,P=null,_=new Je;_.viewport=new _e;let v=new Je;v.viewport=new _e;let b=[_,v],M=new il,D=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(B){let H=S[B];return H===void 0&&(H=new Kr,S[B]=H),H.getTargetRaySpace()},this.getControllerGrip=function(B){let H=S[B];return H===void 0&&(H=new Kr,S[B]=H),H.getGripSpace()},this.getHand=function(B){let H=S[B];return H===void 0&&(H=new Kr,S[B]=H),H.getHandSpace()};function A(B){let H=E.indexOf(B.inputSource);if(H===-1)return;let I=S[H];I!==void 0&&(I.update(B.inputSource,B.frame,l||o),I.dispatchEvent({type:B.type,data:B.inputSource}))}function T(){s.removeEventListener("select",A),s.removeEventListener("selectstart",A),s.removeEventListener("selectend",A),s.removeEventListener("squeeze",A),s.removeEventListener("squeezestart",A),s.removeEventListener("squeezeend",A),s.removeEventListener("end",T),s.removeEventListener("inputsourceschange",F);for(let B=0;B<S.length;B++){let H=E[B];H!==null&&(E[B]=null,S[B].disconnect(H))}D=null,O=null,p.reset();for(let B in m)delete m[B];t.setRenderTarget(R),d=null,f=null,u=null,s=null,w=null,at.stop(),n.isPresenting=!1,t.setPixelRatio(P),t.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(B){r=B,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(B){a=B,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(B){l=B},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(B){if(s=B,s!==null){if(R=t.getRenderTarget(),s.addEventListener("select",A),s.addEventListener("selectstart",A),s.addEventListener("selectend",A),s.addEventListener("squeeze",A),s.addEventListener("squeezestart",A),s.addEventListener("squeezeend",A),s.addEventListener("end",T),s.addEventListener("inputsourceschange",F),y.xrCompatible!==!0&&await e.makeXRCompatible(),P=t.getPixelRatio(),t.getSize(C),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let I=null,U=null,N=null;y.depth&&(N=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,I=y.stencil?ao:Xr,U=y.stencil?oo:Es);let Y={colorFormat:e.RGBA8,depthFormat:N,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Y),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),w=new $n(f.textureWidth,f.textureHeight,{format:Ln,type:vi,depthTexture:new la(f.textureWidth,f.textureHeight,U,void 0,void 0,void 0,void 0,void 0,void 0,I),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let I={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,I),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),w=new $n(d.framebufferWidth,d.framebufferHeight,{format:Ln,type:vi,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),at.setContext(s),at.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function F(B){for(let H=0;H<B.removed.length;H++){let I=B.removed[H],U=E.indexOf(I);U>=0&&(E[U]=null,S[U].disconnect(I))}for(let H=0;H<B.added.length;H++){let I=B.added[H],U=E.indexOf(I);if(U===-1){for(let Y=0;Y<S.length;Y++)if(Y>=E.length){E.push(I),U=Y;break}else if(E[Y]===null){E[Y]=I,U=Y;break}if(U===-1)break}let N=S[U];N&&N.connect(I)}}let k=new K,G=new K;function Z(B,H,I){k.setFromMatrixPosition(H.matrixWorld),G.setFromMatrixPosition(I.matrixWorld);let U=k.distanceTo(G),N=H.projectionMatrix.elements,Y=I.projectionMatrix.elements,$=N[14]/(N[10]-1),L=N[14]/(N[10]+1),st=(N[9]+1)/N[5],lt=(N[9]-1)/N[5],ot=(N[8]-1)/N[0],ut=(Y[8]+1)/Y[0],St=$*ot,vt=$*ut,Dt=U/(-ot+ut),qt=Dt*-ot;if(H.matrixWorld.decompose(B.position,B.quaternion,B.scale),B.translateX(qt),B.translateZ(Dt),B.matrixWorld.compose(B.position,B.quaternion,B.scale),B.matrixWorldInverse.copy(B.matrixWorld).invert(),N[10]===-1)B.projectionMatrix.copy(H.projectionMatrix),B.projectionMatrixInverse.copy(H.projectionMatrixInverse);else{let Vt=$+Dt,q=L+Dt,z=St-qt,pt=vt+(U-qt),X=st*L/q*Vt,ht=lt*L/q*Vt;B.projectionMatrix.makePerspective(z,pt,X,ht,Vt,q),B.projectionMatrixInverse.copy(B.projectionMatrix).invert()}}function j(B,H){H===null?B.matrixWorld.copy(B.matrix):B.matrixWorld.multiplyMatrices(H.matrixWorld,B.matrix),B.matrixWorldInverse.copy(B.matrixWorld).invert()}this.updateCamera=function(B){if(s===null)return;let H=B.near,I=B.far;p.texture!==null&&(p.depthNear>0&&(H=p.depthNear),p.depthFar>0&&(I=p.depthFar)),M.near=v.near=_.near=H,M.far=v.far=_.far=I,(D!==M.near||O!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),D=M.near,O=M.far),M.layers.mask=B.layers.mask|6,_.layers.mask=M.layers.mask&3,v.layers.mask=M.layers.mask&5;let U=B.parent,N=M.cameras;j(M,U);for(let Y=0;Y<N.length;Y++)j(N[Y],U);N.length===2?Z(M,_,v):M.projectionMatrix.copy(_.projectionMatrix),mt(B,M,U)};function mt(B,H,I){I===null?B.matrix.copy(H.matrixWorld):(B.matrix.copy(I.matrixWorld),B.matrix.invert(),B.matrix.multiply(H.matrixWorld)),B.matrix.decompose(B.position,B.quaternion,B.scale),B.updateMatrixWorld(!0),B.projectionMatrix.copy(H.projectionMatrix),B.projectionMatrixInverse.copy(H.projectionMatrixInverse),B.isPerspectiveCamera&&(B.fov=qr*2*Math.atan(1/B.projectionMatrix.elements[5]),B.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(B){c=B,f!==null&&(f.fixedFoveation=B),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=B)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(M)},this.getCameraTexture=function(B){return m[B]};let tt=null;function nt(B,H){if(h=H.getViewerPose(l||o),g=H,h!==null){let I=h.views;d!==null&&(t.setRenderTargetFramebuffer(w,d.framebuffer),t.setRenderTarget(w));let U=!1;I.length!==M.cameras.length&&(M.cameras.length=0,U=!0);for(let L=0;L<I.length;L++){let st=I[L],lt=null;if(d!==null)lt=d.getViewport(st);else{let ut=u.getViewSubImage(f,st);lt=ut.viewport,L===0&&(t.setRenderTargetTextures(w,ut.colorTexture,ut.depthStencilTexture),t.setRenderTarget(w))}let ot=b[L];ot===void 0&&(ot=new Je,ot.layers.enable(L),ot.viewport=new _e,b[L]=ot),ot.matrix.fromArray(st.transform.matrix),ot.matrix.decompose(ot.position,ot.quaternion,ot.scale),ot.projectionMatrix.fromArray(st.projectionMatrix),ot.projectionMatrixInverse.copy(ot.projectionMatrix).invert(),ot.viewport.set(lt.x,lt.y,lt.width,lt.height),L===0&&(M.matrix.copy(ot.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),U===!0&&M.cameras.push(ot)}let N=s.enabledFeatures;if(N&&N.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let L=u.getDepthInformation(I[0]);L&&L.isValid&&L.texture&&p.init(L,s.renderState)}if(N&&N.includes("camera-access")&&x){t.state.unbindTexture(),u=n.getBinding();for(let L=0;L<I.length;L++){let st=I[L].camera;if(st){let lt=m[st];lt||(lt=new ha,m[st]=lt);let ot=u.getCameraImage(st);lt.sourceTexture=ot}}}}for(let I=0;I<S.length;I++){let U=E[I],N=S[I];U!==null&&N!==void 0&&N.update(U,H,l||o)}tt&&tt(B,H),H.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:H}),g=null}let at=new Ep;at.setAnimationLoop(nt),this.setAnimationLoop=function(B){tt=B},this.dispose=function(){}}},ar=new pn,y_=new ne;function v_(i,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,Bf(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,y,R,w){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(p,m):m.isMeshToonMaterial?(r(p,m),u(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m)):m.isMeshStandardMaterial?(r(p,m),f(p,m),m.isMeshPhysicalMaterial&&d(p,m,w)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),x(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?c(p,m,y,R):m.isSpriteMaterial?l(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===an&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===an&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let y=t.get(m),R=y.envMap,w=y.envMapRotation;R&&(p.envMap.value=R,ar.copy(w),ar.x*=-1,ar.y*=-1,ar.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(ar.y*=-1,ar.z*=-1),p.envMapRotation.value.setFromMatrix4(y_.makeRotationFromEuler(ar)),p.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function c(p,m,y,R){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*y,p.scale.value=R*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function l(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function f(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function d(p,m,y){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===an&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function x(p,m){let y=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function M_(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,R){let w=R.program;n.uniformBlockBinding(y,w)}function l(y,R){let w=s[y.id];w===void 0&&(g(y),w=h(y),s[y.id]=w,y.addEventListener("dispose",p));let S=R.program;n.updateUBOMapping(y,S);let E=t.render.frame;r[y.id]!==E&&(f(y),r[y.id]=E)}function h(y){let R=u();y.__bindingPointIndex=R;let w=i.createBuffer(),S=y.__size,E=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,S,E),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,R,w),w}function u(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){let R=s[y.id],w=y.uniforms,S=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,R);for(let E=0,C=w.length;E<C;E++){let P=Array.isArray(w[E])?w[E]:[w[E]];for(let _=0,v=P.length;_<v;_++){let b=P[_];if(d(b,E,_,S)===!0){let M=b.__offset,D=Array.isArray(b.value)?b.value:[b.value],O=0;for(let A=0;A<D.length;A++){let T=D[A],F=x(T);typeof T=="number"||typeof T=="boolean"?(b.__data[0]=T,i.bufferSubData(i.UNIFORM_BUFFER,M+O,b.__data)):T.isMatrix3?(b.__data[0]=T.elements[0],b.__data[1]=T.elements[1],b.__data[2]=T.elements[2],b.__data[3]=0,b.__data[4]=T.elements[3],b.__data[5]=T.elements[4],b.__data[6]=T.elements[5],b.__data[7]=0,b.__data[8]=T.elements[6],b.__data[9]=T.elements[7],b.__data[10]=T.elements[8],b.__data[11]=0):(T.toArray(b.__data,O),O+=F.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,M,b.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(y,R,w,S){let E=y.value,C=R+"_"+w;if(S[C]===void 0)return typeof E=="number"||typeof E=="boolean"?S[C]=E:S[C]=E.clone(),!0;{let P=S[C];if(typeof E=="number"||typeof E=="boolean"){if(P!==E)return S[C]=E,!0}else if(P.equals(E)===!1)return P.copy(E),!0}return!1}function g(y){let R=y.uniforms,w=0,S=16;for(let C=0,P=R.length;C<P;C++){let _=Array.isArray(R[C])?R[C]:[R[C]];for(let v=0,b=_.length;v<b;v++){let M=_[v],D=Array.isArray(M.value)?M.value:[M.value];for(let O=0,A=D.length;O<A;O++){let T=D[O],F=x(T),k=w%S,G=k%F.boundary,Z=k+G;w+=G,Z!==0&&S-Z<F.storage&&(w+=S-Z),M.__data=new Float32Array(F.storage/Float32Array.BYTES_PER_ELEMENT),M.__offset=w,w+=F.storage}}}let E=w%S;return E>0&&(w+=S-E),y.__size=w,y.__cache={},this}function x(y){let R={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(R.boundary=4,R.storage=4):y.isVector2?(R.boundary=8,R.storage=8):y.isVector3||y.isColor?(R.boundary=16,R.storage=12):y.isVector4?(R.boundary=16,R.storage=16):y.isMatrix3?(R.boundary=48,R.storage=48):y.isMatrix4?(R.boundary=64,R.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),R}function p(y){let R=y.target;R.removeEventListener("dispose",p);let w=o.indexOf(R.__bindingPointIndex);o.splice(w,1),i.deleteBuffer(s[R.id]),delete s[R.id],delete r[R.id]}function m(){for(let y in s)i.deleteBuffer(s[y]);o=[],s={},r={}}return{bind:c,update:l,dispose:m}}var eh=class{constructor(t={}){let{canvas:e=Kd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),x=new Int32Array(4),p=null,m=null,y=[],R=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=es,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,S=!1;this._outputColorSpace=xe;let E=0,C=0,P=null,_=-1,v=null,b=new _e,M=new _e,D=null,O=new Zt(0),A=0,T=e.width,F=e.height,k=1,G=null,Z=null,j=new _e(0,0,T,F),mt=new _e(0,0,T,F),tt=!1,nt=new to,at=!1,B=!1,H=new ne,I=new K,U=new _e,N={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Y=!1;function $(){return P===null?k:1}let L=n;function st(V,Q){return e.getContext(V,Q)}try{let V={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",J,!1),e.addEventListener("webglcontextrestored",yt,!1),e.addEventListener("webglcontextcreationerror",ct,!1),L===null){let Q="webgl2";if(L=st(Q,V),L===null)throw st(Q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(V){throw console.error("THREE.WebGLRenderer: "+V.message),V}let lt,ot,ut,St,vt,Dt,qt,Vt,q,z,pt,X,ht,et,gt,Mt,Rt,Lt,wt,It,Ot,Pt,Ct,it;function W(){lt=new zx(L),lt.init(),Pt=new g_(L,lt),ot=new Lx(L,lt,t,Pt),ut=new p_(L,lt),ot.reversedDepthBuffer&&f&&ut.buffers.depth.setReversed(!0),St=new Gx(L),vt=new e_,Dt=new m_(L,lt,ut,vt,ot,Pt,St),qt=new Ux(w),Vt=new Ox(w),q=new Zm(L),Ct=new Ix(L,q),z=new kx(L,q,St,Ct),pt=new Wx(L,z,q,St),wt=new Hx(L,ot,Dt),Mt=new Dx(vt),X=new t_(w,qt,Vt,lt,ot,Ct,Mt),ht=new v_(w,vt),et=new i_,gt=new l_(lt),Lt=new Rx(w,qt,Vt,ut,pt,d,c),Rt=new u_(w,pt,ot),it=new M_(L,St,ot,ut),It=new Px(L,lt,St),Ot=new Vx(L,lt,St),St.programs=X.programs,w.capabilities=ot,w.extensions=lt,w.properties=vt,w.renderLists=et,w.shadowMap=Rt,w.state=ut,w.info=St}W();let rt=new eu(w,L);this.xr=rt,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let V=lt.get("WEBGL_lose_context");V&&V.loseContext()},this.forceContextRestore=function(){let V=lt.get("WEBGL_lose_context");V&&V.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(V){V!==void 0&&(k=V,this.setSize(T,F,!1))},this.getSize=function(V){return V.set(T,F)},this.setSize=function(V,Q,dt=!0){if(rt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}T=V,F=Q,e.width=Math.floor(V*k),e.height=Math.floor(Q*k),dt===!0&&(e.style.width=V+"px",e.style.height=Q+"px"),this.setViewport(0,0,V,Q)},this.getDrawingBufferSize=function(V){return V.set(T*k,F*k).floor()},this.setDrawingBufferSize=function(V,Q,dt){T=V,F=Q,k=dt,e.width=Math.floor(V*dt),e.height=Math.floor(Q*dt),this.setViewport(0,0,V,Q)},this.getCurrentViewport=function(V){return V.copy(b)},this.getViewport=function(V){return V.copy(j)},this.setViewport=function(V,Q,dt,_t){V.isVector4?j.set(V.x,V.y,V.z,V.w):j.set(V,Q,dt,_t),ut.viewport(b.copy(j).multiplyScalar(k).round())},this.getScissor=function(V){return V.copy(mt)},this.setScissor=function(V,Q,dt,_t){V.isVector4?mt.set(V.x,V.y,V.z,V.w):mt.set(V,Q,dt,_t),ut.scissor(M.copy(mt).multiplyScalar(k).round())},this.getScissorTest=function(){return tt},this.setScissorTest=function(V){ut.setScissorTest(tt=V)},this.setOpaqueSort=function(V){G=V},this.setTransparentSort=function(V){Z=V},this.getClearColor=function(V){return V.copy(Lt.getClearColor())},this.setClearColor=function(){Lt.setClearColor(...arguments)},this.getClearAlpha=function(){return Lt.getClearAlpha()},this.setClearAlpha=function(){Lt.setClearAlpha(...arguments)},this.clear=function(V=!0,Q=!0,dt=!0){let _t=0;if(V){let ft=!1;if(P!==null){let At=P.texture.format;ft=At===Ml||At===vl||At===yl}if(ft){let At=P.texture.type,Bt=At===vi||At===Es||At===so||At===oo||At===gl||At===xl,Gt=Lt.getClearColor(),Wt=Lt.getClearAlpha(),$t=Gt.r,te=Gt.g,Kt=Gt.b;Bt?(g[0]=$t,g[1]=te,g[2]=Kt,g[3]=Wt,L.clearBufferuiv(L.COLOR,0,g)):(x[0]=$t,x[1]=te,x[2]=Kt,x[3]=Wt,L.clearBufferiv(L.COLOR,0,x))}else _t|=L.COLOR_BUFFER_BIT}Q&&(_t|=L.DEPTH_BUFFER_BIT),dt&&(_t|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(_t)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",J,!1),e.removeEventListener("webglcontextrestored",yt,!1),e.removeEventListener("webglcontextcreationerror",ct,!1),Lt.dispose(),et.dispose(),gt.dispose(),vt.dispose(),qt.dispose(),Vt.dispose(),pt.dispose(),Ct.dispose(),it.dispose(),X.dispose(),rt.dispose(),rt.removeEventListener("sessionstart",zt),rt.removeEventListener("sessionend",oe),Jt.stop()};function J(V){V.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function yt(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;let V=St.autoReset,Q=Rt.enabled,dt=Rt.autoUpdate,_t=Rt.needsUpdate,ft=Rt.type;W(),St.autoReset=V,Rt.enabled=Q,Rt.autoUpdate=dt,Rt.needsUpdate=_t,Rt.type=ft}function ct(V){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",V.statusMessage)}function xt(V){let Q=V.target;Q.removeEventListener("dispose",xt),Tt(Q)}function Tt(V){bt(V),vt.remove(V)}function bt(V){let Q=vt.get(V).programs;Q!==void 0&&(Q.forEach(function(dt){X.releaseProgram(dt)}),V.isShaderMaterial&&X.releaseShaderCache(V))}this.renderBufferDirect=function(V,Q,dt,_t,ft,At){Q===null&&(Q=N);let Bt=ft.isMesh&&ft.matrixWorld.determinant()<0,Gt=Gi(V,Q,dt,_t,ft);ut.setMaterial(_t,Bt);let Wt=dt.index,$t=1;if(_t.wireframe===!0){if(Wt=z.getWireframeAttribute(dt),Wt===void 0)return;$t=2}let te=dt.drawRange,Kt=dt.attributes.position,fe=te.start*$t,ge=(te.start+te.count)*$t;At!==null&&(fe=Math.max(fe,At.start*$t),ge=Math.min(ge,(At.start+At.count)*$t)),Wt!==null?(fe=Math.max(fe,0),ge=Math.min(ge,Wt.count)):Kt!=null&&(fe=Math.max(fe,0),ge=Math.min(ge,Kt.count));let De=ge-fe;if(De<0||De===1/0)return;Ct.setup(ft,_t,Gt,dt,Wt);let Ee,be=It;if(Wt!==null&&(Ee=q.get(Wt),be=Ot,be.setIndex(Ee)),ft.isMesh)_t.wireframe===!0?(ut.setLineWidth(_t.wireframeLinewidth*$()),be.setMode(L.LINES)):be.setMode(L.TRIANGLES);else if(ft.isLine){let Qt=_t.linewidth;Qt===void 0&&(Qt=1),ut.setLineWidth(Qt*$()),ft.isLineSegments?be.setMode(L.LINES):ft.isLineLoop?be.setMode(L.LINE_LOOP):be.setMode(L.LINE_STRIP)}else ft.isPoints?be.setMode(L.POINTS):ft.isSprite&&be.setMode(L.TRIANGLES);if(ft.isBatchedMesh)if(ft._multiDrawInstances!==null)Zr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),be.renderMultiDrawInstances(ft._multiDrawStarts,ft._multiDrawCounts,ft._multiDrawCount,ft._multiDrawInstances);else if(lt.get("WEBGL_multi_draw"))be.renderMultiDraw(ft._multiDrawStarts,ft._multiDrawCounts,ft._multiDrawCount);else{let Qt=ft._multiDrawStarts,Ie=ft._multiDrawCounts,me=ft._multiDrawCount,Bn=Wt?q.get(Wt).bytesPerElement:1,wr=vt.get(_t).currentProgram.getUniforms();for(let On=0;On<me;On++)wr.setValue(L,"_gl_DrawID",On),be.render(Qt[On]/Bn,Ie[On])}else if(ft.isInstancedMesh)be.renderInstances(fe,De,ft.count);else if(dt.isInstancedBufferGeometry){let Qt=dt._maxInstanceCount!==void 0?dt._maxInstanceCount:1/0,Ie=Math.min(dt.instanceCount,Qt);be.renderInstances(fe,De,Ie)}else be.render(fe,De)};function Nt(V,Q,dt){V.transparent===!0&&V.side===ae&&V.forceSinglePass===!1?(V.side=an,V.needsUpdate=!0,hn(V,Q,dt),V.side=ji,V.needsUpdate=!0,hn(V,Q,dt),V.side=ae):hn(V,Q,dt)}this.compile=function(V,Q,dt=null){dt===null&&(dt=V),m=gt.get(dt),m.init(Q),R.push(m),dt.traverseVisible(function(ft){ft.isLight&&ft.layers.test(Q.layers)&&(m.pushLight(ft),ft.castShadow&&m.pushShadow(ft))}),V!==dt&&V.traverseVisible(function(ft){ft.isLight&&ft.layers.test(Q.layers)&&(m.pushLight(ft),ft.castShadow&&m.pushShadow(ft))}),m.setupLights();let _t=new Set;return V.traverse(function(ft){if(!(ft.isMesh||ft.isPoints||ft.isLine||ft.isSprite))return;let At=ft.material;if(At)if(Array.isArray(At))for(let Bt=0;Bt<At.length;Bt++){let Gt=At[Bt];Nt(Gt,dt,ft),_t.add(Gt)}else Nt(At,dt,ft),_t.add(At)}),m=R.pop(),_t},this.compileAsync=function(V,Q,dt=null){let _t=this.compile(V,Q,dt);return new Promise(ft=>{function At(){if(_t.forEach(function(Bt){vt.get(Bt).currentProgram.isReady()&&_t.delete(Bt)}),_t.size===0){ft(V);return}setTimeout(At,10)}lt.get("KHR_parallel_shader_compile")!==null?At():setTimeout(At,10)})};let Ut=null;function Ft(V){Ut&&Ut(V)}function zt(){Jt.stop()}function oe(){Jt.start()}let Jt=new Ep;Jt.setAnimationLoop(Ft),typeof self<"u"&&Jt.setContext(self),this.setAnimationLoop=function(V){Ut=V,rt.setAnimationLoop(V),V===null?Jt.stop():Jt.start()},rt.addEventListener("sessionstart",zt),rt.addEventListener("sessionend",oe),this.render=function(V,Q){if(Q!==void 0&&Q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;if(V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),Q.parent===null&&Q.matrixWorldAutoUpdate===!0&&Q.updateMatrixWorld(),rt.enabled===!0&&rt.isPresenting===!0&&(rt.cameraAutoUpdate===!0&&rt.updateCamera(Q),Q=rt.getCamera()),V.isScene===!0&&V.onBeforeRender(w,V,Q,P),m=gt.get(V,R.length),m.init(Q),R.push(m),H.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),nt.setFromProjectionMatrix(H,_i,Q.reversedDepth),B=this.localClippingEnabled,at=Mt.init(this.clippingPlanes,B),p=et.get(V,y.length),p.init(),y.push(p),rt.enabled===!0&&rt.isPresenting===!0){let At=w.xr.getDepthSensingMesh();At!==null&&kt(At,Q,-1/0,w.sortObjects)}kt(V,Q,0,w.sortObjects),p.finish(),w.sortObjects===!0&&p.sort(G,Z),Y=rt.enabled===!1||rt.isPresenting===!1||rt.hasDepthSensing()===!1,Y&&Lt.addToRenderList(p,V),this.info.render.frame++,at===!0&&Mt.beginShadows();let dt=m.state.shadowsArray;Rt.render(dt,V,Q),at===!0&&Mt.endShadows(),this.info.autoReset===!0&&this.info.reset();let _t=p.opaque,ft=p.transmissive;if(m.setupLights(),Q.isArrayCamera){let At=Q.cameras;if(ft.length>0)for(let Bt=0,Gt=At.length;Bt<Gt;Bt++){let Wt=At[Bt];Re(_t,ft,V,Wt)}Y&&Lt.render(V);for(let Bt=0,Gt=At.length;Bt<Gt;Bt++){let Wt=At[Bt];ee(p,V,Wt,Wt.viewport)}}else ft.length>0&&Re(_t,ft,V,Q),Y&&Lt.render(V),ee(p,V,Q);P!==null&&C===0&&(Dt.updateMultisampleRenderTarget(P),Dt.updateRenderTargetMipmap(P)),V.isScene===!0&&V.onAfterRender(w,V,Q),Ct.resetDefaultState(),_=-1,v=null,R.pop(),R.length>0?(m=R[R.length-1],at===!0&&Mt.setGlobalState(w.clippingPlanes,m.state.camera)):m=null,y.pop(),y.length>0?p=y[y.length-1]:p=null};function kt(V,Q,dt,_t){if(V.visible===!1)return;if(V.layers.test(Q.layers)){if(V.isGroup)dt=V.renderOrder;else if(V.isLOD)V.autoUpdate===!0&&V.update(Q);else if(V.isLight)m.pushLight(V),V.castShadow&&m.pushShadow(V);else if(V.isSprite){if(!V.frustumCulled||nt.intersectsSprite(V)){_t&&U.setFromMatrixPosition(V.matrixWorld).applyMatrix4(H);let Bt=pt.update(V),Gt=V.material;Gt.visible&&p.push(V,Bt,Gt,dt,U.z,null)}}else if((V.isMesh||V.isLine||V.isPoints)&&(!V.frustumCulled||nt.intersectsObject(V))){let Bt=pt.update(V),Gt=V.material;if(_t&&(V.boundingSphere!==void 0?(V.boundingSphere===null&&V.computeBoundingSphere(),U.copy(V.boundingSphere.center)):(Bt.boundingSphere===null&&Bt.computeBoundingSphere(),U.copy(Bt.boundingSphere.center)),U.applyMatrix4(V.matrixWorld).applyMatrix4(H)),Array.isArray(Gt)){let Wt=Bt.groups;for(let $t=0,te=Wt.length;$t<te;$t++){let Kt=Wt[$t],fe=Gt[Kt.materialIndex];fe&&fe.visible&&p.push(V,Bt,fe,dt,U.z,Kt)}}else Gt.visible&&p.push(V,Bt,Gt,dt,U.z,null)}}let At=V.children;for(let Bt=0,Gt=At.length;Bt<Gt;Bt++)kt(At[Bt],Q,dt,_t)}function ee(V,Q,dt,_t){let ft=V.opaque,At=V.transmissive,Bt=V.transparent;m.setupLightsView(dt),at===!0&&Mt.setGlobalState(w.clippingPlanes,dt),_t&&ut.viewport(b.copy(_t)),ft.length>0&&en(ft,Q,dt),At.length>0&&en(At,Q,dt),Bt.length>0&&en(Bt,Q,dt),ut.buffers.depth.setTest(!0),ut.buffers.depth.setMask(!0),ut.buffers.color.setMask(!0),ut.setPolygonOffset(!1)}function Re(V,Q,dt,_t){if((dt.isScene===!0?dt.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[_t.id]===void 0&&(m.state.transmissionRenderTarget[_t.id]=new $n(1,1,{generateMipmaps:!0,type:lt.has("EXT_color_buffer_half_float")||lt.has("EXT_color_buffer_float")?ro:vi,minFilter:ii,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:pe.workingColorSpace}));let At=m.state.transmissionRenderTarget[_t.id],Bt=_t.viewport||b;At.setSize(Bt.z*w.transmissionResolutionScale,Bt.w*w.transmissionResolutionScale);let Gt=w.getRenderTarget(),Wt=w.getActiveCubeFace(),$t=w.getActiveMipmapLevel();w.setRenderTarget(At),w.getClearColor(O),A=w.getClearAlpha(),A<1&&w.setClearColor(16777215,.5),w.clear(),Y&&Lt.render(dt);let te=w.toneMapping;w.toneMapping=es;let Kt=_t.viewport;if(_t.viewport!==void 0&&(_t.viewport=void 0),m.setupLightsView(_t),at===!0&&Mt.setGlobalState(w.clippingPlanes,_t),en(V,dt,_t),Dt.updateMultisampleRenderTarget(At),Dt.updateRenderTargetMipmap(At),lt.has("WEBGL_multisampled_render_to_texture")===!1){let fe=!1;for(let ge=0,De=Q.length;ge<De;ge++){let Ee=Q[ge],be=Ee.object,Qt=Ee.geometry,Ie=Ee.material,me=Ee.group;if(Ie.side===ae&&be.layers.test(_t.layers)){let Bn=Ie.side;Ie.side=an,Ie.needsUpdate=!0,nn(be,dt,_t,Qt,Ie,me),Ie.side=Bn,Ie.needsUpdate=!0,fe=!0}}fe===!0&&(Dt.updateMultisampleRenderTarget(At),Dt.updateRenderTargetMipmap(At))}w.setRenderTarget(Gt,Wt,$t),w.setClearColor(O,A),Kt!==void 0&&(_t.viewport=Kt),w.toneMapping=te}function en(V,Q,dt){let _t=Q.isScene===!0?Q.overrideMaterial:null;for(let ft=0,At=V.length;ft<At;ft++){let Bt=V[ft],Gt=Bt.object,Wt=Bt.geometry,$t=Bt.group,te=Bt.material;te.allowOverride===!0&&_t!==null&&(te=_t),Gt.layers.test(dt.layers)&&nn(Gt,Q,dt,Wt,te,$t)}}function nn(V,Q,dt,_t,ft,At){V.onBeforeRender(w,Q,dt,_t,ft,At),V.modelViewMatrix.multiplyMatrices(dt.matrixWorldInverse,V.matrixWorld),V.normalMatrix.getNormalMatrix(V.modelViewMatrix),ft.onBeforeRender(w,Q,dt,_t,V,At),ft.transparent===!0&&ft.side===ae&&ft.forceSinglePass===!1?(ft.side=an,ft.needsUpdate=!0,w.renderBufferDirect(dt,Q,_t,ft,V,At),ft.side=ji,ft.needsUpdate=!0,w.renderBufferDirect(dt,Q,_t,ft,V,At),ft.side=ae):w.renderBufferDirect(dt,Q,_t,ft,V,At),V.onAfterRender(w,Q,dt,_t,ft,At)}function hn(V,Q,dt){Q.isScene!==!0&&(Q=N);let _t=vt.get(V),ft=m.state.lights,At=m.state.shadowsArray,Bt=ft.state.version,Gt=X.getParameters(V,ft.state,At,Q,dt),Wt=X.getProgramCacheKey(Gt),$t=_t.programs;_t.environment=V.isMeshStandardMaterial?Q.environment:null,_t.fog=Q.fog,_t.envMap=(V.isMeshStandardMaterial?Vt:qt).get(V.envMap||_t.environment),_t.envMapRotation=_t.environment!==null&&V.envMap===null?Q.environmentRotation:V.envMapRotation,$t===void 0&&(V.addEventListener("dispose",xt),$t=new Map,_t.programs=$t);let te=$t.get(Wt);if(te!==void 0){if(_t.currentProgram===te&&_t.lightsStateVersion===Bt)return Fn(V,Gt),te}else Gt.uniforms=X.getUniforms(V),V.onBeforeCompile(Gt,w),te=X.acquireProgram(Gt,Wt),$t.set(Wt,te),_t.uniforms=Gt.uniforms;let Kt=_t.uniforms;return(!V.isShaderMaterial&&!V.isRawShaderMaterial||V.clipping===!0)&&(Kt.clippingPlanes=Mt.uniform),Fn(V,Gt),_t.needsLights=Ri(V),_t.lightsStateVersion=Bt,_t.needsLights&&(Kt.ambientLightColor.value=ft.state.ambient,Kt.lightProbe.value=ft.state.probe,Kt.directionalLights.value=ft.state.directional,Kt.directionalLightShadows.value=ft.state.directionalShadow,Kt.spotLights.value=ft.state.spot,Kt.spotLightShadows.value=ft.state.spotShadow,Kt.rectAreaLights.value=ft.state.rectArea,Kt.ltc_1.value=ft.state.rectAreaLTC1,Kt.ltc_2.value=ft.state.rectAreaLTC2,Kt.pointLights.value=ft.state.point,Kt.pointLightShadows.value=ft.state.pointShadow,Kt.hemisphereLights.value=ft.state.hemi,Kt.directionalShadowMap.value=ft.state.directionalShadowMap,Kt.directionalShadowMatrix.value=ft.state.directionalShadowMatrix,Kt.spotShadowMap.value=ft.state.spotShadowMap,Kt.spotLightMatrix.value=ft.state.spotLightMatrix,Kt.spotLightMap.value=ft.state.spotLightMap,Kt.pointShadowMap.value=ft.state.pointShadowMap,Kt.pointShadowMatrix.value=ft.state.pointShadowMatrix),_t.currentProgram=te,_t.uniformsList=null,te}function Ge(V){if(V.uniformsList===null){let Q=V.currentProgram.getUniforms();V.uniformsList=ho.seqWithValue(Q.seq,V.uniforms)}return V.uniformsList}function Fn(V,Q){let dt=vt.get(V);dt.outputColorSpace=Q.outputColorSpace,dt.batching=Q.batching,dt.batchingColor=Q.batchingColor,dt.instancing=Q.instancing,dt.instancingColor=Q.instancingColor,dt.instancingMorph=Q.instancingMorph,dt.skinning=Q.skinning,dt.morphTargets=Q.morphTargets,dt.morphNormals=Q.morphNormals,dt.morphColors=Q.morphColors,dt.morphTargetsCount=Q.morphTargetsCount,dt.numClippingPlanes=Q.numClippingPlanes,dt.numIntersection=Q.numClipIntersection,dt.vertexAlphas=Q.vertexAlphas,dt.vertexTangents=Q.vertexTangents,dt.toneMapping=Q.toneMapping}function Gi(V,Q,dt,_t,ft){Q.isScene!==!0&&(Q=N),Dt.resetTextureUnits();let At=Q.fog,Bt=_t.isMeshStandardMaterial?Q.environment:null,Gt=P===null?w.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:Ks,Wt=(_t.isMeshStandardMaterial?Vt:qt).get(_t.envMap||Bt),$t=_t.vertexColors===!0&&!!dt.attributes.color&&dt.attributes.color.itemSize===4,te=!!dt.attributes.tangent&&(!!_t.normalMap||_t.anisotropy>0),Kt=!!dt.morphAttributes.position,fe=!!dt.morphAttributes.normal,ge=!!dt.morphAttributes.color,De=es;_t.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(De=w.toneMapping);let Ee=dt.morphAttributes.position||dt.morphAttributes.normal||dt.morphAttributes.color,be=Ee!==void 0?Ee.length:0,Qt=vt.get(_t),Ie=m.state.lights;if(at===!0&&(B===!0||V!==v)){let Mn=V===v&&_t.id===_;Mt.setState(_t,V,Mn)}let me=!1;_t.version===Qt.__version?(Qt.needsLights&&Qt.lightsStateVersion!==Ie.state.version||Qt.outputColorSpace!==Gt||ft.isBatchedMesh&&Qt.batching===!1||!ft.isBatchedMesh&&Qt.batching===!0||ft.isBatchedMesh&&Qt.batchingColor===!0&&ft.colorTexture===null||ft.isBatchedMesh&&Qt.batchingColor===!1&&ft.colorTexture!==null||ft.isInstancedMesh&&Qt.instancing===!1||!ft.isInstancedMesh&&Qt.instancing===!0||ft.isSkinnedMesh&&Qt.skinning===!1||!ft.isSkinnedMesh&&Qt.skinning===!0||ft.isInstancedMesh&&Qt.instancingColor===!0&&ft.instanceColor===null||ft.isInstancedMesh&&Qt.instancingColor===!1&&ft.instanceColor!==null||ft.isInstancedMesh&&Qt.instancingMorph===!0&&ft.morphTexture===null||ft.isInstancedMesh&&Qt.instancingMorph===!1&&ft.morphTexture!==null||Qt.envMap!==Wt||_t.fog===!0&&Qt.fog!==At||Qt.numClippingPlanes!==void 0&&(Qt.numClippingPlanes!==Mt.numPlanes||Qt.numIntersection!==Mt.numIntersection)||Qt.vertexAlphas!==$t||Qt.vertexTangents!==te||Qt.morphTargets!==Kt||Qt.morphNormals!==fe||Qt.morphColors!==ge||Qt.toneMapping!==De||Qt.morphTargetsCount!==be)&&(me=!0):(me=!0,Qt.__version=_t.version);let Bn=Qt.currentProgram;me===!0&&(Bn=hn(_t,Q,ft));let wr=!1,On=!1,No=!1,Pe=Bn.getUniforms(),Yn=Qt.uniforms;if(ut.useProgram(Bn.program)&&(wr=!0,On=!0,No=!0),_t.id!==_&&(_=_t.id,On=!0),wr||v!==V){ut.buffers.depth.getReversed()&&V.reversedDepth!==!0&&(V._reversedDepth=!0,V.updateProjectionMatrix()),Pe.setValue(L,"projectionMatrix",V.projectionMatrix),Pe.setValue(L,"viewMatrix",V.matrixWorldInverse);let Cn=Pe.map.cameraPosition;Cn!==void 0&&Cn.setValue(L,I.setFromMatrixPosition(V.matrixWorld)),ot.logarithmicDepthBuffer&&Pe.setValue(L,"logDepthBufFC",2/(Math.log(V.far+1)/Math.LN2)),(_t.isMeshPhongMaterial||_t.isMeshToonMaterial||_t.isMeshLambertMaterial||_t.isMeshBasicMaterial||_t.isMeshStandardMaterial||_t.isShaderMaterial)&&Pe.setValue(L,"isOrthographic",V.isOrthographicCamera===!0),v!==V&&(v=V,On=!0,No=!0)}if(ft.isSkinnedMesh){Pe.setOptional(L,ft,"bindMatrix"),Pe.setOptional(L,ft,"bindMatrixInverse");let Mn=ft.skeleton;Mn&&(Mn.boneTexture===null&&Mn.computeBoneTexture(),Pe.setValue(L,"boneTexture",Mn.boneTexture,Dt))}ft.isBatchedMesh&&(Pe.setOptional(L,ft,"batchingTexture"),Pe.setValue(L,"batchingTexture",ft._matricesTexture,Dt),Pe.setOptional(L,ft,"batchingIdTexture"),Pe.setValue(L,"batchingIdTexture",ft._indirectTexture,Dt),Pe.setOptional(L,ft,"batchingColorTexture"),ft._colorsTexture!==null&&Pe.setValue(L,"batchingColorTexture",ft._colorsTexture,Dt));let Zn=dt.morphAttributes;if((Zn.position!==void 0||Zn.normal!==void 0||Zn.color!==void 0)&&wt.update(ft,dt,Bn),(On||Qt.receiveShadow!==ft.receiveShadow)&&(Qt.receiveShadow=ft.receiveShadow,Pe.setValue(L,"receiveShadow",ft.receiveShadow)),_t.isMeshGouraudMaterial&&_t.envMap!==null&&(Yn.envMap.value=Wt,Yn.flipEnvMap.value=Wt.isCubeTexture&&Wt.isRenderTargetTexture===!1?-1:1),_t.isMeshStandardMaterial&&_t.envMap===null&&Q.environment!==null&&(Yn.envMapIntensity.value=Q.environmentIntensity),On&&(Pe.setValue(L,"toneMappingExposure",w.toneMappingExposure),Qt.needsLights&&Vs(Yn,No),At&&_t.fog===!0&&ht.refreshFogUniforms(Yn,At),ht.refreshMaterialUniforms(Yn,_t,k,F,m.state.transmissionRenderTarget[V.id]),ho.upload(L,Ge(Qt),Yn,Dt)),_t.isShaderMaterial&&_t.uniformsNeedUpdate===!0&&(ho.upload(L,Ge(Qt),Yn,Dt),_t.uniformsNeedUpdate=!1),_t.isSpriteMaterial&&Pe.setValue(L,"center",ft.center),Pe.setValue(L,"modelViewMatrix",ft.modelViewMatrix),Pe.setValue(L,"normalMatrix",ft.normalMatrix),Pe.setValue(L,"modelMatrix",ft.matrixWorld),_t.isShaderMaterial||_t.isRawShaderMaterial){let Mn=_t.uniformsGroups;for(let Cn=0,Oh=Mn.length;Cn<Oh;Cn++){let Hs=Mn[Cn];it.update(Hs,Bn),it.bind(Hs,Bn)}}return Bn}function Vs(V,Q){V.ambientLightColor.needsUpdate=Q,V.lightProbe.needsUpdate=Q,V.directionalLights.needsUpdate=Q,V.directionalLightShadows.needsUpdate=Q,V.pointLights.needsUpdate=Q,V.pointLightShadows.needsUpdate=Q,V.spotLights.needsUpdate=Q,V.spotLightShadows.needsUpdate=Q,V.rectAreaLights.needsUpdate=Q,V.hemisphereLights.needsUpdate=Q}function Ri(V){return V.isMeshLambertMaterial||V.isMeshToonMaterial||V.isMeshPhongMaterial||V.isMeshStandardMaterial||V.isShadowMaterial||V.isShaderMaterial&&V.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(V,Q,dt){let _t=vt.get(V);_t.__autoAllocateDepthBuffer=V.resolveDepthBuffer===!1,_t.__autoAllocateDepthBuffer===!1&&(_t.__useRenderToTexture=!1),vt.get(V.texture).__webglTexture=Q,vt.get(V.depthTexture).__webglTexture=_t.__autoAllocateDepthBuffer?void 0:dt,_t.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(V,Q){let dt=vt.get(V);dt.__webglFramebuffer=Q,dt.__useDefaultFramebuffer=Q===void 0};let Gs=L.createFramebuffer();this.setRenderTarget=function(V,Q=0,dt=0){P=V,E=Q,C=dt;let _t=!0,ft=null,At=!1,Bt=!1;if(V){let Wt=vt.get(V);if(Wt.__useDefaultFramebuffer!==void 0)ut.bindFramebuffer(L.FRAMEBUFFER,null),_t=!1;else if(Wt.__webglFramebuffer===void 0)Dt.setupRenderTarget(V);else if(Wt.__hasExternalTextures)Dt.rebindTextures(V,vt.get(V.texture).__webglTexture,vt.get(V.depthTexture).__webglTexture);else if(V.depthBuffer){let Kt=V.depthTexture;if(Wt.__boundDepthTexture!==Kt){if(Kt!==null&&vt.has(Kt)&&(V.width!==Kt.image.width||V.height!==Kt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Dt.setupDepthRenderbuffer(V)}}let $t=V.texture;($t.isData3DTexture||$t.isDataArrayTexture||$t.isCompressedArrayTexture)&&(Bt=!0);let te=vt.get(V).__webglFramebuffer;V.isWebGLCubeRenderTarget?(Array.isArray(te[Q])?ft=te[Q][dt]:ft=te[Q],At=!0):V.samples>0&&Dt.useMultisampledRTT(V)===!1?ft=vt.get(V).__webglMultisampledFramebuffer:Array.isArray(te)?ft=te[dt]:ft=te,b.copy(V.viewport),M.copy(V.scissor),D=V.scissorTest}else b.copy(j).multiplyScalar(k).floor(),M.copy(mt).multiplyScalar(k).floor(),D=tt;if(dt!==0&&(ft=Gs),ut.bindFramebuffer(L.FRAMEBUFFER,ft)&&_t&&ut.drawBuffers(V,ft),ut.viewport(b),ut.scissor(M),ut.setScissorTest(D),At){let Wt=vt.get(V.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Wt.__webglTexture,dt)}else if(Bt){let Wt=Q;for(let $t=0;$t<V.textures.length;$t++){let te=vt.get(V.textures[$t]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+$t,te.__webglTexture,dt,Wt)}}else if(V!==null&&dt!==0){let Wt=vt.get(V.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Wt.__webglTexture,dt)}_=-1},this.readRenderTargetPixels=function(V,Q,dt,_t,ft,At,Bt,Gt=0){if(!(V&&V.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Wt=vt.get(V).__webglFramebuffer;if(V.isWebGLCubeRenderTarget&&Bt!==void 0&&(Wt=Wt[Bt]),Wt){ut.bindFramebuffer(L.FRAMEBUFFER,Wt);try{let $t=V.textures[Gt],te=$t.format,Kt=$t.type;if(!ot.textureFormatReadable(te)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ot.textureTypeReadable(Kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Q>=0&&Q<=V.width-_t&&dt>=0&&dt<=V.height-ft&&(V.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Gt),L.readPixels(Q,dt,_t,ft,Pt.convert(te),Pt.convert(Kt),At))}finally{let $t=P!==null?vt.get(P).__webglFramebuffer:null;ut.bindFramebuffer(L.FRAMEBUFFER,$t)}}},this.readRenderTargetPixelsAsync=async function(V,Q,dt,_t,ft,At,Bt,Gt=0){if(!(V&&V.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Wt=vt.get(V).__webglFramebuffer;if(V.isWebGLCubeRenderTarget&&Bt!==void 0&&(Wt=Wt[Bt]),Wt)if(Q>=0&&Q<=V.width-_t&&dt>=0&&dt<=V.height-ft){ut.bindFramebuffer(L.FRAMEBUFFER,Wt);let $t=V.textures[Gt],te=$t.format,Kt=$t.type;if(!ot.textureFormatReadable(te))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ot.textureTypeReadable(Kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let fe=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,fe),L.bufferData(L.PIXEL_PACK_BUFFER,At.byteLength,L.STREAM_READ),V.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Gt),L.readPixels(Q,dt,_t,ft,Pt.convert(te),Pt.convert(Kt),0);let ge=P!==null?vt.get(P).__webglFramebuffer:null;ut.bindFramebuffer(L.FRAMEBUFFER,ge);let De=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await jd(L,De,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,fe),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,At),L.deleteBuffer(fe),L.deleteSync(De),At}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(V,Q=null,dt=0){let _t=Math.pow(2,-dt),ft=Math.floor(V.image.width*_t),At=Math.floor(V.image.height*_t),Bt=Q!==null?Q.x:0,Gt=Q!==null?Q.y:0;Dt.setTexture2D(V,0),L.copyTexSubImage2D(L.TEXTURE_2D,dt,0,0,Bt,Gt,ft,At),ut.unbindTexture()};let Hi=L.createFramebuffer(),ja=L.createFramebuffer();this.copyTextureToTexture=function(V,Q,dt=null,_t=null,ft=0,At=null){At===null&&(ft!==0?(Zr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),At=ft,ft=0):At=0);let Bt,Gt,Wt,$t,te,Kt,fe,ge,De,Ee=V.isCompressedTexture?V.mipmaps[At]:V.image;if(dt!==null)Bt=dt.max.x-dt.min.x,Gt=dt.max.y-dt.min.y,Wt=dt.isBox3?dt.max.z-dt.min.z:1,$t=dt.min.x,te=dt.min.y,Kt=dt.isBox3?dt.min.z:0;else{let Zn=Math.pow(2,-ft);Bt=Math.floor(Ee.width*Zn),Gt=Math.floor(Ee.height*Zn),V.isDataArrayTexture?Wt=Ee.depth:V.isData3DTexture?Wt=Math.floor(Ee.depth*Zn):Wt=1,$t=0,te=0,Kt=0}_t!==null?(fe=_t.x,ge=_t.y,De=_t.z):(fe=0,ge=0,De=0);let be=Pt.convert(Q.format),Qt=Pt.convert(Q.type),Ie;Q.isData3DTexture?(Dt.setTexture3D(Q,0),Ie=L.TEXTURE_3D):Q.isDataArrayTexture||Q.isCompressedArrayTexture?(Dt.setTexture2DArray(Q,0),Ie=L.TEXTURE_2D_ARRAY):(Dt.setTexture2D(Q,0),Ie=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,Q.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Q.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,Q.unpackAlignment);let me=L.getParameter(L.UNPACK_ROW_LENGTH),Bn=L.getParameter(L.UNPACK_IMAGE_HEIGHT),wr=L.getParameter(L.UNPACK_SKIP_PIXELS),On=L.getParameter(L.UNPACK_SKIP_ROWS),No=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,Ee.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Ee.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,$t),L.pixelStorei(L.UNPACK_SKIP_ROWS,te),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Kt);let Pe=V.isDataArrayTexture||V.isData3DTexture,Yn=Q.isDataArrayTexture||Q.isData3DTexture;if(V.isDepthTexture){let Zn=vt.get(V),Mn=vt.get(Q),Cn=vt.get(Zn.__renderTarget),Oh=vt.get(Mn.__renderTarget);ut.bindFramebuffer(L.READ_FRAMEBUFFER,Cn.__webglFramebuffer),ut.bindFramebuffer(L.DRAW_FRAMEBUFFER,Oh.__webglFramebuffer);for(let Hs=0;Hs<Wt;Hs++)Pe&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,vt.get(V).__webglTexture,ft,Kt+Hs),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,vt.get(Q).__webglTexture,At,De+Hs)),L.blitFramebuffer($t,te,Bt,Gt,fe,ge,Bt,Gt,L.DEPTH_BUFFER_BIT,L.NEAREST);ut.bindFramebuffer(L.READ_FRAMEBUFFER,null),ut.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(ft!==0||V.isRenderTargetTexture||vt.has(V)){let Zn=vt.get(V),Mn=vt.get(Q);ut.bindFramebuffer(L.READ_FRAMEBUFFER,Hi),ut.bindFramebuffer(L.DRAW_FRAMEBUFFER,ja);for(let Cn=0;Cn<Wt;Cn++)Pe?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Zn.__webglTexture,ft,Kt+Cn):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Zn.__webglTexture,ft),Yn?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Mn.__webglTexture,At,De+Cn):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Mn.__webglTexture,At),ft!==0?L.blitFramebuffer($t,te,Bt,Gt,fe,ge,Bt,Gt,L.COLOR_BUFFER_BIT,L.NEAREST):Yn?L.copyTexSubImage3D(Ie,At,fe,ge,De+Cn,$t,te,Bt,Gt):L.copyTexSubImage2D(Ie,At,fe,ge,$t,te,Bt,Gt);ut.bindFramebuffer(L.READ_FRAMEBUFFER,null),ut.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else Yn?V.isDataTexture||V.isData3DTexture?L.texSubImage3D(Ie,At,fe,ge,De,Bt,Gt,Wt,be,Qt,Ee.data):Q.isCompressedArrayTexture?L.compressedTexSubImage3D(Ie,At,fe,ge,De,Bt,Gt,Wt,be,Ee.data):L.texSubImage3D(Ie,At,fe,ge,De,Bt,Gt,Wt,be,Qt,Ee):V.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,At,fe,ge,Bt,Gt,be,Qt,Ee.data):V.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,At,fe,ge,Ee.width,Ee.height,be,Ee.data):L.texSubImage2D(L.TEXTURE_2D,At,fe,ge,Bt,Gt,be,Qt,Ee);L.pixelStorei(L.UNPACK_ROW_LENGTH,me),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Bn),L.pixelStorei(L.UNPACK_SKIP_PIXELS,wr),L.pixelStorei(L.UNPACK_SKIP_ROWS,On),L.pixelStorei(L.UNPACK_SKIP_IMAGES,No),At===0&&Q.generateMipmaps&&L.generateMipmap(Ie),ut.unbindTexture()},this.initRenderTarget=function(V){vt.get(V).__webglFramebuffer===void 0&&Dt.setupRenderTarget(V)},this.initTexture=function(V){V.isCubeTexture?Dt.setTextureCube(V,0):V.isData3DTexture?Dt.setTexture3D(V,0):V.isDataArrayTexture||V.isCompressedArrayTexture?Dt.setTexture2DArray(V,0):Dt.setTexture2D(V,0),ut.unbindTexture()},this.resetState=function(){E=0,C=0,P=null,ut.reset(),Ct.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return _i}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=pe._getDrawingBufferColorSpace(t),e.unpackColorSpace=pe._getUnpackColorSpace()}};var bi=-.44;function b_(i,t,e){t.position.copy(i.position),t.position.y=2*bi-i.position.y;let n=i.getWorldDirection(new K);n.y*=-1,t.lookAt(n.add(t.position)),t.updateMatrixWorld(),t.projectionMatrix.copy(i.projectionMatrix);let s=new Rn(new K(0,1,0),-bi).applyMatrix4(t.matrixWorldInverse),r=new _e(...s.normal,s.constant),o=new _e(Math.sign(r.x),Math.sign(r.y),1,1).applyMatrix4(i.projectionMatrixInverse);r.multiplyScalar(2/r.dot(o));let a=t.projectionMatrix.elements;a[2]=r.x,a[6]=r.y,a[10]=r.z+1,a[14]=r.w,t.projectionMatrixInverse.copy(t.projectionMatrix).invert(),e.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse)}function Pp(i,t){let e=new Je;e.layers.set(1);let n=t?352:768,s=new $n(n,Math.round(n*.625)),r=new ne,o={lakeImage:{value:s.texture},lakeView:{value:r}},a=new K,c=new sn,l,h=-1,u=0,f=0,d=-1;function g(p){for(let m of p.children)m.name==="water"||m.name==="meadow"||(m.traverse(y=>y.layers.enable(1)),m.name==="sky"&&(l=m.material.uniforms.image.value));d=-1}function x(p,m,y,R){let w=R?.position.x||0,S=l?.version||0;if(d>=0&&y>=d&&f===m.aspect&&S===h){let v=c.angleTo(m.quaternion);if(!(a.distanceToSquared(m.position)>(t?.038:4e-4)||v>(t?.02:.003)||Math.abs(w-u)>.14)||v<.12&&y-d<(t?.48:.04))return}d=y,f=m.aspect,h=S,u=w,a.copy(m.position),c.copy(m.quaternion),b_(m,e,r);let E=i.getRenderTarget(),C=i.shadowMap,{autoUpdate:P,needsUpdate:_}=C;try{C.autoUpdate=C.needsUpdate=!1,i.setRenderTarget(s),i.render(p,e)}finally{i.setRenderTarget(E),C.autoUpdate=P,C.needsUpdate=_}}return{uniforms:o,bind:g,update:x}}var La=(i,t,e)=>Math.max(t,Math.min(i,e)),ih=(i,t)=>Math.hypot(t.x-i.x,t.z-i.z),Lp=()=>!0;function iu(i,t){return i.f<t.f||i.f===t.f&&(i.g>t.g||i.g===t.g&&i.id<t.id)}function S_(i,t){let e=i.length;for(;e;){let n=e-1>>1;if(!iu(t,i[n]))break;i[e]=i[n],e=n}i[e]=t}function w_(i){let t=i[0],e=i.pop();if(i.length){let n=0;for(;n*2+1<i.length;){let s=n*2+1;if(s+1<i.length&&iu(i[s+1],i[s])&&s++,!iu(i[s],e))break;i[n]=i[s],n=s}i[n]=e}return t}function Dp({bounds:i,obstacles:t=[],walkable:e=Lp,step:n=.36}){let{minX:s,minZ:r,maxX:o,maxZ:a}=i;if(!(o>s&&a>r&&n>0))throw RangeError("Invalid navigation bounds or step");let c=Math.ceil((o-s)/n)+1,l=Math.ceil((a-r)/n)+1,h=(o-s)/(c-1),u=(a-r)/(l-1),f=Math.min(.05,n/6),d=[],g=[];for(let A of t)A.r!=null?g.push({...A,r2:A.r*A.r}):d.push({x:A.x,z:A.z,rx:A.w/2,rz:A.d/2});function x(A){if(!A||!(A.x>=s&&A.x<=o&&A.z>=r&&A.z<=a))return!1;for(let T of d)if(Math.abs(A.x-T.x)<=T.rx&&Math.abs(A.z-T.z)<=T.rz)return!1;for(let T of g)if((A.x-T.x)**2+(A.z-T.z)**2<=T.r2)return!1;return!!e(A)}function p(A,T){let F=T.x-A.x,k=T.z-A.z,G=Math.abs(F),Z=Math.abs(k),j=A.x+F/2,mt=A.z+k/2;for(let nt of d)if(!(Math.abs(j-nt.x)>nt.rx+G/2||Math.abs(mt-nt.z)>nt.rz+Z/2)&&Math.abs(F*(nt.z-A.z)-k*(nt.x-A.x))<=G*nt.rz+Z*nt.rx)return nt;let tt=F*F+k*k;for(let nt of g){if(Math.abs(j-nt.x)>nt.r+G/2||Math.abs(mt-nt.z)>nt.r+Z/2)continue;let at=tt?La(((nt.x-A.x)*F+(nt.z-A.z)*k)/tt,0,1):0;if((A.x+F*at-nt.x)**2+(A.z+k*at-nt.z)**2<=nt.r2)return nt}return null}function m(A,T,F){if(A.x===T.x||A.z===T.z||F===0)return!0;let k=e({x:A.x,z:T.z}),G=e({x:T.x,z:A.z});if(k&&G)return!0;if(!k&&!G)return!1;let Z={x:(A.x+T.x)/2,z:(A.z+T.z)/2};return e(Z)&&m(A,Z,F-1)&&m(Z,T,F-1)}function y(A,T){if(T.x<s||T.x>o||T.z<r||T.z>a||p(A,T))return!1;if(e===Lp)return!0;let F=Math.ceil(ih(A,T)/f),k=A;for(let G=1;G<=F;G++){let Z=G===F?T:{x:A.x+(T.x-A.x)*G/F,z:A.z+(T.z-A.z)*G/F};if(!e(Z)||!m(k,Z,8))return!1;k=Z}return!0}let R=new Array(c*l);function w(A){if(R[A]===void 0){let T={x:s+A%c*h,z:r+Math.floor(A/c)*u};R[A]=x(T)?T:null}return R[A]}function S(A){let T=La(A.x,s,o),F=La(A.z,r,a);if(x({x:T,z:F}))return{x:T,z:F};let k=null,G=1/0;function Z(tt,nt){let at=(tt-A.x)**2+(nt-A.z)**2;at<G&&x({x:tt,z:nt})&&(k={x:tt,z:nt},G=at)}for(let tt of d)if(!(Math.abs(T-tt.x)>tt.rx||Math.abs(F-tt.z)>tt.rz))for(let nt of[-1,1])Z(tt.x+nt*(tt.rx+1e-5),F),Z(T,tt.z+nt*(tt.rz+1e-5));for(let tt of g){let nt=Math.hypot(T-tt.x,F-tt.z);if(nt>tt.r)continue;let at=(tt.r+1e-5)/(nt||1);Z(tt.x+(nt?T-tt.x:1)*at,tt.z+(F-tt.z)*at)}for(let tt=0;tt<R.length;tt++){let nt=s+tt%c*h-A.x,at=r+Math.floor(tt/c)*u-A.z;if(nt*nt+at*at>=G)continue;let B=w(tt);B&&(G=nt*nt+at*at,k=B)}if(!k)return null;Z(T,k.z),Z(k.x,F);for(let tt=n/2;tt>5e-4;tt/=2){let nt=k;for(let at=0;at<8;at++)Z(nt.x+tt*C[at],nt.z+tt*P[at])}let j={x:k.x,z:k.z},mt={x:T,z:F};for(let tt=0;tt<16;tt++){let nt={x:(j.x+mt.x)/2,z:(j.z+mt.z)/2};x(nt)?j=nt:mt=nt}return j}function E(A,T){let F=x(A)?{x:A.x,z:A.z}:S(A);if(!F)return null;let{x:k,z:G}=T;for(let Z=0;Z<4&&Math.hypot(k,G)>1e-5;Z++){let j={x:F.x+k,z:F.z+G};if(y(F,j))return j;let mt=0,tt=1;for(let at=0;at<17;at++){let B=(mt+tt)/2;y(F,{x:F.x+k*B,z:F.z+G*B})?mt=B:tt=B}let nt=p(F,{x:F.x+k*tt,z:F.z+G*tt});if(F={x:F.x+k*mt,z:F.z+G*mt},k*=1-mt,G*=1-mt,nt?.r){let at=F.x-nt.x,B=F.z-nt.z,H=(k*at+G*B)/(at*at+B*B);k-=at*H,G-=B*H}else if(nt)Math.abs(F.x-nt.x)-nt.rx>=Math.abs(F.z-nt.z)-nt.rz?k=0:G=0;else{let at=Math.abs(k)>1e-5&&y(F,{x:F.x+La(k,-f,f),z:F.z}),B=Math.abs(G)>1e-5&&y(F,{x:F.x,z:F.z+La(G,-f,f)});if(!at&&!B)break;at&&(!B||Math.abs(k)>=Math.abs(G))?G=0:k=0}}return F}let C=[1,1,0,-1,-1,-1,0,1],P=[0,1,1,1,0,-1,-1,-1],_=C.map((A,T)=>Math.hypot(A*h,P[T]*u)),v=new Uint8Array(R.length),b=new Uint8Array(R.length);function M(A,T,F){let k=1<<F;if(!(v[A]&k)){let G=1<<(F+4)%8;v[A]|=k,v[T]|=G,!(F%2&&(!w(A+C[F])||!w(A+P[F]*c)))&&w(T)&&y(w(A),w(T))&&(b[A]|=k,b[T]|=G)}return b[A]&k}function D(A){let T=[];for(let F=0;F<A.length-1;){let k=A.length-1;for(;k>F+1&&!y(A[F],A[k]);)k--;T.push({x:A[k].x,z:A[k].z}),F=k}return T}function O(A,T){let F=S(A),k=S(T);if(!F||!k)return null;if(ih(F,k)<1e-5)return[];if(y(F,k))return[k];let G=new Float64Array(R.length).fill(1/0),Z=new Int32Array(R.length),j=[];function mt(at,B,H){H>=G[at]||(G[at]=H,Z[at]=B,S_(j,{id:at,g:H,f:H+ih(w(at),k)}))}let tt=Math.round((F.x-s)/h),nt=Math.round((F.z-r)/u);for(let at=Math.max(0,nt-2);at<=Math.min(l-1,nt+2);at++)for(let B=Math.max(0,tt-2);B<=Math.min(c-1,tt+2);B++){let H=at*c+B,I=w(H);I&&y(F,I)&&mt(H,-1,ih(F,I))}for(;j.length;){let{id:at,g:B,f:H}=w_(j);if(B>G[at])continue;if(H-B<n*3&&y(w(at),k)){let N=[k];for(let Y=at;Y!==-1;Y=Z[Y])N.push(w(Y));return N.push(F),D(N.reverse())}let I=at%c,U=Math.floor(at/c);for(let N=0;N<8;N++){let Y=I+C[N],$=U+P[N];if(Y<0||$<0||Y>=c||$>=l)continue;let L=$*c+Y,st=B+_[N];st<G[L]&&M(at,L,N)&&mt(L,at,st)}}return null}return{valid:x,nearest:S,slide:E,route:O,clear:y}}var Rs=(i,t)=>(i-50)*(t==="hall"?.28:.55),Is=(i,t)=>t==="hall"?(i-73)*.43:(i-66)*.34,Cs=({x:i,y:t},e)=>({x:Rs(i,e),z:Is(t,e)}),Da=({x:i,z:t},e)=>e==="hall"?{x:i/.28+50,y:t/.43+73}:{x:i/.55+50,y:t/.34+66},uo=(i,t)=>Math.hypot(i.x-t.x,i.z-t.z),si={x:20.2,z:-4.8},su=i=>.015+1.13*Math.max(0,1-((i-si.x)/4.9)**2);function po(i,t){return i==="lake"?-10.2+.67*Math.sin(t*.33)+.21*Math.sin(t*1.4):i==="coast"?-11-.92*Math.sin(t*.32):i==="forest"?-14-1.2*Math.cos(t*.3):i==="town"?-35:-10+.8*Math.sin(t*.31)+.33*Math.cos(t*.9)}var sh=i=>20.8+.65*Math.sin(i*.33)+.25*Math.cos(i*.69),Up=i=>{let t=Math.min(1,Math.max(0,i));return t*t*(3-2*t)},Np=i=>Up((-i-1.3)/12.1),is=(i,t)=>4.75*Np(i)*Up((t+9.4)/5.45),rh={x:-16.8,z:-1.95,w:3.64,d:2.83},Fp={x:-14.15,z:-.5},mo={x:-20.7,z:-3.56,size:7.7},go=-11.42;function Ni(i){let t=i==="lake"?17:-13,e=po(i,t)+1;return{x:t,start:e,end:e-16*.58}}function Bp(i,{x:t,z:e}){if(i==="lake"&&t<-1.3)return is(t,e);if(i==="farm"&&Math.abs(e-si.z)<1.7&&Math.abs(t-si.x)<5.26)return su(t);if(i==="coast"||i==="lake"){let n=Ni(i);if(Math.abs(t-n.x)<=1.7&&e>=n.end-.27&&e<n.start+.3)return .22*Math.min(1,(n.start+.3-e)*2.5)}return 0}function T_(i){if(i==="hall")return{bounds:{minX:-11,maxX:11,minZ:-9,maxZ:6},walkable:()=>!0};let t=i==="farm",e=i==="lake"||i==="coast"?Ni(i):null,n={minX:t?-24.5:-22,maxX:t?25.6:22,minZ:e?e.end+.2:i==="town"?-12.2:-9.9,maxZ:8.35};function s({x:r,z:o}){return i==="lake"&&r<-1.3&&o<-9.03+5.3*Math.min(1,Np(r)*3.2)?!1:t&&r>=14.85&&Math.abs(o-si.z)<=.99?!0:t&&r>Math.min(16.1,sh(o)-4.23)?!1:e&&Math.abs(r-e.x)<=1.02&&o>=e.end+.2&&o<=e.start+1?!0:o>=po(i,r)+1.05}return{bounds:n,walkable:s}}function Op(i,t,e){let n=Dp({...T_(i),obstacles:t}),s=(l,h)=>Object.assign(l,Da(h,i));function r(l){let h=Cs(l,i);n.valid(h)||s(l,n.nearest(h))}function o(l,h){let u=e.get(h);return u?uo(Cs(l,i),u):1/0}function a(l,h,u,f){let d=f?e.get(f):Cs({x:h,y:u},i);if(!d)return null;r(l);let g=Cs(l,i),x=n.route(g,d);if(!x)return null;let p=x.at(-1)||g;if(f&&uo(p,d)>(d.tolerance??1.9))return null;let m=x.at(-2)||g,y=uo(m,p),R=Math.min(y,d.reach??0);return y>0&&R>0&&(p.x+=(m.x-p.x)*R/y,p.z+=(m.z-p.z)*R/y),{...Da(p,i),key:f?.key,points:x,anchor:d}}function c(l,h,u,f,d){let g=Cs(l,i),x=g;if(h)for(;h.points.length&&d>0;){let y=h.points[0],R=uo(y,x);if(R>d){x={x:x.x+(y.x-x.x)*d/R,z:x.z+(y.z-x.z)*d/R};break}x=h.points.shift(),d-=R}else if(u||f){let y=d/Math.hypot(u,f);x=n.slide(g,{x:u*y,z:f*y})}let p=uo(x,g)>1e-5;p&&(s(l,x),l.heading=Math.atan2(x.x-g.x,x.z-g.z));let m=!!h&&!h.points.length;return m&&h.key&&uo(h.anchor,x)>.02&&(l.heading=Math.atan2(h.anchor.x-x.x,h.anchor.z-x.z)),{arrived:m,moved:p}}return{fit:r,distance:o,plan:a,advance:c,clear:n.clear}}var{sin:de,cos:Te,abs:Fe,sqrt:E_,hypot:oh,floor:Ua,max:ah,min:Na,PI:Si}=Math,ss=Si*2,rs=i=>ah(0,Na(1,i)),Ye=i=>(i=rs(i),i*i*(3-2*i)),Dn=(i,t,e)=>i+(t-i)*e,qe=(i,t,e)=>[Dn(i[0],t[0],e),Dn(i[1],t[1],e),Dn(i[2],t[2],e)],wn=(i,t)=>[i[0]*t,i[1]*t,i[2]*t],Et=i=>[i>>16&255,i>>8&255,i&255],_o=(i,t)=>{let e=Math.imul(i,1597334677)^Math.imul(t,3812015801);return e=Math.imul(e^e>>>16,2246822507),((e^e>>>13)>>>0)/4294967295};function xo(i,t){let e=Ua(i),n=Ua(t),s=Ye(i-e),r=Ye(t-n);return Dn(Dn(_o(e,n),_o(e+1,n),s),Dn(_o(e,n+1),_o(e+1,n+1),s),r)}var A_=Array.from({length:256},(i,t)=>new Zt().setRGB(t/255,t/255,t/255,xe).r);function ru(i,t,e=!1){let n=i.geometry,s=n.attributes.position,r=new Float32Array(s.count*2);for(let l=0;l<s.count;l++)r[2*l]=(s.getX(l)+s.getY(l)*.21)*t,r[2*l+1]=(s.getZ(l)+s.getY(l)*1.23)*t;n.setAttribute("uv",new Ce(r,2));let o=256,a=new Uint8Array(o*o*4);for(let l=0;l<o;l++)for(let h=0;h<o;h++){let u=h/o,f=l/o,d=m=>{let y=u*m,R=f*m,w=Ua(y),S=Ua(R),E=(C,P)=>_o(C%m,P%m);return Dn(Dn(E(w,S),E(w+1,S),Ye(y-w)),Dn(E(w,S+1),E(w+1,S+1),Ye(y-w)),Ye(R-S))},g=d(8)*.28+d(23)*.26+d(45)*.29+d(82)*.17,x=e?181+36*Ye((g-.29)*8)+36*Ye((g-.56)*24):186+42*g+22*Ye((g-.43)*9)+5*_o(h,l),p=4*(h+o*l);a[p]=a[p+1]=a[p+2]=x,a[p+3]=255}let c=new Ss(a,o,o,Ln);c.wrapS=c.wrapT=bs,c.magFilter=Sn,c.minFilter=ii,c.generateMipmaps=!0,c.needsUpdate=!0,i.material.map=c}var Fi=class{xyz=[];colors=[];index=[];point(t,e,n,s){let r=this.xyz.length/3;this.xyz.push(t,e,n);for(let o=0;o<3;o++)this.colors.push(A_[Na(255,ah(0,s[o]|0))]);return r}strip(t,e,n,s){this.index.push(t,e,s,e,n,s)}face(t,e,n,s,r){let o=this.point(...t,s);this.point(...e,s),this.point(...n,s),this.index.push(o,o+1,o+2),r&&(this.point(...r,s),this.index.push(o,o+2,o+3))}puff(t,e,n,s,r,o,a,c,l=0,h=7,u=4){for(let f=0;f<=u;f++){let d=-Si*.5+f*Si/u,g=Te(d),x=de(d);for(let p=0;p<h;p++){let m=p*ss/h+l+f*.35,y=g*de(m),R=g*Te(m),w=1+(.17*de(p*3+f*2+l)+.05*de(p*7+f))*g,S=rs(.48+.43*x-.21*y+.12*R+.08*de(p*5+f+l)),E=this.point(t+s*y*w,e+r*x*w,n+o*R*w,qe(a,c,S));if(f){let C=p+1===h?E-h+1:E+1;this.strip(E-h,C-h,C,E)}}}}trunk(t,e,n,s,r,o,a,c,l,h,u=7){let f=oh(s,r,o),d=oh(s,r)||1,g=r/d,x=-s/d,p=0,m=-o*x/f,y=o*g/f,R=(s*x-r*g)/f;for(let w=0;w<u;w++){let S=w*ss/u,E=Te(S),C=de(S),P=E*g+C*m,_=E*x+C*y,v=E*p+C*R,b=qe(l,h,rs(.5-.4*P+.3*_+.21*v)),M=this.point(t+a*P,e+a*_,n+a*v,b);this.point(t+s+c*P,e+r+c*_,n+o+c*v,b);let D=w===u-1?M-2*(u-1):M+2;this.strip(M,D,D+1,M+1)}}box(t,e,n,s,r,o,a){let c=t-s/2,l=t+s/2,h=e-r/2,u=e+r/2,f=n-o/2,d=n+o/2;this.face([c,h,d],[l,h,d],[l,u,d],a,[c,u,d]),this.face([l,h,f],[c,h,f],[c,u,f],wn(a,.84),[l,u,f]),this.face([c,h,f],[c,h,d],[c,u,d],wn(a,1.04),[c,u,f]),this.face([l,h,d],[l,h,f],[l,u,f],wn(a,.76),[l,u,d]),this.face([c,u,d],[l,u,d],[l,u,f],wn(a,1.18),[c,u,f]),this.face([c,h,d],[c,h,f],[l,h,f],wn(a,.67),[l,h,d])}mesh(t,{ground:e=!1,sky:n=!1,shadows:s=!1}={}){let r=new se;r.setAttribute("position",new Yt(this.xyz,3)),r.setAttribute("color",new Yt(this.colors,3)),r.setIndex(this.index);let o={vertexColors:!0,side:ae,fog:!n};e&&r.computeVertexNormals();let a=new jt(r,e?new Ne(o):new Me(o));return a.receiveShadow=e,a.castShadow=s,t.add(a),a}};function C_(i,t,e,n){let s=n?new _a().load(n):null;s&&(s.colorSpace=xe,s.wrapS=Wr);let r=new jt(new ni(334,32,20),new rn({side:an,depthWrite:!1,uniforms:{image:{value:s}},vertexShader:`
      varying vec3 dir;
      void main(){
        dir=position;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      varying vec3 dir;
      uniform sampler2D image;
      void main(){
        vec3 d=normalize(dir);
        vec3 col=mix(vec3(.74,.953,1.),vec3(.08,.54,1.),smoothstep(-.04,.35,d.y));
        col=mix(col,vec3(.024,.19,.63),smoothstep(.3,1.,d.y));
        col+=vec3(.54,.45,.22)*pow(max(0.,dot(d,normalize(vec3(-.63,.47,-.83)))),16.);
        ${s?`vec2 uv=vec2(.50+atan(d.x,-d.z)*.544,.486+.51*tanh(2.7*d.y));
        vec4 art=texture2D(image,uv);
        col=mix(col,art.rgb,step(.01,art.b)*(1.-smoothstep(.57,1.,d.y)));`:""}
        gl_FragColor=vec4(col,1.);
        #include <colorspace_fragment>
      }`}));r.renderOrder=-10,r.name="sky",i.add(r);let o=new Fi,a=[[7904716,12047075,14218490],[4750511,9551312,11590372],[2912391,9224336,7322304]];for(let c=0;c<3;c++){let l=[151,105,78][c],h=384,u=9,[f,d,g]=a[c].map(Et);for(let x=0;x<=u;x++){let p=x/u,m=p*p;for(let y=0;y<=h;y++){let R=ss*y/h,w=de(R),S=-Te(R),E=c*18.52,C=(G,Z=0)=>xo(w*G+E+Z,S*G+E+Z*.6),P=.5+.5*Te(R*11+E),_=1-Fe(de(12*R+.42+E)),v=.11+.35*C(4)+.28*C(11)+.14*C(31)+.11*C(76)+.22*P+.25*_,b=t?Ye((S+.81)*6):1,M=v*[20,11,6.5][c]*b,D=.28*m,O=l*(1-D)+C(9,p)*12,A=M*(1-p)+p*-2+de(p*Si)*6*(C(61,D*8)-.52)-5*(1-b),T=rs(.07+.55*C(12,D*3)+.69*C(59,D*8)-.19*C(3)+.11*de(R*125+p*11)),F=qe(f,d,T);c<2&&A>[13.1,10][c]+C(21,p)*3+C(87)*2.6&&(F=qe(Et(11323620),Et(16449535),rs(.12+T))),c===2&&T<.33&&(F=qe(F,Et(4950174),.36)),F=qe(F,g,.75*p*p);let k=o.point(w*O,A,S*O,F);y&&x&&o.strip(k-h-2,k-h-1,k,k-1)}}}for(let c=0;c<24&&!s;c++){let l=ss*(c+e()*.65)/24,h=de(l)*182,u=Te(l)*182,f=18+e()*42;for(let d=0;d<8;d++){let g=d/8-.5,x=(1-Fe(g)*1.6)*(3+e()*6);o.puff(h+Te(l)*g*43,f+x*.4,u-de(l)*g*43,8+e()*3,x,8,Et(12639219),Et(16777215),c+d,8)}}ru(o.mesh(i,{sky:!0}),.016)}function R_(i,t,e,n){let s=new on(1,1,44,24),{position:r,uv:o}=s.attributes;for(let l=0;l<r.count;l++){let h=o.getX(l)*2-1,u=1-o.getY(l),f=h*(1.94-.45*de(Si*u)+.4*u*u),d=6.63-.14*h*h+.062*de(h*9)+.032*Te(17*h);r.setXYZ(l,t+f+.07*de(11*h+u*3),d-(d+.53)*u*u,e+2.49+3.53*u+.27*de(h*5)+.13*Te(18*h))}let a=new rn({uniforms:{time:n},side:ae,vertexShader:`
      varying vec2 flow;
      void main(){
        flow=vec2(uv.x,1.-uv.y);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      varying vec2 flow;
      uniform float time;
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
        gl_FragColor=vec4(water,1.);
        #include <colorspace_fragment>
      }`}),c=new jt(s,a);i.add(c)}function I_(i,t,e){let n={...e,time:{value:0},blue:{value:t?1:0},hull:{value:new _e(0,0,0,0)}};n.splash={value:new Xt(400,400)};let s=new jt(new on(650,650),new rn({uniforms:n,vertexShader:`
      varying vec3 pos;
      void main(){
        vec4 p=modelMatrix*vec4(position,1.);
        pos=p.xyz;
        gl_Position=projectionMatrix*viewMatrix*p;
      }`,fragmentShader:`
      varying vec3 pos;
      uniform float time,blue;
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
        gl_FragColor=vec4(col,1.);
        #include <colorspace_fragment>
      }`}));return s.name="water",s.position.y=bi,s.rotation.x=-Si/2,i.add(s),n}function P_(i,t,e){let n=1e6;for(let s=1;s<e.length;s++){let[r,o,a]=e[s-1],[c,l,h]=e[s],u=c-r,f=l-o,d=rs(((i-r)*u+(t-o)*f)/(u*u+f*f));n=Na(n,oh(i-r-d*u,t-o-d*f)/Dn(a,h,d))}return n}function zp(i,t,e,n,s=[],r){let o=1842,a=()=>(o=Math.imul(1664525,o)+1013904223>>>0)/4294967296,c=(I,U)=>Dn(I,U,a()),l=I=>I[Ua(a()*I.length)],h=t==="coast",u=t==="farm",f=t==="town",d=t==="forest",g=t==="lake";C_(i,h,a,n);let x=I_(i,h,r),p=new Fi,m=new Fi,y=new Fi,R=new Fi,w=new Fi,S=new Fi,E=u?[[-12.5,-6,1.1],[-12,-3,.95],[-10,-2.8,.95],[-5,-3.2,.93],[-2,-2,1.2],[2.6,1,1.6],[5.5,1,1.35],[8,-.1,1.2],[12,-3.6,1.25],[15.5,-4.8,1.3],[27,-4.8,1.45]]:f?[[0,-30,2],[0,20,2.5]]:g?[[-17.1,.05,1.76],[-14.2,-.5,1.28],[-11.5,.26,1],[-8.55,1.15,1],[-4.7,2.3,.91],[0,3.5,1.08]]:d?[[-15,-13,1.5],[-11,-8,1],[-2,-4,1.2],[2,0,1.2],[5,4,1],[12,11,1.4]]:[],C=I=>po(t,I);function P(I,U){let N=u?Fe(I-sh(U))-3.2:90;return Na(U-C(I),N,34-Fe(I)+de(U*.38),U<0?100:(g?17:29)-U+de(I*.41))}function _(I,U){let N=P(I,U);return(Ye(ah(Fe(I)-23,U-11,d?-U-10:0)/11)*(.9+2.5*xo(I*.18,U*.18))+(g?is(I,U):0))*Ye(N/2)-1.9*Ye((.34-N)*.85)}function v(I,U){let N=P_(I,U,E),Y=u&&U>0?Fe(I-3.3-.77*de(U*.8))/1.23:99;return Na(N,Y)}let b=Et(d?4100704:7187519),M=Et(d?10934352:13953882),D=Et(13869673),O=Et(16768664),A=Et(14726778),T=Et(16770998),F=162,k=f?145:113;for(let I=0;I<=k;I++){let U=Dn(f?-38:-17,32,I/k);for(let N=0;N<=F;N++){let Y=Dn(-37,37,N/F),$=_(Y,U),L=P(Y,U),st=xo(Y*.47,U*.47),lt=xo(Y*.13,U*.13),ot=a(),ut=rs(lt*.47+st*.47+.27*ot-.12),St=Ye(.08+.64*xo(Y*.21+777,U*.24)+.28*st+.25*ot),vt=qe(b,M,ut),Dt=v(Y,U),qt=Ye((1.18-Dt+st*.22+ot*.15-.18)*2.75);qt>0&&(vt=qe(vt,qe(D,O,St),qt)),h&&(vt=qe(qe(A,T,ut),vt,Ye((Fe(Y)-23+st*4)*.24)+Ye((U-14)*.1)*.36)),L<.5&&(vt=qe(vt,h?Et(16118989):qe(Et(8026461),Et(12961684),St),Ye((.52-L)*2)));let Vt=m.point(Y,$,U,vt);N&&I&&L>-.9&&m.strip(Vt-F-2,Vt-1,Vt,Vt-F-1)}}let G=m.mesh(i,{ground:!0});G.name="terrain",G.material.color.setHex(16776958),ru(G,.135);function Z(I,U,N,Y,$=0){let L=[5268342,5724509,5928311][$],st=[14277815,15060136,12503738][$];y.puff(I,U,N,Y*c(.72,1.25),Y*c(.54,1.34),Y*c(.6,1.2),Et(L),Et(st),a()*10,6,3)}function j(I,U,N,Y,$){s.push({x:I+$*N/2,z:U+$*Y/2,w:Math.abs($*N)+.86,d:Math.abs($*Y)+.86});let L=Et(6832171),st=Et(15842419);for(let lt=0;lt<=$;lt++){let ot=I+lt*N,ut=U+lt*Y,St=_(ot,ut);if(y.trunk(ot,St-.1,ut,.02,1.14,0,.13,.095,L,st),y.puff(ot+.02,St+1.04,ut,.12,.073,.12,Et(11565388),Et(16768404),lt,5,2),lt===$)break;for(let vt of[.37,.77])y.trunk(ot,St+vt,ut,N,.03,Y,.079,.072,L,st,6)}}function mt(I,U,N,Y){let $=Et(l([16772293,16180430,15650467])),L=Et(6899251),st=Et(l([14908229,12409399,14836533,10962993])),lt=Y,ot=Y*1.06,ut=Y*.85;y.box(I,U+ot*.43,N,lt*1.8,ot*1.14,ut*1.86,$);for(let St of[-1,1]){let vt=N+St*ut;y.face([I-lt,U+ot,vt],[I+lt,U+ot,vt],[I,U+1.87*ot,vt],$),y.box(I,U+ot*.48,vt,lt*1.89,.064,.086,L),y.box(I,U+ot,vt,lt*1.96,.087,.085,L);for(let qt of[-.84,0,.84])y.box(I+lt*qt,U+ot*.52,vt,.075,ot,.097,L);for(let qt=0;qt<2;qt++){let Vt=I+lt*(qt?.48:-.48);y.box(Vt,U+ot*.76,vt,.24,.29,.108,Et(5134433)),y.box(Vt,U+ot*.21,vt,.24,.29,.108,Et(7622978))}let Dt=I+1.12*lt*St;if(y.face([Dt,U+ot*.94,N+ut*1.16],[Dt,U+ot*.94,N-ut*1.16],[I,U+ot*1.93,N-ut*1.16],wn(st,St===1?.8:1.1),[I,U+ot*1.93,N+ut*1.16]),g){let qt=I+St*.913*lt;for(let Vt of[.1,.54,.955])y.box(qt,U+ot*Vt,N,.065,ot*.08,ut*1.9,L);for(let Vt of[-.83,0,.83])y.box(qt,U+ot*.5,N+ut*Vt,.085,ot,.077,L);for(let Vt of[-.425,.425])y.box(qt,U+ot*.74,N+ut*Vt,.082,ot*.24,lt*.215,Et(4217201)),y.box(qt,U+ot*.59,N+ut*Vt,.138,ot*.056,lt*.33,Et(9915174));for(let Vt=1;Vt<=5;Vt++){let q=Vt/6;y.box(Dn(Dt,I,q),U+ot*(.951+.99*q),N,.09,.05,ut*2.32,wn(st,St>0?.7:.945))}}}y.box(I,U+ot*1.92,N,.14,.084,ut*2.36,wn(st,1.25)),y.box(I+lt*.54,U+ot*1.46,N-ut*.35,.22,ot*.89,.24,$)}function tt(I,U,N,Y,$=!1,L=!0){Math.abs(I)<26&&Math.abs(N)<12&&s.push({x:I,z:N,r:.35+.078*Y});let st=Et(4797506),lt=Et(12025169),ot=a()*ss;w.trunk(I,U-.14,N,.06*Y*Te(ot),Y*.6,Y*.06*de(ot),Y*.074,Y*.033,st,lt);let ut=Et($?11093362:1334099),St=Et($?16159419:l([6202932,3774536,8894516])),vt=Et($?16773624:14347620),Dt=L?12:5;for(let qt=0;qt<Dt;qt++){let Vt=qt*2.39+ot,q=qt/Dt,z=Y*(.33-.27*q)*c(.72,1.15),pt=I+z*Te(Vt),X=U+Y*(.57+.34*q+a()*.09),ht=N+z*de(Vt),et=Y*c(.16,.27)*(L?1:1.2);if(qt<5){let Rt=I+Y*.028*Te(ot),Lt=U+Y*c(.22,.35),wt=N+Y*.028*de(ot);w.trunk(Rt,Lt,wt,pt-Rt,X-Lt,ht-wt,Y*.044,Y*.011,st,lt,5)}let gt=qe(ut,St,q*.32),Mt=qe(St,vt,.55+.43*q);if(w.puff(pt,X,ht,et*1.26,et*.86,et,gt,Mt,Vt,L?8:5,L?5:3),!!L){for(let Rt=0;Rt<5;Rt++){let Lt=Rt*1.25+Vt,wt=et*c(.6,.96),It=et*c(-.3,.6),Ot=pt+Te(Lt)*wt,Pt=X+It,Ct=ht+de(Lt)*wt;w.puff(Ot,Pt,Ct,et*.6,et*.45,et*.59,qe(ut,St,rs(.25+It/et)),qe(Mt,vt,a()*.8),Lt,6,3)}for(let Rt=0;Rt<65;Rt++){let Lt=a()*ss,wt=c(-1,1.3),It=et*c(1.08,1.56),Ot=pt+It*Te(wt)*de(Lt),Pt=X+It*.71*de(wt),Ct=ht+It*Te(wt)*Te(Lt),it=et*c(.029,.081),W=.52*it,rt=qe(St,vt,rs(a()*.72+.14+de(wt)*.35)),J=.46*de(Lt*8);w.face([Ot-it,Pt-J*it,Ct],[Ot,Pt+W,Ct+.01],[Ot+it,Pt+J*it,Ct-W],rt,[Ot,Pt-W,Ct+.02])}}}}function nt(I,U,N,Y,$=1){Math.abs(I)<26&&Math.abs(N)<11&&s.push({x:I,z:N,r:.33+.059*Y});let L=wn(Et(1460051),$),st=wn(Et(7451484),$);w.trunk(I,U-.2,N,0,Y*.79,0,Y*.048,Y*.021,Et(4337202),Et(11170900),5);for(let lt=0;lt<4;lt++){let ot=Y*(.255-.04*lt);w.trunk(I,U+Y*(.12+lt*.157),N,0,Y*.4,0,ot,0,L,st,9)}}function at(I,U,N,Y){let $=_(I,U),L=a()*ss;if($<-.05)return;let st=Et(l([4756029,5607214,7841835,4687434])),lt=Et(l([11392059,15916911,13888340,9555541]));for(let vt=0;vt<4;vt++){let Dt=vt*ss/4+L,qt=Te(Dt),Vt=de(Dt),q=I+qt*N*.22,z=U+Vt*N*.22,pt=N*c(.12,.28),X=c(.45,1.3)*N,ht=R.point(q-Vt*pt,$-.02,z+qt*pt,st);R.point(q+Vt*pt,$-.02,z-qt*pt,st),R.point(q+qt*N*.6,$+X,z+Vt*N*.6,lt),R.index.push(ht,ht+1,ht+2)}if(!Y)return;let ot=$+N*1.3,ut=N*.45,St=Et(Y);for(let vt=0;vt<5;vt++){let Dt=vt*1.256+L,qt=Te(Dt)*ut,Vt=de(Dt)*ut,q=ot-Vt*.42+Fe(qt)*.3;R.face([I,ot,U],[I+qt*.65-Vt*.4,q,U+Vt*.65+qt*.3],[I+qt,q+ut*.14,U+Vt],St,[I+qt*.65+Vt*.4,q,U+Vt*.65-qt*.3])}R.face([I-ut*.34,ot,U],[I,ot+ut*.5,U-ut*.25],[I+ut*.32,ot,U],[255,188,36],[I,ot-ut*.12,U+ut*.31])}for(let I=0;I<4200;I++){let U=c(-27,27),N=c(-12,14),Y=v(U,N),$=P(U,N);if(Y<1.12||$<.18||h&&Fe(U)<22||u&&U>-21&&U<-3&&N>-2&&N<6.4||xo(U*.31,N*.39)<.36&&$>2&&Y>1.4)continue;let st=$<1.9||Y<1.44||N<-7||Fe(U)>21,lt=c(.09,.22)*(st?1.35:.87);if(at(U,N,lt),a()<(st?.19:.032)){let ot=l([16775654,16775406,16767798,16750519,16742524,14137855]);for(let ut=0;ut<6;ut++)at(U+c(-.41,.41),N+c(-.4,.4),c(.14,.29),ot)}}if(E.length)for(let I=0;I<820;I++){let U=c(-17,16),N=c(-10,12);if(v(U,N)>.89||P(U,N)<.6)continue;let Y=c(.04,.32);y.puff(U,(g?_(U,N):0)+.005,N,Y*1.4,.026+Y*.058,Y,wn(Et(14002295),c(.89,1)),Et(16772547),I,6,2)}for(let I=0;I<78;I++){let U=I*ss/78,N=Te(U)*c(26,33),Y=de(U)*c(17,27),$=_(N,Y);$<0||h&&Y<-2||f&&Y<0||g||(I%5===0?tt(N,$,Y,c(3.8,6),a()<.22,!1):nt(N,$,Y,c(3,8)))}if(u||f)if(u){j(-23,-2.9,1.76,0,5),j(-6.4,-6.15,1.95,0,4),j(9.3,-6.4,1.77,0,4),j(-22.8,7.35,1.87,0,6),j(-4.7,7.35,1.69,0,3);for(let[I,U,N,Y]of[[-20,-5.4,8,!0],[-25,-3,5],[-7.8,-7.7,5.65,!0],[14.6,-7.6,5.4],[26.2,6.9,5.8,!0],[10,10,4.2],[-17,10.4,5.6]])tt(I,_(I,U),U,N,Y);for(let I=0;I<126;I++){let U=c(-10,15),N=sh(U)+l([-1,1])*c(3,3.75);Fe(U+4.8)>2&&Z(N,-.18,U,c(.21,.76))}for(let I=0;I<25;I++){let U=(I-12)*.42,N=si.x+U,Y=si.z,$=su(N),L=-1.2+1.97*E_(ah(0,1-(U/3.46)**2));p.box(N,($+L)/2,Y,.423,$-L,3.3,Et(11380373));for(let st of[-1,1]){let lt=Y+st*1.57;y.box(N,$+.23,lt,.415,.49,.29,wn(Et(14141094),c(.77,1.05))),y.box(N,$+.51,lt,.43,.12,.36,Et(14734524)),y.box(N,L+.11,lt,.409,.29,.36,Et(13154717)),I%6===0&&(y.box(N,$+.31,lt,.43,.76,.43,Et(12893608)),y.box(N,$+.71,lt,.56,.15,.55,Et(15127471)))}}}else for(let I of[-1,1]){tt(I*24,0,2,7,!0);for(let U of[5,15,23])tt(I*U,0,-13,c(4,6),a()<.62);for(let U=0;U<22;U++){let N=I*(U+.5)+I*2.7;y.box(N,1.42,-16,.996,3.1,1.74,Et(U%2?13287344:14076337)),y.box(N,3.29,-16,.61,.66,1.7,Et(14999240))}}for(let I=0;I<110;I++){let U=c(-31,31),N=C(U)+c(-.33,.41);!f&&(!h||Fe(U)>22)&&Z(U,-.18,N,c(.11,.53),h?1:0)}if(d){for(let I=0;I<61;I++){let U=c(-29,29),N=c(-13,-10);Fe(U+14)<4||Fe(U-8)<4||(I%7===0?tt(U,_(U,N),N,c(5,8),I%4===0,!1):nt(U,_(U,N),N,c(5,11),c(.84,1.28)))}for(let I of[-1,1]){let U=-14+2.5*I;for(let N=0;N<6;N++)y.box(U,N*.65+.32,-11,N===0||N===5?1.42:1.15,.64,1.25,Et(N%2?10922638:13158046));tt(I*22.9,0,-5,9,I===1),tt(I*25,0,4,7.5)}for(let I=0;I<15;I++){let U=I*Si/15,N=(I+.97)*Si/15,Y=(ot,ut,St)=>[-14+ut*Te(ot),3.9+ut*de(ot),St],$=Y(U,1.96,-10.38),L=Y(N,1.96,-10.38),st=Y(N,3,-10.38),lt=Y(U,3,-10.38);y.face(lt,$,L,Et(I%3===0?12502429:14276016),st),y.face($,Y(U,1.96,-11.7),Y(N,1.96,-11.7),Et(8681833),L),a()<.74&&w.puff(...Y(U,3,-10.85),.63,.36,.55,Et(3366464),Et(12241988),U)}}if(d||g||u){let I=d?8:g?go:-21,U=d?-24:-55;for(let N=0;N<22;N++){let Y=c(-11,11),$=c(4,8);y.puff(I+Y,0,U-Fe(Y)*.24,c(2.5,4),$,3.2,Et(3295572),Et(9610619),Y,8,5),nt(I+Y,$*.76,U-2,c(2,4))}y.box(I,2.83,U+1.12,5.3,6.94,2.2,Et(4286066));for(let N of[-1,1])for(let Y=0;Y<17;Y++){let $=Y*2.32+N,L=I+N*(2.77+Y*.61+.42*Te($)),st=U+2.7-Fe(L-I)*.21+.58*de($),lt=6.23-Y*.2+1.32*Te($*.53);y.trunk(L,-.7,st,.16*N,lt+.7,-.41,1.58,1.12,Et(2504779),Et(8362883),7),y.puff(L,lt,st-.4,1.44,.62,1.52,Et(3171412),Et(10734939),$),y.puff(L,lt*.26,st+1.1,1.39,lt*.36,1.18,Et(2440788),Et(5339496),$),y.puff(L,lt*.61,st+1.1,1.16,.41,.79,Et(3435088),Et(8565820),$),Y%2&&nt(L,lt+.29,st-.72,2.32+.81*Te($))}if(g){for(let L of[-1,1])for(let st=0;st<35;st++){let lt=st*2.32+L,ot=I+L*(2.95+c(.3,10)),ut=U+5.42-Fe(ot-I)*.2+de(lt)*.6,St=c(.63,2.1);Z(ot,-.55,ut,St,2),st%3===0&&nt(ot,St*.4-.48,ut,c(.95,2.3)),st%4===1&&w.puff(ot,St*.48,ut,1.12,.73,1,Et(1660492),Et(11395956),st),st%6===0&&tt(ot,4.9+.8*Te(lt),ut-2.6,c(1.48,3.26),st===12||st===30,!1)}let N=I+5.67,Y=U+6.16,$=Et(10050098);for(let L=0;L<15;L++){let st=L<10?1.06:1.06-(L-9)*.195,lt=Y-1.96+L*.376;if(y.box(N,st,lt,L<10?5.7:1.75,.166,.376,wn($,L%2?1.12:1)),L%3===1)for(let ot of[-1,1]){let ut=N+ot*(L<10?2.7:.78);y.trunk(ut,-1,lt,0,1.81+st,0,.118,.13,Et(5516835),Et(12747846)),y.puff(ut,st+.85,lt,.18,.082,.18,Et(11963212),Et(16768413))}}mt(N,1.22,Y-.49,1.79),y.box(N,1.8,Y+1.05,.73,1.24,.17,Et(6570283)),y.box(N-.24,1.77,Y+1.16,.094,.13,.064,Et(16763737)),y.box(N-1.95,2.63,Y+.94,.09,3.3,.09,$),y.box(N-2.32,3.78,Y+.94,.78,.676,.071,Et(12138797)),y.box(N-2.32,3.78,Y+.99,.43,.28,.052,Et(16772794)),y.box(N+1.87,1.47,Y+.51,.69,.67,.78,$),y.box(N+1.87,1.48,Y+.51,.135,.712,.81,Et(16757335))}R_(i,I,U,x.time),x.splash.value.set(I,U+6);for(let N=0;N<24;N++){let Y=I+(N-12)*.19;S.puff(Y,c(-.39,-.24),U+c(5.3,6.6),.55,c(.31,.83),.95,Et(9231327),Et(16777215),Y,6,3)}}if(h||g){let{x:I,start:U}=Ni(t),N=U-1;if(g){tt(mo.x,_(mo.x,mo.z),mo.z,mo.size,!0),j(-22.95,-3.6,0,1.89,4),j(-22.95,3.96,1.78,3);for(let L=0;L<53;L++){let st=c(-26,-10),lt=c(-8.45,-5.7);Z(st,_(st,lt)-.18,lt,c(.41,1.37),2)}for(let L=0;L<235;L++){let st=c(-20.1,-2.3),lt=c(-3.63,5.21);if(v(st,lt)<1.24||st<-14.5&&lt<.4)continue;let ot=l([16774393,15259903,10001151,16766308,16748208]);for(let ut=0;ut<4;ut++)at(st+c(-.25,.25),lt+c(-.25,.25),c(.16,.33),ot)}}else tt(-24,0,-4.8,6),tt(24.5,0,-3,6);for(let L=0;L<17;L++){let st=N+1-L*.58;if(p.box(I,.14,st,3.4,.16,.56,wn(Et(11303239),c(.8,1.14))),L%4===0)for(let lt of[-1,1])y.trunk(I+lt*1.52,-1,st,0,1.93,0,.15,.16,Et(6700074),Et(13608556)),y.puff(I+lt*1.52,.92,st,.17,.055,.17,Et(9393724),Et(15650452))}for(let L of[-1,1])for(let st=0;st<16;st+=4){if(!g&&L<0&&st===8)continue;let lt=I+L*1.52,ot=U-st*.58;for(let ut=0;ut<6;ut++){let St=vt=>.88-.21*de(Si*vt/6);y.trunk(lt,St(ut),ot-ut*2.32/6,0,St(ut+1)-St(ut),-2.32/6,.032,.032,Et(7618848),Et(15649414),5)}}let Y=I+2.86,$=N-3.8;for(let L=0;L<=14;L++){let st=L/7-1,lt=.78*(1-st*st),ot=.14+.18*st*st,ut=[[-lt,ot],[-lt*.95,ot-.08],[-lt*.84,-.23],[-lt*.55,-.6],[lt*.55,-.6],[lt*.84,-.23],[lt*.95,ot-.08],[lt,ot],[lt*.86,ot],[lt*.62,-.21],[-lt*.62,-.21],[-lt*.86,ot]],St=[15908467,2781291,7684403,5845289,7684403,2781291,15908467,16767650,9786680,6501935,9786680,16767650];for(let vt=0;vt<ut.length;vt++){let[Dt,qt]=ut[vt],Vt=ut.length,q=S.point(Y+Dt,qt,$+st*1.82,Et(St[vt]));if(L){let z=vt===Vt-1?q-Vt+1:q+1;S.strip(q-Vt,z-Vt,z,q)}}}for(let L of[-.56,.56])S.box(Y,.088,$+L,1.28,.083,.31,Et(14788455));S.trunk(Y-.73,.15,$,.93,.045,2.18,.031,.042,Et(7815466),Et(15313514))}if(!f)for(let[I,U,N]of[[-8,-29,2.9],[g?-18:-14,-38,1.9],[g?2.1:7,g?-18.6:-20,1.66],[39,-24,2.3]])S.puff(I,-.35,U,N*.48,N*.112,N*.19,Et(4533287),Et(13270590),3,8,3),S.trunk(I,-.3,U,0,N,0,.027,.02,Et(4533287),Et(15642455),4),S.face([I,-.24+N,U],[I,N*.2-.24,U],[I-N*.41,N*.2-.29,U],Et(16774877)),S.face([I+.04,N*.73-.24,U],[I+.04,N*.21-.24,U],[I+N*.3,N*.29-.24,U],Et(16372885));if(!h&&!d){let I=f?0:g?24:21,U=f?-24:g?-47:-36,N=($,L)=>f?0:3.1-5*Ye((oh(($-I)*.76,L-U)-8.8)/8);if(!f){let $=new Fi;for(let L=0;L<=28;L++)for(let st=0;st<=46;st++){let lt=I+st-23,ot=U+(L-14)*1.29,ut=N(lt,ot),St=$.point(lt,ut,ot,qe(Et(3705952),Et(12246104),a()));st&&L&&$.strip(St-48,St-1,St,St-47)}$.mesh(i)}let Y=e("castle");Y.position.set(I,N(I,U),U),Y.rotation.y=f?0:-.25,Y.scale.setScalar(f?1:g?.91:.77),i.add(Y);for(let $=0;$<16;$++){let L=$/15*Si-Si/2,st=I+(f?13.5:15.4)*de(L),lt=U+(f?4:10.18)*Te(L)+c(.2,1.58);if(f&&Fe(st)<6.5||g&&Fe(st)<2.35)continue;let ot=N(st,lt);if($%3===0)tt(st,ot,lt,c(2.9,4.1),a()>.42,!1);else if(f&&$%4===1){let ut=e("cottage");ut.position.set(st,ot-.1,lt),ut.scale.setScalar(c(.48,.67)),ut.rotation.y=c(-.6,.6),i.add(ut)}else mt(st,ot,lt,c(.9,1.43));for(let ut=0;ut<3;ut++){let St=st+c(-1.82,1.9),vt=lt+c(.95,2.6);(!g||Fe(St-I)>1.8)&&nt(St,N(St,vt)-.12,vt,c(1.3,3.2))}}if(g){for(let $=0;$<126;$++){let L=-1.65+$*3.3/125,st=c(13.36,15.37),lt=I+st*de(L)/.76,ot=U+st*Te(L);Fe(lt-I)<1.9||(Z(lt,-.38,ot,c(.38,1.28),$%4===0?1:2),$%2===0&&w.puff(lt,.414,ot-.43,.95,.67,.91,Et(2377531),Et(11459912),L,6,3))}for(let $=0;$<24;$++){let L=U+8.2+$*.315,st=3.15-3.05*Ye((L-U-9)/6.4);y.box(I,st*.5-.32,L,2.35,st+.64,.365,Et($%3?14794641:16179121));for(let lt of[-1,1]){let ot=I+lt*1.2;y.box(ot,st+.098,L,.29,.36,.33,Et(11835002)),$%6===0&&(y.box(ot,st+.42,L,.43,1.13,.43,Et(12296581)),y.puff(ot,st+1.05,L,.26,.25,.28,Et(12949067),Et(16777151)))}}for(let $=0;$<16;$++){let L=U+15.8+$*.39;if(y.box(I,.009,L,3,.19,.382,Et($%2?11036740:13404232)),$%5===0)for(let st of[-1,1])y.box(I+st*1.34,-.13,L,.23,1.68,.24,Et(7291689))}}}if(h){y.puff(25,-2,-50,19,4.7,9,Et(3229269),Et(9681497),3,18,7);for(let N=0;N<5;N++){let Y=2.05-.23*N,$=Et(N%2?14891321:16773589);y.trunk(25,N*1.65+1,-50,0,1.68,0,Y,Y-.22,wn($,.6),$,14)}y.trunk(25,9.2,-50,0,.34,0,1.42,1.42,Et(2438993),Et(6316662),14),y.trunk(25,9.54,-50,0,1.25,0,.78,.78,Et(16222533),Et(16776389),14),y.trunk(25,10.79,-50,0,1.56,0,1.34,0,Et(9449775),Et(15554388),12);for(let N=0;N<14;N++)nt(25+c(-10,10),.79,-50+c(-3,3),c(2.1,4.2))}R.mesh(i).name="meadow",p.index.length&&p.mesh(i,{shadows:!0}),y.mesh(i,{shadows:!0}).name="masonry";let B=w.mesh(i,{shadows:!0});B.name="grove",ru(B,.23,!0);let H=S.index.length?S.mesh(i):null;return(I,U,N)=>{x.time.value=I,U?x.hull.value.set(U.position.x,U.position.z,U.rotation.y,N):x.hull.value.w=0,H&&(H.position.y=.055*de(1.25*I))}}var ou=new Map,_n=Math.PI,ch=2*_n,{cos:vo,sin:Fa}=Math,Ue=[-1,1],yo=16772553,ce=6567978,Hn=9720631,lh=4007472,Ps=12020536,Wn=16430914,Tn=3424346,hh=[12010537,14112306,14966580,14640955,13060395,13783092,15825990],au=[3360898,3889045,5270956,5334944,3559303],kp=[1591161,2315405,2125482,2979756,3040151],Un=[11180686,12825242,13417631,12102303,13681063],ln=[15326928,16379611,15787998,16181454,15129022],cu=[6656824,11257414,4618556,9549109],lu=[16773577,16743309,16759879,15948694,16760022];function L_(){let t=new Uint8Array(65536),e=37;for(let s=0;s<128;s++)for(let r=0;r<128;r++){e=e*16807%2147483647;let o=4*(r+s*128),a=232+6*Fa((r+3*vo(s*.19635))*.3927)+5*vo(s*.7854+r*.09817)+12*e/2147483647;t[o]=t[o+1]=t[o+2]=a,t[o+3]=255}let n=new Ss(t,128,128);return n.wrapS=n.wrapT=bs,n.magFilter=Sn,n.minFilter=ii,n.generateMipmaps=n.needsUpdate=!0,n}var D_=new Ne({vertexColors:!0,map:L_(),side:ae});function U_(i){let t=new ie;t.name=i;let e=193;function n(){return e=e*16807%2147483647,e/2147483647}let s=B=>B[Math.floor(n()*B.length)],r=new Map;function o(B){return r.has(B)||r.set(B,new Zt(Math.abs(B)).multiplyScalar(B<0?1.9:1)),r.get(B)}let a=[],c=[],l=[],h=[],u=new ne,f=(...B)=>new K(...B);function d(B,H,I,U,N,Y=1,$=0){let L=u;u=L.clone().multiply(new ne().makeTranslation(B,H,I)).multiply(new ne().makeRotationY(U)),$&&u.multiply(new ne().makeRotationZ($)),Y!==1&&u.scale(f(Y,Y,Y)),N(),u=L}function g(B,H,I,U,N,Y=1,$=1){let L=a.length/3,st=o(B),lt=f(...H),ot=lt.distanceTo(f(...I))*.65,ut=lt.distanceTo(f(...N||U))*.65;function St(vt,Dt,qt,Vt){lt.set(...vt).applyMatrix4(u),a.push(lt.x,lt.y,lt.z),c.push(st.r*Vt,st.g*Vt,st.b*Vt),h.push(Dt,qt)}St(H,0,0,Y),St(I,ot,0,Y),St(U,ot,ut,$),l.push(L,L+1,L+2),N&&(St(N,0,ut,$),l.push(L,L+2,L+3))}function x(B){let H=new se;H.setAttribute("position",new Yt(a,3)),H.setAttribute("color",new Yt(c,3)),H.setAttribute("uv",new Yt(h,2)),H.setIndex(l),H.computeVertexNormals();let I=new jt(H,D_);return I.name=B,I.castShadow=I.receiveShadow=!0,a=[],c=[],l=[],h=[],t.add(I),I}function p(B,H,I,U,N,Y,$,L=.85,st=1){let lt=H-N/2,ot=H+N/2,ut=I-Y/2,St=I+Y/2,vt=U+$/2,Dt=U-$/2;g(B,[lt,ut,vt],[ot,ut,vt],[ot,St,vt],[lt,St,vt],L,st),g(B,[ot,ut,Dt],[lt,ut,Dt],[lt,St,Dt],[ot,St,Dt],L,st),g(B,[ot,ut,vt],[ot,ut,Dt],[ot,St,Dt],[ot,St,vt],L,st),g(B,[lt,ut,Dt],[lt,ut,vt],[lt,St,vt],[lt,St,Dt],L,st),g(B,[lt,St,vt],[ot,St,vt],[ot,St,Dt],[lt,St,Dt]),g(B,[ot,ut,vt],[lt,ut,vt],[lt,ut,Dt],[ot,ut,Dt],.65,.65)}function m(B,H,I,U,N=U){let Y=f(...H),$=f(...I),L=$.clone().sub(Y),st=$.add(Y).multiplyScalar(.5),lt=new sn().setFromUnitVectors(f(0,1,0),L.clone().normalize()),ot=u;u=ot.clone().multiply(new ne().compose(st,lt,f(1,1,1))),p(B,0,0,0,U,L.length(),N),u=ot}function y(B,H,I,U,N,Y,$,L=12,st=.87,lt=1,ot=!0){let ut=(St,vt,Dt)=>[H+vt*Fa(ch*(St-.5)/L),Dt,U+vt*vo(ch*(St-.5)/L)];for(let St=0;St<L;St++){let vt=ut(St,N,I),Dt=ut(St+1,N,I),qt=ut(St+1,Y,I+$),Vt=ut(St,Y,I+$),q=Array.isArray(B)?s(B):B;g(q,vt,Dt,qt,Y?Vt:null,st,lt),ot&&(g(q,Dt,vt,[H,I,U]),Y&&g(q,Vt,qt,[H,I+$,U]))}}function R(B,H,I,U,N,Y=N,$=N){let L=[H-N,I,U],st=[H,I,U+$],lt=[H+N,I,U],ot=[H,I,U-$];for(let ut of Ue){let St=[H,I+ut*Y,U],vt=ut===1?1.2:.62;g(B,L,st,St,null,.93,vt),g(B,st,lt,St,null,.92,vt),g(B,lt,ot,St,null,.93,vt),g(B,ot,L,St,null,.9,vt)}}function w(B,H,I,U,N,Y,$=Un){for(let L=0;L<Y;L++){let st=U/Y;p(s($),B-U/2+st*(L+.5),H,I+n()*.015,st-.014,N-.014,.075,.75,1.05)}}function S(B,H,I,U,N=8){p(ce,B,H-.06,I,U,.16,.24),p(Ps,B,H,I,U+.05,.055,.265);let Y=s(lu);for(let $=0;$<N;$++){let L=B+($/(N-1)-.5)*U*.94,st=H+.05+.035*n(),lt=I+.03*n();R(s(cu),L,st,lt,.119,.087,.13),R($%3===0?s(lu):Y,L,st+.067,lt+.057,.055,.061,.052),$%3===1&&R(s(cu),L,st-.07,lt+.1,.046,.13,.06)}}function E(B,H,I,U=.57,N=.71,Y=!0){p(lh,B,H,I,U+.14,N+.14,.08),p(-16760145,B,H,I+.05,U,N,.035,1.15,.61);for(let $ of Ue)p(ce,B+$*(U/2+.028),H,I+.071,.08,N+.12,.09),p(Hn,B,H+$*(N/2+.047),I+.07,U+.21,.092,.14);p(ce,B,H,I+.087,.035,N,.06),p(ce,B,H+.03,I+.09,U,.036,.06),Y&&S(B,H-N/2-.07,I+.18,U+.17)}function C(B,H,I,U,N,Y,$=11){for(let L=0;L<$;L++){let st=L*_n/$,lt=(L+1)*_n/$,ot=(ut,St)=>[H+St*vo(ut),I+St*Fa(ut),U];g(Array.isArray(B)?s(B):B,ot(st,N),ot(st,Y),ot(lt,Y),ot(lt,N),.8,1)}}function P(B,H,I,U,N,Y){p(B,H,I+Y/2,U,N*2,Y,.04);for(let $=0;$<10;$++){let L=st=>[H+N*vo(st*_n/10),I+Y+N*Fa(st*_n/10),U+.02];g(B,[H,I+Y,U+.02],L($),L($+1))}}function _(B,H){p(s(Un),B,.06,H+.17,1.08,.12,.45),p(s(Un),B,.139,H+.11,.93,.062,.33),P(lh,B,.15,H+.025,.454,1.02-.15);for(let U=-3;U<=3;U++){let N=.106*U,Y=1.02-.17+Math.sqrt(.367**2-N**2);p([Ps,Hn,10771251,12810045][U+3&3],B+N,.17+Y/2,H+.07,.099,Y,.042)}for(let U of Ue)p(ce,B+U*.419,.594,H+.089,.099,.85,.113);C(ce,B,1.02,H+.148,.37,.47),C(Hn,B,1.02,H+.15,.465,.51);for(let U of[.46,.88])p(Tn,B-.23,U,H+.107,.25,.044,.039),R(Tn,B-.09,U,H+.11,.06,.045,.016);p(lh,B+.245,.65,H+.117,.081,.162,.04),R(Wn,B+.245,.681,H+.169,.064)}function v(B,H,I){p(Tn,B,H+.17,I+.089,.048,.041,.24),p(-16757810,B,H,I+.17,.123,.18,.13),y(Tn,B,H+.09,I+.17,.138,.032,.092,6),y(Tn,B,H-.134,I+.17,.046,.11,.046,6),R(Wn,B,H-.16,I+.17,.034,.06)}function b(B,H){y(11424566,B,0,H,.154,.216,.29,8),y(15305554,B,.244,H,.232,.232,.073,8);for(let I=0;I<25;I++){let U=I*.85,N=I<4?.134:.06,Y=B+vo(U)*N,$=.317+I*.061,L=H+Fa(U)*N;R(s(cu),Y,$,L,.08+n()*.061,.115,.083),I%4===1&&R(s(lu),Y+.05,$+.026,L+.074,.059,.064,.06)}}function M(B,H,I,U=.46){p(9537159,B,I-1.025,H,U,2.05,U);for(let N=0;N<7;N++){let Y=I-.1-N*.165;p(s(Un),B,Y,H,U+.019,.149,U+.021),p(s(Un),B+(N%2?1:-1)*U*.213,Y,H+U*.5,U*.55,.145,.05)}p(Hn,B,I-.01,H,U+.1,.073,U+.1),p(Un[2],B,I+.05,H,U+.13,.086,U+.13),p(lh,B,I+.097,H,U*.82,.018,U*.82)}function D(B,H,I,U,N,Y,$,L=8){let st=Math.max(3,Math.round(U/.311)),lt=$;for(let ot of Ue){let ut=B-U/2,St=B+U/2,vt=I+ot*N/2;g(ce,[ut,H,vt],[St,H,vt],[St,H+Y,I],[ut,H+Y,I]),p(ce,B,H-.02,vt,U+.06,.115,.128),p(lt[2],B,H+.046,vt,U+.099,.047,.153);for(let Dt=0;Dt<L;Dt++){let qt=Dt/L,Vt=(Dt+1)/L,q=I+(1-qt)*ot*N/2,z=H+qt*Y,pt=H+Vt*Y,X=I+(1-Vt)*ot*N/2,ht=Dt%2*.5;for(let et=0;et<st+ht;et++){let gt=Math.max(ut,ut+(et-ht)*U/st)+.004,Mt=Math.min(St,ut+(et+1-ht)*U/st)-.004,Rt=s(lt),Lt=[gt,z+.061,q],wt=[Mt,z+.061,q];g(Rt,Lt,wt,[Mt,pt+.025,X],[gt,pt+.025,X],1.24,.68),g(Rt,[gt,z+.019,q],[Mt,z+.019,q],wt,Lt,.48,.64)}}for(let Dt of Ue){let qt=B+Dt*(U*.5+.021);m(ce,[qt,H-.03,vt],[qt,H+Y-.018,I],.14),m(lt[2],[qt,H+.038,vt],[qt,H+Y+.038,I],.093)}}for(let ot=0;ot<st;ot++)p(s(lt),B-U/2+(ot+.5)*U/st,H+Y+.061,I,U/st-.006,.117,.18)}function O(B,H,I,U,N,Y,$=yo){for(let L of Ue)g($,[B-U/2,H,I+L*N/2],[B+U/2,H,I+L*N/2],[B,H+Y,I+L*N/2],null,.96,.68);g($,[B-U/2,H,I-N/2],[B+U/2,H,I-N/2],[B+U/2,H,I+N/2],[B-U/2,H,I+N/2])}function A(B,H,I,U,N,Y){d(B,H,I,0,()=>{p(yo,0,-.34,-.365,U,.68,.73),O(0,0,-.365,U,.73,N);for(let $ of Ue)p(ce,$*U*.467,-.329,.022,.078,.69,.099),m(ce,[$*U/2,-.035,.055],[0,N-.072,.055],.094);p(ce,0,.14,.029,.07,.32,.096),p(ce,0,-.014,.03,U,.078,.105),E(0,-.328,.032,U*.56,.419,U>1),d(0,0,-.286,_n/2,()=>D(0,-.055,0,1.03,U+.18,N+.119,Y,4))})}function T(B){p(yo,0,1.86/2,0,3.74,1.86,2.51,.79,.99),p(ce,0,.215,0,3.74+.069,.43,2.51+.069);for(let Y of Ue)d(0,0,Y*2.51/2,Y>0?0:_n,()=>{for(let $=0;$<2;$++)w(0,.107+$*.207,.029,3.74,.206,10+$);p(Hn,0,.441,.056,3.74,.067,.088);for(let $ of[-1.78,-.62,.62,1.78]){p(ce,$,1.153,.043,.114,1.51,.113);let L=$<0?1:-1;m(ce,[$,1.42,.05],[$+L*.363,1.774,.05],.081)}for(let $ of Ue)E($*1.163,1.066,.031,.6,.715);if(Y>0){_(0,.071);for(let $ of Ue)v($*.621,1.235,.123);for(let $ of Ue)m(ce,[$*.55,1.437,.1],[$*.55,1.68,.41],.065);for(let $=-3;$<=3;$++){let L=$*.224;g(s(B),[L-.111,1.641,.599],[L+.111,1.641,.599],[L+.111,1.827,.09],[L-.111,1.827,.09])}p(ce,0,1.62,.57,1.58,.09,.085)}else E(0,1.058,.03,.58,.64,!1)}),d(Y*3.74/2,0,0,Y*_n/2,()=>{O(0,1.86-.019,-.04,2.51,.074,1.52);for(let $=0;$<2;$++)w(0,.109+$*.208,.03,2.51,.206,6+$);p(Hn,0,.446,.056,2.51,.068,.089),p(ce,0,1.86-.071,.02,2.51,.143,.115);for(let $ of Ue)p(ce,$*1.177,1.13,.029,.114,1.473,.113),m(ce,[$*1.12,1.78,.045],[$*.534,2.44,.045],.089),E($*.568,1.093,.031,.534,.637),p(Hn,$*.77,2.061,.028,.082,.36,.09);p(ce,0,1.161,.039,.101,1.448,.088),E(0,2.208,.047,.477,.529,!1)});D(0,1.86,0,3.74+.47,2.51+.513,1.52,B),A(0,2.596,1.409,1.23,.67,B),b(-1.73,1.448),b(1.739,1.463),M(1.166,-.319,3.86)}function F(){p(yo,0,.93,-.31,3.49,1.86,2.24),p(Un[1],0,.188,-.31,3.49+.07,.376,2.24+.07);for(let I of Ue){d(I*3.49/2,0,-.31,I*_n/2,()=>{O(0,1.84,-.01,2.24,.015,1.39),E(0,2.17,.02,.44,.48,!1),E(0,1.028,.03,.69,.68,!1),p(ce,0,1.784,.05,2.24,.146,.127),w(0,.223,.043,2.24,.29,6)});for(let U of[.809,-1.435])p(ce,I*1.699,1.131,U,.157,1.531,.126)}p(ce,0,1.146,.809,.125,1.579,.132),D(0,1.86,-.31,3.49+.6,2.24+.43,1.396,au),A(-.846,2.543,.881,.852,.479,au),M(.897,.232,4.045,.58),_(-.843,.856),v(-.264,1.222,.919);for(let I of[.095,1.817])p(ce,I,.838,1.647,.134,1.676,.141),p(Un[0],I,.138,1.647,.19,.277,.202),m(ce,[I,1.255,1.65],[I,1.819,1.166],.103);p(ce,.931,1.595,1.675,2.018,.111,.121);for(let I=0;I<9;I++){let U=-.116+I*.235;g(s(au),[U,1.618,1.795],[U+.234,1.618,1.795],[U+.234,1.992,.757],[U,1.992,.757],1.2,.8)}p(7894138,.948,.77,.932,1.172,1.54,.514);for(let I=0;I<5;I++)w(.948,.143+.287*I,1.207,1.168,.277,3+I%2);P(4335158,.948,.248,1.269,.455,.452),P(-16337690,.948,.269,1.286,.34,.284),C(Un,.948,.692,1.299,.421,.55,8);for(let I=0;I<7;I++)R(-16751882,.641+I*.106,.49,1.364,.111,.193+n()*.236,.083);p(Tn,.928,.277,1.398,1.08,.142,.433),y(Hn,.387,0,1.765,.209,.172,.349,8),p(Tn,.387,.426,1.764,.216,.171,.246),p(5466245,.387,.554,1.764,.472,.113,.282),R(7835822,.639,.554,1.764,.194,.059,.117),m(ce,[-1.69,1.652,.825],[-1.69,1.652,1.635],.071),p(Ps,-1.69,1.309,1.483,.598,.44,.093),p(Tn,-1.69,1.278,1.543,.183,.171,.059),p(Tn,-1.69,1.401,1.543,.357,.086,.059),R(Tn,-1.514,1.401,1.545,.103,.041,.022),p(Tn,-1.69,1.203,1.543,.259,.057,.06),p(Tn,-1.69,1.554,1.483,.044,.184,.047)}function k(){p(yo,0,.924,-.51,3.476,1.848,1.768),D(0,1.861,-.51,3.965,2.186,1.183,hh,6),A(0,2.401,.506,.84,.449,hh);for(let I of Ue)d(I*1.738,0,-.51,I*_n/2,()=>{O(0,1.833,-.021,1.768,.04,1.18),E(0,1.025,.031,.64,.742);for(let U of[-.833,.833])p(ce,U,.926,.018,.116,1.85,.108)}),p(ce,I*1.63,.762,1.46,.099,1.524,.102),m(ce,[I*1.63,1.186,1.458],[I*1.63,1.568,.83],.076);for(let I of[-1.034,0,1.034])E(I,1.072,.392,.528,.655,!1);p(ce,0,1.483,1.59,3.61,.111,.119);let B=14368307,H=16773063;for(let I=0;I<11;I++){let U=I%2?H:B,N=-1.909+I*.347,Y=N+.347,$=[[2.083,.309],[1.853,.564],[1.689,.937],[1.593,1.321],[1.563,1.716],[1.426,1.745]];for(let L=0;L<$.length-1;L++){let[st,lt]=$[L],[ot,ut]=$[L+1];g(U,[N,ot,ut],[Y,ot,ut],[Y,st,lt],[N,st,lt],1,.95)}g(U,[N+.078,1.338,1.743],[Y-.078,1.338,1.743],[Y,1.426,1.745],[N,1.426,1.745])}p(ce,0,.323,1.226,3.178,.646,.661);for(let I=0;I<5;I++){let U=(I-2)*.617;p(Ps,U,.706,1.249,.6,.16,.656);for(let N=0;N<3;N++)p(N%2?Hn:Ps,U,.13+N*.17,1.558,.58,.149,.088);for(let N of Ue)p(ce,U+N*.257,.382,1.615,.06,.649,.054);for(let N=0;N<9;N++){let Y=[16747046,14955558,9029701,9843313,16764462][I],$=U+(N%3-1)*.178,L=1.249+(Math.floor(N/3)-1)*.165;R(Y,$,.816+n()*.061,L,.102,.102,.112)}}for(let I of Ue)S(I*1.712,.396,1.724,.571,7)}function G(B,H,I,U,N,Y){y(ce,0,B-.068,0,H,H,.095,Y);for(let $=0;$<N;$++){let L=H*(1-$/N),st=H*(1-($+1)/N);y(U,0,B+$*I/N,0,L,st*.957,I/N,Y,1.13,.744,!1)}y(Wn,0,B+I-.19,0,.118,.022,.443,7),R(Wn,0,B+I+.085,0,.115,.136,.115)}function Z(){y(Un,0,0,0,1.356,1.315,.386,16),y(yo,0,.359,0,1.296,.92,3.723,16,.88,1.109),y(Hn,0,.366,0,1.326,1.318,.093,16),y(ce,0,3.9,0,1.043,1.063,.163,16);for(let B=0;B<16;B++)d(0,0,0,B*ch/16,()=>{B===0&&_(0,1.261),B%4===2&&E(0,1.073,1.17,.433,.61),B%2===0&&E(0,3.206,1.017,.305,.623,!1),m(ce,[0,1.434,1.167],[0,2.032,1.605],.09),p(ce,0,2.323,1.6,.085,.625,.08),m(Hn,[0,2.626,1.601],[.613,2.626,1.481],.075),m(Hn,[0,2.294,1.601],[.613,2.294,1.481],.047)});y(Ps,0,2.007,0,1.683,1.683,.115,16),v(.54,1.23,1.202),G(4,1.29,1.254,hh,6,16),x("tower");for(let B=0;B<4;B++)d(0,0,0,0,()=>{p(ce,0,1.178,0,.103,2.362,.107),p(Hn,.493,1.484,0,.066,1.749,.073),p(16770993,.254,1.488,-.012,.482,1.729,.039);for(let H=0;H<6;H++)p(Ps,.251,.642+H*.335,.031,.581,.04,.059);for(let H of[.744,2.211])p(14378049,.246,H,.02,.428,.085,.018)},1,B*_n/2+_n/4);p(ce,0,0,-.387,.216,.208,.795),R(Ps,0,0,.048,.277,.277,.167),R(Wn,0,0,.21,.117,.117,.103),x("sails").position.set(0,3.584,1.844)}function j(B,H,I,U,N){let Y=B-U/2,$=B+U/2,L=H-N,st=L+U*.39;p(Wn,B,H,I,U+.28,.066,.074),g(2186410,[Y,st,I],[$,st,I],[$,H,I],[Y,H,I],.72,1.2),g(2186410,[Y,st,I],[$,st,I],[B,L,I]);for(let lt of Ue){let ot=B+lt*U*.453;m(Wn,[ot,H,I+.02],[ot,st,I+.02],.038),m(Wn,[ot,st,I+.02],[B,L+.068,I+.02],.038)}R(Wn,B,H-N*.424,I+.076,U*.154,U*.442,.064),R(16766066,B,H-N*.424,I+.108,U*.321,U*.112,.072)}function mt(B,H,I,U,N=0){d(B,0,H,N,()=>{p(ln[0],0,U/2,0,I,U,.749,.58,1.088),p(10655636,0,.285,0,I,.57,.9),p(ln[2],0,U-.225,0,I,.179,.97),p(10984594,0,U-.367,0,I,.103,.946);let Y=Math.ceil(I/.674);for(let $=0;$<Y;$++){let L=($+.5-Y*.5)*I/Y;p(s(ln),L,U+.185,0,.36,.429,.676),$%2&&p(Tn,L,U-.871,.378,.079,.415,.04)}for(let $ of Ue){let L=$*I*.264;p(ln[2],L,U*.418,.41,.306,U*.835,.332),p(ln[0],L,U*.783,.428,.407,.174,.381)}})}function tt(B,H,I,U,N,Y,$=!1){d(B,I,H,0,()=>{let L=U<.75?10:14;y(ln,0,0,0,U,U,N,L,.7,1.139),y(Un,0,0,0,U*1.083,U*1.053,N*.133,L),y(12035223,0,N*.438,0,U*1.04,U*1.04,N*.019,L),y(ln[1],0,N*.766,0,U,U*1.124,N*.056,L),y(ln,0,N*.822,0,U*1.123,U*1.123,N*.178,L),y(Un[0],0,N*.815,0,U*1.128,U*1.128,.081,L);for(let st=0;st<L;st+=2)d(0,0,0,st*ch/L,()=>{P(Tn,0,N*.857,U*1.112,U*.116,N*.08),P(3559545,0,N*.53,U*.99,U*.092,N*.115),p(ln[2],0,N*.523,U,.28*U,.064,.121)});if(G(N,U*1.35,Y,kp,5,L),$){let st=N+Y+.58;y(Wn,0,st-.524,0,.038,.038,.787,6),R(Wn,0,st+.278,0,.082,.145,.082),g(2256830,[0,st-.21,0],[.65,st-.296,.11],[.65,st+.124,.11],[0,st+.174,0]),g(2855381,[.65,st-.296,.11],[1.337,st-.163,0],[1.337,st+.176,0],[.65,st+.124,.11]),R(Wn,.337,st-.089,.117,.148,.155,.039)}})}function nt(B,H,I,U,N,Y,$){d(B,H,I,0,()=>{p(ln[1],0,Y*.5,0,U,Y,N,.68,1.12),p(ln[0],0,Y-.219,0,U+.326,.286,N+.326),p(11509913,0,Y-.454,0,U+.23,.097,N+.23);for(let L of Ue)d(0,0,L*N*.5,L===1?0:_n,()=>{let st=Math.floor(U/.752);for(let lt=0;lt<st;lt++){let ot=(lt+.5-st*.5)*U/st;P(3164279,ot,Y-1.719,.031,.153,.731),p(ln[2],ot,Y-1.757,.068,.438,.092,.165),p(-16760393,ot,Y-1.486,.055,.076,.335,.018)}}),d(L*U*.5,0,0,L*_n/2,()=>{O(0,Y-.026,-.063,N,.124,$,ln[0]);for(let st of[-.8,0,.8])P(3164279,st,Y-1.688,.03,.15,.713)});D(0,Y,0,U+.473,N+.472,$,kp,5)})}function at(){p(11641748,0,.123,0,17.928,.246,9.324),mt(0,-4.396,17.367,3.073,_n);for(let B of Ue)mt(B*8.634,0,8.792,2.847,B*_n/2),mt(B*5.282,4.396,6.892,2.978),tt(B*8.628,4.396,0,1.078,4.173,2.529),tt(B*8.628,-4.396,0,.855,4.834,2.357),tt(B*5.84,-2.754,0,1.165,5.859,3.127,!0),tt(B*3.089,2.835,0,.809,4.764,2.18),tt(B*1.917,4.63,0,.871,4.211,2.664),j(B*1.917,3.352,5.563,.882,2.681),j(B*6.825,2.431,5.011,.673,1.934);nt(0,0,-.332,10.734,3.992,4.441,1.847),nt(0,1.681,-1.641,5.598,3.412,5.172,1.94),tt(0,-2.618,5.451,1.244,3.61,3.146,!0);for(let B of Ue)tt(B*2.634,-.443,3.981,.779,3.48,2.732);p(ln[2],0,1.891,4.507,3.879,3.782,1.356),p(ln[1],0,3.687,4.569,3.69,.211,1.46);for(let B=-3;B<=3;B++)p(ln[1],B*.548,3.977,4.569,.327,.398,1.283);P(2432820,0,.046,5.223,1.049,1.49),C(Un,0,1.536,5.257,1.026,1.298,13),C(ln,0,1.536,5.267,1.293,1.374,13);for(let B of Ue)p(Un[2],B*1.167,.769,5.253,.264,1.538,.179);for(let B=-5;B<=5;B++){let H=B*.181,I=1.53+Math.sqrt(1.016-H*H);p(8605762,H,I*.5,5.262,.162,I,.026)}for(let B of[.61,1.535])p(Tn,0,B,5.299,2.058,.117,.061);R(Wn,0,3.152,5.257,.264,.326,.131),R(4486580,0,3.152,5.368,.143,.194,.072)}switch(i){case"mill":Z();break;case"market":k();break;case"smith":F();break;case"castle":at();break;default:T(hh)}return l.length&&x("architecture"),t}function Ba(i="cottage"){return ou.has(i)||ou.set(i,U_(i)),ou.get(i).clone()}var{sin:Bi,cos:os,PI:Mo}=Math,Oi=(i,t,e)=>new K(i,t,e),as=Mo*2,N_=i=>Math.min(1,Math.max(0,i));function cs(i,t,e){let n=N_((e-i)/(t-i));return n*n*(3-2*n)}var Xn=16103238,Oa=16772249,hr=11033639,Vp=12216874,hu=6631708,fh=4342875,uh=8623023,fu=15463935;function Gp(i,{joint:t,wire:e,oval:n,add:s,surface:r,loft:o}){let a={};function c(G){let Z=t(null,0,0,0,"tool-"+G);return a[G]=Z.node,Z.node.visible=!1,Z.node.rotation.order="YXZ",Z}function l(G,Z,j,mt,tt,nt=tt){s(G,new we(nt,tt,mt,14),Z,[0,0,j],[Mo/2,0,0])}let h=c("rod");l(h,hu,.018,.53,.039),l(h,hr,-.254,.036,.05);for(let G=0;G<10;G++)l(h,G%2?12219197:Xn,-.214+.039*G,.015,.042);n(h,fh,0,-.096,.103,.063,.105,.105);for(let G of[-1,1])s(h,new gn(.085,.014,6,22),Xn,[G*.056,-.096,.103],[0,Mo/2,0]),n(h,hr,G*.064,-.096,.103,.018,.038,.038);let u=G=>-.23*Math.pow(G/2.59,3);for(let G=0;G<12;G++){let Z=.25+.195*G,j=Z+.195;e(h,G%3===2?9584422:Vp,[[0,u(Z),Z],[0,u(j),j]],.033-G*.00185,2),G%3===2&&(e(h,Xn,[[0,u(j-.05),j-.05],[0,u(j),j]],.039-G*.00185,2),s(h,new gn(.028,.008,5,10),Oa,[0,u(j)-.04,j]))}function f(G,Z){let j=c(G);l(j,Vp,Z*.5-.113,Z+.226,.037,.029),l(j,hu,-.036,.29,.042);for(let mt=0;mt<6;mt++)l(j,9454626,-.157+mt*.048,.033,.043);return l(j,Xn,-.19,.033,.047),l(j,hr,.114,.028,.045),l(j,Xn,.133,.012,.046),e(j,14916163,[[.034,.012,.14],[.031,.011,Z-.108]],.0038,2),l(j,fh,Z-.065,.177,.062,.076),l(j,hr,Z-.165,.034,.066),l(j,Xn,Z-.148,.012,.068),l(j,uh,Z+.044,.06,.077,.064),j}for(let G of["hoe","wood"]){let mt=function(tt,nt){let at=nt*nt,B=-.012-nt*.329+(Z?0:.09*at*tt*tt),H=.067+.152*nt,I=.048*(1-nt)+.005;return Z?[H,.024*nt,.014-.026*nt,I,B]:[I,0,0,H,B]},Z=G==="hoe",j=f(G,1.095);for(let tt of[-1,1])for(let[nt,at,B]of[[0,.22,fh],[.22,.81,uh],[.81,1,fu]])r(j,10,3,(H,I)=>{let U=2*H-1,N=nt+(at-nt)*I,[Y,$,L,st,lt]=mt(U,N),ot=Z?U*Y:tt*Y,ut=Z?tt*st:U*st;return[ot+$,lt,1.095+ut+L,B,.77+.19*N+.13*os(U*3.6)]},!1),r(j,1,4,(H,I)=>{let U=nt+(at-nt)*I,[N,Y,$,L,st]=mt(tt,U);return[(Z?tt:2*H-1)*N+Y,st,1.095+(Z?2*H-1:tt)*L+$,B,.58]},!1);for(let tt of[-1,1])n(j,Xn,.073*tt,0,1.089,.009,.022,.021,void 0,8)}let d=f("stone",1.055);for(let G of[-1,1]){for(let[Z,j,mt]of[[0,.28,fh],[.28,.75,uh],[.75,1,fu]])r(d,10,6,(tt,nt)=>{let at=Z+(j-Z)*nt,B=.072*(1-at**1.48)+.003;return[B*os(as*tt),G*.396*at,1.055+B*1.36*Bi(as*tt)-.192*at*at,mt,.85+.14*os(as*tt)]});n(d,Xn,.075*G,0,1.05,.011,.025,.025,void 0,8)}let g=f("harvest",.51);for(let G of[-1,1])for(let[Z,j,mt]of[[0,.66,uh],[.66,1,fu]])r(g,26,2,(tt,nt)=>{let at=tt*3.65,B=.104*(1-tt*tt),H=.317-B*(Z+(j-Z)*nt);return[H*os(at)-.26,.016*G*(1-tt)*(1-.7*nt),.548+Bi(at)*H,mt,.88+.12*Bi(tt*11)]},!1);let x=c("seeds");o(x,15582073,[[-.26,.01,.01],[-.246,.124,.093],[-.188,.147,.109],[-.09,.134,.092],[-.016,.068,.063],[.04,.091,.076],[.057,.04,.049]]),n(x,10444080,0,.045,0,.082,.015,.067);for(let G=0;G<8;G++)n(x,Xn,.061*Bi(G*2.4),.056,.042*os(G*2.4),.02,.017,.016,void 0,7);for(let G of[-1,1])n(x,6459450,.037*G,-.139,.102,.048,.024,.014,[0,0,G*.58],10),n(x,9650721,.043*G,-.015,.068,.053,.018,.013,[0,0,G*.37],8);e(x,4292675,[[0,-.202,.11],[0,-.15,.108]],.007,2),e(x,9650721,Array.from({length:17},(G,Z)=>[.076*os(Z*Mo/8),-.016,.071*Bi(Z*Mo/8)]),.014,16);let p=Oi(0,-.058,.595);for(let[G,Z]of[4234168,1476469,2707359].entries()){let j=c("water"+G);o(j,Z,[[-.476,.017,.017],[-.463,.214,.216],[-.439,.233,.235],[-.356,.218,.222],[-.186,.188,.189],[-.162,.174,.178],[-.153,.159,.161]],24);for(let[tt,nt]of[[-.445,.234],[-.182,.194]]){o(j,Xn,[[tt-.022,nt,nt],[tt-.013,nt+.008,nt+.008],[tt+.014,nt+.007,nt+.007],[tt+.022,nt,nt]]);for(let at=0;at<10;at++)n(j,Oa,nt*1.035*Bi(as*at/10),tt,nt*1.035*os(as*at/10),.012,.012,.012,void 0,7)}n(j,1260383,0,-.155,0,.166,.021,.166),n(j,5630956,0,-.149,0,.148,.021,.147),e(j,Xn,[[0,-.19,-.157],[0,-.047,-.122],[0,0,0],[0,-.047,.122],[0,-.19,.157]],.024,16),e(j,hu,[[0,-.018,-.076],[0,.001,0],[0,-.018,.076]],.026,7),e(j,Z,[[0,-.216,-.18],[0,-.214,-.336],[0,-.354,-.311],[0,-.394,-.218]],.026,12),r(j,14,6,(tt,nt)=>{let at=as*tt,B=.087-nt*.049;return[B*os(at),-.373+.308*nt+.81*B*Bi(at),.148+.446*nt-.588*B*Bi(at),Z]});let mt=(tt,nt,at,B)=>s(j,new we(nt,nt*.87,at,16),tt,[0,p.y+.591*B,p.z+.807*B],[.938,0,0]);mt(hr,.064,.095,-.039),mt(Xn,.113,.052,-.006),mt(Oa,.094,.011,.022);for(let tt=0;tt<9;tt++){let nt=tt===8?0:.063;n(j,hr,nt*os(as*tt/8),p.y+.02+.807*nt*Bi(as*tt/8),p.z+.026-.591*nt*Bi(as*tt/8),.012,.012,.011,void 0,7)}for(let tt of[-1,1]){n(j,hr,.207*tt,-.311,0,.029,.102,.093),n(j,1130843,.228*tt,-.311,0,.016,.086,.076);for(let nt=0;nt<4;nt++)n(j,Xn,.245*tt,-.311,0,.014,.097,nt%2?.011:.022,[nt*Mo/4,0,0],9);n(j,G===0?Oa:G===1?6488024:15768019,.26*tt,-.311,0,.009,.023,.023,void 0,8);for(let nt=0;nt<G;nt++)for(let at of[-1,1])n(j,Oa,.194*tt,-.3-nt*.047,.102*at,.012,.026,.012,[at*.36,0,0],7)}}let m=Oi(),y=Oi(),R=Oi(),w=Oi(),S=Oi();function E({arm:G,forearm:Z,hx:j},mt){let tt=Z.node,nt=G.node,at=Math.sign(j),B=nt.position,H=w.set(j-at*.238,-.155,.033),I=tt.position.length(),U=H.length();m.subVectors(mt,B);let N=Math.min(I+U-.001,m.length());m.normalize();let Y=(I*I-U*U+N*N)/(2*N);y.set(at*.85,-1,-.64),y.addScaledVector(m,-y.dot(m)).normalize(),R.copy(m).multiplyScalar(Y).addScaledVector(y,Math.sqrt(Math.max(0,I*I-Y*Y))),nt.quaternion.setFromUnitVectors(S.copy(tt.position).normalize(),R.clone().normalize()),S.subVectors(mt,B).sub(R).normalize(),S.applyQuaternion(nt.quaternion.clone().invert()),tt.quaternion.setFromUnitVectors(H.normalize(),S)}let C=null,P=!1;function _(G){return P?C.localToWorld(G.copy(p)):null}let v=Oi(),b=Oi(),M=Oi(),D=Oi();function O(G){if(C&&(C.visible=!1),P=!1,!G)return null;let{kind:Z,progress:j}=G;if(C=a[Z==="water"?"water"+(G.tier||0):Z],!C)return null;C.visible=!0,P=Z==="water";let mt=cs(0,.19,j)*(1-cs(.78,1,j)),tt=cs(.23,.54,j)*(1-cs(.59,.94,j)),nt=cs(.02,.235,j)*(1-cs(.23,.54,j)),at=cs(.08,.31,j)*(1-cs(.74,.94,j)),B=Z==="harvest",H=Z==="seeds",I=cs(.23,.72,j),U=P?at*.25:H?tt*.52:tt,N=P?-.14*at:H?.31*nt-.32*tt:B?(.4-.76*I)*mt:.19*nt-.16*tt;return{weight:U,twist:N,windup:nt,ready:mt,impact:tt,pour:at,arc:I,scatter:H,reap:B}}function A(G,Z){if(!Z)return;let{weight:j,windup:mt,ready:tt,impact:nt,pour:at,arc:B,scatter:H,reap:I}=Z,U=i.node;if(P)C.rotation.set(.05+1.04*at,-.24*at,0,"YXZ"),M.set(.305,.106+.092*at,.146+.127*at),b.set(-.29-.14*at,-.057+.089*at,.085-.13*at),v.copy(M);else if(H)C.rotation.set(-.11,-.05,.07,"YXZ"),b.set(-.285,.13,.229),M.set(.139+.205*B,.086+.098*mt,.177+.148*nt),v.copy(b);else if(I)C.rotation.set(.12+.39*nt,(.87-1.41*B)*tt,.09,"YXZ"),M.set(.28-.236*B,.077-.05*nt,.152+.115*tt),b.set(-.269-.19*nt,-.04+.141*nt,.096-.153*nt),v.copy(M);else{let N=C===a.hoe,Y=C===a.stone,$=N?.417:Y?-.105:-.021;C.rotation.set(-.05-.98*mt+($+.05)*nt,.12+.37*mt-.2*nt,.05-.13*nt,"YXZ"),v.set(.03+.07*mt,.093+.17*mt+.008*nt,.235+.014*mt),D.set(0,0,1).applyQuaternion(C.quaternion).applyQuaternion(U.quaternion.clone().invert()),b.copy(v).addScaledVector(D,-.054),M.copy(v).addScaledVector(D,.059)}E(G[0],b),E(G[1],M),U.updateMatrix(),U.parent.updateMatrix(),C.position.copy(v).applyMatrix4(U.matrix).applyMatrix4(U.parent.matrix),C.scale.setScalar(.09+.91*(.91*tt+.09))}function T(G,Z){let j=i.node;h.node.visible=!0,C=h.node,C.rotation.set(-Z.pitch,.07+.28*Z.wind,0,"YXZ"),v.set(.016+.12*Z.wind,.14+.137*Z.wind+.091*Z.back,.221-.017*Z.wind),D.set(0,0,1).applyQuaternion(C.quaternion).applyQuaternion(j.quaternion.clone().invert()),E(G[0],b.copy(v).addScaledVector(D,-.064)),E(G[1],M.copy(v).addScaledVector(D,.07)),j.updateMatrix(),j.parent.updateMatrix(),C.position.copy(v).applyMatrix4(j.matrix).applyMatrix4(j.parent.matrix)}let F=G=>h.node.localToWorld(G.set(0,u(2.59)-.04,2.59));function k(G,Z){for(let j=0;j<2;j++)E(G[j],i.node.worldToLocal(v.copy(Z[j])))}return{prepare:O,grip:A,spout:_,cast:T,tip:F,row:k}}function Hp(i){let t=document.createElement("canvas");t.width=1536,t.height=512;let e=t.getContext("2d");e.translate(768,256),e.scale(1536/(Math.PI*2*325),512/640),e.lineCap=e.lineJoin="round";function n(c,l,h,u){let f=new Path2D(c);l&&(e.fillStyle=l,e.fill(f)),h&&(e.strokeStyle=h,e.lineWidth=u,e.stroke(f))}function s(c,l,h,u,f,d=0){e.beginPath(),e.ellipse(c,l,h,u,d,0,Math.PI*2),e.fillStyle=f,e.fill()}function r(c,l,...h){let u=e.createLinearGradient(0,c,0,l);return h.forEach((f,d)=>u.addColorStop(d/(h.length-1),f)),u}function o(c,l,h,u,f){e.save(),e.translate(c,l),e.scale(h,u);let d=e.createRadialGradient(0,0,0,0,0,1);d.addColorStop(0,f),d.addColorStop(1,"rgba(255,130,90,0)"),s(0,0,1,1,d),e.restore()}e.fillStyle=r(-180,315,"#e38d6b","#ffdec1","#ffe3c5","#ffcaab"),e.fillRect(-1100,-325,2200,650);for(let c of[-1,1]){e.save(),e.scale(c,1),o(174,121,102,61,"#ff8968bb");for(let l=0;l<4;l++)n("M"+(148+l*15)+" 119l-8 15",null,"#ef825b99",3.5);if(n("M47 -41Q110 -89 188 -46Q124 -72 47 -34Z","#763d2b"),i)n("M42 75Q106 106 201 57L189 74L209 70Q123 124 42 75Z","#3f2022");else{let l="M43 76C44 -4 134 -34 187 22Q212 58 189 92Q126 128 53 94Z";n(l,r(4,44,"#d8b9bd","#fffefa")),e.save(),e.clip(new Path2D(l)),s(116,52,55.5,66,"#291b26"),s(116,52,49,61,r(4,102,"#151729","#10473e","#48ba6b","#dded78")),s(116,47,26,39,"#102129"),n("M80 76Q115 102 152 72Q116 124 80 76Z","#cfff9a"),s(115,92,8,6,"#fff8bc"),s(146,64,6,8,"#a1faff"),s(92,29,15.5,17.5,"#fff"),s(110,15,5,6,"#fff"),s(139,83,7,8,"#fff"),e.restore(),n("M42 75C40 0 123 -51 187 6L206 -1L197 13L216 11L198 29L203 59C186 -10 80 -16 42 75Z","#351b22"),n("M190 90Q178 101 160 104",null,"#704134",4),n("M66 6Q88 -21 135 -23",null,"#bc7254",3)}e.restore()}o(0,120,28,21,"#ed885c9e"),s(-3,115,4,5,"#fff9eb"),n("M-39 178Q0 201 39 178",null,"#8e4438",5),n("M-9 201Q0 204 9 201",null,"#fffcde",4);let a=new mn(t);return a.colorSpace=xe,a}function Wp(){let{sin:i,cos:t,PI:e,pow:n,exp:s}=Math,r=e*2,o=(...X)=>new K(...X),a=16762188,c=16770976,l=12282661,h=554343,u=477508,f=1679991,d=16774358,g=16769199,x=16764586,p=16774623,m=15260098,y=8929578,R=4989983,w=9257768,S=new ie;S.name="\u827E\u7433";let E=[];function C(X,ht,et,gt,Mt){let Rt=new ie;Rt.name=Mt;let Lt=o(ht,et,gt);Rt.position.copy(Lt).sub(X?.pivot||o()),(X?.node||S).add(Rt);let wt={node:Rt,pivot:Lt,pos:[],norm:[],colors:[],idx:[]};return E.push(wt),wt}let P=C(null,0,.736,0,"pelvis"),_=C(P,0,.82,0,"spine"),v=C(_,0,1.45,0,"head"),b=C(v,0,1.724,-.218,"ponytail"),M=C(v,0,1.73,-.24,"ribbon"),D=C(v,0,1.56,-.225,"loose hair"),O=new Pn({vertexColors:!0,side:ae,roughness:.78});function A(X,ht,et,gt,Mt=[0,0,0]){let Rt=new ne().makeRotationFromEuler(new pn(...Mt));Rt.setPosition(o(...gt).sub(X.pivot)),ht.applyMatrix4(Rt);let Lt=X.pos.length/3,{position:wt,normal:It}=ht.attributes;X.pos.push(...wt.array),X.norm.push(...It.array);let Ot=new Zt(et);for(let Pt=0;Pt<wt.count;Pt++)X.colors.push(Ot.r,Ot.g,Ot.b);for(let Pt of ht.index.array)X.idx.push(Lt+Pt)}function T(X,ht,et,gt,Mt,Rt,Lt,wt,It,Ot=14){A(X,new ni(1,Ot,Ot>14?12:8).scale(Rt,Lt,wt),ht,[et,gt,Mt],It)}function F(X,ht,et,gt=.005,Mt=10){let Rt=new Vn(et.map(Lt=>o(...Lt)));A(X,new tr(Rt,Mt,gt,6),ht,[0,0,0])}function k(X,ht,et,gt,Mt=!0,Rt=!1){let Lt=[],wt=[],It=[],Ot=[];for(let W=0;W<=et;W++)for(let rt=0;rt<=ht;rt++){let J=rt/ht,yt=W/et,[ct,xt,Tt,bt,Nt=1]=gt(J,yt),Ut=new Zt(bt).multiplyScalar(Nt);if(Lt.push(ct-X.pivot.x,xt-X.pivot.y,Tt-X.pivot.z),wt.push(Ut.r,Ut.g,Ut.b),Ot.push(J,yt),rt&&W){let Ft=W*(ht+1)+rt;It.push(Ft-ht-2,Ft-ht-1,Ft,Ft-ht-2,Ft,Ft-1)}}let Pt=new se;Pt.setAttribute("position",new Yt(Lt,3)),Pt.setIndex(It),Pt.computeVertexNormals();let Ct=Pt.attributes.normal;if(Mt)for(let W=0;W<=et;W++){let rt=W*(ht+1),J=o().fromBufferAttribute(Ct,rt).add(o().fromBufferAttribute(Ct,rt+ht)).normalize();Ct.setXYZ(rt,J.x,J.y,J.z),Ct.setXYZ(rt+ht,J.x,J.y,J.z)}if(Rt)return Pt.setAttribute("uv",new Yt(Ot,2)),Pt;let it=X.pos.length/3;X.pos.push(...Lt),X.norm.push(...Ct.array),X.colors.push(...wt);for(let W of It)X.idx.push(W+it)}function G(X,ht,et,gt=20){k(X,gt,et.length-1,(Mt,Rt)=>{let[Lt,wt,It,Ot=0,Pt=0,Ct=1]=et[Math.round(Rt*(et.length-1))];return[Ot+wt*i(Mt*r),Lt,Pt+It*t(Mt*r),ht,Ct]})}function Z(X,ht,et,gt,Mt,Rt=[0,0,1],Lt=!1,wt=12){let It=new Vn(et.map(W=>o(...W))),Ot=o(...Rt).normalize(),Pt,Ct,it;k(X,Lt?12:8,wt,(W,rt)=>{if(W===0){let bt=It.getTangent(rt);Pt=It.getPoint(rt),Ct=o().crossVectors(bt,Ot).normalize(),it=o().crossVectors(Ct,bt).normalize()}let J=i(r*W),yt=t(r*W),ct=.009+n(Math.max(0,i(e*rt)),.71)*(1.2-.48*rt),xt=Pt.clone().addScaledVector(Ct,gt*ct*J).addScaledVector(it,Mt*ct*yt),Tt=Lt?.51+.42*(1-J*J)+.48*s(-((rt-.38)**2)*90)+.47*s(-((rt-.36)**2)*400)*(1-J*J):1;return[xt.x,xt.y,xt.z,ht,Tt]})}let j=Hp(!1),mt=Hp(!0),tt=new Pn({map:j,roughness:1,emissiveMap:j,emissive:16777215,emissiveIntensity:.24}),nt=1.476,at=new jt(k(v,64,40,(X,ht)=>{let et=(X-.5)*r,gt=2*ht-1,Mt=Math.sqrt(Math.max(0,1-gt*gt)),Rt=.009*s(-((et/.09)**2)-((gt+.37)/.102)**2),Lt=gt<-.5?1-.32*n((-gt-.5)*2,1.52):1;return[.325*Mt*i(et)*Lt,nt+.32*gt,.301*Mt*t(et)+Rt+.038*n(Math.max(0,-gt),2),16777215]},!0,!0),tt);at.castShadow=!0,v.node.add(at);for(let X of[-1,1])T(v,x,X*.299,1.405,.072,.043,.064,.044,[0,0,-X*.33]),T(v,16030594,X*.319,1.402,.104,.021,.035,.013),T(v,a,X*.317,1.36,.103,.016,.016,.016);function B(X,ht,et=0){let gt=1.93-.72*t(X)+.07*i(X*7),Mt=.003+ht*gt;return[(.356+et)*i(Mt)*i(X),nt+(.361+et)*t(Mt),(.352+et)*i(Mt)*t(X)-.016]}k(v,64,18,(X,ht)=>{let et=r*X;return[...B(et,ht),7418911,.87+.13*t(et*17+.8*ht)]});for(let X=0;X<22;X++){let ht=(X+.4)*r/22,et=[i(ht),.23,t(ht)],gt=[0,.26,.54,.87,1.08].map((Mt,Rt)=>B(ht+.15*i(e*Mt),Mt,Rt===4?-.016:.004));Z(v,[w,8402713,10178091][X%3],gt,.066,.026,et,!0)}[[[-.068,1.826,.048],[-.12,1.783,.181],[-.22,1.65,.248],[-.258,1.511,.229],[-.281,1.449,.184]],[[-.048,1.822,.064],[-.088,1.777,.206],[-.167,1.673,.281],[-.18,1.594,.295],[-.224,1.506,.241]],[[-.048,1.826,.094],[.032,1.787,.193],[.145,1.696,.267],[.227,1.564,.243],[.292,1.491,.191]],[[-.01,1.821,.095],[.038,1.763,.227],[.092,1.692,.298],[.149,1.595,.296],[.184,1.551,.259]],[[-.045,1.831,.091],[-.043,1.774,.238],[-.09,1.675,.32],[-.109,1.598,.337],[-.15,1.531,.292]],[[-.029,1.833,.094],[.036,1.761,.242],[.059,1.665,.335],[.051,1.593,.346],[.02,1.514,.308]],[[-.042,1.831,.09],[-.012,1.761,.256],[-.035,1.655,.345],[-.045,1.568,.343],[-.006,1.488,.319]]].forEach((X,ht)=>Z(v,[8667429,w,9586729,10111271,10308397,9191202,10506032][ht],X,ht>3?.061:.069,.026,[0,.45,1],!0,17));for(let X of[-1,1])Z(v,w,[[X*.085,1.821,.06],[X*.235,1.737,.169],[X*.32,1.557,.175],[X*.303,1.365,.144],[X*.35,1.312,.109]],.064,.051,[X,0,.55],!0,16),Z(v,9519913,[[X*.251,1.634,.192],[X*.29,1.495,.19],[X*.269,1.376,.176],[X*.223,1.291,.148],[X*.266,1.201,.119]],.038,.026,[X,0,.61],!0,16),Z(v,8469027,[[X*.265,1.558,.171],[X*.302,1.407,.141],[X*.272,1.324,.127],[X*.292,1.244,.102]],.02,.02,[X,0,.45],!0),Z(v,7615005,[[X*.295,1.565,-.06],[X*.315,1.422,-.114],[X*.28,1.304,-.154],[X*.319,1.24,-.144]],.041,.036,[X,0,-.35],!0);F(v,l,[[-.288,1.56,.236],[-.235,1.6,.28],[-.181,1.651,.3]],.006);for(let X=0;X<3;X++){let ht=-.28+X*.03,et=1.57+X*.025,gt=.256+X*.022;for(let Mt of[-1,1])T(v,Mt===1?c:a,ht+(Mt>0?.022:.003),et+(Mt>0?0:.021),gt,.013,.027,.009,[0,-.5,Mt===1?-1.52:-.28],9)}T(b,7352861,0,1.637,-.439,.147,.189,.135);for(let X=0;X<12;X++){let ht=X*r/12,et=i(ht),gt=t(ht),Mt=1.257+.082*i(X*2.9);Z(b,[9191716,10375216,8139294][X%3],[[0,1.708,-.182],[.098*et,1.764+.06*gt,-.378],[.16*et,1.62,-.453-.135*gt],[.158*et+.026,1.461,-.492-.154*gt],[.15*et-.009,Mt+.049,-.519-.111*gt],[.202*et-.033,Mt,-.565-.115*gt]],.087,.058,[et,.15,-gt],!0,18)}for(let X of[-1,1])T(M,u,.135*X,1.795,-.254,.147,.08,.047,[0,0,.39*X]),T(M,f,.159*X,1.81,-.251,.15,.078,.036,[0,0,.4*X]),F(M,a,[[0,1.76,-.202],[X*.103,1.841,-.207],[X*.246,1.906,-.227],[X*.284,1.87,-.239]],.006),Z(b,h,[[.013*X,1.777,-.24],[X*.139,1.715,-.294],[X*.217,1.556,-.353],[X*.245,1.449,-.435]],.058,.019,[X,0,-1]),T(M,h,.15*X,1.781,-.283,.126,.035,.04,[0,0,.25*X]);T(M,1222263,0,1.779,-.231,.053,.058,.069);for(let X=0;X<=15;X++){let ht=(X/15-.5)*e,et=i(ht),gt=t(ht),Mt=.83+.12*i(X*2.2);Z(D,[8469536,w,9454377][X%3],[[.219*et,1.742,-.22*gt],[.33*et,1.523,-.345*gt],[.308*et,1.295,-.302*gt-.04],[.278*et,1.127,-.237*gt-.059],[.29*et+.034*t(X),Mt+.09,-.245*gt-.113],[.33*et-.016*t(X),Mt,-.258*gt-.135]],.102,.068,[et,0,-gt],!0,17)}for(let X of[-1,1])Z(D,w,[[X*.288,1.56,.133],[X*.32,1.391,.11],[X*.252,1.223,.123],[X*.228,1.087,.168],[X*.264,.962,.111]],.044,.036,[X,0,.5],!0,20);T(_,x,0,1.147,0,.073,.127,.074);let I=2306647,U=11084092,N=13447495,Y=16776435;function $(X,ht=!1){let et=C(P,0,.79,0,"skirt"),gt=C(_,0,.91,0,"blouse"),Mt=ht?p:X?I:d,Rt=ht?.447:X?.455:.568;function Lt(it,W,rt=0){let J=it*r,yt=X?16:13;if(ht){let Tt=Nt=>Math.sign(Nt)*n(Math.abs(Nt),.81),bt=.171+.043*i(e*.5*Math.min(1,W*2.1))-.014*n(W,3);return[Tt(i(J))*(bt+rt),.847-(.847-Rt)*W,Tt(t(J))*(.76*bt+rt),Mt]}let ct=.57*t(yt*J)+.29*i(yt*J*2)+.14*i(yt*J*3),xt=.158+(.149+.019*ct)*n(W,1.35)+rt;return[i(J)*xt,.847-(.847-Rt)*W+.005*W*ct,t(J)*xt*.82-.012*W,Mt,.87+.19*ct]}k(et,96,8,Lt);let wt=(it,W,rt)=>k(et,96,1,(J,yt)=>{let ct=Lt(J,it+yt*W,.003);return ct[3]=rt,ct});if(ht?wt(.974,.006,m):X?(wt(.945,.011,4413827),wt(.979,.021,1515581)):(wt(.87,.036,16302688),wt(.97,.03,g),k(et,96,2,(it,W)=>{let[rt,J,yt]=Lt(it,.95+W*.05,-.015);return[rt,J-W*(.017+.008*i(24*r*it)),yt,16775137]})),k(et,96,1,(it,W)=>{let[rt,J,yt]=Lt(it,1);return[rt*W,J+.057*(1-W),yt*W,ht?m:X?1317942:6306344]}),G(et,X?1515063:R,[[.602,.158,.116],[.72,.187,.134],[.798,.142,.116]]),G(gt,X?Y:d,[[.794,.152,.129],[.85,.157,.116],[.867,.168,.131],[.886,.16,.126],[.96,.189,.141],[1.034,.198,.138],[1.085,.18,.106],[1.114,.094,.081],[1.115,.06,.059]],26),ht){let W=function(J,yt){return .5*i(22*J+t(7*yt))+.25*t(31*J+7*yt)+.25*i(13*J-8*yt)},rt=function(J,yt,ct,xt,Tt){k(gt,108,18,(bt,Nt)=>{let Ut=bt*r,Ft=Nt*r,zt=W(Ut,Ft),oe=xt*(1+.087*zt);return[(J+oe*t(Ft))*i(Ut),ct+Tt*i(Ft)*(1+.128*zt)+.009*t(6*Ut),(yt+oe*t(Ft))*t(Ut),16774368,.96+.09*zt]})};G(gt,p,[[.66,.214,.179],[.98,.182,.151],[1.11,.174,.145]]),k(gt,100,30,(J,yt)=>{let ct=.047+(r-.094)*J,xt=W(ct,yt*4.8),Tt=.222+.01*t(5.2*yt)+.006*xt;return[Tt*i(ct),.66+.448*yt+.012*xt,.82*Tt*t(ct),16774368,.94+.092*xt]},!1),rt(.189,.156,.664,.055,.045),rt(.165,.14,1.114,.102,.102);for(let J=0;J<28;J++){let yt=r*J/28,ct=.041+.011*t(11*yt);T(gt,J%2?16775147:16773079,.226*i(yt),1.076+.012*t(9*yt),.201*t(yt),ct,.059,ct,[0,0,.21*i(yt)],10)}for(let J of[-1,1]){F(gt,p,[[J*.016,.67,.192],[J*.011,.831,.188],[J*.013,.933,.171],[J*.016,1.044,.187]],.013);for(let yt=0;yt<9;yt++){let ct=.042+.033*t(yt*3.4);T(gt,16774368,J*.032,.687+.045*yt,.174+.007*t(yt*.65),.031,.041,.023,[0,0,J*ct],8)}}for(let J=0;J<3;J++)T(gt,12819825,0,.767+.105*J,.194,.012,.012,.007)}else if(X){G(et,1581892,[[.81,.167,.134],[.849,.166,.132],[.867,.162,.127]]),F(gt,13092279,[[.01,.86,.128],[.01,.98,.145],[.01,1.084,.107]],.004);for(let it=0;it<3;it++)T(gt,14076070,0,.895+.045*it,.137+.006*it,.008,.008,.005);for(let it of[-1,1])Z(gt,15855853,[[it*.06,1.132,.038],[it*.11,1.088,.092],[it*.118,1.018,.128]],.065,.021,[0,.33,1]),F(gt,12238023,[[it*.01,1.071,.127],[it*.08,1.034,.127],[it*.116,1.02,.132],[it*.146,1.086,.093]],.0035),T(gt,U,it*.058,1.041,.16,.066,.039,.021,[0,-it*.32,it*.25]),T(gt,N,it*.066,1.049,.173,.055,.027,.018,[0,-it*.34,it*.28]),T(gt,7017e3,it*.076,1.038,.186,.035,.012,.008,[0,-it*.4,.14*it]),Z(gt,U,[[it*.008,1.048,.16],[it*.036,1.004,.162],[it*.053,.946,.16],[it*.087,.922,.16]],.028,.011),F(gt,N,[[it*.009,1.024,.175],[it*.03,.99,.176],[it*.044,.951,.17]],.004);T(gt,N,0,1.043,.187,.026,.03,.021)}else{let it=function(W,rt,J=0){let yt=.071+rt*rt*.995,ct=yt+W*(r-2*yt),xt=t(9*ct)*rt*.008,Tt=.117+rt*.258+xt+J,bt=1.155-rt*(.203-.064*t(ct))+.009*rt*t(ct*6)+.038*i(rt*e);return[Tt*i(ct),bt,(.132+.12*rt+xt+J)*t(ct)-rt*.026,h,.91+.12*t(9*ct)]};G(gt,1657665,[[.815,.169,.141],[.87,.17,.147],[.908,.181,.144],[.916,.183,.143]]),G(gt,y,[[.795,.175,.142],[.837,.174,.139],[.882,.178,.154]]);for(let W of[.806,.868])G(gt,R,[[W,.178,.152],[W+.009,.179,.155]]);for(let W of[-1,1])F(gt,y,[[W*.127,1.095,.105],[W*.107,.97,.127],[W*.106,.904,.125],[W*.101,.85,.125]],.028,7),F(gt,a,[[W*.111,1.029,.123],[W*.089,.971,.145],[W*.088,.885,.142]],.005);F(gt,a,[[-.041,.838,.16],[-.034,.866,.16],[.035,.866,.16],[.043,.836,.16],[.037,.803,.16],[-.033,.803,.16],[-.041,.838,.16]],.008,22),F(gt,c,[[-.039,.84,.163],[-.014,.84,.163]],.005),T(et,R,-.202,.718,.145,.116,.115,.071,[0,-.42,-.18]),T(et,y,-.202,.719,.151,.11,.11,.069,[0,-.42,-.18]),T(et,10702380,-.219,.755,.18,.11,.066,.052,[0,-.42,-.14]),F(et,l,[[-.308,.75,.149],[-.256,.696,.199],[-.155,.698,.234],[-.118,.742,.213]],.006),T(et,a,-.225,.704,.221,.014,.028,.01,[0,-.26,.49]),T(et,c,-.204,.709,.228,.011,.023,.008,[0,-.23,-.74]),k(gt,52,10,it,!1),k(gt,52,1,(W,rt)=>[...it(W,.922+rt*.066,.003).slice(0,3),a],!1);for(let W of[0,1]){let rt=Array.from({length:12},(J,yt)=>it(W,yt/11,.003).slice(0,3));F(gt,a,rt,.006,16);for(let J=0;J<3;J++){let yt=it(W===0?.062+.03*J:.938-.03*J,.78,.006);T(gt,c,...yt.slice(0,3),.006,.018,.009,[.42,1.18,W?-.45:.45],8)}}T(gt,u,0,1.117,-.123,.186,.087,.098),T(gt,h,0,1.139,-.124,.197,.069,.104),G(gt,u,[[1.072,.177,.139],[1.11,.178,.146],[1.159,.134,.139],[1.165,.094,.093]]),G(gt,1146731,[[1.114,.174,.151],[1.146,.164,.151],[1.167,.105,.11]]),T(gt,l,0,1.1,.151,.052,.043,.019);for(let W=0;W<8;W++)T(gt,a,.032*i(W*e/4),1.1+.032*t(W*e/4),.164,.014,.013,.012,L,8);T(gt,c,0,1.1,.175,.027,.027,.019),T(gt,16227618,0,1.1,.19,.018,.018,.009)}let It=[],Ot=[];for(let it of[-1,1]){let W=C(P,it*.102,.701,0,"thigh"),rt=C(W,it*.106,.4,0,"shin"),J=.106*it;if(T(W,x,J,.539,.003,.075,.198,.077),T(rt,x,J,.337,0,.069,.165,.073),T(W,X?1317942:R,J,.642,-.001,.09,.097,.092),ht)G(rt,p,[[.083,.078,.083,J],[.148,.069,.077,J],[.163,.072,.079,J],[.189,.069,.075,J],[.287,.086,.092,J],[.364,.086,.091,J],[.392,.081,.086,J]]),G(rt,p,[[.36,.087,.092,J],[.369,.092,.097,J],[.396,.092,.096,J],[.398,.063,.064,J]]),G(rt,m,[[.355,.087,.092,J],[.362,.087,.094,J]]),G(rt,m,[[.15,.074,.082,J],[.164,.075,.083,J]]),T(rt,14134372,J+it*.066,.161,.043,.012,.013,.012);else if(X)G(rt,I,[[.073,.059,.066,J],[.184,.055,.062,J],[.294,.071,.077,J],[.356,.069,.075,J]]),G(rt,1647424,[[.341,.072,.08,J],[.365,.073,.08,J]]),G(rt,5002353,[[.348,.073,.081,J],[.352,.073,.081,J]]);else{G(rt,y,[[.069,.075,.08,J],[.161,.072,.077,J],[.174,.081,.085,J],[.192,.077,.077,J],[.345,.089,.096,J]]);for(let bt of[.177,.247,.33])G(rt,R,[[bt-.011,.092,.094,J],[bt+.023,.092,.094,J]]),G(rt,bt>.3?10244408:y,[[bt-.003,.093,.096,J],[bt+.017,.093,.096,J],[bt+.037,.09,.093,J]]),bt<.3&&F(rt,a,[[J-.021,bt+.004,.096],[J-.014,bt+.025,.096],[J+.019,bt+.025,.096],[J+.019,bt-.004,.096],[J-.021,bt-.004,.096]],.005);G(rt,10047798,[[.336,.102,.104,J],[.381,.102,.105,J],[.383,.069,.072,J]])}let yt=ht?p:X?5779239:7878943;if(G(rt,ht?14140329:3874848,[[0,0,0,J,.044],[0,.066,.112,J,.044],[.009,.084,.135,J,.043],[.036,.086,.135,J,.043],[.045,.078,.126,J,.043]]),ht){let bt=[[.031,.086,.138,.042],[.056,.086,.134,.042],[.081,.083,.119,.043],[.1,.077,.099,.035],[.119,.073,.082,.016],[.136,.071,.077,0]],Nt=Ut=>Math.acos((.059-Ut[3])/Ut[2]);for(let Ut of[!0,!1])k(rt,16,bt.length-1,(Ft,zt)=>{let oe=bt[Math.round(zt*(bt.length-1))],[Jt,kt,ee,Re]=oe,en=Nt(oe),nn=Ut?(2*Ft-1)*en:en+Ft*(r-2*en);return[J+kt*i(nn),Jt,Re+ee*t(nn),Ut?1644831:yt]},!1)}else G(rt,yt,[[.031,.086,.138,J,.042],[.06,.086,.132,J,.042],[.09,.077,.108,J,.028],[.128,.069,.077,J,0],[.14,.053,.058,J,-.005]]),T(rt,yt,J,.077,.074,.082,.043,.102),F(rt,X?7815210:10311473,[[J-.067,.087,.086],[J,.121,.081],[J+.067,.087,.086]],.012);let ct=C(_,.182*it,1.059,0,"arm"),xt=C(ct,.238*it,.859,0,"forearm");if(T(ct,x,.211*it,.934,0,.049,.127,.053,[0,0,.25*it]),!ht){X?T(ct,Y,.213*it,.995,0,.076,.107,.079,[0,0,.29*it]):T(ct,d,.232*it,.941,0,.083,.098,.086,[0,0,.19*it]);let bt=X?.913:.834,Nt=X?.226*it:.235*it;G(ct,X?15132909:g,[[bt,.063,.066,Nt],[bt+.01,.067,.07,Nt],[bt+.036,.069,.072,Nt],[bt+.043,.052,.057,Nt]]),X&&G(ct,Y,[[bt,.065,.068,Nt],[bt+.018,.069,.072,Nt]])}let Tt=it*(X?.284:.31);if(T(xt,x,(.238*it+Tt)*.5,.794,.013,.045,.107,.047,[0,0,it*(X?.24:.34)]),ht){let bt=function(Nt,Ut,Ft,zt,oe){G(Nt,p,Ut);for(let Jt=0;Jt<oe;Jt++){let kt=Ft+(zt-Ft)*Jt/(oe-1),ee=.0135+.003*i(Jt*3.4);k(Nt,20,1,(Re,en)=>{let nn=.001+ee*en*(1+.27*t(5*Re*r)),hn=kt+i(Re*r)*nn,Ge=Ut.findIndex(Hi=>Hi[0]>hn),Fn=Ut[Ge-1],Gi=Ut[Ge],Vs=(hn-Fn[0])/(Gi[0]-Fn[0]),Ri=Hi=>Fn[Hi]*(1-Vs)+Gi[Hi]*Vs,Gs=it*(Jt*2.39996+.9+nn*t(Re*r)/Ri(1));return[Ri(3)+(Ri(1)+.002)*i(Gs),hn,Ri(4)+(Ri(2)+.002)*t(Gs),en?Jt%2?15957905:13456224:a]})}};G(xt,p,[[.725,.058,.055,Tt,.024],[.759,.061,.059,Tt,.024]]),bt(xt,[[.735,.053,.061,Tt,.022],[.756,.071,.069,Tt,.024],[.785,.084,.08,.287*it,.019],[.871,.076,.078,.246*it,0],[.894,.06,.061,.24*it,0]],.777,.852,8),bt(ct,[[.843,.058,.061,.249*it,0],[.911,.083,.083,.231*it,0],[1.018,.077,.079,.209*it,0],[1.063,.058,.056,.19*it,0],[1.08,.003,.003,.186*it,0]],.897,1.021,12)}T(xt,x,Tt,.704,.033,.053,.066,.051),T(xt,x,Tt-it*.027,.715,.066,.025,.036,.024,[0,0,it*.31]),It.push({arm:ct,forearm:xt,hx:Tt}),Ot.push({thigh:W,shin:rt})}let Pt=C(It[1].forearm,It[1].hx,.704,.033,"sword"),Ct=It[1].hx;F(Pt,R,[[Ct,.704,-.092],[Ct,.704,.147]],.021),T(Pt,a,Ct,.704,-.089,.034,.034,.036),F(Pt,a,[[Ct-.119,.704,.183],[Ct-.066,.704,.151],[Ct,.704,.146],[Ct+.065,.704,.151],[Ct+.119,.704,.183]],.019),T(Pt,l,Ct,.707,.155,.056,.035,.042),T(Pt,4515546,Ct,.733,.155,.028,.017,.025);for(let it of[-1,1])k(Pt,2,3,(W,rt)=>{let J=[.164,.243,.708,.846][Math.round(rt*3)],yt=[.042,.066,.044,.001][Math.round(rt*3)];return[Ct+(W*2-1)*yt,.704+it*yt*(W===.5?.34:0),J,W===0?9091816:15006975]},!1);return Pt.node.visible=!1,{shirt:gt,waist:et,legs:Ot,arms:It,sword:Pt}}let L=[0,0,0],st=$(!0),lt=$(!1),ot=$(!1,!0),ut=Gp(_,{joint:C,wire:F,oval:T,add:A,surface:k,loft:G});for(let X of E){if(!X.idx.length)continue;let ht=new se;ht.setAttribute("position",new Yt(X.pos,3)),ht.setAttribute("normal",new Yt(X.norm,3)),ht.setAttribute("color",new Yt(X.colors,3)),ht.setIndex(X.idx);let et=new jt(ht,O);et.castShadow=!0,X.node.add(et),X.pos=X.norm=X.colors=X.idx=null}let St=ot.waist.node.children[0].geometry.attributes.position,vt=St.array.slice(),Dt,qt=-1,Vt=!1,q=0;function z(X){Dt=X==="winter"?ot:X?st:lt,D.node.visible=Dt===ot,M.node.visible=b.node.visible=!D.node.visible;for(let ht of[st,lt,ot]){let et=Dt===ht;ht.shirt.node.visible=ht.waist.node.visible=et,ht.arms.forEach(({arm:gt})=>gt.node.visible=et),ht.legs.forEach(({thigh:gt})=>gt.node.visible=et)}}function pt(X,ht,et,gt=0,Mt=null,Rt=null,Lt=null,wt=null){let It=!!Rt?.battle,Ot=Rt?.dash,Pt=Ot&&X<Ot.until?i(e*Ot.progress):0,Ct=Rt&&Rt.hit>X?i(e*(Rt.hit-X)/.31):0,it=ut.prepare(!ht&&!et&&!gt?Mt:null);et&&!Vt&&(qt=X),Vt=et;let W=Rt?.cut,rt=et?Math.min(1,W?(X-W.time)/(W.until-W.time):(X-qt)/.31):0,J=i(e*rt),yt=11*X,ct=ht?i(yt):0,xt=i(2.5*X),{arms:Tt,legs:bt,sword:Nt,waist:Ut}=Dt,Ft=Dt===ot;if(P.node.rotation.y=.133*ct,_.node.position.y=.084+.006*xt,_.node.rotation.set((ht?.085:0)+.14*J,-.225*ct-.76*J,.016*xt),v.node.rotation.set(-.075+.023*xt-(ht?.094:0),.078*ct+.505*J+.068*i(1.27*X),-.029*xt),b.node.rotation.set(.061*xt+(ht?.15*t(yt*2):0),.13*ct+.092*i(2*X),.03*ct),D.node.rotation.set(.054*xt+(ht?.13:0),.084*ct,.048*ct),It&&(_.node.rotation.x+=.05+.48*Pt-.29*Ct,_.node.rotation.y+=.22*Pt,v.node.rotation.x-=.16*Pt+.12*Ct,D.node.rotation.x-=.41*Pt,b.node.rotation.x-=.48*Pt),it&&(_.node.rotation.set(.39*it.weight-.1*it.windup,it.twist,-it.twist*.16),v.node.rotation.set(.064*it.weight+.09*it.ready,-.48*it.twist,it.twist*.12),b.node.rotation.x-=.18*it.weight,D.node.rotation.x-=.28*it.weight),Ut.node.rotation.x=(ht&&!Ft?-.071*Math.abs(ct):0)+.018*xt,Ft&&q!==ct){for(let Jt=0;Jt<vt.length;Jt+=3){let kt=Math.tanh(vt[Jt]*13),ee=Math.max(0,-vt[Jt+1]-.093);St.array[Jt+2]=vt[Jt+2]-kt*ee*ct*.452}St.needsUpdate=!0,q=ct}let zt=1/0;if(bt.forEach(({thigh:Jt,shin:kt},ee)=>{let Re=yt+e*ee,en=Ot&&X<Ot.until?i(e*Ot.progress):0,nn=(it?.weight||0)*.392+(It?.08:0)+en*(ee===0?.38:.15),hn=ht?-(Ft?.435:.54)*i(Re)-.022:(ee===0?.056:-.061)-nn+(ee===0?.31:-.11)*en,Ge=ht?.51*Math.max(0,t(Re)):.012+1.72*nn;Jt.node.rotation.x=hn,kt.node.rotation.x=Ge;let Fn=hn+Ge,Gi=.701-.301*t(hn)-.4*t(Fn)-i(Fn)*(Fn>0?.157:-.068);zt=Math.min(zt,Gi)}),P.node.position.y=.736-zt+.139*Pt,Tt.forEach(({arm:Jt,forearm:kt},ee)=>{let Re=ee?1:-1;Jt.node.rotation.set(-.45*ct*Re-.04,0,Re*(.088+.037*xt)),kt.node.rotation.set(-.018-(ht?.31:0),0,0),gt&&(Jt.node.rotation.x-=.67*gt,Jt.node.rotation.z-=Re*.43*gt,kt.node.rotation.set(-1.28*gt,-Re*.54*gt,-Re*.31*gt))}),v.node.rotation.x+=gt*.34,_.node.rotation.x+=gt*.11,ut.grip(Tt,it),wt){let Jt=i(X*4.42);_.node.rotation.x=.136+.168*Jt,v.node.rotation.x-=.127*Jt,D.node.rotation.x-=.173*Jt,b.node.rotation.x-=.11*Jt,ut.row(Tt,wt)}if(Lt){let{lean:Jt,wind:kt,back:ee,tug:Re}=Lt;_.node.rotation.set(Jt,.32*kt-.16*ee,.04*Re),v.node.rotation.x+=.24-.31*kt-.16*ee-Jt,b.node.rotation.x-=.34*kt+.22*ee,D.node.rotation.x-=.26*kt+.18*ee,ut.cast(Tt,Lt)}Nt.node.visible=!!et||It,It&&!et&&(Tt[1].arm.node.rotation.set(-.43+.78*Pt,.15,.25+.47*Pt),Tt[1].forearm.node.rotation.set(-.48,.39,-.16),Tt[0].arm.node.rotation.x=-.39-.49*Pt,Tt[0].forearm.node.rotation.x=-.74,Nt.node.rotation.set(1.29+.28*Pt,.28+.51*Pt,.15)),et&&(Tt[1].arm.node.rotation.set(-.61-.5*J,.53-1.12*rt,.13+.63*J),Tt[1].forearm.node.rotation.set(-.27,.3*J,-.19),Nt.node.rotation.set(.21+1.66*rt,.86-1.51*rt,.24),Tt[0].arm.node.rotation.x=.55*J);let oe=gt>.68||X%4.8<.115||(X+1.52)%7.25<.092?mt:j;tt.map=tt.emissiveMap=oe}return z(!0),pt(1,!1,!1),{root:S,animate:pt,setOutfit:z,spout:ut.spout,rodTip:ut.tip}}var uu=new Map,F_=new Ne({vertexColors:!0,side:ae}),{PI:pr,sin:Be,cos:Ke,sqrt:B_}=Math,dh=2*pr,ze=[-1,1],Ls=2627888,ke=16773079,bo=16775923,Xp=16755761,fr=15764020,ph=11225633,ur=16747657,za=8799791,ka=3100334,Va=2110329,dr=14019583,du=5697535,O_={cat:.9,hen:.71,chick:.44,cow:1.32,wolf:1.59,mushroom:1.12,slime:.98},z_=i=>new K(...i);function k_(i){let t=[],e=[],n=[],s=new Map;function r(b){return s.has(b)||s.set(b,new Zt(Math.abs(b)).multiplyScalar(b<0?1.73:1)),s.get(b)}function o(b,M,D,O){let A=t.length/3;for(let T=0;T<=M;T++){let F=T/M;for(let k=0;k<b;k++){let G=dh*k/b,[Z,j,mt,tt=.82+.23*F]=O(G,F),nt=r(typeof D=="function"?D(G,F):D);if(t.push(Z,j,mt),e.push(nt.r*tt,nt.g*tt,nt.b*tt),T<M){let at=A+T*b+k,B=A+T*b+(k+1)%b;n.push(at,B,B+b,at,B+b,at+b)}}}}function a(b,M,D,O,A,T=A,F=A,k=0,G=10){o(G,Math.max(5,Math.round(G*.61)),b,(Z,j)=>{let mt=(j-.5)*pr,tt=A*Ke(mt)*Be(Z),nt=T*Be(mt);return[M+tt*Ke(k)-nt*Be(k),D+tt*Be(k)+nt*Ke(k),O+F*Ke(mt)*Ke(Z)]})}function c(b,M,D,O=7,A=0){let T=new Vn(M.map(z_)),F=A||Math.max(4,2*M.length),k=T.computeFrenetFrames(F,!1),G=T.getPoints(F),Z=typeof D=="number"?[.32*D,D,D,D,.32*D]:D;o(O,F,b,(j,mt)=>{let tt=Math.round(mt*F),nt=mt*(Z.length-1),at=Math.floor(nt),B=As.lerp(Z[at],Z[Math.min(at+1,Z.length-1)],nt-at);return[...G[tt].clone().addScaledVector(k.normals[tt],Ke(j)*B).addScaledVector(k.binormals[tt],Be(j)*B).toArray(),.91+Be(mt*pr)*.132]})}function l(b,M,D,O){c(b,[M,D],[O*.84,O,O*.81,O*.5,1e-4],7,4)}function h(b,M,D,O=1,A=12019495){a(Ls,b,M,D,.057*O,.076*O,.033*O,0,12),a(A,b,M-.027*O,D+.018*O,.044*O,.045*O,.022*O),a(Ls,b,M+.009*O,D+.029*O,.034*O,.047*O,.015*O),a(-bo,b-.016*O,M+.033*O,D+.045*O,.017*O,.02*O,.009*O,0,8),a(-ke,b+.016*O,M-.043*O,D+.042*O,.008*O,.009*O,.006*O,0,6)}function u(b,M,D,O=!1){c(Ls,[[-D,b,M],[0,b+(O?1:-1)*D*.45,M+.01],[D,b,M]],D*.112)}function f(b,M,D,O,A,T,F,k){let G=b*M;o(12,8,F,(Z,j)=>{let mt=(1-j**1.41)**.76;return[G+b*(j*.078+A*mt*Be(Z)),D+T*j,O+A*.558*mt*Ke(Z)-j*.047]}),o(10,6,k,(Z,j)=>{let mt=(1-j**1.26)**.74;return[G+b*(j*.064+A*.632*mt*Be(Z)),D+.018+T*.763*j,O+A*.5*mt+A*.182*mt*Ke(Z)-j*.025]})}function d(b,M,D,O,A){a(A,b,M,D,O*.98,O*.688,O*1.24);for(let T of ze)a(A,b+T*O*.409,M*.884,D+O*.697,O*.494,O*.55,O*.6,0,7)}function g(){c((M,D)=>D>.73?ke:Be(32*D)>.34?ph:fr,[[-.164,.167,-.129],[-.351,.17,-.195],[-.481,.29,-.12],[-.456,.507,-.173],[-.553,.571,-.156]],[.058,.081,.078,.084,.093,.095,.088,.062,.003],12,32),a(fr,0,.327,-.059,.246,.282,.262,0,16),a(ke,0,.353,.113,.181,.225,.142);for(let M of ze){a(fr,M*.159,.177,-.048,.138,.17,.193),d(M*.208,.064,.114,.097,ke),c((D,O)=>O>.67?ke:O>.441&&O<.573?ph:fr,[[M*.105,.38,.18],[M*.108,.219,.212],[M*.099,.089,.26]],.074,9,9),d(M*.096,.064,.283,.09,ke);for(let D of[0,1])l(ke,[M*.076,.469-D*.057,.215],[M*(.167-.035*D),.354-D*.045,.259],.061);f(M,.181,.74,.149,.136,.246,fr,ur)}a(fr,0,.645,.17,.323,.248,.252,0,22),a(ke,0,.556,.303,.243,.132,.138,0,16);for(let M of ze){l(fr,[M*.235,.602,.202],[M*.342,.576,.198],.061),l(ke,[M*.222,.546,.211],[M*.305,.518,.223],.053);for(let D=0;D<2;D++)c(ph,[[M*.27,.684-.068*D,.037],[M*.308,.684-.068*D,.18],[M*.256,.66-.068*D,.317]],[.001,.028,.021,.001]);h(.129*M,.649,.399,1.076),a(ke,M*.053,.568,.417,.068,.048,.039),c(Ls,[[0,.564,.462],[M*.03,.542,.454],[M*.067,.555,.445]],.0078);for(let D=0;D<2;D++){let O=.573-.034*D;c(8864300,[[M*.168,O,.406],[M*.245,O-.005,.387],[M*.361,O+.035-.071*D,.358]],.0047,5)}}for(let M=-1;M<=1;M++){let D=.067*M;o(8,9,ph,(O,A)=>{let T=D*(.84+A*.16)+.024*Be(O)*Be(pr*A),F=.739+.032*Math.abs(M)+(.131-.031*Math.abs(M))*A,k=.17+.252*B_(1-((F-.645)/.248)**2-(T/.323)**2);return[T,F,k+.002+.006*Ke(O)]})}a(ur,0,.586,.463,.037,.022,.018)}function x(b){let M=b?16763714:ke,D=b?16759081:16046006,O=14758966;for(let F of ze){c(Xp,[[F*.121,.192,0],[F*.123,.023,.04]],.029);for(let k=-1;k<=1;k++)c(Xp,[[F*.123,.025,.039],[F*.126+k*.071,.019,.178-Math.abs(k)*.03]],.019,5)}a(M,0,.342,-.029,.287,.265,.339,0,17),a(ke,0,.272,.168,.209,.171,.139);for(let F of ze){a(D,F*.24,.354,-.084,.097,.154,.207,.34*F);for(let k=0;k<3;k++){let G=.267+k*.078;c(M,[[F*.283,G,.063],[F*.317,G+.013,-.11],[F*.276,G+.083,-.269]],[.034,.073,.073,.039,.002],8)}}for(let F=-1;F<=1;F++)c(b?16759857:14795442,[[0,.35,-.18],[F*.079,.505,-.373],[F*.125,.608,-.493],[F*.158,.568,-.588]],[.063,.084,.095,.054,.003]);let A=b?.284:.209;if(a(M,0,.6,.155,A,A*.967,A,0,18),b)for(let F=0;F<2;F++)l(16760377,[0,.842,.168],[.053+F*.043,.935,-.014+F*.112],.047);else{for(let F=0;F<3;F++)a(O,0,.793-.019*F,.286-F*.107,.059,.108,.079);for(let F of ze)a(O,.042*F,.502,.344,.048,.084,.047,.32*F)}for(let F of ze)b?(c(Ls,[[F*.071,.619,.431],[F*.129,.655,.411],[F*.177,.621,.379]],.014),a(ur,F*.158,.562,.383,.042,.018,.022)):h(F*.108,.639,.328,.788);let T=A+.141;a(11355945,0,.571,T+.034,.084,.045,.067),l(16758312,[0,.597,T-.005],[0,.586,T+.152],.072),l(15432482,[0,.533,T-.006],[0,.532,T+.118],.057)}function p(){for(let M of ze)for(let D of ze){let O=M*.224,A=D*.352;c(ke,[[O,.75,A],[O,.483,A-D*.042],[O,.317,A],[O,.116,A+.031]],[.142,.144,.096,.073,.079],10,9),a(5847096,O,.073,A+.051,.092,.073,.12)}a((M,D)=>Be(M*4.52+Be(D*10)*.62)+Be(D*13.8+M*.67)>.691?za:ke,0,.647,0,.388,.363,.612,0,36),c(ke,[[0,.931,-.435],[.228,.923,-.591],[.46,.733,-.681],[.498,.468,-.612]],.027),l(za,[.493,.49,-.618],[.548,.262,-.589],.059),a(ke,0,.856,.352,.292,.321,.301),a(11939378,0,.776,.433,.339,.089,.294),a(w,0,.702,.718,.046),c(w,[[0,.705,.717],[0,.591,.728],[0,.507,.725]],[.005,.073,.076,.084,.102,.115,.001],11,10),a(8994849,0,.48,.723,.044);for(let M of ze)a(za,M*.319,1.089,.472,.198,.099,.095,M*.342),a(ur,M*.349,1.102,.513,.124,.072,.058,M*.342),c(16373395,[[M*.218,1.164,.454],[M*.266,1.225,.474],[M*.284,1.364,.416]],[.078,.071,.039,.001],9);a(ke,0,1.014,.535,.333,.291,.294,0,20);for(let M of ze){M===1&&a(za,.169,1.031,.702,.136,.16,.105),h(M*.154,1.029,.79,1.142);for(let D=0;D<2;D++)l(ke,[M*.053,1.27,.62],[M*(.121+D*.033),1.169,.766],.075)}a(ur,0,.907,.816,.213,.117,.135,0,16);for(let M of ze)a(za,M*.108,.939,.93,.03,.019,.015,M*.55);u(.886,.94,.059)}function m(){c((b,M)=>M>.597?dr:ka,[[0,.78,-.54],[.36,.9,-.669],[.594,1.178,-.644],[.547,1.368,-.495],[.335,1.435,-.342]],[.071,.165,.246,.212,.206,.124,.001],12,21),a(Va,0,.682,-.066,.313,.344,.656,0,17);for(let b of ze)for(let M of ze){let D=b*.244,O=M*.432;c((A,T)=>T>.74?dr:ka,[[D,.772,O],[D,.544,O-M*.087],[D,.345,O+M*.025],[D,.109,O+M*.056]],[.079,.187,.184,.117,.079,.092],11,11),d(D,.085,O+.079+M*.06,.117,dr);for(let A=-1;A<=1;A++)l(Va,[D+A*.06,.064,O+.177+M*.06],[D+A*.06,.023,O+.248+M*.06],.024);c(-du,[[D+b*.106,.343,O+.047],[D+b*.161,.411,O+.031],[D+b*.128,.446,O-.008],[D+b*.171,.54,O-.033]],.019)}a(ka,0,.827,.409,.391,.414,.34),a(dr,0,.687,.561,.317,.305,.252);for(let b of ze){for(let M=0;M<3;M++)l(dr,[b*(.071+.099*M),.856,.701-M*.042],[b*(.122+.144*M),.394+.104*M,.701-M*.124],.118);f(b,.269,1.32,.516,.161,.356,Va,10000054)}a(ka,0,1.127,.512,.454,.399,.383,0,22),a(dr,0,.943,.696,.357,.166,.221);for(let b of ze){for(let M=0;M<3;M++)l(M===2?dr:ka,[b*.296,1.19-M*.124,.525],[b*(.576-M*.022),1.187-M*.106,.467],.121);l(Va,[b*.048,1.389,.53],[b*.126,1.572,.312],.122),h(b*.196,1.116,.852,1.385,16758566),c(Ls,[[b*.073,1.171,.914],[b*.193,1.197,.894],[b*.327,1.261,.777]],.025),c(-du,[[b*.344,1.091,.755],[b*.417,1.064,.698],[b*.387,1.11,.725],[b*.486,1.14,.611]],.018),c(-du,[[0,1.497,.686],[b*.077,1.368,.817],[0,1.239,.892]],.027)}a(8005949,0,.862,.889,.124,.066,.057);for(let b of ze)a(bo,b*.075,.958,.874,.117,.081,.106),l(bo,[b*.091,.898,.928],[b*.091,.821,.949],.029);a(Ls,0,.993,.993,.069,.044,.046),a(bo,-.013,1.004,1.03,.019,.007,.007)}function y(){let b=(M,D)=>{let O=.643*Ke(D*pr*.5);return[O*Be(M),.586+.054*Ke(3*M)*(1-D)+.54*Be(D*pr*.5),O*Ke(M)]};for(let M of ze)a(9389605,M*.23,.079,.023,.143,.079,.171),a(12875830,M*.196,.148,.01,.107,.063,.124),a(ke,M*.369,.352,.149,.087,.094,.089);a(ke,0,.394,.016,.354,.299,.323,0,17);for(let M of ze)h(M*.132,.421,.316,.927),c(Ls,[[M*.051,.448,.346],[M*.127,.486,.33],[M*.21,.53,.247]],.014),a(ur,M*.209,.346,.272,.049,.026,.031);u(.33,.342,.064,!0),o(36,4,(M,D)=>Math.round(M/dh*36)%2?14129520:16239006,(M,D)=>{let O=.641*D;return[O*Be(M),.754-.171*D+.054*Ke(3*M)*D,O*Ke(M),.94]}),o(36,12,14887719,b);for(let M=0;M<9;M++){let D=M*dh/9,O=.292+.099*(M%2);o(14,3,16770737,(A,T)=>{let[F,k,G]=b(D+.217*Ke(A)*T,O+.124*Be(A)*T);return[F*1.009,k+.003,G*1.009,1.52]})}o(22,4,16772547,(M,D)=>{let[O,A,T]=b(M,1-D*.244);return[O*1.007,A+.005,T*1.007,1.52]})}function R(){o(32,18,2148351,(b,M)=>{let D=(M-.5)*pr,O=.472*Ke(D)*(1-.293*Be(D)),A=.368+.395*Be(D);return[O*Be(b),Math.max(0,A),O*Ke(b),1.164+.43*Ke(M*dh)]});for(let b of ze){h(b*.142,.4,.442,.86,1786516),c(Va,[[b*.069,.443,.462],[b*.181,.499,.413]],.012),a(ur,b*.253,.325,.416,.059,.033,.023),a(-10088447,b*.354,.178,.253,.052,.029,.064);let M=b>0?10804515:8701489;c(M,[[.02,.836,0],[b*.113,.94,.016],[b*.249,.965,.021],[b*.326,1,.01]],[.006,.068,.09,.054,.002],9),c(5801749,[[0,.856,.021],[b*.132,.928,.093],[b*.276,.981,.058]],.008)}c(8497949,[[0,.714,0],[.036,.833,0],[.079,.889,0]],.028),u(.327,.49,.068),a(-bo,-.201,.618,.264,.081,.034,.055,.567),a(-bo,-.273,.557,.258,.021),a(-10874367,.311,.552,.214,.057,.026,.046,-.751)}let w=16168245;switch(i){case"cat":g();break;case"hen":x(!1);break;case"chick":x(!0);break;case"cow":p();break;case"wolf":m();break;case"mushroom":y();break;case"slime":R();break;default:throw new RangeError("Unknown actor "+i)}let S=new se;S.setAttribute("position",new Yt(t,3)),S.setAttribute("color",new Yt(e,3)),S.setIndex(n),S.computeVertexNormals(),S.computeBoundingBox();let{min:E,max:C}=S.boundingBox,P=O_[i]/(C.y-E.y);S.translate(0,-E.y,0),S.scale(P,P,P);let _=new jt(S,F_);_.castShadow=_.receiveShadow=!0;let v=new ie;return v.name=i,v.add(_),v}function qp(i){return uu.has(i)||uu.set(i,k_(i)),uu.get(i).clone()}var{PI:Wa,sin:Ds,cos:pu}=Math,mh=2*Wa,Us=4926764,En=8863783,gh=11823411,wi=15707489,V_=2893376,Ga=1215874,Ha=1069156,Ns=15309620,So=16765540,G_=16773326,mu=7554862,Yp=16760144,mr=[-1,1],xh=i=>new K(...i),H_=(i,t,e)=>i+(t-i)*e;function W_(){let i=[],t=[],e=[],n=new Map;function s(S,E,C,P,_,v=.89,b=1){let M=i.length/3;n.has(S)||n.set(S,new Zt(S));let D=n.get(S);function O(A,T){i.push(...A),t.push(D.r*T,D.g*T,D.b*T)}O(E,v),O(C,v),O(P,b),e.push(M,M+1,M+2),_&&(O(_,b),e.push(M,M+2,M+3))}function r(S,E,C,P,_=P,v=7){let b=xh(E),M=xh(C),D=M.clone().sub(b).normalize(),O=new K(0,1,0);Math.abs(D.y)>.95&&O.set(0,0,1),O.cross(D).normalize();let A=D.clone().cross(O),T=(F,k,G)=>F.clone().addScaledVector(O,k*pu(mh*G/v)).addScaledVector(A,k*Ds(mh*G/v)).toArray();for(let F=0;F<v;F++){let k=T(b,P,F),G=T(b,P,F+1),Z=T(M,_,F+1),j=T(M,_,F);s(S,k,G,Z,j),s(S,G,k,E),s(S,j,Z,C)}}function o(S,E,C,P,_,v,b){let M=E-_/2,D=E+_/2,O=C-v/2,A=C+v/2,T=P+b/2,F=P-b/2;s(S,[M,O,T],[D,O,T],[D,A,T],[M,A,T]),s(S,[D,O,F],[M,O,F],[M,A,F],[D,A,F]),s(S,[D,O,T],[D,O,F],[D,A,F],[D,A,T]),s(S,[M,O,F],[M,O,T],[M,A,T],[M,A,F]),s(S,[M,A,T],[D,A,T],[D,A,F],[M,A,F],1),s(S,[D,O,T],[M,O,T],[M,O,F],[D,O,F],.65,.65)}function a(S,E,C,P,_,v,b=v,M=9){r(S,[E,P,C],[E,P+_,C],v,b,M)}let c=[[-3.75,1.18,.3],[-3.32,1.44,.2],[-2.78,1.65,.11],[-2.05,1.75,.04],[-1.25,1.82,0],[0,1.86,0],[1.2,1.76,.015],[2.13,1.52,.095],[2.95,1.07,.21],[3.62,.51,.39],[4,.055,.56]],l=([S,E,C],P,_,v)=>[P*E*v,_+C*Math.max(0,_/.93),S*(.865+.135*v)],h=(S,E,C,P,_,v,b,M,D=.87)=>{s(P,l(E,S,_,b),l(C,S,_,b),l(C,S,v,M),l(E,S,v,M),D)};for(let S=1;S<c.length;S++){let E=c[S-1],C=c[S];s(Us,l(E,-1,.86,.98),l(E,1,.86,.98),l(C,1,.86,.98),l(C,-1,.86,.98));for(let P=0;P<10;P++){let _=(P-5)*.195,v=_+.191;s([13601609,14064217,14654544][(S+P)%3],l(E,_,.89,1),l(E,v,.89,1),l(C,v,.89,1),l(C,_,.89,1))}for(let P of mr){h(P,E,C,Us,-.76,.89,.55,.98),h(P,E,C,Ha,-.48,.09,.78,.895),h(P,E,C,Ns,.09,.15,.895,.91);for(let _=0;_<4;_++)h(P,E,C,[10374441,11951153,10900266][(S+_)%3],.15+_*.127,.273+_*.127,.91+_*.017,.927+_*.017,.71);h(P,E,C,Ha,.658,.89,.978,1),h(P,E,C,Ga,.7,.86,.99,1.004);for(let[_,v,b,M]of[[.64,.99,.043,Ns],[.895,1,.068,Us],[.954,1,.036,wi]])r(M,l(E,P,_,v),l(C,P,_,v),b);if(!(P===1&&(S===5||S===6))){let _=l(E,P,.92,1),v=l(C,P,.92,1),b=[_[0],_[1]+.32,_[2]],M=[v[0],v[1]+.32,v[2]];r(En,b,M,.052),r(wi,[b[0],b[1]+.044,b[2]],[M[0],M[1]+.044,M[2]],.025),r(En,_,b,.068),r(En,v,M,.068)}if(r(gh,l(C,P,.035,.893),l(C,P,.657,.993),.046),S>1&&S<9){let _=l(E,P,.414,.95),v=l(C,P,.414,.95),b=xh(_).lerp(xh(v),.5),M=new K(v[2]-_[2],0,_[0]-v[0]).normalize().multiplyScalar(P),D=(O,A,T)=>r(O,b.toArray(),b.clone().addScaledVector(M,T).toArray(),A,A,10);D(Us,.192,.035),D(So,.156,.058),D(Ha,.111,.066)}}}for(let S of[c[0],c.at(-1)]){let E=(C,P,_)=>l(S,C,P,_);s(En,E(-1,-.76,.55),E(1,-.76,.55),E(1,.89,1),E(-1,.89,1)),r(Ns,E(-1,.91,1),E(1,.91,1),.061)}r(Us,[0,-.4,3.79],[0,1.8,4.14],.12,.085),r(So,[0,1.75,4.14],[0,1.92,4.16],.132,.04),r(En,[0,.58,-3.52],[0,1.47,-3.94],.074),o(Ha,0,.15,-3.79,.15,1.19,.5),o(Us,0,1.035,-2.67,2.67,.34,1.85),o(16770215,0,1.65,-2.67,2.41,1.16,1.61);for(let S of mr){for(let C of[-3.48,-2.68,-1.86])o(En,1.2*S,1.66,C,.12,1.29,.13);for(let C of[-3.07,-2.26])o(Us,1.214*S,1.77,C,.08,.57,.58),o(Yp,1.256*S,1.77,C,.018,.45,.44),o(En,1.281*S,1.77,C,.036,.46,.04),o(wi,1.281*S,1.77,C,.036,.04,.43);let E=-2.67+S*.81;s(wi,[-1.18,2.22,E],[1.18,2.22,E],[0,2.79,E]),o(En,0,2.2,E,2.48,.1,.13);for(let C of[-.81,.81])o(Us,C,1.77,E,.51,.61,.11),o(Yp,C,1.77,E,.37,.47,.13),o(En,C,1.77,E,.046,.47,.15),o(En,C,1.77,E,.37,.04,.15);o(En,0,1.67,E,.68,1.06,.1),o(gh,0,1.67,E,.51,1,.14),o(Ns,.17,1.67,E,.086,.09,.21);for(let C=0;C<6;C++){let P=[S*C*.24,2.86-C*.105,-2.67],_=[S*(C+1)*.24,2.75-C*.105,-2.67];for(let v=0;v<7;v++){let b=-3.72+v*.3,M=b+.299;s([Ha,Ga,2650734,1213307][(v+C*3)%4],[_[0],_[1],b],[_[0],_[1],M],[P[0],P[1],M],[P[0],P[1],b],.66,1.12)}}for(let C of[-3.73,-1.61])r(En,[0,2.82,C],[1.46*S,2.18,C],.076),r(wi,[0,2.88,C],[1.46*S,2.24,C],.033)}r(Ns,[0,2.88,-3.76],[0,2.88,-1.58],.077);function u(S,E,C,P){let _=P/2;o(gh,S,E+_,C,P,P,P);for(let v of mr){let b=C+_*v;for(let M of[S-_,S+_])o(wi,M,E+_,b,.072,P,.067);for(let M of[E+.03,E+P-.03])o(wi,S,M,b,P,.073,.067),o(wi,S+_*v,M,C,.073,.073,P);r(wi,[S-_,E+.05,b],[S+_,E+P-.05,b],.05,.05,4),r(wi,[S+_*v,E+.05,C-_],[S+_*v,E+P-.05,C+_],.05,.05,4),o(En,S+_*.62*v,E+P,C,.048,.037,P)}}u(-.96,.91,-1.15,.79),u(-.17,.91,-1.2,.69),u(-.88,1.7,-1.18,.53),u(1.02,.91,1.37,.72),u(.38,.91,1.44,.51);for(let[S,E]of[[.95,-1.16],[.64,-.58],[-1.04,.82],[-.55,1.5]]){a(gh,S,E,.89,.36,.257,.31,10),a(12743742,S,E,1.25,.36,.31,.257,10);for(let C of[1.03,1.44])a(V_,S,E,C,.061,.293,.293,10);a(wi,S,E,1.609,.014,.232,.232,10)}let f=-.15;a(En,0,f,.88,5.66,.144,.082);for(let S of[1.08,1.18,2.12,5.7,5.95,6.42])a(Ns,0,f,S,.072,S<2?.158:.114);a(So,0,f,6.5,.19,.114,.013);function d(S,E,C=0){let P=Ds(Wa*E)*(.54+.24*(1-S*S));return[S*(1.96+.12*E)+.11*P,H_(2.37,5.71,E)+.18*(1-E)*(1-S*S),f+.132-.53*S+P+.013*Ds(4*mh*S)*Ds(Wa*E)+C]}let g=S=>d(S,1.024,-.045);r(En,g(-1.08),g(1.08),.073);for(let S of mr){r(Ns,g(S),g(1.072*S),.089);for(let[E,C]of[[[0,5.93,f],[S*1.76,1.15,-1.25]],[[0,5.65,f],[S*1.23,2.26,-3.56]],[g(S),[S*1.69,1.17,-1.79]],[d(S,0),[S*1.44,1.19,2.1]]])r(mu,E,C,.02,.02,5);for(let E=0;E<8;E++)r(mu,d(S,E/8),d(S,(E+1)/8),.023,.023,4)}let x=[16773072,16774352,16774879,16771513];for(let S=0;S<16;S++){let E=S/16,C=(S+1)/16;for(let P=0;P<20;P++){let _=P/10-1,v=_+.1,b=P===0||P===19||S===0?Ga:S===1?So:x[P%4];s(b,d(_,E),d(v,E),d(v,C),d(_,C),.87+.12*E,.9+.12*C),S===15&&P%2===0&&r(mu,d(_,1),g(_),.029)}}function p(S,E,C,P,_){for(let v=0;v<_*2;v++){let b=_===4?7:3,M=(D,O)=>{let A=v*Wa/_,T=(v+1)*Wa/_,F=(v%2?C:E)*D/b,k=(v%2?E:C)*O/b;return S(F*Ds(A)+k*Ds(T),F*pu(A)+k*pu(T))};for(let D=0;D<b;D++)for(let O=0;D+O<b;O++){let A=M(D,O),T=M(D+1,O),F=M(D,O+1);s(P,A,T,F,null,1,1),D+O<b-1&&s(P,T,M(D+1,O+1),F,null,1,1)}}}for(let S of mr){let E=(C,P,_,v)=>p((b,M)=>d(b*.48,.55+M*.313,v*S),P,_,C,4);E(Ga,1.17,.42,.024),E(So,.82,.29,.036),E(G_,.39,.12,.048)}function m(S,E,C=0){return[-.07-S*(1.78+.31*Math.abs(E)),6.14+E*.34-.16*S+.075*Ds(mh*S),f+.197*Ds(S*5.06)+C]}for(let S=0;S<14;S++){let E=S/14,C=(S+1)/14;for(let P of mr)s(S===0?Ns:Ga,m(E,0),m(C,0),m(C,P),m(E,P),.91,1.14)}for(let S of mr)p((E,C)=>m(.37+E*.14,C*.78,.04*S),1,.4,So,5);let y=new se;y.setAttribute("position",new Yt(i,3)),y.setAttribute("color",new Yt(t,3)),y.setIndex(e),y.computeVertexNormals(),y.computeBoundingBox();let R=new ie,w=new jt(y,new Ne({vertexColors:!0,side:ae}));return R.name="Windport cargo sloop",w.name="Hull, cargo and rigging",w.castShadow=w.receiveShadow=!0,R.add(w),R}var Zp;function Jp(){return Zp??=W_(),Zp.clone()}function _h(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new se,l=0;for(let h=0;h<i.length;++h){let u=i[h],f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,h),l+=d}}if(e){let h=0,u=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let g=0;g<d.count;++g)u.push(d.getX(g)+h);h+=i[f].attributes.position.count}c.setIndex(u)}for(let h in r){let u=$p(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let x=0;x<o[h].length;++x)d.push(o[h][x][f]);let g=$p(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}return c}function $p(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){let h=i[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new Ce(o,e,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let u=c/e;for(let f=0,d=h.count;f<d;f++)for(let g=0;g<e;g++){let x=h.getComponent(f,g);a.setComponent(f+u,g,x)}}else o.set(h.array,c);c+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var{PI:Ei,sin:Ti,cos:gr}=Math,jp=Ei*2,xr="#173764",oi="#16335a",yn="#f8c668",zi="#fff2b9",ls=4809090,Ve=15180357,Fs=16768416,_r=16770245,X_=9991533;function Eo(i,t,e,n){let s=document.createElement("canvas");s.width=i*e,s.height=t*e;let r=s.getContext("2d");r.scale(e,e),r.translate(i/2,0),r.lineJoin="round";let o=124;n(r,()=>(o=Math.imul(o,1664525)+1013904223>>>0)/4294967296);let a=new mn(s);return a.colorSpace=xe,a.anisotropy=4,a}function ai(i,t,e,n,s,...r){let o=i.createLinearGradient(t,e,n,s);return r.forEach((a,c)=>o.addColorStop(c/(r.length-1),a)),o}function he(i,t,...e){i.fillStyle=t,i.fillRect(...e)}function Mh(i,t,e,n){t&&(i.fillStyle=t,i.fill()),e&&(i.strokeStyle=e,i.lineWidth=n,i.stroke())}function je(i,t,...e){i.beginPath();for(let[n,s]of t)i.lineTo(n,s);e[0]&&i.closePath(),Mh(i,...e)}function An(i,t,...e){i.beginPath(),i.arc(0,0,t,0,jp),Mh(i,...e)}function vh(i,t,e){i.save();for(let n=0;n<t;n++)e(n),i.rotate(jp/t);i.restore()}function wo(i,t){i.save(),i.scale(t,t),An(i,.59,xr,yn,.05),vh(i,8,e=>{let n=e%2?.71:1;je(i,[[0,0],[-.14,-.34],[0,-n],[.14,-.34]],e%2?"#e69b48":zi,oi,.018),je(i,[[0,0],[0,-n],[.14,-.34]],e%2?"#bb5b38":"#ef9e38")}),An(i,.19,zi,oi,.04),An(i,.105,"#47e4ea"),i.restore()}function q_(i){i.save(),i.translate(0,7.55);for(let[t,e]of[[3.84,"#5c4c58"],[3.76,"#ffe2ab"],[3.62,"#d79861"],[3.53,"#fff0b0"],[3.46,oi],[3.34,"#659fff"]])An(i,t,e);vh(i,48,t=>{je(i,[[0,-3.44],[.2,-3.24],[0,-3.03],[-.2,-3.24]],t%2?"#ffcf55":"#9bfaff",oi,.039)}),An(i,3.04,xr,zi,.064),vh(i,12,t=>{i.beginPath(),i.moveTo(0,-.48),i.bezierCurveTo(-.28,-1.1,-1.13,-2.68,0,-2.98),i.bezierCurveTo(1.13,-2.68,.28,-1.1,0,-.48),Mh(i,ai(i,0,-3,0,-.66,"#ffffda",t%2?"#46dfec":"#89beff","#344eaa"),zi,.051),je(i,[[0,-2.71],[.33,-2.34],[0,-1.4],[-.33,-2.34]],t%2?"#5caefa":"#62f7e7",oi,.046),je(i,[[0,-2.71],[.12,-2.31],[0,-2.06],[-.12,-2.31]],zi),je(i,[[0,-.85],[0,-1.46]],null,oi,.045),je(i,[[-.43,-1.82],[0,-1.67],[.43,-1.82]],null,oi,.04),i.save(),i.rotate(Ei/12),i.translate(0,-2.65),An(i,.118,yn),An(i,.056,"#fffcdd"),i.restore()}),An(i,1.24,"#2065b5",oi,.14),An(i,1.27,null,zi,.053),wo(i,1.7),i.restore()}function Y_(i,t,e,n,s,r){i.save(),i.translate(t,0);let o=e+n*1.6;i.beginPath(),i.moveTo(-n,s),i.lineTo(-n,o),i.bezierCurveTo(-n,e+.79*n,-.52*n,e+n*.41,0,e),i.bezierCurveTo(.52*n,e+n*.41,n,e+.79*n,n,o),i.lineTo(n,s),i.closePath();for(let[c,l]of[["#816970",.74],["#fff4d4",.62],["#b49489",.41],["#ffda91",.23],[oi,.14]])Mh(i,null,c,l);i.clip(),he(i,ai(i,0,e,0,s,"#324595","#348bd7","#80eff2","#fffaaf","#ffbb7b","#307ed4"),-n,e,2*n,s-e);for(let c=0;c<42;c++){let l=r()*2*n-n,h=r()*(s-e)+e;he(i,"#fffcdc",l,h,.09,.025),he(i,"#fffcdc",l+.032,h-.05,.025,.13)}let a=s-1.52;i.save(),i.translate(0,a-.77),An(i,.64,"#fffddb",yn,.06),i.restore();for(let c of[-1,1])je(i,[[c*n*1.2,a-2.3],[c*.56*n,a-1.35],[c*.65*n,a-.94],[-c*.17*n,a]],"#269ea2","#3276a1",.042),je(i,[[c*n*1.2,a-1.24],[c*.34*n,a-.31],[c*.07*n,a]],"#32528a");he(i,"#2889c7",-n,a,2*n,1.52);for(let c=0;c<80;c++){let l=r()*2*n-n;he(i,Math.abs(l)<.4?zi:"#66eed8",l,a+r()*1.42,.18*r()+.05,.046)}for(let c=e-2;c<s+2;c+=1.38)for(let l of[-1,1])je(i,[[-2,c-l*3],[2,c+l*3]],null,"#16427bbd",.028);for(let c of[-1,1])he(i,oi,n*c-.128,o,.255,s-o),he(i,yn,n*c-.06,o,.12,s-o);for(let c=0;c<3;c++)he(i,oi,-n,s-c*2.4-.045,2*n,.079);i.translate(0,o+.4),An(i,n*.54,"#65f6f4",oi,.05),wo(i,n*.78),i.restore()}function Kp(i){return Eo(28,14,i==="north"?96:60,(t,e)=>{he(t,"#ac8881",-14,0,28,14);for(let n=0;n<22;n++)for(let s=-9;s<=9;s++){let r=(s-.5*(n%2))*1.67,o=n*.65;he(t,["#fde2be","#f2dcc1","#ecd2ba","#f3dfca"][Math.floor(e()*4)],r,o,1.647,.63),he(t,"#fff4dd",r,o,1.65,.036)}he(t,ai(t,0,0,0,14,"#695271bb","#fff9ca4a","#d48d4235","#39294b9f"),-14,0,28,14);for(let n=-2;n<=2;n++){if(i==="north"&&n===0)continue;let s=i==="north"&&Math.abs(n)===1?n*5.87:n*5.43;if(i==="south"&&!n){t.save(),t.translate(0,9.76),An(t,2.47,"#854434",yn,.12),he(t,"#814331",-2.47,0,4.94,4.24);for(let r=-7;r<=7;r++){let o=Math.sqrt(6.100900000000001-(r*.313)**2);he(t,"#513744",r*.313,-o,.038,o+4.24)}for(let r of[0,3.22])he(t,xr,-2.48,r,4.96,.26);wo(t,1.1),t.restore()}else for(let r of[-1,1])Y_(t,s+r*1.09,3.6+Math.abs(n)*.39,.91,11.56,e)}i==="north"&&q_(t);for(let n of[-1,1]){let s=i==="south"?2.52:0;t.save(),t.scale(n,1),he(t,ai(t,0,11.75,0,14,"#503448","#af6541","#683945","#44283b"),s,11.75,14,2.25);for(let r of[11.8,12.06,13.66])he(t,"#edb559",s,r,14,.067);for(let r=.8;r<14;r+=1.52)r<s+.6||(t.save(),t.translate(r,12.86),he(t,"#633740",-.68,-.67,1.36,1.34),je(t,[[-.61,0],[0,-.6],[.61,0],[0,.6]],"#8f4e39","#ffba65",.03),wo(t,.43),t.restore());t.restore()}})}function Z_(){return Eo(30,30,72,(i,t)=>{he(i,"#806050",-15,0,30,30);for(let e=0;e<24;e++)for(let n=-12;n<12;n++){let s=n*1.25,r=e*1.25;he(i,(n+e)%2?"#dcb495":"#fae1be",s,r,1.234,1.234),he(i,"#fff6dc",s,r,1.22,.035),je(i,[[s-.18,r],[s,r-.18],[s+.18,r],[s,r+.18]],"#835e57",yn,.026);for(let o=0;o<5;o++){let a=s+t()*.79,c=r+t();je(i,[[a,c],[a+.27,c+.08],[a+.45,c+.04]],null,"#fde8c26e",.022)}}for(let e of[-1,1]){i.save(),i.scale(e,1),he(i,ai(i,7,0,14,0,"#553a6a00","#3a203f88"),5,0,10,30);for(let n of[7.31,7.5,10.98,11.16])he(i,xr,n,0,.064,30);i.restore()}he(i,"#6c4658",-2.97,0,5.94,30),he(i,ai(i,-2.9,0,2.9,0,xr,"#2d6393","#275791",xr),-2.9,0,5.8,30);for(let e of[-1,1]){i.save(),i.scale(e,1);for(let n of[2.08,2.24,2.69,2.81])he(i,yn,n,0,.055,30);for(let n=0;n<50;n++){let s=n*.6;je(i,[[2.45,s-.22],[2.63,s],[2.45,s+.22],[2.3,s]],n%4?"#a66c48":zi,yn,.027)}i.restore()}for(let e=0;e<6;e++)i.save(),i.translate(0,2+e*5),An(i,1.9,null,"#91cfda",.025),An(i,1.75,null,yn,.043),vh(i,16,n=>{i.save(),i.translate(0,-1.42),je(i,[[-.12,0],[0,-.29],[.12,0],[0,.35]],n%2?"#78aaa5":yn),i.restore()}),wo(i,1.29),i.restore();for(let e=-1;e<=1;e++){i.save(),i.translate(e*7,2.8),i.transform(1,0,-.56,1,0,0);let n=ai(i,0,0,0,15,"#65fcfb00","#ccffff42","#ffe69385","#ffedc100");for(let s=-2;s<3;s++)he(i,n,s*.98,0,.83,15);for(let s=0;s<8;s++)he(i,"#435ba419",-1.96,s*1.74,4.75,.09);i.restore()}for(let e of[-1,1])for(let n of[-11,-5,1,7]){i.save(),i.translate(8.95*e,n+15);let s=i.createRadialGradient(0,0,.64,0,0,1.92);s.addColorStop(0,"#31173888"),s.addColorStop(1,"#48244800"),he(i,s,-2,-2,4,4),i.restore()}he(i,ai(i,0,2,0,4.65,"#372342b4","#42254900"),-15,2,30,2.65),he(i,ai(i,0,23,0,26,"#42254900","#37234289"),-15,23,30,3)})}function To(i){let t=[];function e(c,l,h,u,f,d){let g=c.index?c.toNonIndexed():c;g.deleteAttribute("uv");let x=new Float32Array(g.attributes.position.count*3),p=new Zt(l);for(let m=0;m<x.length;m+=3)p.toArray(x,m);g.setAttribute("color",new Ce(x,3)),d&&g.applyQuaternion(new sn().setFromEuler(new pn(...d))),g.translate(h,u,f),t.push(g)}let n=(c,l,h,u,f,d,g,x)=>e(new $e(f,d,g),c,l,h,u,x),s=(c,l,h,u,f,d,g=f,x=12)=>e(new we(g,f,d,x),c,l,h,u),r=(c,l,h,u,f,d,g=f)=>e(new He().scale(f,d,g),c,l,h,u);function o(c,l,h,u=14){let f=new Vn(l.map(d=>new K(...d)));e(new tr(f,u,h,6,!1),c,0,0,0)}i({box:n,drum:s,gem:r,curve:o});let a=new jt(_h(t),new Ne({vertexColors:!0}));return t.forEach(c=>c.dispose()),a}function ri(i,t,e,n,s,r=0){return t.position.set(e,n,s),t.rotation.y=r,i.add(t),t}function gu(i,t,e,n,s,r,o){let a=new Me({map:t});return ri(i,new jt(new on(e,n),a),s,r,o)}function J_(){return To(({box:i,drum:t,gem:e})=>{i(ls,0,.13,0,1.65,.26,1.65),i(_r,0,.34,0,1.45,.17,1.45),t(Ve,0,.48,0,.8,.14,.66),t(ls,0,.83,0,.65,.66,.53),t(Fs,0,1.24,0,.62,.19,.56),t(_r,0,4.83,0,.5,7.1,.4);for(let n=0;n<8;n++){let s=gr(n*Ei/4),r=Ti(n*Ei/4);t(16374703,.45*s,4.65,.45*r,.091,6.5,.071,7),e(16233285,.54*s,1.82,.54*r,.13,.34)}for(let[n,s]of[[1.42,.6],[2.18,.54],[7.48,.55],[7.7,.56],[8.29,.72]])t(Ve,0,n,0,s,.092);t(ls,0,7.99,0,.49,.52,.67),t(Fs,0,8.52,0,.67,.43,1),i(_r,0,8.89,0,1.81,.34,1.81)})}function $_(){return To(({drum:i,gem:t})=>{i(Ve,0,2.36,0,.028,3.74),t(Ve,0,.57,0,.18,.26),i(ls,0,.37,0,.37,.29,.08,8),i(16765532,0,.23,0,.38,.074,.38,8),i(16774573,0,-.05,0,.21,.54,.29,8);for(let e=0;e<4;e++)i(8737334,.244*gr(e*Ei/2),-.05,.244*Ti(e*Ei/2),.025,.56);i(Ve,0,-.37,0,.16,.14,.32,8),t(16757825,0,-.47,0,.095,.21)})}function K_(){return To(({curve:i,box:t,drum:e})=>{for(let n of[-1,1])for(let[s,r,o,a]of[[X_,.14,.27,0],[Fs,0,.19,.14],[Ve,-.1,.058,.3]])i(s,[[3*n,8.74+r,a],[2.63*n,10+r,a],[1.47*n,11.21+r,a],[0,11.92+r,a]],o);t(_r,0,13,0,6.03,2.02,.64),t(Ve,0,12.05,0,6,.13,.73),e(Ve,0,10.8,.02,.027,2.4)})}function j_(){return To(({box:i,drum:t})=>{i(7487798,0,.58,0,6.24,1.12,.89),i(Ve,0,1.13,0,6.42,.16,.99),i(15975576,0,1.26,0,6.58,.15,1.1);for(let e=-2;e<=2;e++)i(ls,e*1.18,.6,.46,.97,.79,.09),i(Ve,e*1.18,.6,.51,.35,.35,.04,[0,0,Ei/4]);for(let e of[-1,1]){for(let n=0;n<11;n++){let s=e*(1.1+n*.18),r=(n%3-1)*.21,o=.27+.39*gr(n*2.7)**2;t(16772284,s,1.33+o*.5,r,.072,o),t(16761957,s,1.33+o+.067,r,.059,.193,0)}i(9188664,e*.36,1.49,0,.75,.14,.84,[-.2,0,-e*.19]),i(16773064,e*.36,1.63,-.02,.72,.16,.77,[-.2,0,-e*.16]);for(let n=-2;n<=2;n++)i(11966057,e*.35,1.73+.023*n,.12*n,.5,.02,.029,[-.2,0,-e*.16])}})}function Q_(){let i=Eo(2,6,172,n=>{he(n,ai(n,0,0,0,6,"#173969","#027888","#004361"),-1,0,2,6);for(let s of[-1,1]){he(n,yn,.84*s,0,.037,6),he(n,yn,.92*s,0,.068,6),je(n,[[0,5.68],[s*.9,5.1],[s*.9,4.98],[0,5.52]],yn);for(let r=0;r<5;r++){let o=3.61+r*.24;je(n,[[.15*s,o],[.68*s,o-.51],[.61*s,o-.23],[.15*s,o+.12]],zi)}}n.translate(0,2.13),An(n,.72,null,yn,.036),wo(n,.89),je(n,[[0,1.04],[.09,1.9],[0,2.88],[-.09,1.9]],yn),he(n,yn,-1,-1.82,2,.064)}),t=new on(2,6,28,18),e=t.attributes.position;for(let n=0;n<e.count;n++){let s=e.getX(n),r=e.getY(n);e.setXYZ(n,s,r+Math.abs(s)*.53*(3-r)/6,.065*Ti(s*12.57)+.04*r)}return t.computeVertexNormals(),new jt(t,new Ne({map:i,side:ae}))}function ty(){return Eo(2,2,96,i=>{let t=i.createRadialGradient(0,1,0,0,1,1);for(let[e,n]of[[0,"#ffffff"],[.23,"#fffbd996"],[.6,"#ffeea53a"],[1,"#ffe69400"]])t.addColorStop(e,n);he(i,t,-1,0,2,2)})}function yh(i,t,e,n,s,r,o=16764268){let a=new yi(new jn({map:t,color:o,blending:Di,transparent:!0,depthWrite:!1}));return a.scale.set(r,r,1),ri(i,a,e,n,s)}function ey(i){let t=Eo(4,8,64,n=>{he(n,ai(n,0,0,0,8,"#ffffef99","#ffebb53d","#ffebbd15","#ffebbd00"),-2,0,4,8),n.globalCompositeOperation="destination-in",he(n,ai(n,-2,0,2,0,"#ffff0000","#ffffff79","#ffffffec","#ffffff7a","#ffffff00"),-2,0,4,8)}),e=new Me({map:t,blending:Di,transparent:!0,side:ae,depthWrite:!1,opacity:.54});for(let n=0;n<6;n++){let s=new on([3.2,1.3,4.1][n%3],11.5),r=s.attributes.position;for(let o=0;o<4;o++)r.getY(o)<0&&r.setXYZ(o,r.getX(o)*1.48-6,r.getY(o),12);ri(i,new jt(s,e),[-6.1,-3.17,1.7,5.9,6.8,10.84][n],4.95,-12)}}function ny(i,t){let e=[];for(let r=0;r<210;r++)e.push(11.7*Ti(r*7.62),4.65+4.4*gr(r*2.661),-3+9.64*Ti(r*9.36));let n=new se;n.setAttribute("position",new Yt(e,3));let s=new ca(n,new no({size:.154,color:16771993,map:t,transparent:!0,blending:Di,depthWrite:!1}));return i.add(s),s}function Qp(i,t,e,n){let s=gu(i,Z_(),30,30,0,-.005,0);s.rotation.x=-Ei/2;let r=J_(),o=$_(),a=K_(),c=Q_(),l=ty(),h=Kp("side"),u=[],f=[],d=[],g=x("north",0,-13,0);x("south",0,11,Ei);function x(w,S,E,C){let P=w==="side",_=ri(i,new ie,S,0,E,C);u.push({panel:_,dx:Ti(C),dz:gr(C)}),gu(_,P?h:Kp(w),28,14,0,7,0);let v=To(({box:b,curve:M,drum:D})=>{for(let O of[-1,1]){let A=w==="north"?[8.16,13.52]:[2.95,8.16,13.52];for(let T of A){b(_r,T*O,6.73,.088,.5,13.47,.45),b(Fs,T*O,6.6,.36,.093,13.06,.1);for(let F of[.63,2.18,8.41,9.03])b(F===2.18?Ve:_r,T*O,F,.15,.72,.27,.72),b(Ve,T*O,F+.13,.15,.68,.048,.75)}w==="north"&&(M(Ve,[[O*4.22,4.11,.21],[O*4.12,7.54,.21],[O*3.14,9.55,.21],[0,11.51,.21]],.094),D(Ve,O*3.65,2.1,.92,.41,4,.27),D(ls,O*3.65,.19,.92,.57,.38,.44),D(Fs,O*3.65,4.1,.92,.31,.15,.46),D(Ve,O*3.73,4.34,1.25,.165,.36,.049)),b(12022850,O*8.16,9.82,.79,2.47,.09,.16);for(let T of[6.94,9.38])D(Ve,O*T,9.82,.79,.12,.23)}b(Ve,0,11.52,.2,28,.19,.52),b(Fs,0,11.8,.17,28,.32,.64),w!=="south"&&b(13737840,0,2.26,.21,28,.15,.56)});_.add(v);for(let b of[-1,1]){ri(_,c.clone(),b*8.16,6.77,.85);for(let M of[w==="north"?3.73:3.04,12.98]){let D=4.67+(M<4?.35:0);ri(_,o.clone(),M*b,D,1.26),yh(_,l,M*b,D,1.48,2.4)}}return _}ri(g,j_(),0,0,.86),ey(g);let p=yh(g,l,0,6.51,.36,9.9,16772309);p.material.opacity=.25;for(let[w,S,E]of[[1,-5.8,16760134],[2,0,4840447],[4,5.8,16745655]]){let C=ri(g,new ie,S,2.6,1.42);C.add(To(({drum:v,gem:b})=>{S?(v(ls,0,-2.48,0,.68,.24,.62),v(_r,0,-1.78,0,.53,1.22,.34),v(Ve,0,-1.16,0,.4,.23,.49)):v(ls,0,-1.22,0,.49,.18),v(Fs,0,-1,0,.54,.17,.43),v(ls,0,-.49,0,.37,.96,.24),v(Ve,0,-.06,0,.2,.27,.53),v(Fs,0,.084,0,.52,.08);for(let M of[-1,1])b(Ve,M*.42,.27,0,.094,.24)}));let P=ri(C,new jt(new He(.37),new Pn({color:E,flatShading:!0})),0,.6,0);P.scale.y=1.29;let _=yh(C,l,0,.6,.21,3.4,E);d.push({crystal:P,shine:_,bit:w,tone:E})}for(let w of[-1,1]){let S=x("side",w*14,-1,-w*Ei/2);for(let E of[-8,-2,4])ri(S,a.clone(),E*w,0,5.04,0),ri(S,o.clone(),E*w,5.58,5.06),yh(S,l,E*w,5.58,5.06,2.5);for(let E of[-11,-5,1,7]){let C=ri(i,r.clone(),w*8.95,0,E);f.push(C),t.push({x:C.position.x,z:E,r:1.25})}}let m=gu(i,Eo(30,30,16,(w,S)=>{he(w,xr,-15,0,30,30);for(let E=0;E<700;E++)he(w,zi,S()*30-15,S()*30,.085,.065)}),30,30,0,13.95,0);m.rotation.x=Ei/2;let y=ny(i,l),R=new K;return(w,S,E=n)=>{S.getWorldDirection(R);let C=S.position;for(let{panel:P,dx:_,dz:v}of u)P.visible=(C.x-P.position.x)*_+(C.z-P.position.z)*v>1.42;for(let P of f){let _=P.position.x-C.x,v=P.position.z-C.z,b=_*R.x+v*R.z,M=Math.abs(_*R.z-v*R.x);P.visible=b>0&&(M>1.45||b>11.3)}y.position.x=Ti(w*.27)*.65,y.position.y=Ti(w*.49)*.43,y.position.z=gr(w*.27)*.72,y.material.opacity=.83+.16*Ti(w*1.54);for(let{crystal:P,shine:_,bit:v,tone:b}of d){let M=E.charter&v,D=w*1.72+v;P.rotation.y=w*.79,P.position.y=.69+Ti(D)*.075,P.material.emissive.setHex(M?b:0),P.material.emissiveIntensity=.76+.18*gr(D),_.material.opacity=M?.88+.08*Ti(D):.08}}}var xu=new Map,{sin:Se,cos:Qe,PI:yr,exp:t0,sqrt:iy}=Math,Co=yr*2,sy=new Ne({vertexColors:!0,side:ae}),Nn=16774363,ci=16761432,e0=16770987,bh=16764842,Xa=7616555,Bs=1649232,qa=12112614,Ao=1148537,hs=[-1,1];function n0(i,t){let e=i==="baker",n=i==="steward",s=document.createElement("canvas");s.width=1024,s.height=384;let r=s.getContext("2d");r.translate(512,192);function o(u,f,...d){let g=r.createLinearGradient(0,u,0,f);return d.forEach((x,p)=>g.addColorStop(p/(d.length-1),x)),g}function a(u,f,d,g,x){r.fillStyle=x,r.beginPath(),r.ellipse(u,f,d,g,0,0,Co),r.fill()}function c(u,f,d){let g=new Path2D(u);d?(r.strokeStyle=f,r.lineWidth=d,r.lineCap="round",r.stroke(g)):(r.fillStyle=f,r.fill(g))}r.fillStyle=o(-146,180,"#e99371","#ffdcc0","#ffe0c1","#fbc7a4"),r.fillRect(-512,-192,1024,384);let l=n?["#172546","#1f6cc5","#91eaff"]:e?["#462017","#bd6321","#ffda56"]:["#11283c","#097665","#98efaf"];for(let u of hs){r.save(),r.scale(u,1);let f=r.createRadialGradient(90,68,2,90,68,48);if(f.addColorStop(0,n?"#fc927252":"#ff7757b5"),f.addColorStop(1,"#ff927000"),a(90,68,49,28,f),c(n?"M21 -18Q54 -29 98 -36L55 -25Q34 -19 21 -13Z":e?"M28 -25Q59 -48 92 -24Q61 -39 28 -20Z":"M24 -14Q63 -37 99 -34Q63 -31 24 -9Z",n?"#a05a28":e?"#8b3e1d":"#625477"),n&&(r.translate(0,5),r.scale(1,.77)),t)c("M23 39Q62 6 103 42Q68 19 23 44Z","#381b29");else{let d=e?"M23 42C25 -11 81 -19 98 13Q108 31 92 54Q63 66 27 52Z":"M23 44Q39 -5 93 5Q107 31 92 54Q64 65 27 51Z";c(d,o(0,29,"#c497a8","#fffefc")),r.save(),r.clip(new Path2D(d)),a(59,30,28,35,"#221936"),a(59,30,25,32,o(6,56,...l)),a(59,24,14,22,l[0]),c("M39 44Q56 55 79 42Q60 65 39 44Z",l[2]),a(49,14,8.5,9,"#fff"),a(72,44,4,4.2,"#fff"),a(63,8,2.6,2.6,"#fff9dc"),r.restore(),c(e?"M22 41C21 -10 74 -24 99 5L110 4L102 13L110 15L103 24C83 -10 39 0 22 41Z":"M22 44Q31 -5 95 -3L108 -9L102 6L112 3L99 16Q52 -4 22 44Z","#352238"),c("M91 54L81 57","#8c4641",2)}r.restore()}a(-1,70,3,2.4,"#ed906a"),c(e?"M-19 102Q0 111 19 102Q5 134 -19 102Z":n?"M-22 103Q1 115 21 99":"M-16 103Q0 111 16 103","#a84e43",e?0:3.3),e&&c("M-11 111Q0 108 10 112Q0 121 -11 111Z","#ffac92");let h=new mn(s);return h.colorSpace=xe,new Ne({map:h,emissiveMap:h,emissive:16777215,emissiveIntensity:.22})}function ry(i){let t=i==="steward",e=i==="baker",n=i==="guard",s=t?15972168:e?12740909:15331327,r=t?13138217:e?9257758:9019332,o=t?2180501:e?12928302:Ao,a=t?Bs:e?9057317:738904,c=t?1.055:e?.983:1.025,l=new ie,h=[];function u(A,T,F,k,G){let Z=new ie,j=new K(F,k,G);Z.name=T,Z.position.copy(j),A&&Z.position.sub(A.base),(A?.node||l).add(Z);let mt={node:Z,base:j,xyz:[],rgb:[],index:[]};return h.push(mt),mt}let f=u(null,"body",0,.82,0),d=u(f,"head",0,1.43,0);function g(A,T,F,k,G,Z=!0){let j=new Zt(k),mt=A.xyz.length/3;for(let tt=0;tt<=F;tt++)for(let nt=0;nt<T;nt++){let[at,B,H,I=1]=G(Z?nt*Co/T:nt*2/(T-1)-1,tt/F,tt);if(A.xyz.push(at-A.base.x,B-A.base.y,H-A.base.z),A.rgb.push(j.r*I,j.g*I,j.b*I),tt<F&&(Z||nt<T-1)){let U=mt+tt*T+nt,N=mt+tt*T+(nt+1)%T;A.index.push(U,N,N+T,U,N+T,U+T)}}}function x(A,T,F,k,G,Z,j=Z,mt=Z,tt=0,nt=10){g(A,nt,Math.ceil(nt*.65),T,(at,B)=>{let H=(B-.5)*yr,I=Qe(H),U=Z*I*Se(at),N=j*Se(H);return[F+U*Qe(tt)-N*Se(tt),k+U*Se(tt)+N*Qe(tt),G+mt*I*Qe(at),.76+.3*B]})}function p(A,T,F,k=16,G=0){g(A,k,F.length-1,T,(Z,j,mt)=>{let[tt,nt,at,B=0,H=0]=F[mt],I=Se(8*Z)*G;return[B+(nt+I)*Se(Z),tt,H+(at+I)*Qe(Z),.88+.14*j-I*8]})}function m(A,T,F,k,G=k,Z=[0,0,1],j=!1){let mt=new Vn(F.map(H=>new K(...H))),tt=new K(...Z),nt,at,B;g(A,j?8:6,j?10:6,T,(H,I)=>{if(H===0){let Y=mt.getTangent(I);nt=mt.getPoint(I),at=Y.clone().cross(tt).normalize(),B=at.clone().cross(Y)}let U=j?.016+Math.pow(Se(I*yr),.67)*(1.15-.5*I):1,N=nt.clone().addScaledVector(at,k*Se(H)*U).addScaledVector(B,G*Qe(H)*U);return[N.x,N.y,N.z,j?.68+.31*Qe(H)**2+.68*t0(-170*(I-.35)**2):1]})}function y(A,T,F,k,G){for(let Z=0;Z<4;Z++){let j=Z*yr/2;x(A,Z%2?ci:e0,T+Se(j)*G*.47,F+Qe(j)*G*.47,k,G*.26,G*.65,.012,-j,8)}x(A,ci,T,F,k+.011,G*.41)}let R=1.68,w=new se,S=[],E=[],C=[],P=44,_=26;for(let A=0;A<=_;A++)for(let T=0;T<=P;T++){let F=Co*(T/P-.5),k=2*A/_-1,G=iy(1-k*k);if(S.push(.373*G*Se(F)*(k<-.5?1-.76*(k+.5)**2:1),R-d.base.y+k*.365,.349*G*Qe(F)+.035*Math.min(k,0)**2+.011*t0(-((F/.11)**2)-((k+.35)/.11)**2)),E.push(T/P,A/_),T&&A){let Z=A*(P+1)+T;C.push(Z-P-2,Z-P-1,Z,Z-P-2,Z,Z-1)}}w.setAttribute("position",new Yt(S,3)),w.setAttribute("uv",new Yt(E,2)),w.setIndex(C),w.computeVertexNormals();let v=[n0(i,!1),n0(i,!0)],b=new jt(w,v[0]);b.name="face",d.node.add(b);function M(A,T){let F=(1.93-.68*Qe(A)+.058*Se(A*5))*T;return[.406*Se(F)*Se(A),R+.409*Qe(F),.395*Se(F)*Qe(A)-.027]}g(d,32,11,r,(A,T)=>M(A,1-T));for(let A=0;A<19;A++){let T=Co*A/19;m(d,s,[.04,.32,.62,.91,1.09].map(F=>M(T+.16*Se(F*yr),F)),.093,.038,[Se(T),.4,Qe(T)],!0)}for(let A=-3;A<=3;A++){if(n&&A===0)continue;let T=A*.101,F=t?-.154:e?.067:0,k=R+(A===0?-.018:.055+.032*Se(A*4));m(d,s,[[F*.38,2.073,.055],[F*.68+T*.16,2.015,.245],[T*.77+F*.18,1.915,.351-T*T*.69],[T,1.817,.385-T*T*1.17],[T+(t?.047:A*.012),k,.368-T*T*1.44]],.092,.038,[0,.38,1],!0)}for(let A of hs)if(x(d,bh,A*.35,1.608,.046,.046,.068,.055),x(d,ci,A*.367,1.554,.09,.021),m(d,s,[[A*.1,2.06,.02],[A*.3,1.91,.16],[A*.36,1.697,.19],[A*.334,1.553,.175],[A*(n?.287:.347),n?1.27:1.452,.158]],.074,.069,[A,.1,.68],!0),e){for(let T=0;T<6;T++)x(d,T%2?s:11688738,A*(.358+.025*(T%2)),1.563-T*.064,-.036,.087-T*.004,.084,.09,A*(T%2?.57:-.57));x(d,o,A*.381,1.197,-.03,.072,.045,.077),x(d,s,A*.39,1.119,-.025,.069,.091,.073)}if(e){p(d,Nn,[[1.875,.456,.439],[1.986,.452,.426],[2.076,.431,.395]]),x(d,Nn,0,2.077,-.026,.459,.244,.427,0,18);for(let A=0;A<10;A++)x(d,Nn,.307*Se(A*Co/10),2.096,.294*Qe(A*Co/10)-.022,.164,.183,.166);for(let A=0;A<3;A++)for(let T of hs)x(d,ci,.156+.035*A+T*.024,1.934+.044*A,.415-.021*A,.021,.041,.014,-.63-T*.53)}if(n){let A=u(d,"tail",0,1.95,-.316);for(let T=-2;T<=2;T++)m(A,T%2?12966399:s,[[0,1.939,-.31],[T*.052,2.02,-.55],[T*.09,1.757,-.67],[T*.104,1.32,-.621],[T*.142,1.048+.069*T,-.524]],.121,.12,[0,0,-1],!0);for(let T of hs)x(d,Ao,T*.112,2.033,-.413,.168,.069,.11,T*.53);y(d,-.287,1.792,.273,.066)}p(f,bh,[[1.16,.09,.08],[1.42,.093,.089]]),p(f,n?qa:o,[[.77,.21,.16],[.928,.172,.134],[1.129,.221,.164],[1.218,.238,.15],[1.282,.106,.122]]);let D=t?.334:e?.451:.584,O=e?.347:t?.314:.283;if(p(f,n?Bs:o,[[D,O,O*.81],[D+.15,O-.045,O*.73],[.82,.204,.156],[.93,.166,.131]],32,.008),p(f,e?e0:ci,[[D+.025,O+.001,O*.815],[D+.064,O-.009,O*.802]],32,.008),p(f,e?Nn:Xa,[[.816,.222,.176],[.859,.213,.17],[.919,.201,.164],[.92,.16,.131]]),x(f,ci,0,.864,.18,.053,.041,.019),e){let A=function(T,F){let k=T*.808,G=.844-(.327-.059*T*T)*F,Z=.221+.126*F;return[Se(k)*Z,G,Qe(k)*Z*.86+.007]};for(let T of hs)m(f,Nn,[[T*.157,1.231,.119],[T*.115,1.12,.151],[T*.09,.89,.176]],.033,.018);x(f,Nn,0,1.019,.141,.149,.176,.051),g(f,20,7,Nn,A,!1);for(let T=-4;T<=4;T++)x(f,Nn,...A(T/4,1),.042,.039,.021);for(let T of hs)x(f,Nn,T*.088,.887,-.172,.112,.061,.052,T*.42)}else{let A=function(T,F){return[T*(.218+.225*(1-F)),.43+.816*F+.026*Qe(6*T)*F-.047*T*T*(1-F),-.188-(1-F)*.139+.067*T*T-.034*Qe(4*yr*T)*(1-.6*F)]};x(f,t?Bs:Ao,0,1.191,-.141,.243,.065,.088),g(f,37,10,t?Bs:Ao,(T,F)=>[...A(T,F),.76+.25*F+.19*Qe(4*yr*T)],!1),g(f,37,1,ci,(T,F)=>{let[k,G,Z]=A(T,.032+F*.036);return[k,G,Z-.005]},!1),y(f,0,.88,-.295,.126);for(let T of hs)m(f,ci,[[T*.208,1.221,.067],[T*.117,1.073,.14],[T*.021,.929,.149]],.014,.013),m(f,ci,[[T*.04,.82,.168],[T*.066,(D+.82)*.5,.218],[T*.114,D+.037,.233]],.011,.009),t&&x(f,Nn,T*.042,1.145,.18,.043,.099,.021,T*.29)}p(f,n?Ao:Nn,[[1.178,.178,.173],[1.213,.237,.167],[1.288,.129,.137]]),y(f,0,1.192,.213,.077),x(f,t?3181279:e?12991012:Ao,0,1.192,.243,.025,.032,.017);for(let A of hs){let T=u(f,"leg"+A,.116*A,.787,0),F=A*.12;x(T,t?Bs:Nn,F,.528,0,.092,.276,.096),p(T,n?Bs:Xa,[[.056,.094,.094,F],[.172,.079,.084,F],[.39,.094,.098,F],[.454,.099,.104,F]]),p(T,n?qa:ci,[[.39,.1,.101,F],[.436,.102,.109,F]]),x(T,n?Bs:Xa,F,.088,.054,.111,.088,.154),x(T,3744818,F,.034,.057,.112,.034,.156),n&&x(T,qa,F,.114,.121,.109,.065,.096);let k=u(f,"arm"+A,A*.224,1.184,0),G=u(k,"hand"+A,A*.286,1.005,0);x(k,n?Bs:e?Nn:o,A*.248,1.099,0,.091,.157,.105,A*.316),n&&(x(k,qa,A*.262,1.177,0,.14,.104,.161,A*.22),x(k,ci,A*.284,1.127,0,.123,.03,.152,A*.22)),p(G,n?qa:e?Nn:o,[[.823,.087,.091,A*.338,.032],[.921,.094,.096,A*.316,.016],[1.056,.074,.077,A*.283]]),p(G,e?o:ci,[[.814,.091,.099,A*.337,.035],[.853,.089,.095,A*.334,.03]]),x(G,n?Xa:bh,A*.354,.769,.059,.069,.082,.074),x(G,n?Xa:bh,A*.332,.785,.111,.035,.046,.038)}for(let A of h){let T=new se;T.setAttribute("position",new Yt(A.xyz,3)),T.setAttribute("color",new Yt(A.rgb,3)),T.setIndex(A.index),T.computeVertexNormals();let F=new jt(T,sy);F.castShadow=!0,A.node.add(F)}return l.scale.setScalar(c),{root:l,eyes:v}}function i0(i){if(!["baker","guard","steward"].includes(i))throw new Error("Unknown court resident: "+i);xu.has(i)||xu.set(i,ry(i));let t=xu.get(i),e=t.root.clone(),n=f=>e.getObjectByName(f),s=n("body"),r=n("head"),o=n("face"),a=n("tail"),c=hs.map(f=>({s:f,leg:n("leg"+f),arm:n("arm"+f),hand:n("hand"+f)})),l=i==="guard"?1.7:i==="baker"?3.8:.13,h=0;function u(f,d,g){let x=f+l,p=d?Se(8*x):0;h+=((g?1:0)-h)*.19;let m=h;o.material=t.eyes[x%4.23<.125?1:0],s.position.y=.82+(d?.048*Math.abs(p):0),r.position.y=.61+.007*Se(x*2.7),s.rotation.y=-p*.091,r.rotation.set(.025*Se(x*2.6)+m*.091,.138*Se(x*1.3)*(1-m),.027*Se(2*x)+m*.07),a&&(a.rotation.x=.06*Se(3*x)+p*.121);for(let{s:y,leg:R,arm:w,hand:S}of c){R.rotation.x=y*p*.44,w.rotation.x=-y*p*.38-.038;let E=y===1?m:0;w.rotation.z=E*1.01+y*.029*Se(2.7*x),S.rotation.z=E*(1.42+.27*Se(7*x)),S.rotation.x=-.104-.48*E}}return u(0,!1,!1),{root:e,animate:u}}var s0={sword:"\u65C5\u4EBA\u77ED\u5251",hoe:"\u9504\u5934",water:"\u6D12\u6C34\u58F6",axe:"\u4F10\u6728\u65A7",pick:"\u77FF\u9550",rod:"\u9493\u7AFF",seeds:"\u79CD\u5B50\u888B",wood:"\u6728\u6750",stone:"\u77F3\u6599",crystal:"\u661F\u6676",coin:"\u91D1\u5E01",bread:"\u9762\u5305",carrot:"\u80E1\u841D\u535C",wheat:"\u5C0F\u9EA6",berry:"\u8349\u8393",fish:"\u9C9C\u9C7C",egg:"\u9E21\u86CB",milk:"\u725B\u5976"};var fs={carrot:{time:2,cost:6},wheat:{time:1,cost:4},berry:{time:3,cost:9}},r0={cottage:{name:"\u5C71\u9E93\u6C11\u5C45",cost:{coin:85,wood:5,stone:3},benefit:"\u6BCF\u7EA7\u5BB9\u7EB3 4 \u4EBA\uFF0C\u6BCF\u5929\u5438\u5F15\u65B0\u5C45\u6C11\u3002",points:2},mill:{name:"\u98CE\u8F66\u78E8\u574A",cost:{coin:120,wood:8,stone:4,wheat:2},benefit:"\u6BCF\u7EA7\u6BCF\u5929\u7528 1 \u4EFD\u5C0F\u9EA6\u70E4 2 \u4E2A\u9762\u5305\uFF0C\u89E3\u9501\u5976\u725B\u3002",points:3},smith:{name:"\u661F\u706B\u953B\u9020\u574A",cost:{coin:155,wood:4,stone:7,crystal:1},benefit:"\u6BCF\u7EA7\u589E\u52A0 5 \u70B9\u653B\u51FB\u529B\uFF0C\u56DE\u98CE\u65A9\u989D\u5916\u589E\u52A0 3 \u70B9\u4F24\u5BB3\u3002\u5EFA\u6210\u540E\u53EF\u5347\u7EA7\u6D12\u6C34\u58F6\u3002",points:4},market:{name:"\u6E56\u7554\u96C6\u5E02",cost:{coin:100,wood:6,stone:2,carrot:2},benefit:"\u6BCF\u7EA7\u63D0\u5347 10% \u552E\u4EF7\uFF0C\u589E\u52A0\u6BCF\u65E5\u7A0E\u6536\u3002",points:3}},o0={slime:{name:"\u9732\u73E0\u56E2\u5B50",hp:32,atk:5,xp:17,reward:{coin:15,crystal:1}},mushroom:{name:"\u8DF3\u8DF3\u83C7",hp:46,atk:9,xp:26,reward:{coin:21,wood:3,berry:1}},wolf:{name:"\u971C\u5F71\u72FC",hp:85,atk:13,xp:48,reward:{coin:40,stone:4,crystal:2}}},Sh=[["forest","slime",29,62],["forest","mushroom",68,55],["forest","wolf",54,41],["coast","slime",70,60],["coast","mushroom",25,49]];function a0(i,t){let e=i.plots[t];return e.type==="grass"?["\u7FFB\u571F","hoe"]:e.type==="soil"?["\u79CD"+s0[i.sowing],"seeds"]:e.age>=fs[e.type].time?["\u6536\u83B7"+s0[e.type],"harvest"]:e.water?["\u8FD8\u9700 "+(fs[e.type].time-e.age)+" \u5929 \xB7 \u5DF2\u6D47\u6C34","wait"]:["\u6D47\u6C34","water"]}var _u={baker:{name:"\u9EA6\u7A57",role:"\u9762\u5305\u5E08",bit:1,icon:"wheat",project:"\u5171\u98DF\u957F\u684C",star:"\u4E30\u7A57",cost:{wheat:2,egg:1},condition:"\u6536\u83B7 3 \u4EFD\u4F5C\u7269",progress:i=>Math.min(3,i.stats.harvest),target:3,story:"\u6E05\u6668\u7684\u7B2C\u4E00\u7089\u9762\u5305\uFF0C\u603B\u6709\u4E2A\u5B69\u5B50\u8DB4\u5728\u7A97\u8FB9\u7B49\u3002\u501F\u6211\u4E9B\u65B0\u9EA6\u548C\u9E21\u86CB\u5427\uFF0C\u6211\u60F3\u5728\u949F\u697C\u4E0B\u6446\u4E00\u5F20\u957F\u684C\uFF0C\u8C01\u90FD\u80FD\u6765\u5403\u3002",thanks:"\u6709\u4EBA\u5F00\u59CB\u5F80\u957F\u684C\u4E0A\u653E\u81EA\u5BB6\u679C\u9171\u4E86\u3002\u7B49\u6625\u5929\u8FC7\u53BB\uFF0C\u54B1\u4EEC\u518D\u70E4\u4E00\u7089\u8349\u8393\u6D3E\u3002",gift:"\u4ECA\u5929\u7684\u519C\u7530\u5168\u90E8\u6D47\u6C34\uFF0C\u65B0\u64AD\u7684\u79CD\u5B50\u4E5F\u80FD\u5F97\u5230\u704C\u6E89\u3002",hint:"\u5728\u519C\u5E84\u6536\u9EA6\uFF0C\u7528 1 \u4EFD\u5C0F\u9EA6\u5582\u9E21\u53D6\u86CB\u3002",stops:[[-5.4,-1.4],[-3.7,-3.8],[-5.7,.5]],routine:["\u51C6\u5907\u65E9\u9910","\u5206\u9001\u5348\u9910","\u6536\u62FE\u9910\u5177"]},steward:{name:"\u6D1B\u6069",role:"\u6267\u653F\u5B98",bit:4,icon:"cottage",project:"\u6E56\u706F\u8857\u5E02",star:"\u5320\u5FC3",cost:{fish:1,berry:1},condition:"\u5EFA\u9020 1 \u680B\u5C71\u9E93\u6C11\u5C45",progress:i=>Number(i.plotsTown.some(t=>t?.type==="cottage")),target:1,story:"\u65B0\u4F4F\u6237\u642C\u6765\u540E\uFF0C\u901A\u5F80\u6E56\u8FB9\u7684\u8DEF\u8FD8\u662F\u9ED1\u7684\u3002\u6211\u6253\u7B97\u529E\u4E00\u573A\u591C\u5E02\uFF0C\u7528\u70E4\u9C7C\u548C\u8349\u8393\u62DB\u5F85\u6765\u88C5\u706F\u7684\u5DE5\u5320\u3002",thanks:"\u6628\u591C\u6211\u4ECE\u57CE\u697C\u671B\u4E0B\u53BB\uFF0C\u6E56\u5CB8\u4E0A\u5168\u662F\u91D1\u8272\u7684\u5C0F\u706F\u3002\u6728\u5320\u4EEC\u8BF4\uFF0C\u4EE5\u540E\u4F60\u8981\u52A8\u5DE5\uFF0C\u5C3D\u7BA1\u6765\u627E\u4ED6\u4EEC\u3002",gift:"\u4ECA\u5929\u65B0\u5EFA\u548C\u5347\u7EA7\u5EFA\u7B51\u7684\u91D1\u5E01\u8D39\u7528\u51CF\u5C11 25%\uFF0C\u6750\u6599\u7528\u91CF\u4E0D\u53D8\u3002",hint:"\u6309 B \u5EFA\u6C11\u5C45\uFF0C\u5728\u955C\u6708\u6E56\u9493\u9C7C\uFF0C\u56DE\u519C\u5E84\u91C7\u8349\u8393\u3002",stops:[[1.65,-3.4],[1.86,-1.6],[-1.95,-3.9]],routine:["\u6838\u5BF9\u6237\u7C4D","\u63A5\u89C1\u65C5\u4EBA","\u70B9\u4EAE\u8857\u706F"]},guard:{name:"\u5E0C\u96C5",role:"\u5DE1\u6797\u9A91\u58EB",bit:2,icon:"crystal",project:"\u5C71\u8DEF\u70FD\u706B",star:"\u5B88\u671B",cost:{wood:2,crystal:1},condition:"\u51FB\u8D25 2 \u53EA\u9B54\u7269",progress:i=>Math.min(2,i.stats.kill),target:2,story:"\u96FE\u4E00\u91CD\uFF0C\u8FDE\u9A6C\u513F\u4E5F\u8BA4\u4E0D\u51FA\u5F52\u9014\u3002\u628A\u661F\u6676\u9576\u5728\u5C71\u53E3\u7684\u706F\u67F1\u4E0A\uFF0C\u5DE1\u6797\u961F\u5C31\u80FD\u62A4\u9001\u6700\u540E\u4E00\u73ED\u8D27\u8F66\u56DE\u57CE\u4E86\u3002",thanks:"\u6797\u95F4\u7684\u706F\u4E00\u76CF\u63A5\u4E00\u76CF\u4EAE\u4E86\u3002\u542C\u89C1\u5C71\u9698\u90A3\u8FB9\u7684\u53F7\u58F0\u4E86\u5417\uFF1F\u4ED6\u4EEC\u5E73\u5B89\u56DE\u6765\u4E86\u3002",gift:"\u4ECA\u5929\u653B\u51FB\u529B\u63D0\u9AD8 6 \u70B9\uFF0C\u661F\u8292\u65A9\u6D88\u8017 3 \u70B9\u4F53\u529B\uFF0C\u95EA\u907F\u6D88\u8017 2 \u70B9\u4F53\u529B\uFF0C\u91D1\u8272\u53CD\u51FB\u65F6\u673A\u5EF6\u957F 0.2 \u79D2\u3002",hint:"\u53BB\u96FE\u6749\u5C71\u8C37\u4F10\u6728\u3001\u51FB\u8D25\u9732\u73E0\u56E2\u5B50\u6216\u5F00\u91C7\u661F\u5CA9\u3002",stops:[[5.7,-.65],[5.25,-3.9],[4.1,-.4]],routine:["\u4EA4\u63A5\u6668\u5C97","\u6821\u9605\u5DE1\u903B\u56FE","\u5B88\u591C\u5DE1\u67E5"]}},HM=Object.keys(_u);var Ai=15376960,ki=16768640,us=7354918,f0=3097170,oy=14862500,ay=Math.PI*2;function u0(i,t){let e=As.clamp((1.2-i.aspect)/.74,0,1);if(t.lens){i.position.set(-13.65,6.92,-3.64);let s=t.lens===2;return s?i.lookAt(go,4,-53):i.lookAt(24,6.58,-46),(s?22:25)+e*(s?19:23)}let n=.14+.358*e;return i.position.set(-12.98-7.62*e,8.25+.27*e,10.6),i.lookAt(i.position.x+Math.sin(n)*25,i.position.y-1.68-1.12*e,10.6-Math.cos(n)*25),54+e*9}function d0(i,t){let e=new ie,n=t("wind-house-"+i,({add:h,box:u,oval:f,cone:d})=>{for(let g=0;g<3;g++)u(g===2?15191979:g===1?11968907:8878705,0,.073+g*.15,0,3.66-g*.29,.16,2.83-g*.37);for(let g of[-1,1]){let x=g*1.19;for(let p of[-.61,.61]){let m=i?2.66:1.04+.42*g+p*.53;u(12028775,x,.56,p,.6,.24,.6),u(f0,x,.72,p,.52,.115,.52);for(let y=0;y<Math.round(m/.34);y++){let R=y%2?.412:.438;u([oy,16771257,15519139][y%3],x,.94+.333*y,p,R,.326,R)}if(!i){u(8030800,x,.79+Math.round(m/.34)*.333,p,.49,.1,.5,-.08);for(let y=0;y<4;y++)f(y%2?10007873:6652996,x+.11*y-.19,.75+Math.round(m/.34)*.333-.037*y,p+.19,.119,.159,.087);continue}u(us,x,2.15,p,.464,2.71,.464),u(15386256,x,2.17,p,.47,2.47,.49);for(let y of[.91,2.77,3.13,3.39])u(us,x,y,p,.54,.113,.54),u(Ai,x,y+.069,p,.55,.031,.55);u(f0,x,2.01,p,.31,1.23,.514),u(1275780,x,2.01,p,.259,1.18,.52),u(Ai,x,2.07,p,.22,.22,.54,Math.PI/4),u(ki,x,2.07,p,.12,.12,.55,Math.PI/4);for(let y of[-.34,.34])f(ki,x,2.07+y,p,.033,.135,.28);u(us,x*.74,3.06,p,.17,1.08,.217,g*.73),u(us,x,3.53,p,1.06,.22,.25),u(Ai,x,3.64,p,1.13,.058,.27)}if(i){u(us,x,3.51,0,.55,.22,2.73),u(us,x*.56,3.65,0,1.4,.26,.35);for(let p of[-1.2,1.2])f(ki,1.56*g,3.65,p,.081,.15,.081),u(Ai,1.56*g,3.43,p,.021,.4,.021),d(15305021,1.56*g,3.21,p,.102,.23),f(ki,1.56*g,3.06,p,.049,.064,.049)}}if(!i){u(us,-.23,.65,0,2.37,.28,.4,-.14),u(9659459,.91,1.01,.13,.26,1.43,.3,-.65);for(let g of[-1,1])u(11309164,.57*g,.56,.82,.53,.24,.36,g*.16);h(new gn(.23,.062,8,20),Ai,-.17,1.05,0);return}u(us,0,3.78,0,3.82,.24,2.91),u(Ai,0,3.93,0,3.98,.095,3.02);for(let g=0;g<7;g++){let x=2.1*(1-g/7)**1.48+.11,p=2.1*(1-(g+1)/7)**1.48+.11,m=new we(p*1.414,x*1.414,.325,4,1,!1,Math.PI/4).scale(1,1,.755);h(m,[2179431,1532298,2260384,3380903,2459545,3836329,2193032][g],0,4.133+g*.282,0);for(let y of[-1,1])for(let R of[-1,1]){let w=new K(y*x,3.98+g*.282,R*.755*x),S=new K(y*p,4.29+g*.282,R*.755*p),E=w.clone().lerp(S,.5),C=new sn().setFromUnitVectors(new K(0,1,0),S.clone().sub(w).normalize());h(new we(.04,.047,w.distanceTo(S)+.03,6).applyQuaternion(C),Ai,E.x,E.y,E.z)}}d(Ai,0,6.33,0,.16,.77),f(ki,0,6.53,0,.11,.13,.11),h(new gn(.206,.037,7,24),Ai,0,6.86,0),f(ki,0,6.89,0,.056,.347,.054),f(ki,0,6.89,0,.27,.04,.044),u(Ai,0,3.78,1.51,.411,.411,.17,Math.PI/4),u(4571325,0,3.78,1.61,.252,.252,.085,Math.PI/4)});e.add(n);let s=new ie;s.position.y=i?3.5:1.02,i||(s.position.x=-.23);let r=t("wind-bronze-"+i,({add:h,oval:u})=>{let f=i?15770928:6717297,d=[[.032,-.12],[.26,-.19],[.43,-.35],[.458,-.6],[.49,-.95],[.54,-1.16],[.661,-1.32],[.661,-1.39],[.573,-1.39],[.444,-1.19],[.367,-.38],[0,-.23]];h(new ga(d.map(g=>new Xt(...g)),32),f,0,0,0);for(let[g,x]of[[.456,-.46],[.498,-.95],[.535,-1.12],[.65,-1.36]])h(new gn(g,.032,6,28),i?ki:12228950,0,x,0,Math.PI/2);if(i)for(let g=0;g<12;g++){let x=ay*g/12;u(g%2?ki:9063715,.479*Math.sin(x),-.719,.479*Math.cos(x),.068,g%2?.129:.164,.066)}h(new gn(.146,.049,8,16),f,0,-.12,0)});if(i||(r.position.y=.13,r.rotation.z=1.37,r.scale.setScalar(.83)),s.add(r),e.add(s),!i)return{root:e};let o=t("wind-tongue",({box:h,oval:u})=>{h(us,0,-.85,0,.047,1.5,.047),u(8993047,0,-1.46,0,.14,.171,.149),h(Ai,0,-1.82,0,.036,.57,.036),u(ki,0,-2.08,0,.103,.112,.104);for(let f of[-1,1])h(14370605,.076*f,-2.328,0,.093,.408,.039,f*.26)});s.add(o);let a=t("wind-glint",({oval:h})=>{h(16771956,0,0,0,.037,.135,.034),h(16774592,0,0,0,.116,.034,.034)}),c=Array.from({length:24},()=>{let h=a.clone();return h.castShadow=!1,h.raycast=()=>{},e.add(h),h});function l(h,u){let f=Math.sin(h*1.85)*.038+Math.sin(u*6.23)*.56*Math.exp(-u*.88);s.rotation.z=f,o.rotation.z=-f*1.44;for(let[d,g]of c.entries()){let x=(u-d*.045)/2.29;if(g.visible=x>=0&&x<1,!g.visible)continue;let p=d*2.4+x*3,m=5.35*x+.34;g.position.set(m*Math.cos(p),2.23+Math.sin(d*9)*x+3*x*x,m*Math.sin(p)),g.scale.setScalar(Math.sin(x*Math.PI)*1.35),g.rotation.y=h+d}}return{root:e,tick:l}}var p0=Ni("lake"),ds={x:p0.x-3.46,z:p0.end+1.63},wh=go+2.01-ds.x,Th=-44.3-ds.z,m0=Math.hypot(wh,Th),Eh=Math.atan2(wh,Th),cy=3.08;var x0=i=>Math.min(i.post?.trips||0,3);function Ah(i,t=0){let e=t*cy*Math.max(0,Math.min(1,i*7,(1-i)*7));return{x:ds.x+i*wh-e*Th/m0,z:ds.z+i*Th+e*wh/m0}}var vn=16760914,li=6698273,Io=13596984,Ch=16773074,vr=1206135,Po=12662322,{PI:zs,sin:Os,cos:Ro}=Math;function _0(i,t){return t("post-house-"+i,({box:e,oval:n,add:s,cone:r})=>{for(let o=0;o<2;o++)e(o?14140571:9208684,0,.093+o*.18,0,1.46-o*.24,.19,1.2-o*.2);e(li,0,.71,0,.49,.81,.49),e(vr,0,.74,0,.52,.41,.52);for(let o of[.51,.96,1.12])e(vn,0,o,0,.54,.06,.54);e(Po,0,1.63,0,1.12,1,.76),e(7678006,0,1.63,.38,.92,.8,.044),e(Po,0,1.62,.39,.84,.72,.05),e(vn,0,1.84,.456,.58,.13,.06),e(li,0,1.84,.49,.51,.071,.025),e(Ch,0,1.51,.446,.41,.241,.037);for(let o of[-1,1])e(Io,.094*o,1.552,.469,.24,.023,.02,.52*o);if(e(vr,0,2.16,0,1.34,.126,.96),s(new we(.096,1.07,.57,4,1,!1,zs/4).scale(1,1,.69),2261637,0,2.48,0),r(vn,0,2.85,0,.122,.38),i>1)for(let o=0;o<2;o++){let a=o?-.83:.83;e(Io,a,.36,0,.51,.52,.67);for(let c=0;c<5;c++)n(o?16158106:16770962,a+.21*Os(c*2.4),.73,.21*Ro(c*2.4),.12,.21,.12)}i>2&&(e(li,.63,2.57,0,.073,2.92,.073),e(Po,.98,3.59,0,.77,.72,.056),e(vn,.98,3.6,0,.28,.28,.065,zs/4),n(vn,.63,4.06,0,.099,.125,.099))})}function y0(i,t){let e=new ie,n=new ie,s=new ie;e.add(n),i.add(s),s.visible=!1;let r=t("paper-gull",({box:f,add:d,oval:g})=>{let x=p=>.977*(1-.69*p*p-.23*p*p*p);for(let p=0;p<18;p++){let m=-1+(p+.5)/9,y=m*2.02,R=x(m),w=.23*m*m+.085*m;f(p%3===1?14653523:15117669,0,.316+w,y,R*1.86,.121,.23);for(let S of[-1,1]){let E=Math.atan((x(m+.038)-x(m-.038))/.15352)*S;for(let[C,P,_,v]of[[-.18,.77,.28,li],[.017,.89,.162,8534301],[.18,.96,.18,vr],[.31,1,.132,2394264],[.405,1.02,.066,vn],[.487,1.03,.124,li],[.56,1.04,.06,Io]])d(new $e(.134,_,.284),v,S*R*P,C+w,y,0,E,-S*.21);p%4===0&&g(vn,S*(R+.074),w+.215,y,.055,.068,.068)}}for(let p of[-1,1])f(li,p,.753,.149,.093,.49,.112),f(vn,p,.964,.149,.136,.086,.142);f(li,0,.26,-1.98,1.08,.72,.114),f(vr,0,.36,-2.05,.96,.358,.061),f(vn,0,.39,-2.09,.269,.269,.07,zs/4),f(li,0,.48,1.98,.203,1.23,.16,-.02),g(vn,0,1.12,1.98,.16,.182,.174);for(let p of[-1,1]){let m=p*.384;f(Io,m,.767,-1.24,.66,.576,.659);for(let y of[.53,1.018])f(li,m,y,-1.24,.68,.068,.687);for(let y of[-1.51,-.964])f(16764803,m,.76,y,.696,.63,.075);f(vr,m,.767,-1.24,.111,.68,.738),f(vn,m,.75,-1.632,.124,.121,.053,zs/4)}f(li,.626,1.308,1.02,.052,1.67,.051),f(Po,.65,1.87,.66,.062,.412,.75),f(Ch,.65,1.86,.669,.072,.21,.345),g(vn,.626,2.23,1.02,.087,.103,.087)});n.add(r);let o=[],a=[],c=new K,l=new K;for(let f of[-1,1]){let d=t("river-oar-"+f,({box:g,oval:x})=>{g(Io,.62*f,0,0,2.77,.062,.062),x(li,-.67*f,0,0,.135,.046,.046),x(15180633,1.93*f,0,0,.404,.065,.166),g(vr,1.99*f,0,0,.155,.119,.335),x(vn,0,0,0,.13,.137,.14)});d.position.set(f,1.027,.149),a.push(new K),n.add(d),o.push(d)}let h=[];for(let f=0;f<5;f++){let d=t("letter-marker",({box:x,oval:p,add:m,cone:y})=>{for(let R of[-1,1]){let w=R*1.42;p(vr,w,.026,0,.26,.263,.265),x(li,w,.475,0,.059,.925,.058),x(vn,w,.88,0,.21,.071,.215),p(Ch,w,1.16,0,.17,.269,.165),y(Po,w,1.48,0,.265,.31)}m(new gn(1.294,.044,6,44),vn,0,1.026,0);for(let R of[2.34,2.53])p(16770702,0,R,0,.073,.133,.072)}),g=t("wind-letter",({box:x,oval:p})=>{x(11294505,0,0,0,1.026,.679,.08),x(Ch,0,0,0,.961,.59,.103);for(let m of[-1,1]){x(Io,m*.232,.146,-.056,.551,.035,.032,.54*m),x(14594408,m*.287,-.155,-.057,.442,.021,.032,-.659*m);for(let y=0;y<3;y++)p(16772509,m*(.62-y*.025),.151-y*.107,0,.19-y*.036,.081,.069,0,0,.37*m)}p(Po,0,-.018,-.077,.122,.125,.054),x(vn,0,-.012,-.135,.107,.115,.023,zs/4)});d.castShadow=g.castShadow=!1,s.add(d,g),h.push({lantern:d,letter:g})}function u(f,d,g){let x=f?Ah(f.t,f.lane):ds,p=As.smoothstep(f?.t||0,.851,.985),m=As.lerp(Eh,-zs-.115,p),y=(f?.turn||0)*(1-p);e.position.set(x.x,bi+.038*Os(2.5*d),x.z),e.rotation.y=f?m-y*.265:zs,n.rotation.set(.042*Os(2.73*d),0,.028*Ro(2.97*d)+y*.092);for(let[P,_]of o.entries()){let v=P?1:-1;if(!f){_.rotation.set(0,v*1.48,-v*.245);continue}let b=d*4.42,M=.182*Os(b)*(1+v*y*.22),D=.35+.096*Ro(b);l.set(v*Math.sqrt(.67*.67-D*D-M*M),-D,-M),a[P].copy(_.position).sub(l),n.localToWorld(a[P]),_.quaternion.setFromUnitVectors(c.set(v,0,0),l.normalize())}if(s.visible=!!f,!f)return;for(let P=0;P<h.length;P++){let _=f.gates[P],{lantern:v,letter:b}=h[P],M=f.t-_.t;v.visible=M<.052,b.visible=_.hit?M<.049:M<.05,v.position.set(_.x,bi+.063*Os(d*3+P),_.z),v.rotation.y=Eh;let D=_.hit?Math.max(0,M)/.049:0;b.position.copy(v.position),b.position.y+=1.37+.173*Os(d*2.6+P)+3*D,b.rotation.set(0,Eh+D*zs*2,.158*Ro(d*2.53+P)),b.scale.setScalar(1-D)}let R=Math.max(0,1-g.aspect),w=7.45+6*R,S=Ah(f.t,f.lane*.39),E=Ah(f.t,f.lane*.52),C=2.86*Math.max(0,1-f.t*6)**2;return g.position.set(E.x-w*Os(m)-C,4.73+1.95*R,E.z-w*Ro(m)),g.lookAt(S.x+3.01*Os(m),1.018,S.z+3.01*Ro(m)),e.position}return{boat:e,tick:u,course:s,hands:a}}var yu=Sh.length,v0=[...Sh,["forest","wolf",44,60]];var ly={name:"\u971C\u51A0\u72FC",hp:182,atk:19,xp:70,reward:{coin:105,crystal:3,wood:5}},M0=i=>i===yu?ly:o0[Sh[i][1]];var Mr=i=>Math.max(0,Math.min(i,1));function b0(i){let{battle:t,impact:e,now:n,cut:s}=i;if(!t)return null;let r=t.threat||e?.attack;if(!r)return null;let o=n-r.at,a=Mr((n-r.began)/(r.at-r.began)),c=Mr(a*1.75)*Mr(-o/.3),l=Math.sin(Math.PI*Mr((o+.23)/.62)),h=Math.sin(Math.PI*Mr((o+.62)/.62)),u=s?.index===t.index?Math.sin(Math.PI*Mr((n-s.time)/.31)):0,f=r.kind==="lane",d=r.kind==="ring",g=(f?Math.min(3.15,r.length*.46)*l-.23*c:0)-.17*u;return{dx:Math.sin(r.aim)*g,dz:Math.cos(r.aim)*g,aim:r.aim,lift:d?h*1.72:f?l*.36:h*.55,roll:u*.18+(f?0:c*.1),pitch:f?-.19*l+.16*c:0,turn:d?2*Math.PI*Mr((o+.62)/.72):0,squash:1-(f?.13:.24)*c+.16*h-.15*u}}var{sin:hi,cos:br,PI:Sr}=Math,hy=Sr*2,Ih=i=>Math.max(0,Math.min(i,1)),Rh=(i,t=1)=>new Me({color:i,side:ae,transparent:!0,opacity:t,depthWrite:!1}),vu=i=>{let t=new ie;return i.add(t),t};function Lo(i,t,e){let n=new jt(t,e);return i.add(n),n}function fy(i){let t={radius:{value:1},reach:{value:0},phase:{value:0},clock:{value:0},state:{value:0}},e=new rn({uniforms:t,transparent:!0,depthWrite:!1,side:ae,vertexShader:`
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
    `}),n=Lo(i,new on(11,16).rotateX(-Sr/2).translate(0,0,2),e);return n.renderOrder=3,(s,r)=>{let o=s?.threat;n.visible=!!o,o&&(n.position.set(o.start.x,.074,o.start.z),n.rotation.y=o.aim,t.radius.value=o.radius,t.reach.value=o.length,t.phase.value=Ih((r-o.began)/(o.at-o.began)),t.clock.value=r,t.state.value=s.parry?2:r>=o.gold?1:0)}}function Mu(i,t){let e=[],n=[];for(let r=0;r<=46;r++){let o=r/46,a=(o-.5)*3.92,c=hi(o*Sr);for(let h of[t,t-i*c])e.push(hi(a)*h,.18*hi(2*a),br(a)*h);let l=r*2;r&&n.push(l-2,l-1,l,l,l-1,l+1)}let s=new se;return s.setAttribute("position",new Yt(e,3)),s.setIndex(n),s}function S0(i){let t=vu(i),e=fy(t),n=[1,-1].map(g=>{let x=vu(t),p=vu(x),m=Lo(p,Mu(.34,1),Rh(16765274)),y=Lo(p,Mu(.064,1.008),Rh(16776683)),R=Lo(p,Mu(.031,1.09),Rh(16770965));return{side:g,pivot:x,arc:p,band:m,core:y,fine:R}}),s=Lo(t,new ei(.959,1,80).rotateX(-Sr/2),Rh(16773038)),r=Lo(t,new He(.51),new Pn({color:8385791,emissive:1410518,roughness:.2})),o=new Qn(new He,new Me,224);o.instanceMatrix.setUsage(sr),o.frustumCulled=!1,t.add(o);let a=new Le,c=new Zt;function l(g,x,p,m,y,R,w,S,E=0){a.position.set(g,x,p),a.scale.set(m,y,R),a.rotation.set(0,E,w,"YXZ"),a.updateMatrix(),o.setMatrixAt(o.count,a.matrix),o.setColorAt(o.count++,c.setHex(S))}function h(g,x,p,m,y){l(g,x,p,.15*m,m,.15*m,0,y),l(g,x,p,.73*m,.12*m,.12*m,0,16776418),l(g,x,p,.12*m,.12*m,.73*m,0,16776418)}function u(g,x,p,m,y){if(!(x<0||x>=1))for(let R=0;R<p;R++){let w=2.4*R,S=.13+(R%6*.45+.51)*x,E=g.x+br(w)*S,C=g.z+hi(w)*S,P=y+x*(1.4+.53*(R%5))-x*x*1.62,_=(.07+.031*(R%4))*(1-x*x);R%3===0?h(E,P,C,_*1.8,m):l(E,P,C,_*.39,_*1.7,_*.32,w+x*5,R%2?m:16776161)}}function f(g,x){if(x<0||x>=1)return;let p=g.to.x-g.from.x,m=g.to.z-g.from.z,y=Math.atan2(p,m),R=Math.hypot(p,m);for(let w=-2;w<=2;w++){let S=Ih((1-x)*1.4)*Ih(g.progress*2.2),E=.46+.16*x-.034*Math.abs(w),C=hi(x*Sr+w)*.33;l(g.from.x+p*E+C*br(y),.83+.26*w,g.from.z+m*E-C*hi(y),.063*S,.054*S,R*.54*S,0,w===0?16776418:7864314,y)}u(g.from,x,11,7405557,.28)}function d({attack:g,counter:x},p){if(p<0||p>=1)return;let{start:m,end:y,length:R,aim:w}=g,S=hi(Math.sqrt(p)*Sr),E=R?1.95:g.radius;s.visible=!0,s.material.color.setHex(x?9175030:16771489),s.position.set(m.x,.13,m.z),s.scale.setScalar(.26+p*E),s.material.opacity=1-p*p;for(let C=0;C<24;C++){let P=C/24,_=P*hy,v=(C%2?1:-1)*(.74+.16*hi(C*8)),b=R?m.x+(y.x-m.x)*P+br(w)*v:m.x+E*br(_)*(.67+.32*p),M=R?m.z+(y.z-m.z)*P-hi(w)*v:m.z+E*hi(_)*(.67+.32*p),D=S*(C%3===0?.64:.37),O=g.kind==="ring"&&!x?16759370:6610175;l(b,D*.8,M,.29*D,D,.3*D,.28*br(_),C%2?16774617:O,_)}}return function(x){if(t.visible=!!x&&(!!x.battle||x.now-x.defeat?.time<.92),!t.visible)return;let{battle:p,cut:m,dash:y,impact:R,defeat:w,now:S}=x;e(p,S),s.visible=!1,r.visible=!1,o.count=0;let E=p?.threat;if(E?.kind==="pool"){let P=Ih(1-(E.at-S)/.75);r.position.set(E.start.x,.46+3.22*(1-P*P),E.start.z),r.rotation.y=S*2,r.scale.set(.8,1.32,.8),r.visible=!0;for(let _=0;_<5;_++)h(E.start.x+.54*hi(_*3+S),r.position.y+_*.23,E.start.z+.54*br(_*3+S),.12,9108223)}R&&d(R,(S-R.time)/.61),y&&f(y,(S-y.time)/.62);let C=m?(S-m.time)/(m.until-m.time):2;for(let{side:P,pivot:_,arc:v,band:b,core:M,fine:D}of n){if(_.visible=C>=0&&C<1&&(P===1||m.kind!=="normal"),!_.visible)continue;let O=m.to.x-m.from.x,A=m.to.z-m.from.z,T=Math.min(2.34,Math.max(1.3,Math.hypot(O,A)*.78)),F=m.kind==="counter"?2617316:m.kind==="skill"?16752924:16770731;_.position.set(m.to.x-O*.27,1.03,m.to.z-A*.27),_.rotation.y=Math.atan2(O,A),v.rotation.set(.16,P*(C-.46)*2.26,P*(P===1?.42:.61),"ZXY"),v.scale.setScalar(T*(.74+.35*hi(Sr*C))),b.material.color.setHex(F),D.material.color.setHex(F),M.material.opacity=1-C*C,b.material.opacity=.78*(1-C*C),D.material.opacity=1-C,P===1&&u(m.to,C,14,F,1.09)}w&&u(w.at,(S-w.time)/.87,32,16766028,.46),o.visible=o.count>0,o.visible&&(o.instanceMatrix.needsUpdate=!0,o.instanceColor.needsUpdate=!0)}}var bu=new Map,wu="#edaa46",T0="#fff1aa",uy="#224375",Su="#1b2a54";function w0(i,t){let e=document.createElement("canvas");return e.width=i,e.height=t,e.getContext("2d")}function Ya(i,t,e,n){i.fillStyle=T0,i.beginPath();for(let s=0;s<8;s++){let r=s*Math.PI/4,o=s%2?n*.29:n;i.lineTo(t+o*Math.sin(r),e-o*Math.cos(r)*1.25)}i.fill()}function dy(i){let t=(n,s)=>{i.fillStyle=n,i.fill(new Path2D(s))},e=i.createLinearGradient(0,0,194,10);[Su,"#2966a2",uy,"#447abe",Su].forEach((n,s)=>e.addColorStop(s/4,n)),t(wu,"M0 0H192V230L96 302 0 230Z"),t(e,"M5 0H187V226L96 292 5 226Z"),i.strokeStyle=T0,i.lineWidth=2,i.stroke(new Path2D("M14 0V219L96 279 178 219V0 M5 14H187"));for(let n of[1,-1])i.save(),i.translate(96,0),i.scale(n,1),t("#f2f9ff","M-1 111L21 109 61 77 57 131 74 149 55 148 67 170 36 164 43 177 22 188 12 205 -1 215Z"),t(wu,"M35 112L52 94 48 124Z"),t("#6cb8da","M-1 106L18 107 39 133 16 150 -1 180Z"),t(Su,"M16 150L44 143 35 155 23 157Z M-1 195L10 195 -1 206Z"),i.restore();Ya(i,96,61,24),Ya(i,96,126,12),Ya(i,96,245,13);for(let n of[35,157])for(let s of[49,203])Ya(i,n,s,6)}function py(i){let t=e=>24+110*Math.sin(e*Math.PI/960);i.lineWidth=6,i.strokeStyle="#885337",i.beginPath();for(let e=0;e<=960;e+=4)i.lineTo(e,t(e));i.stroke();for(let e=0;e<13;e++){let n=48+72*e;i.save(),i.translate(n,t(n)),i.rotate(Math.atan(.36*Math.cos(n*Math.PI/960))),i.fillStyle=wu,i.beginPath(),i.moveTo(-31,0),i.lineTo(31,0),i.lineTo(0,90),i.fill(),i.fillStyle=["#227885","#c45344","#3867a1"][e%3],i.beginPath(),i.moveTo(-27,4),i.lineTo(27,4),i.lineTo(0,79),i.fill(),Ya(i,0,27,12),i.restore()}}function E0(i){if(!bu.has(i)){let t=i==="wolf",e=t?w0(192,304):w0(960,232);t?dy(e):py(e),bu.set(i,e.canvas)}return bu.get(i)}var Ja=3.35,A0=12219965,Za=15971917,Ph=1979985,Tu=3168132;function C0(i,t,e){let n=new mn(E0(i));n.colorSpace=xe;let s=new Pn({map:n,side:ae,alphaTest:.45,roughness:.82}),r=new on(t,e,i==="wolf"?9:40,12),o=new jt(r,s);o.castShadow=!0;let{position:a,uv:c}=r.attributes;return o.userData.ripple=(l,h)=>{for(let u=0;u<c.count;u++){let f=c.getX(u),d=1-c.getY(u),g=Math.sin(f*t*3.8+h+l*2.2+d*3.3),x=i==="wolf"?d*(.12*g+.21+.06*Math.sin(l)):Math.sin(f*Math.PI)*(.12+.13*g*d);a.setZ(u,x)}a.needsUpdate=!0,r.computeVertexNormals()},o}function my(){let i=document.createElement("canvas");i.width=i.height=128;let t=i.getContext("2d"),e=t.createRadialGradient(64,64,0,64,64,64);e.addColorStop(0,"#fffce5"),e.addColorStop(.24,"#ffcb61ac"),e.addColorStop(1,"#ff873000"),t.fillStyle=e,t.fillRect(0,0,128,128);let n=new mn(i);return n.colorSpace=xe,n}function R0(i){let t=my(),e=new jn({map:t,blending:Di,transparent:!0,depthWrite:!1}),n=new Me({map:t,blending:Di,transparent:!0,depthWrite:!1}),s=new jt(new we(.19,.15,.5,6),new Me({color:16772231})),r=new jt(new on(4.5,4.5),n);r.raycast=()=>{},r.rotation.x=-Math.PI/2,r.position.y=.043;let o=C0("bunting",Ja*2,1.56);o.raycast=()=>{},o.position.set(Ja,3.49,0);let a=[-1,1].map(h=>{let u=new ie,f=i("patrol-lamp",({add:m,box:y,oval:R,cone:w})=>{let S=(E,C,P,_,v=C)=>m(new we(C,v,P,8),E,0,_,0);S(13151621,.44,.22,.11,.52),S(Ph,.34,.51,.47,.38),S(Za,.35,.07,.73),S(Tu,.2,.24,.89,.35),S(Ph,.093,2.59,2.26,.126);for(let E of[1.04,1.31,3.32,3.54])S(Za,.151,.079,E);S(Tu,.31,.24,3.7,.114),S(Za,.34,.08,3.84);for(let E=0;E<6;E++){let C=E*Math.PI/3;y(Ph,.19*Math.sin(C),4.12,.19*Math.cos(C),.033,.54,.033)}S(A0,.36,.045,4.4),w(Tu,0,4.64,0,.37,.48),R(Za,0,4.9,0,.072,.13,.072)}),d=i("patrol-beam",({box:m,oval:y})=>{m(Ph,.62,3.46,0,1.5,.077,.072),y(Za,1.36,3.46,0,.093,.094,.093),m(A0,.3,3.24,0,.74,.05,.05,.65)});d.scale.x=h;let g=C0("wolf",1.05,1.77);g.position.set(h*.723,2.56,.1);let x=s.clone();x.position.y=4.12;let p=new yi(e);return p.raycast=()=>{},p.position.set(0,4.11,.21),p.scale.setScalar(2.2),u.add(f,x,p,r.clone(),d,g),h<0&&u.add(o),{lamp:u,flag:g,cross:d}});function c(h,u){let{lamp:f,flag:d,cross:g}=a[h];return d.visible=g.visible=u>=2,o.visible=u>=3,f}function l(h,u){let f=.96+.04*Math.sin(3.4*h);e.opacity=(.36+.6*u)*f,n.opacity=(.04+.59*u)*f;for(let[d,{flag:g}]of a.entries())g.visible&&g.userData.ripple(h,d*1.6);o.visible&&o.userData.ripple(h,0)}return{place:c,animate:l}}var I0={farm:{name:"\u661F\u843D\u6CB3\u6E7E",species:["\u6EAA\u7EB9\u9CAB","\u67AB\u9526\u9CA4"],speed:1.02,gift:"\u9C9C\u9C7C \xD71 \xB7 \u5C0F\u9EA6\u79CD\u5B50 \xD72"},lake:{name:"\u955C\u6708\u6E56\u5FC3",species:["\u6708\u955C\u9CDF","\u661F\u5C3E\u9C9F"],speed:1.12,gift:"\u9C9C\u9C7C \xD71 \xB7 \u661F\u6676 \xD71"},coast:{name:"\u98CE\u5E06\u6E2F\u6E7E",species:["\u9752\u5E06\u9CAD","\u73CA\u745A\u9CB7"],speed:1.22,gift:"\u9C9C\u9C7C \xD72"}},gy=Object.keys(I0),ab=gy.flatMap(i=>I0[i].species),P0=[["#679e81","#d88a3d","#214d51",13,16],["#f4dfab","#d73c27","#fb9a32",32,33],["#62b7cc","#426dbb","#c45480",27,24],["#535ca0","#3cb9da","#ffe794",65,59],["#3d93b1","#23867b","#123773",21,27],["#ef836b","#b3425f","#ffd15c",41,37]];var L0=[{name:"\u6F6E\u6C50\u9C7C\u644A",cost:{coin:80,wood:4,fish:3}},{name:"\u6F6E\u6C50\u9C7C\u5E02",cost:{coin:160,stone:4,wood:6,fish:4,crystal:2}}],xy=1.02;var _y=12,yy=5;function vy(i){let t=Math.abs(i.p-i.goal);return t<=yy?2:t<=_y?1:0}function D0(i){let t=h=>Math.max(0,Math.min(1,h)),e=h=>{let u=t(h);return u*u*(3-2*u)},n=i.t/xy,s=i.flight,r=e(n/.29)*(1-e((n-.29)/.25)),o=e(s/.36)*(1-.58*e((s-.6)/.4)),a=i.stage==="wait"&&vy(i)?.5+.5*Math.sin(i.t*17):0,c=.34+1.46*r+o*.91-.088*a+.046*Math.sin(3*i.t),l=e((n-.47)/.53);return{pitch:c,wind:r,back:o,tug:a,launch:l,flight:s,lean:.085-.19*r-.22*o+.15*Math.sin(Math.PI*l)}}var{sin:Do,cos:My,PI:Dh}=Math,Lh=()=>new K,Eu=(i,t,e)=>i+(t-i)*e;function U0(i,t){return t("tide"+i,({box:e,oval:n,add:s,cone:r})=>{e(10639920,0,.16,0,3.91,.32,2.27);for(let l of[-1.7,1.7])for(let h of[-.85,.85]){e(2245714,l,1.4,h,.137,2.8,.137);for(let u of[.45,2.27])e(16167763,l,u,h,.2,.1,.2)}for(let l=-5;l<=5;l++){let h=l%2===0?2463118:16771770;s(new $e(.387,.115,2.81),h,l*.38,2.67,0,.19),e(h,l*.38,2.29,1.36,.383,.34,.096),n(h,l*.38,2.12,1.36,.19,.121,.049)}e(10639920,0,.66,.66,3.55,.69,.9);for(let l=-4;l<=4;l++)e(l%2?13140547:13138233,l*.38,.66,1.12,.368,.6,.06);e(16167763,0,.99,1.12,3.57,.076,.13);for(let l of[-.98,.05,.98]){e(15201272,l,1.04,.68,.9,.1,.83);for(let h=0;h<3;h++)n(l<0?7517411:l===.05?16029037:9427894,l,1.126,.42+.256*h,.324,.095,.103)}for(let l of[-1,1])e(2245714,l*1.6,1.99,1.23,.035,.67,.035),n(16750657,l*1.6,1.79,1.23,.16,.234,.159),e(16167763,l*1.6,1.79,1.23,.33,.059,.31);if(i>=2){e(2245714,0,2.96,0,2.18,.61,.18),n(16767590,0,3.01,.11,.47,.228,.061),r(16762200,-.43,3.03,.115,.23,.3,0,0,-Dh/2),n(2245714,.29,3.06,.173,.046,.046,.016);for(let l of[-1,1])for(let h=0;h<3;h++){let u=.6-h*.72;s(new we(.37,.33,.65,12),10639920,l*2.06,.325,u);for(let f of[.17,.53])s(new we(.378,.377,.049,12),2245714,l*2.06,f,u);n(7985129,l*2.06,.65,u,.322,.05,.322)}}})}function N0(i,t){let e=new ie;e.visible=!1,i.add(e);let n=t("line-float",({oval:x,box:p})=>{p(4597789,0,.13,0,.025,.55,.025),x(16774872,0,.045,0,.115,.144,.115),x(15943970,0,.135,0,.108,.102,.108),x(16762691,0,.395,0,.038,.07,.038)}),s=P0.map(([x,p,m],y)=>{let R=t("caught-"+y,({oval:w,cone:S})=>{let E=[.17,.183,.134,.119,.13,.19][y];w(x,0,0,0,.116,E,.4),w(16772287,0,-E*.42,.01,.111,E*.68,.34);for(let C of[-1,1]){S(p,0,C*.079,-.438,.109,.31,Dh/2-C*.46),w(1647666,C*.083,.033,.266,.039,.04,.04),w(16447455,C*.107,.05,.273,.012,.016,.011),w(p,C*.107,-.03,-.02,.028,.064,.137,-.42);for(let P=0;P<4;P++)w(m,C*.103,.052,.127-P*.08,.016,.031,.024)}w(p,0,E*.91,0,.03,.075,.17)});return e.add(R),R}),r=new Float32Array(87),o=new se;o.setAttribute("position",new Ce(r,3).setUsage(sr));let a=new aa(o,new eo({color:16776169,transparent:!0,opacity:.93}));a.frustumCulled=!1,e.add(n,a);let c=[0,1,2].map(()=>{let x=new jt(new ei(.952,1,48).rotateX(-Dh/2),new Me({transparent:!0,depthWrite:!1,color:14942207,side:ae}));return e.add(x),x}),l=new Qn(new He(.043),new Me({color:14090239}),24);l.frustumCulled=!1,e.add(l);let h=new ne,u=Lh(),f=Lh(),d=Lh(),g=Lh();return(x,p,m)=>{if(e.visible=!!x,!x)return;let{launch:y,flight:R,tug:w}=p,{x:S,z:E}=m.root.position,C=x.scene==="farm"?1:0,P=C?0:-1,_=C?5.67:5.23;d.set(S+C*_,bi,E+P*_),m.rodTip(u);let v=3.02*4*R*(1-R),b=Do(x.t*3)*.073;f.copy(u),f.y-=.54,f.lerp(d,y),f.y+=1.32*4*y*(1-y),f.y+=y*(.048*Do(x.t*4.7)-.19*w),f.x+=b*P*y,f.z+=b*C*y,g.set(S+C*1.21,1.26,E+P*1.21),f.lerp(g,R),f.y+=v,n.position.copy(f),n.visible=!x.result?.quality||!R,n.rotation.z=.23*Do(x.t*4)+.62*w;for(let[D,O]of s.entries())O.visible=D===x.result?.i&&R>0,O.visible&&(O.position.copy(f),O.rotation.set(-1.18+R*.39,m.root.rotation.y+Dh+.28*Do(R*15),.6*Do(17*R),"YXZ"),O.scale.setScalar(.95+Math.min(x.result.cm,85)*.005));for(let D=0;D<=28;D++){let O=D/28,A=O*(1-O)*4*(.23+.44*(1-y))*(1-R);o.attributes.position.setXYZ(D,Eu(u.x,f.x,O),Eu(u.y,f.y,O)-A,Eu(u.z,f.z,O))}o.attributes.position.needsUpdate=!0;for(let[D,O]of c.entries()){let A=(x.t*.79+D/3)%1;O.visible=y===1&&R<.64,O.position.set(d.x,bi+.073,d.z),O.scale.setScalar(.14+A*(1.1+w*.28)+R*1.4),O.material.opacity=(1-A)*.87*(1-R)}let M=R>0?R*1.45:(x.t-1.015)*1.95;if(l.visible=M>0&&M<1,l.visible){for(let D=0;D<24;D++){let O=D*2.4,A=(.56+.24*(D%4))*M,T=(.46+.16*(D%5))*4*M*(1-M);h.makeScale(1-M,1.74*(1-M),1-M),h.setPosition(d.x+A*Do(O),bi+T,d.z+A*My(O)),l.setMatrixAt(D,h)}l.instanceMatrix.needsUpdate=!0}}}var{sin:qn,cos:fi,PI:F0}=Math,Uo=F0*2,Au=new Map,by=new Ne({vertexColors:!0,side:ae}),Cu=Array.from({length:256},(i,t)=>new Zt().setRGB(t/255,0,0,xe).r);function Sy(i,t,e){let n=[],s=[],r=[],o=7919,a=()=>(o=Math.imul(1664525,o)+1013904223>>>0)/4294967296,c=P=>P[Math.floor(a()*P.length)];function l(P,_,v,b,M=1){return s.push(Cu[b>>16&255]*M,Cu[b>>8&255]*M,Cu[b&255]*M),n.push(P,_,v)/3-1}function h(P,_,v,b){r.push(P,_,b,_,v,b)}function u(P,_,v,b=7){let M=n.length/3;for(let[D,O,A,T,F=0,k=0]of v)for(let G=0;G<b;G++){let Z=G*Uo/b,j=l(P+F+O*qn(Z),D,_+k+A*fi(Z),T,.96-.1*qn(Z));if(j-M>=b){let mt=G===b-1?j+1-b:j+1;h(j-b,mt-b,mt,j)}}}function f(P,_,v,b,M,D,O,A=5){u(P,v,[[_-M,0,0,O],[_-M*.23,b,D,O],[_+M*.44,b*.82,D*.82,O],[_+M,0,0,O]],A)}function d(P,_,v,b,M,D,O,A,T,F,k=!1){let G=qn(b),Z=fi(b),j=k?10:5;for(let mt=0;mt<=j;mt++){let tt=mt/j,nt=qn(F0*tt),at=P+M*tt*G,B=v+M*tt*Z,H=_+D*tt+A*nt,I=O*nt*(k&&mt%2===0?.27:1),U=mt<j*.4?T:F,N=l(at-I*Z,H-I*.23,B+I*G,U,.82);l(at,H+I*.27,B,U,1.18),l(at+I*Z,H-I*.32,B-I*G,U,.93),mt&&(h(N-3,N,N+1,N-2),h(N-2,N+1,N+2,N-1))}}function g(P,_,v,b){for(let M=0;M<5;M++){let D=Uo*M/5,O=(F,k)=>l(P+b*F*qn(k),_+b*F*(.27-.52*fi(k)),v+b*F*fi(k),16775653),A=O(.1,D),T=O(1,D);h(A,O(.62,D-.61),O(.93,D-.33),T),h(A,T,O(.93,D+.33),O(.62,D+.61))}f(P,_+.014,v,b*.29,b*.28,b*.3,16762147)}let x=i==="grass",p=x?7646531:e?7357235:11760707,m=x?5539386:e?4467241:8274985,y=36,R=16;for(let P=0;P<=R;P++)for(let _=0;_<=y;_++){let v=_/y*2-1,b=P/R*2-1,M=v*(1.59-.115*Math.abs(b)**16),D=b*(1.14-.085*Math.abs(v)**22),O=Math.max(Math.abs(v),Math.abs(b)),A=(.5+.5*fi(M*6.18))*(1-O**12),T=x?.011:.154+.073*A-.211*O**16+.021*a(),F=fs[i]?.25*Math.max(0,fi(M*6.18))*Math.max(0,-fi(D*6.1)):0,k=l(M,T,D,O===1?m:p,.73+.28*A+.23*a()-F);_&&P&&h(k-y-2,k-1,k,k-y-1)}if(x){for(let P of[-1,1])for(let _ of[-1,1])u(P*1.48,_,[[0,.083,.083,5780250],[.27,.085,.085,11696702],[.282,0,0,16763523]],5);for(let P=0;P<21;P++){let _=(a()-.5)*2.8,v=(a()-.5)*1.84;for(let b=0;b<5;b++)d(_,.01,v,b*2.51,.17,.07+.19*a(),.037,.048,3765555,10340921);P%5===0&&g(_,.174,v,.067)}}else{for(let P=0;P<38;P++){let _=(a()-.5)*2.9,v=(a()-.5)*1.99,b=.02+.045*a();f(_,.151+.061*(.5+.5*fi(_*6.18)),v,b,.72*b,b*.86,a()<.76?m:e?9991264:14263405,4)}if(e)for(let P of[-1,1])for(let _=0;_<8;_++){let v=P*.51+.045*qn(_*1.7),b=.245*_-.84;f(v,.167,b,.067,.011,.164,7819844,6),_%3&&f(v+.017,.176,b,.014,.006,.059,12097921,5)}}function w(P,_){for(let v=-2;v<=2;v++){let b=P*.93+v*.144,M=_+.29*qn(v*2.4+P)+a()*.062,D=.044*v+.04*(a()-.5),O=.09*(a()-.5),A=.79+.21*a(),T=b+D,F=M+O,k=c([16768054,16760099,16768347]);u(b,M,[[.15,.032,.032,12878872],[A,.023,.023,16768598,D,O]],4);for(let G=0;G<3;G++)d(b+D*G*.22,.25+G*.16,M+O*G*.22,v+G*2.3,.251,.32,.069,.08,12882967,16767810);for(let G=0;G<7;G++){let Z=v+G*2.4,j=.059*qn(Z),mt=.059*fi(Z),tt=A+G*.047,nt=T+D*.22*G,at=F+O*.22*G;u(nt,at,[[tt-.084,0,0,13930509],[tt,.078,.078,k,j*.56,mt*.56],[tt+.1,0,0,16772225,j,mt]],5),G>=4&&d(nt+j*.67,tt+.024,at+mt*.67,Z,.06,.185,.012,.024,k,16772502)}}}function S(P,_,v){let b=v?1:.69;u(P,_,[[.146,.13,.13,11812884],[.28,.185,.183,15884306],[.37,.212,.201,16741909],[.43,.187,.172,16749093],[.472,.078,.065,16759614],[.48,0,0,16761933]].map(([M,D,O,A])=>[.17+(M-.17)*b,D*b,O*b,A]),10);for(let M of[-1,1])for(let D=0;D<2;D++){let O=_+M*(.187+.014*D)*b,A=.17+(.122+.081*D)*b,T=P+.042*M*(D?1:-1);h(l(T-.067,A,O-.012*M,13059860),l(T,A+.013,O,14571796),l(T+.084,A,O-.022*M,13059860),l(T,A-.007,O,13059860))}for(let M=0;M<8;M++){let D=M*2.4+_,O=M<3?.21:.398;d(P,.17+.266*b,_,D,O*b,(M<3?.54:.24)*b,.139*b,.135*b,2451747,c([5483810,9881898,6862387]),!0)}}function E(P,_,v){for(let M=0;M<6;M++){let D=M*Uo/6+.21*P;d(P,.21,_,D,.43,.422+.065*qn(D*3),.19,.158,1662008,c([4433719,8374326,3707724]))}let b=.45*P+.27*_;for(let M=0;M<3;M++){let D=b+M*Uo/3,O=.32*qn(D),A=.32*fi(D),T=P+O,F=_+A,k=.47+.05*qn(M*4.83+P);u(P,_,[[.21,.018,.018,4162599],[k+.17,.015,.015,5748277,O,A]],4);let G=v?c([15019060,16725298,14226725]):13888112,Z=v?1:.71;u(T,F,[[k-.21*Z,.025,.025,v?10031915:9678651],[k-.058*Z,.145*Z,.145*Z,G],[k+.089*Z,.17*Z,.17*Z,G],[k+.152*Z,.103*Z,.103*Z,v?16738388:15596716],[k+.16*Z,0,0,G]],8);for(let j=0;j<5;j++){let mt=j*Uo/5;if(d(T,k+.16*Z,F,mt,.179*Z,-.047*Z,.054,.038,2980146,10212167),v)for(let[tt,nt,at]of[[mt,.045,.161],[mt+.49,-.054,.143]])f(T+at*qn(tt),k+nt,F+at*fi(tt),.013,.022,.014,16767593,3)}}for(let[M,D,O,A]of[[.12,.055,.766,.119],[-.191,-.06,.72,.098]])u(P,_,[[.215,.019,.019,2451242],[O,.013,.013,7253028,M,D]],4),g(P+M,O,_+D,A)}if(fs[i]){let P=t>=fs[i].time;for(let _=0;_<6;_++){let v=_%3-1+.048*qn(_*1.72),b=(_<3?-.515:.515)+.054*fi(_*4.52);if(t)if(i==="wheat")w(v,b);else if(i==="carrot")S(v,b,P);else if(t===1)for(let M=0;M<5;M++)d(v,.19,b,_+M*2.4,.293,.293,.112,.13,2648115,7257646);else E(v,b,P);else for(let M=0;M<4;M++)d(v,.194,b,_+M*2.4,.194,.125+.104*a(),.09,.075,4686118,10475073)}}let C=new se;return C.setAttribute("position",new Yt(n,3)),C.setAttribute("color",new Yt(s,3)),C.setIndex(r),C.computeVertexNormals(),C.computeBoundingSphere(),C}function B0(i){let t=fs[i.type]?Math.min(i.age,fs[i.type].time):0,e=!!i.water,n=i.type+":"+t+":"+e;Au.has(n)||Au.set(n,Sy(i.type,t,e));let s=new jt(Au.get(n),by);return s.castShadow=s.receiveShadow=!0,s}var Ru;function O0(){if(!Ru){let i=document.createElement("canvas");i.width=i.height=96;let t=i.getContext("2d");t.beginPath(),t.moveTo(48,8),t.bezierCurveTo(41,25,18,43,18,57),t.bezierCurveTo(18,97,78,97,78,57),t.bezierCurveTo(78,43,55,25,48,8);let e=t.createLinearGradient(36,20,48,90);e.addColorStop(0,"#5ff4ff"),e.addColorStop(.64,"#138bea"),e.addColorStop(1,"#77f7ff"),t.lineJoin="round",t.strokeStyle="#11527d",t.lineWidth=14,t.stroke(),t.strokeStyle="#f5ffff",t.lineWidth=8,t.stroke(),t.fillStyle=e,t.fill(),t.beginPath(),t.ellipse(36,50,5,10,.44,0,Uo),t.fillStyle="white",t.fill();let n=new mn(i);n.colorSpace=xe,Ru=new jn({map:n,depthWrite:!1})}return new yi(Ru)}var{sin:ui,cos:Ci,PI:Iu,min:Nh,max:k0,hypot:wy}=Math,pb=2*Iu,Uh=i=>k0(0,Nh(1,i)),$a=i=>4*i*(1-i),z0=[16759346,16772493,16765530],Ty=[13233490,8833090,5281087],Ey=[7751467,9852718,14391639],Ay=[8493484,13688289,5400710],Cy=[15243072,16767626,10771498];function V0(i){let t=new ie;t.name="Farm action effects",t.visible=!1,i.add(t);let e=new Me,n=new Ne,s=new Me({transparent:!0,opacity:.92,depthWrite:!1,side:ae}),r=[];function o(M,D,O){let A=new Qn(M,D,O);return A.instanceMatrix.setUsage(sr),A.frustumCulled=!1,A.count=0,r.push(A),t.add(A),A}let a=o(new we(1,1,1,6,1,!0),e,240),c=o(new ni(1,7,5),e,160),l=o(new ei(.91,1,32).rotateX(-Iu/2),s,20),h=o(new He,e,160),u=o(new Qs,n,160),f=o(new $e,n,125),d=new Le,g=new Zt,x=new K(0,1,0),p=new K,m=new K,y=new K,R=new K;function w(M,D){d.updateMatrix(),M.setMatrixAt(M.count,d.matrix),M.setColorAt(M.count++,g.setHex(D))}function S(M,D,O,A,T,F,k,G,Z=0,j=0,mt=0){d.position.set(O,A,T),d.rotation.set(Z,j,mt),d.scale.set(F,k,G),w(M,D)}function E(M,D,O,A){p.subVectors(D,M);let T=p.length();T<.001||(d.position.lerpVectors(M,D,.5),d.quaternion.setFromUnitVectors(x,p.multiplyScalar(1/T)),d.scale.set(O,T+O*.48,O),w(a,A))}function C(M,D,O,A,T=16773796){S(h,T,M,D,O,.23*A,A,.23*A),S(h,16776161,M,D,O,A*.78,.19*A,.2*A),S(h,16776161,M,D,O,.2*A,.19*A,A*.78)}function P(M,D,O,A){let T=M.x-R.x,F=M.z-R.z,k=wy(T,F),G=.113+Nh(.095,k*.014),Z=Uh((k-1.1)/2.2),j=.13*k0(0,R.y-M.y)+Nh(1.85,.265*k*Z),mt=Uh((D-.29)/G),tt=Uh((D-.76)/G);if(mt>tt){for(let at=-1;at<=1;at++){let B=O+.78+2.12*at,H=at?.32:.075,I=T+H*Ci(B),U=F+H*ui(B),N=j+(.017+.055*Z)*at,Y=k>3?16:10;for(let $=0;$<=Y;$++){let L=tt+(mt-tt)*$/Y,st=.016*ui(21*L-46*D+B)*L;if(y.set(R.x+I*L+st,R.y+(M.y+.037-R.y)*L+N*$a(L),R.z+U*L),$){let lt=Ci(18*L-D*43+B)>.64,ot=(at?.018:.038)*(1.1-.32*L+.08*A);E(m,y,ot,lt?14221311:at<0?6023679:at?9371638:2014447)}m.copy(y)}}for(let at=0;at<8;at++){let B=(D*4+at*.127+O)%1;if(B<tt||B>mt)continue;let H=at*2.4+O,I=.036+.021*Ci(H),U=R.y+(M.y-R.y)*B+(j+.04+(.06+.09*Z)*Ci(H))*$a(B);S(c,at%2?15400959:5693439,R.x+B*(T+.46*Ci(H)),U,R.z+B*(F+.46*ui(H)),I,I*1.29,I)}}let nt=Uh((D-.29-G)/(.71-G));if(!(!nt||nt===1)){for(let at=0;at<3;at++){let B=(nt-.21*at)/.58;if(B<0||B>1)continue;let H=.09+B*.97;S(l,at===1?3335666:14680063,M.x,M.y+.028+at*.005,M.z,H,1,H*.86)}for(let at=0;at<19;at++){let B=(nt-at%5*.115)/.54;if(B<0||B>1)continue;let H=at*2.4+O,I=(.69+.36*ui(at*7))*(B+.06),U=M.x+Ci(H)*I,N=M.z+ui(H)*I,Y=M.y+.036+(.37+.21*ui(at*1.3))*$a(B),$=.055*(1-B*B);at%6===0?C(U,Y,N,$*2.74,15073278):S(c,at%2?4512255:12517375,U,Y,N,$,$*1.51,$,H*.2,0,-.6*Ci(H))}}}function _(M,D,O){for(let A=0;A<15;A++){let T=(O-.23-A*.013)/.39;if(T<0||T>1)continue;let F=A*2.4,k=.25+.75*(A%5)/4,G=M.x+(D.x+1.24*k*Ci(F)-M.x)*T,Z=M.z+(D.z+k*.86*ui(F)-M.z)*T,j=(M.y+1.04)*(1-T)+D.y*T+(.44+.13*ui(A))*$a(T);S(u,z0[A%3],G,j,Z,.045,.085,.044,F+T*8,2*F,F)}}function v(M,D,O,A,T){let F=M==="harvest",k=M==="wood",G=M==="stone",Z=M==="seeds",j=Z?9:F?25:20;for(let mt=0;mt<j;mt++){let tt=(O-.51-.022*(mt%5))/.4;if(tt<=0||tt>=1)continue;let nt=mt*2.4+A,at=(F?.33:.08)+(.78+.42*ui(nt*6))*tt,B=D.x+at*Ci(nt),H=D.z+at*.82*ui(nt),I=F?1.1+ui(mt)*.48:Z?.16:.54+.36*Ci(2*mt),U=D.y+.05+I*$a(tt)+(G||k?.52:F?.36:0)*(1-tt),N=(1-tt*tt)*(.08+.024*Ci(nt));if((G||F)&&mt%3===0)C(B,U,H,.29*ui(Iu*tt),G?11533055:16768849);else if(F){let Y=mt%2?Ty[mt%3]:T==="berry"?16734317:T==="carrot"?16751934:z0[mt%3];S(u,Y,B,U,H,N*.73,N*1.57,N*.41,nt+tt*6,nt*.8,tt*4+mt)}else if(k)S(f,Cy[mt%3],B,U,H,N,N*2.7,N*.62,nt+tt*9,nt,tt*8);else{let Y=N*(Z?.5:1.22);S(u,G?Ay[mt%3]:Ey[mt%3],B,U,H,Y,Y*.88,Y*.75,nt+tt*8,nt*.8,tt*5)}}}let b=!1;return function(D,O){if(t.visible=!!D,!D){b=!1;return}let{kind:A,targets:T,origin:F,progress:k,tier:G=0,crop:Z}=D;for(let j of r)j.count=0;A==="water"?((k<=.76||!b)&&(O?R.copy(O):R.set(F.x,F.y+.96,F.z)),b=!0):b=!1;for(let j=0;j<Nh(5,T.length);j++){let mt=T[j];A==="water"?P(mt,k,j*2.4,G):(A==="seeds"&&_(F,mt,k),v(A,mt,k,j*.77,Z))}for(let j of r)j.visible=j.count>0,j.visible&&(j.instanceMatrix.needsUpdate=!0,j.instanceColor.needsUpdate=!0)}}var Ka=new K;function di(i,t,e,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;Ka.copy(t),Ka[n]=0,Ka.normalize();let l=.5*o/(o+a),h=1-Ka.angleTo(i)/c;return Math.sign(Ka[e])===1?h*l:a/(o+a)+l+l*(1-h)}var Fh=class i extends $e{constructor(t=1,e=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new K,l=new K,h=new K(t,e,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,g=u.length/6,x=new K,p=.5/o;for(let m=0,y=0;m<u.length;m+=3,y+=2)switch(c.fromArray(u,m),l.copy(c),l.x-=Math.sign(l.x)*p,l.y-=Math.sign(l.y)*p,l.z-=Math.sign(l.z)*p,l.normalize(),u[m+0]=h.x*Math.sign(c.x)+l.x*r,u[m+1]=h.y*Math.sign(c.y)+l.y*r,u[m+2]=h.z*Math.sign(c.z)+l.z*r,f[m+0]=l.x,f[m+1]=l.y,f[m+2]=l.z,Math.floor(m/g)){case 0:x.set(1,0,0),d[y+0]=di(x,l,"z","y",r,n),d[y+1]=1-di(x,l,"y","z",r,e);break;case 1:x.set(-1,0,0),d[y+0]=1-di(x,l,"z","y",r,n),d[y+1]=1-di(x,l,"y","z",r,e);break;case 2:x.set(0,1,0),d[y+0]=1-di(x,l,"x","z",r,t),d[y+1]=di(x,l,"z","x",r,n);break;case 3:x.set(0,-1,0),d[y+0]=1-di(x,l,"x","z",r,t),d[y+1]=1-di(x,l,"z","x",r,n);break;case 4:x.set(0,0,1),d[y+0]=1-di(x,l,"x","y",r,t),d[y+1]=1-di(x,l,"y","x",r,e);break;case 5:x.set(0,0,-1),d[y+0]=di(x,l,"x","y",r,t),d[y+1]=1-di(x,l,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};var tn=(i,t,e)=>Math.max(t,Math.min(e,i)),Bh=Math.PI*2,Ry=new Pn({vertexColors:!0,roughness:.87,side:ae}),Iy=new Me({visible:!1}),Pu=new Map;function Vi(i,t){if(!Pu.has(i)){let e=[],n=(c,l,h,u,f,d=0,g=0,x=0)=>{c.index&&(c=c.toNonIndexed()),c.deleteAttribute("uv");let p=new Zt(l),m=new Float32Array(c.attributes.position.count*3);for(let y=0;y<m.length;y+=3)p.toArray(m,y);c.setAttribute("color",new Ce(m,3)),e.push(c.rotateX(d).rotateY(g).rotateZ(x).translate(h,u,f))};t({box:(c,l,h,u,f,d,g,x=0)=>n(new $e(f,d,g),c,l,h,u,0,0,x),add:n,oval:(c,l,h,u,f,d,g,x=0,p=0,m=0)=>n(new ni(1,7,5).scale(f,d,g),c,l,h,u,x,p,m),cone:(c,l,h,u,f,d,g=0,x=0,p=0)=>n(new ua(f,d,7),c,l,h,u,g,x,p)});let a=new jt(_h(e),Ry);a.receiveShadow=a.castShadow=!0,Pu.set(i,a)}return Pu.get(i).clone()}function Py(){let i=new ie,t=Vi("dais",({add:n})=>{let s=(r,o,a,c)=>n(new we(r,r+.035,o,16),c,0,a,0);s(1.21,.13,.067,3887982),s(1.15,.08,.17,14986327),s(.97,.17,.29,15391405),s(.76,.12,.41,1323621),s(.41,.51,.73,2714507),s(.56,.08,1,15250013),s(.72,.07,1.08,16764792)}),e=Vi("armillary",({add:n,oval:s})=>{for(let r=0;r<3;r++)n(new gn(.8+r*.13,.032,6,48),r===1?16165680:16768136,0,0,0,.62*r,-r*.72,r);for(let r=0;r<8;r++)s(16768902,1.06*Math.sin(r*Bh/8),1.06*Math.cos(r*Bh/8),0,.063,.063,.063);n(new He(.44).scale(.75,1.32,.75),5895918,0,0,0)});return e.position.y=2.17,i.add(t,e),i}function Ly(i){let t=new ie,e=new Me({color:16768115,transparent:!0,depthWrite:!1,side:ae}),n=new jt(new ei(.952,1,64),e);n.rotation.x=-Math.PI/2;let s=n.clone(),r=new Qn(new He(.095),e,29);r.frustumCulled=!1;let o=new ne;return t.add(n,s,r),t.visible=!1,i.add(t),(a,c)=>{if(t.visible=c>=0&&c<1,!t.visible)return 0;let l=Math.sin(Math.PI*c)**.65;t.position.copy(a),t.position.y+=.054,e.opacity=l,n.scale.setScalar(.51+1.28*c),s.scale.setScalar(.42+.98*c);for(let h=0;h<r.count;h++){let u=h*2.4+c*Bh,f=(h/r.count+c)%1,d=.87+.42*Math.sin(h*10+f*3),g=.83*Math.sin(Math.PI*f);o.makeScale(g*.57,g*1.68,g*.57).setPosition(d*Math.sin(u),f*3.8,d*Math.cos(u)),r.setMatrixAt(h,o)}return r.instanceMatrix.needsUpdate=!0,Math.min(1,l*1.24)}}function ks(i){return Vi(i,({box:t,cone:e,oval:n,add:s})=>{if(i==="crown"){s(new gn(.316,.042,6,20),16762700,0,1.32,.53,Math.PI/2);for(let r=0;r<9;r++){let o=Bh*r/9,a=r===0?.295:.173,c=.306*Math.sin(o),l=.53+.306*Math.cos(o);s(new He(1).scale(.069,a,.066),r%2?5036794:16767589,c,1.34+a*.62,l,0,o,0)}for(let r of[-1,1])for(let o=0;o<3;o++)s(new He(1).scale(.088,.41-.06*o,.13),o===1?16186623:6940927,r*(.361+.06*o),1.13-.13*o,.11-.16*o,-.48,0,-r*.37)}else if(i==="site"){t(13545592,0,.04,0,4.9,.08,3.6);for(let r of[-1,1]){t(16768926,r*2.38,.11,0,.11,.17,3.6),t(16768926,0,.11,r*1.72,4.92,.17,.11);for(let o of[-1,1])t(8937779,r*2.4,.3,o*1.74,.19,.6,.19)}}else if(i==="chest"){s(new Fh(1.4,1,1,2,.16),11425321,0,.5,0);for(let r of[-.53,.53])t(14658630,r,.51,0,.14,1.02,1.01);t(7090976,0,.6,0,1.4,.1,1.01),t(16302406,0,.57,.54,.29,.3,.1)}else if(i==="stone")for(let r=-1;r<=1;r++)s(new Qs(r===0?.81:.65),8950435,r*.64,.3,Math.cos(r)*.14),s(new He(.62).scale(.43,1.45,.52),4969709,r*.37,.94-Math.abs(r)*.16,0,0,0,-r*.46);else if(i==="wood")for(let r=0;r<3;r++){let o=r===0?-.34:r===1?.34:0,a=r===2?.9:.315;s(new we(.33,.32,1.8,9),8868919,o,a,0,Math.PI/2),s(new we(.24,.25,1.82,9),15055993,o,a,0,Math.PI/2)}else if(i==="fish")n(16053485,0,.2,0,.22,.32,.22),n(16733510,0,.36,0,.23,.19,.23),t(5714474,0,.69,0,.04,.4,.04);else{t(7881250,0,1,0,.21,2,.22),t(12025666,0,1.62,0,1.65,.43,.26,.07),t(9724722,.1,1.12,0,1.3,.33,.26,-.06);for(let r of[1.64,1.11])n(15120484,0,r,.15,.049,.05,.05);e(14398317,0,2.1,0,.2,.24)}})}var Lu=new Map;function Dy(){let i=new _e,t=new K,e=new WeakSet;function n(r){r.traverse(({material:o})=>{if(!o||e.has(o))return;e.add(o);let a=o.onBeforeCompile.bind(o),c=o.customProgramCacheKey();o.onBeforeCompile=(l,h)=>{a(l,h),l.uniforms.playerWindow={value:i},l.fragmentShader=`uniform vec4 playerWindow;
`+l.fragmentShader.replace("#include <opaque_fragment>",`
          if(1./gl_FragCoord.w < playerWindow.w - .28){
            vec2 delta=(gl_FragCoord.xy-playerWindow.xy)/playerWindow.z;
            float distHero=length(vec2(delta.x*1.52,delta.y));
            float noise=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.0671,.00584))));
            if(distHero < .76+.27*noise) discard;
          }
          #include <opaque_fragment>`)},o.customProgramCacheKey=()=>c+"-sightline",o.needsUpdate=!0})}function s(r,o,a){if(r.updateMatrixWorld(),!a){i.set(0,0,1,-1);return}t.copy(a),t.y+=1.16,t.applyMatrix4(r.matrixWorldInverse);let c=-t.z;t.applyMatrix4(r.projectionMatrix),i.set((1+t.x)*.5*o.width,(1+t.y)*.5*o.height,.79*o.height*r.projectionMatrix.elements[5]/c,c)}return{attach:n,update:s}}function Uy(i){if(!Lu.has(i)){let e=document.createElement("canvas");e.width=384,e.height=112;let n=e.getContext("2d");n.font='bold 47px "Noto Sans CJK SC", sans-serif';let s=Math.min(370,n.measureText(i).width+62);n.fillStyle="rgba(20,50,44,.91)",n.strokeStyle="#efd08d",n.lineWidth=4,n.beginPath(),n.roundRect((384-s)/2,4,s,78,32),n.fill(),n.stroke(),n.fillStyle="#ffe6a8",n.textBaseline="middle",n.textAlign="center",n.fillText(i,192,44),n.beginPath(),n.moveTo(176,84),n.lineTo(192,104),n.lineTo(208,84),n.fill();let r=new mn(e);r.colorSpace=xe,Lu.set(i,new jn({map:r,transparent:!0,depthWrite:!1}))}let t=new yi(Lu.get(i));return t.scale.set(3.55,1.04,1),t}function Ny(i){let t=new Set,e=new Set;i.traverse(n=>{n.geometry&&e.add(n.geometry),n.material&&t.add(n.material)}),i.clear();for(let n of e)n.dispose();for(let n of t)n.map?.dispose(),n.uniforms?.image?.value?.dispose(),n.dispose()}window.createLake3=(i,t)=>{let e=new eh({antialias:!0,alpha:!1,powerPreference:"high-performance"}),n=new Je(46,1,.1,500),s=new ra;s.background=new Zt(10282749),s.fog=new sa(12183797,28,110);let r=new ie,o=new ie,a=Wp();a.root.scale.setScalar(1.17),s.add(r,o,a.root);let c=new ba(16775399,2.1);c.position.set(-24,35,15);let l=e.getContext(),h=l.getExtension("WEBGL_debug_renderer_info"),u=h&&/swiftshader|llvmpipe/i.test(l.getParameter(h.UNMASKED_RENDERER_WEBGL));e.shadowMap.enabled=!0,e.shadowMap.type=wa,e.shadowMap.autoUpdate=!u,u&&a.root.traverse(it=>it.castShadow=!1),c.castShadow=!0,c.shadow.mapSize.setScalar(u?1024:2048),Object.assign(c.shadow.camera,{left:-29,right:29,bottom:-22,top:22,far:95}),c.shadow.bias=-28e-5,c.shadow.normalBias=.025;let f=new va(15137279,16768428,1.65);c.layers.enable(1),f.layers.enable(1);let d=Pp(e,u);s.add(c,f);let g=new jt(new ei(.41,.5,40),new Me({color:16772489,side:ae}));g.rotation.x=-Math.PI/2,s.add(g);let x=new Qn(new ni(.075,6,4),new Me({color:16774061}),64);x.count=0,x.frustumCulled=!1,s.add(x);let p=Dy(),m=new ne,y=new jt(new fa(.4,28),new Me({transparent:!0,color:4144677,opacity:.22,depthWrite:!1}));y.rotation.x=-Math.PI/2,s.add(y);let R=new K,w=new K(0,0,1);function S(it,W,rt){_==="lake"&&W<-1.2?(R.set(is(W-.05,rt)-is(W+.05,rt),.1,is(W,rt-.05)-is(W,rt+.05)).normalize(),it.quaternion.setFromUnitVectors(w,R)):it.rotation.set(-Math.PI/2,0,0)}let E,C,P,_,v,b,M,D,O=[],A=[],T=[],F,k=[],G,Z,j=null,mt,tt=[],nt=[],at=[],B,H=0,I=-10,U=Ly(s),N=S0(s),Y=N0(s,Vi),$=0,L=null,st=null,lt=V0(s),ot=new K,ut={wood:ks("wood"),stone:ks("stone")};for(let it of Object.values(ut))it.visible=!1,it.castShadow=!u,s.add(it);let St=null;function vt(it,W){L??={distance:M,angle:b,rot:v};let rt=Cs(W),J=Math.atan2(rt.x-it.center.x,rt.z-it.center.z),yt=Math.atan2(Math.sin(J-v),Math.cos(J-v)),ct=yt-Math.sign(yt||1)*tn(Math.abs(yt),1.1,Math.PI-1.1);St={start:M,angle:b,rot:v,turn:ct,t:0,target:(it.elite?10.1:9.1)+Math.max(0,1-n.aspect)*9,tilt:.515}}function Dt(it){let W=it===5?14.7:it===3?11.2:8.3,rt=it>1?Math.max(0,Math.min(1.6/n.aspect,1.52)-1):0;St={start:M,angle:b,t:0,target:W*(1+rt),tilt:it>1?.435:.51}}let qt=new Sa,Vt=new Xt,q=new Rn(new K(0,1,0),0),z=new K;function pt(){let it=i.clientWidth,W=i.clientHeight;e.setPixelRatio(Math.min(u?1:1.6,devicePixelRatio,Math.sqrt((u?91e4:3e6)/(it*W)))),e.setSize(it,W,!1),n.aspect=it/W,n.updateProjectionMatrix()}function X(){St=null,$=0,L=null,v=0,b=_==="forest"?.41:_==="town"?.31:.255,M=_==="town"?21:16.8,_==="hall"&&(b=.235,M=13.6),F&&(M=3.92,b=.092,v=-.12)}function ht(it){it&&!F?(F={rot:v,angle:b,distance:M},X(),a.root.rotation.y=0):!it&&F&&({rot:v,angle:b,distance:M}=F,F=null),T.forEach(({badge:W})=>W.visible=!it)}function et(it){a.setOutfit(it==="winter"?"winter":it==="school")}function gt(it,W){if(D=it,I=-10,_!==it.scene){Ny(r),_=it.scene,k=[],P=_==="hall"?Qp(r,k,t,it):zp(r,_,Ba,t("sky.webp"),k,d.uniforms),_!=="hall"&&d.bind(r),s.background.setHex(_==="hall"?16772309:10282749);for(let yt of r.children)["grove","masonry"].includes(yt.name)&&p.attach(yt);j=null,X()}et(it.outfit),O=[],A=[],T=[],tt=[],nt=[],at=[],B=null,o.clear();let rt=[...k],J=new Map;Z=mt=E=null,C&&(C.course.visible=!1);for(let yt of W){let[ct,xt]=yt.key.split(":"),Tt=Number(xt),bt,Nt="",Ut=2.68,Ft=Rs(yt.x,_),zt=Is(yt.y,_),oe;if(ct==="hall"){bt=new ie,Nt="\u661F\u8F89\u5927\u5385",Ft=0,zt=-14.6,Ut=3.62;let kt=Vi("portal",({box:ee})=>ee(16777215,0,2.7,0,4.5,5.4,.2));kt.castShadow=!1,kt.material=Iy,bt.add(kt),oe={x:0,z:-12}}else if(ct==="npc"){let kt=i0(xt);bt=kt.root,Nt=_u[xt].name,Ut=2.89,oe={x:Ft,z:zt,reach:1.74};let ee=y.clone();ee.position.y=.036,bt.add(ee),u&&bt.traverse(Re=>Re.castShadow=!1),at.push({npc:kt,o:yt,anchor:oe})}else if(ct==="dial")bt=Py(),B=bt.children[1],Nt="\u661F\u76D8",Ut=3.9,zt=-8,rt.push({x:Ft,z:zt,r:1.54}),oe={x:Ft,z:zt+1.9};else if(ct==="crop"){if(bt=B0(it.plots[Tt]),zt-=.75,a0(it,Tt)[1]==="water"){oe={x:Ft+.67,z:zt-1.39};let kt=O0();bt.add(kt),nt.push({drop:kt,index:Tt,x:Ft,z:zt})}else oe={x:Ft,z:zt,reach:1.45};it.plots[Tt].type!=="grass"&&tt.push({x:Ft,z:zt})}else if(ct==="home")bt=Ba("cottage"),bt.scale.setScalar(1.55),bt.rotation.y=.19,Ft=-12.7,zt=-7.25,Nt="\u56DE\u5BB6",Ut=4.3,rt.push({x:Ft,z:zt,w:7.15,d:6.1}),oe={x:Ft+.35,z:zt+3.42};else if(ct==="pet"||ct==="mob"){let kt=ct==="pet"?xt==="hen"&&yt.w<3?"chick":xt:v0[Tt][1];bt=qp(kt);let ee=ct==="mob"&&Tt===yu;ee&&bt.add(ks("crown")),ct==="mob"&&(Nt=M0(Tt).name,Ut=ee?2.68:kt==="wolf"?2.22:1.76),kt==="cat"&&(Ft=6.7,zt=2.6),oe={x:Ft,z:zt,reach:ct==="mob"?2.2:1.18},O.push({m:bt,mob:ct==="mob",i:Tt,key:kt,x:Ft,z:zt,size:ee?1.29:1})}else if(ct==="watch")st??=R0(Vi),bt=st.place(Tt,it.patrolWins),Ft=Tt?Ja:-Ja,zt=-2.6,rt.push({x:Ft,z:zt,r:.76}),oe={x:Ft,z:zt+1.03};else if(ct==="site"){let kt=it.plotsTown[Tt];if(kt){bt=Ba(kt.type),bt.scale.setScalar(1.1+.13*kt.lv),Nt=r0[kt.type].name+" "+kt.lv,Ut=4.7;let ee=bt.getObjectByName("sails");ee&&A.push(ee)}else bt=ks("site"),Nt="\uFF0B \u5EFA\u9020",Ut=1.25;if(zt-=.45,kt){let ee=3.6*bt.scale.x+.65;rt.push({x:Ft,z:zt,w:4.1*bt.scale.x+.75,d:ee}),oe={x:Ft,z:zt+ee/2+.24}}}else if(ct==="shop")bt=Ba("market"),Nt="\u5546\u5E97",zt=-10,Ut=3.7,_==="town"&&(Ft=-10.4,zt=-10.6),_==="coast"&&(Ft=-6.5,zt=-6.3),rt.push({x:Ft,z:zt,w:4.8,d:3.86}),oe={x:Ft,z:zt+2.17};else if(ct==="bridge")bt=ks("sign"),Ft=15.18,zt=si.z-1.43,Nt="\u98CE\u5E06\u6E2F",oe={x:25.26,z:si.z};else if(ct==="cargo"){let kt=Ni(_);bt=Jp(),Z=bt,Ft=-17.25,zt=-16.65,Z.traverse(ee=>ee.layers.enable(1)),u&&bt.traverse(ee=>ee.castShadow=!1),Nt=it.daily.shipped?"\u5DF2\u53D1\u8239":"\u4EA4\u8D27",Ut=2.9,oe={x:kt.x,z:kt.start-5.6}}else if(ct==="sign")bt=ks("sign"),Ft=10.2,zt=-.8,Nt="\u65C5\u884C",rt.push({x:Ft,z:zt,r:.48}),oe={x:Ft,z:zt+.87};else if(ct==="ferry")C??=y0(s,Vi),bt=C.boat,Ft=ds.x,zt=ds.z,Ut=2.45,bt.traverse(kt=>kt.layers.enable(1)),Nt="\u90AE\u821F",oe={x:Ni("lake").x,z:zt};else if(ct==="post"){let kt=x0(it);bt=_0(kt,Vi),Nt="\u90AE\u9A7F",Ft=4.74,zt=-9.55,Ut=kt===3?4.61:3.68,rt.push({x:Ft,z:zt,w:2.42,d:1.58}),oe={x:Ft,z:zt+1.35}}else if(ct==="bell")E=d0(!!it.belfry,Vi),bt=E.root,Ft=rh.x,zt=rh.z,Nt="\u98CE\u94C3\u5CAC",Ut=it.belfry?4.78:2.99,rt.push(rh),oe=Fp;else if(ct==="booth")bt=U0(it.fishery,Vi),Nt=L0[it.fishery-1].name,Ft=7.9,zt=-6.32,Ut=3.72,oe={x:Ft,z:zt+2.2},rt.push({x:Ft,z:zt,w:5.4,d:3.49});else if(ct==="fish")if(bt=ks("fish"),Nt="\u9493\u9C7C",Ut=1.6,_==="farm")Ft=17.8,oe={x:15.45,z:zt};else if(_==="lake"){let kt=Ni(_);Ft=kt.x,zt=kt.end-1.2,oe={x:Ft,z:kt.end+.54}}else zt=po(_,Ft)-.64,oe={x:Ft,z:zt+1.94};else if(["wood","stone","chest"].includes(ct)&&!it.daily[yt.key]){bt=ks(ct),Ft=Rs(yt.ax),zt=Is(yt.ay);let kt=ct==="stone"?1.4:1.11;rt.push({x:Ft,z:zt,r:kt}),oe={x:Ft,z:zt,tolerance:2.4},ct==="chest"&&(Nt="\u63A2\u7D22",Ut=1.7)}if(!bt)continue;J.set(yt,oe||{x:Ft,z:zt}),["home","shop","site","cargo","booth","bell"].includes(ct)&&p.attach(bt);let Jt=_==="lake"?Mt(Ft,zt):0;if(bt.position.set(Ft,Jt,zt),Ut+=Jt,bt.userData.key=yt.key,o.add(bt),Nt){let kt=Uy(Nt);kt.position.set(Ft,Ut,zt+(ct==="home"?2.85:.2)),kt.userData.key=yt.key,ct==="cargo"&&(mt=kt,kt.position.set(-14.52,Ut,-14.6)),(ct==="bridge"||ct==="hall")&&(kt.material.depthTest=!1,kt.renderOrder=4),ct==="npc"&&(at.at(-1).badge=kt),o.add(kt),T.push({badge:kt,h:Ut})}}G=Op(_,rt,J),o.updateMatrixWorld(),e.shadowMap.needsUpdate=!0}function Mt(it,W){return _==="farm"&&tt.some(rt=>Math.abs(it-rt.x)<1.53&&Math.abs(W-rt.z)<1.08)?.212:Bp(_,{x:it,z:W})}function Rt(it,W,rt,J){if(g.visible=!!rt,x.count=0,!rt)return;let yt=Rs(rt.x,_),ct=Is(rt.y,_);g.position.set(yt,Mt(yt,ct)+.066,ct),S(g,yt,ct);let xt=.43+J*1.6%.72;for(let Tt of rt.points){let bt=Tt.x-it,Nt=Tt.z-W,Ut=Math.hypot(bt,Nt);for(;xt<Ut&&x.count<64;xt+=.72){let Ft=it+bt*xt/Ut,zt=W+Nt*xt/Ut;x.setMatrixAt(x.count++,m.makeTranslation(Ft,Mt(Ft,zt)+.16,zt))}xt-=Ut,it=Tt.x,W=Tt.z}x.instanceMatrix.needsUpdate=!0}function Lt(it,W,rt,J,yt,ct=null,xt=null,Tt=null,bt=null,Nt=null){let Ut=xt?.battle,Ft=_==="hall"&&!F?tn(Math.atan(.36/n.aspect)*360/Math.PI,46,78):46,zt=Nt?53+Math.max(0,1-n.aspect)*24:bt?u0(n,bt):46+(Ft-46)*tn((M-8)/5.6,0,1);n.fov!==zt&&(n.fov=zt,n.updateProjectionMatrix());let oe=_==="lake"&&C?.tick(Nt,J,n),Jt=Nt?oe.x:Rs(it.x,_),kt=Nt?oe.z:Is(it.y,_),ee=Nt?oe.y+.38:Mt(Jt,kt);a.root.position.set(Jt,ee,kt),y.position.set(Jt,ee+.028,kt),S(y,Jt,kt),E?.tick?.(J,J-(bt?.struck??-15));let Re=a.root.rotation.y,en=(F?0:it.heading||0)-Re;a.root.rotation.y+=Math.atan2(Math.sin(en),Math.cos(en))*(rt?1:ct||Ut?.8:.4),(W||rt||F)&&(I=-10);let nn=Tt&&D0(Tt);if(nn&&(a.root.rotation.y=it.heading),Nt&&(a.root.rotation.y=C.boat.rotation.y),a.animate(J,W>0,rt,U(a.root.position,(J-I)/2.75),ct,xt,nn,Nt?C.hands:null),Y(Tt,nn,a),N(xt),ct&&(ct.origin.y=ee),lt(ct,a.spout(ot)),ut.wood.visible=ut.stone.visible=!1,ct?.applied&&ut[ct.kind]){let Q=ut[ct.kind],dt=ct.targets[0],_t=tn((ct.progress-.6)/.4,0,1),ft=_t*_t*(3-2*_t);Q.visible=!0,Q.position.set(dt.x+(Jt-dt.x)*ft*.67,(_==="lake"?Mt(dt.x,dt.z):0)+.63*Math.sin(_t*Math.PI),dt.z+(kt-dt.z)*ft*.67),Q.scale.setScalar(1-ft),Q.rotation.y=_t*.87}let hn=tn(J-H,0,.22);if(H=J,!Ut&&L&&!(xt?.defeat&&J-xt.defeat.time<.52)&&(St={start:M,angle:b,rot:v,t:0,target:L.distance,tilt:L.angle,turn:L.rot-v},L=null),St){let Q=St.t=Math.min(1,St.t+hn*1.23),dt=Q*Q*(3-2*Q);M=St.start+(St.target-St.start)*dt,b=St.angle+(St.tilt-St.angle)*dt,St.turn&&(v=St.rot+St.turn*dt),Q===1&&(St=null)}for(let{drop:Q,index:dt,x:_t,z:ft}of nt)Q.position.y=1.06+.075*Math.sin(2.7*J+_t),Q.visible=!(ct?.kind==="water"&&ct.targets.some(At=>At.x===_t&&At.z===ft)),Q.scale.setScalar((D.plots[dt].age?.55:.49)*tn(M/12,.76,1.26));for(let{npc:Q,o:dt,anchor:_t,badge:ft}of at){let At=Q.root.position;_t.x=Rs(dt.x,_),_t.z=Is(dt.y,_);let Bt=_t.x-At.x,Gt=_t.z-At.z,Wt=Math.hypot(Bt,Gt),$t=Wt>.015,te=Math.hypot(Jt-At.x,kt-At.z)<4.1;if($t){let ge=Math.min(1,hn*2.25/Wt);At.x+=Bt*ge,At.z+=Gt*ge,ft.position.x=At.x,ft.position.z=At.z+.2}let fe=($t?Math.atan2(Bt,Gt):te?Math.atan2(Jt-At.x,kt-At.z):Math.atan2(-At.x,13))-Q.root.rotation.y;Q.root.rotation.y+=Math.atan2(Math.sin(fe),Math.cos(fe))*.28,Q.animate(J,$t,!$t&&te)}B&&(B.rotation.set(.28*Math.sin(J),J*.68,.37),B.position.y=2.17+Math.sin(J*1.72)*.08);let Ge=Ut&&b0(xt);for(let{m:Q,mob:dt,key:_t,i:ft,x:At,z:Bt,size:Gt}of O)if(dt&&Ge&&ft===Ut.index){Q.position.set(At+Ge.dx,Ge.lift,Bt+Ge.dz),Q.rotation.set(Ge.pitch,Ge.aim+Ge.turn,Ge.roll,"YXZ");let Wt=Gt/Math.sqrt(Ge.squash);Q.scale.set(Wt,Ge.squash*Gt,Wt)}else Q.position.set(At,dt&&_t!=="wolf"?.16+.16*Math.sin(J*3+At):0,Bt),Q.rotation.set(0,dt?Math.atan2(Jt-At,kt-Bt):Math.sin(J*.78+At)*.32,0),Q.scale.set(Gt,Gt*(1+.025*Math.sin(J*3+At)),Gt);for(let Q of A)Q.rotation.z=J*.38;for(let{badge:Q,h:dt}of T)if(Q.position.y=dt+.063*Math.sin(J*2+Q.position.x),Q.visible=!F&&!Tt&&!bt&&!Nt,Q.userData.key.startsWith("mob:")&&(Q.visible=!F&&!Ut&&!Tt),_==="hall"){let _t=tn(n.position.distanceTo(Q.position)/14,.5,1);Q.scale.set(3.55*_t,1.04*_t,1)}let Fn=0;if(Z){let Q=D.daily.shipped?tn((J-(j??J-13))/12,0,1):0,dt=Q*Q*(3-2*Q);Fn=4*Q*(1-Q)*tn((Q-.17)*3,0,1),Z.position.set(-17.25-dt*17,-.44+.065*Math.sin(J*1.35),-16.65-dt*22),Z.rotation.set(Math.sin(J*1.82)*.013,-Math.min(1,Q*1.8)*2.5,Math.sin(J*1.25)*.022),mt&&(mt.visible=!F&&!Tt&&(!D.daily.shipped||Q>=.7))}Rt(Jt,kt,yt,J);let Gi=(_==="farm"?2.65*tn((Jt+9)/9,.28,1):_==="coast"?3.9:0)*tn((M-9)/7,0,1)*Math.min(n.aspect/1.6,1);$=tn($+(Ut?1:-1)*hn*2.1,0,1);let Vs=Ut?$*.46:0,Ri=Jt-Gi*Math.cos(v)*(1-$)+((Ut?.center.x??Jt)-Jt)*Vs,Gs=kt+Gi*Math.sin(v)*(1-$)+((Ut?.center.z??kt)-kt)*Vs,Hi=(1.13+Math.max(0,M-5)*.15)*(1-$)+$*.68+ee,ja=M*Math.cos(b);!bt&&!Nt&&(n.position.set(Ri+ja*Math.sin(v),Hi+M*Math.sin(b),Gs+ja*Math.cos(v)),_==="lake"&&(n.position.y=Math.max(n.position.y,is(n.position.x,n.position.z)+1.48)),n.lookAt(Ri,Hi,Gs));for(let Q of o.children){let dt=Q.userData.key;dt==="fish"&&(Q.visible=!Tt&&!F&&!bt&&!Nt),dt==="ferry"&&!Q.isSprite&&(Q.visible=!Tt),!Q.isSprite&&(_==="coast"&&(dt==="shop"||dt==="booth")||_==="farm"&&dt==="stone:9")&&(Q.visible=!Tt)}if(Tt){let Q=_==="farm",dt=tn((n.aspect-.45)/.62,0,1),_t=Q?-.87+.19*dt:_==="lake"?.68+.21*dt:-.67-.2*dt,ft=9.28+Math.max(0,1-n.aspect)*11,At=Jt+(Q?2.62:0),Bt=kt-(Q?0:2.62),Gt=(Q?.34:.268)+.047*(1-dt),Wt=.65*Math.max(nn.wind,nn.back);n.position.set(At+ft*Math.cos(Gt)*Math.sin(_t),.41+Wt*.45+ft*Math.sin(Gt),Bt+ft*Math.cos(Gt)*Math.cos(_t)),n.lookAt(At,.41+Wt,Bt)}_==="hall"?P(J,n,D):Nt?P(J,C.boat,1):P?.(J,Z,Fn),p.update(n,e.domElement,Nt?null:a.root.position);let V=_==="hall"?0:tn((D.minutes-1020)/200,0,1);s.fog.far=_==="lake"?136:110,_==="town"&&D.patrolWins&&st.animate(J,V),c.intensity=2.1-V*1.1,f.intensity=1.65-.47*V,_!=="hall"&&d.update(s,n,J,Nt?C.boat:Z),e.render(s,n)}function wt(it,W){Vt.set(it/i.clientWidth*2-1,1-W/i.clientHeight*2),qt.setFromCamera(Vt,n);let rt=qt.intersectObjects(o.children.filter(yt=>yt.visible&&!(D.daily.shipped&&yt===Z)),!0)[0];if(rt){let yt=rt.object;for(;yt&&!yt.userData.key;)yt=yt.parent;if(yt)return{key:yt.userData.key}}if(_==="lake"){let yt=qt.intersectObject(r.getObjectByName("terrain"),!1)[0]?.point;if(yt?.x<-1.3)return Da(yt,_)}let J=qt.ray.intersectPlane(q,z);if(!(!J||Math.abs(J.x)>36||Math.abs(J.z)>22)){if(_==="farm"&&J.x>15&&Math.abs(J.z-si.z)<2.2){if(J.x>23.8)return{key:"bridge"};J.z=si.z}return Da(J,_)}}function It(it,W){St=L=null,v-=it*.006,b=tn(b+W*.005,.065,1.17)}function Ot(it){St=L=null,M=tn(M*Math.exp(it*.0011),3.35,_==="hall"?13.6:29)}function Pt(it,W){let rt=Rs(it,_),J=Is(W,_);return z.set(rt,2.25+(_==="lake"?Mt(rt,J):0),J).project(n),[tn(50+z.x*50,9,91),tn(50-z.y*50,18,84)]}function Ct(it,W){return[it*Math.cos(v)+W*Math.sin(v),W*Math.cos(v)-it*Math.sin(v)]}return e.domElement.style.removeProperty("display"),i.append(e.domElement),{rotate:It,zoom:Ot,reset:X,resize:pt,sync:gt,draw:Lt,pick:wt,direction:Ct,outfit:et,labelPoint:Pt,portrait:ht,frameField:Dt,frameBattle:vt,get walker(){return G},depart(it){j=it},pray(it){I=it}}};})();
