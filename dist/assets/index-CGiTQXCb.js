function zh(e,t){for(var a=0;a<t.length;a++){const l=t[a];if(typeof l!="string"&&!Array.isArray(l)){for(const n in l)if(n!=="default"&&!(n in e)){const i=Object.getOwnPropertyDescriptor(l,n);i&&Object.defineProperty(e,n,i.get?i:{enumerable:!0,get:()=>l[n]})}}}return Object.freeze(Object.defineProperty(e,Symbol.toStringTag,{value:"Module"}))}(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))l(n);new MutationObserver(n=>{for(const i of n)if(i.type==="childList")for(const u of i.addedNodes)u.tagName==="LINK"&&u.rel==="modulepreload"&&l(u)}).observe(document,{childList:!0,subtree:!0});function a(n){const i={};return n.integrity&&(i.integrity=n.integrity),n.referrerPolicy&&(i.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?i.credentials="include":n.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function l(n){if(n.ep)return;n.ep=!0;const i=a(n);fetch(n.href,i)}})();function Wo(e){return e&&e.__esModule&&Object.prototype.hasOwnProperty.call(e,"default")?e.default:e}var Fo={exports:{}},Ki={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Eh=Symbol.for("react.transitional.element"),Ah=Symbol.for("react.fragment");function Io(e,t,a){var l=null;if(a!==void 0&&(l=""+a),t.key!==void 0&&(l=""+t.key),"key"in t){a={};for(var n in t)n!=="key"&&(a[n]=t[n])}else a=t;return t=a.ref,{$$typeof:Eh,type:e,key:l,ref:t!==void 0?t:null,props:a}}Ki.Fragment=Ah;Ki.jsx=Io;Ki.jsxs=Io;Fo.exports=Ki;var c=Fo.exports,Po={exports:{}},U={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var is=Symbol.for("react.transitional.element"),Th=Symbol.for("react.portal"),Ch=Symbol.for("react.fragment"),_h=Symbol.for("react.strict_mode"),Mh=Symbol.for("react.profiler"),Oh=Symbol.for("react.consumer"),Dh=Symbol.for("react.context"),Uh=Symbol.for("react.forward_ref"),wh=Symbol.for("react.suspense"),Rh=Symbol.for("react.memo"),ef=Symbol.for("react.lazy"),Hh=Symbol.for("react.activity"),dr=Symbol.iterator;function Bh(e){return e===null||typeof e!="object"?null:(e=dr&&e[dr]||e["@@iterator"],typeof e=="function"?e:null)}var tf={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},af=Object.assign,lf={};function yl(e,t,a){this.props=e,this.context=t,this.refs=lf,this.updater=a||tf}yl.prototype.isReactComponent={};yl.prototype.setState=function(e,t){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,t,"setState")};yl.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function nf(){}nf.prototype=yl.prototype;function us(e,t,a){this.props=e,this.context=t,this.refs=lf,this.updater=a||tf}var cs=us.prototype=new nf;cs.constructor=us;af(cs,yl.prototype);cs.isPureReactComponent=!0;var mr=Array.isArray;function nc(){}var I={H:null,A:null,T:null,S:null},uf=Object.prototype.hasOwnProperty;function ss(e,t,a){var l=a.ref;return{$$typeof:is,type:e,key:t,ref:l!==void 0?l:null,props:a}}function qh(e,t){return ss(e.type,t,e.props)}function rs(e){return typeof e=="object"&&e!==null&&e.$$typeof===is}function Lh(e){var t={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(a){return t[a]})}var hr=/\/+/g;function bu(e,t){return typeof e=="object"&&e!==null&&e.key!=null?Lh(""+e.key):t.toString(36)}function Yh(e){switch(e.status){case"fulfilled":return e.value;case"rejected":throw e.reason;default:switch(typeof e.status=="string"?e.then(nc,nc):(e.status="pending",e.then(function(t){e.status==="pending"&&(e.status="fulfilled",e.value=t)},function(t){e.status==="pending"&&(e.status="rejected",e.reason=t)})),e.status){case"fulfilled":return e.value;case"rejected":throw e.reason}}throw e}function Ba(e,t,a,l,n){var i=typeof e;(i==="undefined"||i==="boolean")&&(e=null);var u=!1;if(e===null)u=!0;else switch(i){case"bigint":case"string":case"number":u=!0;break;case"object":switch(e.$$typeof){case is:case Th:u=!0;break;case ef:return u=e._init,Ba(u(e._payload),t,a,l,n)}}if(u)return n=n(e),u=l===""?"."+bu(e,0):l,mr(n)?(a="",u!=null&&(a=u.replace(hr,"$&/")+"/"),Ba(n,t,a,"",function(f){return f})):n!=null&&(rs(n)&&(n=qh(n,a+(n.key==null||e&&e.key===n.key?"":(""+n.key).replace(hr,"$&/")+"/")+u)),t.push(n)),1;u=0;var s=l===""?".":l+":";if(mr(e))for(var r=0;r<e.length;r++)l=e[r],i=s+bu(l,r),u+=Ba(l,t,a,i,n);else if(r=Bh(e),typeof r=="function")for(e=r.call(e),r=0;!(l=e.next()).done;)l=l.value,i=s+bu(l,r++),u+=Ba(l,t,a,i,n);else if(i==="object"){if(typeof e.then=="function")return Ba(Yh(e),t,a,l,n);throw t=String(e),Error("Objects are not valid as a React child (found: "+(t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)+"). If you meant to render a collection of children, use an array instead.")}return u}function Rn(e,t,a){if(e==null)return e;var l=[],n=0;return Ba(e,l,"","",function(i){return t.call(a,i,n++)}),l}function Gh(e){if(e._status===-1){var t=e._result;t=t(),t.then(function(a){(e._status===0||e._status===-1)&&(e._status=1,e._result=a)},function(a){(e._status===0||e._status===-1)&&(e._status=2,e._result=a)}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var vr=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},Xh={map:Rn,forEach:function(e,t,a){Rn(e,function(){t.apply(this,arguments)},a)},count:function(e){var t=0;return Rn(e,function(){t++}),t},toArray:function(e){return Rn(e,function(t){return t})||[]},only:function(e){if(!rs(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};U.Activity=Hh;U.Children=Xh;U.Component=yl;U.Fragment=Ch;U.Profiler=Mh;U.PureComponent=us;U.StrictMode=_h;U.Suspense=wh;U.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=I;U.__COMPILER_RUNTIME={__proto__:null,c:function(e){return I.H.useMemoCache(e)}};U.cache=function(e){return function(){return e.apply(null,arguments)}};U.cacheSignal=function(){return null};U.cloneElement=function(e,t,a){if(e==null)throw Error("The argument must be a React element, but you passed "+e+".");var l=af({},e.props),n=e.key;if(t!=null)for(i in t.key!==void 0&&(n=""+t.key),t)!uf.call(t,i)||i==="key"||i==="__self"||i==="__source"||i==="ref"&&t.ref===void 0||(l[i]=t[i]);var i=arguments.length-2;if(i===1)l.children=a;else if(1<i){for(var u=Array(i),s=0;s<i;s++)u[s]=arguments[s+2];l.children=u}return ss(e.type,n,l)};U.createContext=function(e){return e={$$typeof:Dh,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:Oh,_context:e},e};U.createElement=function(e,t,a){var l,n={},i=null;if(t!=null)for(l in t.key!==void 0&&(i=""+t.key),t)uf.call(t,l)&&l!=="key"&&l!=="__self"&&l!=="__source"&&(n[l]=t[l]);var u=arguments.length-2;if(u===1)n.children=a;else if(1<u){for(var s=Array(u),r=0;r<u;r++)s[r]=arguments[r+2];n.children=s}if(e&&e.defaultProps)for(l in u=e.defaultProps,u)n[l]===void 0&&(n[l]=u[l]);return ss(e,i,n)};U.createRef=function(){return{current:null}};U.forwardRef=function(e){return{$$typeof:Uh,render:e}};U.isValidElement=rs;U.lazy=function(e){return{$$typeof:ef,_payload:{_status:-1,_result:e},_init:Gh}};U.memo=function(e,t){return{$$typeof:Rh,type:e,compare:t===void 0?null:t}};U.startTransition=function(e){var t=I.T,a={};I.T=a;try{var l=e(),n=I.S;n!==null&&n(a,l),typeof l=="object"&&l!==null&&typeof l.then=="function"&&l.then(nc,vr)}catch(i){vr(i)}finally{t!==null&&a.types!==null&&(t.types=a.types),I.T=t}};U.unstable_useCacheRefresh=function(){return I.H.useCacheRefresh()};U.use=function(e){return I.H.use(e)};U.useActionState=function(e,t,a){return I.H.useActionState(e,t,a)};U.useCallback=function(e,t){return I.H.useCallback(e,t)};U.useContext=function(e){return I.H.useContext(e)};U.useDebugValue=function(){};U.useDeferredValue=function(e,t){return I.H.useDeferredValue(e,t)};U.useEffect=function(e,t){return I.H.useEffect(e,t)};U.useEffectEvent=function(e){return I.H.useEffectEvent(e)};U.useId=function(){return I.H.useId()};U.useImperativeHandle=function(e,t,a){return I.H.useImperativeHandle(e,t,a)};U.useInsertionEffect=function(e,t){return I.H.useInsertionEffect(e,t)};U.useLayoutEffect=function(e,t){return I.H.useLayoutEffect(e,t)};U.useMemo=function(e,t){return I.H.useMemo(e,t)};U.useOptimistic=function(e,t){return I.H.useOptimistic(e,t)};U.useReducer=function(e,t,a){return I.H.useReducer(e,t,a)};U.useRef=function(e){return I.H.useRef(e)};U.useState=function(e){return I.H.useState(e)};U.useSyncExternalStore=function(e,t,a){return I.H.useSyncExternalStore(e,t,a)};U.useTransition=function(){return I.H.useTransition()};U.version="19.2.7";Po.exports=U;var S=Po.exports;const cf=Wo(S),Qh=zh({__proto__:null,default:cf},[S]);var sf={exports:{}},Ji={},rf={exports:{}},of={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(e){function t(A,H){var R=A.length;A.push(H);e:for(;0<R;){var ne=R-1>>>1,he=A[ne];if(0<n(he,H))A[ne]=H,A[R]=he,R=ne;else break e}}function a(A){return A.length===0?null:A[0]}function l(A){if(A.length===0)return null;var H=A[0],R=A.pop();if(R!==H){A[0]=R;e:for(var ne=0,he=A.length,Dn=he>>>1;ne<Dn;){var Un=2*(ne+1)-1,yu=A[Un],fa=Un+1,wn=A[fa];if(0>n(yu,R))fa<he&&0>n(wn,yu)?(A[ne]=wn,A[fa]=R,ne=fa):(A[ne]=yu,A[Un]=R,ne=Un);else if(fa<he&&0>n(wn,R))A[ne]=wn,A[fa]=R,ne=fa;else break e}}return H}function n(A,H){var R=A.sortIndex-H.sortIndex;return R!==0?R:A.id-H.id}if(e.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var i=performance;e.unstable_now=function(){return i.now()}}else{var u=Date,s=u.now();e.unstable_now=function(){return u.now()-s}}var r=[],f=[],m=1,h=null,v=3,p=!1,b=!1,j=!1,N=!1,d=typeof setTimeout=="function"?setTimeout:null,o=typeof clearTimeout=="function"?clearTimeout:null,g=typeof setImmediate<"u"?setImmediate:null;function y(A){for(var H=a(f);H!==null;){if(H.callback===null)l(f);else if(H.startTime<=A)l(f),H.sortIndex=H.expirationTime,t(r,H);else break;H=a(f)}}function z(A){if(j=!1,y(A),!b)if(a(r)!==null)b=!0,_||(_=!0,lt());else{var H=a(f);H!==null&&_l(z,H.startTime-A)}}var _=!1,E=-1,C=5,O=-1;function D(){return N?!0:!(e.unstable_now()-O<C)}function Ne(){if(N=!1,_){var A=e.unstable_now();O=A;var H=!0;try{e:{b=!1,j&&(j=!1,o(E),E=-1),p=!0;var R=v;try{t:{for(y(A),h=a(r);h!==null&&!(h.expirationTime>A&&D());){var ne=h.callback;if(typeof ne=="function"){h.callback=null,v=h.priorityLevel;var he=ne(h.expirationTime<=A);if(A=e.unstable_now(),typeof he=="function"){h.callback=he,y(A),H=!0;break t}h===a(r)&&l(r),y(A)}else l(r);h=a(r)}if(h!==null)H=!0;else{var Dn=a(f);Dn!==null&&_l(z,Dn.startTime-A),H=!1}}break e}finally{h=null,v=R,p=!1}H=void 0}}finally{H?lt():_=!1}}}var lt;if(typeof g=="function")lt=function(){g(Ne)};else if(typeof MessageChannel<"u"){var T=new MessageChannel,ce=T.port2;T.port1.onmessage=Ne,lt=function(){ce.postMessage(null)}}else lt=function(){d(Ne,0)};function _l(A,H){E=d(function(){A(e.unstable_now())},H)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(A){A.callback=null},e.unstable_forceFrameRate=function(A){0>A||125<A?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):C=0<A?Math.floor(1e3/A):5},e.unstable_getCurrentPriorityLevel=function(){return v},e.unstable_next=function(A){switch(v){case 1:case 2:case 3:var H=3;break;default:H=v}var R=v;v=H;try{return A()}finally{v=R}},e.unstable_requestPaint=function(){N=!0},e.unstable_runWithPriority=function(A,H){switch(A){case 1:case 2:case 3:case 4:case 5:break;default:A=3}var R=v;v=A;try{return H()}finally{v=R}},e.unstable_scheduleCallback=function(A,H,R){var ne=e.unstable_now();switch(typeof R=="object"&&R!==null?(R=R.delay,R=typeof R=="number"&&0<R?ne+R:ne):R=ne,A){case 1:var he=-1;break;case 2:he=250;break;case 5:he=1073741823;break;case 4:he=1e4;break;default:he=5e3}return he=R+he,A={id:m++,callback:H,priorityLevel:A,startTime:R,expirationTime:he,sortIndex:-1},R>ne?(A.sortIndex=R,t(f,A),a(r)===null&&A===a(f)&&(j?(o(E),E=-1):j=!0,_l(z,R-ne))):(A.sortIndex=he,t(r,A),b||p||(b=!0,_||(_=!0,lt()))),A},e.unstable_shouldYield=D,e.unstable_wrapCallback=function(A){var H=v;return function(){var R=v;v=H;try{return A.apply(this,arguments)}finally{v=R}}}})(of);rf.exports=of;var Zh=rf.exports,ff={exports:{}},Ae={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Vh=S;function df(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)t+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function Ht(){}var Ee={d:{f:Ht,r:function(){throw Error(df(522))},D:Ht,C:Ht,L:Ht,m:Ht,X:Ht,S:Ht,M:Ht},p:0,findDOMNode:null},kh=Symbol.for("react.portal");function Kh(e,t,a){var l=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:kh,key:l==null?null:""+l,children:e,containerInfo:t,implementation:a}}var Xl=Vh.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function $i(e,t){if(e==="font")return"";if(typeof t=="string")return t==="use-credentials"?t:""}Ae.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=Ee;Ae.createPortal=function(e,t){var a=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)throw Error(df(299));return Kh(e,t,null,a)};Ae.flushSync=function(e){var t=Xl.T,a=Ee.p;try{if(Xl.T=null,Ee.p=2,e)return e()}finally{Xl.T=t,Ee.p=a,Ee.d.f()}};Ae.preconnect=function(e,t){typeof e=="string"&&(t?(t=t.crossOrigin,t=typeof t=="string"?t==="use-credentials"?t:"":void 0):t=null,Ee.d.C(e,t))};Ae.prefetchDNS=function(e){typeof e=="string"&&Ee.d.D(e)};Ae.preinit=function(e,t){if(typeof e=="string"&&t&&typeof t.as=="string"){var a=t.as,l=$i(a,t.crossOrigin),n=typeof t.integrity=="string"?t.integrity:void 0,i=typeof t.fetchPriority=="string"?t.fetchPriority:void 0;a==="style"?Ee.d.S(e,typeof t.precedence=="string"?t.precedence:void 0,{crossOrigin:l,integrity:n,fetchPriority:i}):a==="script"&&Ee.d.X(e,{crossOrigin:l,integrity:n,fetchPriority:i,nonce:typeof t.nonce=="string"?t.nonce:void 0})}};Ae.preinitModule=function(e,t){if(typeof e=="string")if(typeof t=="object"&&t!==null){if(t.as==null||t.as==="script"){var a=$i(t.as,t.crossOrigin);Ee.d.M(e,{crossOrigin:a,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0})}}else t==null&&Ee.d.M(e)};Ae.preload=function(e,t){if(typeof e=="string"&&typeof t=="object"&&t!==null&&typeof t.as=="string"){var a=t.as,l=$i(a,t.crossOrigin);Ee.d.L(e,a,{crossOrigin:l,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,type:typeof t.type=="string"?t.type:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy=="string"?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet=="string"?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes=="string"?t.imageSizes:void 0,media:typeof t.media=="string"?t.media:void 0})}};Ae.preloadModule=function(e,t){if(typeof e=="string")if(t){var a=$i(t.as,t.crossOrigin);Ee.d.m(e,{as:typeof t.as=="string"&&t.as!=="script"?t.as:void 0,crossOrigin:a,integrity:typeof t.integrity=="string"?t.integrity:void 0})}else Ee.d.m(e)};Ae.requestFormReset=function(e){Ee.d.r(e)};Ae.unstable_batchedUpdates=function(e,t){return e(t)};Ae.useFormState=function(e,t,a){return Xl.H.useFormState(e,t,a)};Ae.useFormStatus=function(){return Xl.H.useHostTransitionStatus()};Ae.version="19.2.7";function mf(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(mf)}catch(e){console.error(e)}}mf(),ff.exports=Ae;var Jh=ff.exports;/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var me=Zh,hf=S,$h=Jh;function x(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)t+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function vf(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function xn(e){var t=e,a=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,t.flags&4098&&(a=t.return),e=t.return;while(e)}return t.tag===3?a:null}function gf(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function pf(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function gr(e){if(xn(e)!==e)throw Error(x(188))}function Wh(e){var t=e.alternate;if(!t){if(t=xn(e),t===null)throw Error(x(188));return t!==e?null:e}for(var a=e,l=t;;){var n=a.return;if(n===null)break;var i=n.alternate;if(i===null){if(l=n.return,l!==null){a=l;continue}break}if(n.child===i.child){for(i=n.child;i;){if(i===a)return gr(n),e;if(i===l)return gr(n),t;i=i.sibling}throw Error(x(188))}if(a.return!==l.return)a=n,l=i;else{for(var u=!1,s=n.child;s;){if(s===a){u=!0,a=n,l=i;break}if(s===l){u=!0,l=n,a=i;break}s=s.sibling}if(!u){for(s=i.child;s;){if(s===a){u=!0,a=i,l=n;break}if(s===l){u=!0,l=i,a=n;break}s=s.sibling}if(!u)throw Error(x(189))}}if(a.alternate!==l)throw Error(x(190))}if(a.tag!==3)throw Error(x(188));return a.stateNode.current===a?e:t}function yf(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=yf(e),t!==null)return t;e=e.sibling}return null}var P=Object.assign,Fh=Symbol.for("react.element"),Hn=Symbol.for("react.transitional.element"),Bl=Symbol.for("react.portal"),Ga=Symbol.for("react.fragment"),bf=Symbol.for("react.strict_mode"),ic=Symbol.for("react.profiler"),xf=Symbol.for("react.consumer"),St=Symbol.for("react.context"),os=Symbol.for("react.forward_ref"),uc=Symbol.for("react.suspense"),cc=Symbol.for("react.suspense_list"),fs=Symbol.for("react.memo"),Bt=Symbol.for("react.lazy"),sc=Symbol.for("react.activity"),Ih=Symbol.for("react.memo_cache_sentinel"),pr=Symbol.iterator;function Ml(e){return e===null||typeof e!="object"?null:(e=pr&&e[pr]||e["@@iterator"],typeof e=="function"?e:null)}var Ph=Symbol.for("react.client.reference");function rc(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===Ph?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case Ga:return"Fragment";case ic:return"Profiler";case bf:return"StrictMode";case uc:return"Suspense";case cc:return"SuspenseList";case sc:return"Activity"}if(typeof e=="object")switch(e.$$typeof){case Bl:return"Portal";case St:return e.displayName||"Context";case xf:return(e._context.displayName||"Context")+".Consumer";case os:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case fs:return t=e.displayName||null,t!==null?t:rc(e.type)||"Memo";case Bt:t=e._payload,e=e._init;try{return rc(e(t))}catch{}}return null}var ql=Array.isArray,M=hf.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Q=$h.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,ya={pending:!1,data:null,method:null,action:null},oc=[],Xa=-1;function ot(e){return{current:e}}function pe(e){0>Xa||(e.current=oc[Xa],oc[Xa]=null,Xa--)}function $(e,t){Xa++,oc[Xa]=e.current,e.current=t}var rt=ot(null),an=ot(null),$t=ot(null),gi=ot(null);function pi(e,t){switch($($t,t),$(an,e),$(rt,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?zo(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=zo(t),e=Ym(t,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}pe(rt),$(rt,e)}function ul(){pe(rt),pe(an),pe($t)}function fc(e){e.memoizedState!==null&&$(gi,e);var t=rt.current,a=Ym(t,e.type);t!==a&&($(an,e),$(rt,a))}function yi(e){an.current===e&&(pe(rt),pe(an)),gi.current===e&&(pe(gi),hn._currentValue=ya)}var xu,yr;function ma(e){if(xu===void 0)try{throw Error()}catch(a){var t=a.stack.trim().match(/\n( *(at )?)/);xu=t&&t[1]||"",yr=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+xu+e+yr}var Su=!1;function ju(e,t){if(!e||Su)return"";Su=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var l={DetermineComponentFrameRoot:function(){try{if(t){var h=function(){throw Error()};if(Object.defineProperty(h.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(h,[])}catch(p){var v=p}Reflect.construct(e,[],h)}else{try{h.call()}catch(p){v=p}e.call(h.prototype)}}else{try{throw Error()}catch(p){v=p}(h=e())&&typeof h.catch=="function"&&h.catch(function(){})}}catch(p){if(p&&v&&typeof p.stack=="string")return[p.stack,v.stack]}return[null,null]}};l.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var n=Object.getOwnPropertyDescriptor(l.DetermineComponentFrameRoot,"name");n&&n.configurable&&Object.defineProperty(l.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var i=l.DetermineComponentFrameRoot(),u=i[0],s=i[1];if(u&&s){var r=u.split(`
`),f=s.split(`
`);for(n=l=0;l<r.length&&!r[l].includes("DetermineComponentFrameRoot");)l++;for(;n<f.length&&!f[n].includes("DetermineComponentFrameRoot");)n++;if(l===r.length||n===f.length)for(l=r.length-1,n=f.length-1;1<=l&&0<=n&&r[l]!==f[n];)n--;for(;1<=l&&0<=n;l--,n--)if(r[l]!==f[n]){if(l!==1||n!==1)do if(l--,n--,0>n||r[l]!==f[n]){var m=`
`+r[l].replace(" at new "," at ");return e.displayName&&m.includes("<anonymous>")&&(m=m.replace("<anonymous>",e.displayName)),m}while(1<=l&&0<=n);break}}}finally{Su=!1,Error.prepareStackTrace=a}return(a=e?e.displayName||e.name:"")?ma(a):""}function e0(e,t){switch(e.tag){case 26:case 27:case 5:return ma(e.type);case 16:return ma("Lazy");case 13:return e.child!==t&&t!==null?ma("Suspense Fallback"):ma("Suspense");case 19:return ma("SuspenseList");case 0:case 15:return ju(e.type,!1);case 11:return ju(e.type.render,!1);case 1:return ju(e.type,!0);case 31:return ma("Activity");default:return""}}function br(e){try{var t="",a=null;do t+=e0(e,a),a=e,e=e.return;while(e);return t}catch(l){return`
Error generating stack: `+l.message+`
`+l.stack}}var dc=Object.prototype.hasOwnProperty,ds=me.unstable_scheduleCallback,Nu=me.unstable_cancelCallback,t0=me.unstable_shouldYield,a0=me.unstable_requestPaint,qe=me.unstable_now,l0=me.unstable_getCurrentPriorityLevel,Sf=me.unstable_ImmediatePriority,jf=me.unstable_UserBlockingPriority,bi=me.unstable_NormalPriority,n0=me.unstable_LowPriority,Nf=me.unstable_IdlePriority,i0=me.log,u0=me.unstable_setDisableYieldValue,Sn=null,Le=null;function Qt(e){if(typeof i0=="function"&&u0(e),Le&&typeof Le.setStrictMode=="function")try{Le.setStrictMode(Sn,e)}catch{}}var Ye=Math.clz32?Math.clz32:r0,c0=Math.log,s0=Math.LN2;function r0(e){return e>>>=0,e===0?32:31-(c0(e)/s0|0)|0}var Bn=256,qn=262144,Ln=4194304;function ha(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&261888;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function Wi(e,t,a){var l=e.pendingLanes;if(l===0)return 0;var n=0,i=e.suspendedLanes,u=e.pingedLanes;e=e.warmLanes;var s=l&134217727;return s!==0?(l=s&~i,l!==0?n=ha(l):(u&=s,u!==0?n=ha(u):a||(a=s&~e,a!==0&&(n=ha(a))))):(s=l&~i,s!==0?n=ha(s):u!==0?n=ha(u):a||(a=l&~e,a!==0&&(n=ha(a)))),n===0?0:t!==0&&t!==n&&!(t&i)&&(i=n&-n,a=t&-t,i>=a||i===32&&(a&4194048)!==0)?t:n}function jn(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function o0(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function zf(){var e=Ln;return Ln<<=1,!(Ln&62914560)&&(Ln=4194304),e}function zu(e){for(var t=[],a=0;31>a;a++)t.push(e);return t}function Nn(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function f0(e,t,a,l,n,i){var u=e.pendingLanes;e.pendingLanes=a,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=a,e.entangledLanes&=a,e.errorRecoveryDisabledLanes&=a,e.shellSuspendCounter=0;var s=e.entanglements,r=e.expirationTimes,f=e.hiddenUpdates;for(a=u&~a;0<a;){var m=31-Ye(a),h=1<<m;s[m]=0,r[m]=-1;var v=f[m];if(v!==null)for(f[m]=null,m=0;m<v.length;m++){var p=v[m];p!==null&&(p.lane&=-536870913)}a&=~h}l!==0&&Ef(e,l,0),i!==0&&n===0&&e.tag!==0&&(e.suspendedLanes|=i&~(u&~t))}function Ef(e,t,a){e.pendingLanes|=t,e.suspendedLanes&=~t;var l=31-Ye(t);e.entangledLanes|=t,e.entanglements[l]=e.entanglements[l]|1073741824|a&261930}function Af(e,t){var a=e.entangledLanes|=t;for(e=e.entanglements;a;){var l=31-Ye(a),n=1<<l;n&t|e[l]&t&&(e[l]|=t),a&=~n}}function Tf(e,t){var a=t&-t;return a=a&42?1:ms(a),a&(e.suspendedLanes|t)?0:a}function ms(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function hs(e){return e&=-e,2<e?8<e?e&134217727?32:268435456:8:2}function Cf(){var e=Q.p;return e!==0?e:(e=window.event,e===void 0?32:Fm(e.type))}function xr(e,t){var a=Q.p;try{return Q.p=e,t()}finally{Q.p=a}}var ra=Math.random().toString(36).slice(2),be="__reactFiber$"+ra,De="__reactProps$"+ra,bl="__reactContainer$"+ra,mc="__reactEvents$"+ra,d0="__reactListeners$"+ra,m0="__reactHandles$"+ra,Sr="__reactResources$"+ra,zn="__reactMarker$"+ra;function vs(e){delete e[be],delete e[De],delete e[mc],delete e[d0],delete e[m0]}function Qa(e){var t=e[be];if(t)return t;for(var a=e.parentNode;a;){if(t=a[bl]||a[be]){if(a=t.alternate,t.child!==null||a!==null&&a.child!==null)for(e=_o(e);e!==null;){if(a=e[be])return a;e=_o(e)}return t}e=a,a=e.parentNode}return null}function xl(e){if(e=e[be]||e[bl]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function Ll(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(x(33))}function Pa(e){var t=e[Sr];return t||(t=e[Sr]={hoistableStyles:new Map,hoistableScripts:new Map}),t}function ge(e){e[zn]=!0}var _f=new Set,Mf={};function Ca(e,t){cl(e,t),cl(e+"Capture",t)}function cl(e,t){for(Mf[e]=t,e=0;e<t.length;e++)_f.add(t[e])}var h0=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),jr={},Nr={};function v0(e){return dc.call(Nr,e)?!0:dc.call(jr,e)?!1:h0.test(e)?Nr[e]=!0:(jr[e]=!0,!1)}function ti(e,t,a){if(v0(t))if(a===null)e.removeAttribute(t);else{switch(typeof a){case"undefined":case"function":case"symbol":e.removeAttribute(t);return;case"boolean":var l=t.toLowerCase().slice(0,5);if(l!=="data-"&&l!=="aria-"){e.removeAttribute(t);return}}e.setAttribute(t,""+a)}}function Yn(e,t,a){if(a===null)e.removeAttribute(t);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttribute(t,""+a)}}function dt(e,t,a,l){if(l===null)e.removeAttribute(a);else{switch(typeof l){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(a);return}e.setAttributeNS(t,a,""+l)}}function Ve(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function Of(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function g0(e,t,a){var l=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&typeof l<"u"&&typeof l.get=="function"&&typeof l.set=="function"){var n=l.get,i=l.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return n.call(this)},set:function(u){a=""+u,i.call(this,u)}}),Object.defineProperty(e,t,{enumerable:l.enumerable}),{getValue:function(){return a},setValue:function(u){a=""+u},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function hc(e){if(!e._valueTracker){var t=Of(e)?"checked":"value";e._valueTracker=g0(e,t,""+e[t])}}function Df(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var a=t.getValue(),l="";return e&&(l=Of(e)?e.checked?"true":"false":e.value),e=l,e!==a?(t.setValue(e),!0):!1}function xi(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}var p0=/[\n"\\]/g;function Je(e){return e.replace(p0,function(t){return"\\"+t.charCodeAt(0).toString(16)+" "})}function vc(e,t,a,l,n,i,u,s){e.name="",u!=null&&typeof u!="function"&&typeof u!="symbol"&&typeof u!="boolean"?e.type=u:e.removeAttribute("type"),t!=null?u==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+Ve(t)):e.value!==""+Ve(t)&&(e.value=""+Ve(t)):u!=="submit"&&u!=="reset"||e.removeAttribute("value"),t!=null?gc(e,u,Ve(t)):a!=null?gc(e,u,Ve(a)):l!=null&&e.removeAttribute("value"),n==null&&i!=null&&(e.defaultChecked=!!i),n!=null&&(e.checked=n&&typeof n!="function"&&typeof n!="symbol"),s!=null&&typeof s!="function"&&typeof s!="symbol"&&typeof s!="boolean"?e.name=""+Ve(s):e.removeAttribute("name")}function Uf(e,t,a,l,n,i,u,s){if(i!=null&&typeof i!="function"&&typeof i!="symbol"&&typeof i!="boolean"&&(e.type=i),t!=null||a!=null){if(!(i!=="submit"&&i!=="reset"||t!=null)){hc(e);return}a=a!=null?""+Ve(a):"",t=t!=null?""+Ve(t):a,s||t===e.value||(e.value=t),e.defaultValue=t}l=l??n,l=typeof l!="function"&&typeof l!="symbol"&&!!l,e.checked=s?e.checked:!!l,e.defaultChecked=!!l,u!=null&&typeof u!="function"&&typeof u!="symbol"&&typeof u!="boolean"&&(e.name=u),hc(e)}function gc(e,t,a){t==="number"&&xi(e.ownerDocument)===e||e.defaultValue===""+a||(e.defaultValue=""+a)}function el(e,t,a,l){if(e=e.options,t){t={};for(var n=0;n<a.length;n++)t["$"+a[n]]=!0;for(a=0;a<e.length;a++)n=t.hasOwnProperty("$"+e[a].value),e[a].selected!==n&&(e[a].selected=n),n&&l&&(e[a].defaultSelected=!0)}else{for(a=""+Ve(a),t=null,n=0;n<e.length;n++){if(e[n].value===a){e[n].selected=!0,l&&(e[n].defaultSelected=!0);return}t!==null||e[n].disabled||(t=e[n])}t!==null&&(t.selected=!0)}}function wf(e,t,a){if(t!=null&&(t=""+Ve(t),t!==e.value&&(e.value=t),a==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=a!=null?""+Ve(a):""}function Rf(e,t,a,l){if(t==null){if(l!=null){if(a!=null)throw Error(x(92));if(ql(l)){if(1<l.length)throw Error(x(93));l=l[0]}a=l}a==null&&(a=""),t=a}a=Ve(t),e.defaultValue=a,l=e.textContent,l===a&&l!==""&&l!==null&&(e.value=l),hc(e)}function sl(e,t){if(t){var a=e.firstChild;if(a&&a===e.lastChild&&a.nodeType===3){a.nodeValue=t;return}}e.textContent=t}var y0=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function zr(e,t,a){var l=t.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?l?e.setProperty(t,""):t==="float"?e.cssFloat="":e[t]="":l?e.setProperty(t,a):typeof a!="number"||a===0||y0.has(t)?t==="float"?e.cssFloat=a:e[t]=(""+a).trim():e[t]=a+"px"}function Hf(e,t,a){if(t!=null&&typeof t!="object")throw Error(x(62));if(e=e.style,a!=null){for(var l in a)!a.hasOwnProperty(l)||t!=null&&t.hasOwnProperty(l)||(l.indexOf("--")===0?e.setProperty(l,""):l==="float"?e.cssFloat="":e[l]="");for(var n in t)l=t[n],t.hasOwnProperty(n)&&a[n]!==l&&zr(e,n,l)}else for(var i in t)t.hasOwnProperty(i)&&zr(e,i,t[i])}function gs(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var b0=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),x0=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function ai(e){return x0.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function jt(){}var pc=null;function ps(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Za=null,tl=null;function Er(e){var t=xl(e);if(t&&(e=t.stateNode)){var a=e[De]||null;e:switch(e=t.stateNode,t.type){case"input":if(vc(e,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),t=a.name,a.type==="radio"&&t!=null){for(a=e;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+Je(""+t)+'"][type="radio"]'),t=0;t<a.length;t++){var l=a[t];if(l!==e&&l.form===e.form){var n=l[De]||null;if(!n)throw Error(x(90));vc(l,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name)}}for(t=0;t<a.length;t++)l=a[t],l.form===e.form&&Df(l)}break e;case"textarea":wf(e,a.value,a.defaultValue);break e;case"select":t=a.value,t!=null&&el(e,!!a.multiple,t,!1)}}}var Eu=!1;function Bf(e,t,a){if(Eu)return e(t,a);Eu=!0;try{var l=e(t);return l}finally{if(Eu=!1,(Za!==null||tl!==null)&&(su(),Za&&(t=Za,e=tl,tl=Za=null,Er(t),e)))for(t=0;t<e.length;t++)Er(e[t])}}function ln(e,t){var a=e.stateNode;if(a===null)return null;var l=a[De]||null;if(l===null)return null;a=l[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(l=!l.disabled)||(e=e.type,l=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!l;break e;default:e=!1}if(e)return null;if(a&&typeof a!="function")throw Error(x(231,t,typeof a));return a}var Ct=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),yc=!1;if(Ct)try{var Ol={};Object.defineProperty(Ol,"passive",{get:function(){yc=!0}}),window.addEventListener("test",Ol,Ol),window.removeEventListener("test",Ol,Ol)}catch{yc=!1}var Zt=null,ys=null,li=null;function qf(){if(li)return li;var e,t=ys,a=t.length,l,n="value"in Zt?Zt.value:Zt.textContent,i=n.length;for(e=0;e<a&&t[e]===n[e];e++);var u=a-e;for(l=1;l<=u&&t[a-l]===n[i-l];l++);return li=n.slice(e,1<l?1-l:void 0)}function ni(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function Gn(){return!0}function Ar(){return!1}function Ue(e){function t(a,l,n,i,u){this._reactName=a,this._targetInst=n,this.type=l,this.nativeEvent=i,this.target=u,this.currentTarget=null;for(var s in e)e.hasOwnProperty(s)&&(a=e[s],this[s]=a?a(i):i[s]);return this.isDefaultPrevented=(i.defaultPrevented!=null?i.defaultPrevented:i.returnValue===!1)?Gn:Ar,this.isPropagationStopped=Ar,this}return P(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=Gn)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=Gn)},persist:function(){},isPersistent:Gn}),t}var _a={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Fi=Ue(_a),En=P({},_a,{view:0,detail:0}),S0=Ue(En),Au,Tu,Dl,Ii=P({},En,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:bs,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Dl&&(Dl&&e.type==="mousemove"?(Au=e.screenX-Dl.screenX,Tu=e.screenY-Dl.screenY):Tu=Au=0,Dl=e),Au)},movementY:function(e){return"movementY"in e?e.movementY:Tu}}),Tr=Ue(Ii),j0=P({},Ii,{dataTransfer:0}),N0=Ue(j0),z0=P({},En,{relatedTarget:0}),Cu=Ue(z0),E0=P({},_a,{animationName:0,elapsedTime:0,pseudoElement:0}),A0=Ue(E0),T0=P({},_a,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),C0=Ue(T0),_0=P({},_a,{data:0}),Cr=Ue(_0),M0={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},O0={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},D0={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function U0(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=D0[e])?!!t[e]:!1}function bs(){return U0}var w0=P({},En,{key:function(e){if(e.key){var t=M0[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=ni(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?O0[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:bs,charCode:function(e){return e.type==="keypress"?ni(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?ni(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),R0=Ue(w0),H0=P({},Ii,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),_r=Ue(H0),B0=P({},En,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:bs}),q0=Ue(B0),L0=P({},_a,{propertyName:0,elapsedTime:0,pseudoElement:0}),Y0=Ue(L0),G0=P({},Ii,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),X0=Ue(G0),Q0=P({},_a,{newState:0,oldState:0}),Z0=Ue(Q0),V0=[9,13,27,32],xs=Ct&&"CompositionEvent"in window,Ql=null;Ct&&"documentMode"in document&&(Ql=document.documentMode);var k0=Ct&&"TextEvent"in window&&!Ql,Lf=Ct&&(!xs||Ql&&8<Ql&&11>=Ql),Mr=" ",Or=!1;function Yf(e,t){switch(e){case"keyup":return V0.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Gf(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Va=!1;function K0(e,t){switch(e){case"compositionend":return Gf(t);case"keypress":return t.which!==32?null:(Or=!0,Mr);case"textInput":return e=t.data,e===Mr&&Or?null:e;default:return null}}function J0(e,t){if(Va)return e==="compositionend"||!xs&&Yf(e,t)?(e=qf(),li=ys=Zt=null,Va=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return Lf&&t.locale!=="ko"?null:t.data;default:return null}}var $0={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Dr(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!$0[e.type]:t==="textarea"}function Xf(e,t,a,l){Za?tl?tl.push(l):tl=[l]:Za=l,t=qi(t,"onChange"),0<t.length&&(a=new Fi("onChange","change",null,a,l),e.push({event:a,listeners:t}))}var Zl=null,nn=null;function W0(e){Bm(e,0)}function Pi(e){var t=Ll(e);if(Df(t))return e}function Ur(e,t){if(e==="change")return t}var Qf=!1;if(Ct){var _u;if(Ct){var Mu="oninput"in document;if(!Mu){var wr=document.createElement("div");wr.setAttribute("oninput","return;"),Mu=typeof wr.oninput=="function"}_u=Mu}else _u=!1;Qf=_u&&(!document.documentMode||9<document.documentMode)}function Rr(){Zl&&(Zl.detachEvent("onpropertychange",Zf),nn=Zl=null)}function Zf(e){if(e.propertyName==="value"&&Pi(nn)){var t=[];Xf(t,nn,e,ps(e)),Bf(W0,t)}}function F0(e,t,a){e==="focusin"?(Rr(),Zl=t,nn=a,Zl.attachEvent("onpropertychange",Zf)):e==="focusout"&&Rr()}function I0(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Pi(nn)}function P0(e,t){if(e==="click")return Pi(t)}function ev(e,t){if(e==="input"||e==="change")return Pi(t)}function tv(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var Xe=typeof Object.is=="function"?Object.is:tv;function un(e,t){if(Xe(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var a=Object.keys(e),l=Object.keys(t);if(a.length!==l.length)return!1;for(l=0;l<a.length;l++){var n=a[l];if(!dc.call(t,n)||!Xe(e[n],t[n]))return!1}return!0}function Hr(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Br(e,t){var a=Hr(e);e=0;for(var l;a;){if(a.nodeType===3){if(l=e+a.textContent.length,e<=t&&l>=t)return{node:a,offset:t-e};e=l}e:{for(;a;){if(a.nextSibling){a=a.nextSibling;break e}a=a.parentNode}a=void 0}a=Hr(a)}}function Vf(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Vf(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function kf(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=xi(e.document);t instanceof e.HTMLIFrameElement;){try{var a=typeof t.contentWindow.location.href=="string"}catch{a=!1}if(a)e=t.contentWindow;else break;t=xi(e.document)}return t}function Ss(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}var av=Ct&&"documentMode"in document&&11>=document.documentMode,ka=null,bc=null,Vl=null,xc=!1;function qr(e,t,a){var l=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;xc||ka==null||ka!==xi(l)||(l=ka,"selectionStart"in l&&Ss(l)?l={start:l.selectionStart,end:l.selectionEnd}:(l=(l.ownerDocument&&l.ownerDocument.defaultView||window).getSelection(),l={anchorNode:l.anchorNode,anchorOffset:l.anchorOffset,focusNode:l.focusNode,focusOffset:l.focusOffset}),Vl&&un(Vl,l)||(Vl=l,l=qi(bc,"onSelect"),0<l.length&&(t=new Fi("onSelect","select",null,t,a),e.push({event:t,listeners:l}),t.target=ka)))}function da(e,t){var a={};return a[e.toLowerCase()]=t.toLowerCase(),a["Webkit"+e]="webkit"+t,a["Moz"+e]="moz"+t,a}var Ka={animationend:da("Animation","AnimationEnd"),animationiteration:da("Animation","AnimationIteration"),animationstart:da("Animation","AnimationStart"),transitionrun:da("Transition","TransitionRun"),transitionstart:da("Transition","TransitionStart"),transitioncancel:da("Transition","TransitionCancel"),transitionend:da("Transition","TransitionEnd")},Ou={},Kf={};Ct&&(Kf=document.createElement("div").style,"AnimationEvent"in window||(delete Ka.animationend.animation,delete Ka.animationiteration.animation,delete Ka.animationstart.animation),"TransitionEvent"in window||delete Ka.transitionend.transition);function Ma(e){if(Ou[e])return Ou[e];if(!Ka[e])return e;var t=Ka[e],a;for(a in t)if(t.hasOwnProperty(a)&&a in Kf)return Ou[e]=t[a];return e}var Jf=Ma("animationend"),$f=Ma("animationiteration"),Wf=Ma("animationstart"),lv=Ma("transitionrun"),nv=Ma("transitionstart"),iv=Ma("transitioncancel"),Ff=Ma("transitionend"),If=new Map,Sc="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Sc.push("scrollEnd");function at(e,t){If.set(e,t),Ca(t,[e])}var Si=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},Ze=[],Ja=0,js=0;function eu(){for(var e=Ja,t=js=Ja=0;t<e;){var a=Ze[t];Ze[t++]=null;var l=Ze[t];Ze[t++]=null;var n=Ze[t];Ze[t++]=null;var i=Ze[t];if(Ze[t++]=null,l!==null&&n!==null){var u=l.pending;u===null?n.next=n:(n.next=u.next,u.next=n),l.pending=n}i!==0&&Pf(a,n,i)}}function tu(e,t,a,l){Ze[Ja++]=e,Ze[Ja++]=t,Ze[Ja++]=a,Ze[Ja++]=l,js|=l,e.lanes|=l,e=e.alternate,e!==null&&(e.lanes|=l)}function Ns(e,t,a,l){return tu(e,t,a,l),ji(e)}function Oa(e,t){return tu(e,null,null,t),ji(e)}function Pf(e,t,a){e.lanes|=a;var l=e.alternate;l!==null&&(l.lanes|=a);for(var n=!1,i=e.return;i!==null;)i.childLanes|=a,l=i.alternate,l!==null&&(l.childLanes|=a),i.tag===22&&(e=i.stateNode,e===null||e._visibility&1||(n=!0)),e=i,i=i.return;return e.tag===3?(i=e.stateNode,n&&t!==null&&(n=31-Ye(a),e=i.hiddenUpdates,l=e[n],l===null?e[n]=[t]:l.push(t),t.lane=a|536870912),i):null}function ji(e){if(50<en)throw en=0,Xc=null,Error(x(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var $a={};function uv(e,t,a,l){this.tag=e,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=l,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function He(e,t,a,l){return new uv(e,t,a,l)}function zs(e){return e=e.prototype,!(!e||!e.isReactComponent)}function zt(e,t){var a=e.alternate;return a===null?(a=He(e.tag,t,e.key,e.mode),a.elementType=e.elementType,a.type=e.type,a.stateNode=e.stateNode,a.alternate=e,e.alternate=a):(a.pendingProps=t,a.type=e.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=e.flags&65011712,a.childLanes=e.childLanes,a.lanes=e.lanes,a.child=e.child,a.memoizedProps=e.memoizedProps,a.memoizedState=e.memoizedState,a.updateQueue=e.updateQueue,t=e.dependencies,a.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},a.sibling=e.sibling,a.index=e.index,a.ref=e.ref,a.refCleanup=e.refCleanup,a}function ed(e,t){e.flags&=65011714;var a=e.alternate;return a===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=a.childLanes,e.lanes=a.lanes,e.child=a.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=a.memoizedProps,e.memoizedState=a.memoizedState,e.updateQueue=a.updateQueue,e.type=a.type,t=a.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function ii(e,t,a,l,n,i){var u=0;if(l=e,typeof e=="function")zs(e)&&(u=1);else if(typeof e=="string")u=fg(e,a,rt.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(e){case sc:return e=He(31,a,t,n),e.elementType=sc,e.lanes=i,e;case Ga:return ba(a.children,n,i,t);case bf:u=8,n|=24;break;case ic:return e=He(12,a,t,n|2),e.elementType=ic,e.lanes=i,e;case uc:return e=He(13,a,t,n),e.elementType=uc,e.lanes=i,e;case cc:return e=He(19,a,t,n),e.elementType=cc,e.lanes=i,e;default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case St:u=10;break e;case xf:u=9;break e;case os:u=11;break e;case fs:u=14;break e;case Bt:u=16,l=null;break e}u=29,a=Error(x(130,e===null?"null":typeof e,"")),l=null}return t=He(u,a,t,n),t.elementType=e,t.type=l,t.lanes=i,t}function ba(e,t,a,l){return e=He(7,e,l,t),e.lanes=a,e}function Du(e,t,a){return e=He(6,e,null,t),e.lanes=a,e}function td(e){var t=He(18,null,null,0);return t.stateNode=e,t}function Uu(e,t,a){return t=He(4,e.children!==null?e.children:[],e.key,t),t.lanes=a,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var Lr=new WeakMap;function $e(e,t){if(typeof e=="object"&&e!==null){var a=Lr.get(e);return a!==void 0?a:(t={value:e,source:t,stack:br(t)},Lr.set(e,t),t)}return{value:e,source:t,stack:br(t)}}var Wa=[],Fa=0,Ni=null,cn=0,ke=[],Ke=0,ia=null,ut=1,ct="";function bt(e,t){Wa[Fa++]=cn,Wa[Fa++]=Ni,Ni=e,cn=t}function ad(e,t,a){ke[Ke++]=ut,ke[Ke++]=ct,ke[Ke++]=ia,ia=e;var l=ut;e=ct;var n=32-Ye(l)-1;l&=~(1<<n),a+=1;var i=32-Ye(t)+n;if(30<i){var u=n-n%5;i=(l&(1<<u)-1).toString(32),l>>=u,n-=u,ut=1<<32-Ye(t)+n|a<<n|l,ct=i+e}else ut=1<<i|a<<n|l,ct=e}function Es(e){e.return!==null&&(bt(e,1),ad(e,1,0))}function As(e){for(;e===Ni;)Ni=Wa[--Fa],Wa[Fa]=null,cn=Wa[--Fa],Wa[Fa]=null;for(;e===ia;)ia=ke[--Ke],ke[Ke]=null,ct=ke[--Ke],ke[Ke]=null,ut=ke[--Ke],ke[Ke]=null}function ld(e,t){ke[Ke++]=ut,ke[Ke++]=ct,ke[Ke++]=ia,ut=t.id,ct=t.overflow,ia=e}var xe=null,F=null,Y=!1,Wt=null,We=!1,jc=Error(x(519));function ua(e){var t=Error(x(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw sn($e(t,e)),jc}function Yr(e){var t=e.stateNode,a=e.type,l=e.memoizedProps;switch(t[be]=e,t[De]=l,a){case"dialog":B("cancel",t),B("close",t);break;case"iframe":case"object":case"embed":B("load",t);break;case"video":case"audio":for(a=0;a<dn.length;a++)B(dn[a],t);break;case"source":B("error",t);break;case"img":case"image":case"link":B("error",t),B("load",t);break;case"details":B("toggle",t);break;case"input":B("invalid",t),Uf(t,l.value,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name,!0);break;case"select":B("invalid",t);break;case"textarea":B("invalid",t),Rf(t,l.value,l.defaultValue,l.children)}a=l.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||t.textContent===""+a||l.suppressHydrationWarning===!0||Lm(t.textContent,a)?(l.popover!=null&&(B("beforetoggle",t),B("toggle",t)),l.onScroll!=null&&B("scroll",t),l.onScrollEnd!=null&&B("scrollend",t),l.onClick!=null&&(t.onclick=jt),t=!0):t=!1,t||ua(e,!0)}function Gr(e){for(xe=e.return;xe;)switch(xe.tag){case 5:case 31:case 13:We=!1;return;case 27:case 3:We=!0;return;default:xe=xe.return}}function wa(e){if(e!==xe)return!1;if(!Y)return Gr(e),Y=!0,!1;var t=e.tag,a;if((a=t!==3&&t!==27)&&((a=t===5)&&(a=e.type,a=!(a!=="form"&&a!=="button")||Kc(e.type,e.memoizedProps)),a=!a),a&&F&&ua(e),Gr(e),t===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(x(317));F=Co(e)}else if(t===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(x(317));F=Co(e)}else t===27?(t=F,oa(e.type)?(e=Fc,Fc=null,F=e):F=t):F=xe?Ie(e.stateNode.nextSibling):null;return!0}function Na(){F=xe=null,Y=!1}function wu(){var e=Wt;return e!==null&&(Me===null?Me=e:Me.push.apply(Me,e),Wt=null),e}function sn(e){Wt===null?Wt=[e]:Wt.push(e)}var Nc=ot(null),Da=null,Nt=null;function Lt(e,t,a){$(Nc,t._currentValue),t._currentValue=a}function Et(e){e._currentValue=Nc.current,pe(Nc)}function zc(e,t,a){for(;e!==null;){var l=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,l!==null&&(l.childLanes|=t)):l!==null&&(l.childLanes&t)!==t&&(l.childLanes|=t),e===a)break;e=e.return}}function Ec(e,t,a,l){var n=e.child;for(n!==null&&(n.return=e);n!==null;){var i=n.dependencies;if(i!==null){var u=n.child;i=i.firstContext;e:for(;i!==null;){var s=i;i=n;for(var r=0;r<t.length;r++)if(s.context===t[r]){i.lanes|=a,s=i.alternate,s!==null&&(s.lanes|=a),zc(i.return,a,e),l||(u=null);break e}i=s.next}}else if(n.tag===18){if(u=n.return,u===null)throw Error(x(341));u.lanes|=a,i=u.alternate,i!==null&&(i.lanes|=a),zc(u,a,e),u=null}else u=n.child;if(u!==null)u.return=n;else for(u=n;u!==null;){if(u===e){u=null;break}if(n=u.sibling,n!==null){n.return=u.return,u=n;break}u=u.return}n=u}}function Sl(e,t,a,l){e=null;for(var n=t,i=!1;n!==null;){if(!i){if(n.flags&524288)i=!0;else if(n.flags&262144)break}if(n.tag===10){var u=n.alternate;if(u===null)throw Error(x(387));if(u=u.memoizedProps,u!==null){var s=n.type;Xe(n.pendingProps.value,u.value)||(e!==null?e.push(s):e=[s])}}else if(n===gi.current){if(u=n.alternate,u===null)throw Error(x(387));u.memoizedState.memoizedState!==n.memoizedState.memoizedState&&(e!==null?e.push(hn):e=[hn])}n=n.return}e!==null&&Ec(t,e,a,l),t.flags|=262144}function zi(e){for(e=e.firstContext;e!==null;){if(!Xe(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function za(e){Da=e,Nt=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function Se(e){return nd(Da,e)}function Xn(e,t){return Da===null&&za(e),nd(e,t)}function nd(e,t){var a=t._currentValue;if(t={context:t,memoizedValue:a,next:null},Nt===null){if(e===null)throw Error(x(308));Nt=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else Nt=Nt.next=t;return a}var cv=typeof AbortController<"u"?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(a,l){e.push(l)}};this.abort=function(){t.aborted=!0,e.forEach(function(a){return a()})}},sv=me.unstable_scheduleCallback,rv=me.unstable_NormalPriority,oe={$$typeof:St,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Ts(){return{controller:new cv,data:new Map,refCount:0}}function An(e){e.refCount--,e.refCount===0&&sv(rv,function(){e.controller.abort()})}var kl=null,Ac=0,rl=0,al=null;function ov(e,t){if(kl===null){var a=kl=[];Ac=0,rl=Is(),al={status:"pending",value:void 0,then:function(l){a.push(l)}}}return Ac++,t.then(Xr,Xr),t}function Xr(){if(--Ac===0&&kl!==null){al!==null&&(al.status="fulfilled");var e=kl;kl=null,rl=0,al=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function fv(e,t){var a=[],l={status:"pending",value:null,reason:null,then:function(n){a.push(n)}};return e.then(function(){l.status="fulfilled",l.value=t;for(var n=0;n<a.length;n++)(0,a[n])(t)},function(n){for(l.status="rejected",l.reason=n,n=0;n<a.length;n++)(0,a[n])(void 0)}),l}var Qr=M.S;M.S=function(e,t){ym=qe(),typeof t=="object"&&t!==null&&typeof t.then=="function"&&ov(e,t),Qr!==null&&Qr(e,t)};var xa=ot(null);function Cs(){var e=xa.current;return e!==null?e:J.pooledCache}function ui(e,t){t===null?$(xa,xa.current):$(xa,t.pool)}function id(){var e=Cs();return e===null?null:{parent:oe._currentValue,pool:e}}var jl=Error(x(460)),_s=Error(x(474)),au=Error(x(542)),Ei={then:function(){}};function Zr(e){return e=e.status,e==="fulfilled"||e==="rejected"}function ud(e,t,a){switch(a=e[a],a===void 0?e.push(t):a!==t&&(t.then(jt,jt),t=a),t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,kr(e),e;default:if(typeof t.status=="string")t.then(jt,jt);else{if(e=J,e!==null&&100<e.shellSuspendCounter)throw Error(x(482));e=t,e.status="pending",e.then(function(l){if(t.status==="pending"){var n=t;n.status="fulfilled",n.value=l}},function(l){if(t.status==="pending"){var n=t;n.status="rejected",n.reason=l}})}switch(t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,kr(e),e}throw Sa=t,jl}}function va(e){try{var t=e._init;return t(e._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(Sa=a,jl):a}}var Sa=null;function Vr(){if(Sa===null)throw Error(x(459));var e=Sa;return Sa=null,e}function kr(e){if(e===jl||e===au)throw Error(x(483))}var ll=null,rn=0;function Qn(e){var t=rn;return rn+=1,ll===null&&(ll=[]),ud(ll,e,t)}function Ul(e,t){t=t.props.ref,e.ref=t!==void 0?t:null}function Zn(e,t){throw t.$$typeof===Fh?Error(x(525)):(e=Object.prototype.toString.call(t),Error(x(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)))}function cd(e){function t(d,o){if(e){var g=d.deletions;g===null?(d.deletions=[o],d.flags|=16):g.push(o)}}function a(d,o){if(!e)return null;for(;o!==null;)t(d,o),o=o.sibling;return null}function l(d){for(var o=new Map;d!==null;)d.key!==null?o.set(d.key,d):o.set(d.index,d),d=d.sibling;return o}function n(d,o){return d=zt(d,o),d.index=0,d.sibling=null,d}function i(d,o,g){return d.index=g,e?(g=d.alternate,g!==null?(g=g.index,g<o?(d.flags|=67108866,o):g):(d.flags|=67108866,o)):(d.flags|=1048576,o)}function u(d){return e&&d.alternate===null&&(d.flags|=67108866),d}function s(d,o,g,y){return o===null||o.tag!==6?(o=Du(g,d.mode,y),o.return=d,o):(o=n(o,g),o.return=d,o)}function r(d,o,g,y){var z=g.type;return z===Ga?m(d,o,g.props.children,y,g.key):o!==null&&(o.elementType===z||typeof z=="object"&&z!==null&&z.$$typeof===Bt&&va(z)===o.type)?(o=n(o,g.props),Ul(o,g),o.return=d,o):(o=ii(g.type,g.key,g.props,null,d.mode,y),Ul(o,g),o.return=d,o)}function f(d,o,g,y){return o===null||o.tag!==4||o.stateNode.containerInfo!==g.containerInfo||o.stateNode.implementation!==g.implementation?(o=Uu(g,d.mode,y),o.return=d,o):(o=n(o,g.children||[]),o.return=d,o)}function m(d,o,g,y,z){return o===null||o.tag!==7?(o=ba(g,d.mode,y,z),o.return=d,o):(o=n(o,g),o.return=d,o)}function h(d,o,g){if(typeof o=="string"&&o!==""||typeof o=="number"||typeof o=="bigint")return o=Du(""+o,d.mode,g),o.return=d,o;if(typeof o=="object"&&o!==null){switch(o.$$typeof){case Hn:return g=ii(o.type,o.key,o.props,null,d.mode,g),Ul(g,o),g.return=d,g;case Bl:return o=Uu(o,d.mode,g),o.return=d,o;case Bt:return o=va(o),h(d,o,g)}if(ql(o)||Ml(o))return o=ba(o,d.mode,g,null),o.return=d,o;if(typeof o.then=="function")return h(d,Qn(o),g);if(o.$$typeof===St)return h(d,Xn(d,o),g);Zn(d,o)}return null}function v(d,o,g,y){var z=o!==null?o.key:null;if(typeof g=="string"&&g!==""||typeof g=="number"||typeof g=="bigint")return z!==null?null:s(d,o,""+g,y);if(typeof g=="object"&&g!==null){switch(g.$$typeof){case Hn:return g.key===z?r(d,o,g,y):null;case Bl:return g.key===z?f(d,o,g,y):null;case Bt:return g=va(g),v(d,o,g,y)}if(ql(g)||Ml(g))return z!==null?null:m(d,o,g,y,null);if(typeof g.then=="function")return v(d,o,Qn(g),y);if(g.$$typeof===St)return v(d,o,Xn(d,g),y);Zn(d,g)}return null}function p(d,o,g,y,z){if(typeof y=="string"&&y!==""||typeof y=="number"||typeof y=="bigint")return d=d.get(g)||null,s(o,d,""+y,z);if(typeof y=="object"&&y!==null){switch(y.$$typeof){case Hn:return d=d.get(y.key===null?g:y.key)||null,r(o,d,y,z);case Bl:return d=d.get(y.key===null?g:y.key)||null,f(o,d,y,z);case Bt:return y=va(y),p(d,o,g,y,z)}if(ql(y)||Ml(y))return d=d.get(g)||null,m(o,d,y,z,null);if(typeof y.then=="function")return p(d,o,g,Qn(y),z);if(y.$$typeof===St)return p(d,o,g,Xn(o,y),z);Zn(o,y)}return null}function b(d,o,g,y){for(var z=null,_=null,E=o,C=o=0,O=null;E!==null&&C<g.length;C++){E.index>C?(O=E,E=null):O=E.sibling;var D=v(d,E,g[C],y);if(D===null){E===null&&(E=O);break}e&&E&&D.alternate===null&&t(d,E),o=i(D,o,C),_===null?z=D:_.sibling=D,_=D,E=O}if(C===g.length)return a(d,E),Y&&bt(d,C),z;if(E===null){for(;C<g.length;C++)E=h(d,g[C],y),E!==null&&(o=i(E,o,C),_===null?z=E:_.sibling=E,_=E);return Y&&bt(d,C),z}for(E=l(E);C<g.length;C++)O=p(E,d,C,g[C],y),O!==null&&(e&&O.alternate!==null&&E.delete(O.key===null?C:O.key),o=i(O,o,C),_===null?z=O:_.sibling=O,_=O);return e&&E.forEach(function(Ne){return t(d,Ne)}),Y&&bt(d,C),z}function j(d,o,g,y){if(g==null)throw Error(x(151));for(var z=null,_=null,E=o,C=o=0,O=null,D=g.next();E!==null&&!D.done;C++,D=g.next()){E.index>C?(O=E,E=null):O=E.sibling;var Ne=v(d,E,D.value,y);if(Ne===null){E===null&&(E=O);break}e&&E&&Ne.alternate===null&&t(d,E),o=i(Ne,o,C),_===null?z=Ne:_.sibling=Ne,_=Ne,E=O}if(D.done)return a(d,E),Y&&bt(d,C),z;if(E===null){for(;!D.done;C++,D=g.next())D=h(d,D.value,y),D!==null&&(o=i(D,o,C),_===null?z=D:_.sibling=D,_=D);return Y&&bt(d,C),z}for(E=l(E);!D.done;C++,D=g.next())D=p(E,d,C,D.value,y),D!==null&&(e&&D.alternate!==null&&E.delete(D.key===null?C:D.key),o=i(D,o,C),_===null?z=D:_.sibling=D,_=D);return e&&E.forEach(function(lt){return t(d,lt)}),Y&&bt(d,C),z}function N(d,o,g,y){if(typeof g=="object"&&g!==null&&g.type===Ga&&g.key===null&&(g=g.props.children),typeof g=="object"&&g!==null){switch(g.$$typeof){case Hn:e:{for(var z=g.key;o!==null;){if(o.key===z){if(z=g.type,z===Ga){if(o.tag===7){a(d,o.sibling),y=n(o,g.props.children),y.return=d,d=y;break e}}else if(o.elementType===z||typeof z=="object"&&z!==null&&z.$$typeof===Bt&&va(z)===o.type){a(d,o.sibling),y=n(o,g.props),Ul(y,g),y.return=d,d=y;break e}a(d,o);break}else t(d,o);o=o.sibling}g.type===Ga?(y=ba(g.props.children,d.mode,y,g.key),y.return=d,d=y):(y=ii(g.type,g.key,g.props,null,d.mode,y),Ul(y,g),y.return=d,d=y)}return u(d);case Bl:e:{for(z=g.key;o!==null;){if(o.key===z)if(o.tag===4&&o.stateNode.containerInfo===g.containerInfo&&o.stateNode.implementation===g.implementation){a(d,o.sibling),y=n(o,g.children||[]),y.return=d,d=y;break e}else{a(d,o);break}else t(d,o);o=o.sibling}y=Uu(g,d.mode,y),y.return=d,d=y}return u(d);case Bt:return g=va(g),N(d,o,g,y)}if(ql(g))return b(d,o,g,y);if(Ml(g)){if(z=Ml(g),typeof z!="function")throw Error(x(150));return g=z.call(g),j(d,o,g,y)}if(typeof g.then=="function")return N(d,o,Qn(g),y);if(g.$$typeof===St)return N(d,o,Xn(d,g),y);Zn(d,g)}return typeof g=="string"&&g!==""||typeof g=="number"||typeof g=="bigint"?(g=""+g,o!==null&&o.tag===6?(a(d,o.sibling),y=n(o,g),y.return=d,d=y):(a(d,o),y=Du(g,d.mode,y),y.return=d,d=y),u(d)):a(d,o)}return function(d,o,g,y){try{rn=0;var z=N(d,o,g,y);return ll=null,z}catch(E){if(E===jl||E===au)throw E;var _=He(29,E,null,d.mode);return _.lanes=y,_.return=d,_}finally{}}}var Ea=cd(!0),sd=cd(!1),qt=!1;function Ms(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Tc(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function Ft(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function It(e,t,a){var l=e.updateQueue;if(l===null)return null;if(l=l.shared,X&2){var n=l.pending;return n===null?t.next=t:(t.next=n.next,n.next=t),l.pending=t,t=ji(e),Pf(e,null,a),t}return tu(e,l,t,a),ji(e)}function Kl(e,t,a){if(t=t.updateQueue,t!==null&&(t=t.shared,(a&4194048)!==0)){var l=t.lanes;l&=e.pendingLanes,a|=l,t.lanes=a,Af(e,a)}}function Ru(e,t){var a=e.updateQueue,l=e.alternate;if(l!==null&&(l=l.updateQueue,a===l)){var n=null,i=null;if(a=a.firstBaseUpdate,a!==null){do{var u={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};i===null?n=i=u:i=i.next=u,a=a.next}while(a!==null);i===null?n=i=t:i=i.next=t}else n=i=t;a={baseState:l.baseState,firstBaseUpdate:n,lastBaseUpdate:i,shared:l.shared,callbacks:l.callbacks},e.updateQueue=a;return}e=a.lastBaseUpdate,e===null?a.firstBaseUpdate=t:e.next=t,a.lastBaseUpdate=t}var Cc=!1;function Jl(){if(Cc){var e=al;if(e!==null)throw e}}function $l(e,t,a,l){Cc=!1;var n=e.updateQueue;qt=!1;var i=n.firstBaseUpdate,u=n.lastBaseUpdate,s=n.shared.pending;if(s!==null){n.shared.pending=null;var r=s,f=r.next;r.next=null,u===null?i=f:u.next=f,u=r;var m=e.alternate;m!==null&&(m=m.updateQueue,s=m.lastBaseUpdate,s!==u&&(s===null?m.firstBaseUpdate=f:s.next=f,m.lastBaseUpdate=r))}if(i!==null){var h=n.baseState;u=0,m=f=r=null,s=i;do{var v=s.lane&-536870913,p=v!==s.lane;if(p?(L&v)===v:(l&v)===v){v!==0&&v===rl&&(Cc=!0),m!==null&&(m=m.next={lane:0,tag:s.tag,payload:s.payload,callback:null,next:null});e:{var b=e,j=s;v=t;var N=a;switch(j.tag){case 1:if(b=j.payload,typeof b=="function"){h=b.call(N,h,v);break e}h=b;break e;case 3:b.flags=b.flags&-65537|128;case 0:if(b=j.payload,v=typeof b=="function"?b.call(N,h,v):b,v==null)break e;h=P({},h,v);break e;case 2:qt=!0}}v=s.callback,v!==null&&(e.flags|=64,p&&(e.flags|=8192),p=n.callbacks,p===null?n.callbacks=[v]:p.push(v))}else p={lane:v,tag:s.tag,payload:s.payload,callback:s.callback,next:null},m===null?(f=m=p,r=h):m=m.next=p,u|=v;if(s=s.next,s===null){if(s=n.shared.pending,s===null)break;p=s,s=p.next,p.next=null,n.lastBaseUpdate=p,n.shared.pending=null}}while(!0);m===null&&(r=h),n.baseState=r,n.firstBaseUpdate=f,n.lastBaseUpdate=m,i===null&&(n.shared.lanes=0),sa|=u,e.lanes=u,e.memoizedState=h}}function rd(e,t){if(typeof e!="function")throw Error(x(191,e));e.call(t)}function od(e,t){var a=e.callbacks;if(a!==null)for(e.callbacks=null,e=0;e<a.length;e++)rd(a[e],t)}var ol=ot(null),Ai=ot(0);function Kr(e,t){e=Dt,$(Ai,e),$(ol,t),Dt=e|t.baseLanes}function _c(){$(Ai,Dt),$(ol,ol.current)}function Os(){Dt=Ai.current,pe(ol),pe(Ai)}var Qe=ot(null),Fe=null;function Yt(e){var t=e.alternate;$(ie,ie.current&1),$(Qe,e),Fe===null&&(t===null||ol.current!==null||t.memoizedState!==null)&&(Fe=e)}function Mc(e){$(ie,ie.current),$(Qe,e),Fe===null&&(Fe=e)}function fd(e){e.tag===22?($(ie,ie.current),$(Qe,e),Fe===null&&(Fe=e)):Gt()}function Gt(){$(ie,ie.current),$(Qe,Qe.current)}function Re(e){pe(Qe),Fe===e&&(Fe=null),pe(ie)}var ie=ot(0);function Ti(e){for(var t=e;t!==null;){if(t.tag===13){var a=t.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||$c(a)||Wc(a)))return t}else if(t.tag===19&&(t.memoizedProps.revealOrder==="forwards"||t.memoizedProps.revealOrder==="backwards"||t.memoizedProps.revealOrder==="unstable_legacy-backwards"||t.memoizedProps.revealOrder==="together")){if(t.flags&128)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var _t=0,w=null,K=null,se=null,Ci=!1,nl=!1,Aa=!1,_i=0,on=0,il=null,dv=0;function ae(){throw Error(x(321))}function Ds(e,t){if(t===null)return!1;for(var a=0;a<t.length&&a<e.length;a++)if(!Xe(e[a],t[a]))return!1;return!0}function Us(e,t,a,l,n,i){return _t=i,w=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,M.H=e===null||e.memoizedState===null?Xd:Zs,Aa=!1,i=a(l,n),Aa=!1,nl&&(i=md(t,a,l,n)),dd(e),i}function dd(e){M.H=fn;var t=K!==null&&K.next!==null;if(_t=0,se=K=w=null,Ci=!1,on=0,il=null,t)throw Error(x(300));e===null||fe||(e=e.dependencies,e!==null&&zi(e)&&(fe=!0))}function md(e,t,a,l){w=e;var n=0;do{if(nl&&(il=null),on=0,nl=!1,25<=n)throw Error(x(301));if(n+=1,se=K=null,e.updateQueue!=null){var i=e.updateQueue;i.lastEffect=null,i.events=null,i.stores=null,i.memoCache!=null&&(i.memoCache.index=0)}M.H=Qd,i=t(a,l)}while(nl);return i}function mv(){var e=M.H,t=e.useState()[0];return t=typeof t.then=="function"?Tn(t):t,e=e.useState()[0],(K!==null?K.memoizedState:null)!==e&&(w.flags|=1024),t}function ws(){var e=_i!==0;return _i=0,e}function Rs(e,t,a){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~a}function Hs(e){if(Ci){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}Ci=!1}_t=0,se=K=w=null,nl=!1,on=_i=0,il=null}function ze(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return se===null?w.memoizedState=se=e:se=se.next=e,se}function ue(){if(K===null){var e=w.alternate;e=e!==null?e.memoizedState:null}else e=K.next;var t=se===null?w.memoizedState:se.next;if(t!==null)se=t,K=e;else{if(e===null)throw w.alternate===null?Error(x(467)):Error(x(310));K=e,e={memoizedState:K.memoizedState,baseState:K.baseState,baseQueue:K.baseQueue,queue:K.queue,next:null},se===null?w.memoizedState=se=e:se=se.next=e}return se}function lu(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Tn(e){var t=on;return on+=1,il===null&&(il=[]),e=ud(il,e,t),t=w,(se===null?t.memoizedState:se.next)===null&&(t=t.alternate,M.H=t===null||t.memoizedState===null?Xd:Zs),e}function nu(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return Tn(e);if(e.$$typeof===St)return Se(e)}throw Error(x(438,String(e)))}function Bs(e){var t=null,a=w.updateQueue;if(a!==null&&(t=a.memoCache),t==null){var l=w.alternate;l!==null&&(l=l.updateQueue,l!==null&&(l=l.memoCache,l!=null&&(t={data:l.data.map(function(n){return n.slice()}),index:0})))}if(t==null&&(t={data:[],index:0}),a===null&&(a=lu(),w.updateQueue=a),a.memoCache=t,a=t.data[t.index],a===void 0)for(a=t.data[t.index]=Array(e),l=0;l<e;l++)a[l]=Ih;return t.index++,a}function Mt(e,t){return typeof t=="function"?t(e):t}function ci(e){var t=ue();return qs(t,K,e)}function qs(e,t,a){var l=e.queue;if(l===null)throw Error(x(311));l.lastRenderedReducer=a;var n=e.baseQueue,i=l.pending;if(i!==null){if(n!==null){var u=n.next;n.next=i.next,i.next=u}t.baseQueue=n=i,l.pending=null}if(i=e.baseState,n===null)e.memoizedState=i;else{t=n.next;var s=u=null,r=null,f=t,m=!1;do{var h=f.lane&-536870913;if(h!==f.lane?(L&h)===h:(_t&h)===h){var v=f.revertLane;if(v===0)r!==null&&(r=r.next={lane:0,revertLane:0,gesture:null,action:f.action,hasEagerState:f.hasEagerState,eagerState:f.eagerState,next:null}),h===rl&&(m=!0);else if((_t&v)===v){f=f.next,v===rl&&(m=!0);continue}else h={lane:0,revertLane:f.revertLane,gesture:null,action:f.action,hasEagerState:f.hasEagerState,eagerState:f.eagerState,next:null},r===null?(s=r=h,u=i):r=r.next=h,w.lanes|=v,sa|=v;h=f.action,Aa&&a(i,h),i=f.hasEagerState?f.eagerState:a(i,h)}else v={lane:h,revertLane:f.revertLane,gesture:f.gesture,action:f.action,hasEagerState:f.hasEagerState,eagerState:f.eagerState,next:null},r===null?(s=r=v,u=i):r=r.next=v,w.lanes|=h,sa|=h;f=f.next}while(f!==null&&f!==t);if(r===null?u=i:r.next=s,!Xe(i,e.memoizedState)&&(fe=!0,m&&(a=al,a!==null)))throw a;e.memoizedState=i,e.baseState=u,e.baseQueue=r,l.lastRenderedState=i}return n===null&&(l.lanes=0),[e.memoizedState,l.dispatch]}function Hu(e){var t=ue(),a=t.queue;if(a===null)throw Error(x(311));a.lastRenderedReducer=e;var l=a.dispatch,n=a.pending,i=t.memoizedState;if(n!==null){a.pending=null;var u=n=n.next;do i=e(i,u.action),u=u.next;while(u!==n);Xe(i,t.memoizedState)||(fe=!0),t.memoizedState=i,t.baseQueue===null&&(t.baseState=i),a.lastRenderedState=i}return[i,l]}function hd(e,t,a){var l=w,n=ue(),i=Y;if(i){if(a===void 0)throw Error(x(407));a=a()}else a=t();var u=!Xe((K||n).memoizedState,a);if(u&&(n.memoizedState=a,fe=!0),n=n.queue,Ls(pd.bind(null,l,n,e),[e]),n.getSnapshot!==t||u||se!==null&&se.memoizedState.tag&1){if(l.flags|=2048,fl(9,{destroy:void 0},gd.bind(null,l,n,a,t),null),J===null)throw Error(x(349));i||_t&127||vd(l,t,a)}return a}function vd(e,t,a){e.flags|=16384,e={getSnapshot:t,value:a},t=w.updateQueue,t===null?(t=lu(),w.updateQueue=t,t.stores=[e]):(a=t.stores,a===null?t.stores=[e]:a.push(e))}function gd(e,t,a,l){t.value=a,t.getSnapshot=l,yd(t)&&bd(e)}function pd(e,t,a){return a(function(){yd(t)&&bd(e)})}function yd(e){var t=e.getSnapshot;e=e.value;try{var a=t();return!Xe(e,a)}catch{return!0}}function bd(e){var t=Oa(e,2);t!==null&&Oe(t,e,2)}function Oc(e){var t=ze();if(typeof e=="function"){var a=e;if(e=a(),Aa){Qt(!0);try{a()}finally{Qt(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Mt,lastRenderedState:e},t}function xd(e,t,a,l){return e.baseState=a,qs(e,K,typeof l=="function"?l:Mt)}function hv(e,t,a,l,n){if(uu(e))throw Error(x(485));if(e=t.action,e!==null){var i={payload:n,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(u){i.listeners.push(u)}};M.T!==null?a(!0):i.isTransition=!1,l(i),a=t.pending,a===null?(i.next=t.pending=i,Sd(t,i)):(i.next=a.next,t.pending=a.next=i)}}function Sd(e,t){var a=t.action,l=t.payload,n=e.state;if(t.isTransition){var i=M.T,u={};M.T=u;try{var s=a(n,l),r=M.S;r!==null&&r(u,s),Jr(e,t,s)}catch(f){Dc(e,t,f)}finally{i!==null&&u.types!==null&&(i.types=u.types),M.T=i}}else try{i=a(n,l),Jr(e,t,i)}catch(f){Dc(e,t,f)}}function Jr(e,t,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(l){$r(e,t,l)},function(l){return Dc(e,t,l)}):$r(e,t,a)}function $r(e,t,a){t.status="fulfilled",t.value=a,jd(t),e.state=a,t=e.pending,t!==null&&(a=t.next,a===t?e.pending=null:(a=a.next,t.next=a,Sd(e,a)))}function Dc(e,t,a){var l=e.pending;if(e.pending=null,l!==null){l=l.next;do t.status="rejected",t.reason=a,jd(t),t=t.next;while(t!==l)}e.action=null}function jd(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function Nd(e,t){return t}function Wr(e,t){if(Y){var a=J.formState;if(a!==null){e:{var l=w;if(Y){if(F){t:{for(var n=F,i=We;n.nodeType!==8;){if(!i){n=null;break t}if(n=Ie(n.nextSibling),n===null){n=null;break t}}i=n.data,n=i==="F!"||i==="F"?n:null}if(n){F=Ie(n.nextSibling),l=n.data==="F!";break e}}ua(l)}l=!1}l&&(t=a[0])}}return a=ze(),a.memoizedState=a.baseState=t,l={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Nd,lastRenderedState:t},a.queue=l,a=Ld.bind(null,w,l),l.dispatch=a,l=Oc(!1),i=Qs.bind(null,w,!1,l.queue),l=ze(),n={state:t,dispatch:null,action:e,pending:null},l.queue=n,a=hv.bind(null,w,n,i,a),n.dispatch=a,l.memoizedState=e,[t,a,!1]}function Fr(e){var t=ue();return zd(t,K,e)}function zd(e,t,a){if(t=qs(e,t,Nd)[0],e=ci(Mt)[0],typeof t=="object"&&t!==null&&typeof t.then=="function")try{var l=Tn(t)}catch(u){throw u===jl?au:u}else l=t;t=ue();var n=t.queue,i=n.dispatch;return a!==t.memoizedState&&(w.flags|=2048,fl(9,{destroy:void 0},vv.bind(null,n,a),null)),[l,i,e]}function vv(e,t){e.action=t}function Ir(e){var t=ue(),a=K;if(a!==null)return zd(t,a,e);ue(),t=t.memoizedState,a=ue();var l=a.queue.dispatch;return a.memoizedState=e,[t,l,!1]}function fl(e,t,a,l){return e={tag:e,create:a,deps:l,inst:t,next:null},t=w.updateQueue,t===null&&(t=lu(),w.updateQueue=t),a=t.lastEffect,a===null?t.lastEffect=e.next=e:(l=a.next,a.next=e,e.next=l,t.lastEffect=e),e}function Ed(){return ue().memoizedState}function si(e,t,a,l){var n=ze();w.flags|=e,n.memoizedState=fl(1|t,{destroy:void 0},a,l===void 0?null:l)}function iu(e,t,a,l){var n=ue();l=l===void 0?null:l;var i=n.memoizedState.inst;K!==null&&l!==null&&Ds(l,K.memoizedState.deps)?n.memoizedState=fl(t,i,a,l):(w.flags|=e,n.memoizedState=fl(1|t,i,a,l))}function Pr(e,t){si(8390656,8,e,t)}function Ls(e,t){iu(2048,8,e,t)}function gv(e){w.flags|=4;var t=w.updateQueue;if(t===null)t=lu(),w.updateQueue=t,t.events=[e];else{var a=t.events;a===null?t.events=[e]:a.push(e)}}function Ad(e){var t=ue().memoizedState;return gv({ref:t,nextImpl:e}),function(){if(X&2)throw Error(x(440));return t.impl.apply(void 0,arguments)}}function Td(e,t){return iu(4,2,e,t)}function Cd(e,t){return iu(4,4,e,t)}function _d(e,t){if(typeof t=="function"){e=e();var a=t(e);return function(){typeof a=="function"?a():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function Md(e,t,a){a=a!=null?a.concat([e]):null,iu(4,4,_d.bind(null,t,e),a)}function Ys(){}function Od(e,t){var a=ue();t=t===void 0?null:t;var l=a.memoizedState;return t!==null&&Ds(t,l[1])?l[0]:(a.memoizedState=[e,t],e)}function Dd(e,t){var a=ue();t=t===void 0?null:t;var l=a.memoizedState;if(t!==null&&Ds(t,l[1]))return l[0];if(l=e(),Aa){Qt(!0);try{e()}finally{Qt(!1)}}return a.memoizedState=[l,t],l}function Gs(e,t,a){return a===void 0||_t&1073741824&&!(L&261930)?e.memoizedState=t:(e.memoizedState=a,e=xm(),w.lanes|=e,sa|=e,a)}function Ud(e,t,a,l){return Xe(a,t)?a:ol.current!==null?(e=Gs(e,a,l),Xe(e,t)||(fe=!0),e):!(_t&42)||_t&1073741824&&!(L&261930)?(fe=!0,e.memoizedState=a):(e=xm(),w.lanes|=e,sa|=e,t)}function wd(e,t,a,l,n){var i=Q.p;Q.p=i!==0&&8>i?i:8;var u=M.T,s={};M.T=s,Qs(e,!1,t,a);try{var r=n(),f=M.S;if(f!==null&&f(s,r),r!==null&&typeof r=="object"&&typeof r.then=="function"){var m=fv(r,l);Wl(e,t,m,Ge(e))}else Wl(e,t,l,Ge(e))}catch(h){Wl(e,t,{then:function(){},status:"rejected",reason:h},Ge())}finally{Q.p=i,u!==null&&s.types!==null&&(u.types=s.types),M.T=u}}function pv(){}function Uc(e,t,a,l){if(e.tag!==5)throw Error(x(476));var n=Rd(e).queue;wd(e,n,t,ya,a===null?pv:function(){return Hd(e),a(l)})}function Rd(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:ya,baseState:ya,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Mt,lastRenderedState:ya},next:null};var a={};return t.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Mt,lastRenderedState:a},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function Hd(e){var t=Rd(e);t.next===null&&(t=e.alternate.memoizedState),Wl(e,t.next.queue,{},Ge())}function Xs(){return Se(hn)}function Bd(){return ue().memoizedState}function qd(){return ue().memoizedState}function yv(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var a=Ge();e=Ft(a);var l=It(t,e,a);l!==null&&(Oe(l,t,a),Kl(l,t,a)),t={cache:Ts()},e.payload=t;return}t=t.return}}function bv(e,t,a){var l=Ge();a={lane:l,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},uu(e)?Yd(t,a):(a=Ns(e,t,a,l),a!==null&&(Oe(a,e,l),Gd(a,t,l)))}function Ld(e,t,a){var l=Ge();Wl(e,t,a,l)}function Wl(e,t,a,l){var n={lane:l,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(uu(e))Yd(t,n);else{var i=e.alternate;if(e.lanes===0&&(i===null||i.lanes===0)&&(i=t.lastRenderedReducer,i!==null))try{var u=t.lastRenderedState,s=i(u,a);if(n.hasEagerState=!0,n.eagerState=s,Xe(s,u))return tu(e,t,n,0),J===null&&eu(),!1}catch{}finally{}if(a=Ns(e,t,n,l),a!==null)return Oe(a,e,l),Gd(a,t,l),!0}return!1}function Qs(e,t,a,l){if(l={lane:2,revertLane:Is(),gesture:null,action:l,hasEagerState:!1,eagerState:null,next:null},uu(e)){if(t)throw Error(x(479))}else t=Ns(e,a,l,2),t!==null&&Oe(t,e,2)}function uu(e){var t=e.alternate;return e===w||t!==null&&t===w}function Yd(e,t){nl=Ci=!0;var a=e.pending;a===null?t.next=t:(t.next=a.next,a.next=t),e.pending=t}function Gd(e,t,a){if(a&4194048){var l=t.lanes;l&=e.pendingLanes,a|=l,t.lanes=a,Af(e,a)}}var fn={readContext:Se,use:nu,useCallback:ae,useContext:ae,useEffect:ae,useImperativeHandle:ae,useLayoutEffect:ae,useInsertionEffect:ae,useMemo:ae,useReducer:ae,useRef:ae,useState:ae,useDebugValue:ae,useDeferredValue:ae,useTransition:ae,useSyncExternalStore:ae,useId:ae,useHostTransitionStatus:ae,useFormState:ae,useActionState:ae,useOptimistic:ae,useMemoCache:ae,useCacheRefresh:ae};fn.useEffectEvent=ae;var Xd={readContext:Se,use:nu,useCallback:function(e,t){return ze().memoizedState=[e,t===void 0?null:t],e},useContext:Se,useEffect:Pr,useImperativeHandle:function(e,t,a){a=a!=null?a.concat([e]):null,si(4194308,4,_d.bind(null,t,e),a)},useLayoutEffect:function(e,t){return si(4194308,4,e,t)},useInsertionEffect:function(e,t){si(4,2,e,t)},useMemo:function(e,t){var a=ze();t=t===void 0?null:t;var l=e();if(Aa){Qt(!0);try{e()}finally{Qt(!1)}}return a.memoizedState=[l,t],l},useReducer:function(e,t,a){var l=ze();if(a!==void 0){var n=a(t);if(Aa){Qt(!0);try{a(t)}finally{Qt(!1)}}}else n=t;return l.memoizedState=l.baseState=n,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:n},l.queue=e,e=e.dispatch=bv.bind(null,w,e),[l.memoizedState,e]},useRef:function(e){var t=ze();return e={current:e},t.memoizedState=e},useState:function(e){e=Oc(e);var t=e.queue,a=Ld.bind(null,w,t);return t.dispatch=a,[e.memoizedState,a]},useDebugValue:Ys,useDeferredValue:function(e,t){var a=ze();return Gs(a,e,t)},useTransition:function(){var e=Oc(!1);return e=wd.bind(null,w,e.queue,!0,!1),ze().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,a){var l=w,n=ze();if(Y){if(a===void 0)throw Error(x(407));a=a()}else{if(a=t(),J===null)throw Error(x(349));L&127||vd(l,t,a)}n.memoizedState=a;var i={value:a,getSnapshot:t};return n.queue=i,Pr(pd.bind(null,l,i,e),[e]),l.flags|=2048,fl(9,{destroy:void 0},gd.bind(null,l,i,a,t),null),a},useId:function(){var e=ze(),t=J.identifierPrefix;if(Y){var a=ct,l=ut;a=(l&~(1<<32-Ye(l)-1)).toString(32)+a,t="_"+t+"R_"+a,a=_i++,0<a&&(t+="H"+a.toString(32)),t+="_"}else a=dv++,t="_"+t+"r_"+a.toString(32)+"_";return e.memoizedState=t},useHostTransitionStatus:Xs,useFormState:Wr,useActionState:Wr,useOptimistic:function(e){var t=ze();t.memoizedState=t.baseState=e;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=a,t=Qs.bind(null,w,!0,a),a.dispatch=t,[e,t]},useMemoCache:Bs,useCacheRefresh:function(){return ze().memoizedState=yv.bind(null,w)},useEffectEvent:function(e){var t=ze(),a={impl:e};return t.memoizedState=a,function(){if(X&2)throw Error(x(440));return a.impl.apply(void 0,arguments)}}},Zs={readContext:Se,use:nu,useCallback:Od,useContext:Se,useEffect:Ls,useImperativeHandle:Md,useInsertionEffect:Td,useLayoutEffect:Cd,useMemo:Dd,useReducer:ci,useRef:Ed,useState:function(){return ci(Mt)},useDebugValue:Ys,useDeferredValue:function(e,t){var a=ue();return Ud(a,K.memoizedState,e,t)},useTransition:function(){var e=ci(Mt)[0],t=ue().memoizedState;return[typeof e=="boolean"?e:Tn(e),t]},useSyncExternalStore:hd,useId:Bd,useHostTransitionStatus:Xs,useFormState:Fr,useActionState:Fr,useOptimistic:function(e,t){var a=ue();return xd(a,K,e,t)},useMemoCache:Bs,useCacheRefresh:qd};Zs.useEffectEvent=Ad;var Qd={readContext:Se,use:nu,useCallback:Od,useContext:Se,useEffect:Ls,useImperativeHandle:Md,useInsertionEffect:Td,useLayoutEffect:Cd,useMemo:Dd,useReducer:Hu,useRef:Ed,useState:function(){return Hu(Mt)},useDebugValue:Ys,useDeferredValue:function(e,t){var a=ue();return K===null?Gs(a,e,t):Ud(a,K.memoizedState,e,t)},useTransition:function(){var e=Hu(Mt)[0],t=ue().memoizedState;return[typeof e=="boolean"?e:Tn(e),t]},useSyncExternalStore:hd,useId:Bd,useHostTransitionStatus:Xs,useFormState:Ir,useActionState:Ir,useOptimistic:function(e,t){var a=ue();return K!==null?xd(a,K,e,t):(a.baseState=e,[e,a.queue.dispatch])},useMemoCache:Bs,useCacheRefresh:qd};Qd.useEffectEvent=Ad;function Bu(e,t,a,l){t=e.memoizedState,a=a(l,t),a=a==null?t:P({},t,a),e.memoizedState=a,e.lanes===0&&(e.updateQueue.baseState=a)}var wc={enqueueSetState:function(e,t,a){e=e._reactInternals;var l=Ge(),n=Ft(l);n.payload=t,a!=null&&(n.callback=a),t=It(e,n,l),t!==null&&(Oe(t,e,l),Kl(t,e,l))},enqueueReplaceState:function(e,t,a){e=e._reactInternals;var l=Ge(),n=Ft(l);n.tag=1,n.payload=t,a!=null&&(n.callback=a),t=It(e,n,l),t!==null&&(Oe(t,e,l),Kl(t,e,l))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var a=Ge(),l=Ft(a);l.tag=2,t!=null&&(l.callback=t),t=It(e,l,a),t!==null&&(Oe(t,e,a),Kl(t,e,a))}};function eo(e,t,a,l,n,i,u){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(l,i,u):t.prototype&&t.prototype.isPureReactComponent?!un(a,l)||!un(n,i):!0}function to(e,t,a,l){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(a,l),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(a,l),t.state!==e&&wc.enqueueReplaceState(t,t.state,null)}function Ta(e,t){var a=t;if("ref"in t){a={};for(var l in t)l!=="ref"&&(a[l]=t[l])}if(e=e.defaultProps){a===t&&(a=P({},a));for(var n in e)a[n]===void 0&&(a[n]=e[n])}return a}function Zd(e){Si(e)}function Vd(e){console.error(e)}function kd(e){Si(e)}function Mi(e,t){try{var a=e.onUncaughtError;a(t.value,{componentStack:t.stack})}catch(l){setTimeout(function(){throw l})}}function ao(e,t,a){try{var l=e.onCaughtError;l(a.value,{componentStack:a.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(n){setTimeout(function(){throw n})}}function Rc(e,t,a){return a=Ft(a),a.tag=3,a.payload={element:null},a.callback=function(){Mi(e,t)},a}function Kd(e){return e=Ft(e),e.tag=3,e}function Jd(e,t,a,l){var n=a.type.getDerivedStateFromError;if(typeof n=="function"){var i=l.value;e.payload=function(){return n(i)},e.callback=function(){ao(t,a,l)}}var u=a.stateNode;u!==null&&typeof u.componentDidCatch=="function"&&(e.callback=function(){ao(t,a,l),typeof n!="function"&&(Pt===null?Pt=new Set([this]):Pt.add(this));var s=l.stack;this.componentDidCatch(l.value,{componentStack:s!==null?s:""})})}function xv(e,t,a,l,n){if(a.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){if(t=a.alternate,t!==null&&Sl(t,a,n,!0),a=Qe.current,a!==null){switch(a.tag){case 31:case 13:return Fe===null?Ri():a.alternate===null&&le===0&&(le=3),a.flags&=-257,a.flags|=65536,a.lanes=n,l===Ei?a.flags|=16384:(t=a.updateQueue,t===null?a.updateQueue=new Set([l]):t.add(l),Ju(e,l,n)),!1;case 22:return a.flags|=65536,l===Ei?a.flags|=16384:(t=a.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([l])},a.updateQueue=t):(a=t.retryQueue,a===null?t.retryQueue=new Set([l]):a.add(l)),Ju(e,l,n)),!1}throw Error(x(435,a.tag))}return Ju(e,l,n),Ri(),!1}if(Y)return t=Qe.current,t!==null?(!(t.flags&65536)&&(t.flags|=256),t.flags|=65536,t.lanes=n,l!==jc&&(e=Error(x(422),{cause:l}),sn($e(e,a)))):(l!==jc&&(t=Error(x(423),{cause:l}),sn($e(t,a))),e=e.current.alternate,e.flags|=65536,n&=-n,e.lanes|=n,l=$e(l,a),n=Rc(e.stateNode,l,n),Ru(e,n),le!==4&&(le=2)),!1;var i=Error(x(520),{cause:l});if(i=$e(i,a),Pl===null?Pl=[i]:Pl.push(i),le!==4&&(le=2),t===null)return!0;l=$e(l,a),a=t;do{switch(a.tag){case 3:return a.flags|=65536,e=n&-n,a.lanes|=e,e=Rc(a.stateNode,l,e),Ru(a,e),!1;case 1:if(t=a.type,i=a.stateNode,(a.flags&128)===0&&(typeof t.getDerivedStateFromError=="function"||i!==null&&typeof i.componentDidCatch=="function"&&(Pt===null||!Pt.has(i))))return a.flags|=65536,n&=-n,a.lanes|=n,n=Kd(n),Jd(n,e,a,l),Ru(a,n),!1}a=a.return}while(a!==null);return!1}var Vs=Error(x(461)),fe=!1;function ye(e,t,a,l){t.child=e===null?sd(t,null,a,l):Ea(t,e.child,a,l)}function lo(e,t,a,l,n){a=a.render;var i=t.ref;if("ref"in l){var u={};for(var s in l)s!=="ref"&&(u[s]=l[s])}else u=l;return za(t),l=Us(e,t,a,u,i,n),s=ws(),e!==null&&!fe?(Rs(e,t,n),Ot(e,t,n)):(Y&&s&&Es(t),t.flags|=1,ye(e,t,l,n),t.child)}function no(e,t,a,l,n){if(e===null){var i=a.type;return typeof i=="function"&&!zs(i)&&i.defaultProps===void 0&&a.compare===null?(t.tag=15,t.type=i,$d(e,t,i,l,n)):(e=ii(a.type,null,l,t,t.mode,n),e.ref=t.ref,e.return=t,t.child=e)}if(i=e.child,!ks(e,n)){var u=i.memoizedProps;if(a=a.compare,a=a!==null?a:un,a(u,l)&&e.ref===t.ref)return Ot(e,t,n)}return t.flags|=1,e=zt(i,l),e.ref=t.ref,e.return=t,t.child=e}function $d(e,t,a,l,n){if(e!==null){var i=e.memoizedProps;if(un(i,l)&&e.ref===t.ref)if(fe=!1,t.pendingProps=l=i,ks(e,n))e.flags&131072&&(fe=!0);else return t.lanes=e.lanes,Ot(e,t,n)}return Hc(e,t,a,l,n)}function Wd(e,t,a,l){var n=l.children,i=e!==null?e.memoizedState:null;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),l.mode==="hidden"){if(t.flags&128){if(i=i!==null?i.baseLanes|a:a,e!==null){for(l=t.child=e.child,n=0;l!==null;)n=n|l.lanes|l.childLanes,l=l.sibling;l=n&~i}else l=0,t.child=null;return io(e,t,i,a,l)}if(a&536870912)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&ui(t,i!==null?i.cachePool:null),i!==null?Kr(t,i):_c(),fd(t);else return l=t.lanes=536870912,io(e,t,i!==null?i.baseLanes|a:a,a,l)}else i!==null?(ui(t,i.cachePool),Kr(t,i),Gt(),t.memoizedState=null):(e!==null&&ui(t,null),_c(),Gt());return ye(e,t,n,a),t.child}function Yl(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function io(e,t,a,l,n){var i=Cs();return i=i===null?null:{parent:oe._currentValue,pool:i},t.memoizedState={baseLanes:a,cachePool:i},e!==null&&ui(t,null),_c(),fd(t),e!==null&&Sl(e,t,l,!0),t.childLanes=n,null}function ri(e,t){return t=Oi({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function uo(e,t,a){return Ea(t,e.child,null,a),e=ri(t,t.pendingProps),e.flags|=2,Re(t),t.memoizedState=null,e}function Sv(e,t,a){var l=t.pendingProps,n=(t.flags&128)!==0;if(t.flags&=-129,e===null){if(Y){if(l.mode==="hidden")return e=ri(t,l),t.lanes=536870912,Yl(null,e);if(Mc(t),(e=F)?(e=Xm(e,We),e=e!==null&&e.data==="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:ia!==null?{id:ut,overflow:ct}:null,retryLane:536870912,hydrationErrors:null},a=td(e),a.return=t,t.child=a,xe=t,F=null)):e=null,e===null)throw ua(t);return t.lanes=536870912,null}return ri(t,l)}var i=e.memoizedState;if(i!==null){var u=i.dehydrated;if(Mc(t),n)if(t.flags&256)t.flags&=-257,t=uo(e,t,a);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(x(558));else if(fe||Sl(e,t,a,!1),n=(a&e.childLanes)!==0,fe||n){if(l=J,l!==null&&(u=Tf(l,a),u!==0&&u!==i.retryLane))throw i.retryLane=u,Oa(e,u),Oe(l,e,u),Vs;Ri(),t=uo(e,t,a)}else e=i.treeContext,F=Ie(u.nextSibling),xe=t,Y=!0,Wt=null,We=!1,e!==null&&ld(t,e),t=ri(t,l),t.flags|=4096;return t}return e=zt(e.child,{mode:l.mode,children:l.children}),e.ref=t.ref,t.child=e,e.return=t,e}function oi(e,t){var a=t.ref;if(a===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(x(284));(e===null||e.ref!==a)&&(t.flags|=4194816)}}function Hc(e,t,a,l,n){return za(t),a=Us(e,t,a,l,void 0,n),l=ws(),e!==null&&!fe?(Rs(e,t,n),Ot(e,t,n)):(Y&&l&&Es(t),t.flags|=1,ye(e,t,a,n),t.child)}function co(e,t,a,l,n,i){return za(t),t.updateQueue=null,a=md(t,l,a,n),dd(e),l=ws(),e!==null&&!fe?(Rs(e,t,i),Ot(e,t,i)):(Y&&l&&Es(t),t.flags|=1,ye(e,t,a,i),t.child)}function so(e,t,a,l,n){if(za(t),t.stateNode===null){var i=$a,u=a.contextType;typeof u=="object"&&u!==null&&(i=Se(u)),i=new a(l,i),t.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,i.updater=wc,t.stateNode=i,i._reactInternals=t,i=t.stateNode,i.props=l,i.state=t.memoizedState,i.refs={},Ms(t),u=a.contextType,i.context=typeof u=="object"&&u!==null?Se(u):$a,i.state=t.memoizedState,u=a.getDerivedStateFromProps,typeof u=="function"&&(Bu(t,a,u,l),i.state=t.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof i.getSnapshotBeforeUpdate=="function"||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(u=i.state,typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount(),u!==i.state&&wc.enqueueReplaceState(i,i.state,null),$l(t,l,i,n),Jl(),i.state=t.memoizedState),typeof i.componentDidMount=="function"&&(t.flags|=4194308),l=!0}else if(e===null){i=t.stateNode;var s=t.memoizedProps,r=Ta(a,s);i.props=r;var f=i.context,m=a.contextType;u=$a,typeof m=="object"&&m!==null&&(u=Se(m));var h=a.getDerivedStateFromProps;m=typeof h=="function"||typeof i.getSnapshotBeforeUpdate=="function",s=t.pendingProps!==s,m||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(s||f!==u)&&to(t,i,l,u),qt=!1;var v=t.memoizedState;i.state=v,$l(t,l,i,n),Jl(),f=t.memoizedState,s||v!==f||qt?(typeof h=="function"&&(Bu(t,a,h,l),f=t.memoizedState),(r=qt||eo(t,a,r,l,v,f,u))?(m||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount()),typeof i.componentDidMount=="function"&&(t.flags|=4194308)):(typeof i.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=l,t.memoizedState=f),i.props=l,i.state=f,i.context=u,l=r):(typeof i.componentDidMount=="function"&&(t.flags|=4194308),l=!1)}else{i=t.stateNode,Tc(e,t),u=t.memoizedProps,m=Ta(a,u),i.props=m,h=t.pendingProps,v=i.context,f=a.contextType,r=$a,typeof f=="object"&&f!==null&&(r=Se(f)),s=a.getDerivedStateFromProps,(f=typeof s=="function"||typeof i.getSnapshotBeforeUpdate=="function")||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(u!==h||v!==r)&&to(t,i,l,r),qt=!1,v=t.memoizedState,i.state=v,$l(t,l,i,n),Jl();var p=t.memoizedState;u!==h||v!==p||qt||e!==null&&e.dependencies!==null&&zi(e.dependencies)?(typeof s=="function"&&(Bu(t,a,s,l),p=t.memoizedState),(m=qt||eo(t,a,m,l,v,p,r)||e!==null&&e.dependencies!==null&&zi(e.dependencies))?(f||typeof i.UNSAFE_componentWillUpdate!="function"&&typeof i.componentWillUpdate!="function"||(typeof i.componentWillUpdate=="function"&&i.componentWillUpdate(l,p,r),typeof i.UNSAFE_componentWillUpdate=="function"&&i.UNSAFE_componentWillUpdate(l,p,r)),typeof i.componentDidUpdate=="function"&&(t.flags|=4),typeof i.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof i.componentDidUpdate!="function"||u===e.memoizedProps&&v===e.memoizedState||(t.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||u===e.memoizedProps&&v===e.memoizedState||(t.flags|=1024),t.memoizedProps=l,t.memoizedState=p),i.props=l,i.state=p,i.context=r,l=m):(typeof i.componentDidUpdate!="function"||u===e.memoizedProps&&v===e.memoizedState||(t.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||u===e.memoizedProps&&v===e.memoizedState||(t.flags|=1024),l=!1)}return i=l,oi(e,t),l=(t.flags&128)!==0,i||l?(i=t.stateNode,a=l&&typeof a.getDerivedStateFromError!="function"?null:i.render(),t.flags|=1,e!==null&&l?(t.child=Ea(t,e.child,null,n),t.child=Ea(t,null,a,n)):ye(e,t,a,n),t.memoizedState=i.state,e=t.child):e=Ot(e,t,n),e}function ro(e,t,a,l){return Na(),t.flags|=256,ye(e,t,a,l),t.child}var qu={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Lu(e){return{baseLanes:e,cachePool:id()}}function Yu(e,t,a){return e=e!==null?e.childLanes&~a:0,t&&(e|=Be),e}function Fd(e,t,a){var l=t.pendingProps,n=!1,i=(t.flags&128)!==0,u;if((u=i)||(u=e!==null&&e.memoizedState===null?!1:(ie.current&2)!==0),u&&(n=!0,t.flags&=-129),u=(t.flags&32)!==0,t.flags&=-33,e===null){if(Y){if(n?Yt(t):Gt(),(e=F)?(e=Xm(e,We),e=e!==null&&e.data!=="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:ia!==null?{id:ut,overflow:ct}:null,retryLane:536870912,hydrationErrors:null},a=td(e),a.return=t,t.child=a,xe=t,F=null)):e=null,e===null)throw ua(t);return Wc(e)?t.lanes=32:t.lanes=536870912,null}var s=l.children;return l=l.fallback,n?(Gt(),n=t.mode,s=Oi({mode:"hidden",children:s},n),l=ba(l,n,a,null),s.return=t,l.return=t,s.sibling=l,t.child=s,l=t.child,l.memoizedState=Lu(a),l.childLanes=Yu(e,u,a),t.memoizedState=qu,Yl(null,l)):(Yt(t),Bc(t,s))}var r=e.memoizedState;if(r!==null&&(s=r.dehydrated,s!==null)){if(i)t.flags&256?(Yt(t),t.flags&=-257,t=Gu(e,t,a)):t.memoizedState!==null?(Gt(),t.child=e.child,t.flags|=128,t=null):(Gt(),s=l.fallback,n=t.mode,l=Oi({mode:"visible",children:l.children},n),s=ba(s,n,a,null),s.flags|=2,l.return=t,s.return=t,l.sibling=s,t.child=l,Ea(t,e.child,null,a),l=t.child,l.memoizedState=Lu(a),l.childLanes=Yu(e,u,a),t.memoizedState=qu,t=Yl(null,l));else if(Yt(t),Wc(s)){if(u=s.nextSibling&&s.nextSibling.dataset,u)var f=u.dgst;u=f,l=Error(x(419)),l.stack="",l.digest=u,sn({value:l,source:null,stack:null}),t=Gu(e,t,a)}else if(fe||Sl(e,t,a,!1),u=(a&e.childLanes)!==0,fe||u){if(u=J,u!==null&&(l=Tf(u,a),l!==0&&l!==r.retryLane))throw r.retryLane=l,Oa(e,l),Oe(u,e,l),Vs;$c(s)||Ri(),t=Gu(e,t,a)}else $c(s)?(t.flags|=192,t.child=e.child,t=null):(e=r.treeContext,F=Ie(s.nextSibling),xe=t,Y=!0,Wt=null,We=!1,e!==null&&ld(t,e),t=Bc(t,l.children),t.flags|=4096);return t}return n?(Gt(),s=l.fallback,n=t.mode,r=e.child,f=r.sibling,l=zt(r,{mode:"hidden",children:l.children}),l.subtreeFlags=r.subtreeFlags&65011712,f!==null?s=zt(f,s):(s=ba(s,n,a,null),s.flags|=2),s.return=t,l.return=t,l.sibling=s,t.child=l,Yl(null,l),l=t.child,s=e.child.memoizedState,s===null?s=Lu(a):(n=s.cachePool,n!==null?(r=oe._currentValue,n=n.parent!==r?{parent:r,pool:r}:n):n=id(),s={baseLanes:s.baseLanes|a,cachePool:n}),l.memoizedState=s,l.childLanes=Yu(e,u,a),t.memoizedState=qu,Yl(e.child,l)):(Yt(t),a=e.child,e=a.sibling,a=zt(a,{mode:"visible",children:l.children}),a.return=t,a.sibling=null,e!==null&&(u=t.deletions,u===null?(t.deletions=[e],t.flags|=16):u.push(e)),t.child=a,t.memoizedState=null,a)}function Bc(e,t){return t=Oi({mode:"visible",children:t},e.mode),t.return=e,e.child=t}function Oi(e,t){return e=He(22,e,null,t),e.lanes=0,e}function Gu(e,t,a){return Ea(t,e.child,null,a),e=Bc(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function oo(e,t,a){e.lanes|=t;var l=e.alternate;l!==null&&(l.lanes|=t),zc(e.return,t,a)}function Xu(e,t,a,l,n,i){var u=e.memoizedState;u===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:l,tail:a,tailMode:n,treeForkCount:i}:(u.isBackwards=t,u.rendering=null,u.renderingStartTime=0,u.last=l,u.tail=a,u.tailMode=n,u.treeForkCount=i)}function Id(e,t,a){var l=t.pendingProps,n=l.revealOrder,i=l.tail;l=l.children;var u=ie.current,s=(u&2)!==0;if(s?(u=u&1|2,t.flags|=128):u&=1,$(ie,u),ye(e,t,l,a),l=Y?cn:0,!s&&e!==null&&e.flags&128)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&oo(e,a,t);else if(e.tag===19)oo(e,a,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(n){case"forwards":for(a=t.child,n=null;a!==null;)e=a.alternate,e!==null&&Ti(e)===null&&(n=a),a=a.sibling;a=n,a===null?(n=t.child,t.child=null):(n=a.sibling,a.sibling=null),Xu(t,!1,n,a,i,l);break;case"backwards":case"unstable_legacy-backwards":for(a=null,n=t.child,t.child=null;n!==null;){if(e=n.alternate,e!==null&&Ti(e)===null){t.child=n;break}e=n.sibling,n.sibling=a,a=n,n=e}Xu(t,!0,a,null,i,l);break;case"together":Xu(t,!1,null,null,void 0,l);break;default:t.memoizedState=null}return t.child}function Ot(e,t,a){if(e!==null&&(t.dependencies=e.dependencies),sa|=t.lanes,!(a&t.childLanes))if(e!==null){if(Sl(e,t,a,!1),(a&t.childLanes)===0)return null}else return null;if(e!==null&&t.child!==e.child)throw Error(x(153));if(t.child!==null){for(e=t.child,a=zt(e,e.pendingProps),t.child=a,a.return=t;e.sibling!==null;)e=e.sibling,a=a.sibling=zt(e,e.pendingProps),a.return=t;a.sibling=null}return t.child}function ks(e,t){return e.lanes&t?!0:(e=e.dependencies,!!(e!==null&&zi(e)))}function jv(e,t,a){switch(t.tag){case 3:pi(t,t.stateNode.containerInfo),Lt(t,oe,e.memoizedState.cache),Na();break;case 27:case 5:fc(t);break;case 4:pi(t,t.stateNode.containerInfo);break;case 10:Lt(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,Mc(t),null;break;case 13:var l=t.memoizedState;if(l!==null)return l.dehydrated!==null?(Yt(t),t.flags|=128,null):a&t.child.childLanes?Fd(e,t,a):(Yt(t),e=Ot(e,t,a),e!==null?e.sibling:null);Yt(t);break;case 19:var n=(e.flags&128)!==0;if(l=(a&t.childLanes)!==0,l||(Sl(e,t,a,!1),l=(a&t.childLanes)!==0),n){if(l)return Id(e,t,a);t.flags|=128}if(n=t.memoizedState,n!==null&&(n.rendering=null,n.tail=null,n.lastEffect=null),$(ie,ie.current),l)break;return null;case 22:return t.lanes=0,Wd(e,t,a,t.pendingProps);case 24:Lt(t,oe,e.memoizedState.cache)}return Ot(e,t,a)}function Pd(e,t,a){if(e!==null)if(e.memoizedProps!==t.pendingProps)fe=!0;else{if(!ks(e,a)&&!(t.flags&128))return fe=!1,jv(e,t,a);fe=!!(e.flags&131072)}else fe=!1,Y&&t.flags&1048576&&ad(t,cn,t.index);switch(t.lanes=0,t.tag){case 16:e:{var l=t.pendingProps;if(e=va(t.elementType),t.type=e,typeof e=="function")zs(e)?(l=Ta(e,l),t.tag=1,t=so(null,t,e,l,a)):(t.tag=0,t=Hc(null,t,e,l,a));else{if(e!=null){var n=e.$$typeof;if(n===os){t.tag=11,t=lo(null,t,e,l,a);break e}else if(n===fs){t.tag=14,t=no(null,t,e,l,a);break e}}throw t=rc(e)||e,Error(x(306,t,""))}}return t;case 0:return Hc(e,t,t.type,t.pendingProps,a);case 1:return l=t.type,n=Ta(l,t.pendingProps),so(e,t,l,n,a);case 3:e:{if(pi(t,t.stateNode.containerInfo),e===null)throw Error(x(387));l=t.pendingProps;var i=t.memoizedState;n=i.element,Tc(e,t),$l(t,l,null,a);var u=t.memoizedState;if(l=u.cache,Lt(t,oe,l),l!==i.cache&&Ec(t,[oe],a,!0),Jl(),l=u.element,i.isDehydrated)if(i={element:l,isDehydrated:!1,cache:u.cache},t.updateQueue.baseState=i,t.memoizedState=i,t.flags&256){t=ro(e,t,l,a);break e}else if(l!==n){n=$e(Error(x(424)),t),sn(n),t=ro(e,t,l,a);break e}else{switch(e=t.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName==="HTML"?e.ownerDocument.body:e}for(F=Ie(e.firstChild),xe=t,Y=!0,Wt=null,We=!0,a=sd(t,null,l,a),t.child=a;a;)a.flags=a.flags&-3|4096,a=a.sibling}else{if(Na(),l===n){t=Ot(e,t,a);break e}ye(e,t,l,a)}t=t.child}return t;case 26:return oi(e,t),e===null?(a=Oo(t.type,null,t.pendingProps,null))?t.memoizedState=a:Y||(a=t.type,e=t.pendingProps,l=Li($t.current).createElement(a),l[be]=t,l[De]=e,je(l,a,e),ge(l),t.stateNode=l):t.memoizedState=Oo(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return fc(t),e===null&&Y&&(l=t.stateNode=Qm(t.type,t.pendingProps,$t.current),xe=t,We=!0,n=F,oa(t.type)?(Fc=n,F=Ie(l.firstChild)):F=n),ye(e,t,t.pendingProps.children,a),oi(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&Y&&((n=l=F)&&(l=Iv(l,t.type,t.pendingProps,We),l!==null?(t.stateNode=l,xe=t,F=Ie(l.firstChild),We=!1,n=!0):n=!1),n||ua(t)),fc(t),n=t.type,i=t.pendingProps,u=e!==null?e.memoizedProps:null,l=i.children,Kc(n,i)?l=null:u!==null&&Kc(n,u)&&(t.flags|=32),t.memoizedState!==null&&(n=Us(e,t,mv,null,null,a),hn._currentValue=n),oi(e,t),ye(e,t,l,a),t.child;case 6:return e===null&&Y&&((e=a=F)&&(a=Pv(a,t.pendingProps,We),a!==null?(t.stateNode=a,xe=t,F=null,e=!0):e=!1),e||ua(t)),null;case 13:return Fd(e,t,a);case 4:return pi(t,t.stateNode.containerInfo),l=t.pendingProps,e===null?t.child=Ea(t,null,l,a):ye(e,t,l,a),t.child;case 11:return lo(e,t,t.type,t.pendingProps,a);case 7:return ye(e,t,t.pendingProps,a),t.child;case 8:return ye(e,t,t.pendingProps.children,a),t.child;case 12:return ye(e,t,t.pendingProps.children,a),t.child;case 10:return l=t.pendingProps,Lt(t,t.type,l.value),ye(e,t,l.children,a),t.child;case 9:return n=t.type._context,l=t.pendingProps.children,za(t),n=Se(n),l=l(n),t.flags|=1,ye(e,t,l,a),t.child;case 14:return no(e,t,t.type,t.pendingProps,a);case 15:return $d(e,t,t.type,t.pendingProps,a);case 19:return Id(e,t,a);case 31:return Sv(e,t,a);case 22:return Wd(e,t,a,t.pendingProps);case 24:return za(t),l=Se(oe),e===null?(n=Cs(),n===null&&(n=J,i=Ts(),n.pooledCache=i,i.refCount++,i!==null&&(n.pooledCacheLanes|=a),n=i),t.memoizedState={parent:l,cache:n},Ms(t),Lt(t,oe,n)):(e.lanes&a&&(Tc(e,t),$l(t,null,null,a),Jl()),n=e.memoizedState,i=t.memoizedState,n.parent!==l?(n={parent:l,cache:l},t.memoizedState=n,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=n),Lt(t,oe,l)):(l=i.cache,Lt(t,oe,l),l!==n.cache&&Ec(t,[oe],a,!0))),ye(e,t,t.pendingProps.children,a),t.child;case 29:throw t.pendingProps}throw Error(x(156,t.tag))}function mt(e){e.flags|=4}function Qu(e,t,a,l,n){if((t=(e.mode&32)!==0)&&(t=!1),t){if(e.flags|=16777216,(n&335544128)===n)if(e.stateNode.complete)e.flags|=8192;else if(Nm())e.flags|=8192;else throw Sa=Ei,_s}else e.flags&=-16777217}function fo(e,t){if(t.type!=="stylesheet"||t.state.loading&4)e.flags&=-16777217;else if(e.flags|=16777216,!km(t))if(Nm())e.flags|=8192;else throw Sa=Ei,_s}function Vn(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag!==22?zf():536870912,e.lanes|=t,dl|=t)}function wl(e,t){if(!Y)switch(e.tailMode){case"hidden":t=e.tail;for(var a=null;t!==null;)t.alternate!==null&&(a=t),t=t.sibling;a===null?e.tail=null:a.sibling=null;break;case"collapsed":a=e.tail;for(var l=null;a!==null;)a.alternate!==null&&(l=a),a=a.sibling;l===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:l.sibling=null}}function W(e){var t=e.alternate!==null&&e.alternate.child===e.child,a=0,l=0;if(t)for(var n=e.child;n!==null;)a|=n.lanes|n.childLanes,l|=n.subtreeFlags&65011712,l|=n.flags&65011712,n.return=e,n=n.sibling;else for(n=e.child;n!==null;)a|=n.lanes|n.childLanes,l|=n.subtreeFlags,l|=n.flags,n.return=e,n=n.sibling;return e.subtreeFlags|=l,e.childLanes=a,t}function Nv(e,t,a){var l=t.pendingProps;switch(As(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return W(t),null;case 1:return W(t),null;case 3:return a=t.stateNode,l=null,e!==null&&(l=e.memoizedState.cache),t.memoizedState.cache!==l&&(t.flags|=2048),Et(oe),ul(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(e===null||e.child===null)&&(wa(t)?mt(t):e===null||e.memoizedState.isDehydrated&&!(t.flags&256)||(t.flags|=1024,wu())),W(t),null;case 26:var n=t.type,i=t.memoizedState;return e===null?(mt(t),i!==null?(W(t),fo(t,i)):(W(t),Qu(t,n,null,l,a))):i?i!==e.memoizedState?(mt(t),W(t),fo(t,i)):(W(t),t.flags&=-16777217):(e=e.memoizedProps,e!==l&&mt(t),W(t),Qu(t,n,e,l,a)),null;case 27:if(yi(t),a=$t.current,n=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==l&&mt(t);else{if(!l){if(t.stateNode===null)throw Error(x(166));return W(t),null}e=rt.current,wa(t)?Yr(t):(e=Qm(n,l,a),t.stateNode=e,mt(t))}return W(t),null;case 5:if(yi(t),n=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==l&&mt(t);else{if(!l){if(t.stateNode===null)throw Error(x(166));return W(t),null}if(i=rt.current,wa(t))Yr(t);else{var u=Li($t.current);switch(i){case 1:i=u.createElementNS("http://www.w3.org/2000/svg",n);break;case 2:i=u.createElementNS("http://www.w3.org/1998/Math/MathML",n);break;default:switch(n){case"svg":i=u.createElementNS("http://www.w3.org/2000/svg",n);break;case"math":i=u.createElementNS("http://www.w3.org/1998/Math/MathML",n);break;case"script":i=u.createElement("div"),i.innerHTML="<script><\/script>",i=i.removeChild(i.firstChild);break;case"select":i=typeof l.is=="string"?u.createElement("select",{is:l.is}):u.createElement("select"),l.multiple?i.multiple=!0:l.size&&(i.size=l.size);break;default:i=typeof l.is=="string"?u.createElement(n,{is:l.is}):u.createElement(n)}}i[be]=t,i[De]=l;e:for(u=t.child;u!==null;){if(u.tag===5||u.tag===6)i.appendChild(u.stateNode);else if(u.tag!==4&&u.tag!==27&&u.child!==null){u.child.return=u,u=u.child;continue}if(u===t)break e;for(;u.sibling===null;){if(u.return===null||u.return===t)break e;u=u.return}u.sibling.return=u.return,u=u.sibling}t.stateNode=i;e:switch(je(i,n,l),n){case"button":case"input":case"select":case"textarea":l=!!l.autoFocus;break e;case"img":l=!0;break e;default:l=!1}l&&mt(t)}}return W(t),Qu(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,a),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==l&&mt(t);else{if(typeof l!="string"&&t.stateNode===null)throw Error(x(166));if(e=$t.current,wa(t)){if(e=t.stateNode,a=t.memoizedProps,l=null,n=xe,n!==null)switch(n.tag){case 27:case 5:l=n.memoizedProps}e[be]=t,e=!!(e.nodeValue===a||l!==null&&l.suppressHydrationWarning===!0||Lm(e.nodeValue,a)),e||ua(t,!0)}else e=Li(e).createTextNode(l),e[be]=t,t.stateNode=e}return W(t),null;case 31:if(a=t.memoizedState,e===null||e.memoizedState!==null){if(l=wa(t),a!==null){if(e===null){if(!l)throw Error(x(318));if(e=t.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(x(557));e[be]=t}else Na(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;W(t),e=!1}else a=wu(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=a),e=!0;if(!e)return t.flags&256?(Re(t),t):(Re(t),null);if(t.flags&128)throw Error(x(558))}return W(t),null;case 13:if(l=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(n=wa(t),l!==null&&l.dehydrated!==null){if(e===null){if(!n)throw Error(x(318));if(n=t.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(x(317));n[be]=t}else Na(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;W(t),n=!1}else n=wu(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),n=!0;if(!n)return t.flags&256?(Re(t),t):(Re(t),null)}return Re(t),t.flags&128?(t.lanes=a,t):(a=l!==null,e=e!==null&&e.memoizedState!==null,a&&(l=t.child,n=null,l.alternate!==null&&l.alternate.memoizedState!==null&&l.alternate.memoizedState.cachePool!==null&&(n=l.alternate.memoizedState.cachePool.pool),i=null,l.memoizedState!==null&&l.memoizedState.cachePool!==null&&(i=l.memoizedState.cachePool.pool),i!==n&&(l.flags|=2048)),a!==e&&a&&(t.child.flags|=8192),Vn(t,t.updateQueue),W(t),null);case 4:return ul(),e===null&&Ps(t.stateNode.containerInfo),W(t),null;case 10:return Et(t.type),W(t),null;case 19:if(pe(ie),l=t.memoizedState,l===null)return W(t),null;if(n=(t.flags&128)!==0,i=l.rendering,i===null)if(n)wl(l,!1);else{if(le!==0||e!==null&&e.flags&128)for(e=t.child;e!==null;){if(i=Ti(e),i!==null){for(t.flags|=128,wl(l,!1),e=i.updateQueue,t.updateQueue=e,Vn(t,e),t.subtreeFlags=0,e=a,a=t.child;a!==null;)ed(a,e),a=a.sibling;return $(ie,ie.current&1|2),Y&&bt(t,l.treeForkCount),t.child}e=e.sibling}l.tail!==null&&qe()>Ui&&(t.flags|=128,n=!0,wl(l,!1),t.lanes=4194304)}else{if(!n)if(e=Ti(i),e!==null){if(t.flags|=128,n=!0,e=e.updateQueue,t.updateQueue=e,Vn(t,e),wl(l,!0),l.tail===null&&l.tailMode==="hidden"&&!i.alternate&&!Y)return W(t),null}else 2*qe()-l.renderingStartTime>Ui&&a!==536870912&&(t.flags|=128,n=!0,wl(l,!1),t.lanes=4194304);l.isBackwards?(i.sibling=t.child,t.child=i):(e=l.last,e!==null?e.sibling=i:t.child=i,l.last=i)}return l.tail!==null?(e=l.tail,l.rendering=e,l.tail=e.sibling,l.renderingStartTime=qe(),e.sibling=null,a=ie.current,$(ie,n?a&1|2:a&1),Y&&bt(t,l.treeForkCount),e):(W(t),null);case 22:case 23:return Re(t),Os(),l=t.memoizedState!==null,e!==null?e.memoizedState!==null!==l&&(t.flags|=8192):l&&(t.flags|=8192),l?a&536870912&&!(t.flags&128)&&(W(t),t.subtreeFlags&6&&(t.flags|=8192)):W(t),a=t.updateQueue,a!==null&&Vn(t,a.retryQueue),a=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),l=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(l=t.memoizedState.cachePool.pool),l!==a&&(t.flags|=2048),e!==null&&pe(xa),null;case 24:return a=null,e!==null&&(a=e.memoizedState.cache),t.memoizedState.cache!==a&&(t.flags|=2048),Et(oe),W(t),null;case 25:return null;case 30:return null}throw Error(x(156,t.tag))}function zv(e,t){switch(As(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return Et(oe),ul(),e=t.flags,e&65536&&!(e&128)?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return yi(t),null;case 31:if(t.memoizedState!==null){if(Re(t),t.alternate===null)throw Error(x(340));Na()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(Re(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(x(340));Na()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return pe(ie),null;case 4:return ul(),null;case 10:return Et(t.type),null;case 22:case 23:return Re(t),Os(),e!==null&&pe(xa),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return Et(oe),null;case 25:return null;default:return null}}function em(e,t){switch(As(t),t.tag){case 3:Et(oe),ul();break;case 26:case 27:case 5:yi(t);break;case 4:ul();break;case 31:t.memoizedState!==null&&Re(t);break;case 13:Re(t);break;case 19:pe(ie);break;case 10:Et(t.type);break;case 22:case 23:Re(t),Os(),e!==null&&pe(xa);break;case 24:Et(oe)}}function Cn(e,t){try{var a=t.updateQueue,l=a!==null?a.lastEffect:null;if(l!==null){var n=l.next;a=n;do{if((a.tag&e)===e){l=void 0;var i=a.create,u=a.inst;l=i(),u.destroy=l}a=a.next}while(a!==n)}}catch(s){V(t,t.return,s)}}function ca(e,t,a){try{var l=t.updateQueue,n=l!==null?l.lastEffect:null;if(n!==null){var i=n.next;l=i;do{if((l.tag&e)===e){var u=l.inst,s=u.destroy;if(s!==void 0){u.destroy=void 0,n=t;var r=a,f=s;try{f()}catch(m){V(n,r,m)}}}l=l.next}while(l!==i)}}catch(m){V(t,t.return,m)}}function tm(e){var t=e.updateQueue;if(t!==null){var a=e.stateNode;try{od(t,a)}catch(l){V(e,e.return,l)}}}function am(e,t,a){a.props=Ta(e.type,e.memoizedProps),a.state=e.memoizedState;try{a.componentWillUnmount()}catch(l){V(e,t,l)}}function Fl(e,t){try{var a=e.ref;if(a!==null){switch(e.tag){case 26:case 27:case 5:var l=e.stateNode;break;case 30:l=e.stateNode;break;default:l=e.stateNode}typeof a=="function"?e.refCleanup=a(l):a.current=l}}catch(n){V(e,t,n)}}function st(e,t){var a=e.ref,l=e.refCleanup;if(a!==null)if(typeof l=="function")try{l()}catch(n){V(e,t,n)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(n){V(e,t,n)}else a.current=null}function lm(e){var t=e.type,a=e.memoizedProps,l=e.stateNode;try{e:switch(t){case"button":case"input":case"select":case"textarea":a.autoFocus&&l.focus();break e;case"img":a.src?l.src=a.src:a.srcSet&&(l.srcset=a.srcSet)}}catch(n){V(e,e.return,n)}}function Zu(e,t,a){try{var l=e.stateNode;kv(l,e.type,a,t),l[De]=t}catch(n){V(e,e.return,n)}}function nm(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&oa(e.type)||e.tag===4}function Vu(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||nm(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&oa(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function qc(e,t,a){var l=e.tag;if(l===5||l===6)e=e.stateNode,t?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(e,t):(t=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,t.appendChild(e),a=a._reactRootContainer,a!=null||t.onclick!==null||(t.onclick=jt));else if(l!==4&&(l===27&&oa(e.type)&&(a=e.stateNode,t=null),e=e.child,e!==null))for(qc(e,t,a),e=e.sibling;e!==null;)qc(e,t,a),e=e.sibling}function Di(e,t,a){var l=e.tag;if(l===5||l===6)e=e.stateNode,t?a.insertBefore(e,t):a.appendChild(e);else if(l!==4&&(l===27&&oa(e.type)&&(a=e.stateNode),e=e.child,e!==null))for(Di(e,t,a),e=e.sibling;e!==null;)Di(e,t,a),e=e.sibling}function im(e){var t=e.stateNode,a=e.memoizedProps;try{for(var l=e.type,n=t.attributes;n.length;)t.removeAttributeNode(n[0]);je(t,l,a),t[be]=e,t[De]=a}catch(i){V(e,e.return,i)}}var xt=!1,re=!1,ku=!1,mo=typeof WeakSet=="function"?WeakSet:Set,ve=null;function Ev(e,t){if(e=e.containerInfo,Vc=Qi,e=kf(e),Ss(e)){if("selectionStart"in e)var a={start:e.selectionStart,end:e.selectionEnd};else e:{a=(a=e.ownerDocument)&&a.defaultView||window;var l=a.getSelection&&a.getSelection();if(l&&l.rangeCount!==0){a=l.anchorNode;var n=l.anchorOffset,i=l.focusNode;l=l.focusOffset;try{a.nodeType,i.nodeType}catch{a=null;break e}var u=0,s=-1,r=-1,f=0,m=0,h=e,v=null;t:for(;;){for(var p;h!==a||n!==0&&h.nodeType!==3||(s=u+n),h!==i||l!==0&&h.nodeType!==3||(r=u+l),h.nodeType===3&&(u+=h.nodeValue.length),(p=h.firstChild)!==null;)v=h,h=p;for(;;){if(h===e)break t;if(v===a&&++f===n&&(s=u),v===i&&++m===l&&(r=u),(p=h.nextSibling)!==null)break;h=v,v=h.parentNode}h=p}a=s===-1||r===-1?null:{start:s,end:r}}else a=null}a=a||{start:0,end:0}}else a=null;for(kc={focusedElem:e,selectionRange:a},Qi=!1,ve=t;ve!==null;)if(t=ve,e=t.child,(t.subtreeFlags&1028)!==0&&e!==null)e.return=t,ve=e;else for(;ve!==null;){switch(t=ve,i=t.alternate,e=t.flags,t.tag){case 0:if(e&4&&(e=t.updateQueue,e=e!==null?e.events:null,e!==null))for(a=0;a<e.length;a++)n=e[a],n.ref.impl=n.nextImpl;break;case 11:case 15:break;case 1:if(e&1024&&i!==null){e=void 0,a=t,n=i.memoizedProps,i=i.memoizedState,l=a.stateNode;try{var b=Ta(a.type,n);e=l.getSnapshotBeforeUpdate(b,i),l.__reactInternalSnapshotBeforeUpdate=e}catch(j){V(a,a.return,j)}}break;case 3:if(e&1024){if(e=t.stateNode.containerInfo,a=e.nodeType,a===9)Jc(e);else if(a===1)switch(e.nodeName){case"HEAD":case"HTML":case"BODY":Jc(e);break;default:e.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if(e&1024)throw Error(x(163))}if(e=t.sibling,e!==null){e.return=t.return,ve=e;break}ve=t.return}}function um(e,t,a){var l=a.flags;switch(a.tag){case 0:case 11:case 15:vt(e,a),l&4&&Cn(5,a);break;case 1:if(vt(e,a),l&4)if(e=a.stateNode,t===null)try{e.componentDidMount()}catch(u){V(a,a.return,u)}else{var n=Ta(a.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(n,t,e.__reactInternalSnapshotBeforeUpdate)}catch(u){V(a,a.return,u)}}l&64&&tm(a),l&512&&Fl(a,a.return);break;case 3:if(vt(e,a),l&64&&(e=a.updateQueue,e!==null)){if(t=null,a.child!==null)switch(a.child.tag){case 27:case 5:t=a.child.stateNode;break;case 1:t=a.child.stateNode}try{od(e,t)}catch(u){V(a,a.return,u)}}break;case 27:t===null&&l&4&&im(a);case 26:case 5:vt(e,a),t===null&&l&4&&lm(a),l&512&&Fl(a,a.return);break;case 12:vt(e,a);break;case 31:vt(e,a),l&4&&rm(e,a);break;case 13:vt(e,a),l&4&&om(e,a),l&64&&(e=a.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(a=wv.bind(null,a),eg(e,a))));break;case 22:if(l=a.memoizedState!==null||xt,!l){t=t!==null&&t.memoizedState!==null||re,n=xt;var i=re;xt=l,(re=t)&&!i?gt(e,a,(a.subtreeFlags&8772)!==0):vt(e,a),xt=n,re=i}break;case 30:break;default:vt(e,a)}}function cm(e){var t=e.alternate;t!==null&&(e.alternate=null,cm(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&vs(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var ee=null,_e=!1;function ht(e,t,a){for(a=a.child;a!==null;)sm(e,t,a),a=a.sibling}function sm(e,t,a){if(Le&&typeof Le.onCommitFiberUnmount=="function")try{Le.onCommitFiberUnmount(Sn,a)}catch{}switch(a.tag){case 26:re||st(a,t),ht(e,t,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:re||st(a,t);var l=ee,n=_e;oa(a.type)&&(ee=a.stateNode,_e=!1),ht(e,t,a),tn(a.stateNode),ee=l,_e=n;break;case 5:re||st(a,t);case 6:if(l=ee,n=_e,ee=null,ht(e,t,a),ee=l,_e=n,ee!==null)if(_e)try{(ee.nodeType===9?ee.body:ee.nodeName==="HTML"?ee.ownerDocument.body:ee).removeChild(a.stateNode)}catch(i){V(a,t,i)}else try{ee.removeChild(a.stateNode)}catch(i){V(a,t,i)}break;case 18:ee!==null&&(_e?(e=ee,Ao(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,a.stateNode),gl(e)):Ao(ee,a.stateNode));break;case 4:l=ee,n=_e,ee=a.stateNode.containerInfo,_e=!0,ht(e,t,a),ee=l,_e=n;break;case 0:case 11:case 14:case 15:ca(2,a,t),re||ca(4,a,t),ht(e,t,a);break;case 1:re||(st(a,t),l=a.stateNode,typeof l.componentWillUnmount=="function"&&am(a,t,l)),ht(e,t,a);break;case 21:ht(e,t,a);break;case 22:re=(l=re)||a.memoizedState!==null,ht(e,t,a),re=l;break;default:ht(e,t,a)}}function rm(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{gl(e)}catch(a){V(t,t.return,a)}}}function om(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{gl(e)}catch(a){V(t,t.return,a)}}function Av(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new mo),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new mo),t;default:throw Error(x(435,e.tag))}}function kn(e,t){var a=Av(e);t.forEach(function(l){if(!a.has(l)){a.add(l);var n=Rv.bind(null,e,l);l.then(n,n)}})}function Te(e,t){var a=t.deletions;if(a!==null)for(var l=0;l<a.length;l++){var n=a[l],i=e,u=t,s=u;e:for(;s!==null;){switch(s.tag){case 27:if(oa(s.type)){ee=s.stateNode,_e=!1;break e}break;case 5:ee=s.stateNode,_e=!1;break e;case 3:case 4:ee=s.stateNode.containerInfo,_e=!0;break e}s=s.return}if(ee===null)throw Error(x(160));sm(i,u,n),ee=null,_e=!1,i=n.alternate,i!==null&&(i.return=null),n.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)fm(t,e),t=t.sibling}var tt=null;function fm(e,t){var a=e.alternate,l=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:Te(t,e),Ce(e),l&4&&(ca(3,e,e.return),Cn(3,e),ca(5,e,e.return));break;case 1:Te(t,e),Ce(e),l&512&&(re||a===null||st(a,a.return)),l&64&&xt&&(e=e.updateQueue,e!==null&&(l=e.callbacks,l!==null&&(a=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=a===null?l:a.concat(l))));break;case 26:var n=tt;if(Te(t,e),Ce(e),l&512&&(re||a===null||st(a,a.return)),l&4){var i=a!==null?a.memoizedState:null;if(l=e.memoizedState,a===null)if(l===null)if(e.stateNode===null){e:{l=e.type,a=e.memoizedProps,n=n.ownerDocument||n;t:switch(l){case"title":i=n.getElementsByTagName("title")[0],(!i||i[zn]||i[be]||i.namespaceURI==="http://www.w3.org/2000/svg"||i.hasAttribute("itemprop"))&&(i=n.createElement(l),n.head.insertBefore(i,n.querySelector("head > title"))),je(i,l,a),i[be]=e,ge(i),l=i;break e;case"link":var u=Uo("link","href",n).get(l+(a.href||""));if(u){for(var s=0;s<u.length;s++)if(i=u[s],i.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&i.getAttribute("rel")===(a.rel==null?null:a.rel)&&i.getAttribute("title")===(a.title==null?null:a.title)&&i.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){u.splice(s,1);break t}}i=n.createElement(l),je(i,l,a),n.head.appendChild(i);break;case"meta":if(u=Uo("meta","content",n).get(l+(a.content||""))){for(s=0;s<u.length;s++)if(i=u[s],i.getAttribute("content")===(a.content==null?null:""+a.content)&&i.getAttribute("name")===(a.name==null?null:a.name)&&i.getAttribute("property")===(a.property==null?null:a.property)&&i.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&i.getAttribute("charset")===(a.charSet==null?null:a.charSet)){u.splice(s,1);break t}}i=n.createElement(l),je(i,l,a),n.head.appendChild(i);break;default:throw Error(x(468,l))}i[be]=e,ge(i),l=i}e.stateNode=l}else wo(n,e.type,e.stateNode);else e.stateNode=Do(n,l,e.memoizedProps);else i!==l?(i===null?a.stateNode!==null&&(a=a.stateNode,a.parentNode.removeChild(a)):i.count--,l===null?wo(n,e.type,e.stateNode):Do(n,l,e.memoizedProps)):l===null&&e.stateNode!==null&&Zu(e,e.memoizedProps,a.memoizedProps)}break;case 27:Te(t,e),Ce(e),l&512&&(re||a===null||st(a,a.return)),a!==null&&l&4&&Zu(e,e.memoizedProps,a.memoizedProps);break;case 5:if(Te(t,e),Ce(e),l&512&&(re||a===null||st(a,a.return)),e.flags&32){n=e.stateNode;try{sl(n,"")}catch(b){V(e,e.return,b)}}l&4&&e.stateNode!=null&&(n=e.memoizedProps,Zu(e,n,a!==null?a.memoizedProps:n)),l&1024&&(ku=!0);break;case 6:if(Te(t,e),Ce(e),l&4){if(e.stateNode===null)throw Error(x(162));l=e.memoizedProps,a=e.stateNode;try{a.nodeValue=l}catch(b){V(e,e.return,b)}}break;case 3:if(mi=null,n=tt,tt=Yi(t.containerInfo),Te(t,e),tt=n,Ce(e),l&4&&a!==null&&a.memoizedState.isDehydrated)try{gl(t.containerInfo)}catch(b){V(e,e.return,b)}ku&&(ku=!1,dm(e));break;case 4:l=tt,tt=Yi(e.stateNode.containerInfo),Te(t,e),Ce(e),tt=l;break;case 12:Te(t,e),Ce(e);break;case 31:Te(t,e),Ce(e),l&4&&(l=e.updateQueue,l!==null&&(e.updateQueue=null,kn(e,l)));break;case 13:Te(t,e),Ce(e),e.child.flags&8192&&e.memoizedState!==null!=(a!==null&&a.memoizedState!==null)&&(cu=qe()),l&4&&(l=e.updateQueue,l!==null&&(e.updateQueue=null,kn(e,l)));break;case 22:n=e.memoizedState!==null;var r=a!==null&&a.memoizedState!==null,f=xt,m=re;if(xt=f||n,re=m||r,Te(t,e),re=m,xt=f,Ce(e),l&8192)e:for(t=e.stateNode,t._visibility=n?t._visibility&-2:t._visibility|1,n&&(a===null||r||xt||re||ga(e)),a=null,t=e;;){if(t.tag===5||t.tag===26){if(a===null){r=a=t;try{if(i=r.stateNode,n)u=i.style,typeof u.setProperty=="function"?u.setProperty("display","none","important"):u.display="none";else{s=r.stateNode;var h=r.memoizedProps.style,v=h!=null&&h.hasOwnProperty("display")?h.display:null;s.style.display=v==null||typeof v=="boolean"?"":(""+v).trim()}}catch(b){V(r,r.return,b)}}}else if(t.tag===6){if(a===null){r=t;try{r.stateNode.nodeValue=n?"":r.memoizedProps}catch(b){V(r,r.return,b)}}}else if(t.tag===18){if(a===null){r=t;try{var p=r.stateNode;n?To(p,!0):To(r.stateNode,!1)}catch(b){V(r,r.return,b)}}}else if((t.tag!==22&&t.tag!==23||t.memoizedState===null||t===e)&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;a===t&&(a=null),t=t.return}a===t&&(a=null),t.sibling.return=t.return,t=t.sibling}l&4&&(l=e.updateQueue,l!==null&&(a=l.retryQueue,a!==null&&(l.retryQueue=null,kn(e,a))));break;case 19:Te(t,e),Ce(e),l&4&&(l=e.updateQueue,l!==null&&(e.updateQueue=null,kn(e,l)));break;case 30:break;case 21:break;default:Te(t,e),Ce(e)}}function Ce(e){var t=e.flags;if(t&2){try{for(var a,l=e.return;l!==null;){if(nm(l)){a=l;break}l=l.return}if(a==null)throw Error(x(160));switch(a.tag){case 27:var n=a.stateNode,i=Vu(e);Di(e,i,n);break;case 5:var u=a.stateNode;a.flags&32&&(sl(u,""),a.flags&=-33);var s=Vu(e);Di(e,s,u);break;case 3:case 4:var r=a.stateNode.containerInfo,f=Vu(e);qc(e,f,r);break;default:throw Error(x(161))}}catch(m){V(e,e.return,m)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function dm(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;dm(t),t.tag===5&&t.flags&1024&&t.stateNode.reset(),e=e.sibling}}function vt(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)um(e,t.alternate,t),t=t.sibling}function ga(e){for(e=e.child;e!==null;){var t=e;switch(t.tag){case 0:case 11:case 14:case 15:ca(4,t,t.return),ga(t);break;case 1:st(t,t.return);var a=t.stateNode;typeof a.componentWillUnmount=="function"&&am(t,t.return,a),ga(t);break;case 27:tn(t.stateNode);case 26:case 5:st(t,t.return),ga(t);break;case 22:t.memoizedState===null&&ga(t);break;case 30:ga(t);break;default:ga(t)}e=e.sibling}}function gt(e,t,a){for(a=a&&(t.subtreeFlags&8772)!==0,t=t.child;t!==null;){var l=t.alternate,n=e,i=t,u=i.flags;switch(i.tag){case 0:case 11:case 15:gt(n,i,a),Cn(4,i);break;case 1:if(gt(n,i,a),l=i,n=l.stateNode,typeof n.componentDidMount=="function")try{n.componentDidMount()}catch(f){V(l,l.return,f)}if(l=i,n=l.updateQueue,n!==null){var s=l.stateNode;try{var r=n.shared.hiddenCallbacks;if(r!==null)for(n.shared.hiddenCallbacks=null,n=0;n<r.length;n++)rd(r[n],s)}catch(f){V(l,l.return,f)}}a&&u&64&&tm(i),Fl(i,i.return);break;case 27:im(i);case 26:case 5:gt(n,i,a),a&&l===null&&u&4&&lm(i),Fl(i,i.return);break;case 12:gt(n,i,a);break;case 31:gt(n,i,a),a&&u&4&&rm(n,i);break;case 13:gt(n,i,a),a&&u&4&&om(n,i);break;case 22:i.memoizedState===null&&gt(n,i,a),Fl(i,i.return);break;case 30:break;default:gt(n,i,a)}t=t.sibling}}function Ks(e,t){var a=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==a&&(e!=null&&e.refCount++,a!=null&&An(a))}function Js(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&An(e))}function et(e,t,a,l){if(t.subtreeFlags&10256)for(t=t.child;t!==null;)mm(e,t,a,l),t=t.sibling}function mm(e,t,a,l){var n=t.flags;switch(t.tag){case 0:case 11:case 15:et(e,t,a,l),n&2048&&Cn(9,t);break;case 1:et(e,t,a,l);break;case 3:et(e,t,a,l),n&2048&&(e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&An(e)));break;case 12:if(n&2048){et(e,t,a,l),e=t.stateNode;try{var i=t.memoizedProps,u=i.id,s=i.onPostCommit;typeof s=="function"&&s(u,t.alternate===null?"mount":"update",e.passiveEffectDuration,-0)}catch(r){V(t,t.return,r)}}else et(e,t,a,l);break;case 31:et(e,t,a,l);break;case 13:et(e,t,a,l);break;case 23:break;case 22:i=t.stateNode,u=t.alternate,t.memoizedState!==null?i._visibility&2?et(e,t,a,l):Il(e,t):i._visibility&2?et(e,t,a,l):(i._visibility|=2,qa(e,t,a,l,(t.subtreeFlags&10256)!==0||!1)),n&2048&&Ks(u,t);break;case 24:et(e,t,a,l),n&2048&&Js(t.alternate,t);break;default:et(e,t,a,l)}}function qa(e,t,a,l,n){for(n=n&&((t.subtreeFlags&10256)!==0||!1),t=t.child;t!==null;){var i=e,u=t,s=a,r=l,f=u.flags;switch(u.tag){case 0:case 11:case 15:qa(i,u,s,r,n),Cn(8,u);break;case 23:break;case 22:var m=u.stateNode;u.memoizedState!==null?m._visibility&2?qa(i,u,s,r,n):Il(i,u):(m._visibility|=2,qa(i,u,s,r,n)),n&&f&2048&&Ks(u.alternate,u);break;case 24:qa(i,u,s,r,n),n&&f&2048&&Js(u.alternate,u);break;default:qa(i,u,s,r,n)}t=t.sibling}}function Il(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var a=e,l=t,n=l.flags;switch(l.tag){case 22:Il(a,l),n&2048&&Ks(l.alternate,l);break;case 24:Il(a,l),n&2048&&Js(l.alternate,l);break;default:Il(a,l)}t=t.sibling}}var Gl=8192;function Ra(e,t,a){if(e.subtreeFlags&Gl)for(e=e.child;e!==null;)hm(e,t,a),e=e.sibling}function hm(e,t,a){switch(e.tag){case 26:Ra(e,t,a),e.flags&Gl&&e.memoizedState!==null&&dg(a,tt,e.memoizedState,e.memoizedProps);break;case 5:Ra(e,t,a);break;case 3:case 4:var l=tt;tt=Yi(e.stateNode.containerInfo),Ra(e,t,a),tt=l;break;case 22:e.memoizedState===null&&(l=e.alternate,l!==null&&l.memoizedState!==null?(l=Gl,Gl=16777216,Ra(e,t,a),Gl=l):Ra(e,t,a));break;default:Ra(e,t,a)}}function vm(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function Rl(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var a=0;a<t.length;a++){var l=t[a];ve=l,pm(l,e)}vm(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)gm(e),e=e.sibling}function gm(e){switch(e.tag){case 0:case 11:case 15:Rl(e),e.flags&2048&&ca(9,e,e.return);break;case 3:Rl(e);break;case 12:Rl(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,fi(e)):Rl(e);break;default:Rl(e)}}function fi(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var a=0;a<t.length;a++){var l=t[a];ve=l,pm(l,e)}vm(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:ca(8,t,t.return),fi(t);break;case 22:a=t.stateNode,a._visibility&2&&(a._visibility&=-3,fi(t));break;default:fi(t)}e=e.sibling}}function pm(e,t){for(;ve!==null;){var a=ve;switch(a.tag){case 0:case 11:case 15:ca(8,a,t);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var l=a.memoizedState.cachePool.pool;l!=null&&l.refCount++}break;case 24:An(a.memoizedState.cache)}if(l=a.child,l!==null)l.return=a,ve=l;else e:for(a=e;ve!==null;){l=ve;var n=l.sibling,i=l.return;if(cm(l),l===a){ve=null;break e}if(n!==null){n.return=i,ve=n;break e}ve=i}}}var Tv={getCacheForType:function(e){var t=Se(oe),a=t.data.get(e);return a===void 0&&(a=e(),t.data.set(e,a)),a},cacheSignal:function(){return Se(oe).controller.signal}},Cv=typeof WeakMap=="function"?WeakMap:Map,X=0,J=null,q=null,L=0,Z=0,we=null,Vt=!1,Nl=!1,$s=!1,Dt=0,le=0,sa=0,ja=0,Ws=0,Be=0,dl=0,Pl=null,Me=null,Lc=!1,cu=0,ym=0,Ui=1/0,wi=null,Pt=null,de=0,ea=null,ml=null,At=0,Yc=0,Gc=null,bm=null,en=0,Xc=null;function Ge(){return X&2&&L!==0?L&-L:M.T!==null?Is():Cf()}function xm(){if(Be===0)if(!(L&536870912)||Y){var e=qn;qn<<=1,!(qn&3932160)&&(qn=262144),Be=e}else Be=536870912;return e=Qe.current,e!==null&&(e.flags|=32),Be}function Oe(e,t,a){(e===J&&(Z===2||Z===9)||e.cancelPendingCommit!==null)&&(hl(e,0),kt(e,L,Be,!1)),Nn(e,a),(!(X&2)||e!==J)&&(e===J&&(!(X&2)&&(ja|=a),le===4&&kt(e,L,Be,!1)),ft(e))}function Sm(e,t,a){if(X&6)throw Error(x(327));var l=!a&&(t&127)===0&&(t&e.expiredLanes)===0||jn(e,t),n=l?Ov(e,t):Ku(e,t,!0),i=l;do{if(n===0){Nl&&!l&&kt(e,t,0,!1);break}else{if(a=e.current.alternate,i&&!_v(a)){n=Ku(e,t,!1),i=!1;continue}if(n===2){if(i=t,e.errorRecoveryDisabledLanes&i)var u=0;else u=e.pendingLanes&-536870913,u=u!==0?u:u&536870912?536870912:0;if(u!==0){t=u;e:{var s=e;n=Pl;var r=s.current.memoizedState.isDehydrated;if(r&&(hl(s,u).flags|=256),u=Ku(s,u,!1),u!==2){if($s&&!r){s.errorRecoveryDisabledLanes|=i,ja|=i,n=4;break e}i=Me,Me=n,i!==null&&(Me===null?Me=i:Me.push.apply(Me,i))}n=u}if(i=!1,n!==2)continue}}if(n===1){hl(e,0),kt(e,t,0,!0);break}e:{switch(l=e,i=n,i){case 0:case 1:throw Error(x(345));case 4:if((t&4194048)!==t)break;case 6:kt(l,t,Be,!Vt);break e;case 2:Me=null;break;case 3:case 5:break;default:throw Error(x(329))}if((t&62914560)===t&&(n=cu+300-qe(),10<n)){if(kt(l,t,Be,!Vt),Wi(l,0,!0)!==0)break e;At=t,l.timeoutHandle=Gm(ho.bind(null,l,a,Me,wi,Lc,t,Be,ja,dl,Vt,i,"Throttled",-0,0),n);break e}ho(l,a,Me,wi,Lc,t,Be,ja,dl,Vt,i,null,-0,0)}}break}while(!0);ft(e)}function ho(e,t,a,l,n,i,u,s,r,f,m,h,v,p){if(e.timeoutHandle=-1,h=t.subtreeFlags,h&8192||(h&16785408)===16785408){h={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:jt},hm(t,i,h);var b=(i&62914560)===i?cu-qe():(i&4194048)===i?ym-qe():0;if(b=mg(h,b),b!==null){At=i,e.cancelPendingCommit=b(go.bind(null,e,t,i,a,l,n,u,s,r,m,h,null,v,p)),kt(e,i,u,!f);return}}go(e,t,i,a,l,n,u,s,r)}function _v(e){for(var t=e;;){var a=t.tag;if((a===0||a===11||a===15)&&t.flags&16384&&(a=t.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var l=0;l<a.length;l++){var n=a[l],i=n.getSnapshot;n=n.value;try{if(!Xe(i(),n))return!1}catch{return!1}}if(a=t.child,t.subtreeFlags&16384&&a!==null)a.return=t,t=a;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function kt(e,t,a,l){t&=~Ws,t&=~ja,e.suspendedLanes|=t,e.pingedLanes&=~t,l&&(e.warmLanes|=t),l=e.expirationTimes;for(var n=t;0<n;){var i=31-Ye(n),u=1<<i;l[i]=-1,n&=~u}a!==0&&Ef(e,a,t)}function su(){return X&6?!0:(_n(0),!1)}function Fs(){if(q!==null){if(Z===0)var e=q.return;else e=q,Nt=Da=null,Hs(e),ll=null,rn=0,e=q;for(;e!==null;)em(e.alternate,e),e=e.return;q=null}}function hl(e,t){var a=e.timeoutHandle;a!==-1&&(e.timeoutHandle=-1,$v(a)),a=e.cancelPendingCommit,a!==null&&(e.cancelPendingCommit=null,a()),At=0,Fs(),J=e,q=a=zt(e.current,null),L=t,Z=0,we=null,Vt=!1,Nl=jn(e,t),$s=!1,dl=Be=Ws=ja=sa=le=0,Me=Pl=null,Lc=!1,t&8&&(t|=t&32);var l=e.entangledLanes;if(l!==0)for(e=e.entanglements,l&=t;0<l;){var n=31-Ye(l),i=1<<n;t|=e[n],l&=~i}return Dt=t,eu(),a}function jm(e,t){w=null,M.H=fn,t===jl||t===au?(t=Vr(),Z=3):t===_s?(t=Vr(),Z=4):Z=t===Vs?8:t!==null&&typeof t=="object"&&typeof t.then=="function"?6:1,we=t,q===null&&(le=1,Mi(e,$e(t,e.current)))}function Nm(){var e=Qe.current;return e===null?!0:(L&4194048)===L?Fe===null:(L&62914560)===L||L&536870912?e===Fe:!1}function zm(){var e=M.H;return M.H=fn,e===null?fn:e}function Em(){var e=M.A;return M.A=Tv,e}function Ri(){le=4,Vt||(L&4194048)!==L&&Qe.current!==null||(Nl=!0),!(sa&134217727)&&!(ja&134217727)||J===null||kt(J,L,Be,!1)}function Ku(e,t,a){var l=X;X|=2;var n=zm(),i=Em();(J!==e||L!==t)&&(wi=null,hl(e,t)),t=!1;var u=le;e:do try{if(Z!==0&&q!==null){var s=q,r=we;switch(Z){case 8:Fs(),u=6;break e;case 3:case 2:case 9:case 6:Qe.current===null&&(t=!0);var f=Z;if(Z=0,we=null,Ia(e,s,r,f),a&&Nl){u=0;break e}break;default:f=Z,Z=0,we=null,Ia(e,s,r,f)}}Mv(),u=le;break}catch(m){jm(e,m)}while(!0);return t&&e.shellSuspendCounter++,Nt=Da=null,X=l,M.H=n,M.A=i,q===null&&(J=null,L=0,eu()),u}function Mv(){for(;q!==null;)Am(q)}function Ov(e,t){var a=X;X|=2;var l=zm(),n=Em();J!==e||L!==t?(wi=null,Ui=qe()+500,hl(e,t)):Nl=jn(e,t);e:do try{if(Z!==0&&q!==null){t=q;var i=we;t:switch(Z){case 1:Z=0,we=null,Ia(e,t,i,1);break;case 2:case 9:if(Zr(i)){Z=0,we=null,vo(t);break}t=function(){Z!==2&&Z!==9||J!==e||(Z=7),ft(e)},i.then(t,t);break e;case 3:Z=7;break e;case 4:Z=5;break e;case 7:Zr(i)?(Z=0,we=null,vo(t)):(Z=0,we=null,Ia(e,t,i,7));break;case 5:var u=null;switch(q.tag){case 26:u=q.memoizedState;case 5:case 27:var s=q;if(u?km(u):s.stateNode.complete){Z=0,we=null;var r=s.sibling;if(r!==null)q=r;else{var f=s.return;f!==null?(q=f,ru(f)):q=null}break t}}Z=0,we=null,Ia(e,t,i,5);break;case 6:Z=0,we=null,Ia(e,t,i,6);break;case 8:Fs(),le=6;break e;default:throw Error(x(462))}}Dv();break}catch(m){jm(e,m)}while(!0);return Nt=Da=null,M.H=l,M.A=n,X=a,q!==null?0:(J=null,L=0,eu(),le)}function Dv(){for(;q!==null&&!t0();)Am(q)}function Am(e){var t=Pd(e.alternate,e,Dt);e.memoizedProps=e.pendingProps,t===null?ru(e):q=t}function vo(e){var t=e,a=t.alternate;switch(t.tag){case 15:case 0:t=co(a,t,t.pendingProps,t.type,void 0,L);break;case 11:t=co(a,t,t.pendingProps,t.type.render,t.ref,L);break;case 5:Hs(t);default:em(a,t),t=q=ed(t,Dt),t=Pd(a,t,Dt)}e.memoizedProps=e.pendingProps,t===null?ru(e):q=t}function Ia(e,t,a,l){Nt=Da=null,Hs(t),ll=null,rn=0;var n=t.return;try{if(xv(e,n,t,a,L)){le=1,Mi(e,$e(a,e.current)),q=null;return}}catch(i){if(n!==null)throw q=n,i;le=1,Mi(e,$e(a,e.current)),q=null;return}t.flags&32768?(Y||l===1?e=!0:Nl||L&536870912?e=!1:(Vt=e=!0,(l===2||l===9||l===3||l===6)&&(l=Qe.current,l!==null&&l.tag===13&&(l.flags|=16384))),Tm(t,e)):ru(t)}function ru(e){var t=e;do{if(t.flags&32768){Tm(t,Vt);return}e=t.return;var a=Nv(t.alternate,t,Dt);if(a!==null){q=a;return}if(t=t.sibling,t!==null){q=t;return}q=t=e}while(t!==null);le===0&&(le=5)}function Tm(e,t){do{var a=zv(e.alternate,e);if(a!==null){a.flags&=32767,q=a;return}if(a=e.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!t&&(e=e.sibling,e!==null)){q=e;return}q=e=a}while(e!==null);le=6,q=null}function go(e,t,a,l,n,i,u,s,r){e.cancelPendingCommit=null;do ou();while(de!==0);if(X&6)throw Error(x(327));if(t!==null){if(t===e.current)throw Error(x(177));if(i=t.lanes|t.childLanes,i|=js,f0(e,a,i,u,s,r),e===J&&(q=J=null,L=0),ml=t,ea=e,At=a,Yc=i,Gc=n,bm=l,t.subtreeFlags&10256||t.flags&10256?(e.callbackNode=null,e.callbackPriority=0,Hv(bi,function(){return Dm(),null})):(e.callbackNode=null,e.callbackPriority=0),l=(t.flags&13878)!==0,t.subtreeFlags&13878||l){l=M.T,M.T=null,n=Q.p,Q.p=2,u=X,X|=4;try{Ev(e,t,a)}finally{X=u,Q.p=n,M.T=l}}de=1,Cm(),_m(),Mm()}}function Cm(){if(de===1){de=0;var e=ea,t=ml,a=(t.flags&13878)!==0;if(t.subtreeFlags&13878||a){a=M.T,M.T=null;var l=Q.p;Q.p=2;var n=X;X|=4;try{fm(t,e);var i=kc,u=kf(e.containerInfo),s=i.focusedElem,r=i.selectionRange;if(u!==s&&s&&s.ownerDocument&&Vf(s.ownerDocument.documentElement,s)){if(r!==null&&Ss(s)){var f=r.start,m=r.end;if(m===void 0&&(m=f),"selectionStart"in s)s.selectionStart=f,s.selectionEnd=Math.min(m,s.value.length);else{var h=s.ownerDocument||document,v=h&&h.defaultView||window;if(v.getSelection){var p=v.getSelection(),b=s.textContent.length,j=Math.min(r.start,b),N=r.end===void 0?j:Math.min(r.end,b);!p.extend&&j>N&&(u=N,N=j,j=u);var d=Br(s,j),o=Br(s,N);if(d&&o&&(p.rangeCount!==1||p.anchorNode!==d.node||p.anchorOffset!==d.offset||p.focusNode!==o.node||p.focusOffset!==o.offset)){var g=h.createRange();g.setStart(d.node,d.offset),p.removeAllRanges(),j>N?(p.addRange(g),p.extend(o.node,o.offset)):(g.setEnd(o.node,o.offset),p.addRange(g))}}}}for(h=[],p=s;p=p.parentNode;)p.nodeType===1&&h.push({element:p,left:p.scrollLeft,top:p.scrollTop});for(typeof s.focus=="function"&&s.focus(),s=0;s<h.length;s++){var y=h[s];y.element.scrollLeft=y.left,y.element.scrollTop=y.top}}Qi=!!Vc,kc=Vc=null}finally{X=n,Q.p=l,M.T=a}}e.current=t,de=2}}function _m(){if(de===2){de=0;var e=ea,t=ml,a=(t.flags&8772)!==0;if(t.subtreeFlags&8772||a){a=M.T,M.T=null;var l=Q.p;Q.p=2;var n=X;X|=4;try{um(e,t.alternate,t)}finally{X=n,Q.p=l,M.T=a}}de=3}}function Mm(){if(de===4||de===3){de=0,a0();var e=ea,t=ml,a=At,l=bm;t.subtreeFlags&10256||t.flags&10256?de=5:(de=0,ml=ea=null,Om(e,e.pendingLanes));var n=e.pendingLanes;if(n===0&&(Pt=null),hs(a),t=t.stateNode,Le&&typeof Le.onCommitFiberRoot=="function")try{Le.onCommitFiberRoot(Sn,t,void 0,(t.current.flags&128)===128)}catch{}if(l!==null){t=M.T,n=Q.p,Q.p=2,M.T=null;try{for(var i=e.onRecoverableError,u=0;u<l.length;u++){var s=l[u];i(s.value,{componentStack:s.stack})}}finally{M.T=t,Q.p=n}}At&3&&ou(),ft(e),n=e.pendingLanes,a&261930&&n&42?e===Xc?en++:(en=0,Xc=e):en=0,_n(0)}}function Om(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,An(t)))}function ou(){return Cm(),_m(),Mm(),Dm()}function Dm(){if(de!==5)return!1;var e=ea,t=Yc;Yc=0;var a=hs(At),l=M.T,n=Q.p;try{Q.p=32>a?32:a,M.T=null,a=Gc,Gc=null;var i=ea,u=At;if(de=0,ml=ea=null,At=0,X&6)throw Error(x(331));var s=X;if(X|=4,gm(i.current),mm(i,i.current,u,a),X=s,_n(0,!1),Le&&typeof Le.onPostCommitFiberRoot=="function")try{Le.onPostCommitFiberRoot(Sn,i)}catch{}return!0}finally{Q.p=n,M.T=l,Om(e,t)}}function po(e,t,a){t=$e(a,t),t=Rc(e.stateNode,t,2),e=It(e,t,2),e!==null&&(Nn(e,2),ft(e))}function V(e,t,a){if(e.tag===3)po(e,e,a);else for(;t!==null;){if(t.tag===3){po(t,e,a);break}else if(t.tag===1){var l=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof l.componentDidCatch=="function"&&(Pt===null||!Pt.has(l))){e=$e(a,e),a=Kd(2),l=It(t,a,2),l!==null&&(Jd(a,l,t,e),Nn(l,2),ft(l));break}}t=t.return}}function Ju(e,t,a){var l=e.pingCache;if(l===null){l=e.pingCache=new Cv;var n=new Set;l.set(t,n)}else n=l.get(t),n===void 0&&(n=new Set,l.set(t,n));n.has(a)||($s=!0,n.add(a),e=Uv.bind(null,e,t,a),t.then(e,e))}function Uv(e,t,a){var l=e.pingCache;l!==null&&l.delete(t),e.pingedLanes|=e.suspendedLanes&a,e.warmLanes&=~a,J===e&&(L&a)===a&&(le===4||le===3&&(L&62914560)===L&&300>qe()-cu?!(X&2)&&hl(e,0):Ws|=a,dl===L&&(dl=0)),ft(e)}function Um(e,t){t===0&&(t=zf()),e=Oa(e,t),e!==null&&(Nn(e,t),ft(e))}function wv(e){var t=e.memoizedState,a=0;t!==null&&(a=t.retryLane),Um(e,a)}function Rv(e,t){var a=0;switch(e.tag){case 31:case 13:var l=e.stateNode,n=e.memoizedState;n!==null&&(a=n.retryLane);break;case 19:l=e.stateNode;break;case 22:l=e.stateNode._retryCache;break;default:throw Error(x(314))}l!==null&&l.delete(t),Um(e,a)}function Hv(e,t){return ds(e,t)}var Hi=null,La=null,Qc=!1,Bi=!1,$u=!1,Kt=0;function ft(e){e!==La&&e.next===null&&(La===null?Hi=La=e:La=La.next=e),Bi=!0,Qc||(Qc=!0,qv())}function _n(e,t){if(!$u&&Bi){$u=!0;do for(var a=!1,l=Hi;l!==null;){if(e!==0){var n=l.pendingLanes;if(n===0)var i=0;else{var u=l.suspendedLanes,s=l.pingedLanes;i=(1<<31-Ye(42|e)+1)-1,i&=n&~(u&~s),i=i&201326741?i&201326741|1:i?i|2:0}i!==0&&(a=!0,yo(l,i))}else i=L,i=Wi(l,l===J?i:0,l.cancelPendingCommit!==null||l.timeoutHandle!==-1),!(i&3)||jn(l,i)||(a=!0,yo(l,i));l=l.next}while(a);$u=!1}}function Bv(){wm()}function wm(){Bi=Qc=!1;var e=0;Kt!==0&&Jv()&&(e=Kt);for(var t=qe(),a=null,l=Hi;l!==null;){var n=l.next,i=Rm(l,t);i===0?(l.next=null,a===null?Hi=n:a.next=n,n===null&&(La=a)):(a=l,(e!==0||i&3)&&(Bi=!0)),l=n}de!==0&&de!==5||_n(e),Kt!==0&&(Kt=0)}function Rm(e,t){for(var a=e.suspendedLanes,l=e.pingedLanes,n=e.expirationTimes,i=e.pendingLanes&-62914561;0<i;){var u=31-Ye(i),s=1<<u,r=n[u];r===-1?(!(s&a)||s&l)&&(n[u]=o0(s,t)):r<=t&&(e.expiredLanes|=s),i&=~s}if(t=J,a=L,a=Wi(e,e===t?a:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),l=e.callbackNode,a===0||e===t&&(Z===2||Z===9)||e.cancelPendingCommit!==null)return l!==null&&l!==null&&Nu(l),e.callbackNode=null,e.callbackPriority=0;if(!(a&3)||jn(e,a)){if(t=a&-a,t===e.callbackPriority)return t;switch(l!==null&&Nu(l),hs(a)){case 2:case 8:a=jf;break;case 32:a=bi;break;case 268435456:a=Nf;break;default:a=bi}return l=Hm.bind(null,e),a=ds(a,l),e.callbackPriority=t,e.callbackNode=a,t}return l!==null&&l!==null&&Nu(l),e.callbackPriority=2,e.callbackNode=null,2}function Hm(e,t){if(de!==0&&de!==5)return e.callbackNode=null,e.callbackPriority=0,null;var a=e.callbackNode;if(ou()&&e.callbackNode!==a)return null;var l=L;return l=Wi(e,e===J?l:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),l===0?null:(Sm(e,l,t),Rm(e,qe()),e.callbackNode!=null&&e.callbackNode===a?Hm.bind(null,e):null)}function yo(e,t){if(ou())return null;Sm(e,t,!0)}function qv(){Wv(function(){X&6?ds(Sf,Bv):wm()})}function Is(){if(Kt===0){var e=rl;e===0&&(e=Bn,Bn<<=1,!(Bn&261888)&&(Bn=256)),Kt=e}return Kt}function bo(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:ai(""+e)}function xo(e,t){var a=t.ownerDocument.createElement("input");return a.name=t.name,a.value=t.value,e.id&&a.setAttribute("form",e.id),t.parentNode.insertBefore(a,t),e=new FormData(e),a.parentNode.removeChild(a),e}function Lv(e,t,a,l,n){if(t==="submit"&&a&&a.stateNode===n){var i=bo((n[De]||null).action),u=l.submitter;u&&(t=(t=u[De]||null)?bo(t.formAction):u.getAttribute("formAction"),t!==null&&(i=t,u=null));var s=new Fi("action","action",null,l,n);e.push({event:s,listeners:[{instance:null,listener:function(){if(l.defaultPrevented){if(Kt!==0){var r=u?xo(n,u):new FormData(n);Uc(a,{pending:!0,data:r,method:n.method,action:i},null,r)}}else typeof i=="function"&&(s.preventDefault(),r=u?xo(n,u):new FormData(n),Uc(a,{pending:!0,data:r,method:n.method,action:i},i,r))},currentTarget:n}]})}}for(var Wu=0;Wu<Sc.length;Wu++){var Fu=Sc[Wu],Yv=Fu.toLowerCase(),Gv=Fu[0].toUpperCase()+Fu.slice(1);at(Yv,"on"+Gv)}at(Jf,"onAnimationEnd");at($f,"onAnimationIteration");at(Wf,"onAnimationStart");at("dblclick","onDoubleClick");at("focusin","onFocus");at("focusout","onBlur");at(lv,"onTransitionRun");at(nv,"onTransitionStart");at(iv,"onTransitionCancel");at(Ff,"onTransitionEnd");cl("onMouseEnter",["mouseout","mouseover"]);cl("onMouseLeave",["mouseout","mouseover"]);cl("onPointerEnter",["pointerout","pointerover"]);cl("onPointerLeave",["pointerout","pointerover"]);Ca("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Ca("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Ca("onBeforeInput",["compositionend","keypress","textInput","paste"]);Ca("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Ca("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Ca("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var dn="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Xv=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(dn));function Bm(e,t){t=(t&4)!==0;for(var a=0;a<e.length;a++){var l=e[a],n=l.event;l=l.listeners;e:{var i=void 0;if(t)for(var u=l.length-1;0<=u;u--){var s=l[u],r=s.instance,f=s.currentTarget;if(s=s.listener,r!==i&&n.isPropagationStopped())break e;i=s,n.currentTarget=f;try{i(n)}catch(m){Si(m)}n.currentTarget=null,i=r}else for(u=0;u<l.length;u++){if(s=l[u],r=s.instance,f=s.currentTarget,s=s.listener,r!==i&&n.isPropagationStopped())break e;i=s,n.currentTarget=f;try{i(n)}catch(m){Si(m)}n.currentTarget=null,i=r}}}}function B(e,t){var a=t[mc];a===void 0&&(a=t[mc]=new Set);var l=e+"__bubble";a.has(l)||(qm(t,e,2,!1),a.add(l))}function Iu(e,t,a){var l=0;t&&(l|=4),qm(a,e,l,t)}var Kn="_reactListening"+Math.random().toString(36).slice(2);function Ps(e){if(!e[Kn]){e[Kn]=!0,_f.forEach(function(a){a!=="selectionchange"&&(Xv.has(a)||Iu(a,!1,e),Iu(a,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[Kn]||(t[Kn]=!0,Iu("selectionchange",!1,t))}}function qm(e,t,a,l){switch(Fm(t)){case 2:var n=gg;break;case 8:n=pg;break;default:n=lr}a=n.bind(null,t,a,e),n=void 0,!yc||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(n=!0),l?n!==void 0?e.addEventListener(t,a,{capture:!0,passive:n}):e.addEventListener(t,a,!0):n!==void 0?e.addEventListener(t,a,{passive:n}):e.addEventListener(t,a,!1)}function Pu(e,t,a,l,n){var i=l;if(!(t&1)&&!(t&2)&&l!==null)e:for(;;){if(l===null)return;var u=l.tag;if(u===3||u===4){var s=l.stateNode.containerInfo;if(s===n)break;if(u===4)for(u=l.return;u!==null;){var r=u.tag;if((r===3||r===4)&&u.stateNode.containerInfo===n)return;u=u.return}for(;s!==null;){if(u=Qa(s),u===null)return;if(r=u.tag,r===5||r===6||r===26||r===27){l=i=u;continue e}s=s.parentNode}}l=l.return}Bf(function(){var f=i,m=ps(a),h=[];e:{var v=If.get(e);if(v!==void 0){var p=Fi,b=e;switch(e){case"keypress":if(ni(a)===0)break e;case"keydown":case"keyup":p=R0;break;case"focusin":b="focus",p=Cu;break;case"focusout":b="blur",p=Cu;break;case"beforeblur":case"afterblur":p=Cu;break;case"click":if(a.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":p=Tr;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":p=N0;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":p=q0;break;case Jf:case $f:case Wf:p=A0;break;case Ff:p=Y0;break;case"scroll":case"scrollend":p=S0;break;case"wheel":p=X0;break;case"copy":case"cut":case"paste":p=C0;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":p=_r;break;case"toggle":case"beforetoggle":p=Z0}var j=(t&4)!==0,N=!j&&(e==="scroll"||e==="scrollend"),d=j?v!==null?v+"Capture":null:v;j=[];for(var o=f,g;o!==null;){var y=o;if(g=y.stateNode,y=y.tag,y!==5&&y!==26&&y!==27||g===null||d===null||(y=ln(o,d),y!=null&&j.push(mn(o,y,g))),N)break;o=o.return}0<j.length&&(v=new p(v,b,null,a,m),h.push({event:v,listeners:j}))}}if(!(t&7)){e:{if(v=e==="mouseover"||e==="pointerover",p=e==="mouseout"||e==="pointerout",v&&a!==pc&&(b=a.relatedTarget||a.fromElement)&&(Qa(b)||b[bl]))break e;if((p||v)&&(v=m.window===m?m:(v=m.ownerDocument)?v.defaultView||v.parentWindow:window,p?(b=a.relatedTarget||a.toElement,p=f,b=b?Qa(b):null,b!==null&&(N=xn(b),j=b.tag,b!==N||j!==5&&j!==27&&j!==6)&&(b=null)):(p=null,b=f),p!==b)){if(j=Tr,y="onMouseLeave",d="onMouseEnter",o="mouse",(e==="pointerout"||e==="pointerover")&&(j=_r,y="onPointerLeave",d="onPointerEnter",o="pointer"),N=p==null?v:Ll(p),g=b==null?v:Ll(b),v=new j(y,o+"leave",p,a,m),v.target=N,v.relatedTarget=g,y=null,Qa(m)===f&&(j=new j(d,o+"enter",b,a,m),j.target=g,j.relatedTarget=N,y=j),N=y,p&&b)t:{for(j=Qv,d=p,o=b,g=0,y=d;y;y=j(y))g++;y=0;for(var z=o;z;z=j(z))y++;for(;0<g-y;)d=j(d),g--;for(;0<y-g;)o=j(o),y--;for(;g--;){if(d===o||o!==null&&d===o.alternate){j=d;break t}d=j(d),o=j(o)}j=null}else j=null;p!==null&&So(h,v,p,j,!1),b!==null&&N!==null&&So(h,N,b,j,!0)}}e:{if(v=f?Ll(f):window,p=v.nodeName&&v.nodeName.toLowerCase(),p==="select"||p==="input"&&v.type==="file")var _=Ur;else if(Dr(v))if(Qf)_=ev;else{_=I0;var E=F0}else p=v.nodeName,!p||p.toLowerCase()!=="input"||v.type!=="checkbox"&&v.type!=="radio"?f&&gs(f.elementType)&&(_=Ur):_=P0;if(_&&(_=_(e,f))){Xf(h,_,a,m);break e}E&&E(e,v,f),e==="focusout"&&f&&v.type==="number"&&f.memoizedProps.value!=null&&gc(v,"number",v.value)}switch(E=f?Ll(f):window,e){case"focusin":(Dr(E)||E.contentEditable==="true")&&(ka=E,bc=f,Vl=null);break;case"focusout":Vl=bc=ka=null;break;case"mousedown":xc=!0;break;case"contextmenu":case"mouseup":case"dragend":xc=!1,qr(h,a,m);break;case"selectionchange":if(av)break;case"keydown":case"keyup":qr(h,a,m)}var C;if(xs)e:{switch(e){case"compositionstart":var O="onCompositionStart";break e;case"compositionend":O="onCompositionEnd";break e;case"compositionupdate":O="onCompositionUpdate";break e}O=void 0}else Va?Yf(e,a)&&(O="onCompositionEnd"):e==="keydown"&&a.keyCode===229&&(O="onCompositionStart");O&&(Lf&&a.locale!=="ko"&&(Va||O!=="onCompositionStart"?O==="onCompositionEnd"&&Va&&(C=qf()):(Zt=m,ys="value"in Zt?Zt.value:Zt.textContent,Va=!0)),E=qi(f,O),0<E.length&&(O=new Cr(O,e,null,a,m),h.push({event:O,listeners:E}),C?O.data=C:(C=Gf(a),C!==null&&(O.data=C)))),(C=k0?K0(e,a):J0(e,a))&&(O=qi(f,"onBeforeInput"),0<O.length&&(E=new Cr("onBeforeInput","beforeinput",null,a,m),h.push({event:E,listeners:O}),E.data=C)),Lv(h,e,f,a,m)}Bm(h,t)})}function mn(e,t,a){return{instance:e,listener:t,currentTarget:a}}function qi(e,t){for(var a=t+"Capture",l=[];e!==null;){var n=e,i=n.stateNode;if(n=n.tag,n!==5&&n!==26&&n!==27||i===null||(n=ln(e,a),n!=null&&l.unshift(mn(e,n,i)),n=ln(e,t),n!=null&&l.push(mn(e,n,i))),e.tag===3)return l;e=e.return}return[]}function Qv(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function So(e,t,a,l,n){for(var i=t._reactName,u=[];a!==null&&a!==l;){var s=a,r=s.alternate,f=s.stateNode;if(s=s.tag,r!==null&&r===l)break;s!==5&&s!==26&&s!==27||f===null||(r=f,n?(f=ln(a,i),f!=null&&u.unshift(mn(a,f,r))):n||(f=ln(a,i),f!=null&&u.push(mn(a,f,r)))),a=a.return}u.length!==0&&e.push({event:t,listeners:u})}var Zv=/\r\n?/g,Vv=/\u0000|\uFFFD/g;function jo(e){return(typeof e=="string"?e:""+e).replace(Zv,`
`).replace(Vv,"")}function Lm(e,t){return t=jo(t),jo(e)===t}function k(e,t,a,l,n,i){switch(a){case"children":typeof l=="string"?t==="body"||t==="textarea"&&l===""||sl(e,l):(typeof l=="number"||typeof l=="bigint")&&t!=="body"&&sl(e,""+l);break;case"className":Yn(e,"class",l);break;case"tabIndex":Yn(e,"tabindex",l);break;case"dir":case"role":case"viewBox":case"width":case"height":Yn(e,a,l);break;case"style":Hf(e,l,i);break;case"data":if(t!=="object"){Yn(e,"data",l);break}case"src":case"href":if(l===""&&(t!=="a"||a!=="href")){e.removeAttribute(a);break}if(l==null||typeof l=="function"||typeof l=="symbol"||typeof l=="boolean"){e.removeAttribute(a);break}l=ai(""+l),e.setAttribute(a,l);break;case"action":case"formAction":if(typeof l=="function"){e.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof i=="function"&&(a==="formAction"?(t!=="input"&&k(e,t,"name",n.name,n,null),k(e,t,"formEncType",n.formEncType,n,null),k(e,t,"formMethod",n.formMethod,n,null),k(e,t,"formTarget",n.formTarget,n,null)):(k(e,t,"encType",n.encType,n,null),k(e,t,"method",n.method,n,null),k(e,t,"target",n.target,n,null)));if(l==null||typeof l=="symbol"||typeof l=="boolean"){e.removeAttribute(a);break}l=ai(""+l),e.setAttribute(a,l);break;case"onClick":l!=null&&(e.onclick=jt);break;case"onScroll":l!=null&&B("scroll",e);break;case"onScrollEnd":l!=null&&B("scrollend",e);break;case"dangerouslySetInnerHTML":if(l!=null){if(typeof l!="object"||!("__html"in l))throw Error(x(61));if(a=l.__html,a!=null){if(n.children!=null)throw Error(x(60));e.innerHTML=a}}break;case"multiple":e.multiple=l&&typeof l!="function"&&typeof l!="symbol";break;case"muted":e.muted=l&&typeof l!="function"&&typeof l!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(l==null||typeof l=="function"||typeof l=="boolean"||typeof l=="symbol"){e.removeAttribute("xlink:href");break}a=ai(""+l),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":l!=null&&typeof l!="function"&&typeof l!="symbol"?e.setAttribute(a,""+l):e.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":l&&typeof l!="function"&&typeof l!="symbol"?e.setAttribute(a,""):e.removeAttribute(a);break;case"capture":case"download":l===!0?e.setAttribute(a,""):l!==!1&&l!=null&&typeof l!="function"&&typeof l!="symbol"?e.setAttribute(a,l):e.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":l!=null&&typeof l!="function"&&typeof l!="symbol"&&!isNaN(l)&&1<=l?e.setAttribute(a,l):e.removeAttribute(a);break;case"rowSpan":case"start":l==null||typeof l=="function"||typeof l=="symbol"||isNaN(l)?e.removeAttribute(a):e.setAttribute(a,l);break;case"popover":B("beforetoggle",e),B("toggle",e),ti(e,"popover",l);break;case"xlinkActuate":dt(e,"http://www.w3.org/1999/xlink","xlink:actuate",l);break;case"xlinkArcrole":dt(e,"http://www.w3.org/1999/xlink","xlink:arcrole",l);break;case"xlinkRole":dt(e,"http://www.w3.org/1999/xlink","xlink:role",l);break;case"xlinkShow":dt(e,"http://www.w3.org/1999/xlink","xlink:show",l);break;case"xlinkTitle":dt(e,"http://www.w3.org/1999/xlink","xlink:title",l);break;case"xlinkType":dt(e,"http://www.w3.org/1999/xlink","xlink:type",l);break;case"xmlBase":dt(e,"http://www.w3.org/XML/1998/namespace","xml:base",l);break;case"xmlLang":dt(e,"http://www.w3.org/XML/1998/namespace","xml:lang",l);break;case"xmlSpace":dt(e,"http://www.w3.org/XML/1998/namespace","xml:space",l);break;case"is":ti(e,"is",l);break;case"innerText":case"textContent":break;default:(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")&&(a=b0.get(a)||a,ti(e,a,l))}}function Zc(e,t,a,l,n,i){switch(a){case"style":Hf(e,l,i);break;case"dangerouslySetInnerHTML":if(l!=null){if(typeof l!="object"||!("__html"in l))throw Error(x(61));if(a=l.__html,a!=null){if(n.children!=null)throw Error(x(60));e.innerHTML=a}}break;case"children":typeof l=="string"?sl(e,l):(typeof l=="number"||typeof l=="bigint")&&sl(e,""+l);break;case"onScroll":l!=null&&B("scroll",e);break;case"onScrollEnd":l!=null&&B("scrollend",e);break;case"onClick":l!=null&&(e.onclick=jt);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!Mf.hasOwnProperty(a))e:{if(a[0]==="o"&&a[1]==="n"&&(n=a.endsWith("Capture"),t=a.slice(2,n?a.length-7:void 0),i=e[De]||null,i=i!=null?i[a]:null,typeof i=="function"&&e.removeEventListener(t,i,n),typeof l=="function")){typeof i!="function"&&i!==null&&(a in e?e[a]=null:e.hasAttribute(a)&&e.removeAttribute(a)),e.addEventListener(t,l,n);break e}a in e?e[a]=l:l===!0?e.setAttribute(a,""):ti(e,a,l)}}}function je(e,t,a){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":B("error",e),B("load",e);var l=!1,n=!1,i;for(i in a)if(a.hasOwnProperty(i)){var u=a[i];if(u!=null)switch(i){case"src":l=!0;break;case"srcSet":n=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(x(137,t));default:k(e,t,i,u,a,null)}}n&&k(e,t,"srcSet",a.srcSet,a,null),l&&k(e,t,"src",a.src,a,null);return;case"input":B("invalid",e);var s=i=u=n=null,r=null,f=null;for(l in a)if(a.hasOwnProperty(l)){var m=a[l];if(m!=null)switch(l){case"name":n=m;break;case"type":u=m;break;case"checked":r=m;break;case"defaultChecked":f=m;break;case"value":i=m;break;case"defaultValue":s=m;break;case"children":case"dangerouslySetInnerHTML":if(m!=null)throw Error(x(137,t));break;default:k(e,t,l,m,a,null)}}Uf(e,i,s,r,f,u,n,!1);return;case"select":B("invalid",e),l=u=i=null;for(n in a)if(a.hasOwnProperty(n)&&(s=a[n],s!=null))switch(n){case"value":i=s;break;case"defaultValue":u=s;break;case"multiple":l=s;default:k(e,t,n,s,a,null)}t=i,a=u,e.multiple=!!l,t!=null?el(e,!!l,t,!1):a!=null&&el(e,!!l,a,!0);return;case"textarea":B("invalid",e),i=n=l=null;for(u in a)if(a.hasOwnProperty(u)&&(s=a[u],s!=null))switch(u){case"value":l=s;break;case"defaultValue":n=s;break;case"children":i=s;break;case"dangerouslySetInnerHTML":if(s!=null)throw Error(x(91));break;default:k(e,t,u,s,a,null)}Rf(e,l,n,i);return;case"option":for(r in a)if(a.hasOwnProperty(r)&&(l=a[r],l!=null))switch(r){case"selected":e.selected=l&&typeof l!="function"&&typeof l!="symbol";break;default:k(e,t,r,l,a,null)}return;case"dialog":B("beforetoggle",e),B("toggle",e),B("cancel",e),B("close",e);break;case"iframe":case"object":B("load",e);break;case"video":case"audio":for(l=0;l<dn.length;l++)B(dn[l],e);break;case"image":B("error",e),B("load",e);break;case"details":B("toggle",e);break;case"embed":case"source":case"link":B("error",e),B("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(f in a)if(a.hasOwnProperty(f)&&(l=a[f],l!=null))switch(f){case"children":case"dangerouslySetInnerHTML":throw Error(x(137,t));default:k(e,t,f,l,a,null)}return;default:if(gs(t)){for(m in a)a.hasOwnProperty(m)&&(l=a[m],l!==void 0&&Zc(e,t,m,l,a,void 0));return}}for(s in a)a.hasOwnProperty(s)&&(l=a[s],l!=null&&k(e,t,s,l,a,null))}function kv(e,t,a,l){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var n=null,i=null,u=null,s=null,r=null,f=null,m=null;for(p in a){var h=a[p];if(a.hasOwnProperty(p)&&h!=null)switch(p){case"checked":break;case"value":break;case"defaultValue":r=h;default:l.hasOwnProperty(p)||k(e,t,p,null,l,h)}}for(var v in l){var p=l[v];if(h=a[v],l.hasOwnProperty(v)&&(p!=null||h!=null))switch(v){case"type":i=p;break;case"name":n=p;break;case"checked":f=p;break;case"defaultChecked":m=p;break;case"value":u=p;break;case"defaultValue":s=p;break;case"children":case"dangerouslySetInnerHTML":if(p!=null)throw Error(x(137,t));break;default:p!==h&&k(e,t,v,p,l,h)}}vc(e,u,s,r,f,m,i,n);return;case"select":p=u=s=v=null;for(i in a)if(r=a[i],a.hasOwnProperty(i)&&r!=null)switch(i){case"value":break;case"multiple":p=r;default:l.hasOwnProperty(i)||k(e,t,i,null,l,r)}for(n in l)if(i=l[n],r=a[n],l.hasOwnProperty(n)&&(i!=null||r!=null))switch(n){case"value":v=i;break;case"defaultValue":s=i;break;case"multiple":u=i;default:i!==r&&k(e,t,n,i,l,r)}t=s,a=u,l=p,v!=null?el(e,!!a,v,!1):!!l!=!!a&&(t!=null?el(e,!!a,t,!0):el(e,!!a,a?[]:"",!1));return;case"textarea":p=v=null;for(s in a)if(n=a[s],a.hasOwnProperty(s)&&n!=null&&!l.hasOwnProperty(s))switch(s){case"value":break;case"children":break;default:k(e,t,s,null,l,n)}for(u in l)if(n=l[u],i=a[u],l.hasOwnProperty(u)&&(n!=null||i!=null))switch(u){case"value":v=n;break;case"defaultValue":p=n;break;case"children":break;case"dangerouslySetInnerHTML":if(n!=null)throw Error(x(91));break;default:n!==i&&k(e,t,u,n,l,i)}wf(e,v,p);return;case"option":for(var b in a)if(v=a[b],a.hasOwnProperty(b)&&v!=null&&!l.hasOwnProperty(b))switch(b){case"selected":e.selected=!1;break;default:k(e,t,b,null,l,v)}for(r in l)if(v=l[r],p=a[r],l.hasOwnProperty(r)&&v!==p&&(v!=null||p!=null))switch(r){case"selected":e.selected=v&&typeof v!="function"&&typeof v!="symbol";break;default:k(e,t,r,v,l,p)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var j in a)v=a[j],a.hasOwnProperty(j)&&v!=null&&!l.hasOwnProperty(j)&&k(e,t,j,null,l,v);for(f in l)if(v=l[f],p=a[f],l.hasOwnProperty(f)&&v!==p&&(v!=null||p!=null))switch(f){case"children":case"dangerouslySetInnerHTML":if(v!=null)throw Error(x(137,t));break;default:k(e,t,f,v,l,p)}return;default:if(gs(t)){for(var N in a)v=a[N],a.hasOwnProperty(N)&&v!==void 0&&!l.hasOwnProperty(N)&&Zc(e,t,N,void 0,l,v);for(m in l)v=l[m],p=a[m],!l.hasOwnProperty(m)||v===p||v===void 0&&p===void 0||Zc(e,t,m,v,l,p);return}}for(var d in a)v=a[d],a.hasOwnProperty(d)&&v!=null&&!l.hasOwnProperty(d)&&k(e,t,d,null,l,v);for(h in l)v=l[h],p=a[h],!l.hasOwnProperty(h)||v===p||v==null&&p==null||k(e,t,h,v,l,p)}function No(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function Kv(){if(typeof performance.getEntriesByType=="function"){for(var e=0,t=0,a=performance.getEntriesByType("resource"),l=0;l<a.length;l++){var n=a[l],i=n.transferSize,u=n.initiatorType,s=n.duration;if(i&&s&&No(u)){for(u=0,s=n.responseEnd,l+=1;l<a.length;l++){var r=a[l],f=r.startTime;if(f>s)break;var m=r.transferSize,h=r.initiatorType;m&&No(h)&&(r=r.responseEnd,u+=m*(r<s?1:(s-f)/(r-f)))}if(--l,t+=8*(i+u)/(n.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var Vc=null,kc=null;function Li(e){return e.nodeType===9?e:e.ownerDocument}function zo(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function Ym(e,t){if(e===0)switch(t){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&t==="foreignObject"?0:e}function Kc(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.children=="bigint"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var ec=null;function Jv(){var e=window.event;return e&&e.type==="popstate"?e===ec?!1:(ec=e,!0):(ec=null,!1)}var Gm=typeof setTimeout=="function"?setTimeout:void 0,$v=typeof clearTimeout=="function"?clearTimeout:void 0,Eo=typeof Promise=="function"?Promise:void 0,Wv=typeof queueMicrotask=="function"?queueMicrotask:typeof Eo<"u"?function(e){return Eo.resolve(null).then(e).catch(Fv)}:Gm;function Fv(e){setTimeout(function(){throw e})}function oa(e){return e==="head"}function Ao(e,t){var a=t,l=0;do{var n=a.nextSibling;if(e.removeChild(a),n&&n.nodeType===8)if(a=n.data,a==="/$"||a==="/&"){if(l===0){e.removeChild(n),gl(t);return}l--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")l++;else if(a==="html")tn(e.ownerDocument.documentElement);else if(a==="head"){a=e.ownerDocument.head,tn(a);for(var i=a.firstChild;i;){var u=i.nextSibling,s=i.nodeName;i[zn]||s==="SCRIPT"||s==="STYLE"||s==="LINK"&&i.rel.toLowerCase()==="stylesheet"||a.removeChild(i),i=u}}else a==="body"&&tn(e.ownerDocument.body);a=n}while(a);gl(t)}function To(e,t){var a=e;e=0;do{var l=a.nextSibling;if(a.nodeType===1?t?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(t?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),l&&l.nodeType===8)if(a=l.data,a==="/$"){if(e===0)break;e--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||e++;a=l}while(a)}function Jc(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var a=t;switch(t=t.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":Jc(a),vs(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}e.removeChild(a)}}function Iv(e,t,a,l){for(;e.nodeType===1;){var n=a;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!l&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(l){if(!e[zn])switch(t){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(i=e.getAttribute("rel"),i==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(i!==n.rel||e.getAttribute("href")!==(n.href==null||n.href===""?null:n.href)||e.getAttribute("crossorigin")!==(n.crossOrigin==null?null:n.crossOrigin)||e.getAttribute("title")!==(n.title==null?null:n.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(i=e.getAttribute("src"),(i!==(n.src==null?null:n.src)||e.getAttribute("type")!==(n.type==null?null:n.type)||e.getAttribute("crossorigin")!==(n.crossOrigin==null?null:n.crossOrigin))&&i&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(t==="input"&&e.type==="hidden"){var i=n.name==null?null:""+n.name;if(n.type==="hidden"&&e.getAttribute("name")===i)return e}else return e;if(e=Ie(e.nextSibling),e===null)break}return null}function Pv(e,t,a){if(t==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!a||(e=Ie(e.nextSibling),e===null))return null;return e}function Xm(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!t||(e=Ie(e.nextSibling),e===null))return null;return e}function $c(e){return e.data==="$?"||e.data==="$~"}function Wc(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function eg(e,t){var a=e.ownerDocument;if(e.data==="$~")e._reactRetry=t;else if(e.data!=="$?"||a.readyState!=="loading")t();else{var l=function(){t(),a.removeEventListener("DOMContentLoaded",l)};a.addEventListener("DOMContentLoaded",l),e._reactRetry=l}}function Ie(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"||t==="F!"||t==="F")break;if(t==="/$"||t==="/&")return null}}return e}var Fc=null;function Co(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var a=e.data;if(a==="/$"||a==="/&"){if(t===0)return Ie(e.nextSibling);t--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||t++}e=e.nextSibling}return null}function _o(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var a=e.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(t===0)return e;t--}else a!=="/$"&&a!=="/&"||t++}e=e.previousSibling}return null}function Qm(e,t,a){switch(t=Li(a),e){case"html":if(e=t.documentElement,!e)throw Error(x(452));return e;case"head":if(e=t.head,!e)throw Error(x(453));return e;case"body":if(e=t.body,!e)throw Error(x(454));return e;default:throw Error(x(451))}}function tn(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);vs(e)}var Pe=new Map,Mo=new Set;function Yi(e){return typeof e.getRootNode=="function"?e.getRootNode():e.nodeType===9?e:e.ownerDocument}var Ut=Q.d;Q.d={f:tg,r:ag,D:lg,C:ng,L:ig,m:ug,X:sg,S:cg,M:rg};function tg(){var e=Ut.f(),t=su();return e||t}function ag(e){var t=xl(e);t!==null&&t.tag===5&&t.type==="form"?Hd(t):Ut.r(e)}var zl=typeof document>"u"?null:document;function Zm(e,t,a){var l=zl;if(l&&typeof t=="string"&&t){var n=Je(t);n='link[rel="'+e+'"][href="'+n+'"]',typeof a=="string"&&(n+='[crossorigin="'+a+'"]'),Mo.has(n)||(Mo.add(n),e={rel:e,crossOrigin:a,href:t},l.querySelector(n)===null&&(t=l.createElement("link"),je(t,"link",e),ge(t),l.head.appendChild(t)))}}function lg(e){Ut.D(e),Zm("dns-prefetch",e,null)}function ng(e,t){Ut.C(e,t),Zm("preconnect",e,t)}function ig(e,t,a){Ut.L(e,t,a);var l=zl;if(l&&e&&t){var n='link[rel="preload"][as="'+Je(t)+'"]';t==="image"&&a&&a.imageSrcSet?(n+='[imagesrcset="'+Je(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(n+='[imagesizes="'+Je(a.imageSizes)+'"]')):n+='[href="'+Je(e)+'"]';var i=n;switch(t){case"style":i=vl(e);break;case"script":i=El(e)}Pe.has(i)||(e=P({rel:"preload",href:t==="image"&&a&&a.imageSrcSet?void 0:e,as:t},a),Pe.set(i,e),l.querySelector(n)!==null||t==="style"&&l.querySelector(Mn(i))||t==="script"&&l.querySelector(On(i))||(t=l.createElement("link"),je(t,"link",e),ge(t),l.head.appendChild(t)))}}function ug(e,t){Ut.m(e,t);var a=zl;if(a&&e){var l=t&&typeof t.as=="string"?t.as:"script",n='link[rel="modulepreload"][as="'+Je(l)+'"][href="'+Je(e)+'"]',i=n;switch(l){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":i=El(e)}if(!Pe.has(i)&&(e=P({rel:"modulepreload",href:e},t),Pe.set(i,e),a.querySelector(n)===null)){switch(l){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(On(i)))return}l=a.createElement("link"),je(l,"link",e),ge(l),a.head.appendChild(l)}}}function cg(e,t,a){Ut.S(e,t,a);var l=zl;if(l&&e){var n=Pa(l).hoistableStyles,i=vl(e);t=t||"default";var u=n.get(i);if(!u){var s={loading:0,preload:null};if(u=l.querySelector(Mn(i)))s.loading=5;else{e=P({rel:"stylesheet",href:e,"data-precedence":t},a),(a=Pe.get(i))&&er(e,a);var r=u=l.createElement("link");ge(r),je(r,"link",e),r._p=new Promise(function(f,m){r.onload=f,r.onerror=m}),r.addEventListener("load",function(){s.loading|=1}),r.addEventListener("error",function(){s.loading|=2}),s.loading|=4,di(u,t,l)}u={type:"stylesheet",instance:u,count:1,state:s},n.set(i,u)}}}function sg(e,t){Ut.X(e,t);var a=zl;if(a&&e){var l=Pa(a).hoistableScripts,n=El(e),i=l.get(n);i||(i=a.querySelector(On(n)),i||(e=P({src:e,async:!0},t),(t=Pe.get(n))&&tr(e,t),i=a.createElement("script"),ge(i),je(i,"link",e),a.head.appendChild(i)),i={type:"script",instance:i,count:1,state:null},l.set(n,i))}}function rg(e,t){Ut.M(e,t);var a=zl;if(a&&e){var l=Pa(a).hoistableScripts,n=El(e),i=l.get(n);i||(i=a.querySelector(On(n)),i||(e=P({src:e,async:!0,type:"module"},t),(t=Pe.get(n))&&tr(e,t),i=a.createElement("script"),ge(i),je(i,"link",e),a.head.appendChild(i)),i={type:"script",instance:i,count:1,state:null},l.set(n,i))}}function Oo(e,t,a,l){var n=(n=$t.current)?Yi(n):null;if(!n)throw Error(x(446));switch(e){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(t=vl(a.href),a=Pa(n).hoistableStyles,l=a.get(t),l||(l={type:"style",instance:null,count:0,state:null},a.set(t,l)),l):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){e=vl(a.href);var i=Pa(n).hoistableStyles,u=i.get(e);if(u||(n=n.ownerDocument||n,u={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},i.set(e,u),(i=n.querySelector(Mn(e)))&&!i._p&&(u.instance=i,u.state.loading=5),Pe.has(e)||(a={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},Pe.set(e,a),i||og(n,e,a,u.state))),t&&l===null)throw Error(x(528,""));return u}if(t&&l!==null)throw Error(x(529,""));return null;case"script":return t=a.async,a=a.src,typeof a=="string"&&t&&typeof t!="function"&&typeof t!="symbol"?(t=El(a),a=Pa(n).hoistableScripts,l=a.get(t),l||(l={type:"script",instance:null,count:0,state:null},a.set(t,l)),l):{type:"void",instance:null,count:0,state:null};default:throw Error(x(444,e))}}function vl(e){return'href="'+Je(e)+'"'}function Mn(e){return'link[rel="stylesheet"]['+e+"]"}function Vm(e){return P({},e,{"data-precedence":e.precedence,precedence:null})}function og(e,t,a,l){e.querySelector('link[rel="preload"][as="style"]['+t+"]")?l.loading=1:(t=e.createElement("link"),l.preload=t,t.addEventListener("load",function(){return l.loading|=1}),t.addEventListener("error",function(){return l.loading|=2}),je(t,"link",a),ge(t),e.head.appendChild(t))}function El(e){return'[src="'+Je(e)+'"]'}function On(e){return"script[async]"+e}function Do(e,t,a){if(t.count++,t.instance===null)switch(t.type){case"style":var l=e.querySelector('style[data-href~="'+Je(a.href)+'"]');if(l)return t.instance=l,ge(l),l;var n=P({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return l=(e.ownerDocument||e).createElement("style"),ge(l),je(l,"style",n),di(l,a.precedence,e),t.instance=l;case"stylesheet":n=vl(a.href);var i=e.querySelector(Mn(n));if(i)return t.state.loading|=4,t.instance=i,ge(i),i;l=Vm(a),(n=Pe.get(n))&&er(l,n),i=(e.ownerDocument||e).createElement("link"),ge(i);var u=i;return u._p=new Promise(function(s,r){u.onload=s,u.onerror=r}),je(i,"link",l),t.state.loading|=4,di(i,a.precedence,e),t.instance=i;case"script":return i=El(a.src),(n=e.querySelector(On(i)))?(t.instance=n,ge(n),n):(l=a,(n=Pe.get(i))&&(l=P({},a),tr(l,n)),e=e.ownerDocument||e,n=e.createElement("script"),ge(n),je(n,"link",l),e.head.appendChild(n),t.instance=n);case"void":return null;default:throw Error(x(443,t.type))}else t.type==="stylesheet"&&!(t.state.loading&4)&&(l=t.instance,t.state.loading|=4,di(l,a.precedence,e));return t.instance}function di(e,t,a){for(var l=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),n=l.length?l[l.length-1]:null,i=n,u=0;u<l.length;u++){var s=l[u];if(s.dataset.precedence===t)i=s;else if(i!==n)break}i?i.parentNode.insertBefore(e,i.nextSibling):(t=a.nodeType===9?a.head:a,t.insertBefore(e,t.firstChild))}function er(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.title==null&&(e.title=t.title)}function tr(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.integrity==null&&(e.integrity=t.integrity)}var mi=null;function Uo(e,t,a){if(mi===null){var l=new Map,n=mi=new Map;n.set(a,l)}else n=mi,l=n.get(a),l||(l=new Map,n.set(a,l));if(l.has(e))return l;for(l.set(e,null),a=a.getElementsByTagName(e),n=0;n<a.length;n++){var i=a[n];if(!(i[zn]||i[be]||e==="link"&&i.getAttribute("rel")==="stylesheet")&&i.namespaceURI!=="http://www.w3.org/2000/svg"){var u=i.getAttribute(t)||"";u=e+u;var s=l.get(u);s?s.push(i):l.set(u,[i])}}return l}function wo(e,t,a){e=e.ownerDocument||e,e.head.insertBefore(a,t==="title"?e.querySelector("head > title"):null)}function fg(e,t,a){if(a===1||t.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof t.precedence!="string"||typeof t.href!="string"||t.href==="")break;return!0;case"link":if(typeof t.rel!="string"||typeof t.href!="string"||t.href===""||t.onLoad||t.onError)break;switch(t.rel){case"stylesheet":return e=t.disabled,typeof t.precedence=="string"&&e==null;default:return!0}case"script":if(t.async&&typeof t.async!="function"&&typeof t.async!="symbol"&&!t.onLoad&&!t.onError&&t.src&&typeof t.src=="string")return!0}return!1}function km(e){return!(e.type==="stylesheet"&&!(e.state.loading&3))}function dg(e,t,a,l){if(a.type==="stylesheet"&&(typeof l.media!="string"||matchMedia(l.media).matches!==!1)&&!(a.state.loading&4)){if(a.instance===null){var n=vl(l.href),i=t.querySelector(Mn(n));if(i){t=i._p,t!==null&&typeof t=="object"&&typeof t.then=="function"&&(e.count++,e=Gi.bind(e),t.then(e,e)),a.state.loading|=4,a.instance=i,ge(i);return}i=t.ownerDocument||t,l=Vm(l),(n=Pe.get(n))&&er(l,n),i=i.createElement("link"),ge(i);var u=i;u._p=new Promise(function(s,r){u.onload=s,u.onerror=r}),je(i,"link",l),a.instance=i}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(a,t),(t=a.state.preload)&&!(a.state.loading&3)&&(e.count++,a=Gi.bind(e),t.addEventListener("load",a),t.addEventListener("error",a))}}var tc=0;function mg(e,t){return e.stylesheets&&e.count===0&&hi(e,e.stylesheets),0<e.count||0<e.imgCount?function(a){var l=setTimeout(function(){if(e.stylesheets&&hi(e,e.stylesheets),e.unsuspend){var i=e.unsuspend;e.unsuspend=null,i()}},6e4+t);0<e.imgBytes&&tc===0&&(tc=62500*Kv());var n=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&hi(e,e.stylesheets),e.unsuspend)){var i=e.unsuspend;e.unsuspend=null,i()}},(e.imgBytes>tc?50:800)+t);return e.unsuspend=a,function(){e.unsuspend=null,clearTimeout(l),clearTimeout(n)}}:null}function Gi(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)hi(this,this.stylesheets);else if(this.unsuspend){var e=this.unsuspend;this.unsuspend=null,e()}}}var Xi=null;function hi(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,Xi=new Map,t.forEach(hg,e),Xi=null,Gi.call(e))}function hg(e,t){if(!(t.state.loading&4)){var a=Xi.get(e);if(a)var l=a.get(null);else{a=new Map,Xi.set(e,a);for(var n=e.querySelectorAll("link[data-precedence],style[data-precedence]"),i=0;i<n.length;i++){var u=n[i];(u.nodeName==="LINK"||u.getAttribute("media")!=="not all")&&(a.set(u.dataset.precedence,u),l=u)}l&&a.set(null,l)}n=t.instance,u=n.getAttribute("data-precedence"),i=a.get(u)||l,i===l&&a.set(null,n),a.set(u,n),this.count++,l=Gi.bind(this),n.addEventListener("load",l),n.addEventListener("error",l),i?i.parentNode.insertBefore(n,i.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(n,e.firstChild)),t.state.loading|=4}}var hn={$$typeof:St,Provider:null,Consumer:null,_currentValue:ya,_currentValue2:ya,_threadCount:0};function vg(e,t,a,l,n,i,u,s,r){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=zu(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=zu(0),this.hiddenUpdates=zu(null),this.identifierPrefix=l,this.onUncaughtError=n,this.onCaughtError=i,this.onRecoverableError=u,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=r,this.incompleteTransitions=new Map}function Km(e,t,a,l,n,i,u,s,r,f,m,h){return e=new vg(e,t,a,u,r,f,m,h,s),t=1,i===!0&&(t|=24),i=He(3,null,null,t),e.current=i,i.stateNode=e,t=Ts(),t.refCount++,e.pooledCache=t,t.refCount++,i.memoizedState={element:l,isDehydrated:a,cache:t},Ms(i),e}function Jm(e){return e?(e=$a,e):$a}function $m(e,t,a,l,n,i){n=Jm(n),l.context===null?l.context=n:l.pendingContext=n,l=Ft(t),l.payload={element:a},i=i===void 0?null:i,i!==null&&(l.callback=i),a=It(e,l,t),a!==null&&(Oe(a,e,t),Kl(a,e,t))}function Ro(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var a=e.retryLane;e.retryLane=a!==0&&a<t?a:t}}function ar(e,t){Ro(e,t),(e=e.alternate)&&Ro(e,t)}function Wm(e){if(e.tag===13||e.tag===31){var t=Oa(e,67108864);t!==null&&Oe(t,e,67108864),ar(e,67108864)}}function Ho(e){if(e.tag===13||e.tag===31){var t=Ge();t=ms(t);var a=Oa(e,t);a!==null&&Oe(a,e,t),ar(e,t)}}var Qi=!0;function gg(e,t,a,l){var n=M.T;M.T=null;var i=Q.p;try{Q.p=2,lr(e,t,a,l)}finally{Q.p=i,M.T=n}}function pg(e,t,a,l){var n=M.T;M.T=null;var i=Q.p;try{Q.p=8,lr(e,t,a,l)}finally{Q.p=i,M.T=n}}function lr(e,t,a,l){if(Qi){var n=Ic(l);if(n===null)Pu(e,t,l,Zi,a),Bo(e,l);else if(bg(n,e,t,a,l))l.stopPropagation();else if(Bo(e,l),t&4&&-1<yg.indexOf(e)){for(;n!==null;){var i=xl(n);if(i!==null)switch(i.tag){case 3:if(i=i.stateNode,i.current.memoizedState.isDehydrated){var u=ha(i.pendingLanes);if(u!==0){var s=i;for(s.pendingLanes|=2,s.entangledLanes|=2;u;){var r=1<<31-Ye(u);s.entanglements[1]|=r,u&=~r}ft(i),!(X&6)&&(Ui=qe()+500,_n(0))}}break;case 31:case 13:s=Oa(i,2),s!==null&&Oe(s,i,2),su(),ar(i,2)}if(i=Ic(l),i===null&&Pu(e,t,l,Zi,a),i===n)break;n=i}n!==null&&l.stopPropagation()}else Pu(e,t,l,null,a)}}function Ic(e){return e=ps(e),nr(e)}var Zi=null;function nr(e){if(Zi=null,e=Qa(e),e!==null){var t=xn(e);if(t===null)e=null;else{var a=t.tag;if(a===13){if(e=gf(t),e!==null)return e;e=null}else if(a===31){if(e=pf(t),e!==null)return e;e=null}else if(a===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return Zi=e,null}function Fm(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(l0()){case Sf:return 2;case jf:return 8;case bi:case n0:return 32;case Nf:return 268435456;default:return 32}default:return 32}}var Pc=!1,ta=null,aa=null,la=null,vn=new Map,gn=new Map,Xt=[],yg="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Bo(e,t){switch(e){case"focusin":case"focusout":ta=null;break;case"dragenter":case"dragleave":aa=null;break;case"mouseover":case"mouseout":la=null;break;case"pointerover":case"pointerout":vn.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":gn.delete(t.pointerId)}}function Hl(e,t,a,l,n,i){return e===null||e.nativeEvent!==i?(e={blockedOn:t,domEventName:a,eventSystemFlags:l,nativeEvent:i,targetContainers:[n]},t!==null&&(t=xl(t),t!==null&&Wm(t)),e):(e.eventSystemFlags|=l,t=e.targetContainers,n!==null&&t.indexOf(n)===-1&&t.push(n),e)}function bg(e,t,a,l,n){switch(t){case"focusin":return ta=Hl(ta,e,t,a,l,n),!0;case"dragenter":return aa=Hl(aa,e,t,a,l,n),!0;case"mouseover":return la=Hl(la,e,t,a,l,n),!0;case"pointerover":var i=n.pointerId;return vn.set(i,Hl(vn.get(i)||null,e,t,a,l,n)),!0;case"gotpointercapture":return i=n.pointerId,gn.set(i,Hl(gn.get(i)||null,e,t,a,l,n)),!0}return!1}function Im(e){var t=Qa(e.target);if(t!==null){var a=xn(t);if(a!==null){if(t=a.tag,t===13){if(t=gf(a),t!==null){e.blockedOn=t,xr(e.priority,function(){Ho(a)});return}}else if(t===31){if(t=pf(a),t!==null){e.blockedOn=t,xr(e.priority,function(){Ho(a)});return}}else if(t===3&&a.stateNode.current.memoizedState.isDehydrated){e.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}e.blockedOn=null}function vi(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var a=Ic(e.nativeEvent);if(a===null){a=e.nativeEvent;var l=new a.constructor(a.type,a);pc=l,a.target.dispatchEvent(l),pc=null}else return t=xl(a),t!==null&&Wm(t),e.blockedOn=a,!1;t.shift()}return!0}function qo(e,t,a){vi(e)&&a.delete(t)}function xg(){Pc=!1,ta!==null&&vi(ta)&&(ta=null),aa!==null&&vi(aa)&&(aa=null),la!==null&&vi(la)&&(la=null),vn.forEach(qo),gn.forEach(qo)}function Jn(e,t){e.blockedOn===t&&(e.blockedOn=null,Pc||(Pc=!0,me.unstable_scheduleCallback(me.unstable_NormalPriority,xg)))}var $n=null;function Lo(e){$n!==e&&($n=e,me.unstable_scheduleCallback(me.unstable_NormalPriority,function(){$n===e&&($n=null);for(var t=0;t<e.length;t+=3){var a=e[t],l=e[t+1],n=e[t+2];if(typeof l!="function"){if(nr(l||a)===null)continue;break}var i=xl(a);i!==null&&(e.splice(t,3),t-=3,Uc(i,{pending:!0,data:n,method:a.method,action:l},l,n))}}))}function gl(e){function t(r){return Jn(r,e)}ta!==null&&Jn(ta,e),aa!==null&&Jn(aa,e),la!==null&&Jn(la,e),vn.forEach(t),gn.forEach(t);for(var a=0;a<Xt.length;a++){var l=Xt[a];l.blockedOn===e&&(l.blockedOn=null)}for(;0<Xt.length&&(a=Xt[0],a.blockedOn===null);)Im(a),a.blockedOn===null&&Xt.shift();if(a=(e.ownerDocument||e).$$reactFormReplay,a!=null)for(l=0;l<a.length;l+=3){var n=a[l],i=a[l+1],u=n[De]||null;if(typeof i=="function")u||Lo(a);else if(u){var s=null;if(i&&i.hasAttribute("formAction")){if(n=i,u=i[De]||null)s=u.formAction;else if(nr(n)!==null)continue}else s=u.action;typeof s=="function"?a[l+1]=s:(a.splice(l,3),l-=3),Lo(a)}}}function Pm(){function e(i){i.canIntercept&&i.info==="react-transition"&&i.intercept({handler:function(){return new Promise(function(u){return n=u})},focusReset:"manual",scroll:"manual"})}function t(){n!==null&&(n(),n=null),l||setTimeout(a,20)}function a(){if(!l&&!navigation.transition){var i=navigation.currentEntry;i&&i.url!=null&&navigation.navigate(i.url,{state:i.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var l=!1,n=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",t),navigation.addEventListener("navigateerror",t),setTimeout(a,100),function(){l=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",t),navigation.removeEventListener("navigateerror",t),n!==null&&(n(),n=null)}}}function ir(e){this._internalRoot=e}fu.prototype.render=ir.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(x(409));var a=t.current,l=Ge();$m(a,l,e,t,null,null)};fu.prototype.unmount=ir.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;$m(e.current,2,null,e,null,null),su(),t[bl]=null}};function fu(e){this._internalRoot=e}fu.prototype.unstable_scheduleHydration=function(e){if(e){var t=Cf();e={blockedOn:null,target:e,priority:t};for(var a=0;a<Xt.length&&t!==0&&t<Xt[a].priority;a++);Xt.splice(a,0,e),a===0&&Im(e)}};var Yo=hf.version;if(Yo!=="19.2.7")throw Error(x(527,Yo,"19.2.7"));Q.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(x(188)):(e=Object.keys(e).join(","),Error(x(268,e)));return e=Wh(t),e=e!==null?yf(e):null,e=e===null?null:e.stateNode,e};var Sg={bundleType:0,version:"19.2.7",rendererPackageName:"react-dom",currentDispatcherRef:M,reconcilerVersion:"19.2.7"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Wn=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Wn.isDisabled&&Wn.supportsFiber)try{Sn=Wn.inject(Sg),Le=Wn}catch{}}Ji.createRoot=function(e,t){if(!vf(e))throw Error(x(299));var a=!1,l="",n=Zd,i=Vd,u=kd;return t!=null&&(t.unstable_strictMode===!0&&(a=!0),t.identifierPrefix!==void 0&&(l=t.identifierPrefix),t.onUncaughtError!==void 0&&(n=t.onUncaughtError),t.onCaughtError!==void 0&&(i=t.onCaughtError),t.onRecoverableError!==void 0&&(u=t.onRecoverableError)),t=Km(e,1,!1,null,null,a,l,null,n,i,u,Pm),e[bl]=t.current,Ps(e),new ir(t)};Ji.hydrateRoot=function(e,t,a){if(!vf(e))throw Error(x(299));var l=!1,n="",i=Zd,u=Vd,s=kd,r=null;return a!=null&&(a.unstable_strictMode===!0&&(l=!0),a.identifierPrefix!==void 0&&(n=a.identifierPrefix),a.onUncaughtError!==void 0&&(i=a.onUncaughtError),a.onCaughtError!==void 0&&(u=a.onCaughtError),a.onRecoverableError!==void 0&&(s=a.onRecoverableError),a.formState!==void 0&&(r=a.formState)),t=Km(e,1,!0,t,a??null,l,n,r,i,u,s,Pm),t.context=Jm(null),a=t.current,l=Ge(),l=ms(l),n=Ft(l),n.callback=null,It(a,n,l),a=l,t.current.lanes=a,Nn(t,a),ft(t),e[bl]=t.current,Ps(e),new fu(t)};Ji.version="19.2.7";function eh(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(eh)}catch(e){console.error(e)}}eh(),sf.exports=Ji;var jg=sf.exports;const Ng=Wo(jg);/**
 * @remix-run/router v1.23.3
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */function pn(){return pn=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var a=arguments[t];for(var l in a)({}).hasOwnProperty.call(a,l)&&(e[l]=a[l])}return e},pn.apply(null,arguments)}var Jt;(function(e){e.Pop="POP",e.Push="PUSH",e.Replace="REPLACE"})(Jt||(Jt={}));const Go="popstate";function zg(e){e===void 0&&(e={});function t(l,n){let{pathname:i,search:u,hash:s}=l.location;return es("",{pathname:i,search:u,hash:s},n.state&&n.state.usr||null,n.state&&n.state.key||"default")}function a(l,n){return typeof n=="string"?n:Vi(n)}return Ag(t,a,null,e)}function te(e,t){if(e===!1||e===null||typeof e>"u")throw new Error(t)}function ur(e,t){if(!e){typeof console<"u"&&console.warn(t);try{throw new Error(t)}catch{}}}function Eg(){return Math.random().toString(36).substr(2,8)}function Xo(e,t){return{usr:e.state,key:e.key,idx:t}}function es(e,t,a,l){return a===void 0&&(a=null),pn({pathname:typeof e=="string"?e:e.pathname,search:"",hash:""},typeof t=="string"?Al(t):t,{state:a,key:t&&t.key||l||Eg()})}function Vi(e){let{pathname:t="/",search:a="",hash:l=""}=e;return a&&a!=="?"&&(t+=a.charAt(0)==="?"?a:"?"+a),l&&l!=="#"&&(t+=l.charAt(0)==="#"?l:"#"+l),t}function Al(e){let t={};if(e){let a=e.indexOf("#");a>=0&&(t.hash=e.substr(a),e=e.substr(0,a));let l=e.indexOf("?");l>=0&&(t.search=e.substr(l),e=e.substr(0,l)),e&&(t.pathname=e)}return t}function Ag(e,t,a,l){l===void 0&&(l={});let{window:n=document.defaultView,v5Compat:i=!1}=l,u=n.history,s=Jt.Pop,r=null,f=m();f==null&&(f=0,u.replaceState(pn({},u.state,{idx:f}),""));function m(){return(u.state||{idx:null}).idx}function h(){s=Jt.Pop;let N=m(),d=N==null?null:N-f;f=N,r&&r({action:s,location:j.location,delta:d})}function v(N,d){s=Jt.Push;let o=es(j.location,N,d);f=m()+1;let g=Xo(o,f),y=j.createHref(o);try{u.pushState(g,"",y)}catch(z){if(z instanceof DOMException&&z.name==="DataCloneError")throw z;n.location.assign(y)}i&&r&&r({action:s,location:j.location,delta:1})}function p(N,d){s=Jt.Replace;let o=es(j.location,N,d);f=m();let g=Xo(o,f),y=j.createHref(o);u.replaceState(g,"",y),i&&r&&r({action:s,location:j.location,delta:0})}function b(N){let d=n.location.origin!=="null"?n.location.origin:n.location.href,o=typeof N=="string"?N:Vi(N);return o=o.replace(/ $/,"%20"),te(d,"No window.location.(origin|href) available to create URL for href: "+o),new URL(o,d)}let j={get action(){return s},get location(){return e(n,u)},listen(N){if(r)throw new Error("A history only accepts one active listener");return n.addEventListener(Go,h),r=N,()=>{n.removeEventListener(Go,h),r=null}},createHref(N){return t(n,N)},createURL:b,encodeLocation(N){let d=b(N);return{pathname:d.pathname,search:d.search,hash:d.hash}},push:v,replace:p,go(N){return u.go(N)}};return j}var Qo;(function(e){e.data="data",e.deferred="deferred",e.redirect="redirect",e.error="error"})(Qo||(Qo={}));function Tg(e,t,a){return a===void 0&&(a="/"),Cg(e,t,a)}function Cg(e,t,a,l){let n=typeof t=="string"?Al(t):t,i=pl(n.pathname||"/",a);if(i==null)return null;let u=th(e);_g(u);let s=null,r=Yg(i);for(let f=0;s==null&&f<u.length;++f)s=qg(u[f],r);return s}function th(e,t,a,l){t===void 0&&(t=[]),a===void 0&&(a=[]),l===void 0&&(l="");let n=(i,u,s)=>{let r={relativePath:s===void 0?i.path||"":s,caseSensitive:i.caseSensitive===!0,childrenIndex:u,route:i};r.relativePath.startsWith("/")&&(te(r.relativePath.startsWith(l),'Absolute route path "'+r.relativePath+'" nested under path '+('"'+l+'" is not valid. An absolute child route path ')+"must start with the combined path of all its parent routes."),r.relativePath=r.relativePath.slice(l.length));let f=na([l,r.relativePath]),m=a.concat(r);i.children&&i.children.length>0&&(te(i.index!==!0,"Index routes must not have child routes. Please remove "+('all child routes from route path "'+f+'".')),th(i.children,t,m,f)),!(i.path==null&&!i.index)&&t.push({path:f,score:Hg(f,i.index),routesMeta:m})};return e.forEach((i,u)=>{var s;if(i.path===""||!((s=i.path)!=null&&s.includes("?")))n(i,u);else for(let r of ah(i.path))n(i,u,r)}),t}function ah(e){let t=e.split("/");if(t.length===0)return[];let[a,...l]=t,n=a.endsWith("?"),i=a.replace(/\?$/,"");if(l.length===0)return n?[i,""]:[i];let u=ah(l.join("/")),s=[];return s.push(...u.map(r=>r===""?i:[i,r].join("/"))),n&&s.push(...u),s.map(r=>e.startsWith("/")&&r===""?"/":r)}function _g(e){e.sort((t,a)=>t.score!==a.score?a.score-t.score:Bg(t.routesMeta.map(l=>l.childrenIndex),a.routesMeta.map(l=>l.childrenIndex)))}const Mg=/^:[\w-]+$/,Og=3,Dg=2,Ug=1,wg=10,Rg=-2,Zo=e=>e==="*";function Hg(e,t){let a=e.split("/"),l=a.length;return a.some(Zo)&&(l+=Rg),t&&(l+=Dg),a.filter(n=>!Zo(n)).reduce((n,i)=>n+(Mg.test(i)?Og:i===""?Ug:wg),l)}function Bg(e,t){return e.length===t.length&&e.slice(0,-1).every((l,n)=>l===t[n])?e[e.length-1]-t[t.length-1]:0}function qg(e,t,a){let{routesMeta:l}=e,n={},i="/",u=[];for(let s=0;s<l.length;++s){let r=l[s],f=s===l.length-1,m=i==="/"?t:t.slice(i.length)||"/",h=ts({path:r.relativePath,caseSensitive:r.caseSensitive,end:f},m),v=r.route;if(!h)return null;Object.assign(n,h.params),u.push({params:n,pathname:na([i,h.pathname]),pathnameBase:Vg(na([i,h.pathnameBase])),route:v}),h.pathnameBase!=="/"&&(i=na([i,h.pathnameBase]))}return u}function ts(e,t){typeof e=="string"&&(e={path:e,caseSensitive:!1,end:!0});let[a,l]=Lg(e.path,e.caseSensitive,e.end),n=t.match(a);if(!n)return null;let i=n[0],u=i.replace(/(.)\/+$/,"$1"),s=n.slice(1);return{params:l.reduce((f,m,h)=>{let{paramName:v,isOptional:p}=m;if(v==="*"){let j=s[h]||"";u=i.slice(0,i.length-j.length).replace(/(.)\/+$/,"$1")}const b=s[h];return p&&!b?f[v]=void 0:f[v]=(b||"").replace(/%2F/g,"/"),f},{}),pathname:i,pathnameBase:u,pattern:e}}function Lg(e,t,a){t===void 0&&(t=!1),a===void 0&&(a=!0),ur(e==="*"||!e.endsWith("*")||e.endsWith("/*"),'Route path "'+e+'" will be treated as if it were '+('"'+e.replace(/\*$/,"/*")+'" because the `*` character must ')+"always follow a `/` in the pattern. To get rid of this warning, "+('please change the route path to "'+e.replace(/\*$/,"/*")+'".'));let l=[],n="^"+e.replace(/\/*\*?$/,"").replace(/^\/*/,"/").replace(/[\\.*+^${}|()[\]]/g,"\\$&").replace(/\/:([\w-]+)(\?)?/g,(u,s,r)=>(l.push({paramName:s,isOptional:r!=null}),r?"/?([^\\/]+)?":"/([^\\/]+)"));return e.endsWith("*")?(l.push({paramName:"*"}),n+=e==="*"||e==="/*"?"(.*)$":"(?:\\/(.+)|\\/*)$"):a?n+="\\/*$":e!==""&&e!=="/"&&(n+="(?:(?=\\/|$))"),[new RegExp(n,t?void 0:"i"),l]}function Yg(e){try{return e.split("/").map(t=>decodeURIComponent(t).replace(/\//g,"%2F")).join("/")}catch(t){return ur(!1,'The URL path "'+e+'" could not be decoded because it is is a malformed URL segment. This is probably due to a bad percent '+("encoding ("+t+").")),e}}function pl(e,t){if(t==="/")return e;if(!e.toLowerCase().startsWith(t.toLowerCase()))return null;let a=t.endsWith("/")?t.length-1:t.length,l=e.charAt(a);return l&&l!=="/"?null:e.slice(a)||"/"}const Gg=/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,Xg=e=>Gg.test(e);function Qg(e,t){t===void 0&&(t="/");let{pathname:a,search:l="",hash:n=""}=typeof e=="string"?Al(e):e,i;if(a)if(Xg(a))i=a;else{if(a.includes("//")){let u=a;a=lh(a),ur(!1,"Pathnames cannot have embedded double slashes - normalizing "+(u+" -> "+a))}a.startsWith("/")?i=Vo(a.substring(1),"/"):i=Vo(a,t)}else i=t;return{pathname:i,search:kg(l),hash:Kg(n)}}function Vo(e,t){let a=t.replace(/\/+$/,"").split("/");return e.split("/").forEach(n=>{n===".."?a.length>1&&a.pop():n!=="."&&a.push(n)}),a.length>1?a.join("/"):"/"}function ac(e,t,a,l){return"Cannot include a '"+e+"' character in a manually specified "+("`to."+t+"` field ["+JSON.stringify(l)+"].  Please separate it out to the ")+("`to."+a+"` field. Alternatively you may provide the full path as ")+'a string in <Link to="..."> and the router will parse it for you.'}function Zg(e){return e.filter((t,a)=>a===0||t.route.path&&t.route.path.length>0)}function cr(e,t){let a=Zg(e);return t?a.map((l,n)=>n===a.length-1?l.pathname:l.pathnameBase):a.map(l=>l.pathnameBase)}function sr(e,t,a,l){l===void 0&&(l=!1);let n;typeof e=="string"?n=Al(e):(n=pn({},e),te(!n.pathname||!n.pathname.includes("?"),ac("?","pathname","search",n)),te(!n.pathname||!n.pathname.includes("#"),ac("#","pathname","hash",n)),te(!n.search||!n.search.includes("#"),ac("#","search","hash",n)));let i=e===""||n.pathname==="",u=i?"/":n.pathname,s;if(u==null)s=a;else{let h=t.length-1;if(!l&&u.startsWith("..")){let v=u.split("/");for(;v[0]==="..";)v.shift(),h-=1;n.pathname=v.join("/")}s=h>=0?t[h]:"/"}let r=Qg(n,s),f=u&&u!=="/"&&u.endsWith("/"),m=(i||u===".")&&a.endsWith("/");return!r.pathname.endsWith("/")&&(f||m)&&(r.pathname+="/"),r}const lh=e=>e.replace(/\/\/+/g,"/"),na=e=>lh(e.join("/")),Vg=e=>e.replace(/\/+$/,"").replace(/^\/*/,"/"),kg=e=>!e||e==="?"?"":e.startsWith("?")?e:"?"+e,Kg=e=>!e||e==="#"?"":e.startsWith("#")?e:"#"+e;function Jg(e){return e!=null&&typeof e.status=="number"&&typeof e.statusText=="string"&&typeof e.internal=="boolean"&&"data"in e}const nh=["post","put","patch","delete"];new Set(nh);const $g=["get",...nh];new Set($g);/**
 * React Router v6.30.4
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */function yn(){return yn=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var a=arguments[t];for(var l in a)({}).hasOwnProperty.call(a,l)&&(e[l]=a[l])}return e},yn.apply(null,arguments)}const du=S.createContext(null),ih=S.createContext(null),wt=S.createContext(null),mu=S.createContext(null),Rt=S.createContext({outlet:null,matches:[],isDataRoute:!1}),uh=S.createContext(null);function Wg(e,t){let{relative:a}=t===void 0?{}:t;Tl()||te(!1);let{basename:l,navigator:n}=S.useContext(wt),{hash:i,pathname:u,search:s}=hu(e,{relative:a}),r=u;return l!=="/"&&(r=u==="/"?l:na([l,u])),n.createHref({pathname:r,search:s,hash:i})}function Tl(){return S.useContext(mu)!=null}function Ua(){return Tl()||te(!1),S.useContext(mu).location}function ch(e){S.useContext(wt).static||S.useLayoutEffect(e)}function Cl(){let{isDataRoute:e}=S.useContext(Rt);return e?op():Fg()}function Fg(){Tl()||te(!1);let e=S.useContext(du),{basename:t,future:a,navigator:l}=S.useContext(wt),{matches:n}=S.useContext(Rt),{pathname:i}=Ua(),u=JSON.stringify(cr(n,a.v7_relativeSplatPath)),s=S.useRef(!1);return ch(()=>{s.current=!0}),S.useCallback(function(f,m){if(m===void 0&&(m={}),!s.current)return;if(typeof f=="number"){l.go(f);return}let h=sr(f,JSON.parse(u),i,m.relative==="path");e==null&&t!=="/"&&(h.pathname=h.pathname==="/"?t:na([t,h.pathname])),(m.replace?l.replace:l.push)(h,m.state,m)},[t,l,u,i,e])}function Ig(){let{matches:e}=S.useContext(Rt),t=e[e.length-1];return t?t.params:{}}function hu(e,t){let{relative:a}=t===void 0?{}:t,{future:l}=S.useContext(wt),{matches:n}=S.useContext(Rt),{pathname:i}=Ua(),u=JSON.stringify(cr(n,l.v7_relativeSplatPath));return S.useMemo(()=>sr(e,JSON.parse(u),i,a==="path"),[e,u,i,a])}function Pg(e,t){return ep(e,t)}function ep(e,t,a,l){Tl()||te(!1);let{navigator:n}=S.useContext(wt),{matches:i}=S.useContext(Rt),u=i[i.length-1],s=u?u.params:{};u&&u.pathname;let r=u?u.pathnameBase:"/";u&&u.route;let f=Ua(),m;if(t){var h;let N=typeof t=="string"?Al(t):t;r==="/"||(h=N.pathname)!=null&&h.startsWith(r)||te(!1),m=N}else m=f;let v=m.pathname||"/",p=v;if(r!=="/"){let N=r.replace(/^\//,"").split("/");p="/"+v.replace(/^\//,"").split("/").slice(N.length).join("/")}let b=Tg(e,{pathname:p}),j=ip(b&&b.map(N=>Object.assign({},N,{params:Object.assign({},s,N.params),pathname:na([r,n.encodeLocation?n.encodeLocation(N.pathname).pathname:N.pathname]),pathnameBase:N.pathnameBase==="/"?r:na([r,n.encodeLocation?n.encodeLocation(N.pathnameBase).pathname:N.pathnameBase])})),i,a,l);return t&&j?S.createElement(mu.Provider,{value:{location:yn({pathname:"/",search:"",hash:"",state:null,key:"default"},m),navigationType:Jt.Pop}},j):j}function tp(){let e=rp(),t=Jg(e)?e.status+" "+e.statusText:e instanceof Error?e.message:JSON.stringify(e),a=e instanceof Error?e.stack:null,n={padding:"0.5rem",backgroundColor:"rgba(200,200,200, 0.5)"};return S.createElement(S.Fragment,null,S.createElement("h2",null,"Unexpected Application Error!"),S.createElement("h3",{style:{fontStyle:"italic"}},t),a?S.createElement("pre",{style:n},a):null,null)}const ap=S.createElement(tp,null);class lp extends S.Component{constructor(t){super(t),this.state={location:t.location,revalidation:t.revalidation,error:t.error}}static getDerivedStateFromError(t){return{error:t}}static getDerivedStateFromProps(t,a){return a.location!==t.location||a.revalidation!=="idle"&&t.revalidation==="idle"?{error:t.error,location:t.location,revalidation:t.revalidation}:{error:t.error!==void 0?t.error:a.error,location:a.location,revalidation:t.revalidation||a.revalidation}}componentDidCatch(t,a){console.error("React Router caught the following error during render",t,a)}render(){return this.state.error!==void 0?S.createElement(Rt.Provider,{value:this.props.routeContext},S.createElement(uh.Provider,{value:this.state.error,children:this.props.component})):this.props.children}}function np(e){let{routeContext:t,match:a,children:l}=e,n=S.useContext(du);return n&&n.static&&n.staticContext&&(a.route.errorElement||a.route.ErrorBoundary)&&(n.staticContext._deepestRenderedBoundaryId=a.route.id),S.createElement(Rt.Provider,{value:t},l)}function ip(e,t,a,l){var n;if(t===void 0&&(t=[]),a===void 0&&(a=null),l===void 0&&(l=null),e==null){var i;if(!a)return null;if(a.errors)e=a.matches;else if((i=l)!=null&&i.v7_partialHydration&&t.length===0&&!a.initialized&&a.matches.length>0)e=a.matches;else return null}let u=e,s=(n=a)==null?void 0:n.errors;if(s!=null){let m=u.findIndex(h=>h.route.id&&(s==null?void 0:s[h.route.id])!==void 0);m>=0||te(!1),u=u.slice(0,Math.min(u.length,m+1))}let r=!1,f=-1;if(a&&l&&l.v7_partialHydration)for(let m=0;m<u.length;m++){let h=u[m];if((h.route.HydrateFallback||h.route.hydrateFallbackElement)&&(f=m),h.route.id){let{loaderData:v,errors:p}=a,b=h.route.loader&&v[h.route.id]===void 0&&(!p||p[h.route.id]===void 0);if(h.route.lazy||b){r=!0,f>=0?u=u.slice(0,f+1):u=[u[0]];break}}}return u.reduceRight((m,h,v)=>{let p,b=!1,j=null,N=null;a&&(p=s&&h.route.id?s[h.route.id]:void 0,j=h.route.errorElement||ap,r&&(f<0&&v===0?(fp("route-fallback"),b=!0,N=null):f===v&&(b=!0,N=h.route.hydrateFallbackElement||null)));let d=t.concat(u.slice(0,v+1)),o=()=>{let g;return p?g=j:b?g=N:h.route.Component?g=S.createElement(h.route.Component,null):h.route.element?g=h.route.element:g=m,S.createElement(np,{match:h,routeContext:{outlet:m,matches:d,isDataRoute:a!=null},children:g})};return a&&(h.route.ErrorBoundary||h.route.errorElement||v===0)?S.createElement(lp,{location:a.location,revalidation:a.revalidation,component:j,error:p,children:o(),routeContext:{outlet:null,matches:d,isDataRoute:!0}}):o()},null)}var sh=function(e){return e.UseBlocker="useBlocker",e.UseRevalidator="useRevalidator",e.UseNavigateStable="useNavigate",e}(sh||{}),rh=function(e){return e.UseBlocker="useBlocker",e.UseLoaderData="useLoaderData",e.UseActionData="useActionData",e.UseRouteError="useRouteError",e.UseNavigation="useNavigation",e.UseRouteLoaderData="useRouteLoaderData",e.UseMatches="useMatches",e.UseRevalidator="useRevalidator",e.UseNavigateStable="useNavigate",e.UseRouteId="useRouteId",e}(rh||{});function up(e){let t=S.useContext(du);return t||te(!1),t}function cp(e){let t=S.useContext(ih);return t||te(!1),t}function sp(e){let t=S.useContext(Rt);return t||te(!1),t}function oh(e){let t=sp(),a=t.matches[t.matches.length-1];return a.route.id||te(!1),a.route.id}function rp(){var e;let t=S.useContext(uh),a=cp(),l=oh();return t!==void 0?t:(e=a.errors)==null?void 0:e[l]}function op(){let{router:e}=up(sh.UseNavigateStable),t=oh(rh.UseNavigateStable),a=S.useRef(!1);return ch(()=>{a.current=!0}),S.useCallback(function(n,i){i===void 0&&(i={}),a.current&&(typeof n=="number"?e.navigate(n):e.navigate(n,yn({fromRouteId:t},i)))},[e,t])}const ko={};function fp(e,t,a){ko[e]||(ko[e]=!0)}function dp(e,t){e==null||e.v7_startTransition,e==null||e.v7_relativeSplatPath}function as(e){let{to:t,replace:a,state:l,relative:n}=e;Tl()||te(!1);let{future:i,static:u}=S.useContext(wt),{matches:s}=S.useContext(Rt),{pathname:r}=Ua(),f=Cl(),m=sr(t,cr(s,i.v7_relativeSplatPath),r,n==="path"),h=JSON.stringify(m);return S.useEffect(()=>f(JSON.parse(h),{replace:a,state:l,relative:n}),[f,h,n,a,l]),null}function pa(e){te(!1)}function mp(e){let{basename:t="/",children:a=null,location:l,navigationType:n=Jt.Pop,navigator:i,static:u=!1,future:s}=e;Tl()&&te(!1);let r=t.replace(/^\/*/,"/"),f=S.useMemo(()=>({basename:r,navigator:i,static:u,future:yn({v7_relativeSplatPath:!1},s)}),[r,s,i,u]);typeof l=="string"&&(l=Al(l));let{pathname:m="/",search:h="",hash:v="",state:p=null,key:b="default"}=l,j=S.useMemo(()=>{let N=pl(m,r);return N==null?null:{location:{pathname:N,search:h,hash:v,state:p,key:b},navigationType:n}},[r,m,h,v,p,b,n]);return j==null?null:S.createElement(wt.Provider,{value:f},S.createElement(mu.Provider,{children:a,value:j}))}function hp(e){let{children:t,location:a}=e;return Pg(ls(t),a)}new Promise(()=>{});function ls(e,t){t===void 0&&(t=[]);let a=[];return S.Children.forEach(e,(l,n)=>{if(!S.isValidElement(l))return;let i=[...t,n];if(l.type===S.Fragment){a.push.apply(a,ls(l.props.children,i));return}l.type!==pa&&te(!1),!l.props.index||!l.props.children||te(!1);let u={id:l.props.id||i.join("-"),caseSensitive:l.props.caseSensitive,element:l.props.element,Component:l.props.Component,index:l.props.index,path:l.props.path,loader:l.props.loader,action:l.props.action,errorElement:l.props.errorElement,ErrorBoundary:l.props.ErrorBoundary,hasErrorBoundary:l.props.ErrorBoundary!=null||l.props.errorElement!=null,shouldRevalidate:l.props.shouldRevalidate,handle:l.props.handle,lazy:l.props.lazy};l.props.children&&(u.children=ls(l.props.children,i)),a.push(u)}),a}/**
 * React Router DOM v6.30.4
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */function ki(){return ki=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var a=arguments[t];for(var l in a)({}).hasOwnProperty.call(a,l)&&(e[l]=a[l])}return e},ki.apply(null,arguments)}function fh(e,t){if(e==null)return{};var a={};for(var l in e)if({}.hasOwnProperty.call(e,l)){if(t.indexOf(l)!==-1)continue;a[l]=e[l]}return a}function vp(e){return!!(e.metaKey||e.altKey||e.ctrlKey||e.shiftKey)}function gp(e,t){return e.button===0&&(!t||t==="_self")&&!vp(e)}const pp=["onClick","relative","reloadDocument","replace","state","target","to","preventScrollReset","viewTransition"],yp=["aria-current","caseSensitive","className","end","style","to","viewTransition","children"],bp="6";try{window.__reactRouterVersion=bp}catch{}const xp=S.createContext({isTransitioning:!1}),Sp="startTransition",Ko=Qh[Sp];function jp(e){let{basename:t,children:a,future:l,window:n}=e,i=S.useRef();i.current==null&&(i.current=zg({window:n,v5Compat:!0}));let u=i.current,[s,r]=S.useState({action:u.action,location:u.location}),{v7_startTransition:f}=l||{},m=S.useCallback(h=>{f&&Ko?Ko(()=>r(h)):r(h)},[r,f]);return S.useLayoutEffect(()=>u.listen(m),[u,m]),S.useEffect(()=>dp(l),[l]),S.createElement(mp,{basename:t,children:a,location:s.location,navigationType:s.action,navigator:u,future:l})}const Np=typeof window<"u"&&typeof window.document<"u"&&typeof window.document.createElement<"u",zp=/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,dh=S.forwardRef(function(t,a){let{onClick:l,relative:n,reloadDocument:i,replace:u,state:s,target:r,to:f,preventScrollReset:m,viewTransition:h}=t,v=fh(t,pp),{basename:p}=S.useContext(wt),b,j=!1;if(typeof f=="string"&&zp.test(f)&&(b=f,Np))try{let g=new URL(window.location.href),y=f.startsWith("//")?new URL(g.protocol+f):new URL(f),z=pl(y.pathname,p);y.origin===g.origin&&z!=null?f=z+y.search+y.hash:j=!0}catch{}let N=Wg(f,{relative:n}),d=Ap(f,{replace:u,state:s,target:r,preventScrollReset:m,relative:n,viewTransition:h});function o(g){l&&l(g),g.defaultPrevented||d(g)}return S.createElement("a",ki({},v,{href:b||N,onClick:j||i?l:o,ref:a,target:r}))}),lc=S.forwardRef(function(t,a){let{"aria-current":l="page",caseSensitive:n=!1,className:i="",end:u=!1,style:s,to:r,viewTransition:f,children:m}=t,h=fh(t,yp),v=hu(r,{relative:h.relative}),p=Ua(),b=S.useContext(ih),{navigator:j,basename:N}=S.useContext(wt),d=b!=null&&Tp(v)&&f===!0,o=j.encodeLocation?j.encodeLocation(v).pathname:v.pathname,g=p.pathname,y=b&&b.navigation&&b.navigation.location?b.navigation.location.pathname:null;n||(g=g.toLowerCase(),y=y?y.toLowerCase():null,o=o.toLowerCase()),y&&N&&(y=pl(y,N)||y);const z=o!=="/"&&o.endsWith("/")?o.length-1:o.length;let _=g===o||!u&&g.startsWith(o)&&g.charAt(z)==="/",E=y!=null&&(y===o||!u&&y.startsWith(o)&&y.charAt(o.length)==="/"),C={isActive:_,isPending:E,isTransitioning:d},O=_?l:void 0,D;typeof i=="function"?D=i(C):D=[i,_?"active":null,E?"pending":null,d?"transitioning":null].filter(Boolean).join(" ");let Ne=typeof s=="function"?s(C):s;return S.createElement(dh,ki({},h,{"aria-current":O,className:D,ref:a,style:Ne,to:r,viewTransition:f}),typeof m=="function"?m(C):m)});var ns;(function(e){e.UseScrollRestoration="useScrollRestoration",e.UseSubmit="useSubmit",e.UseSubmitFetcher="useSubmitFetcher",e.UseFetcher="useFetcher",e.useViewTransitionState="useViewTransitionState"})(ns||(ns={}));var Jo;(function(e){e.UseFetcher="useFetcher",e.UseFetchers="useFetchers",e.UseScrollRestoration="useScrollRestoration"})(Jo||(Jo={}));function Ep(e){let t=S.useContext(du);return t||te(!1),t}function Ap(e,t){let{target:a,replace:l,state:n,preventScrollReset:i,relative:u,viewTransition:s}=t===void 0?{}:t,r=Cl(),f=Ua(),m=hu(e,{relative:u});return S.useCallback(h=>{if(gp(h,a)){h.preventDefault();let v=l!==void 0?l:Vi(f)===Vi(m);r(e,{replace:v,state:n,preventScrollReset:i,relative:u,viewTransition:s})}},[f,r,m,l,n,a,e,i,u,s])}function Tp(e,t){t===void 0&&(t={});let a=S.useContext(xp);a==null&&te(!1);let{basename:l}=Ep(ns.useViewTransitionState),n=hu(e,{relative:t.relative});if(!a.isTransitioning)return!1;let i=pl(a.currentLocation.pathname,l)||a.currentLocation.pathname,u=pl(a.nextLocation.pathname,l)||a.nextLocation.pathname;return ts(n.pathname,u)!=null||ts(n.pathname,i)!=null}/**
 * @license lucide-react v0.363.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Cp={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.363.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _p=e=>e.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase();/**
 * @license lucide-react v0.363.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const G=(e,t)=>{const a=S.forwardRef(({color:l="currentColor",size:n=24,strokeWidth:i=2,absoluteStrokeWidth:u,className:s="",children:r,...f},m)=>S.createElement("svg",{ref:m,...Cp,width:n,height:n,stroke:l,strokeWidth:u?Number(i)*24/Number(n):i,className:["lucide",`lucide-${_p(e)}`,s].join(" "),...f},[...t.map(([h,v])=>S.createElement(h,v)),...Array.isArray(r)?r:[r]]));return a.displayName=`${e}`,a};/**
 * @license lucide-react v0.363.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Mp=G("Activity",[["path",{d:"M22 12h-4l-3 9L9 3l-3 9H2",key:"d5dnw9"}]]);/**
 * @license lucide-react v0.363.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mh=G("ArrowLeft",[["path",{d:"m12 19-7-7 7-7",key:"1l729n"}],["path",{d:"M19 12H5",key:"x3x0zl"}]]);/**
 * @license lucide-react v0.363.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Op=G("ArrowRight",[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]]);/**
 * @license lucide-react v0.363.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Dp=G("ArrowUpDown",[["path",{d:"m21 16-4 4-4-4",key:"f6ql7i"}],["path",{d:"M17 20V4",key:"1ejh1v"}],["path",{d:"m3 8 4-4 4 4",key:"11wl7u"}],["path",{d:"M7 4v16",key:"1glfcx"}]]);/**
 * @license lucide-react v0.363.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Fn=G("ArrowUpRight",[["path",{d:"M7 7h10v10",key:"1tivn9"}],["path",{d:"M7 17 17 7",key:"1vkiza"}]]);/**
 * @license lucide-react v0.363.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Up=G("Bell",[["path",{d:"M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9",key:"1qo2s2"}],["path",{d:"M10.3 21a1.94 1.94 0 0 0 3.4 0",key:"qgo35s"}]]);/**
 * @license lucide-react v0.363.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rr=G("Building2",[["path",{d:"M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z",key:"1b4qmf"}],["path",{d:"M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2",key:"i71pzd"}],["path",{d:"M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2",key:"10jefs"}],["path",{d:"M10 6h4",key:"1itunk"}],["path",{d:"M10 10h4",key:"tcdvrf"}],["path",{d:"M10 14h4",key:"kelpxr"}],["path",{d:"M10 18h4",key:"1ulq68"}]]);/**
 * @license lucide-react v0.363.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wp=G("Calendar",[["path",{d:"M8 2v4",key:"1cmpym"}],["path",{d:"M16 2v4",key:"4m81vk"}],["rect",{width:"18",height:"18",x:"3",y:"4",rx:"2",key:"1hopcy"}],["path",{d:"M3 10h18",key:"8toen8"}]]);/**
 * @license lucide-react v0.363.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hh=G("Check",[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]]);/**
 * @license lucide-react v0.363.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Rp=G("ChevronLeft",[["path",{d:"m15 18-6-6 6-6",key:"1wnfg3"}]]);/**
 * @license lucide-react v0.363.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Hp=G("ChevronRight",[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]]);/**
 * @license lucide-react v0.363.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vu=G("DollarSign",[["line",{x1:"12",x2:"12",y1:"2",y2:"22",key:"7eqyqh"}],["path",{d:"M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6",key:"1b0p4s"}]]);/**
 * @license lucide-react v0.363.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vh=G("FileText",[["path",{d:"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z",key:"1rqfz7"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"M10 9H8",key:"b1mrlr"}],["path",{d:"M16 13H8",key:"t4e002"}],["path",{d:"M16 17H8",key:"z1uh3a"}]]);/**
 * @license lucide-react v0.363.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Bp=G("Filter",[["polygon",{points:"22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3",key:"1yg77f"}]]);/**
 * @license lucide-react v0.363.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qp=G("Grid3x3",[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}],["path",{d:"M3 9h18",key:"1pudct"}],["path",{d:"M3 15h18",key:"5xshup"}],["path",{d:"M9 3v18",key:"fh3hqa"}],["path",{d:"M15 3v18",key:"14nvp0"}]]);/**
 * @license lucide-react v0.363.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gh=G("Layers",[["path",{d:"m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z",key:"8b97xw"}],["path",{d:"m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65",key:"dd6zsq"}],["path",{d:"m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65",key:"ep9fru"}]]);/**
 * @license lucide-react v0.363.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Lp=G("LayoutDashboard",[["rect",{width:"7",height:"9",x:"3",y:"3",rx:"1",key:"10lvy0"}],["rect",{width:"7",height:"5",x:"14",y:"3",rx:"1",key:"16une8"}],["rect",{width:"7",height:"9",x:"14",y:"12",rx:"1",key:"1hutg5"}],["rect",{width:"7",height:"5",x:"3",y:"16",rx:"1",key:"ldoo1y"}]]);/**
 * @license lucide-react v0.363.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Yp=G("List",[["line",{x1:"8",x2:"21",y1:"6",y2:"6",key:"7ey8pc"}],["line",{x1:"8",x2:"21",y1:"12",y2:"12",key:"rjfblc"}],["line",{x1:"8",x2:"21",y1:"18",y2:"18",key:"c3b1m8"}],["line",{x1:"3",x2:"3.01",y1:"6",y2:"6",key:"1g7gq3"}],["line",{x1:"3",x2:"3.01",y1:"12",y2:"12",key:"1pjlvk"}],["line",{x1:"3",x2:"3.01",y1:"18",y2:"18",key:"28t2mc"}]]);/**
 * @license lucide-react v0.363.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $o=G("Lock",[["rect",{width:"18",height:"11",x:"3",y:"11",rx:"2",ry:"2",key:"1w4ew1"}],["path",{d:"M7 11V7a5 5 0 0 1 10 0v4",key:"fwvmzm"}]]);/**
 * @license lucide-react v0.363.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Gp=G("LogOut",[["path",{d:"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4",key:"1uf3rs"}],["polyline",{points:"16 17 21 12 16 7",key:"1gabdz"}],["line",{x1:"21",x2:"9",y1:"12",y2:"12",key:"1uyos4"}]]);/**
 * @license lucide-react v0.363.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gu=G("Mail",[["rect",{width:"20",height:"16",x:"2",y:"4",rx:"2",key:"18n3k1"}],["path",{d:"m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7",key:"1ocrg3"}]]);/**
 * @license lucide-react v0.363.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xp=G("Menu",[["line",{x1:"4",x2:"20",y1:"12",y2:"12",key:"1e0a9i"}],["line",{x1:"4",x2:"20",y1:"6",y2:"6",key:"1owob3"}],["line",{x1:"4",x2:"20",y1:"18",y2:"18",key:"yk5zj1"}]]);/**
 * @license lucide-react v0.363.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Qp=G("Percent",[["line",{x1:"19",x2:"5",y1:"5",y2:"19",key:"1x9vlm"}],["circle",{cx:"6.5",cy:"6.5",r:"2.5",key:"4mh3h7"}],["circle",{cx:"17.5",cy:"17.5",r:"2.5",key:"1mdrzq"}]]);/**
 * @license lucide-react v0.363.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const or=G("Phone",[["path",{d:"M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z",key:"foiqr5"}]]);/**
 * @license lucide-react v0.363.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ph=G("Plus",[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"M12 5v14",key:"s699le"}]]);/**
 * @license lucide-react v0.363.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yh=G("Search",[["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}],["path",{d:"m21 21-4.3-4.3",key:"1qie3q"}]]);/**
 * @license lucide-react v0.363.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bh=G("SquarePen",[["path",{d:"M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7",key:"1m0v6g"}],["path",{d:"M18.375 2.625a2.121 2.121 0 1 1 3 3L12 15l-4 1 1-4Z",key:"1lpok0"}]]);/**
 * @license lucide-react v0.363.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Zp=G("Target",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["circle",{cx:"12",cy:"12",r:"6",key:"1vlfrh"}],["circle",{cx:"12",cy:"12",r:"2",key:"1c9p78"}]]);/**
 * @license lucide-react v0.363.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xh=G("Trash2",[["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6",key:"4alrt4"}],["path",{d:"M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2",key:"v07s0e"}],["line",{x1:"10",x2:"10",y1:"11",y2:"17",key:"1uufr5"}],["line",{x1:"14",x2:"14",y1:"11",y2:"17",key:"xtxkd"}]]);/**
 * @license lucide-react v0.363.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Vp=G("TriangleAlert",[["path",{d:"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",key:"wmoenq"}],["path",{d:"M12 9v4",key:"juzpu7"}],["path",{d:"M12 17h.01",key:"p32p05"}]]);/**
 * @license lucide-react v0.363.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Sh=G("UserCheck",[["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",key:"1yyitq"}],["circle",{cx:"9",cy:"7",r:"4",key:"nufk8"}],["polyline",{points:"16 11 18 13 22 9",key:"1pwet4"}]]);/**
 * @license lucide-react v0.363.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kp=G("UserPlus",[["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",key:"1yyitq"}],["circle",{cx:"9",cy:"7",r:"4",key:"nufk8"}],["line",{x1:"19",x2:"19",y1:"8",y2:"14",key:"1bvyxn"}],["line",{x1:"22",x2:"16",y1:"11",y2:"11",key:"1shjgl"}]]);/**
 * @license lucide-react v0.363.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bn=G("User",[["path",{d:"M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2",key:"975kel"}],["circle",{cx:"12",cy:"7",r:"4",key:"17ys0d"}]]);/**
 * @license lucide-react v0.363.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jh=G("Users",[["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",key:"1yyitq"}],["circle",{cx:"9",cy:"7",r:"4",key:"nufk8"}],["path",{d:"M22 21v-2a4 4 0 0 0-3-3.87",key:"kshegd"}],["path",{d:"M16 3.13a4 4 0 0 1 0 7.75",key:"1da9ce"}]]);/**
 * @license lucide-react v0.363.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Kp=G("X",[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]),Jp=({currentUser:e,onLogout:t,toggleSidebar:a})=>{var i;const[l,n]=S.useState(!1);return c.jsxs("nav",{className:"navbar-container glass-panel",children:[c.jsxs("div",{className:"navbar-left",children:[c.jsx("button",{className:"sidebar-toggle-btn",onClick:a,"aria-label":"Toggle Sidebar",children:c.jsx(Xp,{size:20})}),c.jsxs("div",{className:"navbar-search",children:[c.jsx(yh,{size:18,className:"search-icon"}),c.jsx("input",{type:"text",placeholder:"Quick search...",className:"search-input"})]})]}),c.jsxs("div",{className:"navbar-right",children:[c.jsxs("button",{className:"nav-icon-btn","aria-label":"Notifications",children:[c.jsx(Up,{size:20}),c.jsx("span",{className:"notification-badge"})]}),c.jsxs("div",{className:"user-profile-menu",children:[c.jsxs("button",{className:"profile-trigger",onClick:()=>n(!l),children:[c.jsx("div",{className:"avatar-circle",children:((i=e==null?void 0:e.username)==null?void 0:i.charAt(0).toUpperCase())||"A"}),c.jsx("span",{className:"profile-name",children:(e==null?void 0:e.username)||"User"})]}),l&&c.jsxs("div",{className:"profile-dropdown glass-panel",children:[c.jsxs("div",{className:"dropdown-header",children:[c.jsx("p",{className:"dropdown-username",children:e==null?void 0:e.username}),c.jsx("p",{className:"dropdown-email",children:e==null?void 0:e.email})]}),c.jsx("hr",{className:"dropdown-divider"}),c.jsxs("button",{className:"dropdown-item logout-btn",onClick:t,children:[c.jsx(Gp,{size:16}),c.jsx("span",{children:"Sign Out"})]})]})]})]}),c.jsx("style",{children:`
        .navbar-container {
          position: fixed;
          top: 0;
          right: 0;
          left: 0;
          height: var(--navbar-height);
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0 2rem;
          z-index: 100;
          border-radius: 0;
          border-bottom: 1px solid var(--glass-border);
          border-left: none;
          border-right: none;
          border-top: none;
          background: rgba(11, 15, 25, 0.7);
        }

        .navbar-left {
          display: flex;
          align-items: center;
          gap: 1.5rem;
        }

        .sidebar-toggle-btn {
          background: none;
          border: none;
          color: var(--text-secondary);
          cursor: pointer;
          display: none;
          align-items: center;
          justify-content: center;
          padding: 0.5rem;
          border-radius: 8px;
          transition: all var(--transition-fast);
        }

        .sidebar-toggle-btn:hover {
          background: var(--bg-tertiary);
          color: var(--text-primary);
        }

        @media (max-width: 1024px) {
          .sidebar-toggle-btn {
            display: flex;
          }
          .navbar-container {
            padding: 0 1rem;
          }
        }

        .navbar-search {
          display: flex;
          align-items: center;
          background: rgba(255, 255, 255, 0.04);
          border: 1px solid var(--glass-border);
          border-radius: 10px;
          padding: 0.4rem 0.8rem;
          width: 280px;
          transition: all var(--transition-fast);
        }

        .navbar-search:focus-within {
          background: rgba(255, 255, 255, 0.08);
          border-color: var(--accent-primary);
          box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.1);
        }

        .search-icon {
          color: var(--text-muted);
          margin-right: 0.5rem;
        }

        .search-input {
          background: none;
          border: none;
          outline: none;
          color: var(--text-primary);
          font-family: var(--font-sans);
          font-size: 0.9rem;
          width: 100%;
        }

        .navbar-right {
          display: flex;
          align-items: center;
          gap: 1.5rem;
        }

        .nav-icon-btn {
          background: none;
          border: none;
          color: var(--text-secondary);
          cursor: pointer;
          position: relative;
          padding: 0.5rem;
          border-radius: 8px;
          transition: all var(--transition-fast);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .nav-icon-btn:hover {
          background: var(--bg-tertiary);
          color: var(--text-primary);
        }

        .notification-badge {
          position: absolute;
          top: 6px;
          right: 6px;
          width: 8px;
          height: 8px;
          background-color: var(--accent-secondary);
          border-radius: 50%;
          box-shadow: 0 0 8px var(--accent-secondary);
        }

        .user-profile-menu {
          position: relative;
        }

        .profile-trigger {
          background: none;
          border: none;
          display: flex;
          align-items: center;
          gap: 0.75rem;
          cursor: pointer;
          padding: 0.25rem 0.5rem;
          border-radius: 10px;
          transition: all var(--transition-fast);
        }

        .profile-trigger:hover {
          background: var(--bg-tertiary);
        }

        .avatar-circle {
          width: 36px;
          height: 36px;
          border-radius: 50%;
          background: linear-gradient(135deg, var(--accent-primary) 0%, var(--accent-secondary) 100%);
          color: #fff;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 600;
          font-size: 0.95rem;
          box-shadow: 0 4px 10px rgba(99, 102, 241, 0.2);
        }

        .profile-name {
          color: var(--text-primary);
          font-weight: 500;
          font-size: 0.95rem;
        }

        @media (max-width: 600px) {
          .profile-name, .navbar-search {
            display: none;
          }
        }

        .profile-dropdown {
          position: absolute;
          top: calc(100% + 10px);
          right: 0;
          width: 220px;
          padding: 0.8rem;
          background: var(--bg-secondary);
          box-shadow: 0 10px 25px rgba(0, 0, 0, 0.5);
          animation: fadeIn 0.2s ease-out;
        }

        .dropdown-header {
          padding: 0.4rem 0.6rem;
        }

        .dropdown-username {
          font-weight: 600;
          color: var(--text-primary);
          font-size: 0.95rem;
        }

        .dropdown-email {
          color: var(--text-muted);
          font-size: 0.8rem;
          margin-top: 0.1rem;
        }

        .dropdown-divider {
          border: none;
          height: 1px;
          background: var(--glass-border);
          margin: 0.6rem 0;
        }

        .dropdown-item {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          width: 100%;
          padding: 0.6rem;
          background: none;
          border: none;
          border-radius: 8px;
          color: var(--text-secondary);
          font-family: var(--font-sans);
          font-size: 0.9rem;
          cursor: pointer;
          text-align: left;
          transition: all var(--transition-fast);
        }

        .dropdown-item:hover {
          background: var(--bg-tertiary);
          color: var(--text-primary);
        }

        .logout-btn {
          color: var(--color-inactive);
        }

        .logout-btn:hover {
          background: rgba(248, 113, 113, 0.1);
          color: var(--color-inactive);
        }
      `})]})},$p=({isOpen:e,onClose:t})=>c.jsxs(c.Fragment,{children:[e&&c.jsx("div",{className:"sidebar-overlay",onClick:t}),c.jsxs("aside",{className:`sidebar-container glass-panel ${e?"sidebar-open":""}`,children:[c.jsxs("div",{className:"sidebar-header",children:[c.jsxs("div",{className:"sidebar-logo",children:[c.jsx("div",{className:"logo-icon",children:c.jsx(gh,{size:20,color:"#fff"})}),c.jsxs("span",{className:"logo-text",children:["Antigravity ",c.jsx("span",{className:"brand-gradient font-bold",children:"CRM"})]})]}),c.jsx("button",{className:"sidebar-close-btn",onClick:t,"aria-label":"Close Sidebar",children:c.jsx(Kp,{size:20})})]}),c.jsxs("nav",{className:"sidebar-nav",children:[c.jsxs(lc,{to:"/dashboard",className:({isActive:a})=>`sidebar-link ${a?"active":""}`,onClick:t,children:[c.jsx(Lp,{size:20}),c.jsx("span",{children:"Dashboard"})]}),c.jsxs(lc,{to:"/customers",className:({isActive:a})=>`sidebar-link ${a?"active":""}`,end:!0,onClick:t,children:[c.jsx(jh,{size:20}),c.jsx("span",{children:"Customers"})]}),c.jsxs(lc,{to:"/customers/add",className:({isActive:a})=>`sidebar-link ${a?"active":""}`,onClick:t,children:[c.jsx(kp,{size:20}),c.jsx("span",{children:"Add Customer"})]})]}),c.jsx("div",{className:"sidebar-footer",children:c.jsx("p",{className:"version-tag",children:"Version 1.0.0"})})]}),c.jsx("style",{children:`
        .sidebar-container {
          position: fixed;
          top: 0;
          left: 0;
          bottom: 0;
          width: var(--sidebar-width);
          height: 100vh;
          z-index: 101;
          border-radius: 0;
          border-top: none;
          border-left: none;
          border-bottom: none;
          border-right: 1px solid var(--glass-border);
          background: rgba(11, 15, 25, 0.9);
          display: flex;
          flex-direction: column;
          transition: transform var(--transition-normal);
        }

        .sidebar-header {
          height: var(--navbar-height);
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0 1.5rem;
          border-bottom: 1px solid var(--glass-border);
        }

        .sidebar-logo {
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }

        .logo-icon {
          width: 32px;
          height: 32px;
          border-radius: 8px;
          background: linear-gradient(135deg, var(--accent-primary) 0%, var(--accent-secondary) 100%);
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 4px 10px rgba(99, 102, 241, 0.3);
        }

        .logo-text {
          font-weight: 700;
          font-size: 1.15rem;
          color: var(--text-primary);
        }

        .sidebar-close-btn {
          background: none;
          border: none;
          color: var(--text-secondary);
          cursor: pointer;
          display: none;
          align-items: center;
          justify-content: center;
          padding: 0.4rem;
          border-radius: 6px;
        }

        .sidebar-close-btn:hover {
          background: var(--bg-tertiary);
          color: var(--text-primary);
        }

        .sidebar-nav {
          flex-grow: 1;
          padding: 1.5rem 1rem;
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .sidebar-link {
          display: flex;
          align-items: center;
          gap: 1rem;
          padding: 0.85rem 1rem;
          border-radius: 12px;
          color: var(--text-secondary);
          text-decoration: none;
          font-size: 0.95rem;
          font-weight: 500;
          transition: all var(--transition-fast);
        }

        .sidebar-link:hover {
          background: rgba(255, 255, 255, 0.03);
          color: var(--text-primary);
        }

        .sidebar-link.active {
          background: linear-gradient(135deg, rgba(99, 102, 241, 0.15) 0%, rgba(139, 92, 246, 0.05) 100%);
          color: var(--text-primary);
          border: 1px solid rgba(99, 102, 241, 0.2);
          box-shadow: 0 4px 12px rgba(99, 102, 241, 0.05);
        }

        .sidebar-link.active svg {
          color: var(--accent-primary);
          filter: drop-shadow(0 0 5px rgba(99, 102, 241, 0.5));
        }

        .sidebar-footer {
          padding: 1.5rem;
          border-top: 1px solid var(--glass-border);
          text-align: center;
        }

        .version-tag {
          font-size: 0.75rem;
          color: var(--text-muted);
        }

        .sidebar-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(3, 7, 18, 0.6);
          backdrop-filter: blur(4px);
          z-index: 100;
          animation: fadeIn 0.2s ease-out;
        }

        @media (max-width: 1024px) {
          .sidebar-container {
            transform: translateX(-100%);
          }
          
          .sidebar-container.sidebar-open {
            transform: translateX(0);
          }

          .sidebar-close-btn {
            display: flex;
          }
        }
      `})]}),pu=({fullScreen:e=!1})=>{const t=e?{position:"fixed",top:0,left:0,width:"100vw",height:"100vh",background:"var(--bg-primary)",display:"flex",justifyContent:"center",alignItems:"center",zIndex:9999}:{display:"flex",justifyContent:"center",alignItems:"center",padding:"3rem",width:"100%"};return c.jsxs("div",{style:t,children:[c.jsx("div",{className:"loader-spinner"}),c.jsx("style",{children:`
        .loader-spinner {
          width: 50px;
          height: 50px;
          border: 3px solid rgba(99, 102, 241, 0.1);
          border-radius: 50%;
          border-top-color: var(--accent-primary);
          border-right-color: var(--accent-secondary);
          animation: spin 1s ease-in-out infinite;
        }
      `})]})},Wp=()=>{const{login:e,register:t}=fr(),[a,l]=S.useState(!1),[n,i]=S.useState({username:"",email:"",password:"",confirmPassword:""}),[u,s]=S.useState(""),[r,f]=S.useState(!1),m=p=>{i({...n,[p.target.name]:p.target.value}),s("")},h=()=>a&&!n.username.trim()?(s("Username is required."),!1):n.email.trim()?n.password?a&&n.password!==n.confirmPassword?(s("Passwords do not match."),!1):!0:(s("Password is required."),!1):(s("Email is required."),!1),v=async p=>{if(p.preventDefault(),!!h()){f(!0),s("");try{a?await t({username:n.username,email:n.email,password:n.password}):await e({email:n.email,password:n.password})}catch(b){s(b.message||"Authentication failed. Please try again.")}finally{f(!1)}}};return c.jsxs("div",{className:"login-page-container",children:[c.jsxs("div",{className:"login-card-wrapper glass-panel",children:[c.jsxs("div",{className:"login-card-header",children:[c.jsxs("div",{className:"login-logo",children:[c.jsx("div",{className:"logo-icon",children:c.jsx(gh,{size:24,color:"#fff"})}),c.jsxs("h2",{className:"logo-text",children:["Antigravity ",c.jsx("span",{className:"brand-gradient font-bold",children:"CRM"})]})]}),c.jsx("p",{className:"login-subtitle",children:a?"Create an account to get started":"Sign in to access your dashboard"})]}),c.jsxs("div",{className:"tab-buttons",children:[c.jsx("button",{type:"button",className:`tab-btn ${a?"":"active"}`,onClick:()=>{l(!1),s("")},children:"Sign In"}),c.jsx("button",{type:"button",className:`tab-btn ${a?"active":""}`,onClick:()=>{l(!0),s("")},children:"Register"})]}),u&&c.jsx("div",{className:"error-message-box",children:c.jsx("span",{children:u})}),c.jsxs("form",{onSubmit:v,className:"login-form",children:[a&&c.jsxs("div",{className:"form-group",children:[c.jsx("label",{className:"form-label",htmlFor:"username",children:"Username"}),c.jsxs("div",{className:"input-with-icon",children:[c.jsx(bn,{size:18,className:"input-icon"}),c.jsx("input",{type:"text",id:"username",name:"username",className:"form-input",placeholder:"admin",value:n.username,onChange:m})]})]}),c.jsxs("div",{className:"form-group",children:[c.jsx("label",{className:"form-label",htmlFor:"email",children:"Email Address"}),c.jsxs("div",{className:"input-with-icon",children:[c.jsx(gu,{size:18,className:"input-icon"}),c.jsx("input",{type:"email",id:"email",name:"email",className:"form-input",placeholder:"admin@crm.com",value:n.email,onChange:m})]})]}),c.jsxs("div",{className:"form-group",children:[c.jsx("label",{className:"form-label",htmlFor:"password",children:"Password"}),c.jsxs("div",{className:"input-with-icon",children:[c.jsx($o,{size:18,className:"input-icon"}),c.jsx("input",{type:"password",id:"password",name:"password",className:"form-input",placeholder:"••••••••",value:n.password,onChange:m})]})]}),a&&c.jsxs("div",{className:"form-group",children:[c.jsx("label",{className:"form-label",htmlFor:"confirmPassword",children:"Confirm Password"}),c.jsxs("div",{className:"input-with-icon",children:[c.jsx($o,{size:18,className:"input-icon"}),c.jsx("input",{type:"password",id:"confirmPassword",name:"confirmPassword",className:"form-input",placeholder:"••••••••",value:n.confirmPassword,onChange:m})]})]}),c.jsx("button",{type:"submit",className:"btn btn-primary login-submit-btn",disabled:r,children:r?c.jsx("span",{className:"spinner-border"}):c.jsxs(c.Fragment,{children:[c.jsx("span",{children:a?"Create Account":"Sign In"}),c.jsx(Op,{size:18})]})})]}),c.jsxs("div",{className:"demo-credentials",children:[c.jsx("p",{children:c.jsx("strong",{children:"Demo Mode Available:"})}),c.jsxs("p",{children:["Login: ",c.jsx("code",{children:"admin@crm.com"})," / ",c.jsx("code",{children:"password123"})]})]})]}),c.jsx("style",{children:`
        .login-page-container {
          min-height: 100vh;
          display: flex;
          justify-content: center;
          align-items: center;
          background-color: var(--bg-primary);
          background-image: 
            radial-gradient(at 0% 0%, rgba(99, 102, 241, 0.15) 0px, transparent 50%),
            radial-gradient(at 100% 100%, rgba(139, 92, 246, 0.15) 0px, transparent 50%);
          padding: 1.5rem;
        }

        .login-card-wrapper {
          width: 100%;
          max-width: 440px;
          padding: 2.5rem;
          background: rgba(19, 26, 45, 0.5);
        }

        .login-card-header {
          display: flex;
          flex-direction: column;
          align-items: center;
          margin-bottom: 2rem;
          text-align: center;
        }

        .login-logo {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          margin-bottom: 0.75rem;
        }

        .login-subtitle {
          color: var(--text-secondary);
          font-size: 0.9rem;
        }

        .tab-buttons {
          display: flex;
          background: rgba(11, 15, 25, 0.5);
          border-radius: 10px;
          padding: 0.25rem;
          margin-bottom: 1.5rem;
          border: 1px solid var(--glass-border);
        }

        .tab-btn {
          flex: 1;
          padding: 0.6rem;
          background: none;
          border: none;
          color: var(--text-secondary);
          font-family: var(--font-sans);
          font-weight: 500;
          font-size: 0.9rem;
          border-radius: 8px;
          cursor: pointer;
          transition: all var(--transition-fast);
        }

        .tab-btn.active {
          background: var(--bg-tertiary);
          color: var(--text-primary);
          box-shadow: 0 4px 10px rgba(0, 0, 0, 0.15);
        }

        .error-message-box {
          background: rgba(248, 113, 113, 0.1);
          border: 1px solid rgba(248, 113, 113, 0.2);
          color: var(--color-inactive);
          padding: 0.75rem 1rem;
          border-radius: 10px;
          font-size: 0.85rem;
          margin-bottom: 1.5rem;
          text-align: left;
        }

        .login-form {
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
        }

        .input-with-icon {
          position: relative;
          display: flex;
          align-items: center;
        }

        .input-icon {
          position: absolute;
          left: 1rem;
          color: var(--text-muted);
          pointer-events: none;
        }

        .input-with-icon .form-input {
          padding-left: 2.75rem;
        }

        .login-submit-btn {
          width: 100%;
          margin-top: 0.5rem;
          height: 48px;
        }

        .spinner-border {
          display: inline-block;
          width: 20px;
          height: 20px;
          border: 2px solid rgba(255, 255, 255, 0.3);
          border-radius: 50%;
          border-top-color: #fff;
          animation: spin 0.8s linear infinite;
        }

        .demo-credentials {
          margin-top: 2rem;
          padding: 1rem;
          background: rgba(255, 255, 255, 0.02);
          border: 1px dashed var(--glass-border);
          border-radius: 10px;
          font-size: 0.8rem;
          color: var(--text-muted);
          text-align: center;
        }

        .demo-credentials code {
          background: var(--bg-tertiary);
          color: var(--accent-primary);
          padding: 0.1rem 0.3rem;
          border-radius: 4px;
        }
      `})]})},pt="/api";let nt=!0;const Ya=[{id:"cust-1",name:"John Doe",email:"john@acme.com",phone:"+1 555-0199",company:"Acme Corp",status:"Customer",value:12500,assignedAgent:"Sarah Connor",notes:"Looking to upgrade to enterprise plan by next quarter.",createdAt:new Date(Date.now()-30*24*60*60*1e3).toISOString()},{id:"cust-2",name:"Jane Smith",email:"jane@innovate.io",phone:"+1 555-0142",company:"Innovate LLC",status:"Prospect",value:8200,assignedAgent:"Michael Scott",notes:"Scheduled product demo for next Tuesday.",createdAt:new Date(Date.now()-15*24*60*60*1e3).toISOString()},{id:"cust-3",name:"Robert Chen",email:"r.chen@quantum.tech",phone:"+1 555-0187",company:"Quantum Tech",status:"Lead",value:15e3,assignedAgent:"Sarah Connor",notes:"Initial contact made via LinkedIn. Very interested in our API integrations.",createdAt:new Date(Date.now()-5*24*60*60*1e3).toISOString()},{id:"cust-4",name:"Elena Rostova",email:"elena@cyberdyne.co",phone:"+1 555-0165",company:"Cyberdyne Systems",status:"Contact",value:4500,assignedAgent:"John Connor",notes:"Requested whitepapers and cybersecurity compliance documents.",createdAt:new Date(Date.now()-20*24*60*60*1e3).toISOString()},{id:"cust-5",name:"David Kim",email:"d.kim@apex.global",phone:"+1 555-0131",company:"Apex Global",status:"Inactive",value:3e3,assignedAgent:"Michael Scott",notes:"Lost deal. Budget constraints caused them to choose a smaller vendor.",createdAt:new Date(Date.now()-40*24*60*60*1e3).toISOString()},{id:"cust-6",name:"Sophia Martinez",email:"sophia@stellar.media",phone:"+1 555-0105",company:"Stellar Media",status:"Customer",value:24e3,assignedAgent:"John Connor",notes:"Contract signed for an annual subscription. Fully onboarded.",createdAt:new Date(Date.now()-2*24*60*60*1e3).toISOString()}],it=(e,t)=>{const a=localStorage.getItem(e);return a?JSON.parse(a):(localStorage.setItem(e,JSON.stringify(t)),t)},In=(e,t)=>{localStorage.setItem(e,JSON.stringify(t))};it("crm_users",[{username:"admin",email:"admin@crm.com",password:"password123",_id:"user-admin"}]);it("crm_customers",Ya);const yt=async()=>{try{const e=await fetch(`${pt}/auth/me`,{headers:{Authorization:`Bearer ${localStorage.getItem("token")}`}});nt=!1,console.log("CRM API: Running in Backend Mode")}catch{nt=!0,console.log("CRM API: Running in Local Mock Database Mode")}};yt();const Ha=()=>{const e=localStorage.getItem("token");return{"Content-Type":"application/json",...e?{Authorization:`Bearer ${e}`}:{}}},Tt={login:async e=>{if(await yt(),nt){const a=it("crm_users",[]).find(l=>l.email===e.email&&l.password===e.password);if(a){const l="mock_jwt_token_for_"+a._id;return localStorage.setItem("token",l),{_id:a._id,username:a.username,email:a.email,token:l}}else throw new Error("Invalid email or password")}else{const t=await fetch(`${pt}/auth/login`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(e)}),a=await t.json();if(!t.ok)throw new Error(a.message||"Login failed");return localStorage.setItem("token",a.token),a}},register:async e=>{if(await yt(),nt){const t=it("crm_users",[]);if(t.some(i=>i.email===e.email))throw new Error("User already exists with this email");const l={_id:"user-"+Math.random().toString(36).substr(2,9),username:e.username,email:e.email,password:e.password};t.push(l),In("crm_users",t);const n="mock_jwt_token_for_"+l._id;return localStorage.setItem("token",n),{_id:l._id,username:l.username,email:l.email,token:n}}else{const t=await fetch(`${pt}/auth/signup`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(e)}),a=await t.json();if(!t.ok)throw new Error(a.message||"Registration failed");return localStorage.setItem("token",a.token),a}},getProfile:async()=>{if(await yt(),nt){const e=localStorage.getItem("token");if(!e||!e.startsWith("mock_jwt_token_for_"))throw new Error("Not authenticated");const t=e.replace("mock_jwt_token_for_",""),l=it("crm_users",[]).find(n=>n._id===t);if(l)return{_id:l._id,username:l.username,email:l.email};throw new Error("User not found")}else{const e=await fetch(`${pt}/auth/me`,{headers:Ha()}),t=await e.json();if(!e.ok)throw new Error(t.message||"Failed to get profile");return t}},getCustomers:async()=>{if(await yt(),nt)return it("crm_customers",Ya);{const e=await fetch(`${pt}/customers`,{headers:Ha()}),t=await e.json();if(!e.ok)throw new Error(t.message||"Failed to fetch customers");return t}},getCustomerById:async e=>{if(await yt(),nt){const a=it("crm_customers",Ya).find(l=>l.id===e||l._id===e);if(!a)throw new Error("Customer not found");return a}else{const t=await fetch(`${pt}/customers/${e}`,{headers:Ha()}),a=await t.json();if(!t.ok)throw new Error(a.message||"Failed to fetch customer");return a}},createCustomer:async e=>{if(await yt(),nt){const t=it("crm_customers",Ya),a={...e,id:"cust-"+Math.random().toString(36).substr(2,9),value:Number(e.value)||0,createdAt:new Date().toISOString()};return t.unshift(a),In("crm_customers",t),a}else{const t=await fetch(`${pt}/customers`,{method:"POST",headers:Ha(),body:JSON.stringify(e)}),a=await t.json();if(!t.ok)throw new Error(a.message||"Failed to create customer");return a}},updateCustomer:async(e,t)=>{if(await yt(),nt){const a=it("crm_customers",Ya),l=a.findIndex(i=>i.id===e||i._id===e);if(l===-1)throw new Error("Customer not found");const n={...a[l],...t,value:Number(t.value)||0};return a[l]=n,In("crm_customers",a),n}else{const a=await fetch(`${pt}/customers/${e}`,{method:"PUT",headers:Ha(),body:JSON.stringify(t)}),l=await a.json();if(!a.ok)throw new Error(l.message||"Failed to update customer");return l}},deleteCustomer:async e=>{if(await yt(),nt){const a=it("crm_customers",Ya).filter(l=>l.id!==e&&l._id!==e);return In("crm_customers",a),{success:!0,message:"Customer deleted successfully"}}else{const t=await fetch(`${pt}/customers/${e}`,{method:"DELETE",headers:Ha()}),a=await t.json();if(!t.ok)throw new Error(a.message||"Failed to delete customer");return a}}},Fp=()=>{const e=Cl(),[t,a]=S.useState([]),[l,n]=S.useState(!0),[i,u]=S.useState("");if(S.useEffect(()=>{(async()=>{try{const o=await Tt.getCustomers();a(o)}catch{u("Failed to fetch dashboard statistics.")}finally{n(!1)}})()},[]),l)return c.jsx(pu,{});const s=t.length,r=t.reduce((d,o)=>d+(o.value||0),0),f=t.filter(d=>d.status==="Lead").length,m=t.filter(d=>d.status==="Customer").length,h=s>0?Math.round(m/s*100):0,v=["Lead","Contact","Prospect","Customer","Inactive"],p=v.reduce((d,o)=>{const g=t.filter(y=>y.status===o);return d[o]={count:g.length,value:g.reduce((y,z)=>y+(z.value||0),0),percentage:s>0?Math.round(g.length/s*100):0},d},{}),b=[...t].sort((d,o)=>new Date(o.createdAt)-new Date(d.createdAt)).slice(0,3),j=d=>new Intl.NumberFormat("en-US",{style:"currency",currency:"USD",maximumFractionDigits:0}).format(d||0),N=d=>{switch(d==null?void 0:d.toLowerCase()){case"lead":return"badge-lead";case"contact":return"badge-contact";case"prospect":return"badge-prospect";case"customer":return"badge-customer";default:return"badge-inactive"}};return c.jsxs("div",{className:"dashboard-page",children:[c.jsxs("div",{className:"dashboard-header flex-between",children:[c.jsxs("div",{children:[c.jsx("h1",{className:"gradient-text",children:"Dashboard"}),c.jsx("p",{className:"subtitle",children:"Welcome to your CRM overview."})]}),c.jsxs("button",{className:"btn btn-primary",onClick:()=>e("/customers/add"),children:[c.jsx(ph,{size:18}),c.jsx("span",{children:"New Customer"})]})]}),i&&c.jsx("div",{className:"error-message-box",style:{marginTop:"1.5rem"},children:c.jsx("span",{children:i})}),c.jsxs("div",{className:"grid-4 stats-grid",style:{marginTop:"2rem"},children:[c.jsxs("div",{className:"glass-panel kpi-card",children:[c.jsx("div",{className:"kpi-icon-wrapper kpi-blue",children:c.jsx(jh,{size:22})}),c.jsxs("div",{className:"kpi-info",children:[c.jsx("p",{className:"kpi-label",children:"Total Customers"}),c.jsx("h3",{className:"kpi-value",children:s}),c.jsxs("span",{className:"kpi-trend trend-up",children:[c.jsx(Fn,{size:14})," +12% this month"]})]})]}),c.jsxs("div",{className:"glass-panel kpi-card",children:[c.jsx("div",{className:"kpi-icon-wrapper kpi-emerald",children:c.jsx(vu,{size:22})}),c.jsxs("div",{className:"kpi-info",children:[c.jsx("p",{className:"kpi-label",children:"Pipeline Value"}),c.jsx("h3",{className:"kpi-value",children:j(r)}),c.jsxs("span",{className:"kpi-trend trend-up",children:[c.jsx(Fn,{size:14})," +8.4% this month"]})]})]}),c.jsxs("div",{className:"glass-panel kpi-card",children:[c.jsx("div",{className:"kpi-icon-wrapper kpi-amber",children:c.jsx(Zp,{size:22})}),c.jsxs("div",{className:"kpi-info",children:[c.jsx("p",{className:"kpi-label",children:"Active Leads"}),c.jsx("h3",{className:"kpi-value",children:f}),c.jsxs("span",{className:"kpi-trend trend-neutral",children:[c.jsx(Fn,{size:14})," Stable"]})]})]}),c.jsxs("div",{className:"glass-panel kpi-card",children:[c.jsx("div",{className:"kpi-icon-wrapper kpi-purple",children:c.jsx(Qp,{size:22})}),c.jsxs("div",{className:"kpi-info",children:[c.jsx("p",{className:"kpi-label",children:"Conversion Rate"}),c.jsxs("h3",{className:"kpi-value",children:[h,"%"]}),c.jsxs("span",{className:"kpi-trend trend-up",children:[c.jsx(Fn,{size:14})," +3.2% vs last week"]})]})]})]}),c.jsxs("div",{className:"grid-2 charts-grid",style:{marginTop:"2rem"},children:[c.jsxs("div",{className:"glass-panel chart-card",children:[c.jsx("h3",{className:"chart-title",children:"Deal Pipeline by Stage"}),c.jsx("p",{className:"chart-subtitle",children:"Total cumulative contract value per sales stage."}),c.jsx("div",{className:"bar-chart-container",children:v.map(d=>{const o=p[d]||{value:0},g=Math.max(...v.map(_=>{var E;return((E=p[_])==null?void 0:E.value)||0}),1),y=Math.round(o.value/g*100);let z="var(--color-lead)";return d==="Contact"&&(z="var(--color-contact)"),d==="Prospect"&&(z="var(--color-prospect)"),d==="Customer"&&(z="var(--color-customer)"),d==="Inactive"&&(z="var(--color-inactive)"),c.jsxs("div",{className:"bar-chart-row",children:[c.jsxs("div",{className:"bar-label-container",children:[c.jsx("span",{className:"bar-label",children:d}),c.jsx("span",{className:"bar-value",children:j(o.value)})]}),c.jsx("div",{className:"bar-track",children:c.jsx("div",{className:"bar-fill",style:{width:`${Math.max(y,3)}%`,backgroundColor:z,boxShadow:`0 0 10px ${z}40`}})})]},d)})})]}),c.jsxs("div",{className:"glass-panel chart-card",children:[c.jsx("h3",{className:"chart-title",children:"Customer Distribution"}),c.jsx("p",{className:"chart-subtitle",children:"Percentage share of database by CRM status."}),c.jsxs("div",{className:"distribution-content",children:[c.jsx("div",{className:"donut-chart-svg-container",children:c.jsxs("svg",{width:"180",height:"180",viewBox:"0 0 36 36",className:"donut-chart",children:[c.jsx("circle",{cx:"18",cy:"18",r:"15.915",fill:"none",stroke:"rgba(255,255,255,0.03)",strokeWidth:"3"}),(()=>{let d=0;return v.map((o,g)=>{const y=p[o]||{percentage:0};if(y.percentage===0)return null;const z=`${y.percentage} ${100-y.percentage}`,_=100-d+25;d+=y.percentage;let E="var(--color-lead)";return o==="Contact"&&(E="var(--color-contact)"),o==="Prospect"&&(E="var(--color-prospect)"),o==="Customer"&&(E="var(--color-customer)"),o==="Inactive"&&(E="var(--color-inactive)"),c.jsx("circle",{cx:"18",cy:"18",r:"15.915",fill:"none",stroke:E,strokeWidth:"3.2",strokeDasharray:z,strokeDashoffset:_,strokeLinecap:"round",className:"donut-segment",style:{filter:`drop-shadow(0 0 2px ${E}40)`}},o)})})(),c.jsxs("g",{className:"donut-center-text",children:[c.jsx("text",{x:"50%",y:"47%",className:"donut-number",children:s}),c.jsx("text",{x:"50%",y:"65%",className:"donut-label",children:"TOTAL"})]})]})}),c.jsx("div",{className:"distribution-legend",children:v.map(d=>{const o=p[d]||{count:0,percentage:0};let g="var(--color-lead)";return d==="Contact"&&(g="var(--color-contact)"),d==="Prospect"&&(g="var(--color-prospect)"),d==="Customer"&&(g="var(--color-customer)"),d==="Inactive"&&(g="var(--color-inactive)"),c.jsxs("div",{className:"legend-item",children:[c.jsxs("div",{className:"legend-left",children:[c.jsx("span",{className:"legend-dot",style:{backgroundColor:g}}),c.jsx("span",{className:"legend-name",children:d})]}),c.jsxs("span",{className:"legend-stats",children:[c.jsx("strong",{children:o.count})," (",o.percentage,"%)"]})]},d)})})]})]})]}),c.jsxs("div",{className:"grid-3 activity-grid",style:{marginTop:"2rem"},children:[c.jsxs("div",{className:"glass-panel recent-activity-card",style:{gridColumn:"span 2"},children:[c.jsxs("div",{className:"card-heading-section flex-between",children:[c.jsxs("div",{className:"heading-left",children:[c.jsx(Mp,{size:18,className:"activity-icon"}),c.jsx("h3",{children:"Recent Contacts"})]}),c.jsx(dh,{to:"/customers",className:"view-all-link",children:"View All Customers"})]}),b.length===0?c.jsx("p",{className:"no-activity",children:"No customers found. Create a new customer to begin."}):c.jsx("div",{className:"activity-list",children:b.map(d=>{var o;return c.jsxs("div",{className:"activity-item flex-between",children:[c.jsxs("div",{className:"activity-user-details",children:[c.jsx("span",{className:"activity-avatar",children:(o=d.name)==null?void 0:o.charAt(0).toUpperCase()}),c.jsxs("div",{children:[c.jsx("h4",{className:"activity-user-name",children:d.name}),c.jsxs("p",{className:"activity-user-company",children:[d.company||"Private Entity"," • ",j(d.value)]})]})]}),c.jsxs("div",{className:"activity-right-side",children:[c.jsx("span",{className:`badge ${N(d.status)}`,children:d.status}),c.jsx("span",{className:"activity-time",children:new Date(d.createdAt).toLocaleDateString(void 0,{month:"short",day:"numeric"})})]})]},d.id||d._id)})})]}),c.jsxs("div",{className:"glass-panel quick-stats-tip-card",children:[c.jsx("h3",{children:"Lead Management Tips"}),c.jsxs("div",{className:"tips-list",children:[c.jsxs("div",{className:"tip-item",children:[c.jsx("span",{className:"tip-number",children:"01"}),c.jsx("p",{children:"Keep information fresh. Edit customer notes right after a discovery call."})]}),c.jsxs("div",{className:"tip-item",children:[c.jsx("span",{className:"tip-number",children:"02"}),c.jsx("p",{children:"Convert leads into Prospects once you verify budget and project timelines."})]}),c.jsxs("div",{className:"tip-item",children:[c.jsx("span",{className:"tip-number",children:"03"}),c.jsx("p",{children:'Re-engage "Inactive" customers every 6 months to explore potential renewals.'})]})]})]})]}),c.jsx("style",{children:`
        .dashboard-page {
          animation: fadeIn 0.4s ease-out;
        }

        .subtitle {
          color: var(--text-secondary);
          margin-top: 0.2rem;
          font-size: 0.95rem;
        }

        /* KPI Cards */
        .kpi-card {
          padding: 1.5rem;
          display: flex;
          align-items: center;
          gap: 1.25rem;
        }

        .kpi-icon-wrapper {
          width: 50px;
          height: 50px;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
        }

        .kpi-blue {
          background: rgba(56, 189, 248, 0.1);
          color: var(--color-contact);
          border: 1px solid rgba(56, 189, 248, 0.2);
        }

        .kpi-emerald {
          background: rgba(52, 211, 153, 0.1);
          color: var(--color-customer);
          border: 1px solid rgba(52, 211, 153, 0.2);
        }

        .kpi-amber {
          background: rgba(251, 191, 36, 0.1);
          color: var(--color-lead);
          border: 1px solid rgba(251, 191, 36, 0.2);
        }

        .kpi-purple {
          background: rgba(167, 139, 250, 0.1);
          color: var(--color-prospect);
          border: 1px solid rgba(167, 139, 250, 0.2);
        }

        .kpi-info {
          display: flex;
          flex-direction: column;
        }

        .kpi-label {
          font-size: 0.85rem;
          color: var(--text-secondary);
          font-weight: 500;
        }

        .kpi-value {
          font-size: 1.6rem;
          font-weight: 700;
          color: var(--text-primary);
          margin: 0.2rem 0;
        }

        .kpi-trend {
          font-size: 0.75rem;
          display: flex;
          align-items: center;
          gap: 0.2rem;
          font-weight: 500;
        }

        .trend-up {
          color: var(--color-customer);
        }

        .trend-neutral {
          color: var(--text-muted);
        }

        /* Charts */
        .chart-card {
          padding: 1.5rem;
          display: flex;
          flex-direction: column;
        }

        .chart-title {
          font-size: 1.15rem;
          font-weight: 600;
        }

        .chart-subtitle {
          font-size: 0.8rem;
          color: var(--text-muted);
          margin-top: 0.1rem;
          margin-bottom: 1.5rem;
        }

        .bar-chart-container {
          display: flex;
          flex-direction: column;
          gap: 1.1rem;
          justify-content: center;
          height: 100%;
        }

        .bar-chart-row {
          display: flex;
          flex-direction: column;
          gap: 0.4rem;
        }

        .bar-label-container {
          display: flex;
          justify-content: space-between;
          font-size: 0.85rem;
          font-weight: 500;
        }

        .bar-label {
          color: var(--text-secondary);
        }

        .bar-value {
          color: var(--text-primary);
          font-weight: 600;
        }

        .bar-track {
          height: 8px;
          background: rgba(255, 255, 255, 0.03);
          border-radius: 4px;
          overflow: hidden;
          border: 1px solid rgba(255, 255, 255, 0.05);
        }

        .bar-fill {
          height: 100%;
          border-radius: 4px;
          transition: width 1s ease-out;
        }

        .distribution-content {
          display: flex;
          align-items: center;
          justify-content: space-around;
          gap: 1rem;
          flex-grow: 1;
        }

        @media (max-width: 600px) {
          .distribution-content {
            flex-direction: column;
            gap: 1.5rem;
          }
        }

        .donut-chart-svg-container {
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .donut-chart {
          transform: rotate(-90deg);
        }

        .donut-segment {
          transition: stroke-dasharray 0.5s ease-in-out;
        }

        .donut-center-text {
          transform: rotate(90deg);
          transform-origin: 50% 50%;
        }

        .donut-number {
          fill: var(--text-primary);
          font-size: 0.55rem;
          font-weight: 700;
          text-anchor: middle;
        }

        .donut-label {
          fill: var(--text-muted);
          font-size: 0.2rem;
          letter-spacing: 0.1em;
          text-anchor: middle;
          font-weight: 600;
        }

        .distribution-legend {
          display: flex;
          flex-direction: column;
          gap: 0.6rem;
          width: 50%;
          min-width: 160px;
        }

        @media (max-width: 600px) {
          .distribution-legend {
            width: 100%;
          }
        }

        .legend-item {
          display: flex;
          justify-content: space-between;
          align-items: center;
          font-size: 0.85rem;
        }

        .legend-left {
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .legend-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
        }

        .legend-name {
          color: var(--text-secondary);
        }

        .legend-stats {
          color: var(--text-primary);
        }

        /* Recent Activity */
        .recent-activity-card {
          padding: 1.5rem;
        }

        .card-heading-section {
          border-bottom: 1px solid var(--glass-border);
          padding-bottom: 1rem;
          margin-bottom: 1rem;
        }

        .heading-left {
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .heading-left h3 {
          font-size: 1.15rem;
        }

        .activity-icon {
          color: var(--accent-primary);
        }

        .view-all-link {
          font-size: 0.85rem;
          color: var(--accent-primary);
          text-decoration: none;
          font-weight: 500;
        }

        .view-all-link:hover {
          text-decoration: underline;
        }

        .no-activity {
          padding: 2rem 0;
          color: var(--text-muted);
          text-align: center;
          font-size: 0.9rem;
        }

        .activity-list {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .activity-item {
          padding: 0.75rem 1rem;
          border-radius: 12px;
          background: rgba(255, 255, 255, 0.01);
          border: 1px solid var(--glass-border);
          transition: background var(--transition-fast);
        }

        .activity-item:hover {
          background: rgba(255, 255, 255, 0.03);
          border-color: rgba(255, 255, 255, 0.1);
        }

        .activity-user-details {
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }

        .activity-avatar {
          width: 32px;
          height: 32px;
          border-radius: 8px;
          background: rgba(99, 102, 241, 0.15);
          color: var(--accent-primary);
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 600;
          font-size: 0.9rem;
        }

        .activity-user-name {
          font-size: 0.9rem;
          font-weight: 600;
          color: var(--text-primary);
        }

        .activity-user-company {
          font-size: 0.75rem;
          color: var(--text-muted);
          margin-top: 0.1rem;
        }

        .activity-right-side {
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .activity-time {
          font-size: 0.75rem;
          color: var(--text-muted);
        }

        /* Tips Card */
        .quick-stats-tip-card {
          padding: 1.5rem;
          background: linear-gradient(135deg, rgba(99, 102, 241, 0.05) 0%, rgba(139, 92, 246, 0.02) 100%);
        }

        .quick-stats-tip-card h3 {
          font-size: 1.1rem;
          margin-bottom: 1.25rem;
          color: var(--text-primary);
        }

        .tips-list {
          display: flex;
          flex-direction: column;
          gap: 1.2rem;
        }

        .tip-item {
          display: flex;
          gap: 0.75rem;
          align-items: flex-start;
        }

        .tip-number {
          font-size: 0.8rem;
          font-weight: 700;
          color: var(--accent-primary);
          background: rgba(99, 102, 241, 0.15);
          padding: 0.1rem 0.4rem;
          border-radius: 4px;
        }

        .tip-item p {
          font-size: 0.85rem;
          color: var(--text-secondary);
          line-height: 1.4;
        }
      `})]})},Ip=({customer:e,onEdit:t,onDelete:a})=>{var u;const l=s=>{switch(s==null?void 0:s.toLowerCase()){case"lead":return"badge-lead";case"contact":return"badge-contact";case"prospect":return"badge-prospect";case"customer":return"badge-customer";default:return"badge-inactive"}},n=s=>new Intl.NumberFormat("en-US",{style:"currency",currency:"USD",maximumFractionDigits:0}).format(s||0),i=s=>s?new Date(s).toLocaleDateString("en-US",{month:"short",day:"numeric",year:"numeric"}):"";return c.jsxs("div",{className:"customer-card glass-panel glass-panel-interactive",children:[c.jsxs("div",{className:"card-header",children:[c.jsxs("div",{className:"customer-meta",children:[c.jsx("span",{className:"customer-avatar",children:((u=e.name)==null?void 0:u.charAt(0).toUpperCase())||"C"}),c.jsxs("div",{children:[c.jsx("h3",{className:"customer-name",children:e.name}),c.jsxs("p",{className:"customer-agent",children:["Agent: ",e.assignedAgent||"Unassigned"]})]})]}),c.jsx("span",{className:`badge ${l(e.status)}`,children:e.status})]}),c.jsxs("div",{className:"card-body",children:[c.jsxs("div",{className:"info-row",children:[c.jsx(rr,{size:16,className:"info-icon"}),c.jsx("span",{className:"info-text",children:e.company||"No Company"})]}),c.jsxs("div",{className:"info-row",children:[c.jsx(gu,{size:16,className:"info-icon"}),c.jsx("a",{href:`mailto:${e.email}`,className:"info-link",children:e.email})]}),c.jsxs("div",{className:"info-row",children:[c.jsx(or,{size:16,className:"info-icon"}),c.jsx("a",{href:`tel:${e.phone}`,className:"info-link",children:e.phone})]}),c.jsxs("div",{className:"info-row deal-value",children:[c.jsx(vu,{size:16,className:"deal-icon"}),c.jsxs("span",{className:"deal-text",children:["Pipeline: ",c.jsx("strong",{children:n(e.value)})]})]})]}),c.jsx("hr",{className:"card-divider"}),c.jsxs("div",{className:"card-footer",children:[c.jsxs("div",{className:"date-info",children:[c.jsx(wp,{size:14,className:"date-icon"}),c.jsx("span",{children:i(e.createdAt)})]}),c.jsxs("div",{className:"card-actions",children:[c.jsx("button",{className:"action-btn edit-btn",onClick:()=>t(e.id||e._id),title:"Edit Customer",children:c.jsx(bh,{size:16})}),c.jsx("button",{className:"action-btn delete-btn",onClick:()=>a(e.id||e._id),title:"Delete Customer",children:c.jsx(xh,{size:16})})]})]}),c.jsx("style",{children:`
        .customer-card {
          padding: 1.5rem;
          display: flex;
          flex-direction: column;
          gap: 1.2rem;
          height: 100%;
        }

        .card-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: 0.5rem;
        }

        .customer-meta {
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }

        .customer-avatar {
          width: 40px;
          height: 40px;
          border-radius: 12px;
          background: rgba(99, 102, 241, 0.1);
          border: 1px solid rgba(99, 102, 241, 0.2);
          color: var(--accent-primary);
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 700;
          font-size: 1.1rem;
        }

        .customer-name {
          font-size: 1.05rem;
          font-weight: 600;
          color: var(--text-primary);
        }

        .customer-agent {
          font-size: 0.75rem;
          color: var(--text-muted);
          margin-top: 0.1rem;
        }

        .card-body {
          display: flex;
          flex-direction: column;
          gap: 0.6rem;
          flex-grow: 1;
        }

        .info-row {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          color: var(--text-secondary);
          font-size: 0.9rem;
        }

        .info-icon {
          color: var(--text-muted);
        }

        .info-link {
          color: var(--text-secondary);
          text-decoration: none;
          transition: color var(--transition-fast);
        }

        .info-link:hover {
          color: var(--accent-primary);
        }

        .deal-value {
          margin-top: 0.4rem;
          color: var(--text-primary);
        }

        .deal-icon {
          color: var(--color-customer);
        }

        .card-divider {
          border: none;
          height: 1px;
          background: var(--glass-border);
        }

        .card-footer {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .date-info {
          display: flex;
          align-items: center;
          gap: 0.4rem;
          color: var(--text-muted);
          font-size: 0.8rem;
        }

        .card-actions {
          display: flex;
          gap: 0.5rem;
        }

        .action-btn {
          background: none;
          border: none;
          cursor: pointer;
          padding: 0.4rem;
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all var(--transition-fast);
          border: 1px solid transparent;
        }

        .edit-btn {
          color: var(--text-secondary);
          background: rgba(255, 255, 255, 0.03);
          border-color: var(--glass-border);
        }

        .edit-btn:hover {
          color: var(--accent-primary);
          background: rgba(99, 102, 241, 0.1);
          border-color: rgba(99, 102, 241, 0.2);
        }

        .delete-btn {
          color: var(--text-secondary);
          background: rgba(255, 255, 255, 0.03);
          border-color: var(--glass-border);
        }

        .delete-btn:hover {
          color: var(--color-inactive);
          background: rgba(248, 113, 113, 0.1);
          border-color: rgba(248, 113, 113, 0.2);
        }
      `})]})},Pp=()=>{const e=Cl(),[t,a]=S.useState([]),[l,n]=S.useState(!0),[i,u]=S.useState(""),[s,r]=S.useState(""),[f,m]=S.useState("All"),[h,v]=S.useState("newest"),[p,b]=S.useState("grid"),[j,N]=S.useState(1),d=6,o=async()=>{n(!0);try{const T=await Tt.getCustomers();a(T)}catch{u("Failed to fetch customers list.")}finally{n(!1)}};S.useEffect(()=>{o()},[]);const g=T=>{e(`/customers/edit/${T}`)},y=async T=>{if(window.confirm("Are you sure you want to delete this customer?"))try{await Tt.deleteCustomer(T),a(t.filter(ce=>ce.id!==T&&ce._id!==T))}catch(ce){alert(ce.message||"Failed to delete customer")}},z=t.filter(T=>{var A,H,R;const ce=((A=T.name)==null?void 0:A.toLowerCase().includes(s.toLowerCase()))||((H=T.company)==null?void 0:H.toLowerCase().includes(s.toLowerCase()))||((R=T.email)==null?void 0:R.toLowerCase().includes(s.toLowerCase())),_l=f==="All"||T.status===f;return ce&&_l}).sort((T,ce)=>h==="newest"?new Date(ce.createdAt)-new Date(T.createdAt):h==="oldest"?new Date(T.createdAt)-new Date(ce.createdAt):h==="name-asc"?T.name.localeCompare(ce.name):h==="name-desc"?ce.name.localeCompare(T.name):h==="value-desc"?ce.value-T.value:h==="value-asc"?T.value-ce.value:0),_=j*d,E=_-d,C=z.slice(E,_),O=Math.ceil(z.length/d),D=T=>{T>0&&T<=O&&N(T)};S.useEffect(()=>{N(1)},[s,f,h]);const Ne=T=>{switch(T==null?void 0:T.toLowerCase()){case"lead":return"badge-lead";case"contact":return"badge-contact";case"prospect":return"badge-prospect";case"customer":return"badge-customer";default:return"badge-inactive"}},lt=T=>new Intl.NumberFormat("en-US",{style:"currency",currency:"USD",maximumFractionDigits:0}).format(T||0);return l?c.jsx(pu,{}):c.jsxs("div",{className:"customers-page",children:[c.jsxs("div",{className:"page-header flex-between",children:[c.jsxs("div",{children:[c.jsx("h1",{className:"gradient-text",children:"Customers"}),c.jsx("p",{className:"subtitle",children:"Manage contacts, pipelines, and accounts."})]}),c.jsxs("button",{className:"btn btn-primary",onClick:()=>e("/customers/add"),children:[c.jsx(ph,{size:18}),c.jsx("span",{children:"Add Customer"})]})]}),i&&c.jsx("div",{className:"error-message-box",style:{marginTop:"1.5rem"},children:c.jsx("span",{children:i})}),c.jsxs("div",{className:"toolbar-section glass-panel",style:{marginTop:"2rem"},children:[c.jsxs("div",{className:"search-bar-wrapper",children:[c.jsx(yh,{size:18,className:"search-bar-icon"}),c.jsx("input",{type:"text",placeholder:"Search by name, company, email...",className:"toolbar-search-input",value:s,onChange:T=>r(T.target.value)})]}),c.jsxs("div",{className:"toolbar-actions",children:[c.jsxs("div",{className:"filter-select-wrapper",children:[c.jsx(Bp,{size:16,className:"select-icon"}),c.jsxs("select",{value:f,onChange:T=>m(T.target.value),className:"toolbar-select",children:[c.jsx("option",{value:"All",children:"All Statuses"}),c.jsx("option",{value:"Lead",children:"Leads"}),c.jsx("option",{value:"Contact",children:"Contacts"}),c.jsx("option",{value:"Prospect",children:"Prospects"}),c.jsx("option",{value:"Customer",children:"Customers"}),c.jsx("option",{value:"Inactive",children:"Inactive"})]})]}),c.jsxs("div",{className:"filter-select-wrapper",children:[c.jsx(Dp,{size:16,className:"select-icon"}),c.jsxs("select",{value:h,onChange:T=>v(T.target.value),className:"toolbar-select",children:[c.jsx("option",{value:"newest",children:"Newest Created"}),c.jsx("option",{value:"oldest",children:"Oldest Created"}),c.jsx("option",{value:"name-asc",children:"Name (A-Z)"}),c.jsx("option",{value:"name-desc",children:"Name (Z-A)"}),c.jsx("option",{value:"value-desc",children:"Value (High to Low)"}),c.jsx("option",{value:"value-asc",children:"Value (Low to High)"})]})]}),c.jsxs("div",{className:"view-mode-toggle",children:[c.jsx("button",{className:`toggle-btn ${p==="grid"?"active":""}`,onClick:()=>b("grid"),title:"Grid View",children:c.jsx(qp,{size:18})}),c.jsx("button",{className:`toggle-btn ${p==="table"?"active":""}`,onClick:()=>b("table"),title:"Table View",children:c.jsx(Yp,{size:18})})]})]})]}),z.length===0?c.jsxs("div",{className:"no-results-panel glass-panel",style:{marginTop:"2rem"},children:[c.jsx(Vp,{size:36,color:"var(--text-muted)"}),c.jsx("h3",{children:"No customers found"}),c.jsx("p",{children:"We couldn't find any customers matching your criteria. Try adjusting your filters or search term."}),c.jsx("button",{className:"btn btn-secondary",onClick:()=>{r(""),m("All")},children:"Clear Filters"})]}):c.jsxs(c.Fragment,{children:[p==="grid"?c.jsx("div",{className:"grid-3 customer-grid-container",style:{marginTop:"2rem"},children:C.map(T=>c.jsx(Ip,{customer:T,onEdit:g,onDelete:y},T.id||T._id))}):c.jsx("div",{className:"table-responsive-wrapper glass-panel",style:{marginTop:"2rem"},children:c.jsxs("table",{className:"glass-table",children:[c.jsx("thead",{children:c.jsxs("tr",{children:[c.jsx("th",{children:"Customer Name"}),c.jsx("th",{children:"Company"}),c.jsx("th",{children:"Contact Info"}),c.jsx("th",{children:"Assigned Agent"}),c.jsx("th",{children:"Value"}),c.jsx("th",{children:"Status"}),c.jsx("th",{style:{textAlign:"right"},children:"Actions"})]})}),c.jsx("tbody",{children:C.map(T=>{var ce;return c.jsxs("tr",{children:[c.jsx("td",{children:c.jsxs("div",{className:"table-customer-meta",children:[c.jsx("span",{className:"table-avatar",children:(ce=T.name)==null?void 0:ce.charAt(0).toUpperCase()}),c.jsx("div",{children:c.jsx("span",{className:"table-customer-name",children:T.name})})]})}),c.jsx("td",{children:T.company||"—"}),c.jsx("td",{children:c.jsxs("div",{className:"table-contact-details",children:[c.jsx("span",{className:"table-email",children:T.email}),c.jsx("span",{className:"table-phone",children:T.phone})]})}),c.jsx("td",{children:T.assignedAgent||"Unassigned"}),c.jsx("td",{className:"table-deal-value",children:lt(T.value)}),c.jsx("td",{children:c.jsx("span",{className:`badge ${Ne(T.status)}`,children:T.status})}),c.jsx("td",{children:c.jsxs("div",{className:"table-actions-container",children:[c.jsx("button",{className:"table-action-btn edit",onClick:()=>g(T.id||T._id),title:"Edit",children:c.jsx(bh,{size:16})}),c.jsx("button",{className:"table-action-btn delete",onClick:()=>y(T.id||T._id),title:"Delete",children:c.jsx(xh,{size:16})})]})})]},T.id||T._id)})})]})}),O>1&&c.jsxs("div",{className:"pagination-bar",style:{marginTop:"2rem"},children:[c.jsx("button",{className:"pagination-arrow",onClick:()=>D(j-1),disabled:j===1,children:c.jsx(Rp,{size:18})}),c.jsx("div",{className:"pagination-numbers",children:Array.from({length:O},(T,ce)=>ce+1).map(T=>c.jsx("button",{className:`pagination-number ${j===T?"active":""}`,onClick:()=>D(T),children:T},T))}),c.jsx("button",{className:"pagination-arrow",onClick:()=>D(j+1),disabled:j===O,children:c.jsx(Hp,{size:18})})]})]}),c.jsx("style",{children:`
        .toolbar-section {
          padding: 1rem 1.5rem;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 1.5rem;
          flex-wrap: wrap;
        }

        .search-bar-wrapper {
          display: flex;
          align-items: center;
          background: rgba(11, 15, 25, 0.4);
          border: 1px solid var(--glass-border);
          border-radius: 12px;
          padding: 0.5rem 1rem;
          width: 320px;
          transition: all var(--transition-fast);
        }

        .search-bar-wrapper:focus-within {
          border-color: var(--accent-primary);
          box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.1);
        }

        .search-bar-icon {
          color: var(--text-muted);
          margin-right: 0.75rem;
        }

        .toolbar-search-input {
          background: none;
          border: none;
          outline: none;
          color: var(--text-primary);
          font-family: var(--font-sans);
          font-size: 0.95rem;
          width: 100%;
        }

        .toolbar-actions {
          display: flex;
          align-items: center;
          gap: 1rem;
          flex-wrap: wrap;
        }

        .filter-select-wrapper {
          position: relative;
          display: flex;
          align-items: center;
        }

        .select-icon {
          position: absolute;
          left: 1rem;
          color: var(--text-muted);
          pointer-events: none;
        }

        .toolbar-select {
          background: rgba(11, 15, 25, 0.4);
          border: 1px solid var(--glass-border);
          color: var(--text-primary);
          padding: 0.6rem 1rem 0.6rem 2.5rem;
          border-radius: 12px;
          font-family: var(--font-sans);
          font-size: 0.9rem;
          outline: none;
          cursor: pointer;
          min-width: 160px;
          transition: all var(--transition-fast);
          appearance: none;
        }

        .toolbar-select:focus {
          border-color: var(--accent-primary);
          box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.1);
        }

        .view-mode-toggle {
          display: flex;
          background: rgba(11, 15, 25, 0.4);
          border: 1px solid var(--glass-border);
          padding: 0.25rem;
          border-radius: 10px;
        }

        .toggle-btn {
          background: none;
          border: none;
          padding: 0.4rem;
          border-radius: 6px;
          color: var(--text-muted);
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all var(--transition-fast);
        }

        .toggle-btn:hover {
          color: var(--text-primary);
        }

        .toggle-btn.active {
          background: var(--bg-tertiary);
          color: var(--accent-primary);
        }

        /* Table Specifics */
        .table-responsive-wrapper {
          overflow-x: auto;
          width: 100%;
        }

        .table-customer-meta {
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }

        .table-avatar {
          width: 32px;
          height: 32px;
          border-radius: 8px;
          background: rgba(99, 102, 241, 0.1);
          border: 1px solid rgba(99, 102, 241, 0.2);
          color: var(--accent-primary);
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 700;
          font-size: 0.9rem;
        }

        .table-customer-name {
          font-weight: 600;
          color: var(--text-primary);
        }

        .table-contact-details {
          display: flex;
          flex-direction: column;
        }

        .table-email {
          font-size: 0.85rem;
          color: var(--text-primary);
        }

        .table-phone {
          font-size: 0.75rem;
          color: var(--text-muted);
          margin-top: 0.1rem;
        }

        .table-deal-value {
          font-weight: 600;
          color: var(--text-primary);
        }

        .table-actions-container {
          display: flex;
          justify-content: flex-end;
          gap: 0.5rem;
        }

        .table-action-btn {
          background: none;
          border: none;
          cursor: pointer;
          padding: 0.4rem;
          border-radius: 6px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--text-secondary);
          transition: all var(--transition-fast);
        }

        .table-action-btn:hover {
          background: var(--bg-tertiary);
        }

        .table-action-btn.edit:hover {
          color: var(--accent-primary);
        }

        .table-action-btn.delete:hover {
          color: var(--color-inactive);
        }

        /* No Results Panel */
        .no-results-panel {
          padding: 4rem 2rem;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          text-align: center;
          gap: 1rem;
        }

        .no-results-panel h3 {
          font-size: 1.3rem;
          color: var(--text-primary);
        }

        .no-results-panel p {
          color: var(--text-muted);
          max-width: 400px;
          font-size: 0.9rem;
          margin-bottom: 0.5rem;
        }

        /* Pagination style */
        .pagination-bar {
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 1rem;
        }

        .pagination-arrow {
          background: var(--bg-tertiary);
          border: 1px solid var(--glass-border);
          color: var(--text-primary);
          padding: 0.5rem;
          border-radius: 8px;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all var(--transition-fast);
        }

        .pagination-arrow:hover:not(:disabled) {
          background: rgba(255, 255, 255, 0.05);
          border-color: rgba(255, 255, 255, 0.2);
        }

        .pagination-arrow:disabled {
          opacity: 0.4;
          cursor: not-allowed;
        }

        .pagination-numbers {
          display: flex;
          gap: 0.4rem;
        }

        .pagination-number {
          background: none;
          border: 1px solid transparent;
          color: var(--text-secondary);
          width: 36px;
          height: 36px;
          border-radius: 8px;
          cursor: pointer;
          font-family: var(--font-sans);
          font-weight: 500;
          font-size: 0.9rem;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all var(--transition-fast);
        }

        .pagination-number:hover {
          color: var(--text-primary);
          background: rgba(255, 255, 255, 0.02);
        }

        .pagination-number.active {
          background: linear-gradient(135deg, var(--accent-primary) 0%, var(--accent-secondary) 100%);
          color: #fff;
          border-color: transparent;
          box-shadow: 0 4px 10px rgba(99, 102, 241, 0.2);
        }
      `})]})},e1=()=>{const e=Cl(),[t,a]=S.useState({name:"",email:"",phone:"",company:"",status:"Lead",value:"",assignedAgent:"",notes:""}),[l,n]=S.useState(""),[i,u]=S.useState(!1),s=m=>{const{name:h,value:v}=m.target;a({...t,[h]:v}),n("")},r=()=>t.name.trim()?t.email.trim()?t.phone.trim()?!0:(n("Phone number is required."),!1):(n("Customer email is required."),!1):(n("Customer name is required."),!1),f=async m=>{if(m.preventDefault(),!!r()){u(!0),n("");try{await Tt.createCustomer({...t,value:Number(t.value)||0}),e("/customers")}catch(h){n(h.message||"Failed to create customer record.")}finally{u(!1)}}};return c.jsxs("div",{className:"add-customer-page",children:[c.jsxs("div",{className:"form-header-section",children:[c.jsxs("button",{className:"back-btn",onClick:()=>e("/customers"),children:[c.jsx(mh,{size:16}),c.jsx("span",{children:"Back to Customers"})]}),c.jsx("h1",{className:"gradient-text",style:{marginTop:"1rem"},children:"Add Customer"}),c.jsx("p",{className:"subtitle",children:"Create a new customer profile in the CRM database."})]}),l&&c.jsx("div",{className:"error-message-box",style:{marginTop:"1.5rem",maxWidth:"800px"},children:c.jsx("span",{children:l})}),c.jsxs("form",{onSubmit:f,className:"glass-panel form-card-container",style:{marginTop:"2rem"},children:[c.jsxs("div",{className:"form-grid",children:[c.jsxs("div",{className:"form-column",children:[c.jsxs("div",{className:"form-group",children:[c.jsx("label",{className:"form-label",htmlFor:"name",children:"Full Name *"}),c.jsxs("div",{className:"input-with-icon",children:[c.jsx(bn,{size:18,className:"input-icon"}),c.jsx("input",{type:"text",id:"name",name:"name",className:"form-input",placeholder:"e.g. John Doe",value:t.name,onChange:s,required:!0})]})]}),c.jsxs("div",{className:"form-group",children:[c.jsx("label",{className:"form-label",htmlFor:"email",children:"Email Address *"}),c.jsxs("div",{className:"input-with-icon",children:[c.jsx(gu,{size:18,className:"input-icon"}),c.jsx("input",{type:"email",id:"email",name:"email",className:"form-input",placeholder:"e.g. john@acme.com",value:t.email,onChange:s,required:!0})]})]}),c.jsxs("div",{className:"form-group",children:[c.jsx("label",{className:"form-label",htmlFor:"phone",children:"Phone Number *"}),c.jsxs("div",{className:"input-with-icon",children:[c.jsx(or,{size:18,className:"input-icon"}),c.jsx("input",{type:"tel",id:"phone",name:"phone",className:"form-input",placeholder:"e.g. +1 555-0199",value:t.phone,onChange:s,required:!0})]})]}),c.jsxs("div",{className:"form-group",children:[c.jsx("label",{className:"form-label",htmlFor:"company",children:"Company Name"}),c.jsxs("div",{className:"input-with-icon",children:[c.jsx(rr,{size:18,className:"input-icon"}),c.jsx("input",{type:"text",id:"company",name:"company",className:"form-input",placeholder:"e.g. Acme Corp",value:t.company,onChange:s})]})]})]}),c.jsxs("div",{className:"form-column",children:[c.jsxs("div",{className:"form-group",children:[c.jsx("label",{className:"form-label",htmlFor:"status",children:"CRM Status"}),c.jsxs("div",{className:"input-with-icon",children:[c.jsx(Sh,{size:18,className:"input-icon"}),c.jsxs("select",{id:"status",name:"status",className:"form-input",style:{appearance:"none",paddingRight:"2.5rem"},value:t.status,onChange:s,children:[c.jsx("option",{value:"Lead",children:"Lead"}),c.jsx("option",{value:"Contact",children:"Contact"}),c.jsx("option",{value:"Prospect",children:"Prospect"}),c.jsx("option",{value:"Customer",children:"Customer"}),c.jsx("option",{value:"Inactive",children:"Inactive"})]})]})]}),c.jsxs("div",{className:"form-group",children:[c.jsx("label",{className:"form-label",htmlFor:"value",children:"Deal Pipeline Value ($)"}),c.jsxs("div",{className:"input-with-icon",children:[c.jsx(vu,{size:18,className:"input-icon"}),c.jsx("input",{type:"number",id:"value",name:"value",className:"form-input",placeholder:"e.g. 5000",value:t.value,onChange:s,min:"0"})]})]}),c.jsxs("div",{className:"form-group",children:[c.jsx("label",{className:"form-label",htmlFor:"assignedAgent",children:"Assigned Sales Agent"}),c.jsxs("div",{className:"input-with-icon",children:[c.jsx(bn,{size:18,className:"input-icon"}),c.jsx("input",{type:"text",id:"assignedAgent",name:"assignedAgent",className:"form-input",placeholder:"e.g. Sarah Connor",value:t.assignedAgent,onChange:s})]})]}),c.jsxs("div",{className:"form-group",style:{gridColumn:"span 2"},children:[c.jsx("label",{className:"form-label",htmlFor:"notes",children:"Internal Notes & History"}),c.jsxs("div",{className:"input-with-icon",style:{alignItems:"flex-start"},children:[c.jsx(vh,{size:18,className:"input-icon",style:{marginTop:"0.75rem"}}),c.jsx("textarea",{id:"notes",name:"notes",className:"form-input",style:{minHeight:"100px",resize:"vertical"},placeholder:"Provide history, discussions, preferences...",value:t.notes,onChange:s})]})]})]})]}),c.jsxs("div",{className:"form-actions-wrapper",children:[c.jsx("button",{type:"button",className:"btn btn-secondary",onClick:()=>e("/customers"),disabled:i,children:"Cancel"}),c.jsx("button",{type:"submit",className:"btn btn-primary",disabled:i,children:i?c.jsx("span",{className:"spinner-border"}):c.jsxs(c.Fragment,{children:[c.jsx(hh,{size:16}),c.jsx("span",{children:"Save Customer"})]})})]})]}),c.jsx("style",{children:`
        .form-header-section {
          animation: fadeIn 0.3s ease-out;
        }

        .back-btn {
          background: none;
          border: none;
          color: var(--text-secondary);
          display: flex;
          align-items: center;
          gap: 0.5rem;
          cursor: pointer;
          font-family: var(--font-sans);
          font-size: 0.9rem;
          padding: 0.25rem 0.5rem;
          border-radius: 6px;
          transition: all var(--transition-fast);
        }

        .back-btn:hover {
          color: var(--text-primary);
          background: rgba(255, 255, 255, 0.03);
        }

        .form-card-container {
          padding: 2.5rem;
          max-width: 900px;
          animation: fadeIn 0.4s ease-out;
        }

        .form-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 2rem;
        }

        @media (max-width: 768px) {
          .form-grid {
            grid-template-columns: 1fr;
            gap: 1rem;
          }
          .form-card-container {
            padding: 1.5rem;
          }
        }

        .input-with-icon {
          position: relative;
          display: flex;
          align-items: center;
        }

        .input-icon {
          position: absolute;
          left: 1rem;
          color: var(--text-muted);
          pointer-events: none;
        }

        .input-with-icon .form-input {
          padding-left: 2.75rem;
        }

        .form-actions-wrapper {
          margin-top: 2rem;
          display: flex;
          justify-content: flex-end;
          gap: 1rem;
          border-top: 1px solid var(--glass-border);
          padding-top: 1.5rem;
        }

        .spinner-border {
          display: inline-block;
          width: 18px;
          height: 18px;
          border: 2px solid rgba(255, 255, 255, 0.3);
          border-radius: 50%;
          border-top-color: #fff;
          animation: spin 0.8s linear infinite;
        }
      `})]})},t1=()=>{const{id:e}=Ig(),t=Cl(),[a,l]=S.useState(!0),[n,i]=S.useState(!1),[u,s]=S.useState(""),[r,f]=S.useState({name:"",email:"",phone:"",company:"",status:"Lead",value:"",assignedAgent:"",notes:""});S.useEffect(()=>{(async()=>{try{const b=await Tt.getCustomerById(e);f({name:b.name||"",email:b.email||"",phone:b.phone||"",company:b.company||"",status:b.status||"Lead",value:b.value??"",assignedAgent:b.assignedAgent||"",notes:b.notes||""})}catch{s("Failed to load customer profile details.")}finally{l(!1)}})()},[e]);const m=p=>{const{name:b,value:j}=p.target;f({...r,[b]:j}),s("")},h=()=>r.name.trim()?r.email.trim()?r.phone.trim()?!0:(s("Phone number is required."),!1):(s("Customer email is required."),!1):(s("Customer name is required."),!1),v=async p=>{if(p.preventDefault(),!!h()){i(!0),s("");try{await Tt.updateCustomer(e,{...r,value:Number(r.value)||0}),t("/customers")}catch(b){s(b.message||"Failed to update customer record."),i(!1)}}};return a?c.jsx(pu,{}):c.jsxs("div",{className:"edit-customer-page",children:[c.jsxs("div",{className:"form-header-section",children:[c.jsxs("button",{className:"back-btn",onClick:()=>t("/customers"),children:[c.jsx(mh,{size:16}),c.jsx("span",{children:"Back to Customers"})]}),c.jsx("h1",{className:"gradient-text",style:{marginTop:"1rem"},children:"Edit Customer"}),c.jsx("p",{className:"subtitle",children:"Modify details and update client account information."})]}),u&&c.jsx("div",{className:"error-message-box",style:{marginTop:"1.5rem",maxWidth:"800px"},children:c.jsx("span",{children:u})}),c.jsxs("form",{onSubmit:v,className:"glass-panel form-card-container",style:{marginTop:"2rem"},children:[c.jsxs("div",{className:"form-grid",children:[c.jsxs("div",{className:"form-column",children:[c.jsxs("div",{className:"form-group",children:[c.jsx("label",{className:"form-label",htmlFor:"name",children:"Full Name *"}),c.jsxs("div",{className:"input-with-icon",children:[c.jsx(bn,{size:18,className:"input-icon"}),c.jsx("input",{type:"text",id:"name",name:"name",className:"form-input",value:r.name,onChange:m,required:!0})]})]}),c.jsxs("div",{className:"form-group",children:[c.jsx("label",{className:"form-label",htmlFor:"email",children:"Email Address *"}),c.jsxs("div",{className:"input-with-icon",children:[c.jsx(gu,{size:18,className:"input-icon"}),c.jsx("input",{type:"email",id:"email",name:"email",className:"form-input",value:r.email,onChange:m,required:!0})]})]}),c.jsxs("div",{className:"form-group",children:[c.jsx("label",{className:"form-label",htmlFor:"phone",children:"Phone Number *"}),c.jsxs("div",{className:"input-with-icon",children:[c.jsx(or,{size:18,className:"input-icon"}),c.jsx("input",{type:"text",id:"phone",name:"phone",className:"form-input",value:r.phone,onChange:m,required:!0})]})]}),c.jsxs("div",{className:"form-group",children:[c.jsx("label",{className:"form-label",htmlFor:"company",children:"Company Name"}),c.jsxs("div",{className:"input-with-icon",children:[c.jsx(rr,{size:18,className:"input-icon"}),c.jsx("input",{type:"text",id:"company",name:"company",className:"form-input",value:r.company,onChange:m})]})]})]}),c.jsxs("div",{className:"form-column",children:[c.jsxs("div",{className:"form-group",children:[c.jsx("label",{className:"form-label",htmlFor:"status",children:"CRM Status"}),c.jsxs("div",{className:"input-with-icon",children:[c.jsx(Sh,{size:18,className:"input-icon"}),c.jsxs("select",{id:"status",name:"status",className:"form-input",style:{appearance:"none",paddingRight:"2.5rem"},value:r.status,onChange:m,children:[c.jsx("option",{value:"Lead",children:"Lead"}),c.jsx("option",{value:"Contact",children:"Contact"}),c.jsx("option",{value:"Prospect",children:"Prospect"}),c.jsx("option",{value:"Customer",children:"Customer"}),c.jsx("option",{value:"Inactive",children:"Inactive"})]})]})]}),c.jsxs("div",{className:"form-group",children:[c.jsx("label",{className:"form-label",htmlFor:"value",children:"Deal Pipeline Value ($)"}),c.jsxs("div",{className:"input-with-icon",children:[c.jsx(vu,{size:18,className:"input-icon"}),c.jsx("input",{type:"number",id:"value",name:"value",className:"form-input",value:r.value,onChange:m,min:"0"})]})]}),c.jsxs("div",{className:"form-group",children:[c.jsx("label",{className:"form-label",htmlFor:"assignedAgent",children:"Assigned Sales Agent"}),c.jsxs("div",{className:"input-with-icon",children:[c.jsx(bn,{size:18,className:"input-icon"}),c.jsx("input",{type:"text",id:"assignedAgent",name:"assignedAgent",className:"form-input",value:r.assignedAgent,onChange:m})]})]}),c.jsxs("div",{className:"form-group",style:{gridColumn:"span 2"},children:[c.jsx("label",{className:"form-label",htmlFor:"notes",children:"Internal Notes & History"}),c.jsxs("div",{className:"input-with-icon",style:{alignItems:"flex-start"},children:[c.jsx(vh,{size:18,className:"input-icon",style:{marginTop:"0.75rem"}}),c.jsx("textarea",{id:"notes",name:"notes",className:"form-input",style:{minHeight:"100px",resize:"vertical"},value:r.notes,onChange:m})]})]})]})]}),c.jsxs("div",{className:"form-actions-wrapper",children:[c.jsx("button",{type:"button",className:"btn btn-secondary",onClick:()=>t("/customers"),disabled:n,children:"Cancel"}),c.jsx("button",{type:"submit",className:"btn btn-primary",disabled:n,children:n?c.jsx("span",{className:"spinner-border"}):c.jsxs(c.Fragment,{children:[c.jsx(hh,{size:16}),c.jsx("span",{children:"Save Changes"})]})})]})]}),c.jsx("style",{children:`
        .form-header-section {
          animation: fadeIn 0.3s ease-out;
        }

        .back-btn {
          background: none;
          border: none;
          color: var(--text-secondary);
          display: flex;
          align-items: center;
          gap: 0.5rem;
          cursor: pointer;
          font-family: var(--font-sans);
          font-size: 0.9rem;
          padding: 0.25rem 0.5rem;
          border-radius: 6px;
          transition: all var(--transition-fast);
        }

        .back-btn:hover {
          color: var(--text-primary);
          background: rgba(255, 255, 255, 0.03);
        }

        .form-card-container {
          padding: 2.5rem;
          max-width: 900px;
          animation: fadeIn 0.4s ease-out;
        }

        .form-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 2rem;
        }

        @media (max-width: 768px) {
          .form-grid {
            grid-template-columns: 1fr;
            gap: 1rem;
          }
          .form-card-container {
            padding: 1.5rem;
          }
        }

        .input-with-icon {
          position: relative;
          display: flex;
          align-items: center;
        }

        .input-icon {
          position: absolute;
          left: 1rem;
          color: var(--text-muted);
          pointer-events: none;
        }

        .input-with-icon .form-input {
          padding-left: 2.75rem;
        }

        .form-actions-wrapper {
          margin-top: 2rem;
          display: flex;
          justify-content: flex-end;
          gap: 1rem;
          border-top: 1px solid var(--glass-border);
          padding-top: 1.5rem;
        }

        .spinner-border {
          display: inline-block;
          width: 18px;
          height: 18px;
          border: 2px solid rgba(255, 255, 255, 0.3);
          border-radius: 50%;
          border-top-color: #fff;
          animation: spin 0.8s linear infinite;
        }
      `})]})},Nh=S.createContext(null),fr=()=>S.useContext(Nh),Pn=({children:e})=>{const{isAuthenticated:t,loading:a}=fr(),l=Ua();return a?c.jsx(pu,{fullScreen:!0}):t?e:c.jsx(as,{to:"/login",state:{from:l},replace:!0})},ei=({children:e})=>{const{currentUser:t,logout:a}=fr(),[l,n]=S.useState(!1);return c.jsxs("div",{className:"app-container",children:[c.jsx($p,{isOpen:l,onClose:()=>n(!1)}),c.jsxs("div",{className:"main-content",children:[c.jsx(Jp,{currentUser:t,onLogout:a,toggleSidebar:()=>n(!l)}),c.jsx("main",{className:"page-container",children:e})]})]})};function a1(){const[e,t]=S.useState(null),[a,l]=S.useState(!1),[n,i]=S.useState(!0);S.useEffect(()=>{(async()=>{if(localStorage.getItem("token"))try{const h=await Tt.getProfile();t(h),l(!0)}catch(h){console.error("Session expired or invalid token:",h),localStorage.removeItem("token")}i(!1)})()},[]);const u=async f=>{i(!0);try{const m=await Tt.login(f);return t(m),l(!0),i(!1),m}catch(m){throw i(!1),m}},s=async f=>{i(!0);try{const m=await Tt.register(f);return t(m),l(!0),i(!1),m}catch(m){throw i(!1),m}},r=()=>{localStorage.removeItem("token"),t(null),l(!1)};return c.jsx(Nh.Provider,{value:{currentUser:e,isAuthenticated:a,loading:n,login:u,register:s,logout:r},children:c.jsx(jp,{children:c.jsxs(hp,{children:[c.jsx(pa,{path:"/login",element:a?c.jsx(as,{to:"/dashboard",replace:!0}):c.jsx(Wp,{})}),c.jsx(pa,{path:"/dashboard",element:c.jsx(Pn,{children:c.jsx(ei,{children:c.jsx(Fp,{})})})}),c.jsx(pa,{path:"/customers",element:c.jsx(Pn,{children:c.jsx(ei,{children:c.jsx(Pp,{})})})}),c.jsx(pa,{path:"/customers/add",element:c.jsx(Pn,{children:c.jsx(ei,{children:c.jsx(e1,{})})})}),c.jsx(pa,{path:"/customers/edit/:id",element:c.jsx(Pn,{children:c.jsx(ei,{children:c.jsx(t1,{})})})}),c.jsx(pa,{path:"*",element:c.jsx(as,{to:a?"/dashboard":"/login",replace:!0})})]})})})}Ng.createRoot(document.getElementById("root")).render(c.jsx(cf.StrictMode,{children:c.jsx(a1,{})}));
