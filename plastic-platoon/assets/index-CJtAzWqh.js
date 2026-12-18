(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();function to(n){const e=Object.values(n).filter(i=>typeof i=="number");return Object.entries(n).filter(([i,s])=>e.indexOf(+i)===-1).map(([i,s])=>s)}function Kc(n,e="|"){return n.map(t=>qu(t)).join(e)}function no(n,e){return typeof e=="bigint"?e.toString():e}class Wh{constructor(e){this._getter=e,this._value=void 0}get value(){const e=this._getter;return e!==void 0&&(this._value=e(),this._getter=void 0),this._value}}function nc(n){return new Wh(n)}function $h(n){return n==null}function ic(n){const e=n.startsWith("^")?1:0,t=n.endsWith("$")?n.length-1:n.length;return n.slice(e,t)}function Xh(n,e){const t=n/e,i=Math.round(t),s=4*Number.EPSILON*Math.max(Math.abs(t),1);return Math.abs(t-i)<s?0:t-i}function gi(n,e,t){Object.defineProperty(n,e,{value:t,writable:!0,enumerable:!0,configurable:!0})}function Vu(n){const e=Object.getOwnPropertyDescriptor(n,"shape");return e?.get?e.get.raw:e?.value}function Kn(n){return Vu(n._zod.def)??n._zod.def.shape}function Wu(n,e,t){Object.defineProperty(n,e,{get(){const i=t();return gi(this,e,i),i},enumerable:!0,configurable:!0})}function $u(n,e,t){e in n?gi(n,e,t):n[e]=t}function Ci(n,e,t,i){const s=Kn(e);for(const r of t){const a=Object.getOwnPropertyDescriptor(s,r);a.enumerable&&(a.get?Wu(n,r,()=>{const o=e._zod.def.shape[r];return i?i(o,r):o}):$u(n,r,i?i(a.value,r):a.value))}}function Zh(n,e){for(const t of Reflect.ownKeys(e)){const i=Object.getOwnPropertyDescriptor(e,t);i.enumerable&&(i.get?Wu(n,t,()=>e[t]):$u(n,t,i.value))}}function rn(...n){const e={};for(const t of n){const i=Object.getOwnPropertyDescriptors(t);Object.assign(e,i)}return Object.defineProperties({},e)}function qh(n){return JSON.stringify(n)}function Yh(n){return n.toLowerCase().trim().replace(/[^\w\s-]/g,"").replace(/[\s_-]+/g,"-").replace(/^-+|-+$/g,"")}const Xu="captureStackTrace"in Error?Error.captureStackTrace:(...n)=>{};function Xr(n){return typeof n=="object"&&n!==null&&!Array.isArray(n)}const Kh=nc(()=>{if(En.jitless||typeof navigator<"u"&&navigator?.userAgent?.includes("Cloudflare"))return!1;try{const n=Function;return new n(""),!0}catch{return!1}});function ls(n){if(Xr(n)===!1)return!1;const e=n.constructor;if(e===void 0||typeof e!="function")return!0;const t=e.prototype;return!(Xr(t)===!1||Object.prototype.hasOwnProperty.call(t,"isPrototypeOf")===!1)}function Zu(n){return ls(n)?{...n}:Array.isArray(n)?[...n]:n instanceof Map?new Map(n):n instanceof Set?new Set(n):n}const Jh=new Set(["string","number","symbol"]);function ca(n){return n.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}function _i(n,e,t){const i=new n._zod.constr(e??n._zod.def);return(!e||t?.parent)&&(i._zod.parent=n),i}function Ce(n){const e=n;if(!e)return{};if(typeof e=="string")return{error:()=>e};if(e?.message!==void 0){if(e?.error!==void 0)throw new Error("Cannot specify both `message` and `error` params");e.error=e.message}return delete e.message,typeof e.error=="string"?{...e,error:()=>e.error}:e}function qu(n){return typeof n=="bigint"?n.toString()+"n":typeof n=="string"?`"${n}"`:`${n}`}function jh(n){return Object.keys(n).filter(e=>n[e]._zod.optin!==void 0&&n[e]._zod.optout==="optional")}const Yu={safeint:[Number.MIN_SAFE_INTEGER,Number.MAX_SAFE_INTEGER],int32:[-2147483648,2147483647],uint32:[0,4294967295],float32:[-34028234663852886e22,34028234663852886e22],float64:[-Number.MAX_VALUE,Number.MAX_VALUE]},Qh={int64:[BigInt("-9223372036854775808"),BigInt("9223372036854775807")],uint64:[BigInt(0),BigInt("18446744073709551615")]};function ef(n,e){const t=n._zod.def,i=t.checks;if(i&&i.length>0)throw new Error(".pick() cannot be used on object schemas containing refinements");const r={};return Ci(r,n,la(n,e)),_i(n,rn(t,{shape:r,checks:[]}))}function la(n,e){const t=Kn(n),i=[];for(const s of Reflect.ownKeys(e)){if(!Object.getOwnPropertyDescriptor(t,s)?.enumerable)throw new Error(`Unrecognized key: "${String(s)}"`);e[s]&&i.push(s)}return i}function tf(n,e){const t=n._zod.def,i=t.checks;if(i&&i.length>0)throw new Error(".omit() cannot be used on object schemas containing refinements");const r=new Set(la(n,e)),a={};return Ci(a,n,Reflect.ownKeys(Kn(n)).filter(o=>!r.has(o))),_i(n,rn(t,{shape:a,checks:[]}))}function nf(n,e){if(!ls(e))throw new Error("Invalid input to extend: expected a plain object");const t=n._zod.def.checks;if(t&&t.length>0){const s=Kn(n);for(const r of Reflect.ownKeys(e))if(Object.getOwnPropertyDescriptor(s,r)!==void 0)throw new Error("Cannot overwrite keys on object schemas containing refinements. Use `.safeExtend()` instead.")}return _i(n,rn(n._zod.def,{shape:Ku(n,e)}))}function Ku(n,e){const t={};return Ci(t,n,Reflect.ownKeys(Kn(n))),Zh(t,e),t}function sf(n,e){if(!ls(e))throw new Error("Invalid input to safeExtend: expected a plain object");return _i(n,rn(n._zod.def,{shape:Ku(n,e)}))}function rf(n,e){if(!e?._zod?.def)throw new Error("Invalid input to merge: expected an object schema. To merge a plain shape, use `.extend()`.");if(n._zod.def.checks?.length)throw new Error(".merge() cannot be used on object schemas containing refinements. Use .safeExtend() instead.");const t={};Ci(t,n,Reflect.ownKeys(Kn(n))),Ci(t,e,Reflect.ownKeys(Kn(e)));const i=rn(n._zod.def,{shape:t,get catchall(){return e._zod.def.catchall},checks:e._zod.def.checks??[]});return _i(n,i)}function Jc(n,e,t,i="partial"){const r=e._zod.def.checks;if(r&&r.length>0)throw new Error(`.${i}() cannot be used on object schemas containing refinements`);const o=t?new Set(la(e,t)):void 0,c={};return Ci(c,e,Reflect.ownKeys(Kn(e)),n&&((l,u)=>o&&!o.has(u)?l:new n({type:"optional",innerType:l}))),_i(e,rn(e._zod.def,{shape:c,checks:[]}))}function af(n,e,t){const i=t?new Set(la(e,t)):void 0,s={};return Ci(s,e,Reflect.ownKeys(Kn(e)),(r,a)=>i&&!i.has(a)?r:new n({type:"nonoptional",innerType:r})),_i(e,rn(e._zod.def,{shape:s}))}function Wn(n,e=0){if(n.aborted===!0)return!0;for(let t=e;t<n.issues.length;t++)if(n.issues[t]?.continue!==!0)return!0;return!1}function of(n,e=0){if(n.aborted===!0)return!0;for(let t=e;t<n.issues.length;t++)if(n.issues[t]?.continue===!1)return!0;return!1}function rs(n,e){return e.map(t=>{var i;return(i=t).path??(i.path=[]),t.path.unshift(n),t})}function ys(n){return typeof n=="string"?n:n?.message}function jc(n){const e=[];for(const t of n??[]){const i=t._zod.def;if(!/_(length|size)$|_equals$/.test(i.check))break;const s=i.maximum??i.length??i.size;s>=0&&e.push([s,t])}return e}function io(n,e,t){var i;for(let s=e;s<n.length;s++)(i=n[s]).schema??(i.schema=t)}function hi(n,e,t){var i;const s=n.inst?._zod?.traits;s?.has("$ZodType")&&(s.has("$ZodCheck")?(i=n).schema??(i.schema=n.inst):n.schema=n.inst);const r=n.schema!==n.inst?n.schema?._zod.def?.error:void 0,a=n.message?n.message:ys(n.inst?._zod.def?.error?.(n))??ys(r?.(n))??ys(e?.error?.(n))??ys(t.customError?.(n))??ys(t.localeError?.(n))??"Invalid input",o={};for(const c of Object.keys(n))c==="inst"||c==="schema"||c==="continue"||c==="input"||c==="__proto__"||(o[c]=n[c]);return o.path??(o.path=[]),o.message=a,e?.reportInput&&(o.input=n.input),o}const cf=/[\uD800-\uDBFF]/;function sc(n){const e=n.length;if(!cf.test(n))return e;let t=e;for(let i=0;i<e-1;i++)(n.charCodeAt(i)&64512)===55296&&(n.charCodeAt(i+1)&64512)===56320&&(t--,i++);return t}function rc(n){return Array.isArray(n)?"array":typeof n=="string"?"string":"unknown"}function lf(n){const e=typeof n;switch(e){case"number":return Number.isNaN(n)?"nan":"number";case"object":{if(n===null)return"null";if(Array.isArray(n))return"array";const t=n;if(t&&Object.getPrototypeOf(t)!==Object.prototype&&"constructor"in t&&t.constructor)return t.constructor.name}}return e}function $s(...n){const[e,t,i]=n;return typeof e=="string"?{message:e,code:"custom",input:t,inst:i}:{...e}}function uf(n,e){for(const t in e){const i=Object.getOwnPropertyDescriptor(e,t);i.get?Object.defineProperty(n,t,{...i,enumerable:!1}):df(n,t,i.value)}}function fi(n,e,t,i=!0){return Object.defineProperty(n,e,{configurable:!0,writable:!0,enumerable:i,value:t}),t}function Ju(n,e,t){return fi(n,e,t,!1)}function ju(n,e){for(const t in n){const i=n[t];Object.defineProperty(e,t,{configurable:!0,enumerable:!0,get(){return fi(this,t,i(this))},set(s){fi(this,t,s)}})}return e}function df(n,e,t){Object.defineProperty(n,e,{configurable:!0,get(){return this==null?t:fi(this,e,t.bind(this))},set(i){fi(this,e,i)}})}function hf(n,e){const t=Object.getPrototypeOf(n);return e in t?void 0:t}let xa,oi=!1;const ff={configurable:!0,get(){oi=!0}};function at(n,e,t){const i=Object.getPrototypeOf(n._zod);if(e in i&&xa!==n._zod){xa=void 0;return}xa=n._zod,Object.defineProperty(i,e,{configurable:!0,get(){Object.defineProperty(this,e,ff);const s=oi;oi=!1;try{const r=t(this);return oi?delete this[e]:Object.defineProperty(this,e,{configurable:!0,writable:!0,value:r}),oi=oi||s,r}catch(r){throw delete this[e],oi=oi||s,r}},set(s){Object.defineProperty(this,e,{configurable:!0,writable:!0,value:s})}})}function pf(n,e,t,i){const s=hf(n,e);s&&Object.defineProperty(s,e,{configurable:!0,get(){const r={configurable:!0,writable:!0,enumerable:i,value:void 0};return Object.defineProperty(this,e,r),r.value=t(this),Object.defineProperty(this,e,r),r.value},set(r){Object.defineProperty(this,e,{configurable:!0,writable:!0,enumerable:i,value:r})}})}const mf="~constantCatch";function gf(n){const e=()=>n;return e[mf]=!0,e}var Qc;const Sa={value:void 0,enumerable:!1};let el="captureStackTrace"in Error?Error:null;function _f(n){const e=el;if(e){const t=e.stackTraceLimit;if(typeof t=="number"){try{e.stackTraceLimit=0}catch{return el=null,new n}try{return new n}finally{e.stackTraceLimit=t}}}return new n}function te(n,e,t,i){const s={};function r(d){this.def=d,this.constr=h,this.traits=new Set}r.prototype=s;const a=t,o=a&&new WeakSet;function c(d,f){if(d._zod){if(d._zod.traits.has(n))return}else{Sa.value=new r(f);try{Object.defineProperty(d,"_zod",Sa)}finally{Sa.value=void 0}}if(d._zod.traits.add(n),e(d,f),o){const v=Object.getPrototypeOf(d),p=d._zod.constr.prototype;let m=v;for(;m&&m!==p;)m=Object.getPrototypeOf(m);const S=m??v;o.has(S)||(o.add(S),uf(S,a))}const g=h.prototype;for(const v in g)Object.prototype.hasOwnProperty.call(g,v)&&(v in d||(d[v]=g[v].bind(d)))}const l=i?.Parent??Object;class u extends l{}Object.defineProperty(u,"name",{value:n});function h(d){const f=i?.Parent?_f(u):this;c(f,d);const g=f._zod.deferred;if(g){for(const p of g)p();f._zod.deferred=void 0}const v=globalThis.__zod_globalConfig?.postProcessor;return v&&v(f),f}return Object.defineProperty(h,"init",{value:c}),Object.defineProperty(h,Symbol.hasInstance,{value:d=>i?.Parent&&d instanceof i.Parent?!0:d?._zod?.traits?.has(n)}),Object.defineProperty(h,"name",{value:n}),h}class Ai extends Error{constructor(){super("Encountered Promise during synchronous parse. Use .parseAsync() instead.")}}class Qu extends Error{constructor(e){super(`Encountered unidirectional transform during encode: ${e}`),this.name="ZodEncodeError"}}(Qc=globalThis).__zod_globalConfig??(Qc.__zod_globalConfig={});const En=globalThis.__zod_globalConfig;function Dn(n){return n&&Object.assign(En,n),En}function vf(){const n=this._zod;return n.message??(n.message=JSON.stringify(n.def,no,2)),n.message}function xf(n){this._zod.message=n}const Sf={get:vf,set:xf,enumerable:!0,configurable:!0},Ma={value:void 0,enumerable:!1},tl=new WeakSet([Object.prototype,Error.prototype]),Mf=(n,e)=>{n.name="$ZodError",Ma.value=e,Object.defineProperty(n,"issues",Ma),Ma.value=void 0,Object.defineProperty(n,"message",Sf);const t=Object.getPrototypeOf(n);tl.has(t)||(tl.add(t),Object.defineProperty(t,"toString",{configurable:!0,enumerable:!1,get(){const i=()=>this.message;return Object.defineProperty(this,"toString",{value:i,configurable:!0,writable:!0}),i},set(i){Object.defineProperty(this,"toString",{value:i,configurable:!0,writable:!0})}}))},yf=te("$ZodError",Mf);function bf(n,e,t){return Object.prototype.hasOwnProperty.call(n,e)||(e==="__proto__"?Object.defineProperty(n,e,{value:t(),writable:!0,enumerable:!0,configurable:!0}):n[e]=t()),n[e]}function Ef(n,e=t=>t.message){const t={},i=[];for(const s of n.issues)s.path.length>0?bf(t,s.path[0],()=>[]).push(e(s)):i.push(e(s));return{formErrors:i,fieldErrors:t}}function wf(n,e=t=>t.message){const t={_errors:[]},i=(s,r=[])=>{for(const a of s.issues)if(a.code==="invalid_union"&&a.errors.length)a.errors.map(o=>i({issues:o},[...r,...a.path]));else if(a.code==="invalid_key")i({issues:a.issues},[...r,...a.path]);else if(a.code==="invalid_element")i({issues:a.issues},[...r,...a.path]);else{const o=[...r,...a.path];if(o.length===0)t._errors.push(e(a));else{let c=t,l=0;for(;l<o.length;){const u=o[l],h=l===o.length-1;if(u==="_errors"){h&&c._errors.push(e(a)),l++;continue}Object.prototype.hasOwnProperty.call(c,u)||Object.defineProperty(c,u,{value:{_errors:[]},enumerable:!0,writable:!0,configurable:!0});const d=c[u];h&&d._errors.push(e(a)),c=d,l++}}}};return i(n),t}function ua(n,e){return{callee:e?.callee??n,Err:e?.Err}}const ac=n=>{const e=(t,i,s,r)=>{const a=s?{...s,async:!1}:{async:!1},o=t._zod.run({value:i,issues:[]},a);if(o instanceof Promise)throw new Ai;if(o.issues.length){const c=new(r?.Err??n)(o.issues.map(l=>hi(l,a,Dn())));throw Xu(c,r?.callee??e),c}return o.value};return e},oc=n=>{const e=async(t,i,s,r)=>{const a=s?{...s,async:!0}:{async:!0};let o=t._zod.run({value:i,issues:[]},a);if(o instanceof Promise&&(o=await o),o.issues.length){const c=new(r?.Err??n)(o.issues.map(l=>hi(l,a,Dn())));throw Xu(c,r?.callee??e),c}return o.value};return e},cc=n=>(e,t,i)=>{const s=i?{...i,async:!1}:{async:!1},r=e._zod.run({value:t,issues:[]},s);if(r instanceof Promise)throw new Ai;return r.issues.length?ed(n,r.issues,s):{success:!0,data:r.value}};function ed(n,e,t){let i;return{success:!1,get error(){return i||(i=new n(e.map(s=>hi(s,t,Dn()))),e=void 0,t=void 0),i},set error(s){i=s,e=void 0,t=void 0}}}const lc=n=>async(e,t,i)=>{const s=i?{...i,async:!0}:{async:!0};let r=e._zod.run({value:t,issues:[]},s);return r instanceof Promise&&(r=await r),r.issues.length?ed(n,r.issues,s):{success:!0,data:r.value}},Tf=Symbol.for("zod.compile.invalid"),Af=Symbol.for("zod.compile.fallback"),Rf=((n,e,t)=>{const i=n._zod.bag.validator;if(i!==void 0){if(i(e)!==Tf)return!0;if(i.definite===!0&&t===void 0)return!1}return Cf(n,e,t)});function Cf(n,e,t){const i=t?{...t,async:!1,abortEarly:!0}:{async:!1,abortEarly:!0},s=n._zod.bag.fallbackRun;let r;if(s?(i[Af]=!0,r=s({value:e,issues:[]},i)):r=n._zod.run({value:e,issues:[]},i),r instanceof Promise)throw new Ai;return r.issues.length===0}const Pf=async(n,e,t)=>{const i=t?{...t,async:!0,abortEarly:!0}:{async:!0,abortEarly:!0};let s=n._zod.run({value:e,issues:[]},i);return s instanceof Promise&&(s=await s),s.issues.length===0},If=n=>{const e=ac(n),t=(i,s,r,a)=>{const o=r?{...r,direction:"backward"}:{direction:"backward"};return e(i,s,o,ua(t,a))};return t},Lf=n=>{const e=ac(n),t=(i,s,r,a)=>e(i,s,r,ua(t,a));return t},Df=n=>{const e=oc(n),t=async(i,s,r,a)=>{const o=r?{...r,direction:"backward"}:{direction:"backward"};return await e(i,s,o,ua(t,a))};return t},Nf=n=>{const e=oc(n),t=async(i,s,r,a)=>await e(i,s,r,ua(t,a));return t},Uf=n=>(e,t,i)=>{const s=i?{...i,direction:"backward"}:{direction:"backward"};return cc(n)(e,t,s)},Of=n=>(e,t,i)=>cc(n)(e,t,i),Ff=n=>async(e,t,i)=>{const s=i?{...i,direction:"backward"}:{direction:"backward"};return lc(n)(e,t,s)},zf=n=>async(e,t,i)=>lc(n)(e,t,i),kf=/^[cC][0-9a-z]{6,}$/,Bf=/^[0-9a-z]+$/,Gf=/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/,Hf=/^[0-9a-vA-V]{20}$/,Vf=/^[A-Za-z0-9]{27}$/,Wf=/^[a-zA-Z0-9_-]{21}$/;function $f(n){return new RegExp(`^[a-zA-Z0-9_-]{${n}}$`)}const Xf=/^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,Zf=/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,nl=n=>n?new RegExp(`^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-${n}[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$`):/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,qf=/^(?:[A-Za-z0-9_'+\-]+\.)*[A-Za-z0-9_'+\-]*[A-Za-z0-9_+-]@(?:[A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/,Yf="^(?=[\\s\\S]*[\\p{Extended_Pictographic}\\p{Regional_Indicator}\\u20E3])[\\p{Extended_Pictographic}\\p{Emoji_Component}]+$";function Kf(){return new RegExp(Yf,"u")}const Jf=/^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,jf=/^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))$/,Qf=/^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/([0-9]|[1-2][0-9]|3[0-2])$/,ep=/^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/,tp=/^$|^(?:[0-9a-zA-Z+/]{4})*(?:(?:[0-9a-zA-Z+/]{2}==)|(?:[0-9a-zA-Z+/]{3}=))?$/,np=/^(?:[A-Za-z0-9_-]{4})*(?:[A-Za-z0-9_-]{2,3})?$/,ip=/^https?$/,sp=/^\+[1-9]\d{6,14}$/,td="(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))";function rp(n){return new RegExp(`^${n}$`)}const ap=rp(td);function so(n){const e="(?:[01]\\d|2[0-3]):[0-5]\\d";return typeof n.precision=="number"?n.precision===-1?`${e}`:n.precision===0?`${e}:[0-5]\\d`:`${e}:[0-5]\\d\\.\\d{${n.precision}}`:n.seconds?`${e}:[0-5]\\d(?:\\.\\d+)?`:`${e}(?::[0-5]\\d(?:\\.\\d+)?)?`}function op(n){return new RegExp(`^${so(n)}$`)}function cp(n){const e=["Z"];n.offset&&e.push("([+-](?:[01]\\d|2[0-3]):[0-5]\\d)");const t=`${so({precision:n.precision,seconds:!0})}(?:${e.join("|")})`,i=n.local?`${t}|${so({precision:n.precision})}`:t;return new RegExp(`^${td}T(?:${i})$`)}const lp=/^[\s\S]{0,}$/,up=/^-?\d+$/,uc=/^-?\d+(?:\.\d+)?$/,dp=/^(?:true|false)$/i,hp=/^[^A-Z]*$/,fp=/^[^a-z]*$/,tn=te("$ZodCheck",(n,e)=>{var t;n._zod??(n._zod={}),n._zod.def=e,(t=n._zod).onattach??(t.onattach=[])}),dc=n=>{const e=n.value;return!$h(e)&&e.length!==void 0},Zr={number:"number",bigint:"bigint",object:"date"},nd=te("$ZodCheckLessThan",(n,e)=>{tn.init(n,e);const t=Zr[typeof e.value];n._zod.check=i=>{(e.inclusive?i.value<=e.value:i.value<e.value)||i.issues.push({origin:Zr[typeof i.value]??t,code:"too_big",maximum:typeof e.value=="object"?e.value.getTime():e.value,input:i.value,inclusive:e.inclusive,inst:n,continue:!e.abort})}}),id=te("$ZodCheckGreaterThan",(n,e)=>{tn.init(n,e);const t=Zr[typeof e.value];n._zod.check=i=>{(e.inclusive?i.value>=e.value:i.value>e.value)||i.issues.push({origin:Zr[typeof i.value]??t,code:"too_small",minimum:typeof e.value=="object"?e.value.getTime():e.value,input:i.value,inclusive:e.inclusive,inst:n,continue:!e.abort})}}),pp=te("$ZodCheckMultipleOf",(n,e)=>{tn.init(n,e),n._zod.check=t=>{if(typeof t.value!=typeof e.value)throw new Error("Cannot mix number and bigint in multiple_of check.");(typeof t.value=="bigint"?e.value!==BigInt(0)&&t.value%e.value===BigInt(0):Xh(t.value,e.value)===0)||t.issues.push({origin:typeof t.value,code:"not_multiple_of",divisor:e.value,input:t.value,inst:n,continue:!e.abort})}}),mp=te("$ZodCheckNumberFormat",(n,e)=>{tn.init(n,e),e.format=e.format||"float64";const t=e.format?.includes("int"),i=t?"int":"number",[s,r]=Yu[e.format];n._zod.check=a=>{const o=a.value;if(t){if(!Number.isInteger(o)){a.issues.push({expected:i,format:e.format,code:"invalid_type",continue:!1,input:o,inst:n});return}if(!Number.isSafeInteger(o)){o>0?a.issues.push({input:o,code:"too_big",maximum:Number.MAX_SAFE_INTEGER,note:"Integers must be within the safe integer range.",inst:n,origin:i,inclusive:!0,continue:!e.abort}):a.issues.push({input:o,code:"too_small",minimum:Number.MIN_SAFE_INTEGER,note:"Integers must be within the safe integer range.",inst:n,origin:i,inclusive:!0,continue:!e.abort});return}}o<s&&a.issues.push({origin:"number",input:o,code:"too_small",minimum:s,inclusive:!0,inst:n,continue:!e.abort}),o>r&&a.issues.push({origin:"number",input:o,code:"too_big",maximum:r,inclusive:!0,inst:n,continue:!e.abort})}}),gp=te("$ZodCheckMaxLength",(n,e)=>{var t;tn.init(n,e),(t=n._zod.def).when??(t.when=dc),n._zod.check=i=>{const s=i.value,r=s.length;if((typeof s=="string"&&r>e.maximum?sc(s):r)<=e.maximum)return;const o=rc(s);i.issues.push({origin:o,code:"too_big",maximum:e.maximum,inclusive:!0,input:s,inst:n,continue:!e.abort})}}),_p=te("$ZodCheckMinLength",(n,e)=>{var t;tn.init(n,e),(t=n._zod.def).when??(t.when=dc),n._zod.check=i=>{const s=i.value,r=s.length;if((typeof s=="string"&&r>=e.minimum&&r<e.minimum*2?sc(s):r)>=e.minimum)return;const o=rc(s);i.issues.push({origin:o,code:"too_small",minimum:e.minimum,inclusive:!0,input:s,inst:n,continue:!e.abort})}}),vp=te("$ZodCheckLengthEquals",(n,e)=>{var t;tn.init(n,e),(t=n._zod.def).when??(t.when=dc),n._zod.check=i=>{const s=i.value,r=s.length,a=typeof s=="string"&&r>=e.length&&r<=e.length*2?sc(s):r;if(a===e.length)return;const o=rc(s),c=a>e.length;i.issues.push({origin:o,...c?{code:"too_big",maximum:e.length}:{code:"too_small",minimum:e.length},inclusive:!0,exact:!0,input:i.value,inst:n,continue:!e.abort})}}),da=te("$ZodCheckStringFormat",(n,e)=>{var t,i;tn.init(n,e),e.pattern?(t=n._zod).check??(t.check=s=>{e.pattern.lastIndex=0,!e.pattern.test(s.value)&&s.issues.push({origin:"string",code:"invalid_format",format:e.format,input:s.value,...e.pattern?{pattern:e.pattern.toString()}:{},inst:n,continue:!e.abort})}):(i=n._zod).check??(i.check=()=>{})}),xp=te("$ZodCheckRegex",(n,e)=>{da.init(n,e),n._zod.check=t=>{e.pattern.lastIndex=0,!e.pattern.test(t.value)&&t.issues.push({origin:"string",code:"invalid_format",format:"regex",input:t.value,pattern:e.pattern.toString(),inst:n,continue:!e.abort})}}),Sp=te("$ZodCheckLowerCase",(n,e)=>{e.pattern??(e.pattern=hp),da.init(n,e)}),Mp=te("$ZodCheckUpperCase",(n,e)=>{e.pattern??(e.pattern=fp),da.init(n,e)}),yp=te("$ZodCheckIncludes",(n,e)=>{tn.init(n,e);const t=ca(e.includes),i=new RegExp(typeof e.position=="number"?`^.{${e.position},}${t}`:t);e.pattern=i,n._zod.check=s=>{s.value.includes(e.includes,e.position)||s.issues.push({origin:"string",code:"invalid_format",format:"includes",includes:e.includes,input:s.value,inst:n,continue:!e.abort})}}),bp=te("$ZodCheckStartsWith",(n,e)=>{tn.init(n,e);const t=new RegExp(`^${ca(e.prefix)}.*`);e.pattern??(e.pattern=t),n._zod.check=i=>{i.value.startsWith(e.prefix)||i.issues.push({origin:"string",code:"invalid_format",format:"starts_with",prefix:e.prefix,input:i.value,inst:n,continue:!e.abort})}}),Ep=te("$ZodCheckEndsWith",(n,e)=>{tn.init(n,e);const t=new RegExp(`.*${ca(e.suffix)}$`);e.pattern??(e.pattern=t),n._zod.check=i=>{i.value.endsWith(e.suffix)||i.issues.push({origin:"string",code:"invalid_format",format:"ends_with",suffix:e.suffix,input:i.value,inst:n,continue:!e.abort})}}),wp=te("$ZodCheckOverwrite",(n,e)=>{tn.init(n,e),n._zod.check=t=>{t.value=e.tx(t.value)}});class Tp{constructor(e=[],t={}){this.content=[],this.indent=0,this.args=e,this.closed=t}indented(e){this.indent+=1;try{e(this)}finally{this.indent-=1}}write(e){if(typeof e=="function"){e(this,{execution:"sync"}),e(this,{execution:"async"});return}const i=e.split(`
`).filter(a=>a),s=Math.min(...i.map(a=>a.length-a.trimStart().length)),r=i.map(a=>a.slice(s)).map(a=>" ".repeat(this.indent*2)+a);for(const a of r)this.content.push(a)}compile(){const e=Function,t=this?.content??[""];return new e(...Object.keys(this.closed),`return function (${this.args.join(", ")}) {
${t.join(`
`)}
};`)(...Object.values(this.closed))}}const Ap={major:4,minor:6,patch:7},yt=te("$ZodType",(n,e)=>{var t;n??(n={}),n._zod.def=e,n._zod.bag=n._zod.bag||{},n._zod.version=Ap;const i=n._zod.def.checks,s=n._zod.traits.has("$ZodCheck")?[n,...i??[]]:i?.length?[...i]:[];for(const r of s)for(const a of r._zod.onattach)a(n);if(s.length===0)(t=n._zod).deferred??(t.deferred=[]),n._zod.deferred?.push(()=>{n._zod.run=n._zod.parse});else{const r=(o,c,l)=>{if(o.memo)return o;let u=Wn(o),h;for(const d of c){if(d._zod.def.when){if(of(o)||!d._zod.def.when(o))continue}else if(u)continue;const f=o.issues.length,g=d._zod.check(o);if(g instanceof Promise&&l?.async===!1)throw new Ai;if(h||g instanceof Promise)h=(h??Promise.resolve()).then(async()=>{await g,o.issues.length!==f&&(io(o.issues,f,n),u||(u=Wn(o,f)))});else{if(o.issues.length===f)continue;io(o.issues,f,n),u||(u=Wn(o,f))}}return h?h.then(()=>o):o},a=(o,c,l)=>{if(Wn(o))return o.aborted=!0,o;const u=r(c,s,l);if(u instanceof Promise){if(l.async===!1)throw new Ai;return u.then(h=>n._zod.parse(h,l))}return n._zod.parse(u,l)};n._zod.run=(o,c)=>{if(c.skipChecks)return n._zod.parse(o,c);if(c.direction==="backward"){const u=n._zod.parse({value:o.value,issues:[]},{...c,skipChecks:!0});return u instanceof Promise?u.then(h=>a(h,o,c)):a(u,o,c)}const l=n._zod.parse(o,c);if(l instanceof Promise){if(c.async===!1)throw new Ai;return l.then(u=>r(u,s,c))}return r(l,s,c)}}},{get"~standard"(){return Ju(this,"~standard",rd(this))},set"~standard"(n){fi(this,"~standard",n)}}),sd=(n,e)=>n.issues.length?{issues:n.issues.map(t=>hi(t,e,Dn()))}:{value:n.value};async function Rp(n,e){const t={async:!0};return sd(await n._zod.run({value:e,issues:[]},t),t)}function rd(n){return{validate:e=>{const t={async:!1};try{const i=n._zod.run({value:e,issues:[]},t);if(!(i instanceof Promise))return sd(i,t)}catch{}return Rp(n,e)},vendor:"zod",version:1}}const hc=te("$ZodString",(n,e)=>{yt.init(n,e),n._zod.pattern=e.pattern??lp,n._zod.parse=(t,i)=>{if(e.coerce)try{t.value=String(t.value)}catch{}return typeof t.value=="string"||t.issues.push({expected:"string",code:"invalid_type",input:t.value,inst:n}),t}}),mt=te("$ZodStringFormat",(n,e)=>{da.init(n,e),hc.init(n,e)}),Cp=te("$ZodGUID",(n,e)=>{e.pattern??(e.pattern=Zf),mt.init(n,e)}),Pp=te("$ZodUUID",(n,e)=>{if(e.version){const i={v1:1,v2:2,v3:3,v4:4,v5:5,v6:6,v7:7,v8:8}[e.version];if(i===void 0)throw new Error(`Invalid UUID version: "${e.version}"`);e.pattern??(e.pattern=nl(i))}else e.pattern??(e.pattern=nl());mt.init(n,e)}),Ip=te("$ZodEmail",(n,e)=>{e.pattern??(e.pattern=qf),mt.init(n,e)}),ad=1,qr=2;function od(n){try{return typeof URL<"u"&&typeof URL.canParse=="function"?URL.canParse(n):(new URL(n),!0)}catch{return!1}}function Lp(n,e){return!("normalize"in e)&&!("hostname"in e)&&!("protocol"in e)?od(n)||qr:Dp(n,e)}function Dp(n,e){if(!e.normalize&&e.protocol?.source===ip.source&&!/^https?:\/\//i.test(n))return ad;try{if(typeof URL<"u"){const t=URL;if(typeof t.parse=="function")return t.parse(n)??qr}return new URL(n)}catch{return qr}}const Np=/[\t\n\r]/g;function il(n){return n.replace(Np,"")}function Up(n,e){return e.lastIndex=0,e.test(n.hostname)}function Op(n,e){return e.lastIndex=0,e.test(n.protocol.endsWith(":")?n.protocol.slice(0,-1):n.protocol)}const Fp=te("$ZodURL",(n,e)=>{mt.init(n,e),n._zod.check=t=>{try{const i=t.value.trim(),s=Lp(i,e);if(s===ad){t.issues.push({code:"invalid_format",format:"url",note:"Invalid URL format",input:t.value,inst:n,continue:!e.abort});return}if(s===qr){t.issues.push({code:"invalid_format",format:"url",input:t.value,inst:n,continue:!e.abort});return}if(s===!0){t.value=il(i);return}e.hostname&&!Up(s,e.hostname)&&t.issues.push({code:"invalid_format",format:"url",note:"Invalid hostname",pattern:e.hostname.source,input:t.value,inst:n,continue:!e.abort}),e.protocol&&!Op(s,e.protocol)&&t.issues.push({code:"invalid_format",format:"url",note:"Invalid protocol",pattern:e.protocol.source,input:t.value,inst:n,continue:!e.abort}),t.value=e.normalize?s.href:il(i);return}catch{t.issues.push({code:"invalid_format",format:"url",input:t.value,inst:n,continue:!e.abort})}}}),zp=te("$ZodEmoji",(n,e)=>{e.pattern??(e.pattern=Kf()),mt.init(n,e)}),kp=te("$ZodNanoID",(n,e)=>{if(e.length!==void 0&&(!Number.isInteger(e.length)||e.length<1))throw new Error(`Invalid nanoid length: ${e.length}`);e.pattern??(e.pattern=e.length===void 0?Wf:$f(e.length)),mt.init(n,e)}),Bp=te("$ZodCUID",(n,e)=>{e.pattern??(e.pattern=kf),mt.init(n,e)}),Gp=te("$ZodCUID2",(n,e)=>{e.pattern??(e.pattern=Bf),mt.init(n,e)}),Hp=te("$ZodULID",(n,e)=>{e.pattern??(e.pattern=Gf),mt.init(n,e)}),Vp=te("$ZodXID",(n,e)=>{e.pattern??(e.pattern=Hf),mt.init(n,e)}),Wp=te("$ZodKSUID",(n,e)=>{e.pattern??(e.pattern=Vf),mt.init(n,e)}),$p=te("$ZodISODateTime",(n,e)=>{e.pattern??(e.pattern=cp(e)),mt.init(n,e)}),Xp=te("$ZodISODate",(n,e)=>{e.pattern??(e.pattern=ap),mt.init(n,e)}),Zp=te("$ZodISOTime",(n,e)=>{e.pattern??(e.pattern=op(e)),mt.init(n,e)}),qp=te("$ZodISODuration",(n,e)=>{e.pattern??(e.pattern=Xf),mt.init(n,e)}),Yp=te("$ZodIPv4",(n,e)=>{e.pattern??(e.pattern=Jf),mt.init(n,e)}),Kp=/^[0-9a-fA-F:.]+$/;function cd(n){return Kp.test(n)?od(`http://[${n}]`):!1}const Jp=te("$ZodIPv6",(n,e)=>{e.pattern??(e.pattern=jf),mt.init(n,e),n._zod.check=t=>{cd(t.value)||t.issues.push({code:"invalid_format",format:"ipv6",input:t.value,inst:n,continue:!e.abort})}}),jp=te("$ZodCIDRv4",(n,e)=>{e.pattern??(e.pattern=Qf),mt.init(n,e)});function Qp(n){const e=n.split("/");if(e.length!==2)return!1;const[t,i]=e;if(!i)return!1;const s=Number(i);return`${s}`!==i||s<0||s>128?!1:cd(t)}const em=te("$ZodCIDRv6",(n,e)=>{e.pattern??(e.pattern=ep),mt.init(n,e),n._zod.check=t=>{Qp(t.value)||t.issues.push({code:"invalid_format",format:"cidrv6",input:t.value,inst:n,continue:!e.abort})}});function ld(n){if(n==="")return!0;if(/\s/.test(n)||n.length%4!==0)return!1;try{return atob(n),!0}catch{return!1}}const ud=/^[0-9a-zA-Z+/]*={0,2}$/,tm=te("$ZodBase64",(n,e)=>{e.pattern??(e.pattern=ud),mt.init(n,e),n._zod.check=t=>{ld(t.value)||t.issues.push({code:"invalid_format",format:"base64",input:t.value,inst:n,continue:!e.abort})}}),fc=/^[A-Za-z0-9_-]*$/;function nm(n){if(!fc.test(n))return!1;const e=n.replace(/[-_]/g,i=>i==="-"?"+":"/"),t=e.padEnd(Math.ceil(e.length/4)*4,"=");return ld(t)}const im=te("$ZodBase64URL",(n,e)=>{e.pattern??(e.pattern=fc),mt.init(n,e),n._zod.check=t=>{nm(t.value)||t.issues.push({code:"invalid_format",format:"base64url",input:t.value,inst:n,continue:!e.abort})}}),sm=te("$ZodE164",(n,e)=>{e.pattern??(e.pattern=sp),mt.init(n,e)});function rm(n,e=null){try{const t=n.split(".");if(t.length!==3)return!1;const[i]=t;if(!i)return!1;const s=JSON.parse(atob(i));return!("typ"in s&&s?.typ!=="JWT"||!s.alg||e&&(!("alg"in s)||s.alg!==e))}catch{return!1}}const am=te("$ZodJWT",(n,e)=>{mt.init(n,e),n._zod.check=t=>{rm(t.value,e.alg)||t.issues.push({code:"invalid_format",format:"jwt",input:t.value,inst:n,continue:!e.abort})}}),dd=te("$ZodNumber",(n,e)=>{yt.init(n,e),n._zod.pattern=uc,n._zod.parse=(t,i)=>{if(e.coerce)try{t.value=Number(t.value)}catch{}const s=t.value;if(typeof s=="number"&&!Number.isNaN(s)&&Number.isFinite(s))return t;const r=typeof s=="number"?Number.isNaN(s)?"NaN":Number.isFinite(s)?void 0:String(s):void 0;return t.issues.push({expected:"number",code:"invalid_type",input:s,inst:n,...r?{received:r}:{}}),t}}),om=te("$ZodNumberFormat",(n,e)=>{mp.init(n,e),dd.init(n,e)}),cm=te("$ZodBoolean",(n,e)=>{yt.init(n,e),n._zod.pattern=dp,n._zod.parse=(t,i)=>{if(e.coerce)try{t.value=!!t.value}catch{}const s=t.value;return typeof s=="boolean"||t.issues.push({expected:"boolean",code:"invalid_type",input:s,inst:n}),t}}),lm=te("$ZodUnknown",(n,e)=>{yt.init(n,e),n._zod.parse=t=>t}),um=te("$ZodNever",(n,e)=>{yt.init(n,e),n._zod.parse=(t,i)=>(t.issues.push({expected:"never",code:"invalid_type",input:t.value,inst:n}),t)});function dm(n,e){const t=jc(n._zod.def.checks);if(!t.length)return;const i=Math.min(...t.map(r=>r[0])),s=n._zod.parse;n._zod.parse=(r,a)=>{const o=e(r.value);if(o>i&&!a?.skipChecks&&a?.direction!=="backward"){for(const[c,l]of jc(n._zod.def.checks))if(o>c&&l._zod.def.when(r)){const u=r.issues.length;return l._zod.check(r),r.issues[u].continue=!1,io(r.issues,u,n),r}}return s(r,a)}}const hm=n=>Array.isArray(n)?n.length:-1;function sl(n,e,t){n.issues.length&&e.issues.push(...rs(t,n.issues)),e.value[t]=n.value}const fm=te("$ZodArray",(n,e)=>{yt.init(n,e);const t=En.memoizer;t?.attach(n),n._zod.parse=(i,s)=>{const r=i.value;if(!Array.isArray(r))return i.issues.push({expected:"array",code:"invalid_type",input:r,inst:n}),i;i.value=t?t.alloc(n,i,Array(r.length),s):Array(r.length);const a=[],o=s?.abortEarly;for(let c=0;c<r.length;c++){const l=r[c],u=e.element._zod.run({value:l,issues:[]},s);if(u instanceof Promise)a.push(u.then(h=>sl(h,i,c)));else if(sl(u,i,c),o&&u.issues.length!==0&&Wn(u))break}return a.length?Promise.all(a).then(()=>i):i},dm(n,hm)});function Yr(n,e,t,i,s,r){const a=t in i,o=r==="optional";if(!(!a&&o&&s==="optional")){if(n.issues.length){if(s!==void 0&&o&&!a)return;e.issues.push(...rs(t,n.issues))}if(!a&&s===void 0){n.issues.length||e.issues.push({code:"invalid_type",expected:"nonoptional",input:void 0,path:[t]});return}n.value===void 0?(a||s==="defaulted"&&!o)&&(e.value[t]=void 0):e.value[t]=n.value}}const pm=[];function hd(n){const e=Object.keys(n.shape),t=Object.getOwnPropertySymbols(n.shape),i=t.length?t:pm,s=i.length?[...e,...i]:e;for(const a of s)if(!n.shape?.[a]?._zod?.traits?.has("$ZodType"))throw new Error(`Invalid element at key "${String(a)}": expected a Zod schema`);const r=jh(n.shape);return{...n,allKeys:s,symbolKeys:i,keySet:new Set(e),numKeys:e.length,optionalKeys:new Set(r)}}function fd(n,e,t,i,s,r,a){const o=[],c=s.keySet,l=s.catchall._zod,u=l.def.type,h=l.optin,d=l.optout;let f=0;for(const g in e){if(a&&t.issues.length!==f){if(Wn(t,f))break;f=t.issues.length}if(c.has(g))continue;if(g==="__proto__"){u==="never"&&o.push(g);continue}if(u==="never"){o.push(g);continue}const v=l.run({value:e[g],issues:[]},i);v instanceof Promise?n.push(v.then(p=>Yr(p,t,g,e,h,d))):Yr(v,t,g,e,h,d)}return o.length&&t.issues.push({code:"unrecognized_keys",keys:o,input:e,inst:r,continue:!0}),n.length?Promise.all(n).then(()=>t):t}const mm=te("$ZodObject",(n,e)=>{yt.init(n,e);const t=Object.getOwnPropertyDescriptor(e,"shape"),i=t?.get?t.get.raw:e.shape??{};if(i){const l=()=>{const u={...i};return Object.defineProperty(e,"shape",{value:u}),l.raw=u,u};l.raw=i,Object.defineProperty(e,"shape",{get:l})}const s=nc(()=>hd(e));at(n,"propValues",l=>{const u=l.def.shape,h={};for(const d in u){const f=u[d]._zod;if(f.values){Object.prototype.hasOwnProperty.call(h,d)||gi(h,d,new Set);for(const g of f.values)h[d].add(g);f.optin!==void 0&&h[d].add(void 0)}}return h});const r=Xr,a=e.catchall;let o;const c=En.memoizer;c?.attach(n),n._zod.parse=(l,u)=>{o??(o=s.value);const h=l.value;if(!r(h))return l.issues.push({expected:"object",code:"invalid_type",input:h,inst:n}),l;l.value=c?c.alloc(n,l,{},u):{};const d=[],f=o.shape,g=u?.abortEarly;let v=l.issues.length;for(const p of o.allKeys){if(g&&l.issues.length!==v){if(Wn(l,v))break;v=l.issues.length}if(p==="__proto__")continue;const m=f[p],S=m._zod.optin,A=m._zod.optout,b=m._zod.run({value:h[p],issues:[]},u);b instanceof Promise?d.push(b.then(w=>Yr(w,l,p,h,S,A))):Yr(b,l,p,h,S,A)}return a?fd(d,h,l,u,s.value,n,g===!0):d.length?Promise.all(d).then(()=>l):l}}),gm=te("$ZodObjectJIT",(n,e)=>{mm.init(n,e);const t=n._zod.parse,i=nc(()=>hd(e)),s=En.memoizer,r=f=>{const g=i.value,v=g.symbolKeys,p=new Tp(["payload","ctx"],{shape:f,inst:n,memo:s,syms:v}),m=w=>`shape[${w}]._zod.run({ value: input[${w}], issues: [] }, ctx)`,S=(w,E)=>`
          let ${w}_ab = false;
          for (let i = 0; i < ${w}.issues.length; i++) {
            const iss = ${w}.issues[i];
            iss.path = iss.path ? [${E}, ...iss.path] : [${E}];
            payload.issues.push(iss);
            if (iss.continue !== true) ${w}_ab = true;
          }
          if (${w}_ab && ctx && ctx.abortEarly) {
            payload.value = newResult;
            return payload;
          }`;p.write("const input = payload.value;");const A=Object.create(null);let b=0;for(const w of g.allKeys)A[w]=`key_${b++}`;p.write(s?"const newResult = memo.alloc(inst, payload, {}, ctx);":"const newResult = {};");for(const w of g.allKeys){if(w==="__proto__")continue;const E=A[w],_=typeof w=="symbol"?`syms[${v.indexOf(w)}]`:qh(w),y=`${_} in input`,L=f[w],R=L?._zod?.optin,D=R!==void 0,U=L?._zod?.optout==="optional";if(p.write(`const ${E} = ${m(_)};`),D&&U){const V=R==="optional"?`${E}_present`:`${E}.value !== undefined || ${E}_present`;p.write(`
        const ${E}_present = ${y};
        if (!${E}.issues.length || ${E}_present) {
          if (${E}.issues.length) {${S(E,_)}
          }

          if (${V}) {
            newResult[${_}] = ${E}.value;
          }
        }

      `)}else D?(p.write(`
        if (${E}.issues.length) {${S(E,_)}
        }
      `),R==="defaulted"?p.write(`newResult[${_}] = ${E}.value;`):p.write(`
        if (${E}.value !== undefined || ${y}) {
          newResult[${_}] = ${E}.value;
        }
      `)):p.write(`
        const ${E}_present = ${y};
        if (${E}.issues.length) {${S(E,_)}
        }
        if (!${E}_present && !${E}.issues.length) {
          payload.issues.push({
            code: "invalid_type",
            expected: "nonoptional",
            input: undefined,
            path: [${_}]
          });
          if (ctx && ctx.abortEarly) {
            payload.value = newResult;
            return payload;
          }
        }

        if (${E}_present) {
          newResult[${_}] = ${E}.value;
        }

      `)}return p.write("payload.value = newResult;"),p.write("return payload;"),p.compile()};let a;const o=Xr,c=!En.jitless,u=c&&Kh.value,h=e.catchall;let d;n._zod.parse=(f,g)=>{d??(d=i.value);const v=f.value;return o(v)?c&&u&&g?.async===!1&&g.jitless!==!0?(a||(a=r(e.shape)),f=a(f,g),h?fd([],v,f,g,d,n,g?.abortEarly===!0):f):t(f,g):(f.issues.push({expected:"object",code:"invalid_type",input:v,inst:n}),f)}});function rl(n,e,t,i){for(const r of n)if(r.issues.length===0)return e.value=r.value,e;const s=n.filter(r=>!Wn(r));return s.length===1?(e.value=s[0].value,s[0]):(e.issues.push({code:"invalid_union",input:e.value,inst:t,errors:n.map(r=>r.issues.map(a=>hi(a,i,Dn())))}),e)}const _m=te("$ZodUnion",(n,e)=>{yt.init(n,e),at(n,"optin",i=>i.def.options.some(s=>s._zod.optin==="defaulted")?"defaulted":i.def.options.some(s=>s._zod.optin!==void 0)?"optional":void 0),at(n,"optout",i=>i.def.options.some(s=>s._zod.optout==="optional")?"optional":void 0),at(n,"values",i=>{if(i.def.options.every(s=>s._zod.values))return new Set(i.def.options.flatMap(s=>Array.from(s._zod.values)))}),at(n,"pattern",i=>{if(i.def.options.every(s=>s._zod.pattern)){const s=i.def.options.map(r=>r._zod.pattern);return new RegExp(`^(${s.map(r=>ic(r.source)).join("|")})$`)}});const t=e.options.length===1?e.options[0]._zod.run:null;n._zod.parse=(i,s)=>{if(t)return t(i,s);let r=!1;const a=[];for(const o of e.options){const c=o._zod.run({value:i.value,issues:[]},s);if(c instanceof Promise)a.push(c),r=!0;else{if(c.issues.length===0)return c;a.push(c)}}return r?Promise.all(a).then(o=>rl(o,i,n,s)):rl(a,i,n,s)}}),vm=te("$ZodIntersection",(n,e)=>{yt.init(n,e),n._zod.parse=(t,i)=>{const s=t.value,r=e.left._zod.run({value:s,issues:[]},i),a=e.right._zod.run({value:s,issues:[]},i);return r instanceof Promise||a instanceof Promise?Promise.all([r,a]).then(([c,l])=>al(t,c,l)):al(t,r,a)}});function ro(n,e){if(n===e)return{valid:!0,data:n};if(n instanceof Date&&e instanceof Date&&+n==+e)return{valid:!0,data:n};if(ls(n)&&ls(e)){const t=Object.keys(e),i=Object.keys(n).filter(r=>t.indexOf(r)!==-1),s={...n,...e};Object.prototype.hasOwnProperty.call(s,"__proto__")&&delete s.__proto__;for(const r of i){if(r==="__proto__")continue;const a=ro(n[r],e[r]);if(!a.valid)return{valid:!1,mergeErrorPath:[r,...a.mergeErrorPath]};s[r]=a.data}return{valid:!0,data:s}}if(Array.isArray(n)&&Array.isArray(e)){if(n.length!==e.length)return{valid:!1,mergeErrorPath:[]};const t=[];for(let i=0;i<n.length;i++){const s=n[i],r=e[i],a=ro(s,r);if(!a.valid)return{valid:!1,mergeErrorPath:[i,...a.mergeErrorPath]};t.push(a.data)}return{valid:!0,data:t}}return{valid:!1,mergeErrorPath:[]}}function al(n,e,t){const i=new Map;let s;const r=new Map,a=(l,u)=>{let h;if(l.code==="unrecognized_keys"&&!l.path?.length)s??(s=l),h=l.keys;else if(l.code==="invalid_key"&&l.origin==="record"&&l.path?.length===1){const d=String(l.path[0]);r.has(d)||r.set(d,l),h=[d]}else return!1;for(const d of h)i.has(d)||i.set(d,{}),i.get(d)[u]=!0;return!0};for(const l of e.issues)a(l,"l")||n.issues.push(l);for(const l of t.issues)a(l,"r")||n.issues.push(l);const o=[...i].filter(([,l])=>l.l&&l.r).map(([l])=>l);if(o.length){const l=s?o.filter(u=>s.keys.includes(u)):[];l.length&&n.issues.push({...s,keys:l});for(const u of o)!l.includes(u)&&r.has(u)&&n.issues.push(r.get(u))}const c=ro(e.value,t.value);if(!c.valid){if(Wn(n))return n;throw new Error(`Unmergable intersection. Error path: ${JSON.stringify(c.mergeErrorPath)}`)}return n.value=c.data,n}const xm=te("$ZodRecord",(n,e)=>{yt.init(n,e);const t=En.memoizer;t?.attach(n),n._zod.parse=(i,s)=>{const r=i.value;if(!ls(r))return i.issues.push({expected:"record",code:"invalid_type",input:r,inst:n}),i;const a=[],o=e.keyType._zod.values;if(o&&!e.partial){i.value=t?t.alloc(n,i,{},s):{};const c=new Set;for(const u of o)if(typeof u=="string"||typeof u=="number"||typeof u=="symbol"){if(c.add(typeof u=="number"?u.toString():u),u==="__proto__")continue;const h=e.keyType._zod.run({value:u,issues:[]},s);if(h instanceof Promise)throw new Error("Async schemas not supported in object keys currently");if(h.issues.length){i.issues.push({code:"invalid_key",origin:"record",issues:h.issues.map(g=>hi(g,s,Dn())),input:u,path:[u],inst:n});continue}const d=h.value;if(d==="__proto__")continue;const f=e.valueType._zod.run({value:r[u],issues:[]},s);f instanceof Promise?a.push(f.then(g=>{g.issues.length&&i.issues.push(...rs(u,g.issues)),i.value[d]=g.value})):(f.issues.length&&i.issues.push(...rs(u,f.issues)),i.value[d]=f.value)}let l;for(const u in r)if(!c.has(u))if(e.mode==="loose"){if(u==="__proto__")continue;i.value[u]=r[u]}else l=l??[],l.push(u);l&&l.length>0&&i.issues.push({code:"unrecognized_keys",input:r,inst:n,keys:l,continue:!0})}else{i.value=t?t.alloc(n,i,{},s):{};let c;for(const l of Reflect.ownKeys(r)){if(l==="__proto__"||!Object.prototype.propertyIsEnumerable.call(r,l))continue;let u=e.keyType._zod.run({value:l,issues:[]},s);if(u instanceof Promise)throw new Error("Async schemas not supported in object keys currently");if(typeof l=="string"&&uc.test(l)&&u.issues.length){const g=e.keyType._zod.run({value:Number(l),issues:[]},s);if(g instanceof Promise)throw new Error("Async schemas not supported in object keys currently");g.issues.length===0&&(u=g)}if(u.issues.length){e.mode==="loose"?i.value[l]=r[l]:o?(c=c??[],c.push(l)):i.issues.push({code:"invalid_key",origin:"record",issues:u.issues.map(g=>hi(g,s,Dn())),input:l,path:[l],inst:n});continue}const d=u.value;if(d==="__proto__")continue;const f=e.valueType._zod.run({value:r[l],issues:[]},s);f instanceof Promise?a.push(f.then(g=>{g.issues.length&&i.issues.push(...rs(l,g.issues)),i.value[d]=g.value})):(f.issues.length&&i.issues.push(...rs(l,f.issues)),i.value[d]=f.value)}c&&c.length>0&&i.issues.push({code:"unrecognized_keys",input:r,inst:n,keys:c,continue:!0})}return a.length?Promise.all(a).then(()=>i):i}}),Sm=te("$ZodEnum",(n,e)=>{yt.init(n,e);const t=to(e.entries),i=new Set(t);n._zod.values=i,at(n,"pattern",s=>{const r=to(s.def.entries).filter(a=>Jh.has(typeof a));return new RegExp(r.length?`^(${r.map(a=>ca(a.toString())).join("|")})$`:"^[^\\s\\S]$")}),n._zod.parse=(s,r)=>{const a=s.value;return i.has(a)||s.issues.push({code:"invalid_value",values:t,input:a,inst:n}),s}}),Mm=te("$ZodTransform",(n,e)=>{yt.init(n,e),n._zod.optin="optional",En.memoizer?.guard(n),n._zod.parse=(t,i)=>{if(i.direction==="backward")throw new Qu(n.constructor.name);const s=e.transform(t.value,t);if(i.async)return(s instanceof Promise?s:Promise.resolve(s)).then(a=>(t.value=a,t));if(s instanceof Promise)throw new Ai;return t.value=s,t}});function ol(n,e){return n.value=e.issues.length?void 0:e.value,n}const pd=te("$ZodOptional",(n,e)=>{yt.init(n,e),at(n,"optin",t=>t.def.innerType._zod.optin==="defaulted"?"defaulted":"optional"),n._zod.optout="optional",at(n,"values",t=>{const i=t.def.innerType._zod.values;return i?new Set([...i,void 0]):void 0}),at(n,"pattern",t=>{const i=t.def.innerType._zod.pattern;return i?new RegExp(`^(${ic(i.source)})?$`):void 0}),n._zod.parse=(t,i)=>{if(t.value===void 0){if(e.innerType._zod.optin!=="defaulted")return t;const s=e.innerType._zod.run({value:t.value,issues:[]},i);return s instanceof Promise?s.then(r=>ol(t,r)):ol(t,s)}return e.innerType._zod.run(t,i)}}),ym=te("$ZodExactOptional",(n,e)=>{pd.init(n,e),at(n,"values",t=>t.def.innerType._zod.values),at(n,"pattern",t=>t.def.innerType._zod.pattern),n._zod.parse=(t,i)=>e.innerType._zod.run(t,i)}),bm=te("$ZodNullable",(n,e)=>{yt.init(n,e),at(n,"optin",t=>t.def.innerType._zod.optin),at(n,"optout",t=>t.def.innerType._zod.optout),at(n,"pattern",t=>{const i=t.def.innerType._zod.pattern;return i?new RegExp(`^(${ic(i.source)}|null)$`):void 0}),at(n,"values",t=>t.def.innerType._zod.values?new Set([...t.def.innerType._zod.values,null]):void 0),n._zod.parse=(t,i)=>t.value===null?t:e.innerType._zod.run(t,i)}),Em=te("$ZodDefault",(n,e)=>{yt.init(n,e),n._zod.optin="defaulted",at(n,"values",t=>t.def.innerType._zod.values),n._zod.parse=(t,i)=>{if(i.direction==="backward")return e.innerType._zod.run(t,i);if(t.value===void 0)return t.value=e.defaultValue,t;const s=e.innerType._zod.run(t,i);return s instanceof Promise?s.then(r=>cl(r,e)):cl(s,e)}});function cl(n,e){return n.value===void 0&&(n.value=e.defaultValue),n}const wm=te("$ZodPrefault",(n,e)=>{yt.init(n,e),n._zod.optin="defaulted",at(n,"values",t=>t.def.innerType._zod.values),n._zod.parse=(t,i)=>(i.direction==="backward"||t.value===void 0&&(t.value=e.defaultValue),e.innerType._zod.run(t,i))}),Tm=te("$ZodNonOptional",(n,e)=>{yt.init(n,e),at(n,"values",t=>{const i=t.def.innerType._zod.values;return i?new Set([...i].filter(s=>s!==void 0)):void 0}),n._zod.parse=(t,i)=>{const s=e.innerType._zod.run(t,i);return s instanceof Promise?s.then(r=>ll(r,n)):ll(s,n)}});function ll(n,e){return!n.issues.length&&n.value===void 0&&n.issues.push({code:"invalid_type",expected:"nonoptional",input:n.value,inst:e}),n}function ul(n,e,t,i){return e.issues.length?(n.value=t.catchValue({...e,value:n.value,error:{issues:e.issues.map(s=>hi(s,i,Dn()))},input:n.value}),n):(n.value=e.value,e.memo&&(n.memo=!0),n)}const Am=te("$ZodCatch",(n,e)=>{yt.init(n,e),at(n,"optin",t=>t.def.innerType._zod.optin==="defaulted"?"defaulted":"optional"),at(n,"optout",t=>t.def.innerType._zod.optout),at(n,"values",t=>t.def.innerType._zod.values),n._zod.parse=(t,i)=>{if(i.direction==="backward")return e.innerType._zod.run(t,i);const s=e.innerType._zod.run({value:t.value,issues:[]},i);return s instanceof Promise?s.then(r=>ul(t,r,e,i)):ul(t,s,e,i)}}),Rm=te("$ZodPipe",(n,e)=>{yt.init(n,e),at(n,"values",t=>t.def.in._zod.values),at(n,"optin",t=>t.def.in._zod.optin),at(n,"optout",t=>t.def.out._zod.optout),at(n,"propValues",t=>t.def.in._zod.propValues),n._zod.parse=(t,i)=>{if(i.direction==="backward"){const r=e.out._zod.run(t,i);return r instanceof Promise?r.then(a=>sr(a,e.in,i)):sr(r,e.in,i)}const s=e.in._zod.run(t,i);return s instanceof Promise?s.then(r=>sr(r,e.out,i)):sr(s,e.out,i)}});function sr(n,e,t){return n.issues.some(i=>i.code!=="unrecognized_keys")?(n.aborted=!0,n):e._zod.run({value:n.value,issues:n.issues},t)}const Cm=te("$ZodReadonly",(n,e)=>{yt.init(n,e),at(n,"propValues",t=>t.def.innerType._zod.propValues),at(n,"values",t=>t.def.innerType._zod.values),at(n,"optin",t=>t.def.innerType?._zod?.optin),at(n,"optout",t=>t.def.innerType?._zod?.optout),n._zod.parse=(t,i)=>{if(i.direction==="backward")return e.innerType._zod.run(t,i);const s=e.innerType._zod.run(t,i);return s instanceof Promise?s.then(dl):dl(s)}});function dl(n){return n.memo||(n.value=Object.freeze(n.value)),n}const Pm=te("$ZodCustom",(n,e)=>{tn.init(n,e),yt.init(n,e),n._zod.parse=(t,i)=>t,n._zod.check=t=>{const i=t.value,s=e.fn(i);if(s instanceof Promise)return s.then(r=>hl(r,t,i,n));hl(s,t,i,n)}});function hl(n,e,t,i){if(!n){const s={code:"custom",input:t,inst:i,path:[...i._zod.def.path??[]],continue:!i._zod.def.abort};i._zod.def.params&&(s.params=i._zod.def.params),e.issues.push($s(s))}}class Im extends Error{constructor(){super("Cannot parse a reference cycle that closes through a transform"),this.name="ZodCyclicError"}}const ao="~memo",fl=[];function md(n){return n!==null&&typeof n=="object"}function ya(n){return n.map(e=>e.path?{...e,path:e.path.slice()}:{...e})}const gd=new WeakMap,Ds=0,Or=1,zs=2;function Fr(n,e,t){const i=gd.get(n);if(i!==void 0)return i?zs:Ds;if(e.has(n))return zs;e.add(n);let s=Ds;const r=u=>{if(s!==zs&&u?._zod){const h=Fr(u,e);h>s&&(s=h)}},a=(u,h)=>{let d=Ds;for(const f of Reflect.ownKeys(u)){const g=Object.getOwnPropertyDescriptor(u,f);if(!g.enumerable)continue;const v=g.get?Or:g.value?._zod?Fr(g.value,e):Ds;v>d&&(d=v)}return d},o=u=>{u>s&&(s=u)},c=n._zod.def;switch(c.type){case"object":{const u=Vu(c);o(u?a(u):Or),r(c.catchall);break}case"array":r(c.element);break;case"tuple":for(const u of c.items)r(u);r(c.rest);break;case"record":case"map":r(c.keyType),r(c.valueType);break;case"set":r(c.valueType);break;case"union":for(const u of c.options)r(u);break;case"intersection":r(c.left),r(c.right);break;case"optional":case"nullable":case"default":case"prefault":case"catch":case"readonly":case"nonoptional":case"promise":case"success":r(c.innerType);break;case"pipe":r(c.in),r(c.out);break;case"function":r(c.input),r(c.output);break;case"lazy":{const u=c._cachedInner??void 0;o(u?Fr(u,e):Or);break}case"template_literal":case"string":case"number":case"int":case"boolean":case"bigint":case"symbol":case"undefined":case"null":case"void":case"never":case"any":case"unknown":case"date":case"nan":case"enum":case"literal":case"file":case"transform":case"custom":break;default:for(const u in c){const h=Object.getOwnPropertyDescriptor(c,u);if(!h||h.get)continue;const d=h.value;if(!(!d||typeof d!="object")){if(d._zod)r(d);else if(Array.isArray(d))for(const f of d)r(f)}}}return e.delete(n),Lm(n,s)}function Lm(n,e){return e!==Or&&gd.set(n,e===zs),e}function Dm(n,e){let t=n.buckets.get(e);return t||(t=new WeakMap,n.buckets.set(e,t)),t}let rr;const ar=[],Nm={alloc(n,e,t){const i=rr;if(!i)return t;rr=void 0;const s={value:t,issues:null};return i.set(e.value,s),ar.push(s),t},guard(n){var e;(e=n._zod).deferred??(e.deferred=[]),n._zod.deferred.push(()=>{const t=n._zod.parse,i=(s,r)=>{if(r.direction!=="backward"&&Om(r,s.value))throw new Im;return t(s,r)};n._zod.parse=i,n._zod.run===t&&(n._zod.run=i)})},attach(n){var e;let t,i=!1,s,r;(e=n._zod).deferred??(e.deferred=[]),n._zod.deferred.push(()=>{const a=n._zod.parse,o=(c,l)=>{if(t===void 0){const m=Fr(n,new Set);if(m===Ds)return n._zod.parse=a,n._zod.run===o&&(n._zod.run=a),a(c,l);m===zs||i?t=!0:i=!0}const u=c.value;if(!md(u))return a(c,l);let h=l[ao];h||(h={buckets:new WeakMap,backEdges:void 0},l[ao]=h);let d;s===l?d=r:(d=Dm(h,n),s=l,r=d);const f=d.get(u);if(f)return c.value=f.value,f.issues?f.issues.length&&c.issues.push(...ya(f.issues)):(c.memo=!0,h.backEdges??(h.backEdges=new WeakSet),h.backEdges.add(f.value)),c;rr=d;const g=ar.length,v=a(c,l);rr=void 0;const p=ar.length>g?ar.pop():void 0;return v instanceof Promise?v.then(m=>(p&&(p.issues=m.issues.length?ya(m.issues):fl),m)):(p&&(p.issues=v.issues.length?ya(v.issues):fl),v)};n._zod.parse=o,n._zod.run===a&&(n._zod.run=o)})}};function Um(){return Nm}function Om(n,e){const t=n[ao]?.backEdges;return t!==void 0&&md(e)&&t.has(e)}const Fm=()=>{const n={string:{unit:"characters",verb:"to have"},file:{unit:"bytes",verb:"to have"},array:{unit:"items",verb:"to have"},set:{unit:"items",verb:"to have"},map:{unit:"entries",verb:"to have"}};function e(r){return n[r]??null}const t={regex:"input",email:"email address",url:"URL",emoji:"emoji",uuid:"UUID",uuidv4:"UUIDv4",uuidv6:"UUIDv6",nanoid:"nanoid",guid:"GUID",cuid:"cuid",cuid2:"cuid2",ulid:"ULID",xid:"XID",ksuid:"KSUID",datetime:"ISO datetime",date:"ISO date",time:"ISO time",duration:"ISO duration",ipv4:"IPv4 address",ipv6:"IPv6 address",mac:"MAC address",cidrv4:"IPv4 range",cidrv6:"IPv6 range",base64:"base64-encoded string",base64url:"base64url-encoded string",json_string:"JSON string",e164:"E.164 number",currency_code:"currency code",credit_card:"credit card number",iban:"IBAN",jwt:"JWT",template_literal:"input"},i={nan:"NaN"};function s(r,a){return r==="number"&&typeof a=="number"&&!Number.isFinite(a)?String(a):i[r]??r}return r=>{switch(r.code){case"invalid_type":{const a=s(r.expected),o=lf(r.input),c=s(o,r.input);return`Invalid input: expected ${a}, received ${c}`}case"invalid_value":return r.values.length===1?`Invalid input: expected ${qu(r.values[0])}`:`Invalid option: expected one of ${Kc(r.values,"|")}`;case"too_big":{const a=r.exact?"exactly ":r.inclusive?"<=":"<",o=e(r.origin);return o?`Too big: expected ${r.origin??"value"} to have ${a}${r.maximum.toString()} ${o.unit??"elements"}`:`Too big: expected ${r.origin??"value"} to be ${a}${r.maximum.toString()}`}case"too_small":{const a=r.exact?"exactly ":r.inclusive?">=":">",o=e(r.origin);return o?`Too small: expected ${r.origin} to have ${a}${r.minimum.toString()} ${o.unit}`:`Too small: expected ${r.origin} to be ${a}${r.minimum.toString()}`}case"invalid_format":{const a=r;return a.format==="starts_with"?`Invalid string: must start with "${a.prefix}"`:a.format==="ends_with"?`Invalid string: must end with "${a.suffix}"`:a.format==="includes"?`Invalid string: must include "${a.includes}"`:a.format==="regex"?`Invalid string: must match pattern ${a.pattern}`:`Invalid ${t[a.format]??r.format}`}case"not_multiple_of":return`Invalid number: must be a multiple of ${r.divisor}`;case"unrecognized_keys":return`Unrecognized key${r.keys.length>1?"s":""}: ${Kc(r.keys,", ")}`;case"invalid_key":return`Invalid key in ${r.origin}`;case"invalid_union":return r.options&&Array.isArray(r.options)&&r.options.length>0?`Invalid discriminator value. Expected ${r.options.map(o=>`'${o}'`).join(" | ")}`:r.inclusive===!1?"Invalid input: more than one option matched":"Invalid input";case"invalid_element":return`Invalid value in ${r.origin}`;default:return"Invalid input"}}};function zm(){return{localeError:Fm()}}var pl;class km{constructor(){this._map=new WeakMap,this._idmap=new Map}add(e,...t){const i=t[0];return this._map.set(e,i),i&&typeof i=="object"&&"id"in i&&this._idmap.set(i.id,e),this}clear(){return this._map=new WeakMap,this._idmap=new Map,this}remove(e){const t=this._map.get(e);return t&&typeof t=="object"&&"id"in t&&this._idmap.delete(t.id),this._map.delete(e),this}get(e){const t=e._zod.parent;if(t){const i={...this.get(t)??{}};delete i.id;const s={...i,...this._map.get(e)};return Object.keys(s).length?s:void 0}return this._map.get(e)}has(e){return this._map.has(e)}}function Bm(){return new km}(pl=globalThis).__zod_globalRegistry??(pl.__zod_globalRegistry=Bm());const Ns=globalThis.__zod_globalRegistry;function _d(n){return n.checks&&(n.checks=[...n.checks]),n}function Gm(n,e){return new n(_d({type:"string",...Ce(e)}))}function Hm(n,e){return new n({type:"string",format:"email",check:"string_format",abort:!1,...Ce(e)})}function Vm(n,e){return new n({type:"string",format:"guid",check:"string_format",abort:!1,...Ce(e)})}function Wm(n,e){return new n({type:"string",format:"uuid",check:"string_format",abort:!1,...Ce(e)})}function $m(n,e){return new n({type:"string",format:"uuid",check:"string_format",abort:!1,version:"v4",...Ce(e)})}function Xm(n,e){return new n({type:"string",format:"uuid",check:"string_format",abort:!1,version:"v6",...Ce(e)})}function Zm(n,e){return new n({type:"string",format:"uuid",check:"string_format",abort:!1,version:"v7",...Ce(e)})}function qm(n,e){return new n({type:"string",format:"url",check:"string_format",abort:!1,...Ce(e)})}function Ym(n,e){return new n({type:"string",format:"emoji",check:"string_format",abort:!1,...Ce(e)})}function Km(n,e){return new n({type:"string",format:"nanoid",check:"string_format",abort:!1,...Ce(e)})}function Jm(n,e){return new n({type:"string",format:"cuid",check:"string_format",abort:!1,...Ce(e)})}function jm(n,e){return new n({type:"string",format:"cuid2",check:"string_format",abort:!1,...Ce(e)})}function Qm(n,e){return new n({type:"string",format:"ulid",check:"string_format",abort:!1,...Ce(e)})}function e0(n,e){return new n({type:"string",format:"xid",check:"string_format",abort:!1,...Ce(e)})}function t0(n,e){return new n({type:"string",format:"ksuid",check:"string_format",abort:!1,...Ce(e)})}function n0(n,e){return new n({type:"string",format:"ipv4",check:"string_format",abort:!1,...Ce(e)})}function i0(n,e){return new n({type:"string",format:"ipv6",check:"string_format",abort:!1,...Ce(e)})}function s0(n,e){return new n({type:"string",format:"cidrv4",check:"string_format",abort:!1,...Ce(e)})}function r0(n,e){return new n({type:"string",format:"cidrv6",check:"string_format",abort:!1,...Ce(e)})}function a0(n,e){return new n({type:"string",format:"base64",check:"string_format",abort:!1,...Ce(e)})}function o0(n,e){return new n({type:"string",format:"base64url",check:"string_format",abort:!1,...Ce(e)})}function c0(n,e){return new n({type:"string",format:"e164",check:"string_format",abort:!1,...Ce(e)})}function l0(n,e){return new n({type:"string",format:"jwt",check:"string_format",abort:!1,...Ce(e)})}function u0(n,e){return new n({type:"string",format:"datetime",check:"string_format",offset:!1,local:!1,precision:null,...Ce(e)})}function d0(n,e){return new n({type:"string",format:"date",check:"string_format",...Ce(e)})}function h0(n,e){return new n({type:"string",format:"time",check:"string_format",precision:null,...Ce(e)})}function f0(n,e){return new n({type:"string",format:"duration",check:"string_format",...Ce(e)})}function p0(n,e){return new n(_d({type:"number",checks:[],...Ce(e)}))}function m0(n,e){return new n({type:"number",check:"number_format",abort:!1,format:"safeint",...Ce(e)})}function g0(n,e){return new n({type:"boolean",...Ce(e)})}function _0(n){return new n({type:"unknown"})}function v0(n,e){return new n({type:"never",...Ce(e)})}function ml(n,e){return new nd({check:"less_than",...Ce(e),value:n,inclusive:!1})}function ba(n,e){return new nd({check:"less_than",...Ce(e),value:n,inclusive:!0})}function gl(n,e){return new id({check:"greater_than",...Ce(e),value:n,inclusive:!1})}function Ea(n,e){return new id({check:"greater_than",...Ce(e),value:n,inclusive:!0})}function _l(n,e){return new pp({check:"multiple_of",...Ce(e),value:n})}function vd(n,e){return new gp({check:"max_length",...Ce(e),maximum:n})}function Kr(n,e){return new _p({check:"min_length",...Ce(e),minimum:n})}function xd(n,e){return new vp({check:"length_equals",...Ce(e),length:n})}function x0(n,e){return new xp({check:"string_format",format:"regex",...Ce(e),pattern:n})}function S0(n){return new Sp({check:"string_format",format:"lowercase",...Ce(n)})}function M0(n){return new Mp({check:"string_format",format:"uppercase",...Ce(n)})}function y0(n,e){return new yp({check:"string_format",format:"includes",...Ce(e),includes:n})}function b0(n,e){return new bp({check:"string_format",format:"starts_with",...Ce(e),prefix:n})}function E0(n,e){return new Ep({check:"string_format",format:"ends_with",...Ce(e),suffix:n})}function _s(n){return new wp({check:"overwrite",tx:n})}function w0(n){return _s(e=>e.normalize(n))}function T0(){return _s(n=>n.trim())}function A0(){return _s(n=>n.toLowerCase())}function R0(){return _s(n=>n.toUpperCase())}function C0(){return _s(n=>Yh(n))}function P0(n,e,t){return new n({type:"array",element:e,...Ce(t)})}function I0(n,e,t){return new n({type:"custom",check:"custom",fn:e,...Ce(t)})}function L0(n,e){const t=D0(i=>(i.addIssue=s=>{if(typeof s=="string")i.issues.push($s(s,i.value,t._zod.def));else{const r=s;r.fatal&&(r.continue=!1),r.code??(r.code="custom"),"input"in r||(r.input=i.value),r.inst??(r.inst=t),r.continue??(r.continue=!t._zod.def.abort),i.issues.push($s(r))}},n(i.value,i)),e);return t}function D0(n,e){const t=new tn({check:"custom",...Ce(e)});return t._zod.check=n,t}function ks(n,...e){for(const t of e)for(const i of Reflect.ownKeys(t))Object.prototype.propertyIsEnumerable.call(t,i)&&gi(n,i,t[i]);return n}function Sd(n){let e=n?.target??"draft-2020-12";return e==="draft-4"&&(e="draft-04"),e==="draft-7"&&(e="draft-07"),{processors:n.processors??{},metadataRegistry:n?.metadata??Ns,target:e,unrepresentable:n?.unrepresentable??"throw",override:n?.override??(()=>{}),io:n?.io??"output",counter:0,seen:new Map,sharedDefsExtractedFor:void 0,sharedEmitDoneFor:void 0,cycles:n?.cycles??"ref",reused:n?.reused??"inline",intersections:[],deferred:[],external:n?.external??void 0}}function vs(n,e,t,i,s){const r=typeof e.unrepresentable=="function"?e.unrepresentable({zodSchema:n,path:i.path,message:s}):e.unrepresentable;if(r==="any")return!1;if(r===void 0||r==="throw")throw new Error(s);return Object.assign(t,r),!0}function Ct(n,e,t={path:[],schemaPath:[]}){var i;const s=n._zod.def,r=e.seen.get(n);if(r)return r.count++,t.schemaPath.includes(n)&&(r.cycle=t.path),r.schema;const a={schema:{},count:1,cycle:void 0,path:t.path};e.seen.set(n,a),e.sharedDefsExtractedFor=void 0,e.sharedEmitDoneFor=void 0;const o=n._zod.toJSONSchema?.();if(o)a.schema=o;else{const u={...t,schemaPath:[...t.schemaPath,n],path:t.path};if(n._zod.processJSONSchema)n._zod.processJSONSchema(e,a.schema,u);else{const d=a.schema,f=e.processors[s.type];if(!f)throw new Error(`[toJSONSchema]: Non-representable type encountered: ${s.type}`);f(n,e,d,u)}const h=n._zod.parent;h&&(a.ref||(a.ref=h),Ct(h,e,u),e.seen.get(h).isParent=!0)}const c=e.metadataRegistry.get(n);return c&&ks(a.schema,c),e.io==="input"&&Kt(n)&&(delete a.schema.examples,delete a.schema.default),e.io==="input"&&"_prefault"in a.schema&&((i=a.schema).default??(i.default=a.schema._prefault)),delete a.schema._prefault,e.seen.get(n).schema}function vl(n){return n.replace(/~/g,"~0").replace(/\//g,"~1")}function Md(n,e){const t=n.seen.get(e);if(!t)throw new Error("Unprocessed schema. This is a bug in Zod.");if(n.external&&n.sharedDefsExtractedFor===n.external)return;const i=new Map;for(const a of n.seen.entries()){const o=n.metadataRegistry.get(a[0])?.id;if(o){const c=i.get(o);if(c&&c!==a[0])throw new Error(`Duplicate schema id "${o}" detected during JSON Schema conversion. Two different schemas cannot share the same id when converted together.`);i.set(o,a[0])}}const s=a=>{const o=n.target==="draft-2020-12"?"$defs":"definitions";if(n.external){const h=n.external.registry.get(a[0])?.id,d=n.external.uri??(g=>g);if(h)return{ref:d(h)};const f=a[1].defId??a[1].schema.id??`schema${n.counter++}`;return a[1].defId=f,{defId:f,ref:`${d("__shared")}#/${o}/${vl(f)}`}}const c="#",l=`${c}/${o}/`;if(a[1]===t&&!a[1].schema.id)return{ref:c};const u=a[1].schema.id??`__schema${n.counter++}`;return{defId:u,ref:l+vl(u)}},r=a=>{if(a[1].schema.$ref)return;const o=a[1],{ref:c,defId:l}=s(a);o.def={...o.schema},l&&(o.defId=l);const u=o.schema;for(const h in u)delete u[h];u.$ref=c};if(n.cycles==="throw")for(const a of n.seen.entries()){const o=a[1];if(o.cycle)throw new Error(`Cycle detected: #/${o.cycle?.join("/")}/<root>

Set the \`cycles\` parameter to \`"ref"\` to resolve cyclical schemas with defs.`)}for(const a of n.seen.entries()){const o=a[1];if(e===a[0]){r(a);continue}if(n.external){const l=n.external.registry.get(a[0])?.id;if(e!==a[0]&&l){r(a);continue}}if(n.metadataRegistry.get(a[0])?.id){r(a);continue}if(o.cycle){r(a);continue}o.count>1&&n.reused==="ref"&&r(a)}n.external&&(n.sharedDefsExtractedFor=n.external)}function yd(n){const e=n.anyOf;if(!Array.isArray(e)||e.length===0||n.type!==void 0)return;const t=[];for(const i of e){if(!i||typeof i!="object")return;yd(i);const s=Object.keys(i);if(s.length!==1||s[0]!=="type")return;const r=i.type;for(const a of Array.isArray(r)?r:[r]){if(typeof a!="string")return;t.includes(a)||t.push(a)}}delete n.anyOf,n.type=t.length===1?t[0]:t}const bd=new Set(["type","properties","required","additionalProperties"]),xl=["oneOf","anyOf"];function Sl(n){const e=n.additionalProperties;return e===void 0||e===!1||typeof e!="object"||e===null?null:Object.keys(e).length?e:null}function oo(n){const e=[];for(const r of n){if(typeof r!="object"||r.type!=="object")return null;for(const a in r)if(!bd.has(a))return null;e.push(r)}const t={},i=new Set;for(const r of e){for(const a in r.properties){if(Object.prototype.hasOwnProperty.call(t,a))continue;const o=[];for(const l of e){const u=l.properties?.[a]??Sl(l);u!=null&&(o.some(h=>JSON.stringify(h)===JSON.stringify(u))||o.push(u))}const c=o.length===1?o[0]:oo(o)??{allOf:o};gi(t,a,c)}for(const a of r.required??[])i.add(a)}const s={type:"object",properties:t};if(i.size&&(s.required=[...i]),e.every(r=>r.additionalProperties===!1))s.additionalProperties=!1;else{const r=[];for(const a of e){const o=Sl(a);o&&!r.some(c=>JSON.stringify(c)===JSON.stringify(o))&&r.push(o)}r.length===1?s.additionalProperties=r[0]:r.length>1&&(s.additionalProperties={allOf:r})}return s}function N0(n){const e=n.allOf;if(!Array.isArray(e)||e.length<2)return;for(const s of bd)if(s in n)return;const t=e.filter(s=>xl.some(r=>Array.isArray(s[r])));let i=null;if(!t.length)i=oo(e);else{const s=t[0],r=xl.find(c=>Array.isArray(s[c]));if(Object.keys(s).length!==1)return;const a=e.filter(c=>c!==s),o=s[r].map(c=>oo([...a,c]));if(o.some(c=>!c))return;i={[r]:o}}i&&(delete n.allOf,ks(n,i))}function Ed(n,e){const t=n.seen.get(e);if(!t)throw new Error("Unprocessed schema. This is a bug in Zod.");const i=o=>{const c=n.seen.get(o);if(c.ref===null)return;const l=c.def??c.schema,u={...l},h=c.ref;if(c.ref=null,h){i(h);const f=n.seen.get(h),g=f.schema;if(g.$ref&&(n.target==="draft-07"||n.target==="draft-04"||n.target==="openapi-3.0")?(l.allOf=l.allOf??[],l.allOf.push(g)):ks(l,g),ks(l,u),o._zod.parent===h)for(const p in l)p==="$ref"||p==="allOf"||p in u||delete l[p];if(g.$ref&&f.def)for(const p in l)p==="$ref"||p==="allOf"||p in f.def&&JSON.stringify(l[p])===JSON.stringify(f.def[p])&&delete l[p]}const d=o._zod.parent;if(d&&d!==h){i(d);const f=n.seen.get(d);if(f?.schema.$ref&&(l.$ref=f.schema.$ref,f.def))for(const g in l)g==="$ref"||g==="allOf"||g in f.def&&JSON.stringify(l[g])===JSON.stringify(f.def[g])&&delete l[g]}n.override({zodSchema:o,jsonSchema:l,path:c.path??[]})};if(!n.external||n.sharedEmitDoneFor!==n.external){for(const o of[...n.seen.entries()].reverse())i(o[0]);if(n.target!=="openapi-3.0")for(const o of n.seen.entries())yd(o[1].def??o[1].schema);for(const o of n.deferred)o();if(n.intersections.length){const o=new Map;for(const c of n.seen.values())for(const l of[c.schema,c.def]){const u=l?.allOf;if(!Array.isArray(u))continue;const h=o.get(u);h?h.push(l):o.set(u,[l])}for(const c of n.intersections)for(const l of o.get(c)??[])N0(l)}}const s={};if(n.target==="draft-2020-12"?s.$schema="https://json-schema.org/draft/2020-12/schema":n.target==="draft-07"?s.$schema="http://json-schema.org/draft-07/schema#":n.target==="draft-04"?s.$schema="http://json-schema.org/draft-04/schema#":n.target,n.external?.uri){const o=n.external.registry.get(e)?.id;if(!o)throw new Error("Schema is missing an `id` property");s.$id=n.external.uri(o)}ks(s,t.defId?t.schema:t.def??t.schema);const r=n.metadataRegistry.get(e)?.id;r!==void 0&&s.id===r&&delete s.id;const a=n.external?.defs??{};if(!n.external||n.sharedEmitDoneFor!==n.external)for(const o of n.seen.entries()){const c=o[1];c.def&&c.defId&&(c.def.id===c.defId&&delete c.def.id,gi(a,c.defId,c.def))}n.external&&(n.sharedEmitDoneFor=n.external),n.external||Object.keys(a).length>0&&(n.target==="draft-2020-12"?s.$defs=a:s.definitions=a);try{const o=JSON.parse(JSON.stringify(s));return Object.defineProperty(o,"~standard",{value:{...e["~standard"],jsonSchema:{input:Jr(e,"input",n.processors),output:Jr(e,"output",n.processors)}},enumerable:!1,writable:!1}),o}catch{throw new Error("Error converting schema to JSON.")}}function Kt(n,e){const t=e??{seen:new Set};if(t.seen.has(n))return!1;t.seen.add(n);const i=n._zod.def;if(i.type==="transform")return!0;if(i.type==="array")return Kt(i.element,t);if(i.type==="set")return Kt(i.valueType,t);if(i.type==="lazy")return Kt(i.getter(),t);if(i.type==="promise"||i.type==="optional"||i.type==="nonoptional"||i.type==="nullable"||i.type==="readonly"||i.type==="default"||i.type==="prefault"||i.type==="catch")return Kt(i.innerType,t);if(i.type==="intersection")return Kt(i.left,t)||Kt(i.right,t);if(i.type==="record"||i.type==="map")return Kt(i.keyType,t)||Kt(i.valueType,t);if(i.type==="pipe")return n._zod.traits.has("$ZodCodec")?!0:Kt(i.in,t)||Kt(i.out,t);if(i.type==="object"){for(const s in i.shape)if(Kt(i.shape[s],t))return!0;return!1}if(i.type==="union"){for(const s of i.options)if(Kt(s,t))return!0;return!1}if(i.type==="tuple"){for(const s of i.items)if(Kt(s,t))return!0;return!!(i.rest&&Kt(i.rest,t))}return!1}const U0=(n,e={})=>t=>{const i=Sd({...t,processors:e});return Ct(n,i),Md(i,n),Ed(i,n)},Jr=(n,e,t={})=>i=>{const{libraryOptions:s,target:r}=i??{},a=Sd({...s??{},target:r,io:e,processors:t});return Ct(n,a),Md(a,n),Ed(a,n)},us=(n,e,t)=>{(n[e]===void 0||t>n[e])&&(n[e]=t)},ds=(n,e,t)=>{(n[e]===void 0||t<n[e])&&(n[e]=t)},Ml=(n,e)=>{us(n,"minimum",e),ds(n,"maximum",e)},wd=(n,e)=>{n.multipleOf??(n.multipleOf=[]),n.multipleOf.includes(e)||n.multipleOf.push(e)},Td=(n,e)=>{n.patterns??(n.patterns=new Set),n.patterns.add(e)},Ad=(n,e)=>{n.mime=n.mime?n.mime.filter(t=>e.includes(t)):[...e]},Rd=(n,e)=>{n.format=e,e.includes("int")&&(n.isInt=!0)},yl=(n,e)=>us(n,"minimum",e.minimum),bl=(n,e)=>ds(n,"maximum",e.maximum),El=n=>(e,t)=>{Rd(e,t.format);const[i,s]=n[t.format];us(e,"minimum",i),ds(e,"maximum",s)},O0={greater_than:(n,e)=>us(n,e.inclusive?"minimum":"exclusiveMinimum",e.value),less_than:(n,e)=>ds(n,e.inclusive?"maximum":"exclusiveMaximum",e.value),multiple_of:(n,e)=>wd(n,e.value),number_format:El(Yu),bigint_format:El(Qh),min_length:yl,max_length:bl,length_equals:(n,e)=>Ml(n,e.length),min_size:yl,max_size:bl,size_equals:(n,e)=>Ml(n,e.size),string_format:(n,e)=>{Rd(n,e.format),e.pattern&&Td(n,e.pattern),(e.format==="base64"||e.format==="base64url")&&(n.contentEncoding=e.format),(e.local||e.precision===-1)&&(n.laxFormat=!0)},mime_type:(n,e)=>Ad(n,e.mime)};function Mn(n){const e={},t=n._zod.def,i=n._zod.traits.has("$ZodCheck")?[n,...t.checks??[]]:t.checks??[];for(const r of i)O0[r._zod.def.check]?.(e,r._zod.def);const s=n._zod.bag;s.minimum!==void 0&&us(e,"minimum",s.minimum),s.exclusiveMinimum!==void 0&&us(e,"exclusiveMinimum",s.exclusiveMinimum),s.maximum!==void 0&&ds(e,"maximum",s.maximum),s.exclusiveMaximum!==void 0&&ds(e,"exclusiveMaximum",s.exclusiveMaximum),s.multipleOf!==void 0&&wd(e,s.multipleOf),s.format!==void 0&&(e.format??(e.format=s.format),s.format.includes("int")&&(e.isInt=!0)),s.mime&&Ad(e,s.mime);for(const r of s.patterns??[])Td(e,r);return e}const F0={guid:"uuid",url:"uri",datetime:"date-time",json_string:"json-string",regex:""},z0=new Map([[ud,tp],[fc,np]]),Cd=n=>z0.get(n)??n,k0=(n,e,t,i)=>{const s=t;s.type="string";const{minimum:r,maximum:a,format:o,patterns:c,contentEncoding:l,laxFormat:u}=Mn(n);if(typeof r=="number"&&(s.minLength=r),typeof a=="number"&&(s.maxLength=a),o&&(s.format=F0[o]??o,s.format===""&&delete s.format,(o==="time"||u)&&delete s.format),l&&(s.contentEncoding=l),c&&c.size>0){const h=[...c].map(Cd);h.length===1?s.pattern=h[0].source:h.length>1&&(s.allOf=[...h.map(d=>({...e.target==="draft-07"||e.target==="draft-04"||e.target==="openapi-3.0"?{type:"string"}:{},pattern:d.source}))])}},B0=(n,e,t,i)=>{const s=t,{minimum:r,maximum:a,multipleOf:o,exclusiveMaximum:c,exclusiveMinimum:l,isInt:u}=Mn(n);s.type=u?"integer":"number";const h=typeof l=="number"&&l>=(r??Number.NEGATIVE_INFINITY),d=typeof c=="number"&&c<=(a??Number.POSITIVE_INFINITY),f=e.target==="draft-04"||e.target==="openapi-3.0";if(h?f?(s.minimum=l,s.exclusiveMinimum=!0):s.exclusiveMinimum=l:typeof r=="number"&&(s.minimum=r),d?f?(s.maximum=c,s.exclusiveMaximum=!0):s.exclusiveMaximum=c:typeof a=="number"&&(s.maximum=a),o){const g=new Set;for(const m of o)Number.isFinite(m)&&m!==0?g.add(Math.abs(m)):vs(n,e,s,i,`A multipleOf divisor of ${m} cannot be represented in JSON Schema`);const[v,...p]=g;v!==void 0&&(s.multipleOf=v),p.length&&(s.allOf=[...s.allOf??[],...p.map(m=>({multipleOf:m}))])}},G0=(n,e,t,i)=>{t.type="boolean"},H0=(n,e,t,i)=>{t.not={}},V0=(n,e,t,i)=>{},W0=(n,e,t,i)=>{const s=n._zod.def,r=to(s.entries);if(r.length===0){t.not={};return}r.every(a=>typeof a=="number")&&(t.type="number"),r.every(a=>typeof a=="string")&&(t.type="string"),t.enum=r},$0=(n,e,t,i)=>{vs(n,e,t,i,"Custom types cannot be represented in JSON Schema")},X0=(n,e,t,i)=>{vs(n,e,t,i,"Transforms cannot be represented in JSON Schema")},Z0=(n,e,t,i)=>{const s=t,r=n._zod.def,{minimum:a,maximum:o}=Mn(n);typeof a=="number"&&(s.minItems=a),typeof o=="number"&&(s.maxItems=o),s.type="array",s.items=Ct(r.element,e,{...i,path:[...i.path,"items"]})};function jr(n){const e=n._zod.def;return e.type==="pipe"&&e.in._zod.traits.has("$ZodTransform")?jr(e.out):e.type==="catch"?jr(e.innerType):n._zod.optin}const q0=(n,e,t,i)=>{const s=t,r=n._zod.def,a=r.shape;if(Object.getOwnPropertySymbols(a).length&&vs(n,e,s,i,"Symbol keys cannot be represented in JSON Schema"))return;s.type="object",s.properties={};for(const l in a)gi(s.properties,l,Ct(a[l],e,{...i,path:[...i.path,"properties",l]}));const c=[];for(const l of Object.keys(a)){const u=r.shape[l];(e.io==="input"?jr(u)===void 0:u._zod.optout===void 0)&&c.push(l)}c.length>0&&(s.required=c),r.catchall?._zod.def.type==="never"?s.additionalProperties=!1:r.catchall?r.catchall&&(s.additionalProperties=Ct(r.catchall,e,{...i,path:[...i.path,"additionalProperties"]})):e.io==="output"&&(s.additionalProperties=!1)},Y0=(n,e,t,i)=>{const s=n._zod.def,r=s.inclusive===!1,a=s.options.map((o,c)=>Ct(o,e,{...i,path:[...i.path,r?"oneOf":"anyOf",c]}));r?t.oneOf=a:t.anyOf=a},K0=(n,e,t,i)=>{const s=n._zod.def,r=Ct(s.left,e,{...i,path:[...i.path,"allOf",0]}),a=Ct(s.right,e,{...i,path:[...i.path,"allOf",1]}),o=l=>"allOf"in l&&Object.keys(l).length===1,c=[...o(r)?r.allOf:[r],...o(a)?a.allOf:[a]];t.allOf=c,e.intersections.push(c)};function co(n,e,t){if(e.$ref){if(t.has(e))return e;t.add(e);const g=n.get(e)?.def;if(!g)return e;const v=co(n,g,t);return v===g?e:v}for(const g of["anyOf","oneOf"]){const v=e[g];if(!Array.isArray(v))continue;const p=v.map(m=>co(n,m,t));p.some((m,S)=>m!==v[S])&&(e={...e,[g]:p})}const i=Array.isArray(e.type)?e.type:[e.type],s=!i.includes("string")&&i.some(g=>g==="number"||g==="integer"),r=e.enum??(e.const!==void 0?[e.const]:void 0);if(!s&&!r?.some(g=>typeof g=="number"))return e;const{minimum:a,maximum:o,exclusiveMinimum:c,exclusiveMaximum:l,multipleOf:u,format:h,id:d,...f}=e;return f.enum?f.enum=f.enum.map(g=>typeof g=="number"?String(g):g):typeof f.const=="number"&&(f.const=String(f.const)),s&&(f.type="string",r||(f.pattern=(i.includes("number")?uc:up).source)),f}const lo=new WeakMap;function J0(n){const e=new Map;for(const i of n.seen.values())i.def&&!e.has(i.schema)&&e.set(i.schema,i);const t=new Map;for(const i of lo.get(n)??[]){const s=n.seen.get(i),r=(s?.def??s?.schema)?.propertyNames;if(!r||r===!0||t.has(r))continue;const a=co(e,r,new Set);a!==r&&t.set(r,a)}if(t.size)for(const i of n.seen.values())for(const s of[i.schema,i.def]){const r=s&&t.get(s.propertyNames);r&&(s.propertyNames=r)}}const j0=(n,e,t,i)=>{const s=t,r=n._zod.def;s.type="object";const a=r.keyType,o=Mn(a).patterns;if(r.mode==="loose"&&o&&o.size>0){const u=Ct(r.valueType,e,{...i,path:[...i.path,"patternProperties","*"]});s.patternProperties={};for(const h of o)gi(s.patternProperties,Cd(h).source,u)}else{if(e.target==="draft-07"||e.target==="draft-2020-12"){s.propertyNames=Ct(r.keyType,e,{...i,path:[...i.path,"propertyNames"]});let u=lo.get(e);u||(u=[],lo.set(e,u),e.deferred.push(()=>J0(e))),u.push(n)}s.additionalProperties=Ct(r.valueType,e,{...i,path:[...i.path,"additionalProperties"]})}const c=a._zod.values,l=e.io==="input"&&jr(r.valueType)!==void 0;if(c&&!r.partial&&!l){const u=[...c].filter(h=>typeof h=="string"||typeof h=="number");u.length>0&&(s.required=u.map(String))}},Q0=(n,e,t,i)=>{const s=n._zod.def,r=Ct(s.innerType,e,i),a=e.seen.get(n);e.target==="openapi-3.0"?(a.ref=s.innerType,t.nullable=!0):t.anyOf=[r,{type:"null"}]},eg=(n,e,t,i)=>{const s=n._zod.def;Ct(s.innerType,e,i);const r=e.seen.get(n);r.ref=s.innerType},pc=Symbol();function Pd(n,e,t,i,s){let r=!1;const a=JSON.stringify(n,(o,c)=>typeof c!="bigint"?c:(r=!0,null));return r?(vs(e,t,i,s,"BigInt defaults cannot be represented in JSON Schema"),pc):JSON.parse(a)}const tg=(n,e,t,i)=>{const s=n._zod.def;Ct(s.innerType,e,i);const r=e.seen.get(n);r.ref=s.innerType;const a=Pd(s.defaultValue,n,e,t,i);a!==pc&&(t.default=a)},ng=(n,e,t,i)=>{const s=n._zod.def;Ct(s.innerType,e,i);const r=e.seen.get(n);if(r.ref=s.innerType,e.io!=="input")return;const a=Pd(s.defaultValue,n,e,t,i);a!==pc&&(t._prefault=a)},ig=(n,e,t,i)=>{const s=n._zod.def;Ct(s.innerType,e,i);const r=e.seen.get(n);r.ref=s.innerType;let a;try{a=s.catchValue(void 0)}catch{vs(n,e,t,i,"Dynamic catch values are not supported in JSON Schema");return}t.default=a},sg=(n,e,t,i)=>{const s=n._zod.def,r=s.in._zod.traits.has("$ZodTransform"),a=e.io==="input"?r?s.out:s.in:s.out;Ct(a,e,i);const o=e.seen.get(n);o.ref=a},rg=(n,e,t,i)=>{const s=n._zod.def;Ct(s.innerType,e,i);const r=e.seen.get(n);r.ref=s.innerType,t.readOnly=!0},Id=(n,e,t,i)=>{const s=n._zod.def;Ct(s.innerType,e,i);const r=e.seen.get(n);r.ref=s.innerType},wl=new WeakSet([Object.prototype,Error.prototype]);function or(n,e,t){Object.defineProperty(n,e,{configurable:!0,enumerable:!1,get(){const i=t(this);return Object.defineProperty(this,e,{value:i,configurable:!0,writable:!0}),i},set(i){Object.defineProperty(this,e,{value:i,configurable:!0,writable:!0})}})}const ag=(n,e)=>{yf.init(n,e),n.name="ZodError";const t=Object.getPrototypeOf(n);wl.has(t)||(wl.add(t),or(t,"format",i=>s=>wf(i,s)),or(t,"flatten",i=>s=>Ef(i,s)),or(t,"addIssue",i=>s=>{i.issues.push(s),i.message=JSON.stringify(i.issues,no,2)}),or(t,"addIssues",i=>s=>{i.issues.push(...s),i.message=JSON.stringify(i.issues,no,2)}),Object.defineProperty(t,"isEmpty",{configurable:!0,enumerable:!1,get(){return this.issues.length===0}}))},mn=te("ZodError",ag,void 0,{Parent:Error}),og=ac(mn),cg=oc(mn),lg=cc(mn),ug=lc(mn),dg=If(mn),hg=Lf(mn),fg=Df(mn),pg=Nf(mn),mg=Uf(mn),gg=Of(mn),_g=Ff(mn),vg=zf(mn);function xg(){En.localeError||Dn(zm())}function ha(){En.memoizer||Dn({memoizer:Um()})}const bt=te("ZodType",(n,e)=>(xg(),yt.init(n,e),n.def=e,n.type=e.type,n),{check(...n){const e=this.def;return this.clone(rn(e,{checks:[...e.checks??[],...n.map(t=>typeof t=="function"?{_zod:{check:t,def:{check:"custom"},onattach:[]}}:t)]}),{parent:!0})},with(...n){return this.check(...n)},clone(n,e){return _i(this,n,e)},brand(){return this},register(n,e){return n.add(this,e),this},refine(n,e){return this.check(g_(n,e))},superRefine(n,e){return this.check(__(n,e))},overwrite(n){return this.check(_s(n))},optional(){return Cl(this)},exactOptional(){return i_(this)},nullable(){return Pl(this)},nullish(){return Cl(Pl(this))},nonoptional(n){return l_(this,n)},array(){return Pn(this)},or(n){return Jg([this,n])},and(n){return Qg(this,n)},transform(n){return Il(this,n_(n))},default(n){return a_(this,n)},prefault(n){return c_(this,n)},catch(n){return d_(this,n)},pipe(n){return Il(this,n)},readonly(){return p_(this)},describe(n){const e=this.clone();return Ns.add(e,{description:n}),e},meta(...n){if(n.length===0)return Ns.get(this);const e=this.clone();return Ns.add(e,n[0]),e},isOptional(){return this.safeParse(void 0).success},isNullable(){return this.safeParse(null).success},apply(n,...e){return e.length===0?n(this):n(this,...e)},get"~standard"(){return Ju(this,"~standard",{...rd(this),jsonSchema:{input:Jr(this,"input"),output:Jr(this,"output")}})},set"~standard"(n){fi(this,"~standard",n)},parse:function n(e,t){return og(this,e,t,{callee:n})},parseAsync:async function n(e,t){return await cg(this,e,t,{callee:n})},safeParse(n,e){return lg(this,n,e)},async safeParseAsync(n,e){return ug(this,n,e)},get spa(){return this?.safeParseAsync},set spa(n){fi(this,"spa",n)},validate(n,e){return Rf(this,n,e)},validateAsync(n,e){return Pf(this,n,e)},encode:function n(e,t){return dg(this,e,t,{callee:n})},decode:function n(e,t){return hg(this,e,t,{callee:n})},encodeAsync:async function n(e,t){return await fg(this,e,t,{callee:n})},decodeAsync:async function n(e,t){return await pg(this,e,t,{callee:n})},safeEncode(n,e){return mg(this,n,e)},safeDecode(n,e){return gg(this,n,e)},async safeEncodeAsync(n,e){return _g(this,n,e)},async safeDecodeAsync(n,e){return vg(this,n,e)},toJSONSchema(n){return U0(this,{})(n)},get description(){return Ns.get(this)?.description},get _def(){return this._zod.def}}),Ld=te("_ZodString",(n,e)=>{hc.init(n,e),bt.init(n,e),n._zod.processJSONSchema=(t,i,s)=>k0(n,t,i)},ju({format:n=>Mn(n).format??null,minLength:n=>Mn(n).minimum??null,maxLength:n=>Mn(n).maximum??null},{regex(...n){return this.check(x0(...n))},includes(...n){return this.check(y0(...n))},startsWith(...n){return this.check(b0(...n))},endsWith(...n){return this.check(E0(...n))},min(...n){return this.check(Kr(...n))},max(...n){return this.check(vd(...n))},length(...n){return this.check(xd(...n))},nonempty(...n){return this.check(Kr(1,...n))},lowercase(n){return this.check(S0(n))},uppercase(n){return this.check(M0(n))},trim(){return this.check(T0())},normalize(...n){return this.check(w0(...n))},toLowerCase(){return this.check(A0())},toUpperCase(){return this.check(R0())},slugify(){return this.check(C0())}})),Sg=te("ZodString",(n,e)=>{hc.init(n,e),Ld.init(n,e)},{email(n){return this.check(Hm(wg,n))},url(n){return this.check(qm(Ag,n))},jwt(n){return this.check(l0(Hg,n))},emoji(n){return this.check(Ym(Rg,n))},guid(n){return this.check(Vm(Tg,n))},uuid(n){return this.check(Wm(cr,n))},uuidv4(n){return this.check($m(cr,n))},uuidv6(n){return this.check(Xm(cr,n))},uuidv7(n){return this.check(Zm(cr,n))},nanoid(n){return this.check(Km(Cg,n))},cuid(n){return this.check(Jm(Pg,n))},cuid2(n){return this.check(jm(Ig,n))},ulid(n){return this.check(Qm(Lg,n))},base64(n){return this.check(a0(kg,n))},base64url(n){return this.check(o0(Bg,n))},xid(n){return this.check(e0(Dg,n))},ksuid(n){return this.check(t0(Ng,n))},ipv4(n){return this.check(n0(Ug,n))},ipv6(n){return this.check(i0(Og,n))},cidrv4(n){return this.check(s0(Fg,n))},cidrv6(n){return this.check(r0(zg,n))},e164(n){return this.check(c0(Gg,n))},datetime(n){return this.check(u0(Mg,n))},date(n){return this.check(d0(yg,n))},time(n){return this.check(h0(bg,n))},duration(n){return this.check(f0(Eg,n))}});function vt(n){return Gm(Sg,n)}const xt=te("ZodStringFormat",(n,e)=>{mt.init(n,e),Ld.init(n,e)}),Mg=te("ZodISODateTime",(n,e)=>{$p.init(n,e),xt.init(n,e)}),yg=te("ZodISODate",(n,e)=>{Xp.init(n,e),xt.init(n,e)}),bg=te("ZodISOTime",(n,e)=>{Zp.init(n,e),xt.init(n,e)}),Eg=te("ZodISODuration",(n,e)=>{qp.init(n,e),xt.init(n,e)}),wg=te("ZodEmail",(n,e)=>{Ip.init(n,e),xt.init(n,e)}),Tg=te("ZodGUID",(n,e)=>{Cp.init(n,e),xt.init(n,e)}),cr=te("ZodUUID",(n,e)=>{Pp.init(n,e),xt.init(n,e)}),Ag=te("ZodURL",(n,e)=>{Fp.init(n,e),xt.init(n,e)}),Rg=te("ZodEmoji",(n,e)=>{zp.init(n,e),xt.init(n,e)}),Cg=te("ZodNanoID",(n,e)=>{kp.init(n,e),xt.init(n,e)}),Pg=te("ZodCUID",(n,e)=>{Bp.init(n,e),xt.init(n,e)}),Ig=te("ZodCUID2",(n,e)=>{Gp.init(n,e),xt.init(n,e)}),Lg=te("ZodULID",(n,e)=>{Hp.init(n,e),xt.init(n,e)}),Dg=te("ZodXID",(n,e)=>{Vp.init(n,e),xt.init(n,e)}),Ng=te("ZodKSUID",(n,e)=>{Wp.init(n,e),xt.init(n,e)}),Ug=te("ZodIPv4",(n,e)=>{Yp.init(n,e),xt.init(n,e)}),Og=te("ZodIPv6",(n,e)=>{Jp.init(n,e),xt.init(n,e)}),Fg=te("ZodCIDRv4",(n,e)=>{jp.init(n,e),xt.init(n,e)}),zg=te("ZodCIDRv6",(n,e)=>{em.init(n,e),xt.init(n,e)}),kg=te("ZodBase64",(n,e)=>{tm.init(n,e),xt.init(n,e)}),Bg=te("ZodBase64URL",(n,e)=>{im.init(n,e),xt.init(n,e)}),Gg=te("ZodE164",(n,e)=>{sm.init(n,e),xt.init(n,e)}),Hg=te("ZodJWT",(n,e)=>{am.init(n,e),xt.init(n,e)}),Dd=te("ZodNumber",(n,e)=>{dd.init(n,e),bt.init(n,e),n._zod.processJSONSchema=(t,i,s)=>B0(n,t,i,s),n.isFinite=!0},ju({minValue:n=>{const{minimum:e,exclusiveMinimum:t}=Mn(n);return Math.max(e??Number.NEGATIVE_INFINITY,t??Number.NEGATIVE_INFINITY)},maxValue:n=>{const{maximum:e,exclusiveMaximum:t}=Mn(n);return Math.min(e??Number.POSITIVE_INFINITY,t??Number.POSITIVE_INFINITY)},isInt:n=>{const{isInt:e,multipleOf:t}=Mn(n);return!!e||!!t?.some(Number.isSafeInteger)},format:n=>Mn(n).format??null},{gt(n,e){return this.check(gl(n,e))},gte(n,e){return this.check(Ea(n,e))},min(n,e){return this.check(Ea(n,e))},lt(n,e){return this.check(ml(n,e))},lte(n,e){return this.check(ba(n,e))},max(n,e){return this.check(ba(n,e))},int(n){return this.check(Tl(n))},safe(n){return this.check(Tl(n))},positive(n){return this.check(gl(0,n))},nonnegative(n){return this.check(Ea(0,n))},negative(n){return this.check(ml(0,n))},nonpositive(n){return this.check(ba(0,n))},multipleOf(n,e){return this.check(_l(n,e))},step(n,e){return this.check(_l(n,e))},finite(){return this}}));function Be(n){return p0(Dd,n)}const Vg=te("ZodNumberFormat",(n,e)=>{om.init(n,e),Dd.init(n,e)});function Tl(n){return m0(Vg,n)}const Wg=te("ZodBoolean",(n,e)=>{cm.init(n,e),bt.init(n,e),n._zod.processJSONSchema=(t,i,s)=>G0(n,t,i)});function zr(n){return g0(Wg,n)}const $g=te("ZodUnknown",(n,e)=>{lm.init(n,e),bt.init(n,e),n._zod.processJSONSchema=(t,i,s)=>V0()});function Al(){return _0($g)}const Xg=te("ZodNever",(n,e)=>{um.init(n,e),bt.init(n,e),n._zod.processJSONSchema=(t,i,s)=>H0(n,t,i)});function Zg(n){return v0(Xg,n)}const qg=te("ZodArray",(n,e)=>{ha(),fm.init(n,e),bt.init(n,e),n._zod.processJSONSchema=(t,i,s)=>Z0(n,t,i,s),n.element=e.element},{min(n,e){return this.check(Kr(n,e))},nonempty(n){return this.check(Kr(1,n))},max(n,e){return this.check(vd(n,e))},length(n,e){return this.check(xd(n,e))},unwrap(){return this.element}});function Pn(n,e){return P0(qg,n,e)}const Yg=te("ZodObject",(n,e)=>{ha(),gm.init(n,e),bt.init(n,e),n._zod.processJSONSchema=(t,i,s)=>q0(n,t,i,s),pf(n,"shape",t=>t._zod.def.shape,!1)},{keyof(){return Ui(Object.keys(this._zod.def.shape))},catchall(n){return this.clone(rn(this._zod.def,{catchall:n}))},passthrough(){return this.clone(rn(this._zod.def,{catchall:Al()}))},loose(){return this.clone(rn(this._zod.def,{catchall:Al()}))},strict(){return this.clone(rn(this._zod.def,{catchall:Zg()}))},strip(){return this.clone(rn(this._zod.def,{catchall:void 0}))},extend(n){return nf(this,n)},safeExtend(n){return sf(this,n)},merge(n){return rf(this,n)},pick(n){return ef(this,n)},omit(n){return tf(this,n)},partial(...n){return Jc(Nd,this,n[0])},exactPartial(...n){return Jc(Ud,this,n[0],"exactPartial")},required(...n){return af(Od,this,n[0])}});function Jn(n,e){const t={type:"object",shape:n??{},...Ce(e)};return new Yg(t)}const Kg=te("ZodUnion",(n,e)=>{_m.init(n,e),bt.init(n,e),n._zod.processJSONSchema=(t,i,s)=>Y0(n,t,i,s),n.options=e.options});function Jg(n,e){return new Kg({type:"union",options:n,...Ce(e)})}const jg=te("ZodIntersection",(n,e)=>{vm.init(n,e),bt.init(n,e),n._zod.processJSONSchema=(t,i,s)=>K0(n,t,i,s)});function Qg(n,e){return new jg({type:"intersection",left:n,right:e})}const Rl=te("ZodRecord",(n,e)=>{ha(),xm.init(n,e),bt.init(n,e),n._zod.processJSONSchema=(t,i,s)=>j0(n,t,i,s),n.keyType=e.keyType,n.valueType=e.valueType});function e_(n,e,t){return!e||!e._zod?new Rl({type:"record",keyType:vt(),valueType:n,...Ce(e)}):new Rl({type:"record",keyType:n,valueType:e,...Ce(t)})}const uo=te("ZodEnum",(n,e)=>{Sm.init(n,e),bt.init(n,e),n._zod.processJSONSchema=(i,s,r)=>W0(n,i,s),n.enum=e.entries,n.options=[...n._zod.values];const t=new Set(Object.keys(e.entries));n.extract=(i,s)=>{const r={};for(const a of i)if(t.has(a))r[a]=e.entries[a];else throw new Error(`Key ${a} not found in enum`);return new uo({...e,checks:[],...Ce(s),entries:r})},n.exclude=(i,s)=>{const r={...e.entries};for(const a of i)if(t.has(a))delete r[a];else throw new Error(`Key ${a} not found in enum`);return new uo({...e,checks:[],...Ce(s),entries:r})}});function Ui(n,e){const t=Array.isArray(n)?Object.fromEntries(n.map(i=>[i,i])):n;return new uo({type:"enum",entries:t,...Ce(e)})}const t_=te("ZodTransform",(n,e)=>{ha(),Mm.init(n,e),bt.init(n,e),n._zod.processJSONSchema=(t,i,s)=>X0(n,t,i,s),n._zod.parse=(t,i)=>{if(i.direction==="backward")throw new Qu(n.constructor.name);t.addIssue=r=>{if(typeof r=="string")t.issues.push($s(r,t.value,e));else{const a=r;a.fatal&&(a.continue=!1),a.code??(a.code="custom"),"input"in a||(a.input=t.value),a.inst??(a.inst=n),t.issues.push($s(a))}};const s=e.transform(t.value,t);return s instanceof Promise?s.then(r=>(t.value=r,t)):(t.value=s,t)}});function n_(n){return new t_({type:"transform",transform:n})}const Nd=te("ZodOptional",(n,e)=>{pd.init(n,e),bt.init(n,e),n._zod.processJSONSchema=(t,i,s)=>Id(n,t,i,s),n.unwrap=()=>n._zod.def.innerType});function Cl(n){return new Nd({type:"optional",innerType:n})}const Ud=te("ZodExactOptional",(n,e)=>{ym.init(n,e),bt.init(n,e),n._zod.processJSONSchema=(t,i,s)=>Id(n,t,i,s),n.unwrap=()=>n._zod.def.innerType});function i_(n){return new Ud({type:"optional",innerType:n})}const s_=te("ZodNullable",(n,e)=>{bm.init(n,e),bt.init(n,e),n._zod.processJSONSchema=(t,i,s)=>Q0(n,t,i,s),n.unwrap=()=>n._zod.def.innerType});function Pl(n){return new s_({type:"nullable",innerType:n})}const r_=te("ZodDefault",(n,e)=>{Em.init(n,e),bt.init(n,e),n._zod.processJSONSchema=(t,i,s)=>tg(n,t,i,s),n.unwrap=()=>n._zod.def.innerType,n.removeDefault=n.unwrap});function a_(n,e){return new r_({type:"default",innerType:n,get defaultValue(){return typeof e=="function"?e():Zu(e)}})}const o_=te("ZodPrefault",(n,e)=>{wm.init(n,e),bt.init(n,e),n._zod.processJSONSchema=(t,i,s)=>ng(n,t,i,s),n.unwrap=()=>n._zod.def.innerType});function c_(n,e){return new o_({type:"prefault",innerType:n,get defaultValue(){return typeof e=="function"?e():Zu(e)}})}const Od=te("ZodNonOptional",(n,e)=>{Tm.init(n,e),bt.init(n,e),n._zod.processJSONSchema=(t,i,s)=>eg(n,t,i,s),n.unwrap=()=>n._zod.def.innerType});function l_(n,e){return new Od({type:"nonoptional",innerType:n,...Ce(e)})}const u_=te("ZodCatch",(n,e)=>{Am.init(n,e),bt.init(n,e),n._zod.processJSONSchema=(t,i,s)=>ig(n,t,i,s),n.unwrap=()=>n._zod.def.innerType,n.removeCatch=n.unwrap});function d_(n,e){return new u_({type:"catch",innerType:n,catchValue:typeof e=="function"?e:gf(e)})}const h_=te("ZodPipe",(n,e)=>{Rm.init(n,e),bt.init(n,e),n._zod.processJSONSchema=(t,i,s)=>sg(n,t,i,s),n.in=e.in,n.out=e.out});function Il(n,e){return new h_({type:"pipe",in:n,out:e})}const f_=te("ZodReadonly",(n,e)=>{Cm.init(n,e),bt.init(n,e),n._zod.processJSONSchema=(t,i,s)=>rg(n,t,i,s),n.unwrap=()=>n._zod.def.innerType});function p_(n){return new f_({type:"readonly",innerType:n})}const m_=te("ZodCustom",(n,e)=>{Pm.init(n,e),bt.init(n,e),n._zod.processJSONSchema=(t,i,s)=>$0(n,t,i,s)});function g_(n,e={}){return I0(m_,n,e)}function __(n,e){return L0(n,e)}const ho=Ui(["rifle","smg","bazooka","flamethrower","minigun"]),fo=Ui(["medic","demo","sniper"]),v_=Ui(["firepower","fireRate","startingSquad","studMagnet","armor","airstrikeCharge"]),x_=Ui(["carpet_beach","sandbox_trench","kitchen_counter","attic_fortress"]),S_=Ui(["boss_turret","boss_bulldozer","boss_toaster","boss_megatank"]),M_=Jn({id:ho,name:vt().min(1),shortName:vt().min(1),description:vt().min(1),unlockCost:Be().int().nonnegative(),damage:Be().positive(),fireIntervalMs:Be().positive(),projectileSpeed:Be().positive(),projectilesPerVolley:Be().int().positive(),spreadDeg:Be().nonnegative(),splashRadius:Be().nonnegative(),pierce:Be().int().positive(),bulletFrame:vt().min(1),accentColor:vt().min(1)}),y_=Jn({id:fo,name:vt().min(1),callsign:vt().min(1),description:vt().min(1),unlockCost:Be().int().nonnegative(),spriteFrame:vt().min(1),accentColor:vt().min(1)}),b_=Jn({id:v_,name:vt().min(1),description:vt().min(1),maxLevel:Be().int().positive(),baseCost:Be().int().positive(),costStep:Be().int().positive(),perLevelLabel:vt().min(1)}),Fd=Jn({id:Be().int().nonnegative(),title:vt().min(1),operationName:vt().min(1),biome:x_,seed:Be().int().positive(),waveCount:Be().int().positive(),enemyHpScale:Be().positive(),enemySpeedScale:Be().positive(),bossType:S_,bossName:vt().min(1),bossHp:Be().int().positive(),clearBonusStuds:Be().int().nonnegative(),targetSquadFor3Stars:Be().int().positive(),isEndless:zr().default(!1)}),E_=Jn({id:vt().min(1),name:vt().min(1),description:vt().min(1),rewardStuds:Be().int().positive(),icon:vt().min(1)}),w_=Ui(["recruit","standard","veteran"]),T_=Jn({soundEnabled:zr().default(!0),hapticsEnabled:zr().default(!0),reducedMotion:zr().default(!1),difficulty:w_.default("standard")}),A_=Jn({runsPlayed:Be().int().nonnegative().default(0),missionsWon:Be().int().nonnegative().default(0),totalKills:Be().int().nonnegative().default(0),totalGatesFlipped:Be().int().nonnegative().default(0),totalBarrelsPopped:Be().int().nonnegative().default(0),totalAirstrikes:Be().int().nonnegative().default(0),maxSquadReached:Be().int().nonnegative().default(0),bossesMelted:Be().int().nonnegative().default(0),bestEndlessWave:Be().int().nonnegative().default(0),flawlessClears:Be().int().nonnegative().default(0)}),zd=Jn({schemaVersion:Be().int().positive().default(1),studs:Be().int().nonnegative().default(0),xp:Be().int().nonnegative().default(0),highestMissionUnlocked:Be().int().min(1).max(12).default(1),missionStars:e_(vt(),Be().int().min(0).max(3)).default({}),unlockedWeapons:Pn(ho).default(["rifle"]),equippedWeapon:ho.default("rifle"),unlockedSpecialists:Pn(fo).default([]),activeSpecialists:Pn(fo).default([]),upgrades:Jn({firepower:Be().int().min(0).max(5).default(0),fireRate:Be().int().min(0).max(5).default(0),startingSquad:Be().int().min(0).max(5).default(0),studMagnet:Be().int().min(0).max(5).default(0),armor:Be().int().min(0).max(5).default(0),airstrikeCharge:Be().int().min(0).max(5).default(0)}).default({firepower:0,fireRate:0,startingSquad:0,studMagnet:0,armor:0,airstrikeCharge:0}),earnedMedals:Pn(vt()).default([]),stats:A_.default({runsPlayed:0,missionsWon:0,totalKills:0,totalGatesFlipped:0,totalBarrelsPopped:0,totalAirstrikes:0,maxSquadReached:0,bossesMelted:0,bestEndlessWave:0,flawlessClears:0}),settings:T_.default({soundEnabled:!0,hapticsEnabled:!0,reducedMotion:!1,difficulty:"standard"})}),Qr={recruit:{id:"recruit",label:"RECRUIT",tag:"EASIER",description:"Lighter Tan hordes, slower march speed, and forgiving hits.",enemyHpMult:.72,bossHpMult:.75,enemySpeedMult:.86,enemyFireCooldownMult:1.32,shieldCanShoot:!1,collisionDamage:1,heavyCollisionDamage:2,bossRamDamage:2,enemyBulletDamage:1,waveIntervalMs:5600,studRewardMult:1},standard:{id:"standard",label:"STANDARD",tag:"DEFAULT",description:"Tougher Tan swarms, faster advance, and active enemy return fire.",enemyHpMult:1.55,bossHpMult:1.65,enemySpeedMult:1.24,enemyFireCooldownMult:.82,shieldCanShoot:!0,collisionDamage:2,heavyCollisionDamage:3,bossRamDamage:4,enemyBulletDamage:1,waveIntervalMs:4400,studRewardMult:1},veteran:{id:"veteran",label:"VETERAN",tag:"HARDER • +25% STUDS",description:"Relentless elite hordes, lethal volleys, and +25% Brass Studs.",enemyHpMult:2.15,bossHpMult:2.3,enemySpeedMult:1.42,enemyFireCooldownMult:.62,shieldCanShoot:!0,collisionDamage:3,heavyCollisionDamage:4,bossRamDamage:5,enemyBulletDamage:2,waveIntervalMs:3600,studRewardMult:1.25}};function Hn(n){return Qr[n??"standard"]??Qr.standard}const fa=Pn(M_).parse([{id:"rifle",name:"M16 Plastic Rifle",shortName:"M16 RIFLE",description:"Reliable rapid-fire green plastic standard issue.",unlockCost:0,damage:11,fireIntervalMs:200,projectileSpeed:790,projectilesPerVolley:1,spreadDeg:3,splashRadius:0,pierce:1,bulletFrame:"bullet_rifle",accentColor:"#7cb342"},{id:"smg",name:"Twin Toy SMGs",shortName:"TWIN SMG",description:"Double-stream hailstorm that flips red gates fast.",unlockCost:120,damage:9,fireIntervalMs:145,projectileSpeed:820,projectilesPerVolley:2,spreadDeg:10,splashRadius:0,pierce:1,bulletFrame:"bullet_smg",accentColor:"#29b6f6"},{id:"bazooka",name:"Sarge's Toy Bazooka",shortName:"BAZOOKA",description:"High-impact plastic rockets with wide blast splash.",unlockCost:260,damage:36,fireIntervalMs:440,projectileSpeed:640,projectilesPerVolley:1,spreadDeg:2,splashRadius:78,pierce:1,bulletFrame:"bullet_rocket",accentColor:"#ef5350"},{id:"flamethrower",name:"Melt-O-Matic Flamer",shortName:"FLAMER",description:"Wide scorching cone that pierces & melts Tan formations.",unlockCost:440,damage:15,fireIntervalMs:125,projectileSpeed:540,projectilesPerVolley:3,spreadDeg:22,splashRadius:30,pierce:2,bulletFrame:"bullet_flame",accentColor:"#ff7043"},{id:"minigun",name:"Brass Gatling Minigun",shortName:"MINIGUN",description:"Relentless plastic storm. Shreds bosses & gates alike.",unlockCost:680,damage:14,fireIntervalMs:80,projectileSpeed:860,projectilesPerVolley:2,spreadDeg:12,splashRadius:0,pierce:1,bulletFrame:"bullet_rifle",accentColor:"#f5c518"}]),kr=Object.fromEntries(fa.map(n=>[n.id,n])),mc=Pn(y_).parse([{id:"medic",name:'Medic "Doc"',callsign:"DOC",description:"Recovers +2 plastic troops after every wave & reduces collision loss.",unlockCost:160,spriteFrame:"green_medic",accentColor:"#ef5350"},{id:"demo",name:'Demo "Boomer"',callsign:"BOOMER",description:"Every 5th volley launches an explosive mini-rocket into Tan lines.",unlockCost:310,spriteFrame:"green_demo",accentColor:"#ff9800"},{id:"sniper",name:'Sniper "Hawkeye"',callsign:"HAWKEYE",description:"Fires high-velocity piercing bolts that punch straight through shields.",unlockCost:460,spriteFrame:"green_sniper",accentColor:"#26c6da"}]),gc=Pn(b_).parse([{id:"firepower",name:"Heavy Plastic",description:"Boosts all weapon bullet damage.",maxLevel:5,baseCost:45,costStep:50,perLevelLabel:"+18% DMG"},{id:"fireRate",name:"Hair Trigger",description:"Faster volleys for quicker gate flips.",maxLevel:5,baseCost:50,costStep:55,perLevelLabel:"+12% ROF"},{id:"startingSquad",name:"Reinforcements",description:"Deploy with extra plastic troopers on frame 1.",maxLevel:5,baseCost:60,costStep:60,perLevelLabel:"+2 Troops"},{id:"studMagnet",name:"Brass Magnet",description:"Wider stud pickup radius + bonus stud value.",maxLevel:5,baseCost:40,costStep:45,perLevelLabel:"+15% Studs"},{id:"armor",name:"Thick Molding",description:"Higher chance to deflect enemy hits without losing a trooper.",maxLevel:5,baseCost:55,costStep:55,perLevelLabel:"+10% Save"},{id:"airstrikeCharge",name:"Air Support",description:"Toy Biplane Airstrike charges faster and hits harder.",maxLevel:5,baseCost:50,costStep:50,perLevelLabel:"+20% Charge"}]),R_={carpet_beach:{name:"Carpet Beach",bgHex:7228202,laneHex:8871480,stripeHex:6044960,borderHex:3894818,cssAccent:"#8bc34a"},sandbox_trench:{name:"Sandbox Trench",bgHex:13148517,laneHex:14267512,stripeHex:11898194,borderHex:3046706,cssAccent:"#ffb74d"},kitchen_counter:{name:"Kitchen Counter",bgHex:3622735,laneHex:4545124,stripeHex:2503224,borderHex:44225,cssAccent:"#4dd0e1"},attic_fortress:{name:"Attic Fortress",bgHex:4073251,laneHex:5125166,stripeHex:2824984,borderHex:14172949,cssAccent:"#ff7043"}},po=Pn(Fd).parse([{id:1,title:"Beachhead Rug",operationName:"OP 1: CARPET BEACH",biome:"carpet_beach",seed:101,waveCount:4,enemyHpScale:.85,enemySpeedScale:.9,bossType:"boss_turret",bossName:"CPL. TIN-CAN TURRET",bossHp:420,clearBonusStuds:75,targetSquadFor3Stars:16,isEndless:!1},{id:2,title:"Lincoln Log Alley",operationName:"OP 1: CARPET BEACH",biome:"carpet_beach",seed:102,waveCount:5,enemyHpScale:1,enemySpeedScale:.95,bossType:"boss_turret",bossName:"SGT. TWIN-CAN",bossHp:620,clearBonusStuds:95,targetSquadFor3Stars:20,isEndless:!1},{id:3,title:"Toybox Break-Out",operationName:"OP 1: CARPET BEACH",biome:"carpet_beach",seed:103,waveCount:5,enemyHpScale:1.18,enemySpeedScale:1,bossType:"boss_turret",bossName:"CAPT. TIN-CANNON",bossHp:850,clearBonusStuds:120,targetSquadFor3Stars:24,isEndless:!1},{id:4,title:"Bucket Ridge",operationName:"OP 2: SANDBOX TRENCH",biome:"sandbox_trench",seed:201,waveCount:5,enemyHpScale:1.35,enemySpeedScale:1.02,bossType:"boss_bulldozer",bossName:"SGT. BULLDOZER",bossHp:1150,clearBonusStuds:145,targetSquadFor3Stars:26,isEndless:!1},{id:5,title:"Dune Barricade",operationName:"OP 2: SANDBOX TRENCH",biome:"sandbox_trench",seed:202,waveCount:6,enemyHpScale:1.55,enemySpeedScale:1.05,bossType:"boss_bulldozer",bossName:"IRON SCOOP",bossHp:1480,clearBonusStuds:170,targetSquadFor3Stars:28,isEndless:!1},{id:6,title:"Sandcastle Siege",operationName:"OP 2: SANDBOX TRENCH",biome:"sandbox_trench",seed:203,waveCount:6,enemyHpScale:1.78,enemySpeedScale:1.08,bossType:"boss_bulldozer",bossName:"GEN. DOZER PRIME",bossHp:1850,clearBonusStuds:200,targetSquadFor3Stars:32,isEndless:!1},{id:7,title:"Linoleum Ambush",operationName:"OP 3: KITCHEN COUNTER",biome:"kitchen_counter",seed:301,waveCount:6,enemyHpScale:2,enemySpeedScale:1.1,bossType:"boss_toaster",bossName:"THE TOASTER MECH",bossHp:2300,clearBonusStuds:230,targetSquadFor3Stars:34,isEndless:!1},{id:8,title:"Cereal Box Canyon",operationName:"OP 3: KITCHEN COUNTER",biome:"kitchen_counter",seed:302,waveCount:6,enemyHpScale:2.25,enemySpeedScale:1.12,bossType:"boss_toaster",bossName:"CHROME CRISP-9000",bossHp:2750,clearBonusStuds:260,targetSquadFor3Stars:36,isEndless:!1},{id:9,title:"Pantry Blitz",operationName:"OP 3: KITCHEN COUNTER",biome:"kitchen_counter",seed:303,waveCount:7,enemyHpScale:2.55,enemySpeedScale:1.15,bossType:"boss_toaster",bossName:"INFERNO TOASTER",bossHp:3300,clearBonusStuds:300,targetSquadFor3Stars:40,isEndless:!1},{id:10,title:"Battery Bunker",operationName:"OP 4: ATTIC FORTRESS",biome:"attic_fortress",seed:401,waveCount:7,enemyHpScale:2.9,enemySpeedScale:1.16,bossType:"boss_megatank",bossName:"TAN IRONCLAD",bossHp:3900,clearBonusStuds:340,targetSquadFor3Stars:42,isEndless:!1},{id:11,title:"Workbench Gauntlet",operationName:"OP 4: ATTIC FORTRESS",biome:"attic_fortress",seed:402,waveCount:7,enemyHpScale:3.3,enemySpeedScale:1.18,bossType:"boss_megatank",bossName:"COL. PLASTIC-CRUSHER",bossHp:4600,clearBonusStuds:390,targetSquadFor3Stars:45,isEndless:!1},{id:12,title:"Plastro's Last Stand",operationName:"OP 4: ATTIC FORTRESS",biome:"attic_fortress",seed:403,waveCount:8,enemyHpScale:3.8,enemySpeedScale:1.2,bossType:"boss_megatank",bossName:"PLASTRO'S MEGA-TANK",bossHp:5600,clearBonusStuds:500,targetSquadFor3Stars:48,isEndless:!1}]),kd=Fd.parse({id:0,title:"Endless Toybox Blitz",operationName:"ENDLESS SURVIVAL",biome:"carpet_beach",seed:9001,waveCount:999,enemyHpScale:1.1,enemySpeedScale:1,bossType:"boss_turret",bossName:"ENDLESS BOSS",bossHp:900,clearBonusStuds:0,targetSquadFor3Stars:30,isEndless:!0});function Bs(n){return n===0?kd:po.find(e=>e.id===n)??po[0]}const mo=Pn(E_).parse([{id:"first_victory",name:"Boot Camp Grad",description:"Clear your first Operation.",rewardStuds:60,icon:"🎖️"},{id:"gate_flipper",name:"Gate Flipper",description:"Flip 10 hostile Red gates into Blue.",rewardStuds:80,icon:"🔄"},{id:"swarm_30",name:"Plastic Swarm",description:"Command 30+ troopers at once.",rewardStuds:100,icon:"🪖"},{id:"swarm_60",name:"Toybox Legion",description:"Command 60+ troopers at once.",rewardStuds:180,icon:"⭐"},{id:"barrel_popper",name:"Demolitions",description:"Detonate 15 explosive red barrels.",rewardStuds:90,icon:"💥"},{id:"air_ace",name:"Biplane Ace",description:"Call in 5 Tactical Airstrikes.",rewardStuds:90,icon:"✈️"},{id:"boss_hunter",name:"Plastic Melter",description:"Melt 5 Tan Empire Bosses.",rewardStuds:150,icon:"🔥"},{id:"flawless_op",name:"Untouchable",description:"Earn a 3-Star clear on any mission.",rewardStuds:120,icon:"🏆"},{id:"kill_250",name:"Tan Sweeper",description:"Melt 250 Tan troopers total.",rewardStuds:120,icon:"🎯"},{id:"armory_collector",name:"Full Arsenal",description:"Unlock 3 different weapons.",rewardStuds:150,icon:"🔫"},{id:"endless_10",name:"Toybox Veteran",description:"Reach Wave 10 in Endless Toybox.",rewardStuds:200,icon:"♾️"},{id:"campaign_hero",name:"Sarge's Hero",description:"Defeat Plastro's Mega-Tank (Mission 12).",rewardStuds:400,icon:"👑"}]),lr=[{title:"PRIVATE",minXp:0,badge:"I"},{title:"CORPORAL",minXp:120,badge:"II"},{title:"SERGEANT",minXp:320,badge:"III"},{title:"LIEUTENANT",minXp:650,badge:"★"},{title:"CAPTAIN",minXp:1150,badge:"★★"},{title:"MAJOR",minXp:1850,badge:"✦"},{title:"COLONEL",minXp:2800,badge:"🦅"},{title:"GENERAL",minXp:4200,badge:"★★★★"}];function wa(n){let e=0;for(let r=0;r<lr.length;r++)n>=lr[r].minXp&&(e=r);const t=lr[e],i=lr[e+1]??null,s=i?Math.min(1,Math.max(0,(n-t.minXp)/(i.minXp-t.minXp))):1;return{current:t,next:i,progress:s,index:e}}function _c(n,e){return n.baseCost+e*n.costStep}const Bd="plastic_platoon_save_v1";function Ll(){return zd.parse({})}function C_(){try{const n=localStorage.getItem(Bd);if(!n)return Ll();const e=JSON.parse(n);return zd.parse(e)}catch{return Ll()}}function Dl(n){try{localStorage.setItem(Bd,JSON.stringify(n))}catch{}}function ti(n){return{damageMultiplier:1+n.upgrades.firepower*.18,fireRateMultiplier:1+n.upgrades.fireRate*.12,startingSquad:3+n.upgrades.startingSquad*2,studValueMultiplier:1+n.upgrades.studMagnet*.15,studMagnetRadius:95+n.upgrades.studMagnet*28,armorSaveChance:Math.min(.55,n.upgrades.armor*.1),airstrikeChargeMultiplier:1+n.upgrades.airstrikeCharge*.2,airstrikeDamage:180+n.upgrades.airstrikeCharge*55}}function P_(n,e){const t=gc.find(r=>r.id===e);if(!t)return null;const i=n.upgrades[e];if(i>=t.maxLevel)return null;const s=_c(t,i);return n.studs<s?null:{...n,studs:n.studs-s,upgrades:{...n.upgrades,[e]:i+1}}}function I_(n,e){const t=fa.find(i=>i.id===e);return t?n.unlockedWeapons.includes(e)?{...n,equippedWeapon:e}:n.studs<t.unlockCost?null:{...n,studs:n.studs-t.unlockCost,unlockedWeapons:[...n.unlockedWeapons,e],equippedWeapon:e}:null}function L_(n,e){const t=mc.find(i=>i.id===e);if(!t)return null;if(n.unlockedSpecialists.includes(e)){const i=n.activeSpecialists.includes(e)?n.activeSpecialists.filter(s=>s!==e):[...n.activeSpecialists,e];return{...n,activeSpecialists:i}}return n.studs<t.unlockCost?null:{...n,studs:n.studs-t.unlockCost,unlockedSpecialists:[...n.unlockedSpecialists,e],activeSpecialists:[...n.activeSpecialists,e]}}function D_(n){const e=[],t=s=>n.earnedMedals.includes(s),i=[["first_victory",n.stats.missionsWon>=1],["gate_flipper",n.stats.totalGatesFlipped>=10],["swarm_30",n.stats.maxSquadReached>=30],["swarm_60",n.stats.maxSquadReached>=60],["barrel_popper",n.stats.totalBarrelsPopped>=15],["air_ace",n.stats.totalAirstrikes>=5],["boss_hunter",n.stats.bossesMelted>=5],["flawless_op",n.stats.flawlessClears>=1],["kill_250",n.stats.totalKills>=250],["armory_collector",n.unlockedWeapons.length>=3],["endless_10",n.stats.bestEndlessWave>=10],["campaign_hero",(n.missionStars[12]??0)>=1]];for(const[s,r]of i)if(r&&!t(s)){const a=mo.find(o=>o.id===s);a&&e.push(a)}return e}function N_(n,e){const t=Bs(e.missionId);let i=0;!t.isEndless&&e.victory&&(i=1,e.endingSquad>=Math.ceil(t.targetSquadFor3Stars*.55)&&(i=2),(e.endingSquad>=t.targetSquadFor3Stars||e.troopsLost<=2)&&(i=3));const s=n.missionStars[String(e.missionId)]??0,r=!t.isEndless&&e.victory&&s===0,a=!t.isEndless&&e.victory?r?t.clearBonusStuds:Math.round(t.clearBonusStuds*.45):0,o=e.kills*2+e.wavesCleared*14+(e.victory?65:15)+e.bossesMelted*40,c={...n.missionStars};!t.isEndless&&i>s&&(c[String(e.missionId)]=i);const l=!t.isEndless&&e.victory&&e.missionId===n.highestMissionUnlocked&&n.highestMissionUnlocked<12,u=l?n.highestMissionUnlocked+1:n.highestMissionUnlocked,h=!t.isEndless&&e.victory&&e.missionId===3&&s===0,d={...n,studs:n.studs+e.studsCollected+a,xp:n.xp+o,highestMissionUnlocked:u,missionStars:c,stats:{runsPlayed:n.stats.runsPlayed+1,missionsWon:n.stats.missionsWon+(e.victory?1:0),totalKills:n.stats.totalKills+e.kills,totalGatesFlipped:n.stats.totalGatesFlipped+e.gatesFlipped,totalBarrelsPopped:n.stats.totalBarrelsPopped+e.barrelsPopped,totalAirstrikes:n.stats.totalAirstrikes+e.airstrikesUsed,maxSquadReached:Math.max(n.stats.maxSquadReached,e.maxSquad),bossesMelted:n.stats.bossesMelted+e.bossesMelted,bestEndlessWave:t.isEndless?Math.max(n.stats.bestEndlessWave,e.wavesCleared):n.stats.bestEndlessWave,flawlessClears:n.stats.flawlessClears+(i===3?1:0)}},f=D_(d),g=f.reduce((p,m)=>p+m.rewardStuds,0);return{state:{...d,studs:d.studs+g,earnedMedals:[...d.earnedMedals,...f.map(p=>p.id)]},starsEarned:i,clearBonus:a,medalBonus:g,totalStudsGained:e.studsCollected+a+g,xpGained:o,newlyEarnedMedals:f,unlockedNextMission:l,unlockedEndless:h}}function Nl(n){let e=1/0,t="Maxed Out!",i=!1;for(const s of gc){const r=n.upgrades[s.id];if(r<s.maxLevel){const a=_c(s,r);n.studs>=a&&(i=!0),a<e&&(e=a,t=`${s.name} Lv.${r+1}`)}}for(const s of fa)n.unlockedWeapons.includes(s.id)||(n.studs>=s.unlockCost&&(i=!0),s.unlockCost<e&&(e=s.unlockCost,t=s.name));for(const s of mc)n.unlockedSpecialists.includes(s.id)||(n.studs>=s.unlockCost&&(i=!0),s.unlockCost<e&&(e=s.unlockCost,t=s.name));return{canAffordSomething:i,closestLabel:t,studsNeeded:e===1/0?0:Math.max(0,e-n.studs)}}const vc="187",U_=0,Ul=1,O_=2,Br=1,Gd=2,Us=3,Pi=0,jt=1,Vn=2,as=0,Gs=1,Ol=2,Fl=3,zl=4,F_=5,ss=100,z_=101,k_=102,B_=103,G_=104,H_=200,V_=201,W_=202,$_=203,Hd=204,Vd=205,X_=206,Z_=207,q_=208,Y_=209,K_=210,J_=211,j_=212,Q_=213,ev=214,go=0,_o=1,vo=2,Xs=3,xo=4,So=5,Mo=6,yo=7,xc=0,tv=1,nv=2,Xn=0,Wd=1,$d=2,Xd=3,Sc=4,Zd=5,qd=6,Yd=7,Kd=300,hs=301,Zs=302,Ta=303,Aa=304,pi=1e3,$n=1001,bo=1002,Gt=1003,iv=1004,ur=1005,en=1006,Ra=1007,ui=1008,an=1009,Jd=1010,jd=1011,qs=1012,Mc=1013,Nn=1014,yn=1015,Un=1016,yc=1017,bc=1018,fs=1020,Qd=35902,eh=35899,th=1021,nh=1022,In=1023,mi=1026,di=1027,Ec=1028,wc=1029,Ii=1030,Tc=1031,Ac=1033,Gr=33776,Hr=33777,Vr=33778,Wr=33779,Eo=35840,wo=35841,To=35842,Ao=35843,Ro=36196,Co=37492,Po=37496,Io=37488,Lo=37489,ea=37490,Do=37491,No=37808,Uo=37809,Oo=37810,Fo=37811,zo=37812,ko=37813,Bo=37814,Go=37815,Ho=37816,Vo=37817,Wo=37818,$o=37819,Xo=37820,Zo=37821,qo=36492,Yo=36494,Ko=36495,Jo=36283,jo=36284,ta=36285,Qo=36286,sv=3200,na=0,rv=1,li="",Xt="srgb",ia="srgb-linear",sa="linear",rt="srgb",Ca=7680,av=519,ov=512,cv=513,lv=514,ih=515,uv=516,dv=517,sh=518,rh=519,ah=35044,kl="300 es",bn=2e3,Ys=2001;function hv(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function ra(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function fv(){const n=ra("canvas");return n.style.display="block",n}const Bl={};function aa(...n){const e="THREE."+n.shift();console.log(e,...n)}function oh(n){const e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function De(...n){n=oh(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Qe(...n){n=oh(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function os(...n){const e=n.join(" ");e in Bl||(Bl[e]=!0,De(...n))}function pv(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}const mv={[go]:go,[vo]:Mo,[xo]:xo,[Xs]:So,[_o]:_o,[Mo]:vo,[yo]:yo,[So]:Xs};class Oi{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const s=i[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const Wt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Gl=1234567;const Hs=Math.PI/180,Ks=180/Math.PI;function vi(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Wt[n&255]+Wt[n>>8&255]+Wt[n>>16&255]+Wt[n>>24&255]+"-"+Wt[e&255]+Wt[e>>8&255]+"-"+Wt[e>>16&15|64]+Wt[e>>24&255]+"-"+Wt[t&63|128]+Wt[t>>8&255]+"-"+Wt[t>>16&255]+Wt[t>>24&255]+Wt[i&255]+Wt[i>>8&255]+Wt[i>>16&255]+Wt[i>>24&255]).toLowerCase()}function Ze(n,e,t){return Math.max(e,Math.min(t,n))}function Rc(n,e){return(n%e+e)%e}function gv(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function _v(n,e,t){return n!==e?(t-n)/(e-n):0}function Vs(n,e,t){return(1-t)*n+t*e}function vv(n,e,t,i){return Vs(n,e,1-Math.exp(-t*i))}function xv(n,e=1){return e-Math.abs(Rc(n,e*2)-e)}function Sv(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Mv(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function yv(n,e){return n+Math.floor(Math.random()*(e-n+1))}function bv(n,e){return n+Math.random()*(e-n)}function Ev(n){return n*(.5-Math.random())}function wv(n){n!==void 0&&(Gl=n);let e=Gl+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Tv(n){return n*Hs}function Av(n){return n*Ks}function Rv(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function Cv(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function ch(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Pv(n,e,t,i,s){const r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+i)/2),u=a((e+i)/2),h=r((e-i)/2),d=a((e-i)/2),f=r((i-e)/2),g=a((i-e)/2);switch(s){case"XYX":n.set(o*u,c*h,c*d,o*l);break;case"YZY":n.set(c*d,o*u,c*h,o*l);break;case"ZXZ":n.set(c*h,c*d,o*u,o*l);break;case"XZX":n.set(o*u,c*g,c*f,o*l);break;case"YXY":n.set(c*f,o*u,c*g,o*l);break;case"ZYZ":n.set(c*g,c*f,o*u,o*l);break;default:De("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function pa(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Cc(n,e){if(e.constructor===Float32Array)return n;const t=pa(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Pc(n,e){if(e.constructor===Float32Array)return n;const t=pa(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}const zt={DEG2RAD:Hs,RAD2DEG:Ks,generateUUID:vi,clamp:Ze,euclideanModulo:Rc,mapLinear:gv,inverseLerp:_v,lerp:Vs,damp:vv,pingpong:xv,smoothstep:Sv,smootherstep:Mv,randInt:yv,randFloat:bv,randFloatSpread:Ev,seededRandom:wv,degToRad:Tv,radToDeg:Av,isPowerOfTwo:Rv,ceilPowerOfTwo:Cv,floorPowerOfTwo:ch,setQuaternionFromProperEuler:Pv,normalize:Pc,denormalize:Cc};class Ne{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ze(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Ze(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class xs{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let c=i[s+0],l=i[s+1],u=i[s+2],h=i[s+3],d=r[a+0],f=r[a+1],g=r[a+2],v=r[a+3];if(h!==v||c!==d||l!==f||u!==g){let p=c*d+l*f+u*g+h*v;p<0&&(d=-d,f=-f,g=-g,v=-v,p=-p);let m=1-o;if(p<.9995){const S=Math.acos(p),A=Math.sin(S);m=Math.sin(m*S)/A,o=Math.sin(o*S)/A,c=c*m+d*o,l=l*m+f*o,u=u*m+g*o,h=h*m+v*o}else{c=c*m+d*o,l=l*m+f*o,u=u*m+g*o,h=h*m+v*o;const S=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=S,l*=S,u*=S,h*=S}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,s,r,a){const o=i[s],c=i[s+1],l=i[s+2],u=i[s+3],h=r[a],d=r[a+1],f=r[a+2],g=r[a+3];return e[t]=o*g+u*h+c*f-l*d,e[t+1]=c*g+u*d+l*h-o*f,e[t+2]=l*g+u*f+o*d-c*h,e[t+3]=u*g-o*h-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(i/2),u=o(s/2),h=o(r/2),d=c(i/2),f=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=d*u*h+l*f*g,this._y=l*f*h-d*u*g,this._z=l*u*g+d*f*h,this._w=l*u*h-d*f*g;break;case"YXZ":this._x=d*u*h+l*f*g,this._y=l*f*h-d*u*g,this._z=l*u*g-d*f*h,this._w=l*u*h+d*f*g;break;case"ZXY":this._x=d*u*h-l*f*g,this._y=l*f*h+d*u*g,this._z=l*u*g+d*f*h,this._w=l*u*h-d*f*g;break;case"ZYX":this._x=d*u*h-l*f*g,this._y=l*f*h+d*u*g,this._z=l*u*g-d*f*h,this._w=l*u*h+d*f*g;break;case"YZX":this._x=d*u*h+l*f*g,this._y=l*f*h+d*u*g,this._z=l*u*g-d*f*h,this._w=l*u*h-d*f*g;break;case"XZY":this._x=d*u*h-l*f*g,this._y=l*f*h-d*u*g,this._z=l*u*g+d*f*h,this._w=l*u*h+d*f*g;break;default:De("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],u=t[6],h=t[10],d=i+o+h;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-c)*f,this._y=(r-l)*f,this._z=(a-s)*f}else if(i>o&&i>h){const f=2*Math.sqrt(1+i-o-h);this._w=(u-c)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+l)/f}else if(o>h){const f=2*Math.sqrt(1+o-i-h);this._w=(r-l)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(c+u)/f}else{const f=2*Math.sqrt(1+h-i-o);this._w=(a-s)/f,this._x=(r+l)/f,this._y=(c+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ze(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,u=t._w;return this._x=i*u+a*o+s*l-r*c,this._y=s*u+a*c+r*o-i*l,this._z=r*u+a*l+i*c-s*o,this._w=a*u-i*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){const l=Math.acos(o),u=Math.sin(l);c=Math.sin(c*l)/u,t=Math.sin(t*l)/u,this._x=this._x*c+i*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+i*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class F{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Hl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Hl.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*i),u=2*(o*t-r*s),h=2*(r*i-a*t);return this.x=t+c*l+a*h-o*u,this.y=i+c*u+o*l-r*h,this.z=s+c*h+r*u-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this.z=Ze(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this.z=Ze(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ze(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-i*c,this.z=i*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Pa.copy(this).projectOnVector(e),this.sub(Pa)}reflect(e){return this.sub(Pa.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Ze(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Pa=new F,Hl=new xs;class ke{static{this.prototype.isMatrix3=!0}constructor(e,t,i,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,c,l)}set(e,t,i,s,r,a,o,c,l){const u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=c,u[6]=i,u[7]=a,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],u=i[4],h=i[7],d=i[2],f=i[5],g=i[8],v=s[0],p=s[3],m=s[6],S=s[1],A=s[4],b=s[7],w=s[2],E=s[5],_=s[8];return r[0]=a*v+o*S+c*w,r[3]=a*p+o*A+c*E,r[6]=a*m+o*b+c*_,r[1]=l*v+u*S+h*w,r[4]=l*p+u*A+h*E,r[7]=l*m+u*b+h*_,r[2]=d*v+f*S+g*w,r[5]=d*p+f*A+g*E,r[8]=d*m+f*b+g*_,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8];return t*a*u-t*o*l-i*r*u+i*o*c+s*r*l-s*a*c}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],h=u*a-o*l,d=o*c-u*r,f=l*r-a*c,g=t*h+i*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return e[0]=h*v,e[1]=(s*l-u*i)*v,e[2]=(o*i-s*a)*v,e[3]=d*v,e[4]=(u*t-s*c)*v,e[5]=(s*r-o*t)*v,e[6]=f*v,e[7]=(i*c-l*t)*v,e[8]=(a*t-i*r)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){const c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return os("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ia.makeScale(e,t)),this}rotate(e){return os("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ia.makeRotation(-e)),this}translate(e,t){return os("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ia.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Ia=new ke,Vl=new ke().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Wl=new ke().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Iv(){const n={enabled:!0,workingColorSpace:ia,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===rt&&(s.r=Zn(s.r),s.g=Zn(s.g),s.b=Zn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===rt&&(s.r=cs(s.r),s.g=cs(s.g),s.b=cs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===li?sa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ia]:{primaries:e,whitePoint:i,transfer:sa,toXYZ:Vl,fromXYZ:Wl,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Xt},outputColorSpaceConfig:{drawingBufferColorSpace:Xt}},[Xt]:{primaries:e,whitePoint:i,transfer:rt,toXYZ:Vl,fromXYZ:Wl,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Xt}}}),n}const Ke=Iv();function Zn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function cs(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let ki;class Lv{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{ki===void 0&&(ki=ra("canvas")),ki.width=e.width,ki.height=e.height;const s=ki.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=ki}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=ra("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Zn(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Zn(t[i]/255)*255):t[i]=Zn(t[i]);return{data:t,width:e.width,height:e.height}}else return De("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Dv=0;class Ic{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Dv++}),this.uuid=vi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(La(s[a].image)):r.push(La(s[a]))}else r=La(s);i.url=r}return t||(e.images[this.uuid]=i),i}}function La(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Lv.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(De("Texture: Unable to serialize Texture."),{})}let Nv=0;const Da=new F;class Zt extends Oi{constructor(e=Zt.DEFAULT_IMAGE,t=Zt.DEFAULT_MAPPING,i=$n,s=$n,r=en,a=ui,o=In,c=an,l=Zt.DEFAULT_ANISOTROPY,u=li){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Nv++}),this.uuid=vi(),this.name="",this.source=new Ic(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Ne(0,0),this.repeat=new Ne(1,1),this.center=new Ne(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ke,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Da).x}get height(){return this.source.getSize(Da).y}get depth(){return this.source.getSize(Da).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){De(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){De(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Kd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case pi:e.x=e.x-Math.floor(e.x);break;case $n:e.x=e.x<0?0:1;break;case bo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case pi:e.y=e.y-Math.floor(e.y);break;case $n:e.y=e.y<0?0:1;break;case bo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Zt.DEFAULT_IMAGE=null;Zt.DEFAULT_MAPPING=Kd;Zt.DEFAULT_ANISOTROPY=1;class Tt{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r;const c=e.elements,l=c[0],u=c[4],h=c[8],d=c[1],f=c[5],g=c[9],v=c[2],p=c[6],m=c[10];if(Math.abs(u-d)<.01&&Math.abs(h-v)<.01&&Math.abs(g-p)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+v)<.1&&Math.abs(g+p)<.1&&Math.abs(l+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const A=(l+1)/2,b=(f+1)/2,w=(m+1)/2,E=(u+d)/4,_=(h+v)/4,y=(g+p)/4;return A>b&&A>w?A<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(A),s=E/i,r=_/i):b>w?b<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),i=E/s,r=y/s):w<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),i=_/r,s=y/r),this.set(i,s,r,t),this}let S=Math.sqrt((p-g)*(p-g)+(h-v)*(h-v)+(d-u)*(d-u));return Math.abs(S)<.001&&(S=1),this.x=(p-g)/S,this.y=(h-v)/S,this.z=(d-u)/S,this.w=Math.acos((l+f+m-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this.z=Ze(this.z,e.z,t.z),this.w=Ze(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this.z=Ze(this.z,e,t),this.w=Ze(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ze(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Uv extends Oi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:en,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Tt(0,0,e,t),this.scissorTest=!1,this.viewport=new Tt(0,0,e,t),this.textures=[];const s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Zt({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:en,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ic(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ln extends Uv{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class lh extends Zt{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Gt,this.minFilter=Gt,this.wrapR=$n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Ov extends Zt{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Gt,this.minFilter=Gt,this.wrapR=$n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}class ct{static{this.prototype.isMatrix4=!0}constructor(e,t,i,s,r,a,o,c,l,u,h,d,f,g,v,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,c,l,u,h,d,f,g,v,p)}set(e,t,i,s,r,a,o,c,l,u,h,d,f,g,v,p){const m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=c,m[2]=l,m[6]=u,m[10]=h,m[14]=d,m[3]=f,m[7]=g,m[11]=v,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ct().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,i=e.elements,s=1/Bi.setFromMatrixColumn(e,0).length(),r=1/Bi.setFromMatrixColumn(e,1).length(),a=1/Bi.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){const d=a*u,f=a*h,g=o*u,v=o*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=f+g*l,t[5]=d-v*l,t[9]=-o*c,t[2]=v-d*l,t[6]=g+f*l,t[10]=a*c}else if(e.order==="YXZ"){const d=c*u,f=c*h,g=l*u,v=l*h;t[0]=d+v*o,t[4]=g*o-f,t[8]=a*l,t[1]=a*h,t[5]=a*u,t[9]=-o,t[2]=f*o-g,t[6]=v+d*o,t[10]=a*c}else if(e.order==="ZXY"){const d=c*u,f=c*h,g=l*u,v=l*h;t[0]=d-v*o,t[4]=-a*h,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*u,t[9]=v-d*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){const d=a*u,f=a*h,g=o*u,v=o*h;t[0]=c*u,t[4]=g*l-f,t[8]=d*l+v,t[1]=c*h,t[5]=v*l+d,t[9]=f*l-g,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){const d=a*c,f=a*l,g=o*c,v=o*l;t[0]=c*u,t[4]=v-d*h,t[8]=g*h+f,t[1]=h,t[5]=a*u,t[9]=-o*u,t[2]=-l*u,t[6]=f*h+g,t[10]=d-v*h}else if(e.order==="XZY"){const d=a*c,f=a*l,g=o*c,v=o*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=d*h+v,t[5]=a*u,t[9]=f*h-g,t[2]=g*h-f,t[6]=o*u,t[10]=v*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Fv,e,zv)}lookAt(e,t,i){const s=this.elements;return nn.subVectors(e,t),nn.lengthSq()===0&&(nn.z=1),nn.normalize(),ni.crossVectors(i,nn),ni.lengthSq()===0&&(Math.abs(i.z)===1?nn.x+=1e-4:nn.z+=1e-4,nn.normalize(),ni.crossVectors(i,nn)),ni.normalize(),dr.crossVectors(nn,ni),s[0]=ni.x,s[4]=dr.x,s[8]=nn.x,s[1]=ni.y,s[5]=dr.y,s[9]=nn.y,s[2]=ni.z,s[6]=dr.z,s[10]=nn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],u=i[1],h=i[5],d=i[9],f=i[13],g=i[2],v=i[6],p=i[10],m=i[14],S=i[3],A=i[7],b=i[11],w=i[15],E=s[0],_=s[4],y=s[8],L=s[12],R=s[1],D=s[5],U=s[9],V=s[13],P=s[2],H=s[6],X=s[10],O=s[14],q=s[3],k=s[7],j=s[11],ne=s[15];return r[0]=a*E+o*R+c*P+l*q,r[4]=a*_+o*D+c*H+l*k,r[8]=a*y+o*U+c*X+l*j,r[12]=a*L+o*V+c*O+l*ne,r[1]=u*E+h*R+d*P+f*q,r[5]=u*_+h*D+d*H+f*k,r[9]=u*y+h*U+d*X+f*j,r[13]=u*L+h*V+d*O+f*ne,r[2]=g*E+v*R+p*P+m*q,r[6]=g*_+v*D+p*H+m*k,r[10]=g*y+v*U+p*X+m*j,r[14]=g*L+v*V+p*O+m*ne,r[3]=S*E+A*R+b*P+w*q,r[7]=S*_+A*D+b*H+w*k,r[11]=S*y+A*U+b*X+w*j,r[15]=S*L+A*V+b*O+w*ne,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],u=e[2],h=e[6],d=e[10],f=e[14],g=e[3],v=e[7],p=e[11],m=e[15],S=c*f-l*d,A=o*f-l*h,b=o*d-c*h,w=a*f-l*u,E=a*d-c*u,_=a*h-o*u;return t*(v*S-p*A+m*b)-i*(g*S-p*w+m*E)+s*(g*A-v*w+m*_)-r*(g*b-v*E+p*_)}determinantAffine(){const e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],c=e[2],l=e[6],u=e[10];return t*(a*u-o*l)-i*(r*u-o*c)+s*(r*l-a*c)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],h=e[9],d=e[10],f=e[11],g=e[12],v=e[13],p=e[14],m=e[15],S=t*o-i*a,A=t*c-s*a,b=t*l-r*a,w=i*c-s*o,E=i*l-r*o,_=s*l-r*c,y=u*v-h*g,L=u*p-d*g,R=u*m-f*g,D=h*p-d*v,U=h*m-f*v,V=d*m-f*p,P=S*V-A*U+b*D+w*R-E*L+_*y;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const H=1/P;return e[0]=(o*V-c*U+l*D)*H,e[1]=(s*U-i*V-r*D)*H,e[2]=(v*_-p*E+m*w)*H,e[3]=(d*E-h*_-f*w)*H,e[4]=(c*R-a*V-l*L)*H,e[5]=(t*V-s*R+r*L)*H,e[6]=(p*b-g*_-m*A)*H,e[7]=(u*_-d*b+f*A)*H,e[8]=(a*U-o*R+l*y)*H,e[9]=(i*R-t*U-r*y)*H,e[10]=(g*E-v*b+m*S)*H,e[11]=(h*b-u*E-f*S)*H,e[12]=(o*L-a*D-c*y)*H,e[13]=(t*D-i*L+s*y)*H,e[14]=(v*A-g*w-p*S)*H,e[15]=(u*w-h*A+d*S)*H,this}scale(e){const t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,c=e.z,l=r*a,u=r*o;return this.set(l*a+i,l*o-s*c,l*c+s*o,0,l*o+s*c,u*o+i,u*c-s*a,0,l*c-s*o,u*c+s*a,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){const s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,u=a+a,h=o+o,d=r*l,f=r*u,g=r*h,v=a*u,p=a*h,m=o*h,S=c*l,A=c*u,b=c*h,w=i.x,E=i.y,_=i.z;return s[0]=(1-(v+m))*w,s[1]=(f+b)*w,s[2]=(g-A)*w,s[3]=0,s[4]=(f-b)*E,s[5]=(1-(d+m))*E,s[6]=(p+S)*E,s[7]=0,s[8]=(g+A)*_,s[9]=(p-S)*_,s[10]=(1-(d+v))*_,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=Bi.set(s[0],s[1],s[2]).length();const o=Bi.set(s[4],s[5],s[6]).length(),c=Bi.set(s[8],s[9],s[10]).length();r<0&&(a=-a),_n.copy(this);const l=1/a,u=1/o,h=1/c;return _n.elements[0]*=l,_n.elements[1]*=l,_n.elements[2]*=l,_n.elements[4]*=u,_n.elements[5]*=u,_n.elements[6]*=u,_n.elements[8]*=h,_n.elements[9]*=h,_n.elements[10]*=h,t.setFromRotationMatrix(_n),i.x=a,i.y=o,i.z=c,this}makePerspective(e,t,i,s,r,a,o=bn,c=!1){const l=this.elements,u=2*r/(t-e),h=2*r/(i-s),d=(t+e)/(t-e),f=(i+s)/(i-s);let g,v;if(c)g=r/(a-r),v=a*r/(a-r);else if(o===bn)g=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===Ys)g=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=bn,c=!1){const l=this.elements,u=2/(t-e),h=2/(i-s),d=-(t+e)/(t-e),f=-(i+s)/(i-s);let g,v;if(c)g=1/(a-r),v=a/(a-r);else if(o===bn)g=-2/(a-r),v=-(a+r)/(a-r);else if(o===Ys)g=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=h,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const Bi=new F,_n=new ct,Fv=new F(0,0,0),zv=new F(1,1,1),ni=new F,dr=new F,nn=new F,$l=new ct,Xl=new xs;class jn{constructor(e=0,t=0,i=0,s=jn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],u=s[9],h=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(Ze(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ze(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ze(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ze(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Ze(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Ze(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:De("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return $l.makeRotationFromQuaternion(e),this.setFromRotationMatrix($l,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Xl.setFromEuler(this),this.setFromQuaternion(Xl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}jn.DEFAULT_ORDER="XYZ";class uh{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let kv=0;const Zl=new F,Gi=new xs,Fn=new ct,hr=new F,bs=new F,Bv=new F,Gv=new xs,ql=new F(1,0,0),Yl=new F(0,1,0),Kl=new F(0,0,1),Jl={type:"added"},Hv={type:"removed"},Hi={type:"childadded",child:null},Na={type:"childremoved",child:null};class It extends Oi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:kv++}),this.uuid=vi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=It.DEFAULT_UP.clone();const e=new F,t=new jn,i=new xs,s=new F(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ct},normalMatrix:{value:new ke}}),this.matrix=new ct,this.matrixWorld=new ct,this.matrixAutoUpdate=It.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=It.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new uh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Gi.setFromAxisAngle(e,t),this.quaternion.multiply(Gi),this}rotateOnWorldAxis(e,t){return Gi.setFromAxisAngle(e,t),this.quaternion.premultiply(Gi),this}rotateX(e){return this.rotateOnAxis(ql,e)}rotateY(e){return this.rotateOnAxis(Yl,e)}rotateZ(e){return this.rotateOnAxis(Kl,e)}translateOnAxis(e,t){return Zl.copy(e).applyQuaternion(this.quaternion),this.position.add(Zl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ql,e)}translateY(e){return this.translateOnAxis(Yl,e)}translateZ(e){return this.translateOnAxis(Kl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Fn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?hr.copy(e):hr.set(e,t,i);const s=this.parent;this.updateWorldMatrix(!0,!1),bs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Fn.lookAt(bs,hr,this.up):Fn.lookAt(hr,bs,this.up),this.quaternion.setFromRotationMatrix(Fn),s&&(Fn.extractRotation(s.matrixWorld),Gi.setFromRotationMatrix(Fn),this.quaternion.premultiply(Gi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Qe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Jl),Hi.child=e,this.dispatchEvent(Hi),Hi.child=null):Qe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Hv),Na.child=e,this.dispatchEvent(Na),Na.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Fn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Fn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Fn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Jl),Hi.child=e,this.dispatchEvent(Hi),Hi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){const a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(bs,e,Bv),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(bs,Gv,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){const r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){const h=c[l];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){const o=a(e.geometries),c=a(e.materials),l=a(e.textures),u=a(e.images),h=a(e.shapes),d=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){const c=[];for(const l in o){const u=o[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}It.DEFAULT_UP=new F(0,1,0);It.DEFAULT_MATRIX_AUTO_UPDATE=!0;It.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class nt extends It{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Vv={type:"move"};class Ua{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new nt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new nt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new nt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null;const o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(const v of e.hand.values()){const p=t.getJointPose(v,i),m=this._getHandJoint(l,v);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}const u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,g=.005;l.inputState.pinching&&d>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Vv)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new nt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const dh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ii={h:0,s:0,l:0},fr={h:0,s:0,l:0};function Oa(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class Ge{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Xt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ke.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=Ke.workingColorSpace){return this.r=e,this.g=t,this.b=i,Ke.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=Ke.workingColorSpace){if(e=Rc(e,1),t=Ze(t,0,1),i=Ze(i,0,1),t===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=Oa(a,r,e+1/3),this.g=Oa(a,r,e),this.b=Oa(a,r,e-1/3)}return Ke.colorSpaceToWorking(this,s),this}setStyle(e,t=Xt){function i(r){r!==void 0&&parseFloat(r)<1&&De("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:De("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);De("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Xt){const i=dh[e.toLowerCase()];return i!==void 0?this.setHex(i,t):De("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Zn(e.r),this.g=Zn(e.g),this.b=Zn(e.b),this}copyLinearToSRGB(e){return this.r=cs(e.r),this.g=cs(e.g),this.b=cs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Xt){return Ke.workingToColorSpace($t.copy(this),e),Math.round(Ze($t.r*255,0,255))*65536+Math.round(Ze($t.g*255,0,255))*256+Math.round(Ze($t.b*255,0,255))}getHexString(e=Xt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ke.workingColorSpace){Ke.workingToColorSpace($t.copy(this),t);const i=$t.r,s=$t.g,r=$t.b,a=Math.max(i,s,r),o=Math.min(i,s,r);let c,l;const u=(o+a)/2;if(o===a)c=0,l=0;else{const h=a-o;switch(l=u<=.5?h/(a+o):h/(2-a-o),a){case i:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-i)/h+2;break;case r:c=(i-s)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=Ke.workingColorSpace){return Ke.workingToColorSpace($t.copy(this),t),e.r=$t.r,e.g=$t.g,e.b=$t.b,e}getStyle(e=Xt){Ke.workingToColorSpace($t.copy(this),e);const t=$t.r,i=$t.g,s=$t.b;return e!==Xt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(ii),this.setHSL(ii.h+e,ii.s+t,ii.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(ii),e.getHSL(fr);const i=Vs(ii.h,fr.h,t),s=Vs(ii.s,fr.s,t),r=Vs(ii.l,fr.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const $t=new Ge;Ge.NAMES=dh;class Lc{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Ge(e),this.near=t,this.far=i}clone(){return new Lc(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class hh extends It{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new jn,this.environmentIntensity=1,this.environmentRotation=new jn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const vn=new F,zn=new F,Fa=new F,kn=new F,Vi=new F,Wi=new F,jl=new F,za=new F,ka=new F,Ba=new F,Ga=new Tt,Ha=new Tt,Va=new Tt;class pn{constructor(e=new F,t=new F,i=new F){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),vn.subVectors(e,t),s.cross(vn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){vn.subVectors(s,t),zn.subVectors(i,t),Fa.subVectors(e,t);const a=vn.dot(vn),o=vn.dot(zn),c=vn.dot(Fa),l=zn.dot(zn),u=zn.dot(Fa),h=a*l-o*o;if(h===0)return r.set(0,0,0),null;const d=1/h,f=(l*c-o*u)*d,g=(a*u-o*c)*d;return r.set(1-f-g,g,f)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,kn)===null?!1:kn.x>=0&&kn.y>=0&&kn.x+kn.y<=1}static getInterpolation(e,t,i,s,r,a,o,c){return this.getBarycoord(e,t,i,s,kn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,kn.x),c.addScaledVector(a,kn.y),c.addScaledVector(o,kn.z),c)}static getInterpolatedAttribute(e,t,i,s,r,a){return Ga.setScalar(0),Ha.setScalar(0),Va.setScalar(0),Ga.fromBufferAttribute(e,t),Ha.fromBufferAttribute(e,i),Va.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Ga,r.x),a.addScaledVector(Ha,r.y),a.addScaledVector(Va,r.z),a}static isFrontFacing(e,t,i,s){return vn.subVectors(i,t),zn.subVectors(e,t),vn.cross(zn).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return vn.subVectors(this.c,this.b),zn.subVectors(this.a,this.b),vn.cross(zn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return pn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return pn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return pn.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return pn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return pn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,s=this.b,r=this.c;let a,o;Vi.subVectors(s,i),Wi.subVectors(r,i),za.subVectors(e,i);const c=Vi.dot(za),l=Wi.dot(za);if(c<=0&&l<=0)return t.copy(i);ka.subVectors(e,s);const u=Vi.dot(ka),h=Wi.dot(ka);if(u>=0&&h<=u)return t.copy(s);const d=c*h-u*l;if(d<=0&&c>=0&&u<=0&&c-u>0)return a=c/(c-u),t.copy(i).addScaledVector(Vi,a);Ba.subVectors(e,r);const f=Vi.dot(Ba),g=Wi.dot(Ba);if(g>=0&&f<=g)return t.copy(r);const v=f*l-c*g;if(v<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(i).addScaledVector(Wi,o);const p=u*g-f*h;if(p<=0&&h-u>=0&&f-g>=0)return jl.subVectors(r,s),o=(h-u)/(h-u+(f-g)),t.copy(s).addScaledVector(jl,o);const m=1/(p+v+d);return a=v*m,o=d*m,t.copy(i).addScaledVector(Vi,a).addScaledVector(Wi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Fi{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(xn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(xn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=xn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,xn):xn.fromBufferAttribute(r,a),xn.applyMatrix4(e.matrixWorld),this.expandByPoint(xn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),pr.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),pr.copy(i.boundingBox)),pr.applyMatrix4(e.matrixWorld),this.union(pr)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,xn),xn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Es),mr.subVectors(this.max,Es),$i.subVectors(e.a,Es),Xi.subVectors(e.b,Es),Zi.subVectors(e.c,Es),si.subVectors(Xi,$i),ri.subVectors(Zi,Xi),yi.subVectors($i,Zi);let t=[0,-si.z,si.y,0,-ri.z,ri.y,0,-yi.z,yi.y,si.z,0,-si.x,ri.z,0,-ri.x,yi.z,0,-yi.x,-si.y,si.x,0,-ri.y,ri.x,0,-yi.y,yi.x,0];return!Wa(t,$i,Xi,Zi,mr)||(t=[1,0,0,0,1,0,0,0,1],!Wa(t,$i,Xi,Zi,mr))?!1:(gr.crossVectors(si,ri),t=[gr.x,gr.y,gr.z],Wa(t,$i,Xi,Zi,mr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,xn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(xn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Bn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Bn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Bn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Bn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Bn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Bn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Bn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Bn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Bn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Bn=[new F,new F,new F,new F,new F,new F,new F,new F],xn=new F,pr=new Fi,$i=new F,Xi=new F,Zi=new F,si=new F,ri=new F,yi=new F,Es=new F,mr=new F,gr=new F,bi=new F;function Wa(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){bi.fromArray(n,r);const o=s.x*Math.abs(bi.x)+s.y*Math.abs(bi.y)+s.z*Math.abs(bi.z),c=e.dot(bi),l=t.dot(bi),u=i.dot(bi);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>o)return!1}return!0}const Rt=new F,_r=new Ne;let Wv=0;class qn extends Oi{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Wv++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=ah,this.updateRanges=[],this.gpuType=yn,this.version=0,this._normalizationScale=e!==void 0?pa(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)_r.fromBufferAttribute(this,t),_r.applyMatrix3(e),this.setXY(t,_r.x,_r.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Rt.fromBufferAttribute(this,t),Rt.applyMatrix3(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Rt.fromBufferAttribute(this,t),Rt.applyMatrix4(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Rt.fromBufferAttribute(this,t),Rt.applyNormalMatrix(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Rt.fromBufferAttribute(this,t),Rt.transformDirection(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Cc(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Pc(e,this.array)}}class fh extends qn{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class ph extends qn{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class pt extends qn{constructor(e,t,i){super(new Float32Array(e),t,i)}}const $v=new Fi,ws=new F,$a=new F;class er{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):$v.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ws.subVectors(e,this.center);const t=ws.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(ws,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):($a.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ws.copy(e.center).add($a)),this.expandByPoint(ws.copy(e.center).sub($a))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let Xv=0;const hn=new ct,Xa=new It,qi=new F,sn=new Fi,Ts=new Fi,kt=new F;class on extends Oi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Xv++}),this.uuid=vi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(hv(e)?ph:fh)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new ke().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return hn.makeRotationFromQuaternion(e),this.applyMatrix4(hn),this}rotateX(e){return hn.makeRotationX(e),this.applyMatrix4(hn),this}rotateY(e){return hn.makeRotationY(e),this.applyMatrix4(hn),this}rotateZ(e){return hn.makeRotationZ(e),this.applyMatrix4(hn),this}translate(e,t,i){return hn.makeTranslation(e,t,i),this.applyMatrix4(hn),this}scale(e,t,i){return hn.makeScale(e,t,i),this.applyMatrix4(hn),this}lookAt(e){return Xa.lookAt(e),Xa.updateMatrix(),this.applyMatrix4(Xa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(qi).negate(),this.translate(qi.x,qi.y,qi.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new pt(i,3))}else{const i=Math.min(e.length,t.count);for(let s=0;s<i;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&De("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Fi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Qe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){const r=t[i];sn.setFromBufferAttribute(r),this.morphTargetsRelative?(kt.addVectors(this.boundingBox.min,sn.min),this.boundingBox.expandByPoint(kt),kt.addVectors(this.boundingBox.max,sn.max),this.boundingBox.expandByPoint(kt)):(this.boundingBox.expandByPoint(sn.min),this.boundingBox.expandByPoint(sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Qe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new er);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Qe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){const i=this.boundingSphere.center;if(sn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];Ts.setFromBufferAttribute(o),this.morphTargetsRelative?(kt.addVectors(sn.min,Ts.min),sn.expandByPoint(kt),kt.addVectors(sn.max,Ts.max),sn.expandByPoint(kt)):(sn.expandByPoint(Ts.min),sn.expandByPoint(Ts.max))}sn.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)kt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(kt));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],c=this.morphTargetsRelative;for(let l=0,u=o.count;l<u;l++)kt.fromBufferAttribute(o,l),c&&(qi.fromBufferAttribute(e,l),kt.add(qi)),s=Math.max(s,i.distanceToSquared(kt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Qe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Qe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,s=t.normal,r=t.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new qn(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));const o=[],c=[],l=new Uint8Array(i.count);for(let L=0;L<i.count;L++)o[L]=new F,c[L]=new F;const u=new F,h=new F,d=new F,f=new Ne,g=new Ne,v=new Ne,p=new F,m=new F;function S(L,R,D){l[L]=l[R]=l[D]=1,u.fromBufferAttribute(i,L),h.fromBufferAttribute(i,R),d.fromBufferAttribute(i,D),f.fromBufferAttribute(r,L),g.fromBufferAttribute(r,R),v.fromBufferAttribute(r,D),h.sub(u),d.sub(u),g.sub(f),v.sub(f);const U=1/(g.x*v.y-v.x*g.y);isFinite(U)&&(p.copy(h).multiplyScalar(v.y).addScaledVector(d,-g.y).multiplyScalar(U),m.copy(d).multiplyScalar(g.x).addScaledVector(h,-v.x).multiplyScalar(U),o[L].add(p),o[R].add(p),o[D].add(p),c[L].add(m),c[R].add(m),c[D].add(m))}let A=this.groups;A.length===0&&(A=[{start:0,count:e.count}]);for(let L=0,R=A.length;L<R;++L){const D=A[L],U=D.start,V=D.count;for(let P=U,H=U+V;P<H;P+=3)S(e.getX(P+0),e.getX(P+1),e.getX(P+2))}const b=new F,w=new F,E=new F,_=new F;function y(L){E.fromBufferAttribute(s,L),_.copy(E);const R=o[L];b.copy(R),b.sub(E.multiplyScalar(E.dot(R))).normalize(),w.crossVectors(_,R);const U=w.dot(c[L])<0?-1:1;a.setXYZW(L,b.x,b.y,b.z,U)}for(let L=0,R=i.count;L<R;++L)l[L]&&y(L);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new qn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);const s=new F,r=new F,a=new F,o=new F,c=new F,l=new F,u=new F,h=new F;if(e)for(let d=0,f=e.count;d<f;d+=3){const g=e.getX(d+0),v=e.getX(d+1),p=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,p),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),o.fromBufferAttribute(i,g),c.fromBufferAttribute(i,v),l.fromBufferAttribute(i,p),o.add(u),c.add(u),l.add(u),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(v,c.x,c.y,c.z),i.setXYZ(p,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)kt.fromBufferAttribute(e,t),kt.normalize(),e.setXYZ(t,kt.x,kt.y,kt.z)}toNonIndexed(){function e(o,c){const l=o.array,u=o.itemSize,h=o.normalized,d=new l.constructor(c.length*u);let f=0,g=0;for(let v=0,p=c.length;v<p;v++){o.isInterleavedBufferAttribute?f=c[v]*o.data.stride+o.offset:f=c[v]*u;for(let m=0;m<u;m++)d[g++]=l[f++]}return new qn(d,u,h)}if(this.index===null)return De("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new on,i=this.index.array,s=this.attributes;for(const o in s){const c=s[o],l=e(c,i);t.setAttribute(o,l)}const r=this.morphAttributes;for(const o in r){const c=[],l=r[o];for(let u=0,h=l.length;u<h;u++){const d=l[u],f=e(d,i);c.push(f)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const c in i){const l=i[c];e.data.attributes[c]=l.toJSON(e.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],u=[];for(let h=0,d=l.length;h<d;h++){const f=l[h];u.push(f.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const s=e.attributes;for(const l in s){const u=s[l];this.setAttribute(l,u.clone(t))}const r=e.morphAttributes;for(const l in r){const u=[],h=r[l];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let l=0,u=a.length;l<u;l++){const h=a[l];this.addGroup(h.start,h.count,h.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Zv{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ah,this.updateRanges=[],this.version=0,this.uuid=vi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=Ql(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);const i=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=Ql(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}}function Ql(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=vi()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}const Yt=new F;class oa{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s,this._normalizationScale=e!==void 0?pa(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Yt.fromBufferAttribute(this,t),Yt.applyMatrix4(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Yt.fromBufferAttribute(this,t),Yt.applyNormalMatrix(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Yt.fromBufferAttribute(this,t),Yt.transformDirection(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){aa("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new qn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new oa(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){aa("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Cc(e,this.data.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Pc(e,this.data.array)}}const Za=new F,qv=new F,Yv=new ke;class ci{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const s=Za.subVectors(i,t).cross(qv.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){const s=e.delta(Za),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||Yv.getNormalMatrix(e),s=this.coplanarPoint(Za).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let Kv=0;class zi extends Oi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Kv++}),this.uuid=vi(),this.name="",this.type="Material",this.blending=Gs,this.side=Pi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Hd,this.blendDst=Vd,this.blendEquation=ss,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ge(0,0,0),this.blendAlpha=0,this.depthFunc=Xs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=av,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ca,this.stencilZFail=Ca,this.stencilZPass=Ca,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){De(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){De(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const a=[];for(const o in r){const c=r[o];delete c.metadata,a.push(c)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ge().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new ci().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Ne().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ne().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class mh extends zi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ge(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Yi;const As=new F,Ki=new F,Ji=new F,ji=new Ne,Rs=new Ne,gh=new ct,vr=new F,Cs=new F,xr=new F,eu=new Ne,qa=new Ne,tu=new Ne;class Jv extends It{constructor(e=new mh){if(super(),this.isSprite=!0,this.type="Sprite",Yi===void 0){Yi=new on;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Zv(t,5);Yi.setIndex([0,1,2,0,2,3]),Yi.setAttribute("position",new oa(i,3,0,!1)),Yi.setAttribute("uv",new oa(i,2,3,!1))}this.geometry=Yi,this.material=e,this.center=new Ne(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Qe('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ki.setFromMatrixScale(this.matrixWorld),gh.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ji.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ki.multiplyScalar(-Ji.z);const i=this.material.rotation;let s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));const a=this.center;Sr(vr.set(-.5,-.5,0),Ji,a,Ki,s,r),Sr(Cs.set(.5,-.5,0),Ji,a,Ki,s,r),Sr(xr.set(.5,.5,0),Ji,a,Ki,s,r),eu.set(0,0),qa.set(1,0),tu.set(1,1);let o=e.ray.intersectTriangle(vr,Cs,xr,!1,As);if(o===null&&(Sr(Cs.set(-.5,.5,0),Ji,a,Ki,s,r),qa.set(0,1),o=e.ray.intersectTriangle(vr,xr,Cs,!1,As),o===null))return;const c=e.ray.origin.distanceTo(As);c<e.near||c>e.far||t.push({distance:c,point:As.clone(),uv:pn.getInterpolation(As,vr,Cs,xr,eu,qa,tu,new Ne),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){const t=super.toJSON(e);return t.object.center=this.center.toArray(),t}}function Sr(n,e,t,i,s,r){ji.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(Rs.x=r*ji.x-s*ji.y,Rs.y=s*ji.x+r*ji.y):Rs.copy(ji),n.copy(e),n.x+=Rs.x,n.y+=Rs.y,n.applyMatrix4(gh)}const Gn=new F,Ya=new F,Mr=new F,yr=new F;class jv{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Gn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Gn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Gn.copy(this.origin).addScaledVector(this.direction,t),Gn.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Ya.copy(e).add(t).multiplyScalar(.5),Mr.copy(t).sub(e).normalize(),yr.copy(this.origin).sub(Ya);const r=e.distanceTo(t)*.5,a=-this.direction.dot(Mr),o=yr.dot(this.direction),c=-yr.dot(Mr),l=yr.lengthSq(),u=Math.abs(1-a*a);let h,d,f,g;if(u>0)if(h=a*c-o,d=a*o-c,g=r*u,h>=0)if(d>=-g)if(d<=g){const v=1/u;h*=v,d*=v,f=h*(h+a*d+2*o)+d*(a*h+d+2*c)+l}else d=r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*c)+l;else d=-r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*c)+l;else d<=-g?(h=Math.max(0,-(-a*r+o)),d=h>0?-r:Math.min(Math.max(-r,-c),r),f=-h*h+d*(d+2*c)+l):d<=g?(h=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(h=Math.max(0,-(a*r+o)),d=h>0?r:Math.min(Math.max(-r,-c),r),f=-h*h+d*(d+2*c)+l);else d=a>0?-r:r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Ya).addScaledVector(Mr,d),f}intersectSphere(e,t){if(e.radius<0)return null;Gn.subVectors(e.center,this.origin);const i=Gn.dot(this.direction),s=Gn.dot(Gn)-i*i,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,c;const l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return l>=0?(i=(e.min.x-d.x)*l,s=(e.max.x-d.x)*l):(i=(e.max.x-d.x)*l,s=(e.min.x-d.x)*l),u>=0?(r=(e.min.y-d.y)*u,a=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,a=(e.min.y-d.y)*u),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(e.min.z-d.z)*h,c=(e.max.z-d.z)*h):(o=(e.max.z-d.z)*h,c=(e.min.z-d.z)*h),i>c||o>s)||((o>i||i!==i)&&(i=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Gn)!==null}intersectTriangle(e,t,i,s,r){const a=this.origin,o=this.direction,c=o.x,l=o.y,u=o.z,h=e.x-a.x,d=e.y-a.y,f=e.z-a.z,g=t.x-a.x,v=t.y-a.y,p=t.z-a.z,m=i.x-a.x,S=i.y-a.y,A=i.z-a.z,b=Math.abs(c),w=Math.abs(l),E=Math.abs(u);let _,y,L,R,D,U,V,P,H,X,O,q;if(b>=w&&b>=E?(L=c,U=h,H=g,q=m,c>=0?(_=l,y=u,R=d,D=f,V=v,P=p,X=S,O=A):(_=u,y=l,R=f,D=d,V=p,P=v,X=A,O=S)):w>=E?(L=l,U=d,H=v,q=S,l>=0?(_=u,y=c,R=f,D=h,V=p,P=g,X=A,O=m):(_=c,y=u,R=h,D=f,V=g,P=p,X=m,O=A)):(L=u,U=f,H=p,q=A,u>=0?(_=c,y=l,R=h,D=d,V=g,P=v,X=m,O=S):(_=l,y=c,R=d,D=h,V=v,P=g,X=S,O=m)),L===0)return null;const k=_/L,j=y/L,ne=1/L,Se=R-k*U,Me=D-j*U,$=V-k*H,se=P-j*H,pe=X-k*q,we=O-j*q,me=pe*se-we*$,Ue=Se*we-Me*pe,St=$*Me-se*Se;if(s){if(me<0||Ue<0||St<0)return null}else if((me<0||Ue<0||St<0)&&(me>0||Ue>0||St>0))return null;const Ie=me+Ue+St;if(Ie===0)return null;const je=ne*(me*U+Ue*H+St*q);return(Ie>0?je<0:je>0)?null:this.at(je/Ie,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Sn extends zi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jn,this.combine=xc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const nu=new ct,Ei=new jv,br=new er,iu=new F,Er=new F,wr=new F,Tr=new F,Ka=new F,Ar=new F,su=new F,Rr=new F;class K extends It{constructor(e=new on,t=new Sn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);const o=this.morphTargetInfluences;if(r&&o){Ar.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const u=o[c],h=r[c];u!==0&&(Ka.fromBufferAttribute(h,e),a?Ar.addScaledVector(Ka,u):Ar.addScaledVector(Ka.sub(t),u))}t.add(Ar)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),br.copy(i.boundingSphere),br.applyMatrix4(r),Ei.copy(e.ray).recast(e.near),!(br.containsPoint(Ei.origin)===!1&&(Ei.intersectSphere(br,iu)===null||Ei.origin.distanceToSquared(iu)>(e.far-e.near)**2))&&(nu.copy(r).invert(),Ei.copy(e.ray).applyMatrix4(nu),!(i.boundingBox!==null&&Ei.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Ei)))}_computeIntersections(e,t,i){let s;const r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=d.length;g<v;g++){const p=d[g],m=a[p.materialIndex],S=Math.max(p.start,f.start),A=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let b=S,w=A;b<w;b+=3){const E=o.getX(b),_=o.getX(b+1),y=o.getX(b+2);s=Cr(this,m,e,i,l,u,h,E,_,y),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{const g=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let p=g,m=v;p<m;p+=3){const S=o.getX(p),A=o.getX(p+1),b=o.getX(p+2);s=Cr(this,a,e,i,l,u,h,S,A,b),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,v=d.length;g<v;g++){const p=d[g],m=a[p.materialIndex],S=Math.max(p.start,f.start),A=Math.min(c.count,Math.min(p.start+p.count,f.start+f.count));for(let b=S,w=A;b<w;b+=3){const E=b,_=b+1,y=b+2;s=Cr(this,m,e,i,l,u,h,E,_,y),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{const g=Math.max(0,f.start),v=Math.min(c.count,f.start+f.count);for(let p=g,m=v;p<m;p+=3){const S=p,A=p+1,b=p+2;s=Cr(this,a,e,i,l,u,h,S,A,b),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}}function Qv(n,e,t,i,s,r,a,o){let c;if(e.side===jt?c=i.intersectTriangle(a,r,s,!0,o):c=i.intersectTriangle(s,r,a,e.side===Pi,o),c===null)return null;Rr.copy(o),Rr.applyMatrix4(n.matrixWorld);const l=t.ray.origin.distanceTo(Rr);return l<t.near||l>t.far?null:{distance:l,point:Rr.clone(),object:n}}function Cr(n,e,t,i,s,r,a,o,c,l){n.getVertexPosition(o,Er),n.getVertexPosition(c,wr),n.getVertexPosition(l,Tr);const u=Qv(n,e,t,i,Er,wr,Tr,su);if(u){const h=new F;pn.getBarycoord(su,Er,wr,Tr,h),s&&(u.uv=pn.getInterpolatedAttribute(s,o,c,l,h,new Ne)),r&&(u.uv1=pn.getInterpolatedAttribute(r,o,c,l,h,new Ne)),a&&(u.normal=pn.getInterpolatedAttribute(a,o,c,l,h,new F),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const d={a:o,b:c,c:l,normal:new F,materialIndex:0};pn.getNormal(Er,wr,Tr,d.normal),u.face=d,u.barycoord=h}return u}class _h extends Zt{constructor(e=null,t=1,i=1,s,r,a,o,c,l=Gt,u=Gt,h,d){super(null,a,o,c,l,u,s,r,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ru extends qn{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Qi=new ct,au=new ct,Pr=[],ou=new Fi,ex=new ct,Ps=new K,Is=new er;class tx extends K{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ru(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,ex)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Fi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Qi),ou.copy(e.boundingBox).applyMatrix4(Qi),this.boundingBox.union(ou)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new er),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Qi),Is.copy(e.boundingSphere).applyMatrix4(Qi),this.boundingSphere.union(Is)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){const i=this.matrixWorld,s=this.count;if(Ps.geometry=this.geometry,Ps.material=this.material,Ps.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Is.copy(this.boundingSphere),Is.applyMatrix4(i),e.ray.intersectsSphere(Is)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Qi),au.multiplyMatrices(i,Qi),Ps.matrixWorld=au,Ps.raycast(e,Pr);for(let a=0,o=Pr.length;a<o;a++){const c=Pr[a];c.instanceId=r,c.object=this,t.push(c)}Pr.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ru(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new _h(new Float32Array(s*this.count),s,this.count,Ec,yn));const r=this.morphTexture.source.data.data;let a=0;for(let l=0;l<i.length;l++)a+=i[l];const o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;return r[c]=o,r.set(i,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const wi=new er,nx=new Ne(.5,.5),Ir=new F;class Js{constructor(e=new ci,t=new ci,i=new ci,s=new ci,r=new ci,a=new ci){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=bn,i=!1){const s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],u=r[4],h=r[5],d=r[6],f=r[7],g=r[8],v=r[9],p=r[10],m=r[11],S=r[12],A=r[13],b=r[14],w=r[15];if(s[0].setComponents(l-a,f-u,m-g,w-S).normalize(),s[1].setComponents(l+a,f+u,m+g,w+S).normalize(),s[2].setComponents(l+o,f+h,m+v,w+A).normalize(),s[3].setComponents(l-o,f-h,m-v,w-A).normalize(),i)s[4].setComponents(c,d,p,b).normalize(),s[5].setComponents(l-c,f-d,m-p,w-b).normalize();else if(s[4].setComponents(l-c,f-d,m-p,w-b).normalize(),t===bn)s[5].setComponents(l+c,f+d,m+p,w+b).normalize();else if(t===Ys)s[5].setComponents(c,d,p,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),wi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),wi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(wi)}intersectsSprite(e){wi.center.set(0,0,0);const t=nx.distanceTo(e.center);return wi.radius=.7071067811865476+t,wi.applyMatrix4(e.matrixWorld),this.intersectsSphere(wi)}intersectsSphere(e){const t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const s=t[i];if(Ir.x=s.normal.x>0?e.max.x:e.min.x,Ir.y=s.normal.y>0?e.max.y:e.min.y,Ir.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ir)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const cu=new ct;class Dc{constructor(){this.coordinateSystem=bn,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){const r=t[s];cu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Js),i[s].setFromProjectionMatrix(cu,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Js),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new Dc().copy(this)}}class vh extends Zt{constructor(e=[],t=hs,i,s,r,a,o,c,l,u){super(e,t,i,s,r,a,o,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Li extends Zt{constructor(e,t,i,s,r,a,o,c,l){super(e,t,i,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ps extends Zt{constructor(e,t,i=Nn,s,r,a,o=Gt,c=Gt,l,u=mi,h=1){if(u!==mi&&u!==di)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:e,height:t,depth:h};super(d,s,r,a,o,c,u,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ic(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class xh extends ps{constructor(e,t=Nn,i=hs,s,r,a=Gt,o=Gt,c,l=mi){const u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,i,s,r,a,o,c,l),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Sh extends Zt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Re extends on{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const c=[],l=[],u=[],h=[];let d=0,f=0;g("z","y","x",-1,-1,i,t,e,a,r,0),g("z","y","x",1,-1,i,t,-e,a,r,1),g("x","z","y",1,1,e,i,t,s,a,2),g("x","z","y",1,-1,e,i,-t,s,a,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new pt(l,3)),this.setAttribute("normal",new pt(u,3)),this.setAttribute("uv",new pt(h,2));function g(v,p,m,S,A,b,w,E,_,y,L){const R=b/_,D=w/y,U=b/2,V=w/2,P=E/2,H=_+1,X=y+1;let O=0,q=0;const k=new F;for(let j=0;j<X;j++){const ne=j*D-V;for(let Se=0;Se<H;Se++){const Me=Se*R-U;k[v]=Me*S,k[p]=ne*A,k[m]=P,l.push(k.x,k.y,k.z),k[v]=0,k[p]=0,k[m]=E>0?1:-1,u.push(k.x,k.y,k.z),h.push(Se/_),h.push(1-j/y),O+=1}}for(let j=0;j<y;j++)for(let ne=0;ne<_;ne++){const Se=d+ne+H*j,Me=d+ne+H*(j+1),$=d+(ne+1)+H*(j+1),se=d+(ne+1)+H*j;c.push(Se,Me,se),c.push(Me,$,se),q+=6}o.addGroup(f,q,L),f+=q,d+=O}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Re(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Nc extends on{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);const r=[],a=[],o=[],c=[],l=new F,u=new Ne;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let h=0,d=3;h<=t;h++,d+=3){const f=i+h/t*s;l.x=e*Math.cos(f),l.y=e*Math.sin(f),a.push(l.x,l.y,l.z),o.push(0,0,1),u.x=(a[d]/e+1)/2,u.y=(a[d+1]/e+1)/2,c.push(u.x,u.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new pt(a,3)),this.setAttribute("normal",new pt(o,3)),this.setAttribute("uv",new pt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Nc(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class dt extends on{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const u=[],h=[],d=[],f=[];let g=0;const v=[],p=i/2;let m=0;S(),a===!1&&(e>0&&A(!0),t>0&&A(!1)),this.setIndex(u),this.setAttribute("position",new pt(h,3)),this.setAttribute("normal",new pt(d,3)),this.setAttribute("uv",new pt(f,2));function S(){const b=new F,w=new F;let E=0;const _=(t-e)/i;for(let y=0;y<=r;y++){const L=[],R=y/r,D=R*(t-e)+e;for(let U=0;U<=s;U++){const V=U/s,P=V*c+o,H=Math.sin(P),X=Math.cos(P);w.x=D*H,w.y=-R*i+p,w.z=D*X,h.push(w.x,w.y,w.z),b.set(H,_,X).normalize(),d.push(b.x,b.y,b.z),f.push(V,1-R),L.push(g++)}v.push(L)}for(let y=0;y<s;y++)for(let L=0;L<r;L++){const R=v[L][y],D=v[L+1][y],U=v[L+1][y+1],V=v[L][y+1];(e>0||L!==0)&&(u.push(R,D,V),E+=3),(t>0||L!==r-1)&&(u.push(D,U,V),E+=3)}l.addGroup(m,E,0),m+=E}function A(b){const w=g,E=new Ne,_=new F;let y=0;const L=b===!0?e:t,R=b===!0?1:-1;for(let U=1;U<=s;U++)h.push(0,p*R,0),d.push(0,R,0),f.push(.5,.5),g++;const D=g;for(let U=0;U<=s;U++){const P=U/s*c+o,H=Math.cos(P),X=Math.sin(P);_.x=L*X,_.y=p*R,_.z=L*H,h.push(_.x,_.y,_.z),d.push(0,R,0),E.x=H*.5+.5,E.y=X*.5*R+.5,f.push(E.x,E.y),g++}for(let U=0;U<s;U++){const V=w+U,P=D+U;b===!0?u.push(P,P+1,V):u.push(P+1,P,V),y+=3}l.addGroup(m,y,b===!0?1:2),m+=y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new dt(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Ws extends dt{constructor(e=1,t=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new Ws(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Uc extends on{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};const r=[],a=[];o(s),l(i),u(),this.setAttribute("position",new pt(r,3)),this.setAttribute("normal",new pt(r.slice(),3)),this.setAttribute("uv",new pt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(S){const A=new F,b=new F,w=new F;for(let E=0;E<t.length;E+=3)f(t[E+0],A),f(t[E+1],b),f(t[E+2],w),c(A,b,w,S)}function c(S,A,b,w){const E=w+1,_=[];for(let y=0;y<=E;y++){_[y]=[];const L=S.clone().lerp(b,y/E),R=A.clone().lerp(b,y/E),D=E-y;for(let U=0;U<=D;U++)U===0&&y===E?_[y][U]=L:_[y][U]=L.clone().lerp(R,U/D)}for(let y=0;y<E;y++)for(let L=0;L<2*(E-y)-1;L++){const R=Math.floor(L/2);L%2===0?(d(_[y][R+1]),d(_[y+1][R]),d(_[y][R])):(d(_[y][R+1]),d(_[y+1][R+1]),d(_[y+1][R]))}}function l(S){const A=new F;for(let b=0;b<r.length;b+=3)A.x=r[b+0],A.y=r[b+1],A.z=r[b+2],A.normalize().multiplyScalar(S),r[b+0]=A.x,r[b+1]=A.y,r[b+2]=A.z}function u(){const S=new F;for(let A=0;A<r.length;A+=3){S.x=r[A+0],S.y=r[A+1],S.z=r[A+2];const b=p(S)/2/Math.PI+.5,w=m(S)/Math.PI+.5;a.push(b,1-w)}g(),h()}function h(){for(let S=0;S<a.length;S+=6){const A=a[S+0],b=a[S+2],w=a[S+4],E=Math.max(A,b,w),_=Math.min(A,b,w);E>.9&&_<.1&&(A<.2&&(a[S+0]+=1),b<.2&&(a[S+2]+=1),w<.2&&(a[S+4]+=1))}}function d(S){r.push(S.x,S.y,S.z)}function f(S,A){const b=S*3;A.x=e[b+0],A.y=e[b+1],A.z=e[b+2]}function g(){const S=new F,A=new F,b=new F,w=new F,E=new Ne,_=new Ne,y=new Ne;for(let L=0,R=0;L<r.length;L+=9,R+=6){S.set(r[L+0],r[L+1],r[L+2]),A.set(r[L+3],r[L+4],r[L+5]),b.set(r[L+6],r[L+7],r[L+8]),E.set(a[R+0],a[R+1]),_.set(a[R+2],a[R+3]),y.set(a[R+4],a[R+5]),w.copy(S).add(A).add(b).divideScalar(3);const D=p(w);v(E,R+0,S,D),v(_,R+2,A,D),v(y,R+4,b,D)}}function v(S,A,b,w){w<0&&S.x===1&&(a[A]=S.x-1),b.x===0&&b.z===0&&(a[A]=w/2/Math.PI+.5)}function p(S){return Math.atan2(S.z,-S.x)}function m(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Uc(e.vertices,e.indices,e.radius,e.detail)}}class Oc extends Uc{constructor(e=1,t=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Oc(e.radius,e.detail)}}class Di extends on{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(i),c=Math.floor(s),l=o+1,u=c+1,h=e/o,d=t/c,f=[],g=[],v=[],p=[];for(let m=0;m<u;m++){const S=m*d-a;for(let A=0;A<l;A++){const b=A*h-r;g.push(b,-S,0),v.push(0,0,1),p.push(A/o),p.push(1-m/c)}}for(let m=0;m<c;m++)for(let S=0;S<o;S++){const A=S+l*m,b=S+l*(m+1),w=S+1+l*(m+1),E=S+1+l*m;f.push(A,b,E),f.push(b,w,E)}this.setIndex(f),this.setAttribute("position",new pt(g,3)),this.setAttribute("normal",new pt(v,3)),this.setAttribute("uv",new pt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Di(e.width,e.height,e.widthSegments,e.heightSegments)}}class Yn extends on{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const c=Math.min(a+o,Math.PI);let l=0;const u=[],h=new F,d=new F,f=[],g=[],v=[],p=[];for(let m=0;m<=i;m++){const S=[],A=m/i,b=a+A*o,w=e*Math.cos(b),E=Math.sqrt(e*e-w*w);let _=0;m===0&&a===0?_=.5/t:m===i&&c===Math.PI&&(_=-.5/t);for(let y=0;y<=t;y++){const L=y/t,R=s+L*r;h.x=-E*Math.cos(R),h.y=w,h.z=E*Math.sin(R),g.push(h.x,h.y,h.z),d.copy(h).normalize(),v.push(d.x,d.y,d.z),p.push(L+_,1-A),S.push(l++)}u.push(S)}for(let m=0;m<i;m++)for(let S=0;S<t;S++){const A=u[m][S+1],b=u[m][S],w=u[m+1][S],E=u[m+1][S+1];(m!==0||a>0)&&f.push(A,b,E),(m!==i-1||c<Math.PI)&&f.push(b,w,E)}this.setIndex(f),this.setAttribute("position",new pt(g,3)),this.setAttribute("normal",new pt(v,3)),this.setAttribute("uv",new pt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Yn(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class js extends on{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);const c=[],l=[],u=[],h=[],d=new F,f=new F,g=new F;for(let v=0;v<=i;v++){const p=a+v/i*o;for(let m=0;m<=s;m++){const S=m/s*r;f.x=(e+t*Math.cos(p))*Math.cos(S),f.y=(e+t*Math.cos(p))*Math.sin(S),f.z=t*Math.sin(p),l.push(f.x,f.y,f.z),d.x=e*Math.cos(S),d.y=e*Math.sin(S),g.subVectors(f,d).normalize(),u.push(g.x,g.y,g.z),h.push(m/s),h.push(v/i)}}for(let v=1;v<=i;v++)for(let p=1;p<=s;p++){const m=(s+1)*v+p-1,S=(s+1)*(v-1)+p-1,A=(s+1)*(v-1)+p,b=(s+1)*v+p;c.push(m,S,b),c.push(S,A,b)}this.setIndex(c),this.setAttribute("position",new pt(l,3)),this.setAttribute("normal",new pt(u,3)),this.setAttribute("uv",new pt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new js(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}function ms(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const s=n[t][i];if(lu(s))s.isRenderTargetTexture?(De("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(lu(s[0])){const r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function Jt(n){const e={};for(let t=0;t<n.length;t++){const i=ms(n[t]);for(const s in i)e[s]=i[s]}return e}function lu(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function ix(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Mh(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ke.workingColorSpace}const sx={clone:ms,merge:Jt};var rx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ax=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ni extends zi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=rx,this.fragmentShader=ax,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ms(e.uniforms),this.uniformsGroups=ix(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const i in e.uniforms){const s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new Ge().setHex(s.value);break;case"v2":this.uniforms[i].value=new Ne().fromArray(s.value);break;case"v3":this.uniforms[i].value=new F().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Tt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new ke().fromArray(s.value);break;case"m4":this.uniforms[i].value=new ct().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class ox extends Ni{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class ut extends zi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ge(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=na,this.normalScale=new Ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Rn extends ut{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ne(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ze(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ge(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ge(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ge(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return os('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){os('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class cx extends zi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=na,this.normalScale=new Ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jn,this.combine=xc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class lx extends zi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=sv,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class ux extends zi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Fc extends It{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ge(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class dx extends Fc{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(It.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ge(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const Ja=new ct,uu=new F,du=new F;class yh{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ne(512,512),this.mapType=an,this.map=null,this.mapPass=null,this.matrix=new ct,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Js,this._frameExtents=new Ne(1,1),this._viewportCount=1,this._viewports=[new Tt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;uu.setFromMatrixPosition(e.matrixWorld),t.position.copy(uu),du.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(du),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){Ja.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Ja,e.coordinateSystem,e.reversedDepth);const r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===Ys||e.reversedDepth?t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),t.multiply(Ja)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Lr=new F,Dr=new xs,Tn=new F;class bh extends It{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ct,this.projectionMatrix=new ct,this.projectionMatrixInverse=new ct,this.coordinateSystem=bn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Lr,Dr,Tn),Tn.x===1&&Tn.y===1&&Tn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Lr,Dr,Tn.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(Lr,Dr,Tn),Tn.x===1&&Tn.y===1&&Tn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Lr,Dr,Tn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const ai=new F,hu=new Ne,fu=new Ne;class fn extends bh{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Ks*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Hs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ks*2*Math.atan(Math.tan(Hs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){ai.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ai.x,ai.y).multiplyScalar(-e/ai.z),ai.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ai.x,ai.y).multiplyScalar(-e/ai.z)}getViewSize(e,t){return this.getViewBounds(e,hu,fu),t.subVectors(fu,hu)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Hs*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*i/l,s*=a.width/c,i*=a.height/l}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class hx extends yh{constructor(){super(new fn(90,1,.5,500)),this.isPointLightShadow=!0}}class fx extends Fc{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new hx}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class Eh extends bh{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-e,a=i+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class px extends yh{constructor(){super(new Eh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class pu extends Fc{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(It.DEFAULT_UP),this.updateMatrix(),this.target=new It,this.shadow=new px}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const es=-90,ts=1;class ec extends It{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new fn(es,ts,e,t);s.layers=this.layers,this.add(s);const r=new fn(es,ts,e,t);r.layers=this.layers,this.add(r);const a=new fn(es,ts,e,t);a.layers=this.layers,this.add(a);const o=new fn(es,ts,e,t);o.layers=this.layers,this.add(o);const c=new fn(es,ts,e,t);c.layers=this.layers,this.add(c);const l=new fn(es,ts,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,c]=t;for(const l of t)this.remove(l);if(e===bn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Ys)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,c,l,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const v=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(i,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),i.texture.mipmapsAutoUpdate=v,e.setRenderTarget(i,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,d,f),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class mx extends fn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}function mu(n,e,t,i){const s=gx(i);switch(t){case th:return n*e;case Ec:return n*e/s.components*s.byteLength;case wc:return n*e/s.components*s.byteLength;case Ii:return n*e*2/s.components*s.byteLength;case Tc:return n*e*2/s.components*s.byteLength;case nh:return n*e*3/s.components*s.byteLength;case In:return n*e*4/s.components*s.byteLength;case Ac:return n*e*4/s.components*s.byteLength;case Gr:case Hr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Vr:case Wr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case wo:case Ao:return Math.max(n,16)*Math.max(e,8)/4;case Eo:case To:return Math.max(n,8)*Math.max(e,8)/2;case Ro:case Co:case Io:case Lo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Po:case ea:case Do:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case No:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Uo:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Oo:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Fo:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case zo:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case ko:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Bo:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Go:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Ho:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Vo:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Wo:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case $o:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Xo:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Zo:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case qo:case Yo:case Ko:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Jo:case jo:return Math.ceil(n/4)*Math.ceil(e/4)*8;case ta:case Qo:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function gx(n){switch(n){case an:case Jd:return{byteLength:1,components:1};case qs:case jd:case Un:return{byteLength:2,components:1};case yc:case bc:return{byteLength:2,components:4};case Nn:case Mc:case yn:return{byteLength:4,components:1};case Qd:case eh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:vc}}));typeof window<"u"&&(window.__THREE__?De("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=vc);function wh(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function _x(n){const e=new WeakMap;function t(o,c){const l=o.array,u=o.usage,h=l.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,l,u),o.onUploadCallback();let f;if(l instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=n.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=n.SHORT;else if(l instanceof Uint32Array)f=n.UNSIGNED_INT;else if(l instanceof Int32Array)f=n.INT;else if(l instanceof Int8Array)f=n.BYTE;else if(l instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:h}}function i(o,c,l){const u=c.array,h=c.updateRanges;if(n.bindBuffer(l,o),h.length===0)n.bufferSubData(l,0,u);else{h.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<h.length;f++){const g=h[d],v=h[f];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++d,h[d]=v)}h.length=d+1;for(let f=0,g=h.length;f<g;f++){const v=h[f];n.bufferSubData(l,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=e.get(o);c&&(n.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var vx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,xx=`#ifdef USE_ALPHAHASH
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
#endif`,Sx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Mx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,yx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,bx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ex=`#ifdef USE_AOMAP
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
#endif`,wx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Tx=`#ifdef USE_BATCHING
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
#endif`,Ax=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Rx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Cx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Px=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ix=`#ifdef USE_IRIDESCENCE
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
#endif`,Lx=`#ifdef USE_BUMPMAP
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
#endif`,Dx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Nx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ux=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ox=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Fx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,zx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,kx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Bx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Gx=`#define PI 3.141592653589793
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
} // validated`,Hx=`vec3 transformedNormal = objectNormal;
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
#endif`,Vx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Wx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,$x=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Xx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Zx="gl_FragColor = linearToOutputTexel( gl_FragColor );",qx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Yx=`#ifdef USE_ENVMAP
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
#endif`,Kx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Jx=`#ifdef USE_ENVMAP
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
#endif`,jx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Qx=`#ifdef USE_ENVMAP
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
#endif`,eS=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,tS=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,nS=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,iS=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,sS=`#ifdef USE_GRADIENTMAP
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
}`,rS=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,aS=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,oS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,cS=`uniform bool receiveShadow;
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
#include <lightprobes_pars_fragment>`,lS=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,uS=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,dS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,hS=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,fS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,pS=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
#endif`,mS=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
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
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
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
}`,gS=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,_S=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,vS=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,xS=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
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
#endif`,SS=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,MS=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,yS=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bS=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ES=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,wS=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,TS=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,AS=`#if defined( USE_POINTS_UV )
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
#endif`,RS=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,CS=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,PS=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,IS=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,LS=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,DS=`#ifdef USE_MORPHTARGETS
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
#endif`,NS=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,US=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,OS=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,FS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,kS=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,BS=`#ifdef USE_NORMALMAP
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
#endif`,GS=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,HS=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,VS=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,WS=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,$S=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,XS=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ZS=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,qS=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,YS=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,KS=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,JS=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,jS=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,QS=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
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
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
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
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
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
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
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
#endif`,eM=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,tM=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,nM=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
}`,iM=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,sM=`#ifdef USE_SKINNING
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
#endif`,rM=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,aM=`#ifdef USE_SKINNING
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
#endif`,oM=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,cM=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,lM=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,uM=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,dM=`#ifdef USE_TRANSMISSION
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
#endif`,hM=`#ifdef USE_TRANSMISSION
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
#endif`,fM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,pM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,mM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,gM=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const _M=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,vM=`uniform sampler2D t2D;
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
}`,xM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,SM=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,MM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,yM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bM=`#include <common>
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
}`,EM=`#if DEPTH_PACKING == 3200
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
}`,wM=`#define DISTANCE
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
}`,TM=`#define DISTANCE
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
}`,AM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,RM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,CM=`uniform float scale;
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
}`,PM=`uniform vec3 diffuse;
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
}`,IM=`#include <common>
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
}`,LM=`uniform vec3 diffuse;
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
}`,DM=`#define LAMBERT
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
}`,NM=`#define LAMBERT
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
}`,UM=`#define MATCAP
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
}`,OM=`#define MATCAP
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
}`,FM=`#define NORMAL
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
}`,zM=`#define NORMAL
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
}`,kM=`#define PHONG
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
}`,BM=`#define PHONG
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
}`,GM=`#define STANDARD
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
}`,HM=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
}`,VM=`#define TOON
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
}`,WM=`#define TOON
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
}`,$M=`uniform float size;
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
}`,XM=`uniform vec3 diffuse;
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
}`,ZM=`#include <common>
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
}`,qM=`uniform vec3 color;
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
}`,YM=`uniform float rotation;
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
}`,KM=`uniform vec3 diffuse;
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
}`,We={alphahash_fragment:vx,alphahash_pars_fragment:xx,alphamap_fragment:Sx,alphamap_pars_fragment:Mx,alphatest_fragment:yx,alphatest_pars_fragment:bx,aomap_fragment:Ex,aomap_pars_fragment:wx,batching_pars_vertex:Tx,batching_vertex:Ax,begin_vertex:Rx,beginnormal_vertex:Cx,bsdfs:Px,iridescence_fragment:Ix,bumpmap_pars_fragment:Lx,clipping_planes_fragment:Dx,clipping_planes_pars_fragment:Nx,clipping_planes_pars_vertex:Ux,clipping_planes_vertex:Ox,color_fragment:Fx,color_pars_fragment:zx,color_pars_vertex:kx,color_vertex:Bx,common:Gx,defaultnormal_vertex:Hx,displacementmap_pars_vertex:Vx,displacementmap_vertex:Wx,emissivemap_fragment:$x,emissivemap_pars_fragment:Xx,colorspace_fragment:Zx,colorspace_pars_fragment:qx,envmap_fragment:Yx,envmap_common_pars_fragment:Kx,envmap_pars_fragment:Jx,envmap_pars_vertex:jx,envmap_physical_pars_fragment:lS,envmap_vertex:Qx,fog_vertex:eS,fog_pars_vertex:tS,fog_fragment:nS,fog_pars_fragment:iS,gradientmap_pars_fragment:sS,lightmap_pars_fragment:rS,lights_lambert_fragment:aS,lights_lambert_pars_fragment:oS,lights_pars_begin:cS,lights_toon_fragment:uS,lights_toon_pars_fragment:dS,lights_phong_fragment:hS,lights_phong_pars_fragment:fS,lights_physical_fragment:pS,lights_physical_pars_fragment:mS,lights_fragment_begin:gS,lights_fragment_maps:_S,lights_fragment_end:vS,lightprobes_pars_fragment:xS,logdepthbuf_fragment:SS,logdepthbuf_pars_fragment:MS,logdepthbuf_pars_vertex:yS,logdepthbuf_vertex:bS,map_fragment:ES,map_pars_fragment:wS,map_particle_fragment:TS,map_particle_pars_fragment:AS,metalnessmap_fragment:RS,metalnessmap_pars_fragment:CS,morphinstance_vertex:PS,morphcolor_vertex:IS,morphnormal_vertex:LS,morphtarget_pars_vertex:DS,morphtarget_vertex:NS,normal_fragment_begin:US,normal_fragment_maps:OS,normal_pars_fragment:FS,normal_pars_vertex:zS,normal_vertex:kS,normalmap_pars_fragment:BS,clearcoat_normal_fragment_begin:GS,clearcoat_normal_fragment_maps:HS,clearcoat_pars_fragment:VS,iridescence_pars_fragment:WS,opaque_fragment:$S,packing:XS,premultiplied_alpha_fragment:ZS,project_vertex:qS,dithering_fragment:YS,dithering_pars_fragment:KS,roughnessmap_fragment:JS,roughnessmap_pars_fragment:jS,shadowmap_pars_fragment:QS,shadowmap_pars_vertex:eM,shadowmap_vertex:tM,shadowmask_pars_fragment:nM,skinbase_vertex:iM,skinning_pars_vertex:sM,skinning_vertex:rM,skinnormal_vertex:aM,specularmap_fragment:oM,specularmap_pars_fragment:cM,tonemapping_fragment:lM,tonemapping_pars_fragment:uM,transmission_fragment:dM,transmission_pars_fragment:hM,uv_pars_fragment:fM,uv_pars_vertex:pM,uv_vertex:mM,worldpos_vertex:gM,background_vert:_M,background_frag:vM,backgroundCube_vert:xM,backgroundCube_frag:SM,cube_vert:MM,cube_frag:yM,depth_vert:bM,depth_frag:EM,distance_vert:wM,distance_frag:TM,equirect_vert:AM,equirect_frag:RM,linedashed_vert:CM,linedashed_frag:PM,meshbasic_vert:IM,meshbasic_frag:LM,meshlambert_vert:DM,meshlambert_frag:NM,meshmatcap_vert:UM,meshmatcap_frag:OM,meshnormal_vert:FM,meshnormal_frag:zM,meshphong_vert:kM,meshphong_frag:BM,meshphysical_vert:GM,meshphysical_frag:HM,meshtoon_vert:VM,meshtoon_frag:WM,points_vert:$M,points_frag:XM,shadow_vert:ZM,shadow_frag:qM,sprite_vert:YM,sprite_frag:KM},ve={common:{diffuse:{value:new Ge(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ke},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ke}},envmap:{envMap:{value:null},envMapRotation:{value:new ke},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ke},normalScale:{value:new Ne(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ge(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ge(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0},uvTransform:{value:new ke}},sprite:{diffuse:{value:new Ge(16777215)},opacity:{value:1},center:{value:new Ne(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ke},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0}}},Cn={basic:{uniforms:Jt([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.fog]),vertexShader:We.meshbasic_vert,fragmentShader:We.meshbasic_frag},lambert:{uniforms:Jt([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new Ge(0)},envMapIntensity:{value:1}}]),vertexShader:We.meshlambert_vert,fragmentShader:We.meshlambert_frag},phong:{uniforms:Jt([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new Ge(0)},specular:{value:new Ge(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:We.meshphong_vert,fragmentShader:We.meshphong_frag},standard:{uniforms:Jt([ve.common,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.roughnessmap,ve.metalnessmap,ve.fog,ve.lights,{emissive:{value:new Ge(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag},toon:{uniforms:Jt([ve.common,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.gradientmap,ve.fog,ve.lights,{emissive:{value:new Ge(0)}}]),vertexShader:We.meshtoon_vert,fragmentShader:We.meshtoon_frag},matcap:{uniforms:Jt([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,{matcap:{value:null}}]),vertexShader:We.meshmatcap_vert,fragmentShader:We.meshmatcap_frag},points:{uniforms:Jt([ve.points,ve.fog]),vertexShader:We.points_vert,fragmentShader:We.points_frag},dashed:{uniforms:Jt([ve.common,ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:We.linedashed_vert,fragmentShader:We.linedashed_frag},depth:{uniforms:Jt([ve.common,ve.displacementmap]),vertexShader:We.depth_vert,fragmentShader:We.depth_frag},normal:{uniforms:Jt([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,{opacity:{value:1}}]),vertexShader:We.meshnormal_vert,fragmentShader:We.meshnormal_frag},sprite:{uniforms:Jt([ve.sprite,ve.fog]),vertexShader:We.sprite_vert,fragmentShader:We.sprite_frag},background:{uniforms:{uvTransform:{value:new ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:We.background_vert,fragmentShader:We.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ke}},vertexShader:We.backgroundCube_vert,fragmentShader:We.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:We.cube_vert,fragmentShader:We.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:We.equirect_vert,fragmentShader:We.equirect_frag},distance:{uniforms:Jt([ve.common,ve.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:We.distance_vert,fragmentShader:We.distance_frag},shadow:{uniforms:Jt([ve.lights,ve.fog,{color:{value:new Ge(0)},opacity:{value:1}}]),vertexShader:We.shadow_vert,fragmentShader:We.shadow_frag}};Cn.physical={uniforms:Jt([Cn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ke},clearcoatNormalScale:{value:new Ne(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ke},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ke},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ke},sheen:{value:0},sheenColor:{value:new Ge(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ke},transmissionSamplerSize:{value:new Ne},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ke},attenuationDistance:{value:0},attenuationColor:{value:new Ge(0)},specularColor:{value:new Ge(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ke},anisotropyVector:{value:new Ne},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ke}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag};const Nr={r:0,b:0,g:0},JM=new ct,Th=new ke;Th.set(-1,0,0,0,1,0,0,0,1);function jM(n,e,t,i,s,r){const a=new Ge(0);let o=s===!0?0:1,c,l,u=null,h=0,d=null;function f(S){let A=S.isScene===!0?S.background:null;if(A&&A.isTexture){const b=S.backgroundBlurriness>0;A=e.get(A,b)}return A}function g(S){let A=!1;const b=f(S);b===null?p(a,o):b&&b.isColor&&(p(b,1),A=!0);const w=n.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||A)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function v(S,A){const b=f(A);b&&b.isCubeTexture?(l===void 0&&(l=new K(new Re(1,1,1),new Ni({name:"BackgroundCubeMaterial",uniforms:ms(Cn.backgroundCube.uniforms),vertexShader:Cn.backgroundCube.vertexShader,fragmentShader:Cn.backgroundCube.fragmentShader,side:jt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(w,E,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=b,l.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(JM.makeRotationFromEuler(A.backgroundRotation)).transpose(),b.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Th),l.material.toneMapped=Ke.getTransfer(b.colorSpace)!==rt,(u!==b||h!==b.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,u=b,h=b.version,d=n.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null)):b&&b.isTexture&&(c===void 0&&(c=new K(new Di(2,2),new Ni({name:"BackgroundMaterial",uniforms:ms(Cn.background.uniforms),vertexShader:Cn.background.vertexShader,fragmentShader:Cn.background.fragmentShader,side:Pi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=b,c.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,c.material.toneMapped=Ke.getTransfer(b.colorSpace)!==rt,b.matrixAutoUpdate===!0&&b.updateMatrix(),c.material.uniforms.uvTransform.value.copy(b.matrix),(u!==b||h!==b.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,u=b,h=b.version,d=n.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null))}function p(S,A){S.getRGB(Nr,Mh(n)),t.buffers.color.setClear(Nr.r,Nr.g,Nr.b,A,r)}function m(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(S,A=1){a.set(S),o=A,p(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(S){o=S,p(a,o)},render:g,addToRenderList:v,dispose:m}}function QM(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null);let r=s,a=!1;function o(D,U,V,P,H){let X=!1;const O=h(D,P,V,U);r!==O&&(r=O,l(r.object)),X=f(D,P,V,H),X&&g(D,P,V,H),H!==null&&e.update(H,n.ELEMENT_ARRAY_BUFFER),(X||a)&&(a=!1,b(D,U,V,P),H!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function c(){return n.createVertexArray()}function l(D){return n.bindVertexArray(D)}function u(D){return n.deleteVertexArray(D)}function h(D,U,V,P){const H=P.wireframe===!0;let X=i[U.id];X===void 0&&(X={},i[U.id]=X);const O=D.isInstancedMesh===!0?D.id:0;let q=X[O];q===void 0&&(q={},X[O]=q);let k=q[V.id];k===void 0&&(k={},q[V.id]=k);let j=k[H];return j===void 0&&(j=d(c()),k[H]=j),j}function d(D){const U=[],V=[],P=[];for(let H=0;H<t;H++)U[H]=0,V[H]=0,P[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:V,attributeDivisors:P,object:D,attributes:{},index:null}}function f(D,U,V,P){const H=r.attributes,X=U.attributes;let O=0;const q=V.getAttributes();for(const k in q)if(q[k].location>=0){const ne=H[k];let Se=X[k];if(Se===void 0&&(k==="instanceMatrix"&&D.instanceMatrix&&(Se=D.instanceMatrix),k==="instanceColor"&&D.instanceColor&&(Se=D.instanceColor)),ne===void 0||ne.attribute!==Se||Se&&ne.data!==Se.data)return!0;O++}return r.attributesNum!==O||r.index!==P}function g(D,U,V,P){const H={},X=U.attributes;let O=0;const q=V.getAttributes();for(const k in q)if(q[k].location>=0){let ne=X[k];ne===void 0&&(k==="instanceMatrix"&&D.instanceMatrix&&(ne=D.instanceMatrix),k==="instanceColor"&&D.instanceColor&&(ne=D.instanceColor));const Se={};Se.attribute=ne,ne&&ne.data&&(Se.data=ne.data),H[k]=Se,O++}r.attributes=H,r.attributesNum=O,r.index=P}function v(){const D=r.newAttributes;for(let U=0,V=D.length;U<V;U++)D[U]=0}function p(D){m(D,0)}function m(D,U){const V=r.newAttributes,P=r.enabledAttributes,H=r.attributeDivisors;V[D]=1,P[D]===0&&(n.enableVertexAttribArray(D),P[D]=1),H[D]!==U&&(n.vertexAttribDivisor(D,U),H[D]=U)}function S(){const D=r.newAttributes,U=r.enabledAttributes;for(let V=0,P=U.length;V<P;V++)U[V]!==D[V]&&(n.disableVertexAttribArray(V),U[V]=0)}function A(D,U,V,P,H,X,O){O===!0?n.vertexAttribIPointer(D,U,V,H,X):n.vertexAttribPointer(D,U,V,P,H,X)}function b(D,U,V,P){v();const H=P.attributes,X=V.getAttributes(),O=U.defaultAttributeValues;for(const q in X){const k=X[q];if(k.location>=0){let j=H[q];if(j===void 0&&(q==="instanceMatrix"&&D.instanceMatrix&&(j=D.instanceMatrix),q==="instanceColor"&&D.instanceColor&&(j=D.instanceColor)),j!==void 0){const ne=j.normalized,Se=j.itemSize,Me=e.get(j);if(Me===void 0)continue;const $=Me.buffer,se=Me.type,pe=Me.bytesPerElement,we=se===n.INT||se===n.UNSIGNED_INT||j.gpuType===Mc;if(j.isInterleavedBufferAttribute){const me=j.data,Ue=me.isInterleavedBuffer===!0?me.stride:me.itemSize,St=j.offset;if(me.isInstancedInterleavedBuffer||me.isInstancedBufferAttribute){for(let Ie=0;Ie<k.locationSize;Ie++)m(k.location+Ie,me.meshPerAttribute);D.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=me.meshPerAttribute*me.count)}else for(let Ie=0;Ie<k.locationSize;Ie++)p(k.location+Ie);n.bindBuffer(n.ARRAY_BUFFER,$);for(let Ie=0;Ie<k.locationSize;Ie++)A(k.location+Ie,Se/k.locationSize,se,ne,Ue*pe,(St+Se/k.locationSize*Ie)*pe,we)}else{if(j.isInstancedBufferAttribute){for(let me=0;me<k.locationSize;me++)m(k.location+me,j.meshPerAttribute);D.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let me=0;me<k.locationSize;me++)p(k.location+me);n.bindBuffer(n.ARRAY_BUFFER,$);for(let me=0;me<k.locationSize;me++)A(k.location+me,Se/k.locationSize,se,ne,Se*pe,Se/k.locationSize*me*pe,we)}}else if(O!==void 0){const ne=O[q];if(ne!==void 0)switch(ne.length){case 2:n.vertexAttrib2fv(k.location,ne);break;case 3:n.vertexAttrib3fv(k.location,ne);break;case 4:n.vertexAttrib4fv(k.location,ne);break;default:n.vertexAttrib1fv(k.location,ne)}}}}S()}function w(){L();for(const D in i){const U=i[D];for(const V in U){const P=U[V];for(const H in P){const X=P[H];for(const O in X)u(X[O].object),delete X[O];delete P[H]}}delete i[D]}}function E(D){if(i[D.id]===void 0)return;const U=i[D.id];for(const V in U){const P=U[V];for(const H in P){const X=P[H];for(const O in X)u(X[O].object),delete X[O];delete P[H]}}delete i[D.id]}function _(D){for(const U in i){const V=i[U];for(const P in V){const H=V[P];if(H[D.id]===void 0)continue;const X=H[D.id];for(const O in X)u(X[O].object),delete X[O];delete H[D.id]}}}function y(D){for(const U in i){const V=i[U],P=D.isInstancedMesh===!0?D.id:0,H=V[P];if(H!==void 0){for(const X in H){const O=H[X];for(const q in O)u(O[q].object),delete O[q];delete H[X]}delete V[P],Object.keys(V).length===0&&delete i[U]}}}function L(){R(),a=!0,r!==s&&(r=s,l(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:L,resetDefaultState:R,dispose:w,releaseStatesOfGeometry:E,releaseStatesOfObject:y,releaseStatesOfProgram:_,initAttributes:v,enableAttribute:p,disableUnusedAttributes:S}}function ey(n,e,t){let i;function s(c){i=c}function r(c,l){n.drawArrays(i,c,l),t.update(l,i,1)}function a(c,l,u){u!==0&&(n.drawArraysInstanced(i,c,l,u),t.update(l,i,u))}function o(c,l,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,u);let d=0;for(let f=0;f<u;f++)d+=l[f];t.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function ty(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const _=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==In&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){const y=_===Un&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==an&&_!==yn&&!y&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(_){if(_==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const u=c(l);u!==l&&(De("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);const h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&De("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&De("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),S=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),A=n.getParameter(n.MAX_VARYING_VECTORS),b=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=n.getParameter(n.MAX_SAMPLES),E=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:S,maxVaryings:A,maxFragmentUniforms:b,maxSamples:w,samples:E}}function ny(n){const e=this;let t=null,i=0,s=!1,r=!1;const a=new ci,o=new ke,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){const f=h.length!==0||d||i!==0||s;return s=d,i=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,f){const g=h.clippingPlanes,v=h.clipIntersection,p=h.clipShadows,m=n.get(h);if(!s||g===null||g.length===0||r&&!p)r?u(null):l();else{const S=r?0:i,A=S*4;let b=m.clippingState||null;c.value=b,b=u(g,d,A,f);for(let w=0;w!==A;++w)b[w]=t[w];m.clippingState=b,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=S}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,d,f,g){const v=h!==null?h.length:0;let p=null;if(v!==0){if(p=c.value,g!==!0||p===null){const m=f+v*4,S=d.matrixWorldInverse;o.getNormalMatrix(S),(p===null||p.length<m)&&(p=new Float32Array(m));for(let A=0,b=f;A!==v;++A,b+=4)a.copy(h[A]).applyMatrix4(S,o),a.normal.toArray(p,b),p[b+3]=a.constant}c.value=p,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,p}}class zc extends Ln{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new vh(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Re(5,5,5),r=new Ni({name:"CubemapFromEquirect",uniforms:ms(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:jt,blending:as});r.uniforms.tEquirect.value=t;const a=new K(s,r),o=t.minFilter;return t.minFilter===ui&&(t.minFilter=en),new ec(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}}const gu=256,iy=3,sy=20,Ah=256,Rh=16,ry=3,ay=new F,oy=new Ge;class Qs{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ec(1,10,null),this._boxMesh=new K(new Re(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){const{size:a=256,position:o=ay}=r,c=this._renderer;this._setSize(a);const l=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);const h=c.autoClear,d=c.autoClearColor,f=c.autoClearDepth,g=c.autoClearStencil,v=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,v===null&&(e.background=c.getClearColor(oy));const p=new ec(i,s,u);return p.position.copy(o),p.update(c,e),c.autoClear=h,c.autoClearColor=d,c.autoClearDepth=f,c.autoClearStencil=g,e.background=v,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=xu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=vu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(gu,ch(e))}_fromTexture(e,t){e.mapping===hs||e.mapping===Zs?this._setSize(e.image.length===0?gu:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,t=_u(e,!1,!1),i=Math.log2(e)-iy;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=_u(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){const s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;const a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===hs||e.mapping===Zs?(this._cubemapMaterial===null&&(this._cubemapMaterial=xu()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=vu()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=cy(),this._integrationMaterial=ly());const t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Rh);for(let a=0;a<=i;a++){const o=Qs.lodToRoughness(a,i);if(a>i-ry)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{const c=o>0?Math.log2(t)+.5*Math.log2(6/(Ah*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=uy());const i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,i),s.envMap.value=e.texture,this._renderCube(r,0,i)}}function _u(n,e,t){return new zc(n,{minFilter:ui,generateMipmaps:e,type:Un,colorSpace:ia,depthBuffer:t})}function tr(n,e,t){return new Ni({name:n,uniforms:e,vertexShader:We.cube_vert,fragmentShader:t,side:jt,blending:as,depthTest:!1,depthWrite:!1})}function cy(){return tr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ah}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function ly(){return tr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Rh}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function uy(){return tr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${sy}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function vu(){return tr("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function xu(){return tr("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function dy(n){let e=new WeakMap,t=new WeakMap,i=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){const f=d.mapping;if(f===Ta||f===Aa)if(e.has(d)){const g=e.get(d).texture;return o(g,d.mapping)}else{const g=d.image;if(g&&g.height>0){const v=new zc(g.height);return v.fromEquirectangularTexture(n,d),e.set(d,v),d.addEventListener("dispose",l),o(v.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){const f=d.mapping,g=f===Ta||f===Aa,v=f===hs||f===Zs;if(g||v){let p=t.get(d);const m=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return i===null&&(i=new Qs(n)),p=g?i.fromEquirectangular(d,p):i.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),p.texture;if(p!==void 0)return p.texture;{const S=d.image;return g&&S&&S.height>0||v&&S&&c(S)?(i===null&&(i=new Qs(n)),p=g?i.fromEquirectangular(d):i.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),d.addEventListener("dispose",u),p.texture):null}}}return d}function o(d,f){return f===Ta?d.mapping=hs:f===Aa&&(d.mapping=Zs),d}function c(d){let f=0;const g=6;for(let v=0;v<g;v++)d[v]!==void 0&&f++;return f===g}function l(d){const f=d.target;f.removeEventListener("dispose",l);const g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function u(d){const f=d.target;f.removeEventListener("dispose",u);const g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function h(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:h}}function hy(n){const e={};function t(i){if(e[i]!==void 0)return e[i];const s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const s=t(i);return s===null&&os("WebGLRenderer: "+i+" extension not supported."),s}}}function fy(n,e,t,i){const s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){c(g.target)}function c(g){g.index!==null&&e.remove(g.index);for(const p in g.attributes)e.remove(g.attributes[p]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);const v=r.get(g);v&&(e.remove(v),r.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function l(g,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),a.register(v,v.id,v),t.memory.geometries++),v}function u(g){const v=g.attributes;for(const p in v)e.update(v[p],n.ARRAY_BUFFER)}function h(g){const v=g.index,p=g.attributes.position;let m=0;if(p===void 0)return;const S=v!==null?v.array.length:p.array.length/3-1,A=p.count>=65535?ph:fh,b=new A(Math.ceil(S/3)*6,1),w=b.array;if(v!==null){const _=v.array;m=v.version;for(let y=0,L=0;y<S;y+=3){const R=_[y+0],D=_[y+1],U=_[y+2];w[L++]=R,w[L++]=D,w[L++]=D,w[L++]=U,w[L++]=U,w[L++]=R}}else{m=p.version;for(let _=0,y=0;_<S;_+=3){const L=_+0,R=_+1,D=_+2;w[y++]=L,w[y++]=R,w[y++]=R,w[y++]=D,w[y++]=D,w[y++]=L}}b.version=m;const E=r.get(g);E&&e.remove(E),r.set(g,b)}function d(g){const v=r.get(g);if(v){const p=g.index;p!==null&&v.version<p.version&&h(g)}else h(g);return r.get(g)}function f(){for(const g in s){const v=s[g].deref();v!==void 0&&c(v)}}return{get:l,update:u,getWireframeAttribute:d,dispose:f}}function py(n,e,t){let i;function s(h){i=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function c(h,d){n.drawElements(i,d,r,h*a),t.update(d,i,1)}function l(h,d,f){f!==0&&(n.drawElementsInstanced(i,d,r,h*a,f),t.update(d,i,f))}function u(h,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,h,0,f);let v=0;for(let p=0;p<f;p++)v+=d[p];t.update(v,i,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function my(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:Qe("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function gy(n,e,t){const i=new WeakMap,s=new Tt;function r(a,o,c){const l=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0;let d=i.get(o);if(d===void 0||d.count!==h){let R=function(){y.dispose(),i.delete(o),o.removeEventListener("dispose",R)};var f=R;d!==void 0&&d.texture.dispose();const g=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,p=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],S=o.morphAttributes.normal||[],A=o.morphAttributes.color||[];let b=0;g===!0&&(b=1),v===!0&&(b=2),p===!0&&(b=3);let w=o.attributes.position.count*b,E=1;w>e.maxTextureSize&&(E=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);const _=new Float32Array(w*E*4*h),y=new lh(_,w,E,h);y.type=yn,y.needsUpdate=!0;const L=b*4;for(let D=0;D<h;D++){const U=m[D],V=S[D],P=A[D],H=w*E*4*D;for(let X=0;X<U.count;X++){const O=X*L;g===!0&&(s.fromBufferAttribute(U,X),_[H+O+0]=s.x,_[H+O+1]=s.y,_[H+O+2]=s.z,_[H+O+3]=0),v===!0&&(s.fromBufferAttribute(V,X),_[H+O+4]=s.x,_[H+O+5]=s.y,_[H+O+6]=s.z,_[H+O+7]=0),p===!0&&(s.fromBufferAttribute(P,X),_[H+O+8]=s.x,_[H+O+9]=s.y,_[H+O+10]=s.z,_[H+O+11]=P.itemSize===4?s.w:1)}}d={count:h,texture:y,size:new Ne(w,E)},i.set(o,d),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let g=0;for(let p=0;p<l.length;p++)g+=l[p];const v=o.morphTargetsRelative?1:1-g;c.getUniforms().setValue(n,"morphTargetBaseInfluence",v),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function _y(n,e,t,i,s){let r=new WeakMap;function a(l){const u=s.render.frame,h=l.geometry,d=e.get(l,h);if(r.get(d)!==u&&(e.update(d),r.set(d,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==u&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,u))),l.isSkinnedMesh){const f=l.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return d}function o(){r=new WeakMap}function c(l){const u=l.target;u.removeEventListener("dispose",c),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}const vy={[Wd]:"LINEAR_TONE_MAPPING",[$d]:"REINHARD_TONE_MAPPING",[Xd]:"CINEON_TONE_MAPPING",[Sc]:"ACES_FILMIC_TONE_MAPPING",[qd]:"AGX_TONE_MAPPING",[Yd]:"NEUTRAL_TONE_MAPPING",[Zd]:"CUSTOM_TONE_MAPPING"};function xy(n,e,t,i,s,r){const a=new Ln(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,c=null,l=null;const u=new on;u.setAttribute("position",new pt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new pt([0,2,0,0,2,0],2));const h=new ox({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new K(u,h),f=new Eh(-1,1,1,-1,0,1);let g=null,v=null,p=!1,m,S=null,A=[],b=!1;this.setSize=function(w,E){a.setSize(w,E),o!==null&&o.setSize(w,E),c!==null&&c.setSize(w,E);for(let _=0;_<A.length;_++){const y=A[_];y.setSize&&y.setSize(w,E)}},this.setEffects=function(w){A=w,b=A.length>0&&A[0].isRenderPass===!0;const E=a.width,_=a.height;A.length>0&&o===null&&(o=new Ln(E,_,{type:Un,depthBuffer:!1,stencilBuffer:!1}),c=new Ln(E,_,{type:Un,depthBuffer:!1,stencilBuffer:!1}));const y=s===!0&&A.some(L=>L.needsDepthTexture===!0);y!==(a.depthTexture!==null)&&(y===!0&&l===null&&(l=new ps(E,_),r===!0&&(l.format=di,l.type=fs)),a.dispose(),a.depthTexture=y?l:null,a.resolveDepthBuffer=y,a.storeMultisampledDepthBuffer=y);for(let L=0;L<A.length;L++){const R=A[L];R.setSize&&R.setSize(E,_),y&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(l)}},this.begin=function(w,E){if(p||w.toneMapping===Xn&&A.length===0)return!1;if(S=E,E!==null){const _=E.width,y=E.height;(a.width!==_||a.height!==y)&&this.setSize(_,y)}return b===!1&&w.setRenderTarget(a),m=w.toneMapping,w.toneMapping=Xn,!0},this.hasRenderPass=function(){return b},this.end=function(w,E){w.toneMapping=m,p=!0;let _=a,y=o;for(let L=0;L<A.length;L++){const R=A[L];R.enabled!==!1&&(R.render(w,y,_,E),R.needsSwap!==!1&&(_=y,y=y===o?c:o))}if(g!==w.outputColorSpace||v!==w.toneMapping){g=w.outputColorSpace,v=w.toneMapping,h.defines={},Ke.getTransfer(g)===rt&&(h.defines.SRGB_TRANSFER="");const L=vy[v];L&&(h.defines[L]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=_.texture,w.setRenderTarget(S),w.render(d,f),S=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),u.dispose(),h.dispose()}}const Ch=new Zt,Ph=new ps(1,1),Ih=new xh(1),Lh=new lh,Dh=new Ov,Nh=new vh,Su=[],Mu=[],yu=new Float32Array(16),bu=new Float32Array(9),Eu=new Float32Array(4);function Ss(n,e,t){const i=n[0];if(i<=0||i>0)return n;const s=e*t;let r=Su[s];if(r===void 0&&(r=new Float32Array(s),Su[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function Lt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Dt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function ma(n,e){let t=Mu[e];t===void 0&&(t=new Int32Array(e),Mu[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Sy(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function My(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;n.uniform2fv(this.addr,e),Dt(t,e)}}function yy(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Lt(t,e))return;n.uniform3fv(this.addr,e),Dt(t,e)}}function by(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;n.uniform4fv(this.addr,e),Dt(t,e)}}function Ey(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Lt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Dt(t,e)}else{if(Lt(t,i))return;Eu.set(i),n.uniformMatrix2fv(this.addr,!1,Eu),Dt(t,i)}}function wy(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Lt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Dt(t,e)}else{if(Lt(t,i))return;bu.set(i),n.uniformMatrix3fv(this.addr,!1,bu),Dt(t,i)}}function Ty(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Lt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Dt(t,e)}else{if(Lt(t,i))return;yu.set(i),n.uniformMatrix4fv(this.addr,!1,yu),Dt(t,i)}}function Ay(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Ry(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;n.uniform2iv(this.addr,e),Dt(t,e)}}function Cy(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Lt(t,e))return;n.uniform3iv(this.addr,e),Dt(t,e)}}function Py(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;n.uniform4iv(this.addr,e),Dt(t,e)}}function Iy(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Ly(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;n.uniform2uiv(this.addr,e),Dt(t,e)}}function Dy(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Lt(t,e))return;n.uniform3uiv(this.addr,e),Dt(t,e)}}function Ny(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;n.uniform4uiv(this.addr,e),Dt(t,e)}}function ga(n){return n.version===0&&(n.compareFunction=rh,n.needsUpdate=!0),n}function Uy(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=ga(Ph):r=Ch,t.setTexture2D(e||r,s)}function Oy(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Dh,s)}function Fy(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=ga(Ih):r=Nh,t.setTextureCube(e||r,s)}function zy(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Lh,s)}function ky(n){switch(n){case 5126:return Sy;case 35664:return My;case 35665:return yy;case 35666:return by;case 35674:return Ey;case 35675:return wy;case 35676:return Ty;case 5124:case 35670:return Ay;case 35667:case 35671:return Ry;case 35668:case 35672:return Cy;case 35669:case 35673:return Py;case 5125:return Iy;case 36294:return Ly;case 36295:return Dy;case 36296:return Ny;case 35678:case 36198:case 36298:case 36306:case 35682:return Uy;case 35679:case 36299:case 36307:return Oy;case 35680:case 36300:case 36308:case 36293:return Fy;case 36289:case 36303:case 36311:case 36292:return zy}}function By(n,e){n.uniform1fv(this.addr,e)}function Gy(n,e){const t=Ss(e,this.size,2);n.uniform2fv(this.addr,t)}function Hy(n,e){const t=Ss(e,this.size,3);n.uniform3fv(this.addr,t)}function Vy(n,e){const t=Ss(e,this.size,4);n.uniform4fv(this.addr,t)}function Wy(n,e){const t=Ss(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function $y(n,e){const t=Ss(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Xy(n,e){const t=Ss(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Zy(n,e){n.uniform1iv(this.addr,e)}function qy(n,e){n.uniform2iv(this.addr,e)}function Yy(n,e){n.uniform3iv(this.addr,e)}function Ky(n,e){n.uniform4iv(this.addr,e)}function Jy(n,e){n.uniform1uiv(this.addr,e)}function jy(n,e){n.uniform2uiv(this.addr,e)}function Qy(n,e){n.uniform3uiv(this.addr,e)}function eb(n,e){n.uniform4uiv(this.addr,e)}function tb(n,e,t){const i=this.cache,s=e.length,r=ma(t,s);Lt(i,r)||(n.uniform1iv(this.addr,r),Dt(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=ga(Ph):a=Ch;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function nb(n,e,t){const i=this.cache,s=e.length,r=ma(t,s);Lt(i,r)||(n.uniform1iv(this.addr,r),Dt(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Dh,r[a])}function ib(n,e,t){const i=this.cache,s=e.length,r=ma(t,s);Lt(i,r)||(n.uniform1iv(this.addr,r),Dt(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=ga(Ih):a=Nh;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function sb(n,e,t){const i=this.cache,s=e.length,r=ma(t,s);Lt(i,r)||(n.uniform1iv(this.addr,r),Dt(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Lh,r[a])}function rb(n){switch(n){case 5126:return By;case 35664:return Gy;case 35665:return Hy;case 35666:return Vy;case 35674:return Wy;case 35675:return $y;case 35676:return Xy;case 5124:case 35670:return Zy;case 35667:case 35671:return qy;case 35668:case 35672:return Yy;case 35669:case 35673:return Ky;case 5125:return Jy;case 36294:return jy;case 36295:return Qy;case 36296:return eb;case 35678:case 36198:case 36298:case 36306:case 35682:return tb;case 35679:case 36299:case 36307:return nb;case 35680:case 36300:case 36308:case 36293:return ib;case 36289:case 36303:case 36311:case 36292:return sb}}class ab{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=ky(t.type)}}class ob{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=rb(t.type)}}class cb{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],i)}}}const ja=/(\w+)(\])?(\[|\.)?/g;function wu(n,e){n.seq.push(e),n.map[e.id]=e}function lb(n,e,t){const i=n.name,s=i.length;for(ja.lastIndex=0;;){const r=ja.exec(i),a=ja.lastIndex;let o=r[1];const c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){wu(t,l===void 0?new ab(o,n,e):new ob(o,n,e));break}else{let h=t.map[o];h===void 0&&(h=new cb(o),wu(t,h)),t=h}}}class $r{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){const o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);lb(o,c,this)}const s=[],r=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){const r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){const s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],c=i[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){const i=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&i.push(a)}return i}}function Tu(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const ub=37297;let db=0;function hb(n,e){const t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}const Au=new ke;function fb(n){Ke._getMatrix(Au,Ke.workingColorSpace,n);const e=`mat3( ${Au.elements.map(t=>t.toFixed(4))} )`;switch(Ke.getTransfer(n)){case sa:return[e,"LinearTransferOETF"];case rt:return[e,"sRGBTransferOETF"];default:return De("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Ru(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+hb(n.getShaderSource(e),o)}else return r}function pb(n,e){const t=fb(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const mb={[Wd]:"Linear",[$d]:"Reinhard",[Xd]:"Cineon",[Sc]:"ACESFilmic",[qd]:"AgX",[Yd]:"Neutral",[Zd]:"Custom"};function gb(n,e){const t=mb[e];return t===void 0?(De("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Ur=new F;function _b(){Ke.getLuminanceCoefficients(Ur);const n=Ur.x.toFixed(4),e=Ur.y.toFixed(4),t=Ur.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function vb(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Os).join(`
`)}function xb(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Sb(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(e,s),a=r.name;let o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function Os(n){return n!==""}function Cu(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Pu(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Mb=/^[ \t]*#include +<([\w\d./]+)>/gm;function tc(n){return n.replace(Mb,yb)}function yb(n,e){const t=We[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return tc(t)}const bb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Iu(n){return n.replace(bb,Eb)}function Eb(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Lu(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}const wb={[Br]:"SHADOWMAP_TYPE_PCF",[Us]:"SHADOWMAP_TYPE_VSM"};function Tb(n){return wb[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Ab={[Zs]:"ENVMAP_MODE_REFRACTION"};function Rb(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Ab[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Cb={[xc]:"ENVMAP_BLENDING_MULTIPLY",[tv]:"ENVMAP_BLENDING_MIX",[nv]:"ENVMAP_BLENDING_ADD"};function Pb(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Cb[n.combine]||"ENVMAP_BLENDING_NONE"}function Ib(n,e,t,i){const s=n.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const c=Tb(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=Rb(t),h=Pb(t),d=vb(t),f=xb(r),g=s.createProgram();let v,p,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Os).join(`
`),v.length>0&&(v+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Os).join(`
`),p.length>0&&(p+=`
`)):(v=[Lu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Os).join(`
`),p=[Lu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Xn?"#define TONE_MAPPING":"",t.toneMapping!==Xn?We.tonemapping_pars_fragment:"",t.toneMapping!==Xn?gb("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",We.colorspace_pars_fragment,pb("linearToOutputTexel",t.outputColorSpace),_b(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Os).join(`
`)),a=tc(a),a=Cu(a,t),a=Pu(a,t),o=tc(o),o=Cu(o,t),o=Pu(o,t),a=Iu(a),o=Iu(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,v=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,p=["#define varying in",t.glslVersion===kl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===kl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const S=m+v+a,A=m+p+o,b=Tu(s,s.VERTEX_SHADER,S),w=Tu(s,s.FRAGMENT_SHADER,A);s.attachShader(g,b),s.attachShader(g,w),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function E(R){if(n.debug.checkShaderErrors){const D=s.getProgramInfoLog(g)||"",U=s.getShaderInfoLog(b)||"",V=s.getShaderInfoLog(w)||"",P=D.trim(),H=U.trim(),X=V.trim();let O=!0,q=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(O=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,b,w);else{const k=Ru(s,b,"vertex"),j=Ru(s,w,"fragment");Qe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+P+`
`+k+`
`+j)}else P!==""?De("WebGLProgram: Program Info Log:",P):(H===""||X==="")&&(q=!1);q&&(R.diagnostics={runnable:O,programLog:P,vertexShader:{log:H,prefix:v},fragmentShader:{log:X,prefix:p}})}s.deleteShader(b),s.deleteShader(w),_=new $r(s,g),y=Sb(s,g)}let _;this.getUniforms=function(){return _===void 0&&E(this),_};let y;this.getAttributes=function(){return y===void 0&&E(this),y};let L=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(g,ub)),L},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=db++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=b,this.fragmentShader=w,this}let Lb=0;class Db{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){const s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new Nb(e),t.set(e,i)),i}}class Nb{constructor(e){this.id=Lb++,this.code=e,this.usedTimes=0}}function Ub(n){return n===Ii||n===ea||n===ta}function Ob(n,e,t,i,s,r){const a=new uh,o=new Db,c=new Set,l=[],u=new Map,h=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(_){return c.add(_),_===0?"uv":`uv${_}`}function g(_,y,L,R,D,U){const V=R.fog,P=D.geometry,H=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?R.environment:null,X=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,O=e.get(_.envMap||H,X),q=d[_.type];let k=i.precision;_.precision!==null&&(k=i.getMaxPrecision(_.precision),k!==_.precision&&De("WebGLProgram.getParameters:",_.precision,"not supported, using",k,"instead."));const j=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,ne=j!==void 0?j.length:0;let Se=0;P.morphAttributes.position!==void 0&&(Se=1),P.morphAttributes.normal!==void 0&&(Se=2),P.morphAttributes.color!==void 0&&(Se=3);let Me,$,se,pe;if(q){const _e=Cn[q];Me=_e.vertexShader,$=_e.fragmentShader}else{Me=_.vertexShader,$=_.fragmentShader;const _e=o.getVertexShaderStage(_),st=o.getFragmentShaderStage(_);o.update(_,_e,st),se=_e.id,pe=st.id}const we=n.getRenderTarget(),me=n.state.buffers.depth.getReversed(),Ue=D.isInstancedMesh===!0,St=D.isBatchedMesh===!0,Ie=!!_.map,je=!!_.matcap,it=!!O,$e=it&&O.isPMREMTexture===!0,Nt=!!_.aoMap,Et=!!_.lightMap,Qt=!!_.bumpMap&&_.wireframe===!1,gt=!!_.normalMap,wn=!!_.displacementMap,Ut=!!_.emissiveMap,cn=!!_.metalnessMap,ln=!!_.roughnessMap,un=_.anisotropy>0,N=_.clearcoat>0,dn=_.diffuseRoughness>0,ht=_.dispersion>0,ft=_.retroreflectivity>0,ge=_.iridescence>0,Pt=_.sheen>0,Le=_.transmission>0,Oe=un&&!!_.anisotropyMap,T=N&&!!_.clearcoatMap,x=N&&!!_.clearcoatNormalMap,B=N&&!!_.clearcoatRoughnessMap,ie=dn&&!!_.diffuseRoughnessMap,ee=ge&&!!_.iridescenceMap,oe=ge&&!!_.iridescenceThicknessMap,he=Pt&&!!_.sheenColorMap,Y=Pt&&!!_.sheenRoughnessMap,J=!!_.specularMap,le=!!_.specularColorMap,C=!!_.specularIntensityMap,Q=Le&&!!_.transmissionMap,Z=Le&&!!_.thicknessMap,ue=!!_.gradientMap,ae=!!_.alphaMap,ce=_.alphaTest>0,Ae=!!_.alphaHash,Ve=!!_.extensions;let re=Xn;_.toneMapped&&(we===null||we.isXRRenderTarget===!0)&&(re=n.toneMapping);const Pe=$e?O.isCompressedCubeTexture?O.image[0].mipmaps:O.mipmaps:null,He={shaderID:q,shaderType:_.type,shaderName:_.name,vertexShader:Me,fragmentShader:$,defines:_.defines,customVertexShaderID:se,customFragmentShaderID:pe,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:k,batching:St,batchingColor:St&&D._colorsTexture!==null,instancing:Ue,instancingColor:Ue&&D.instanceColor!==null,instancingMorph:Ue&&D.morphTexture!==null,outputColorSpace:we===null?n.outputColorSpace:we.isXRRenderTarget===!0?we.texture.colorSpace:Ke.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Ie,matcap:je,envMap:it,envMapMode:it&&O.mapping,envMapPMREM:$e,envMapMaxLod:$e?Pe.length-1:null,envMapSize:$e?Pe[0].width:null,aoMap:Nt,lightMap:Et,bumpMap:Qt,normalMap:gt,displacementMap:wn,emissiveMap:Ut,normalMapObjectSpace:gt&&_.normalMapType===rv,normalMapTangentSpace:gt&&_.normalMapType===na,packedNormalMap:gt&&_.normalMapType===na&&Ub(_.normalMap.format),metalnessMap:cn,roughnessMap:ln,anisotropy:un,anisotropyMap:Oe,clearcoat:N,clearcoatMap:T,clearcoatNormalMap:x,clearcoatRoughnessMap:B,diffuseRoughness:dn,diffuseRoughnessMap:ie,dispersion:ht,retroreflection:ft,iridescence:ge,iridescenceMap:ee,iridescenceThicknessMap:oe,sheen:Pt,sheenColorMap:he,sheenRoughnessMap:Y,specularMap:J,specularColorMap:le,specularIntensityMap:C,transmission:Le,transmissionMap:Q,thicknessMap:Z,gradientMap:ue,opaque:_.transparent===!1&&_.blending===Gs&&_.alphaToCoverage===!1,alphaMap:ae,alphaTest:ce,alphaHash:Ae,combine:_.combine,mapUv:Ie&&f(_.map.channel),aoMapUv:Nt&&f(_.aoMap.channel),lightMapUv:Et&&f(_.lightMap.channel),bumpMapUv:Qt&&f(_.bumpMap.channel),normalMapUv:gt&&f(_.normalMap.channel),displacementMapUv:wn&&f(_.displacementMap.channel),emissiveMapUv:Ut&&f(_.emissiveMap.channel),metalnessMapUv:cn&&f(_.metalnessMap.channel),roughnessMapUv:ln&&f(_.roughnessMap.channel),anisotropyMapUv:Oe&&f(_.anisotropyMap.channel),clearcoatMapUv:T&&f(_.clearcoatMap.channel),clearcoatNormalMapUv:x&&f(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:B&&f(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ie&&f(_.diffuseRoughnessMap.channel),iridescenceMapUv:ee&&f(_.iridescenceMap.channel),iridescenceThicknessMapUv:oe&&f(_.iridescenceThicknessMap.channel),sheenColorMapUv:he&&f(_.sheenColorMap.channel),sheenRoughnessMapUv:Y&&f(_.sheenRoughnessMap.channel),specularMapUv:J&&f(_.specularMap.channel),specularColorMapUv:le&&f(_.specularColorMap.channel),specularIntensityMapUv:C&&f(_.specularIntensityMap.channel),transmissionMapUv:Q&&f(_.transmissionMap.channel),thicknessMapUv:Z&&f(_.thicknessMap.channel),alphaMapUv:ae&&f(_.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(gt||un),vertexNormals:!!P.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!P.attributes.uv&&(Ie||ae),fog:!!V,useFog:_.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||P.attributes.normal===void 0&&gt===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:me,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:ne,morphTextureStride:Se,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numLightProbeGrids:U.filter(_e=>_e.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&L.length>0,shadowMapType:n.shadowMap.type,toneMapping:re,decodeVideoTexture:Ie&&_.map.isVideoTexture===!0&&Ke.getTransfer(_.map.colorSpace)===rt,decodeVideoTextureEmissive:Ut&&_.emissiveMap.isVideoTexture===!0&&Ke.getTransfer(_.emissiveMap.colorSpace)===rt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Vn,flipSided:_.side===jt,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Ve&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ve&&_.extensions.multiDraw===!0||St)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return He.vertexUv1s=c.has(1),He.vertexUv2s=c.has(2),He.vertexUv3s=c.has(3),c.clear(),He}function v(_){const y=[];if(_.shaderID?y.push(_.shaderID):(y.push(_.customVertexShaderID),y.push(_.customFragmentShaderID)),_.defines!==void 0)for(const L in _.defines)y.push(L),y.push(_.defines[L]);return _.isRawShaderMaterial===!1&&(p(y,_),m(y,_),y.push(n.outputColorSpace)),y.push(_.customProgramCacheKey),y.join()}function p(_,y){_.push(y.precision),_.push(y.outputColorSpace),_.push(y.envMapMode),_.push(y.envMapPMREM),_.push(y.envMapMaxLod),_.push(y.envMapSize),_.push(y.mapUv),_.push(y.alphaMapUv),_.push(y.lightMapUv),_.push(y.aoMapUv),_.push(y.bumpMapUv),_.push(y.normalMapUv),_.push(y.displacementMapUv),_.push(y.emissiveMapUv),_.push(y.metalnessMapUv),_.push(y.roughnessMapUv),_.push(y.anisotropyMapUv),_.push(y.clearcoatMapUv),_.push(y.clearcoatNormalMapUv),_.push(y.clearcoatRoughnessMapUv),_.push(y.diffuseRoughnessMapUv),_.push(y.iridescenceMapUv),_.push(y.iridescenceThicknessMapUv),_.push(y.sheenColorMapUv),_.push(y.sheenRoughnessMapUv),_.push(y.specularMapUv),_.push(y.specularColorMapUv),_.push(y.specularIntensityMapUv),_.push(y.transmissionMapUv),_.push(y.thicknessMapUv),_.push(y.combine),_.push(y.fogExp2),_.push(y.sizeAttenuation),_.push(y.morphTargetsCount),_.push(y.numSunLights),_.push(y.numDirLights),_.push(y.numPointLights),_.push(y.numSpotLights),_.push(y.numSpotLightMaps),_.push(y.numHemiLights),_.push(y.numRectAreaLights),_.push(y.numSunLightShadows),_.push(y.numDirLightShadows),_.push(y.numPointLightShadows),_.push(y.numSpotLightShadows),_.push(y.numSpotLightShadowsWithMaps),_.push(y.numLightProbes),_.push(y.numLightProbeGrids),_.push(y.shadowMapType),_.push(y.toneMapping),_.push(y.numClippingPlanes),_.push(y.numClipIntersection),_.push(y.depthPacking)}function m(_,y){a.disableAll(),y.instancing&&a.enable(0),y.instancingColor&&a.enable(1),y.instancingMorph&&a.enable(2),y.matcap&&a.enable(3),y.envMap&&a.enable(4),y.normalMapObjectSpace&&a.enable(5),y.normalMapTangentSpace&&a.enable(6),y.clearcoat&&a.enable(7),y.iridescence&&a.enable(8),y.alphaTest&&a.enable(9),y.vertexColors&&a.enable(10),y.vertexAlphas&&a.enable(11),y.vertexUv1s&&a.enable(12),y.vertexUv2s&&a.enable(13),y.vertexUv3s&&a.enable(14),y.vertexTangents&&a.enable(15),y.anisotropy&&a.enable(16),y.alphaHash&&a.enable(17),y.batching&&a.enable(18),y.dispersion&&a.enable(19),y.retroreflection&&a.enable(24),y.diffuseRoughness&&a.enable(25),y.batchingColor&&a.enable(20),y.gradientMap&&a.enable(21),y.packedNormalMap&&a.enable(22),y.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),y.numLightProbeGrids>0&&a.enable(22),y.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function S(_){const y=d[_.type];let L;if(y){const R=Cn[y];L=sx.clone(R.uniforms)}else L=_.uniforms;return L}function A(_,y){let L=u.get(y);return L!==void 0?++L.usedTimes:(L=new Ib(n,y,_,s),l.push(L),u.set(y,L)),L}function b(_){if(--_.usedTimes===0){const y=l.indexOf(_);l[y]=l[l.length-1],l.pop(),u.delete(_.cacheKey),_.destroy()}}function w(_){o.remove(_)}function E(){o.dispose()}return{getParameters:g,getProgramCacheKey:v,getUniforms:S,acquireProgram:A,releaseProgram:b,releaseShaderCache:w,programs:l,dispose:E}}function Fb(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,c){n.get(a)[o]=c}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function zb(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Du(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Nu(){const n=[];let e=0;const t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,g,v,p,m){let S=n[e];return S===void 0?(S={id:d.id,object:d,geometry:f,material:g,materialVariant:a(d),groupOrder:v,renderOrder:d.renderOrder,z:p,group:m},n[e]=S):(S.id=d.id,S.object=d,S.geometry=f,S.material=g,S.materialVariant=a(d),S.groupOrder=v,S.renderOrder=d.renderOrder,S.z=p,S.group=m),e++,S}function c(d,f,g,v,p,m,S){S.reversedDepth===!0&&(p=-p);const A=o(d,f,g,v,p,m);g.transmission>0?i.push(A):g.transparent===!0?s.push(A):t.push(A)}function l(d,f,g,v,p,m){const S=o(d,f,g,v,p,m);g.transmission>0?i.unshift(S):g.transparent===!0?s.unshift(S):t.unshift(S)}function u(d,f){t.length>1&&t.sort(d||zb),i.length>1&&i.sort(f||Du),s.length>1&&s.sort(f||Du)}function h(){for(let d=e,f=n.length;d<f;d++){const g=n[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:c,unshift:l,finish:h,sort:u}}function kb(){let n=new WeakMap;function e(i,s){const r=n.get(i);let a;return r===void 0?(a=new Nu,n.set(i,[a])):s>=r.length?(a=new Nu,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function Bb(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new F,color:new Ge};break;case"SpotLight":t={position:new F,direction:new F,color:new Ge,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new Ge,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new Ge,groundColor:new Ge};break;case"RectAreaLight":t={color:new Ge,position:new F,halfWidth:new F,halfHeight:new F};break}return n[e.id]=t,t}}}function Gb(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let Hb=0;function Vb(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Wb(n){const e=new Bb,t=Gb(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new F);const s=new F,r=new ct,a=new ct;function o(l){let u=0,h=0,d=0;for(let U=0;U<9;U++)i.probe[U].set(0,0,0);let f=0,g=0,v=0,p=0,m=0,S=0,A=0,b=0,w=0,E=0,_=0,y=0,L=0,R=0;l.sort(Vb);for(let U=0,V=l.length;U<V;U++){const P=l[U],H=P.color,X=P.intensity,O=P.distance;let q=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Ii?q=P.shadow.map.texture:q=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)u+=H.r*X,h+=H.g*X,d+=H.b*X;else if(P.isLightProbe){for(let k=0;k<9;k++)i.probe[k].addScaledVector(P.sh.coefficients[k],X);R++}else if(P.isSunLight){const k=e.get(P);if(k.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const j=P.shadow,ne=t.get(P);ne.shadowIntensity=j.intensity,ne.shadowBias=j.bias,ne.shadowNormalBias=j.normalBias,ne.shadowRadius=j.radius,ne.shadowMapSize.copy(j.mapSize).multiply(j.getFrameExtents()),i.sunShadow[g]=ne,i.sunShadowMap[g]=q;const Se=j.getViewportCount();for(let Me=0;Me<Se;Me++)i.sunShadowMatrix[v+Me]=j.getMatrix(Me),i.sunShadowCascade[v+Me]=j._cascadeData[Me];v+=Se,g++}i.sun[f]=k,f++}else if(P.isDirectionalLight){const k=e.get(P);if(k.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const j=P.shadow,ne=t.get(P);ne.shadowIntensity=j.intensity,ne.shadowBias=j.bias,ne.shadowNormalBias=j.normalBias,ne.shadowRadius=j.radius,ne.shadowMapSize=j.mapSize,i.directionalShadow[p]=ne,i.directionalShadowMap[p]=q,i.directionalShadowMatrix[p]=P.shadow.matrix,w++}i.directional[p]=k,p++}else if(P.isSpotLight){const k=e.get(P);k.position.setFromMatrixPosition(P.matrixWorld),k.color.copy(H).multiplyScalar(X),k.distance=O,k.coneCos=Math.cos(P.angle),k.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),k.decay=P.decay,i.spot[S]=k;const j=P.shadow;if(P.map&&(i.spotLightMap[y]=P.map,y++,j.updateMatrices(P),P.castShadow&&L++),i.spotLightMatrix[S]=j.matrix,P.castShadow){const ne=t.get(P);ne.shadowIntensity=j.intensity,ne.shadowBias=j.bias,ne.shadowNormalBias=j.normalBias,ne.shadowRadius=j.radius,ne.shadowMapSize=j.mapSize,i.spotShadow[S]=ne,i.spotShadowMap[S]=q,_++}S++}else if(P.isRectAreaLight){const k=e.get(P);k.color.copy(H).multiplyScalar(X),k.halfWidth.set(P.width*.5,0,0),k.halfHeight.set(0,P.height*.5,0),i.rectArea[A]=k,A++}else if(P.isPointLight){const k=e.get(P);if(k.color.copy(P.color).multiplyScalar(P.intensity),k.distance=P.distance,k.decay=P.decay,P.castShadow){const j=P.shadow,ne=t.get(P);ne.shadowIntensity=j.intensity,ne.shadowBias=j.bias,ne.shadowNormalBias=j.normalBias,ne.shadowRadius=j.radius,ne.shadowMapSize=j.mapSize,ne.shadowCameraNear=j.camera.near,ne.shadowCameraFar=j.camera.far,i.pointShadow[m]=ne,i.pointShadowMap[m]=q,i.pointShadowMatrix[m]=P.shadow.matrix,E++}i.point[m]=k,m++}else if(P.isHemisphereLight){const k=e.get(P);k.skyColor.copy(P.color).multiplyScalar(X),k.groundColor.copy(P.groundColor).multiplyScalar(X),i.hemi[b]=k,b++}}A>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ve.LTC_FLOAT_1,i.rectAreaLTC2=ve.LTC_FLOAT_2):(i.rectAreaLTC1=ve.LTC_HALF_1,i.rectAreaLTC2=ve.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=d;const D=i.hash;(D.sunLength!==f||D.directionalLength!==p||D.pointLength!==m||D.spotLength!==S||D.rectAreaLength!==A||D.hemiLength!==b||D.numSunShadows!==g||D.numDirectionalShadows!==w||D.numPointShadows!==E||D.numSpotShadows!==_||D.numSpotMaps!==y||D.numLightProbes!==R)&&(i.sun.length=f,i.directional.length=p,i.spot.length=S,i.rectArea.length=A,i.point.length=m,i.hemi.length=b,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=E,i.pointShadowMap.length=E,i.pointShadowMatrix.length=E,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+y-L,i.spotLightMap.length=y,i.numSpotLightShadowsWithMaps=L,i.numLightProbes=R,D.sunLength=f,D.directionalLength=p,D.pointLength=m,D.spotLength=S,D.rectAreaLength=A,D.hemiLength=b,D.numSunShadows=g,D.numDirectionalShadows=w,D.numPointShadows=E,D.numSpotShadows=_,D.numSpotMaps=y,D.numLightProbes=R,i.version=Hb++)}function c(l,u){let h=0,d=0,f=0,g=0,v=0,p=0;const m=u.matrixWorldInverse;for(let S=0,A=l.length;S<A;S++){const b=l[S];if(b.isSunLight){const w=i.sun[h];w.direction.setFromMatrixPosition(b.matrixWorld),w.direction.transformDirection(m),h++}else if(b.isDirectionalLight){const w=i.directional[d];w.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),d++}else if(b.isSpotLight){const w=i.spot[g];w.position.setFromMatrixPosition(b.matrixWorld),w.position.applyMatrix4(m),w.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),g++}else if(b.isRectAreaLight){const w=i.rectArea[v];w.position.setFromMatrixPosition(b.matrixWorld),w.position.applyMatrix4(m),a.identity(),r.copy(b.matrixWorld),r.premultiply(m),a.extractRotation(r),w.halfWidth.set(b.width*.5,0,0),w.halfHeight.set(0,b.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),v++}else if(b.isPointLight){const w=i.point[f];w.position.setFromMatrixPosition(b.matrixWorld),w.position.applyMatrix4(m),f++}else if(b.isHemisphereLight){const w=i.hemi[p];w.direction.setFromMatrixPosition(b.matrixWorld),w.direction.transformDirection(m),p++}}}return{setup:o,setupView:c,state:i}}function Uu(n){const e=new Wb(n),t=[],i=[],s=[];function r(h){u.camera=h,t.length=0,i.length=0,s.length=0}function a(h){h.isLightProbeGrid?s.push(h):t.push(h)}function o(h){i.push(h)}function c(){e.setup(t),s.sort((h,d)=>h.priority-d.priority||h.id-d.id)}function l(h){e.setupView(t,h)}const u={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function $b(n){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new Uu(n),e.set(s,[o])):r>=a.length?(o=new Uu(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}const Xb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Zb=`uniform sampler2D shadow_pass;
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
}`,qb=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],Yb=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],Ou=new ct,Ls=new F,Qa=new F;function Kb(n,e,t){let i=new Js;const s=new Ne,r=new Ne,a=new Tt,o=new lx,c=new ux,l={},u=t.maxTextureSize,h={[Pi]:jt,[jt]:Pi,[Vn]:Vn},d=new Ni({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ne},radius:{value:4}},vertexShader:Xb,fragmentShader:Zb}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new on;g.setAttribute("position",new qn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new K(g,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Br;let m=this.type;this.render=function(E,_,y){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||E.length===0)return;this.type===Gd&&(De("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Br);const L=n.getRenderTarget(),R=n.getActiveCubeFace(),D=n.getActiveMipmapLevel(),U=n.state;U.setBlending(as),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);const V=m!==this.type;V&&_.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(H=>H.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,H=E.length;P<H;P++){const X=E[P],O=X.shadow;if(O===void 0){De("WebGLShadowMap:",X,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);const q=O.getFrameExtents();s.multiply(q),r.copy(O.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/q.x),s.x=r.x*q.x,O.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/q.y),s.y=r.y*q.y,O.mapSize.y=r.y));const k=n.state.buffers.depth.getReversed();if(O.camera._reversedDepth=k,O.map===null||V===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===Us){if(X.isPointLight){De("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new Ln(s.x,s.y,{format:Ii,type:Un,minFilter:en,magFilter:en,generateMipmaps:!1}),O.map.texture.name=X.name+".shadowMap",O.map.depthTexture=new ps(s.x,s.y,yn),O.map.depthTexture.name=X.name+".shadowMapDepth",O.map.depthTexture.format=mi,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Gt,O.map.depthTexture.magFilter=Gt}else X.isPointLight?(O.map=new zc(s.x),O.map.depthTexture=new xh(s.x,Nn)):(O.map=new Ln(s.x,s.y),O.map.depthTexture=new ps(s.x,s.y,Nn)),O.map.depthTexture.name=X.name+".shadowMap",O.map.depthTexture.format=mi,this.type===Br?(O.map.depthTexture.compareFunction=k?sh:ih,O.map.depthTexture.minFilter=en,O.map.depthTexture.magFilter=en):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Gt,O.map.depthTexture.magFilter=Gt);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==s.x||O.map.height!==s.y)&&O.map.setSize(s.x,s.y);const j=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();X.isPointLight!==!0&&O.updateMatrices(X,y);const ne=(O.camera.layers.mask&4294967294)!==0?O.camera.layers:y.layers;for(let Se=0;Se<j;Se++){const Me=O.getCamera(Se);if(X.isPointLight){const $=O.camera,se=O.matrix,pe=X.distance||$.far;pe!==$.far&&($.far=pe,$.updateProjectionMatrix()),Ls.setFromMatrixPosition(X.matrixWorld),$.position.copy(Ls),Qa.copy($.position),Qa.add(qb[Se]),$.up.copy(Yb[Se]),$.lookAt(Qa),$.updateMatrixWorld(),se.makeTranslation(-Ls.x,-Ls.y,-Ls.z),Ou.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),O._frustum.setFromProjectionMatrix(Ou,$.coordinateSystem,$.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)n.setRenderTarget(O.map,Se),n.clear();else{Se===0&&(n.setRenderTarget(O.map),n.clear());const $=O.getViewport(Se);a.set(r.x*$.x,r.y*$.y,r.x*$.z,r.y*$.w),U.viewport(a)}i=O.getFrustum(Se),b(_,y,Me,X,ne,this.type)}O.isPointLightShadow!==!0&&this.type===Us&&S(O,y),O.needsUpdate=!1}m=this.type,p.needsUpdate=!1,n.setRenderTarget(L,R,D)};function S(E,_){const y=e.update(v);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null?E.mapPass=new Ln(s.x,s.y,{format:Ii,type:Un}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),d.uniforms.shadow_pass.value=E.map.depthTexture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(_,null,y,d,v,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(_,null,y,f,v,null)}function A(E,_,y,L){let R=null;const D=y.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(D!==void 0)R=D;else if(R=y.isPointLight===!0?c:o,n.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){const U=R.uuid,V=_.uuid;let P=l[U];P===void 0&&(P={},l[U]=P);let H=P[V];H===void 0&&(H=R.clone(),P[V]=H,_.addEventListener("dispose",w)),R=H}if(R.visible=_.visible,R.wireframe=_.wireframe,L===Us?R.side=_.shadowSide!==null?_.shadowSide:_.side:R.side=_.shadowSide!==null?_.shadowSide:h[_.side],R.alphaMap=_.alphaMap,R.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,R.map=_.map,R.clipShadows=_.clipShadows,R.clippingPlanes=_.clippingPlanes,R.clipIntersection=_.clipIntersection,R.displacementMap=_.displacementMap,R.displacementScale=_.displacementScale,R.displacementBias=_.displacementBias,R.wireframeLinewidth=_.wireframeLinewidth,R.linewidth=_.linewidth,y.isPointLight===!0&&R.isMeshDistanceMaterial===!0){const U=n.properties.get(R);U.light=y}return R}function b(E,_,y,L,R,D){if(E.visible===!1)return;if(E.layers.test(R)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&D===Us)&&(!E.frustumCulled||E.intersectsFrustum(i))){E.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,E.matrixWorld);const P=e.update(E),H=E.material;if(Array.isArray(H)){const X=P.groups;for(let O=0,q=X.length;O<q;O++){const k=X[O],j=H[k.materialIndex];if(j&&j.visible){const ne=A(E,j,L,D);E.onBeforeShadow(n,E,_,y,P,ne,k),n.renderBufferDirect(y,null,P,ne,E,k),E.onAfterShadow(n,E,_,y,P,ne,k)}}}else if(H.visible){const X=A(E,H,L,D);E.onBeforeShadow(n,E,_,y,P,X,null),n.renderBufferDirect(y,null,P,X,E,null),E.onAfterShadow(n,E,_,y,P,X,null)}}const V=E.children;for(let P=0,H=V.length;P<H;P++)b(V[P],_,y,L,R,D)}function w(E){E.target.removeEventListener("dispose",w);for(const y in l){const L=l[y],R=E.target.uuid;R in L&&(L[R].dispose(),delete L[R])}}}function Jb(n,e){function t(){let C=!1;const Q=new Tt;let Z=null;const ue=new Tt(0,0,0,0);return{setMask:function(ae){Z!==ae&&!C&&(n.colorMask(ae,ae,ae,ae),Z=ae)},setLocked:function(ae){C=ae},setClear:function(ae,ce,Ae,Ve,re){re===!0&&(ae*=Ve,ce*=Ve,Ae*=Ve),Q.set(ae,ce,Ae,Ve),ue.equals(Q)===!1&&(n.clearColor(ae,ce,Ae,Ve),ue.copy(Q))},reset:function(){C=!1,Z=null,ue.set(-1,0,0,0)}}}function i(){let C=!1,Q=!1,Z=null,ue=null,ae=null;return{setReversed:function(ce){if(Q!==ce){const Ae=e.get("EXT_clip_control");ce?Ae.clipControlEXT(Ae.LOWER_LEFT_EXT,Ae.ZERO_TO_ONE_EXT):Ae.clipControlEXT(Ae.LOWER_LEFT_EXT,Ae.NEGATIVE_ONE_TO_ONE_EXT),Q=ce;const Ve=ae;ae=null,this.setClear(Ve)}},getReversed:function(){return Q},setTest:function(ce){ce?me(n.DEPTH_TEST):Ue(n.DEPTH_TEST)},setMask:function(ce){Z!==ce&&!C&&(n.depthMask(ce),Z=ce)},setFunc:function(ce){if(Q&&(ce=mv[ce]),ue!==ce){switch(ce){case go:n.depthFunc(n.NEVER);break;case _o:n.depthFunc(n.ALWAYS);break;case vo:n.depthFunc(n.LESS);break;case Xs:n.depthFunc(n.LEQUAL);break;case xo:n.depthFunc(n.EQUAL);break;case So:n.depthFunc(n.GEQUAL);break;case Mo:n.depthFunc(n.GREATER);break;case yo:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ue=ce}},setLocked:function(ce){C=ce},setClear:function(ce){ae!==ce&&(ae=ce,Q&&(ce=1-ce),n.clearDepth(ce))},reset:function(){C=!1,Z=null,ue=null,ae=null,Q=!1}}}function s(){let C=!1,Q=null,Z=null,ue=null,ae=null,ce=null,Ae=null,Ve=null,re=null;return{setTest:function(Pe){C||(Pe?me(n.STENCIL_TEST):Ue(n.STENCIL_TEST))},setMask:function(Pe){Q!==Pe&&!C&&(n.stencilMask(Pe),Q=Pe)},setFunc:function(Pe,He,_e){(Z!==Pe||ue!==He||ae!==_e)&&(n.stencilFunc(Pe,He,_e),Z=Pe,ue=He,ae=_e)},setOp:function(Pe,He,_e){(ce!==Pe||Ae!==He||Ve!==_e)&&(n.stencilOp(Pe,He,_e),ce=Pe,Ae=He,Ve=_e)},setLocked:function(Pe){C=Pe},setClear:function(Pe){re!==Pe&&(n.clearStencil(Pe),re=Pe)},reset:function(){C=!1,Q=null,Z=null,ue=null,ae=null,ce=null,Ae=null,Ve=null,re=null}}}const r=new t,a=new i,o=new s;let c={};const l=new WeakMap;let u={},h={},d={},f=new WeakMap,g=[],v=null,p=!1,m=null,S=null,A=null,b=null,w=null,E=null,_=null,y=new Ge(0,0,0),L=0,R=!1,D=null,U=null,V=null,P=null,H=null;const X=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let O=!1,q=0;const k=n.getParameter(n.VERSION);k.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(k)[1]),O=q>=1):k.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),O=q>=2);let j=null,ne={};const Se=n.getParameter(n.SCISSOR_BOX),Me=n.getParameter(n.VIEWPORT),$=new Tt().fromArray(Se),se=new Tt().fromArray(Me);function pe(C,Q,Z,ue){const ae=new Uint8Array(4),ce=n.createTexture();n.bindTexture(C,ce),n.texParameteri(C,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(C,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ae=0;Ae<Z;Ae++)C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY?n.texImage3D(Q,0,n.RGBA,1,1,ue,0,n.RGBA,n.UNSIGNED_BYTE,ae):n.texImage2D(Q+Ae,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ae);return ce}const we={};we[n.TEXTURE_2D]=pe(n.TEXTURE_2D,n.TEXTURE_2D,1),we[n.TEXTURE_CUBE_MAP]=pe(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),we[n.TEXTURE_2D_ARRAY]=pe(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),we[n.TEXTURE_3D]=pe(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),me(n.DEPTH_TEST),a.setFunc(Xs),Qt(!1),gt(Ul),me(n.CULL_FACE),Nt(as);function me(C){u[C]!==!0&&(n.enable(C),u[C]=!0)}function Ue(C){u[C]!==!1&&(n.disable(C),u[C]=!1)}function St(C,Q){return d[C]!==Q?(n.bindFramebuffer(C,Q),d[C]=Q,C===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=Q),C===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=Q),!0):!1}function Ie(C,Q){let Z=g,ue=!1;if(C){Z=f.get(Q),Z===void 0&&(Z=[],f.set(Q,Z));const ae=C.textures;if(Z.length!==ae.length||Z[0]!==n.COLOR_ATTACHMENT0){for(let ce=0,Ae=ae.length;ce<Ae;ce++)Z[ce]=n.COLOR_ATTACHMENT0+ce;Z.length=ae.length,ue=!0}}else Z[0]!==n.BACK&&(Z[0]=n.BACK,ue=!0);ue&&n.drawBuffers(Z)}function je(C){return v!==C?(n.useProgram(C),v=C,!0):!1}const it={[ss]:n.FUNC_ADD,[z_]:n.FUNC_SUBTRACT,[k_]:n.FUNC_REVERSE_SUBTRACT};it[B_]=n.MIN,it[G_]=n.MAX;const $e={[H_]:n.ZERO,[V_]:n.ONE,[W_]:n.SRC_COLOR,[Hd]:n.SRC_ALPHA,[K_]:n.SRC_ALPHA_SATURATE,[q_]:n.DST_COLOR,[X_]:n.DST_ALPHA,[$_]:n.ONE_MINUS_SRC_COLOR,[Vd]:n.ONE_MINUS_SRC_ALPHA,[Y_]:n.ONE_MINUS_DST_COLOR,[Z_]:n.ONE_MINUS_DST_ALPHA,[J_]:n.CONSTANT_COLOR,[j_]:n.ONE_MINUS_CONSTANT_COLOR,[Q_]:n.CONSTANT_ALPHA,[ev]:n.ONE_MINUS_CONSTANT_ALPHA};function Nt(C,Q,Z,ue,ae,ce,Ae,Ve,re,Pe){if(C===as){p===!0&&(Ue(n.BLEND),p=!1);return}if(p===!1&&(me(n.BLEND),p=!0),C!==F_){if(C!==m||Pe!==R){if((S!==ss||w!==ss)&&(n.blendEquation(n.FUNC_ADD),S=ss,w=ss),Pe)switch(C){case Gs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ol:n.blendFunc(n.ONE,n.ONE);break;case Fl:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case zl:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Qe("WebGLState: Invalid blending: ",C);break}else switch(C){case Gs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ol:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Fl:Qe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case zl:Qe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Qe("WebGLState: Invalid blending: ",C);break}A=null,b=null,E=null,_=null,y.set(0,0,0),L=0,m=C,R=Pe}return}ae=ae||Q,ce=ce||Z,Ae=Ae||ue,(Q!==S||ae!==w)&&(n.blendEquationSeparate(it[Q],it[ae]),S=Q,w=ae),(Z!==A||ue!==b||ce!==E||Ae!==_)&&(n.blendFuncSeparate($e[Z],$e[ue],$e[ce],$e[Ae]),A=Z,b=ue,E=ce,_=Ae),(Ve.equals(y)===!1||re!==L)&&(n.blendColor(Ve.r,Ve.g,Ve.b,re),y.copy(Ve),L=re),m=C,R=!1}function Et(C,Q){C.side===Vn?Ue(n.CULL_FACE):me(n.CULL_FACE);let Z=C.side===jt;Q&&(Z=!Z),Qt(Z),C.blending===Gs&&C.transparent===!1?Nt(as):Nt(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),a.setFunc(C.depthFunc),a.setTest(C.depthTest),a.setMask(C.depthWrite),r.setMask(C.colorWrite);const ue=C.stencilWrite;o.setTest(ue),ue&&(o.setMask(C.stencilWriteMask),o.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),o.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),Ut(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?me(n.SAMPLE_ALPHA_TO_COVERAGE):Ue(n.SAMPLE_ALPHA_TO_COVERAGE)}function Qt(C){D!==C&&(C?n.frontFace(n.CW):n.frontFace(n.CCW),D=C)}function gt(C){C!==U_?(me(n.CULL_FACE),C!==U&&(C===Ul?n.cullFace(n.BACK):C===O_?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ue(n.CULL_FACE),U=C}function wn(C){C!==V&&(O&&n.lineWidth(C),V=C)}function Ut(C,Q,Z){C?(me(n.POLYGON_OFFSET_FILL),(P!==Q||H!==Z)&&(P=Q,H=Z,a.getReversed()&&(Q=-Q,Z=-Z),n.polygonOffset(Q,Z))):Ue(n.POLYGON_OFFSET_FILL)}function cn(C){C?me(n.SCISSOR_TEST):Ue(n.SCISSOR_TEST)}function ln(C){C===void 0&&(C=n.TEXTURE0+X-1),j!==C&&(n.activeTexture(C),j=C)}function un(C,Q,Z){Z===void 0&&(j===null?Z=n.TEXTURE0+X-1:Z=j);let ue=ne[Z];ue===void 0&&(ue={type:void 0,texture:void 0},ne[Z]=ue),(ue.type!==C||ue.texture!==Q)&&(j!==Z&&(n.activeTexture(Z),j=Z),n.bindTexture(C,Q||we[C]),ue.type=C,ue.texture=Q)}function N(){const C=ne[j];C!==void 0&&C.type!==void 0&&(n.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function dn(){try{n.compressedTexImage2D(...arguments)}catch(C){Qe("WebGLState:",C)}}function ht(){try{n.compressedTexImage3D(...arguments)}catch(C){Qe("WebGLState:",C)}}function ft(){try{n.texSubImage2D(...arguments)}catch(C){Qe("WebGLState:",C)}}function ge(){try{n.texSubImage3D(...arguments)}catch(C){Qe("WebGLState:",C)}}function Pt(){try{n.compressedTexSubImage2D(...arguments)}catch(C){Qe("WebGLState:",C)}}function Le(){try{n.compressedTexSubImage3D(...arguments)}catch(C){Qe("WebGLState:",C)}}function Oe(){try{n.texStorage2D(...arguments)}catch(C){Qe("WebGLState:",C)}}function T(){try{n.texStorage3D(...arguments)}catch(C){Qe("WebGLState:",C)}}function x(){try{n.texImage2D(...arguments)}catch(C){Qe("WebGLState:",C)}}function B(){try{n.texImage3D(...arguments)}catch(C){Qe("WebGLState:",C)}}function ie(C){return h[C]!==void 0?h[C]:n.getParameter(C)}function ee(C,Q){h[C]!==Q&&(n.pixelStorei(C,Q),h[C]=Q)}function oe(C){$.equals(C)===!1&&(n.scissor(C.x,C.y,C.z,C.w),$.copy(C))}function he(C){se.equals(C)===!1&&(n.viewport(C.x,C.y,C.z,C.w),se.copy(C))}function Y(C,Q){let Z=l.get(Q);Z===void 0&&(Z=new WeakMap,l.set(Q,Z));let ue=Z.get(C);ue===void 0&&(ue=n.getUniformBlockIndex(Q,C.name),n.uniformBlockBinding(Q,ue,ue),Z.set(C,ue))}function J(C,Q,Z){const ae=l.get(Q).get(C);c[ae]!==Z&&(n.bindBufferBase(n.UNIFORM_BUFFER,ae,Z),c[ae]=Z)}function le(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},h={},j=null,ne={},d={},c={},f=new WeakMap,g=[],v=null,p=!1,m=null,S=null,A=null,b=null,w=null,E=null,_=null,y=new Ge(0,0,0),L=0,R=!1,D=null,U=null,V=null,P=null,H=null,$.set(0,0,n.canvas.width,n.canvas.height),se.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:me,disable:Ue,bindFramebuffer:St,drawBuffers:Ie,useProgram:je,setBlending:Nt,setMaterial:Et,setFlipSided:Qt,setCullFace:gt,setLineWidth:wn,setPolygonOffset:Ut,setScissorTest:cn,activeTexture:ln,bindTexture:un,unbindTexture:N,compressedTexImage2D:dn,compressedTexImage3D:ht,texImage2D:x,texImage3D:B,pixelStorei:ee,getParameter:ie,updateUBOMapping:Y,uniformBlockBinding:J,texStorage2D:Oe,texStorage3D:T,texSubImage2D:ft,texSubImage3D:ge,compressedTexSubImage2D:Pt,compressedTexSubImage3D:Le,scissor:oe,viewport:he,reset:le}}function jb(n,e,t,i,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ne,u=new WeakMap,h=new Set;let d;const f=new WeakMap,g=new Set,v=new FinalizationRegistry(T=>g.delete(T));let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(T,x){return p?new OffscreenCanvas(T,x):ra("canvas")}function S(T,x,B){let ie=1;const ee=Oe(T);if((ee.width>B||ee.height>B)&&(ie=B/Math.max(ee.width,ee.height)),ie<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){const oe=Math.floor(ie*ee.width),he=Math.floor(ie*ee.height);d===void 0&&(d=m(oe,he));const Y=x?m(oe,he):d;return Y.width=oe,Y.height=he,Y.getContext("2d").drawImage(T,0,0,oe,he),De("WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+oe+"x"+he+")."),Y}else return"data"in T&&De("WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),T;return T}function A(T){return T.generateMipmaps}function b(T){n.generateMipmap(T)}function w(T){return T.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?n.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function E(T,x,B,ie,ee,oe=!1){if(T!==null){if(n[T]!==void 0)return n[T];De("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let he;ie&&(he=e.get("EXT_texture_norm16"),he||De("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Y=x;if(x===n.RED&&(B===n.FLOAT&&(Y=n.R32F),B===n.HALF_FLOAT&&(Y=n.R16F),B===n.UNSIGNED_BYTE&&(Y=n.R8),B===n.UNSIGNED_SHORT&&he&&(Y=he.R16_EXT),B===n.SHORT&&he&&(Y=he.R16_SNORM_EXT)),x===n.RED_INTEGER&&(B===n.UNSIGNED_BYTE&&(Y=n.R8UI),B===n.UNSIGNED_SHORT&&(Y=n.R16UI),B===n.UNSIGNED_INT&&(Y=n.R32UI),B===n.BYTE&&(Y=n.R8I),B===n.SHORT&&(Y=n.R16I),B===n.INT&&(Y=n.R32I)),x===n.RG&&(B===n.FLOAT&&(Y=n.RG32F),B===n.HALF_FLOAT&&(Y=n.RG16F),B===n.UNSIGNED_BYTE&&(Y=n.RG8),B===n.UNSIGNED_SHORT&&he&&(Y=he.RG16_EXT),B===n.SHORT&&he&&(Y=he.RG16_SNORM_EXT)),x===n.RG_INTEGER&&(B===n.UNSIGNED_BYTE&&(Y=n.RG8UI),B===n.UNSIGNED_SHORT&&(Y=n.RG16UI),B===n.UNSIGNED_INT&&(Y=n.RG32UI),B===n.BYTE&&(Y=n.RG8I),B===n.SHORT&&(Y=n.RG16I),B===n.INT&&(Y=n.RG32I)),x===n.RGB_INTEGER&&(B===n.UNSIGNED_BYTE&&(Y=n.RGB8UI),B===n.UNSIGNED_SHORT&&(Y=n.RGB16UI),B===n.UNSIGNED_INT&&(Y=n.RGB32UI),B===n.BYTE&&(Y=n.RGB8I),B===n.SHORT&&(Y=n.RGB16I),B===n.INT&&(Y=n.RGB32I)),x===n.RGBA_INTEGER&&(B===n.UNSIGNED_BYTE&&(Y=n.RGBA8UI),B===n.UNSIGNED_SHORT&&(Y=n.RGBA16UI),B===n.UNSIGNED_INT&&(Y=n.RGBA32UI),B===n.BYTE&&(Y=n.RGBA8I),B===n.SHORT&&(Y=n.RGBA16I),B===n.INT&&(Y=n.RGBA32I)),x===n.RGB&&(B===n.UNSIGNED_SHORT&&he&&(Y=he.RGB16_EXT),B===n.SHORT&&he&&(Y=he.RGB16_SNORM_EXT),B===n.UNSIGNED_INT_5_9_9_9_REV&&(Y=n.RGB9_E5),B===n.UNSIGNED_INT_10F_11F_11F_REV&&(Y=n.R11F_G11F_B10F)),x===n.RGBA){const J=oe?sa:Ke.getTransfer(ee);B===n.FLOAT&&(Y=n.RGBA32F),B===n.HALF_FLOAT&&(Y=n.RGBA16F),B===n.UNSIGNED_BYTE&&(Y=J===rt?n.SRGB8_ALPHA8:n.RGBA8),B===n.UNSIGNED_SHORT&&he&&(Y=he.RGBA16_EXT),B===n.SHORT&&he&&(Y=he.RGBA16_SNORM_EXT),B===n.UNSIGNED_SHORT_4_4_4_4&&(Y=n.RGBA4),B===n.UNSIGNED_SHORT_5_5_5_1&&(Y=n.RGB5_A1)}return(Y===n.R16F||Y===n.R32F||Y===n.RG16F||Y===n.RG32F||Y===n.RGBA16F||Y===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Y}function _(T,x){let B;return T?x===null||x===Nn||x===fs?B=n.DEPTH24_STENCIL8:x===yn?B=n.DEPTH32F_STENCIL8:x===qs&&(B=n.DEPTH24_STENCIL8,De("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===Nn||x===fs?B=n.DEPTH_COMPONENT24:x===yn?B=n.DEPTH_COMPONENT32F:x===qs&&(B=n.DEPTH_COMPONENT16),B}function y(T,x){return A(T)===!0||T.isFramebufferTexture&&T.minFilter!==Gt&&T.minFilter!==en?Math.log2(Math.max(x.width,x.height))+1:T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?x.mipmaps.length:1}function L(T){const x=new WeakRef(T);i.get(T).__ref=x,g.add(x),v.register(T,x,x)}function R(T){const x=i.get(T).__ref;x!==void 0&&(g.delete(x),v.unregister(x))}function D(T){V(T.target)}function U(T){P(T.target)}function V(T){T.removeEventListener("dispose",D),R(T),X(T),T.isVideoTexture&&u.delete(T),T.isHTMLTexture&&h.delete(T)}function P(T){T.removeEventListener("dispose",U),R(T),q(T)}function H(){for(const T of g){const x=T.deref();x!==void 0&&(x.isRenderTarget===!0?P(x):V(x))}g.clear(),h.clear()}function X(T){const x=i.get(T);if(x.__webglInit===void 0)return;const B=T.source,ie=f.get(B);if(ie){const ee=ie[x.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&O(T),Object.keys(ie).length===0&&f.delete(B)}i.remove(T)}function O(T){const x=i.get(T);n.deleteTexture(x.__webglTexture);const B=T.source,ie=f.get(B);delete ie[x.__cacheKey],a.memory.textures--}function q(T){const x=i.get(T);x.__depthDisposeCallback&&x.__depthDisposeCallback();const B=T.depthTexture;if(B&&B.renderTarget===T&&V(B),T.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(x.__webglFramebuffer[ee]))for(let oe=0;oe<x.__webglFramebuffer[ee].length;oe++)n.deleteFramebuffer(x.__webglFramebuffer[ee][oe]);else n.deleteFramebuffer(x.__webglFramebuffer[ee]);x.__webglDepthbuffer&&n.deleteRenderbuffer(x.__webglDepthbuffer[ee])}else{if(Array.isArray(x.__webglFramebuffer))for(let ee=0;ee<x.__webglFramebuffer.length;ee++)n.deleteFramebuffer(x.__webglFramebuffer[ee]);else n.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&n.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&n.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let ee=0;ee<x.__webglColorRenderbuffer.length;ee++)x.__webglColorRenderbuffer[ee]&&n.deleteRenderbuffer(x.__webglColorRenderbuffer[ee]);x.__webglDepthRenderbuffer&&n.deleteRenderbuffer(x.__webglDepthRenderbuffer)}const ie=T.textures;for(let ee=0,oe=ie.length;ee<oe;ee++){const he=i.get(ie[ee]);he.__webglTexture&&(n.deleteTexture(he.__webglTexture),a.memory.textures--),i.remove(ie[ee])}i.remove(T)}let k=0;function j(){k=0}function ne(){return k}function Se(T){k=T}function Me(){const T=k;return T>=s.maxTextures&&De("WebGLTextures: Trying to use "+(T+1)+" texture units while this GPU supports only "+s.maxTextures),k+=1,T}function $(T){const x=[];return x.push(T.wrapS),x.push(T.wrapT),x.push(T.wrapR||0),x.push(T.magFilter),x.push(T.minFilter),x.push(T.anisotropy),x.push(T.internalFormat),x.push(T.format),x.push(T.type),x.push(T.generateMipmaps),x.push(T.mipmapsAutoUpdate),x.push(T.premultiplyAlpha),x.push(T.flipY),x.push(T.unpackAlignment),x.push(T.colorSpace),x.join()}function se(T,x){const B=i.get(T);if(T.isVideoTexture&&Pt(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&B.__version!==T.version){const ie=T.image;if(ie===null)De("WebGLRenderer: Texture marked for update but no image data found.");else if(ie.complete===!1)De("WebGLRenderer: Texture marked for update but image is incomplete");else{Et(B,T,x);return}}else T.isExternalTexture&&(B.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,B.__webglTexture,n.TEXTURE0+x)}function pe(T,x){const B=i.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&B.__version!==T.version){Et(B,T,x);return}else T.isExternalTexture&&(B.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,B.__webglTexture,n.TEXTURE0+x)}function we(T,x){const B=i.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&B.__version!==T.version){Et(B,T,x);return}t.bindTexture(n.TEXTURE_3D,B.__webglTexture,n.TEXTURE0+x)}function me(T,x){const B=i.get(T);if(T.version>0&&B.__version!==T.version){Qt(B,T,x);return}t.bindTexture(n.TEXTURE_CUBE_MAP,B.__webglTexture,n.TEXTURE0+x)}const Ue={[pi]:n.REPEAT,[$n]:n.CLAMP_TO_EDGE,[bo]:n.MIRRORED_REPEAT},St={[Gt]:n.NEAREST,[iv]:n.NEAREST_MIPMAP_NEAREST,[ur]:n.NEAREST_MIPMAP_LINEAR,[en]:n.LINEAR,[Ra]:n.LINEAR_MIPMAP_NEAREST,[ui]:n.LINEAR_MIPMAP_LINEAR},Ie={[ov]:n.NEVER,[rh]:n.ALWAYS,[cv]:n.LESS,[ih]:n.LEQUAL,[lv]:n.EQUAL,[sh]:n.GEQUAL,[uv]:n.GREATER,[dv]:n.NOTEQUAL};function je(T,x){if(x.type===yn&&e.has("OES_texture_float_linear")===!1&&(x.magFilter===en||x.magFilter===Ra||x.magFilter===ur||x.magFilter===ui||x.minFilter===en||x.minFilter===Ra||x.minFilter===ur||x.minFilter===ui)&&De("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(T,n.TEXTURE_WRAP_S,Ue[x.wrapS]),n.texParameteri(T,n.TEXTURE_WRAP_T,Ue[x.wrapT]),(T===n.TEXTURE_3D||T===n.TEXTURE_2D_ARRAY)&&n.texParameteri(T,n.TEXTURE_WRAP_R,Ue[x.wrapR]),n.texParameteri(T,n.TEXTURE_MAG_FILTER,St[x.magFilter]),n.texParameteri(T,n.TEXTURE_MIN_FILTER,St[x.minFilter]),x.compareFunction&&(n.texParameteri(T,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(T,n.TEXTURE_COMPARE_FUNC,Ie[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===Gt||x.minFilter!==ur&&x.minFilter!==ui||x.type===yn&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||i.get(x).__currentAnisotropy){const B=e.get("EXT_texture_filter_anisotropic");n.texParameterf(T,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),i.get(x).__currentAnisotropy=x.anisotropy}}}function it(T,x){let B=!1;T.__webglInit===void 0&&(T.__webglInit=!0,x.addEventListener("dispose",D),L(x));const ie=x.source;let ee=f.get(ie);ee===void 0&&(ee={},f.set(ie,ee));const oe=$(x);if(oe!==T.__cacheKey){ee[oe]===void 0&&(ee[oe]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,B=!0),ee[oe].usedTimes++;const he=ee[T.__cacheKey];he!==void 0&&(ee[T.__cacheKey].usedTimes--,he.usedTimes===0&&O(x)),T.__cacheKey=oe,T.__webglTexture=ee[oe].texture}return B}function $e(T,x,B){return Math.floor(Math.floor(T/B)/x)}function Nt(T,x,B,ie){const oe=T.updateRanges;if(oe.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,x.width,x.height,B,ie,x.data);else{oe.sort((C,Q)=>C.start-Q.start);let he=0;for(let C=1;C<oe.length;C++){const Q=oe[he],Z=oe[C],ue=Q.start+Q.count,ae=$e(Z.start,x.width,4),ce=$e(Q.start,x.width,4);Z.start<=ue+1&&ae===ce&&$e(Z.start+Z.count-1,x.width,4)===ae?Q.count=Math.max(Q.count,Z.start+Z.count-Q.start):(++he,oe[he]=Z)}oe.length=he+1;const Y=t.getParameter(n.UNPACK_ROW_LENGTH),J=t.getParameter(n.UNPACK_SKIP_PIXELS),le=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,x.width);for(let C=0,Q=oe.length;C<Q;C++){const Z=oe[C],ue=Math.floor(Z.start/4),ae=Math.ceil(Z.count/4),ce=ue%x.width,Ae=Math.floor(ue/x.width),Ve=ae,re=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,ce),t.pixelStorei(n.UNPACK_SKIP_ROWS,Ae),t.texSubImage2D(n.TEXTURE_2D,0,ce,Ae,Ve,re,B,ie,x.data)}T.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,Y),t.pixelStorei(n.UNPACK_SKIP_PIXELS,J),t.pixelStorei(n.UNPACK_SKIP_ROWS,le)}}function Et(T,x,B){let ie=n.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(ie=n.TEXTURE_2D_ARRAY),x.isData3DTexture&&(ie=n.TEXTURE_3D);const ee=it(T,x),oe=x.source;t.bindTexture(ie,T.__webglTexture,n.TEXTURE0+B);const he=i.get(oe);if(oe.version!==he.__version||ee===!0){if(t.activeTexture(n.TEXTURE0+B),(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)===!1){const re=Ke.getPrimaries(Ke.workingColorSpace),Pe=x.colorSpace===li?null:Ke.getPrimaries(x.colorSpace),He=x.colorSpace===li||re===Pe?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,x.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,He)}t.pixelStorei(n.UNPACK_ALIGNMENT,x.unpackAlignment);let J=S(x.image,!1,s.maxTextureSize);J=Le(x,J);const le=r.convert(x.format,x.colorSpace),C=r.convert(x.type);let Q=E(x.internalFormat,le,C,x.normalized,x.colorSpace,x.isVideoTexture);je(ie,x);let Z;const ue=x.mipmaps,ae=x.isVideoTexture!==!0,ce=he.__version===void 0||ee===!0,Ae=oe.dataReady,Ve=y(x,J);if(x.isDepthTexture)Q=_(x.format===di,x.type),ce&&(ae?t.texStorage2D(n.TEXTURE_2D,1,Q,J.width,J.height):t.texImage2D(n.TEXTURE_2D,0,Q,J.width,J.height,0,le,C,null));else if(x.isDataTexture)if(ue.length>0){ae&&ce&&t.texStorage2D(n.TEXTURE_2D,Ve,Q,ue[0].width,ue[0].height);for(let re=0,Pe=ue.length;re<Pe;re++)Z=ue[re],ae?Ae&&t.texSubImage2D(n.TEXTURE_2D,re,0,0,Z.width,Z.height,le,C,Z.data):t.texImage2D(n.TEXTURE_2D,re,Q,Z.width,Z.height,0,le,C,Z.data);x.generateMipmaps=!1}else ae?(ce&&t.texStorage2D(n.TEXTURE_2D,Ve,Q,J.width,J.height),Ae&&Nt(x,J,le,C)):t.texImage2D(n.TEXTURE_2D,0,Q,J.width,J.height,0,le,C,J.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){ae&&ce&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ve,Q,ue[0].width,ue[0].height,J.depth);for(let re=0,Pe=ue.length;re<Pe;re++)if(Z=ue[re],x.format!==In)if(le!==null)if(ae){if(Ae)if(x.layerUpdates.size>0){const He=mu(Z.width,Z.height,x.format,x.type);for(const _e of x.layerUpdates){const st=Z.data.subarray(_e*He/Z.data.BYTES_PER_ELEMENT,(_e+1)*He/Z.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,re,0,0,_e,Z.width,Z.height,1,le,st)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,re,0,0,0,Z.width,Z.height,J.depth,le,Z.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,re,Q,Z.width,Z.height,J.depth,0,Z.data,0,0);else De("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ae?Ae&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,re,0,0,0,Z.width,Z.height,J.depth,le,C,Z.data):t.texImage3D(n.TEXTURE_2D_ARRAY,re,Q,Z.width,Z.height,J.depth,0,le,C,Z.data);x.layerUpdates.size>0&&x.clearLayerUpdates()}else{ae&&ce&&t.texStorage2D(n.TEXTURE_2D,Ve,Q,ue[0].width,ue[0].height);for(let re=0,Pe=ue.length;re<Pe;re++)Z=ue[re],x.format!==In?le!==null?ae?Ae&&t.compressedTexSubImage2D(n.TEXTURE_2D,re,0,0,Z.width,Z.height,le,Z.data):t.compressedTexImage2D(n.TEXTURE_2D,re,Q,Z.width,Z.height,0,Z.data):De("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ae?Ae&&t.texSubImage2D(n.TEXTURE_2D,re,0,0,Z.width,Z.height,le,C,Z.data):t.texImage2D(n.TEXTURE_2D,re,Q,Z.width,Z.height,0,le,C,Z.data)}else if(x.isDataArrayTexture)if(ae){if(ce&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ve,Q,J.width,J.height,J.depth),Ae)if(x.layerUpdates.size>0){const re=mu(J.width,J.height,x.format,x.type);for(const Pe of x.layerUpdates){const He=J.data.subarray(Pe*re/J.data.BYTES_PER_ELEMENT,(Pe+1)*re/J.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Pe,J.width,J.height,1,le,C,He)}x.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,le,C,J.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Q,J.width,J.height,J.depth,0,le,C,J.data);else if(x.isData3DTexture)ae?(ce&&t.texStorage3D(n.TEXTURE_3D,Ve,Q,J.width,J.height,J.depth),Ae&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,le,C,J.data)):t.texImage3D(n.TEXTURE_3D,0,Q,J.width,J.height,J.depth,0,le,C,J.data);else if(x.isFramebufferTexture){if(ce)if(ae)t.texStorage2D(n.TEXTURE_2D,Ve,Q,J.width,J.height);else{let re=J.width,Pe=J.height;for(let He=0;He<Ve;He++)t.texImage2D(n.TEXTURE_2D,He,Q,re,Pe,0,le,C,null),re>>=1,Pe>>=1}}else if(x.isHTMLTexture){if("texElementImage2D"in n){const re=n.canvas;if(re.hasAttribute("layoutsubtree")||re.setAttribute("layoutsubtree","true"),J.parentNode!==re){re.appendChild(J),h.add(x),re.onpaint=Pe=>{const He=Pe.changedElements;for(const _e of h)He.includes(_e.image)&&(_e.needsUpdate=!0)},re.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,J);else{const He=n.RGBA,_e=n.RGBA,st=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,He,_e,st,J)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ue.length>0){if(ae&&ce){const re=Oe(ue[0]);t.texStorage2D(n.TEXTURE_2D,Ve,Q,re.width,re.height)}for(let re=0,Pe=ue.length;re<Pe;re++)Z=ue[re],ae?Ae&&t.texSubImage2D(n.TEXTURE_2D,re,0,0,le,C,Z):t.texImage2D(n.TEXTURE_2D,re,Q,le,C,Z);x.generateMipmaps=!1}else if(ae){if(ce){const re=Oe(J);t.texStorage2D(n.TEXTURE_2D,Ve,Q,re.width,re.height)}Ae&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,le,C,J)}else t.texImage2D(n.TEXTURE_2D,0,Q,le,C,J);A(x)&&x.mipmapsAutoUpdate===!0&&b(ie),he.__version=oe.version,x.onUpdate&&x.onUpdate(x)}T.__version=x.version}function Qt(T,x,B){if(x.image.length!==6)return;const ie=it(T,x),ee=x.source;t.bindTexture(n.TEXTURE_CUBE_MAP,T.__webglTexture,n.TEXTURE0+B);const oe=i.get(ee);if(ee.version!==oe.__version||ie===!0){t.activeTexture(n.TEXTURE0+B);const he=Ke.getPrimaries(Ke.workingColorSpace),Y=x.colorSpace===li?null:Ke.getPrimaries(x.colorSpace),J=x.colorSpace===li||he===Y?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,x.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,x.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);const le=x.isCompressedTexture||x.image[0].isCompressedTexture,C=x.image[0]&&x.image[0].isDataTexture,Q=[];for(let _e=0;_e<6;_e++)!le&&!C?Q[_e]=S(x.image[_e],!0,s.maxCubemapSize):Q[_e]=C?x.image[_e].image:x.image[_e],Q[_e]=Le(x,Q[_e]);const Z=Q[0],ue=r.convert(x.format,x.colorSpace),ae=r.convert(x.type);let ce=E(x.internalFormat,ue,ae,x.normalized,x.colorSpace);const Ae=x.isVideoTexture!==!0,Ve=oe.__version===void 0||ie===!0,re=ee.dataReady;let Pe=y(x,Z);je(n.TEXTURE_CUBE_MAP,x);let He;if(x.isDepthTexture){if(ce=_(x.format===di,x.type),Ve)if(Ae)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,ce,Z.width,Z.height);else for(let _e=0;_e<6;_e++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,ce,Z.width,Z.height,0,ue,ae,null)}else if(le){Ae&&Ve&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Pe,ce,Z.width,Z.height);for(let _e=0;_e<6;_e++){He=Q[_e].mipmaps;for(let st=0;st<He.length;st++){const Ot=He[st];x.format!==In?ue!==null?Ae?re&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,st,0,0,Ot.width,Ot.height,ue,Ot.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,st,ce,Ot.width,Ot.height,0,Ot.data):De("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ae?re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,st,0,0,Ot.width,Ot.height,ue,ae,Ot.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,st,ce,Ot.width,Ot.height,0,ue,ae,Ot.data)}}}else{if(He=x.mipmaps,Ae&&Ve){He.length>0&&Pe++;const _e=Oe(Q[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Pe,ce,_e.width,_e.height)}for(let _e=0;_e<6;_e++)if(C){Ae?re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,Q[_e].width,Q[_e].height,ue,ae,Q[_e].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,ce,Q[_e].width,Q[_e].height,0,ue,ae,Q[_e].data);for(let st=0;st<He.length;st++){const Qn=He[st].image[_e].image;Ae?re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,st+1,0,0,Qn.width,Qn.height,ue,ae,Qn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,st+1,ce,Qn.width,Qn.height,0,ue,ae,Qn.data)}}else{Ae?re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,ue,ae,Q[_e]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,ce,ue,ae,Q[_e]);for(let st=0;st<He.length;st++){const Ot=He[st];Ae?re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,st+1,0,0,ue,ae,Ot.image[_e]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,st+1,ce,ue,ae,Ot.image[_e])}}}A(x)&&x.mipmapsAutoUpdate===!0&&b(n.TEXTURE_CUBE_MAP),oe.__version=ee.version,x.onUpdate&&x.onUpdate(x)}T.__version=x.version}function gt(T,x,B,ie,ee,oe){const he=r.convert(B.format,B.colorSpace),Y=r.convert(B.type),J=E(B.internalFormat,he,Y,B.normalized,B.colorSpace),le=i.get(x),C=i.get(B);if(C.__renderTarget=x,!le.__hasExternalTextures){const Q=Math.max(1,x.width>>oe),Z=Math.max(1,x.height>>oe);ee===n.TEXTURE_3D||ee===n.TEXTURE_2D_ARRAY?t.texImage3D(ee,oe,J,Q,Z,x.depth,0,he,Y,null):t.texImage2D(ee,oe,J,Q,Z,0,he,Y,null)}t.bindFramebuffer(n.FRAMEBUFFER,T),ge(x)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ie,ee,C.__webglTexture,0,ft(x)):(ee===n.TEXTURE_2D||ee>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ie,ee,C.__webglTexture,oe),t.bindFramebuffer(n.FRAMEBUFFER,null)}function wn(T,x,B){if(n.bindRenderbuffer(n.RENDERBUFFER,T),x.depthBuffer){const ie=x.depthTexture,ee=ie&&ie.isDepthTexture?ie.type:null,oe=_(x.stencilBuffer,ee),he=x.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ge(x)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ft(x),oe,x.width,x.height):B?n.renderbufferStorageMultisample(n.RENDERBUFFER,ft(x),oe,x.width,x.height):n.renderbufferStorage(n.RENDERBUFFER,oe,x.width,x.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,he,n.RENDERBUFFER,T)}else{const ie=x.textures;for(let ee=0;ee<ie.length;ee++){const oe=ie[ee],he=r.convert(oe.format,oe.colorSpace),Y=r.convert(oe.type),J=E(oe.internalFormat,he,Y,oe.normalized,oe.colorSpace);ge(x)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ft(x),J,x.width,x.height):B?n.renderbufferStorageMultisample(n.RENDERBUFFER,ft(x),J,x.width,x.height):n.renderbufferStorage(n.RENDERBUFFER,J,x.width,x.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ut(T,x,B){const ie=x.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,T),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const ee=i.get(x.depthTexture);ee.__renderTarget=x;const oe=ie?x.depthTexture.image[0]:x.depthTexture.image;(!ee.__webglTexture||oe.width!==x.width||oe.height!==x.height)&&(oe.width=x.width,oe.height=x.height,x.depthTexture.needsUpdate=!0),ie?me(x.depthTexture,0):se(x.depthTexture,0);const he=ee.__webglTexture,Y=ft(x),J=ie?n.TEXTURE_CUBE_MAP_POSITIVE_X+B:n.TEXTURE_2D,le=x.depthTexture.format===di?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(x.depthTexture.format===mi)ge(x)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,le,J,he,0,Y):n.framebufferTexture2D(n.FRAMEBUFFER,le,J,he,0);else if(x.depthTexture.format===di)ge(x)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,le,J,he,0,Y):n.framebufferTexture2D(n.FRAMEBUFFER,le,J,he,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function cn(T){const x=i.get(T),B=T.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==T.depthTexture){const ie=T.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),ie){const ee=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,ie.removeEventListener("dispose",ee)};ie.addEventListener("dispose",ee),x.__depthDisposeCallback=ee}x.__boundDepthTexture=ie}if(T.depthTexture&&!x.__autoAllocateDepthBuffer)if(B)for(let ie=0;ie<6;ie++)Ut(x.__webglFramebuffer[ie],T,ie);else T.texture.mipmaps.length>0?Ut(x.__webglFramebuffer[0],T,0):Ut(x.__webglFramebuffer,T,0);else if(B){x.__webglDepthbuffer=[];for(let ie=0;ie<6;ie++)if(t.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer[ie]),x.__webglDepthbuffer[ie]===void 0)x.__webglDepthbuffer[ie]=n.createRenderbuffer(),wn(x.__webglDepthbuffer[ie],T,!1);else{const ee=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,oe=x.__webglDepthbuffer[ie];n.bindRenderbuffer(n.RENDERBUFFER,oe),n.framebufferRenderbuffer(n.FRAMEBUFFER,ee,n.RENDERBUFFER,oe)}}else if(T.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=n.createRenderbuffer(),wn(x.__webglDepthbuffer,T,!1);else{const ee=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,oe=x.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,oe),n.framebufferRenderbuffer(n.FRAMEBUFFER,ee,n.RENDERBUFFER,oe)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function ln(T,x,B){const ie=i.get(T);x!==void 0&&gt(ie.__webglFramebuffer,T,T.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),B!==void 0&&cn(T)}function un(T){const x=T.texture,B=i.get(T),ie=i.get(x);T.addEventListener("dispose",U),L(T);const ee=T.textures,oe=T.isWebGLCubeRenderTarget===!0,he=ee.length>1;if(he||(ie.__webglTexture===void 0&&(ie.__webglTexture=n.createTexture()),ie.__version=x.version,a.memory.textures++),oe){B.__webglFramebuffer=[];for(let Y=0;Y<6;Y++)if(x.mipmaps.length>0){B.__webglFramebuffer[Y]=[];for(let J=0;J<x.mipmaps.length;J++)B.__webglFramebuffer[Y][J]=n.createFramebuffer()}else B.__webglFramebuffer[Y]=n.createFramebuffer()}else{if(x.mipmaps.length>0){B.__webglFramebuffer=[];for(let Y=0;Y<x.mipmaps.length;Y++)B.__webglFramebuffer[Y]=n.createFramebuffer()}else B.__webglFramebuffer=n.createFramebuffer();if(he)for(let Y=0,J=ee.length;Y<J;Y++){const le=i.get(ee[Y]);le.__webglTexture===void 0&&(le.__webglTexture=n.createTexture(),a.memory.textures++)}if(T.samples>0&&ge(T)===!1){B.__webglMultisampledFramebuffer=n.createFramebuffer(),B.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let Y=0;Y<ee.length;Y++){const J=ee[Y];B.__webglColorRenderbuffer[Y]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,B.__webglColorRenderbuffer[Y]);const le=r.convert(J.format,J.colorSpace),C=r.convert(J.type),Q=E(J.internalFormat,le,C,J.normalized,J.colorSpace,T.isXRRenderTarget===!0),Z=ft(T);n.renderbufferStorageMultisample(n.RENDERBUFFER,Z,Q,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Y,n.RENDERBUFFER,B.__webglColorRenderbuffer[Y])}n.bindRenderbuffer(n.RENDERBUFFER,null),T.depthBuffer&&(B.__webglDepthRenderbuffer=n.createRenderbuffer(),wn(B.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(oe){t.bindTexture(n.TEXTURE_CUBE_MAP,ie.__webglTexture),je(n.TEXTURE_CUBE_MAP,x);for(let Y=0;Y<6;Y++)if(x.mipmaps.length>0)for(let J=0;J<x.mipmaps.length;J++)gt(B.__webglFramebuffer[Y][J],T,x,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,J);else gt(B.__webglFramebuffer[Y],T,x,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0);A(x)?b(n.TEXTURE_CUBE_MAP):x.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),t.unbindTexture()}else if(he){for(let Y=0,J=ee.length;Y<J;Y++){const le=ee[Y],C=i.get(le);let Q=n.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(Q=T.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Q,C.__webglTexture),je(Q,le),gt(B.__webglFramebuffer,T,le,n.COLOR_ATTACHMENT0+Y,Q,0),A(le)&&b(Q)}t.unbindTexture()}else{let Y=n.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(Y=T.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Y,ie.__webglTexture),je(Y,x),x.mipmaps.length>0)for(let J=0;J<x.mipmaps.length;J++)gt(B.__webglFramebuffer[J],T,x,n.COLOR_ATTACHMENT0,Y,J);else gt(B.__webglFramebuffer,T,x,n.COLOR_ATTACHMENT0,Y,0);A(x)?b(Y):x.mipmaps.length>0&&n.texParameteri(Y,n.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),t.unbindTexture()}T.depthBuffer&&cn(T)}function N(T){const x=T.textures;for(let B=0,ie=x.length;B<ie;B++){const ee=x[B];if(A(ee)&&ee.mipmapsAutoUpdate===!0){const oe=w(T),he=i.get(ee).__webglTexture;t.bindTexture(oe,he),b(oe),t.unbindTexture()}}}const dn=[];function ht(T){if(T.samples>0){if(ge(T)===!1){const x=T.textures,B=T.width,ie=T.height;let ee=n.COLOR_BUFFER_BIT;const oe=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,he=i.get(T),Y=x.length>1;if(Y)for(let le=0;le<x.length;le++)t.bindFramebuffer(n.FRAMEBUFFER,he.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+le,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,he.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+le,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,he.__webglMultisampledFramebuffer),T.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,he.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,he.__webglFramebuffer);for(let le=0;le<x.length;le++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(ee|=n.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(ee|=n.STENCIL_BUFFER_BIT)),Y){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,he.__webglColorRenderbuffer[le]);const C=i.get(x[le]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,C,0)}n.blitFramebuffer(0,0,B,ie,0,0,B,ie,ee,n.NEAREST),c===!0&&(dn.length=0,dn.push(n.COLOR_ATTACHMENT0+le),T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&dn.push(oe),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,dn))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Y)for(let le=0;le<x.length;le++){t.bindFramebuffer(n.FRAMEBUFFER,he.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+le,n.RENDERBUFFER,he.__webglColorRenderbuffer[le]);const C=i.get(x[le]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,he.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+le,n.TEXTURE_2D,C,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,he.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&c){const x=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[x])}}}function ft(T){return Math.min(s.maxSamples,T.samples)}function ge(T){const x=i.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function Pt(T){const x=a.render.frame;u.get(T)!==x&&(u.set(T,x),T.update())}function Le(T,x){const B=T.colorSpace,ie=T.format,ee=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||B!==ia&&B!==li&&(Ke.getTransfer(B)===rt?(ie!==In||ee!==an)&&De("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Qe("WebGLTextures: Unsupported texture color space:",B)),x}function Oe(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(l.width=T.naturalWidth||T.width,l.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(l.width=T.displayWidth,l.height=T.displayHeight):(l.width=T.width,l.height=T.height),l}this.allocateTextureUnit=Me,this.resetTextureUnits=j,this.getTextureUnits=ne,this.setTextureUnits=Se,this.setTexture2D=se,this.setTexture2DArray=pe,this.setTexture3D=we,this.setTextureCube=me,this.rebindTextures=ln,this.setupRenderTarget=un,this.updateRenderTargetMipmap=N,this.updateMultisampleRenderTarget=ht,this.setupDepthRenderbuffer=cn,this.setupFrameBufferTexture=gt,this.useMultisampledRTT=ge,this.dispose=H}function Qb(n,e){function t(i,s=li){let r;const a=Ke.getTransfer(s);if(i===an)return n.UNSIGNED_BYTE;if(i===yc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===bc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Qd)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===eh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Jd)return n.BYTE;if(i===jd)return n.SHORT;if(i===qs)return n.UNSIGNED_SHORT;if(i===Mc)return n.INT;if(i===Nn)return n.UNSIGNED_INT;if(i===yn)return n.FLOAT;if(i===Un)return n.HALF_FLOAT;if(i===th)return n.ALPHA;if(i===nh)return n.RGB;if(i===In)return n.RGBA;if(i===mi)return n.DEPTH_COMPONENT;if(i===di)return n.DEPTH_STENCIL;if(i===Ec)return n.RED;if(i===wc)return n.RED_INTEGER;if(i===Ii)return n.RG;if(i===Tc)return n.RG_INTEGER;if(i===Ac)return n.RGBA_INTEGER;if(i===Gr||i===Hr||i===Vr||i===Wr)if(a===rt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Gr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Hr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Vr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Wr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Gr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Hr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Vr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Wr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Eo||i===wo||i===To||i===Ao)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Eo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===wo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===To)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ao)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ro||i===Co||i===Po||i===Io||i===Lo||i===ea||i===Do)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Ro||i===Co)return a===rt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Po)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Io)return r.COMPRESSED_R11_EAC;if(i===Lo)return r.COMPRESSED_SIGNED_R11_EAC;if(i===ea)return r.COMPRESSED_RG11_EAC;if(i===Do)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===No||i===Uo||i===Oo||i===Fo||i===zo||i===ko||i===Bo||i===Go||i===Ho||i===Vo||i===Wo||i===$o||i===Xo||i===Zo)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===No)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Uo)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Oo)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Fo)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===zo)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ko)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Bo)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Go)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ho)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Vo)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Wo)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===$o)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Xo)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Zo)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===qo||i===Yo||i===Ko)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===qo)return a===rt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Yo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ko)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Jo||i===jo||i===ta||i===Qo)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Jo)return r.COMPRESSED_RED_RGTC1_EXT;if(i===jo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ta)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Qo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===fs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const eE=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,tE=`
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

}`;class nE{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new Sh(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new Ni({vertexShader:eE,fragmentShader:tE,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new K(new Di(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class iE extends Oi{constructor(e,t){super();const i=this;let s=null,r=1,a=null,o="local-floor",c=1,l=null,u=null,h=null,d=null,f=null,g=null;const v=typeof XRWebGLBinding<"u",p=new nE,m={},S=t.getContextAttributes();let A=null,b=null;const w=[],E=[],_=new Ne;let y=null,L=null;const R=new fn;R.viewport=new Tt;const D=new fn;D.viewport=new Tt;const U=[R,D],V=new mx;let P=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let se=w[$];return se===void 0&&(se=new Ua,w[$]=se),se.getTargetRaySpace()},this.getControllerGrip=function($){let se=w[$];return se===void 0&&(se=new Ua,w[$]=se),se.getGripSpace()},this.getHand=function($){let se=w[$];return se===void 0&&(se=new Ua,w[$]=se),se.getHandSpace()};function X($){const se=E.indexOf($.inputSource);if(se===-1)return;const pe=w[se];pe!==void 0&&(pe.update($.inputSource,$.frame,l||a),pe.dispatchEvent({type:$.type,data:$.inputSource}))}function O(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",q);for(let $=0;$<w.length;$++){const se=E[$];se!==null&&(E[$]=null,w[$].disconnect(se))}P=null,H=null,p.reset();for(const $ in m)delete m[$];if(e.setRenderTarget(A),f=null,d=null,h=null,s=null,b=null,Me.stop(),i.isPresenting=!1,e.setPixelRatio(y),e.setSize(_.width,_.height,!1),L!==null){const $=L.camera;$.fov=L.fov,$.zoom=L.zoom,$.updateProjectionMatrix(),L=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,i.isPresenting===!0&&De("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,i.isPresenting===!0&&De("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function($){l=$},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&v&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(A=e.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",O),s.addEventListener("inputsourceschange",q),S.xrCompatible!==!0&&await t.makeXRCompatible(),y=e.getPixelRatio(),e.getSize(_),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let pe=null,we=null,me=null;S.depth&&(me=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,pe=S.stencil?di:mi,we=S.stencil?fs:Nn);const Ue={colorFormat:t.RGBA8,depthFormat:me,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(Ue),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),b=new Ln(d.textureWidth,d.textureHeight,{format:In,type:an,depthTexture:new ps(d.textureWidth,d.textureHeight,we,void 0,void 0,void 0,void 0,void 0,void 0,pe),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{const pe={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,pe),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new Ln(f.framebufferWidth,f.framebufferHeight,{format:In,type:an,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),Me.setContext(s),Me.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function q($){for(let se=0;se<$.removed.length;se++){const pe=$.removed[se],we=E.indexOf(pe);we>=0&&(E[we]=null,w[we].disconnect(pe))}for(let se=0;se<$.added.length;se++){const pe=$.added[se];let we=E.indexOf(pe);if(we===-1){for(let Ue=0;Ue<w.length;Ue++)if(Ue>=E.length){E.push(pe),we=Ue;break}else if(E[Ue]===null){E[Ue]=pe,we=Ue;break}if(we===-1)break}const me=w[we];me&&me.connect(pe)}}function k($,se){se===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(se.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let se=$.near,pe=$.far;p.texture!==null&&(p.depthNear>0&&(se=p.depthNear),p.depthFar>0&&(pe=p.depthFar)),V.near=D.near=R.near=se,V.far=D.far=R.far=pe,(P!==V.near||H!==V.far)&&(s.updateRenderState({depthNear:V.near,depthFar:V.far}),P=V.near,H=V.far),V.layers.mask=$.layers.mask|6,R.layers.mask=V.layers.mask&-5,D.layers.mask=V.layers.mask&-3;const we=$.parent,me=V.cameras;k(V,we);for(let Ue=0;Ue<me.length;Ue++)k(me[Ue],we);V.projectionMatrix.copy(R.projectionMatrix),V.projectionMatrixInverse.copy(R.projectionMatrixInverse),L===null&&$.isPerspectiveCamera&&(L={camera:$,fov:$.fov,zoom:$.zoom}),j($,V,we)};function j($,se,pe){pe===null?$.matrix.copy(se.matrixWorld):($.matrix.copy(pe.matrixWorld),$.matrix.invert(),$.matrix.multiply(se.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(se.projectionMatrix),$.projectionMatrixInverse.copy(se.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Ks*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return V},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function($){c=$,d!==null&&(d.fixedFoveation=$),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=$)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(V)},this.getCameraTexture=function($){return m[$]};let ne=null;function Se($,se){if(u=se.getViewerPose(l||a),g=se,u!==null){const pe=u.views;f!==null&&(e.setRenderTargetFramebuffer(b,f.framebuffer),e.setRenderTarget(b));let we=!1;pe.length!==V.cameras.length&&(V.cameras.length=0,we=!0);for(let Ie=0;Ie<pe.length;Ie++){const je=pe[Ie];let it=null;if(f!==null)it=f.getViewport(je);else{const Nt=h.getViewSubImage(d,je);it=Nt.viewport,Ie===0&&(e.setRenderTargetTextures(b,Nt.colorTexture,Nt.depthStencilTexture),e.setRenderTarget(b))}let $e=U[Ie];$e===void 0&&($e=new fn,$e.layers.enable(Ie),$e.viewport=new Tt,U[Ie]=$e),$e.matrix.fromArray(je.transform.matrix),$e.matrix.decompose($e.position,$e.quaternion,$e.scale),$e.projectionMatrix.fromArray(je.projectionMatrix),$e.projectionMatrixInverse.copy($e.projectionMatrix).invert(),$e.viewport.set(it.x,it.y,it.width,it.height),Ie===0&&(V.matrix.copy($e.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale)),we===!0&&V.cameras.push($e)}const me=s.enabledFeatures;if(me&&me.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){h=i.getBinding();const Ie=h.getDepthInformation(pe[0]);Ie&&Ie.isValid&&Ie.texture&&p.init(Ie,s.renderState)}if(me&&me.includes("camera-access")&&v){e.state.unbindTexture(),h=i.getBinding();for(let Ie=0;Ie<pe.length;Ie++){const je=pe[Ie].camera;if(je){let it=m[je];it||(it=new Sh,m[je]=it);const $e=h.getCameraImage(je);it.sourceTexture=$e}}}}for(let pe=0;pe<w.length;pe++){const we=E[pe],me=w[pe];we!==null&&me!==void 0&&me.update(we,se,l||a)}ne&&ne($,se),se.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:se}),g=null}const Me=new wh;Me.setAnimationLoop(Se),this.setAnimationLoop=function($){ne=$},this.dispose=function(){}}}const sE=new ct,Uh=new ke;Uh.set(-1,0,0,0,1,0,0,0,1);function rE(n,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function i(p,m){m.color.getRGB(p.fogColor.value,Mh(n)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,S,A,b){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),h(p,m)):m.isMeshPhongMaterial?(r(p,m),u(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),d(p,m),m.isMeshPhysicalMaterial&&f(p,m,b)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),v(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?c(p,m,S,A):m.isSpriteMaterial?l(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===jt&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===jt&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);const S=e.get(m),A=S.envMap,b=S.envMapRotation;A&&(p.envMap.value=A,p.envMapRotation.value.setFromMatrix4(sE.makeRotationFromEuler(b)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Uh),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function c(p,m,S,A){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*S,p.scale.value=A*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function l(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function u(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function h(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function d(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,S){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===jt&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=S.texture,p.transmissionSamplerSize.value.set(S.width,S.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function v(p,m){const S=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(S.matrixWorld),p.nearDistance.value=S.shadow.camera.near,p.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function aE(n,e,t,i){let s={},r={};function a(S,A){const b=A.program;i.uniformBlockBinding(S,b,s[S.id])}function o(S,A){let b=s[S.id];b===void 0&&(g(S),b=c(S),s[S.id]=b,S.addEventListener("dispose",p));const w=A.program;i.updateUBOMapping(S,w);const E=e.render.frame;r[S.id]!==E&&(l(S),r[S.id]=E)}function c(S){const A=n.createBuffer(),b=S.__size,w=S.usage;return n.bindBuffer(n.UNIFORM_BUFFER,A),n.bufferData(n.UNIFORM_BUFFER,b,w),n.bindBuffer(n.UNIFORM_BUFFER,null),A}function l(S){const A=s[S.id],b=S.uniforms,w=S.__cache;n.bindBuffer(n.UNIFORM_BUFFER,A);for(let E=0,_=b.length;E<_;E++){const y=b[E];if(Array.isArray(y))for(let L=0,R=y.length;L<R;L++)u(y[L],E,L,w);else u(y,E,0,w)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(S,A,b,w){if(d(S,A,b,w)===!0){const E=S.__offset,_=S.value;if(Array.isArray(_)){let y=0;for(let L=0;L<_.length;L++){const R=_[L],D=v(R,!0);h(R,S.__data,y),y+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else h(_,S.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,E,S.__data)}}function h(S,A,b){typeof S=="number"||typeof S=="boolean"?A[b]=S:S.isMatrix3?(A[b]=S.elements[0],A[b+1]=S.elements[1],A[b+2]=S.elements[2],A[b+3]=0,A[b+4]=S.elements[3],A[b+5]=S.elements[4],A[b+6]=S.elements[5],A[b+7]=0,A[b+8]=S.elements[6],A[b+9]=S.elements[7],A[b+10]=S.elements[8],A[b+11]=0):ArrayBuffer.isView(S)?A.set(S.subarray(0,A.length-b),b):S.toArray(A,b)}function d(S,A,b,w){const E=S.value,_=A+"_"+b;if(Array.isArray(E)){w[_]===void 0&&(w[_]=[]);const y=w[_];let L=!1;for(let R=0;R<E.length;R++)f(E[R],y,R)===!0&&(L=!0);return L}return f(E,w,_)}function f(S,A,b){if(A[b]===void 0)return typeof S=="number"||typeof S=="boolean"?A[b]=S:ArrayBuffer.isView(S)?A[b]=S.slice():A[b]=S.clone(),!0;{const w=A[b];if(typeof S=="number"||typeof S=="boolean"){if(w!==S)return A[b]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(w.equals(S)===!1)return w.copy(S),!0}}return!1}function g(S){const A=S.uniforms;let b=0;const w=16;for(let _=0,y=A.length;_<y;_++){const L=Array.isArray(A[_])?A[_]:[A[_]];for(let R=0,D=L.length;R<D;R++){const U=L[R],V=Array.isArray(U.value)?U.value:[U.value],P=Array.isArray(A[_])||Array.isArray(U.value);let H=b;for(let O=0,q=V.length;O<q;O++){const k=V[O],j=v(k,P),ne=b%w,Se=ne%j.boundary,Me=ne+Se;b+=Se,Me!==0&&w-Me<j.storage&&(b+=w-Me),O===0&&(H=b),b+=j.storage}const X=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new X((b-H)/Float32Array.BYTES_PER_ELEMENT),U.__offset=H}}const E=b%w;return E>0&&(b+=w-E),S.__size=b,S.__cache={},this}function v(S,A){const b={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(b.boundary=4,b.storage=4):S.isVector2?(b.boundary=8,b.storage=8):S.isVector3||S.isColor?(b.boundary=16,b.storage=12):S.isVector4?(b.boundary=16,b.storage=16):S.isMatrix3?(b.boundary=16,b.storage=48):S.isMatrix4?(b.boundary=16,b.storage=64):S.isTexture?De("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(b.boundary=16,b.storage=S.byteLength):De("WebGLRenderer: Unsupported uniform value type.",S),A===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function p(S){const A=S.target;A.removeEventListener("dispose",p),n.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function m(){for(const S in s)n.deleteBuffer(s[S]);s={},r={}}return{bind:a,update:o,dispose:m}}const oE=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let An=null;function cE(){return An===null&&(An=new _h(oE,16,16,Ii,Un),An.name="DFG_LUT",An.minFilter=en,An.magFilter=en,An.wrapS=$n,An.wrapT=$n,An.generateMipmaps=!1,An.needsUpdate=!0),An}class lE{constructor(e={}){const{canvas:t=fv(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:f=an}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=a;const v=f,p=new Set([Ac,Tc,wc]),m=new Set([an,Nn,qs,fs,yc,bc]),S=new Uint32Array(4),A=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[]};let w=null,E=null;const _=[],y=[];let L=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Xn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const R=this;let D=!1,U=null,V=null,P=null,H=null;this._outputColorSpace=Xt;let X=0,O=0,q=null,k=-1,j=null;const ne=new Tt,Se=new Tt;let Me=null;const $=new Ge(0);let se=0,pe=t.width,we=t.height,me=1,Ue=null,St=null;const Ie=new Tt(0,0,pe,we),je=new Tt(0,0,pe,we);let it=!1;const $e=new Js,Nt=new Dc;let Et=!1,Qt=!1;const gt=new ct,wn=new F,Ut=new Tt,cn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ln=!1;function un(){return q===null?me:1}let N=i;function dn(M,I){return t.getContext(M,I)}let ht,ft,ge,Pt,Le,Oe,T,x,B,ie,ee,oe,he,Y,J,le,C,Q,Z,ue,ae,ce,Ae;try{const M={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${vc}`),t.addEventListener("webglcontextlost",Pe,!1),t.addEventListener("webglcontextrestored",He,!1),t.addEventListener("webglcontextcreationerror",_e,!1),N===null){const I="webgl2";if(N=dn(I,M),N===null)throw dn(I)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ve()}catch(M){throw t.removeEventListener("webglcontextlost",Pe,!1),t.removeEventListener("webglcontextrestored",He,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),Qe("WebGLRenderer: "+M.message),M}function Ve(){ht=new hy(N),ht.init(),ae=new Qb(N,ht),ft=new ty(N,ht,e,ae),ge=new Jb(N,ht),ft.reversedDepthBuffer&&d&&ge.buffers.depth.setReversed(!0),V=N.createFramebuffer(),P=N.createFramebuffer(),H=N.createFramebuffer(),Pt=new my(N),Le=new Fb,Oe=new jb(N,ht,ge,Le,ft,ae,Pt),T=new dy(R),x=new _x(N),ce=new QM(N,x),B=new fy(N,x,Pt,ce),ie=new _y(N,B,x,ce,Pt),Q=new gy(N,ft,Oe),J=new ny(Le),ee=new Ob(R,T,ht,ft,ce,J),oe=new rE(R,Le),he=new kb,Y=new $b(ht),C=new jM(R,T,ge,ie,g,c),le=new Kb(R,ie,ft),Ae=new aE(N,Pt,ft,ge),Z=new ey(N,ht,Pt),ue=new py(N,ht,Pt),Pt.programs=ee.programs,R.capabilities=ft,R.extensions=ht,R.properties=Le,R.renderLists=he,R.shadowMap=le,R.state=ge,R.info=Pt}v!==an&&(L=new xy(v,t.width,t.height,o,s,r));const re=new iE(R,N);this.xr=re,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){const M=ht.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){const M=ht.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return me},this.setPixelRatio=function(M){M!==void 0&&(me=M,this.setSize(pe,we,!1))},this.getSize=function(M){return M.set(pe,we)},this.setSize=function(M,I,W=!0){if(re.isPresenting){De("WebGLRenderer: Can't change size while VR device is presenting.");return}pe=M,we=I,t.width=Math.floor(M*me),t.height=Math.floor(I*me),W===!0&&(t.style.width=M+"px",t.style.height=I+"px"),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,M,I)},this.getDrawingBufferSize=function(M){return M.set(pe*me,we*me).floor()},this.setDrawingBufferSize=function(M,I,W){pe=M,we=I,me=W,t.width=Math.floor(M*W),t.height=Math.floor(I*W),this.setViewport(0,0,M,I)},this.setEffects=function(M){if(v===an){Qe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let I=0;I<M.length;I++)if(M[I].isOutputPass===!0){De("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(ne)},this.getViewport=function(M){return M.copy(Ie)},this.setViewport=function(M,I,W,z){M.isVector4?Ie.set(M.x,M.y,M.z,M.w):Ie.set(M,I,W,z),ge.viewport(ne.copy(Ie).multiplyScalar(un()).round())},this.getScissor=function(M){return M.copy(je)},this.setScissor=function(M,I,W,z){M.isVector4?je.set(M.x,M.y,M.z,M.w):je.set(M,I,W,z),ge.scissor(Se.copy(je).multiplyScalar(un()).round())},this.getScissorTest=function(){return it},this.setScissorTest=function(M){ge.setScissorTest(it=M)},this.setOpaqueSort=function(M){Ue=M},this.setTransparentSort=function(M){St=M},this.getClearColor=function(M){return M.copy(C.getClearColor())},this.setClearColor=function(){C.setClearColor(...arguments)},this.getClearAlpha=function(){return C.getClearAlpha()},this.setClearAlpha=function(){C.setClearAlpha(...arguments)},this.clear=function(M=!0,I=!0,W=!0){let z=0;if(M){let G=!1;if(q!==null){const fe=q.texture.format;G=p.has(fe)}if(G){const fe=q.texture.type,ye=m.has(fe),de=C.getClearColor(),xe=C.getClearAlpha(),Te=de.r,ze=de.g,qe=de.b;ye?(S[0]=Te,S[1]=ze,S[2]=qe,S[3]=xe,N.clearBufferuiv(N.COLOR,0,S)):(A[0]=Te,A[1]=ze,A[2]=qe,A[3]=xe,N.clearBufferiv(N.COLOR,0,A))}else z|=N.COLOR_BUFFER_BIT}I&&(z|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),W&&(z|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z!==0&&N.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),U=M},this.dispose=function(){t.removeEventListener("webglcontextlost",Pe,!1),t.removeEventListener("webglcontextrestored",He,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),C.dispose(),he.dispose(),Y.dispose(),Oe.dispose(),Le.dispose(),T.dispose(),ie.dispose(),B.dispose(),ce.dispose(),Ae.dispose(),ee.dispose(),re.dispose(),re.removeEventListener("sessionstart",Bc),re.removeEventListener("sessionend",Gc),xi.stop()};function Pe(M){M.preventDefault(),aa("WebGLRenderer: Context Lost."),D=!0}function He(){aa("WebGLRenderer: Context Restored."),D=!1;const M=Pt.autoReset,I=le.enabled,W=le.autoUpdate,z=le.needsUpdate,G=le.type;Ve(),Pt.autoReset=M,le.enabled=I,le.autoUpdate=W,le.needsUpdate=z,le.type=G}function _e(M){Qe("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function st(M){const I=M.target;I.removeEventListener("dispose",st),Ot(I)}function Ot(M){Qn(M),Le.remove(M)}function Qn(M){const I=Le.get(M).programs;I!==void 0&&(I.forEach(function(W){ee.releaseProgram(W)}),M.isShaderMaterial&&ee.releaseShaderCache(M))}this.renderBufferDirect=function(M,I,W,z,G,fe){I===null&&(I=cn);const ye=G.isMesh&&G.matrixWorld.determinantAffine()<0,de=Gh(M,I,W,z,G);ge.setMaterial(z,ye);let xe=W.index,Te=1;if(z.wireframe===!0){if(xe=B.getWireframeAttribute(W),xe===void 0)return;Te=2}const ze=W.drawRange,qe=W.attributes.position;let be=ze.start*Te,Ye=(ze.start+ze.count)*Te;fe!==null&&(be=Math.max(be,fe.start*Te),Ye=Math.min(Ye,(fe.start+fe.count)*Te)),xe!==null?(be=Math.max(be,0),Ye=Math.min(Ye,xe.count)):qe!=null&&(be=Math.max(be,0),Ye=Math.min(Ye,qe.count));const At=Ye-be;if(At<0||At===1/0)return;ce.setup(G,z,de,W,xe);let lt,ot=Z;if(xe!==null&&(lt=x.get(xe),ot=ue,ot.setIndex(lt)),G.isMesh)z.wireframe===!0?(ge.setLineWidth(z.wireframeLinewidth*un()),ot.setMode(N.LINES)):ot.setMode(N.TRIANGLES);else if(G.isLine){let Ht=z.linewidth;Ht===void 0&&(Ht=1),ge.setLineWidth(Ht*un()),G.isLineSegments?ot.setMode(N.LINES):G.isLineLoop?ot.setMode(N.LINE_LOOP):ot.setMode(N.LINE_STRIP)}else G.isPoints?ot.setMode(N.POINTS):G.isSprite&&ot.setMode(N.TRIANGLES);if(G.isBatchedMesh)if(ht.get("WEBGL_multi_draw"))ot.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{const Ht=G._multiDrawStarts,Ee=G._multiDrawCounts,qt=G._multiDrawCount,et=xe?x.get(xe).bytesPerElement:1,Si=Le.get(z).currentProgram.getUniforms();for(let Vt=0;Vt<qt;Vt++)Si.setValue(N,"_gl_DrawID",Vt),ot.render(Ht[Vt]/et,Ee[Vt])}else if(G.isInstancedMesh)ot.renderInstances(be,At,G.count);else if(W.isInstancedBufferGeometry){const Ht=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Ee=Math.min(W.instanceCount,Ht);ot.renderInstances(be,At,Ee)}else ot.render(be,At)};function kc(M,I,W,z){U!==null&&M.isNodeMaterial&&U.setObject(z,M),Et===!0&&J.setState(M,W,!1),M.transparent===!0&&M.side===Vn&&M.forceSinglePass===!1?(M.side=jt,M.needsUpdate=!0,Ms(M,I,z),M.side=Pi,M.needsUpdate=!0,Ms(M,I,z),M.side=Vn):Ms(M,I,z)}this.compile=function(M,I,W=null){W===null&&(W=M),U!==null&&U.renderStart(M,I,W),E=Y.get(W),E.init(I),y.push(E),W.traverseVisible(function(G){G.isLight&&G.layers.test(I.layers)&&(E.pushLight(G),G.castShadow&&E.pushShadow(G))}),M!==W&&M.traverseVisible(function(G){G.isLight&&G.layers.test(I.layers)&&(E.pushLight(G),G.castShadow&&E.pushShadow(G))}),E.setupLights(),U!==null&&U.updateLights(E.state.lightsArray),Qt=this.localClippingEnabled,Et=J.init(this.clippingPlanes,Qt),Et===!0&&J.setGlobalState(this.clippingPlanes,I),U!==null&&le.render(E.state.shadowsArray,W,I);const z=new Set;return M.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;const fe=G.material;if(fe)if(Array.isArray(fe))for(let ye=0;ye<fe.length;ye++){const de=fe[ye];kc(de,W,I,G),z.add(de)}else kc(fe,W,I,G),z.add(fe)}),E=y.pop(),U!==null&&U.renderEnd(),z},this.compileAsync=function(M,I,W=null){const z=this.compile(M,I,W);return new Promise(G=>{function fe(){if(z.forEach(function(ye){const xe=Le.get(ye).currentProgram;(xe===void 0||xe.isReady())&&z.delete(ye)}),z.size===0){G(M);return}setTimeout(fe,10)}ht.get("KHR_parallel_shader_compile")!==null?fe():setTimeout(fe,10)})};let _a=null;function kh(M){_a&&_a(M)}function Bc(){xi.stop()}function Gc(){xi.start()}const xi=new wh;xi.setAnimationLoop(kh),typeof self<"u"&&xi.setContext(self),this.setAnimationLoop=function(M){_a=M,re.setAnimationLoop(M),M===null?xi.stop():xi.start()},re.addEventListener("sessionstart",Bc),re.addEventListener("sessionend",Gc),this.render=function(M,I){if(I!==void 0&&I.isCamera!==!0){Qe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;U!==null&&U.renderStart(M,I);const W=re.enabled===!0&&re.isPresenting===!0,z=L!==null&&(q===null||W)&&L.begin(R,q);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),I.parent===null&&I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),re.enabled===!0&&re.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(re.cameraAutoUpdate===!0&&re.updateCamera(I),I=re.getCamera()),M.isScene===!0&&M.onBeforeRender(R,M,I,q),E=Y.get(M,y.length),E.init(I),E.state.textureUnits=Oe.getTextureUnits(),y.push(E),gt.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),I.isArrayCamera?Nt.setFromArrayCamera(I):$e.setFromProjectionMatrix(gt,bn,I.reversedDepth),Qt=this.localClippingEnabled,Et=J.init(this.clippingPlanes,Qt),w=he.get(M,_.length),w.init(),_.push(w),this.info.render.frame++,re.enabled===!0&&re.isPresenting===!0){const ye=R.xr.getDepthSensingMesh();ye!==null&&va(ye,I,-1/0,R.sortObjects)}va(M,I,0,R.sortObjects),w.finish(),U!==null&&U.updateLights(E.state.lightsArray),R.sortObjects===!0&&w.sort(Ue,St),ln=re.enabled===!1||re.isPresenting===!1||re.hasDepthSensing()===!1,ln&&C.addToRenderList(w,M),this.info.autoReset===!0&&this.info.reset(),Et===!0&&J.beginShadows();const G=E.state.shadowsArray;if(le.render(G,M,I),Et===!0&&J.endShadows(),(z&&L.hasRenderPass())===!1){const ye=w.opaque,de=w.transmissive;if(E.setupLights(),I.isArrayCamera){const xe=I.cameras;if(de.length>0)for(let Te=0,ze=xe.length;Te<ze;Te++){const qe=xe[Te];Vc(ye,de,M,qe)}ln&&C.render(M);for(let Te=0,ze=xe.length;Te<ze;Te++){const qe=xe[Te];Hc(w,M,qe,qe.viewport)}}else de.length>0&&Vc(ye,de,M,I),ln&&C.render(M),Hc(w,M,I)}q!==null&&O===0&&(Oe.updateMultisampleRenderTarget(q),Oe.updateRenderTargetMipmap(q)),z&&L.end(R),M.isScene===!0&&M.onAfterRender(R,M,I),ce.resetDefaultState(),k=-1,j=null,y.pop(),y.length>0?(E=y[y.length-1],Oe.setTextureUnits(E.state.textureUnits),Et===!0&&J.setGlobalState(R.clippingPlanes,E.state.camera)):E=null,_.pop(),_.length>0?w=_[_.length-1]:w=null,U!==null&&U.renderEnd()};function va(M,I,W,z){if(M.visible===!1)return;if(M.layers.test(I.layers)){if(M.isGroup)W=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(I);else if(M.isLight)E.pushLight(M),M.castShadow&&E.pushShadow(M);else if(M.isSprite){const ye=I.isArrayCamera?Nt:$e;if(!M.frustumCulled||M.intersectsFrustum(ye)){z&&Ut.setFromMatrixPosition(M.matrixWorld).applyMatrix4(gt);const de=ie.update(M),xe=M.material;xe.visible&&w.push(M,de,xe,W,Ut.z,null,I)}}else if(M.isMesh||M.isLine||M.isPoints){const ye=I.isArrayCamera?Nt:$e;if(!M.frustumCulled||M.intersectsFrustum(ye)){const de=ie.update(M),xe=M.material;if(z&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),Ut.copy(M.boundingSphere.center)):(de.boundingSphere===null&&de.computeBoundingSphere(),Ut.copy(de.boundingSphere.center)),Ut.applyMatrix4(M.matrixWorld).applyMatrix4(gt)),Array.isArray(xe)){const Te=de.groups;for(let ze=0,qe=Te.length;ze<qe;ze++){const be=Te[ze],Ye=xe[be.materialIndex];Ye&&Ye.visible&&w.push(M,de,Ye,W,Ut.z,be,I)}}else xe.visible&&w.push(M,de,xe,W,Ut.z,null,I)}}}const fe=M.children;for(let ye=0,de=fe.length;ye<de;ye++)va(fe[ye],I,W,z)}function Hc(M,I,W,z){const{opaque:G,transmissive:fe,transparent:ye}=M;E.setupLightsView(W),Et===!0&&J.setGlobalState(R.clippingPlanes,W),z&&ge.viewport(ne.copy(z)),G.length>0&&nr(G,I,W),fe.length>0&&nr(fe,I,W),ye.length>0&&nr(ye,I,W),ge.buffers.depth.setTest(!0),ge.buffers.depth.setMask(!0),ge.buffers.color.setMask(!0),ge.setPolygonOffset(!1)}function Vc(M,I,W,z){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[z.id]===void 0){const be=ht.has("EXT_color_buffer_half_float")||ht.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[z.id]=new Ln(1,1,{generateMipmaps:!0,type:be?Un:an,minFilter:ui,samples:Math.max(4,ft.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ke.workingColorSpace})}const fe=E.state.transmissionRenderTarget[z.id],ye=z.viewport||ne;fe.setSize(ye.z*R.transmissionResolutionScale,ye.w*R.transmissionResolutionScale);const de=R.getRenderTarget(),xe=R.getActiveCubeFace(),Te=R.getActiveMipmapLevel();R.setRenderTarget(fe),R.getClearColor($),se=R.getClearAlpha(),se<1&&R.setClearColor(16777215,.5),R.clear(),ln&&C.render(W);const ze=R.toneMapping;R.toneMapping=Xn;const qe=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),E.setupLightsView(z),Et===!0&&J.setGlobalState(R.clippingPlanes,z),nr(M,W,z),Oe.updateMultisampleRenderTarget(fe),Oe.updateRenderTargetMipmap(fe),ht.has("WEBGL_multisampled_render_to_texture")===!1){let be=!1;for(let Ye=0,At=I.length;Ye<At;Ye++){const lt=I[Ye],{object:ot,geometry:Ht,material:Ee,group:qt}=lt;if(Ee.side===Vn&&ot.layers.test(z.layers)){const et=Ee.side;Ee.side=jt,Ee.needsUpdate=!0,Wc(ot,W,z,Ht,Ee,qt),Ee.side=et,Ee.needsUpdate=!0,be=!0}}be===!0&&(Oe.updateMultisampleRenderTarget(fe),Oe.updateRenderTargetMipmap(fe))}R.setRenderTarget(de,xe,Te),R.setClearColor($,se),qe!==void 0&&(z.viewport=qe),R.toneMapping=ze}function nr(M,I,W){const z=I.isScene===!0?I.overrideMaterial:null;for(let G=0,fe=M.length;G<fe;G++){const ye=M[G],{object:de,geometry:xe,group:Te}=ye;let ze=ye.material;ze.allowOverride===!0&&z!==null&&(ze=z),de.layers.test(W.layers)&&Wc(de,I,W,xe,ze,Te)}}function Wc(M,I,W,z,G,fe){U!==null&&G.isNodeMaterial&&U.setObject(M,G),M.onBeforeRender(R,I,W,z,G,fe),M.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),G.onBeforeRender(R,I,W,z,M,fe),G.transparent===!0&&G.side===Vn&&G.forceSinglePass===!1?(G.side=jt,G.needsUpdate=!0,R.renderBufferDirect(W,I,z,G,M,fe),G.side=Pi,G.needsUpdate=!0,R.renderBufferDirect(W,I,z,G,M,fe),G.side=Vn):R.renderBufferDirect(W,I,z,G,M,fe),M.onAfterRender(R,I,W,z,G,fe)}function $c(M){let I=0;for(const W of M)W.texture!==null&&I++;return I}function Ms(M,I,W){I.isScene!==!0&&(I=cn);const z=Le.get(M),G=E.state.lights,fe=E.state.shadowsArray,ye=G.state.version,de=ee.getParameters(M,G.state,fe,I,W,E.state.lightProbeGridArray),xe=ee.getProgramCacheKey(de);let Te=z.programs;z.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?I.environment:null,z.fog=I.fog;const ze=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;z.envMap=T.get(M.envMap||z.environment,ze),z.envMapRotation=z.environment!==null&&M.envMap===null?I.environmentRotation:M.envMapRotation,Te===void 0&&(M.addEventListener("dispose",st),Te=new Map,z.programs=Te,z.programVariants=new Map);let qe=Te.get(xe);if(qe!==void 0){if(z.currentProgram===qe&&z.lightsStateVersion===ye)return Zc(M,de),qe}else de.uniforms=ee.getUniforms(M),U!==null&&M.isNodeMaterial&&U.build(M,W,de),M.onBeforeCompile(de,R),qe=ee.acquireProgram(de,xe),Te.set(xe,qe),z.uniforms=de.uniforms;const be=z.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(be.clippingPlanes=J.uniform),Zc(M,de),z.needsLights=Vh(M),z.lightsStateVersion=ye,z.needsLights&&(be.ambientLightColor.value=G.state.ambient,be.lightProbe.value=G.state.probe,be.sunLights.value=G.state.sun,be.sunLightShadows.value=G.state.sunShadow,be.directionalLights.value=G.state.directional,be.directionalLightShadows.value=G.state.directionalShadow,be.spotLights.value=G.state.spot,be.spotLightShadows.value=G.state.spotShadow,be.rectAreaLights.value=G.state.rectArea,be.ltc_1.value=G.state.rectAreaLTC1,be.ltc_2.value=G.state.rectAreaLTC2,be.pointLights.value=G.state.point,be.pointLightShadows.value=G.state.pointShadow,be.hemisphereLights.value=G.state.hemi,be.sunShadowMatrix.value=G.state.sunShadowMatrix,be.sunShadowCascade.value=G.state.sunShadowCascade,be.directionalShadowMatrix.value=G.state.directionalShadowMatrix,be.spotLightMatrix.value=G.state.spotLightMatrix,be.spotLightMap.value=G.state.spotLightMap,be.pointShadowMatrix.value=G.state.pointShadowMatrix),z.numLightProbeGrids=$c(E.state.lightProbeGridArray),z.currentProgram=qe,z.uniformsList=null,qe}function Bh(M,I,W,z,G){const fe=Le.get(M),ye=fe.currentProgram.id+","+z+","+G;let de=fe.programVariants.get(ye);return de===void 0?(de=Ms(M,I,W),fe.programVariants.set(ye,de)):(fe.currentProgram=de,fe.uniformsList=null,fe.outputColorSpace=z,fe.toneMapping=G),de}function Xc(M){if(M.uniformsList===null){const I=M.currentProgram.getUniforms();M.uniformsList=$r.seqWithValue(I.seq,M.uniforms)}return M.uniformsList}function Zc(M,I){const W=Le.get(M);W.outputColorSpace=I.outputColorSpace,W.batching=I.batching,W.batchingColor=I.batchingColor,W.instancing=I.instancing,W.instancingColor=I.instancingColor,W.instancingMorph=I.instancingMorph,W.skinning=I.skinning,W.morphTargets=I.morphTargets,W.morphNormals=I.morphNormals,W.morphColors=I.morphColors,W.morphTargetsCount=I.morphTargetsCount,W.numClippingPlanes=I.numClippingPlanes,W.numIntersection=I.numClipIntersection,W.vertexAlphas=I.vertexAlphas,W.vertexTangents=I.vertexTangents,W.toneMapping=I.toneMapping}function Gh(M,I,W,z,G){I.isScene!==!0&&(I=cn),Oe.resetTextureUnits();const fe=I.fog,ye=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?I.environment:null,de=q===null?R.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:Ke.workingColorSpace,xe=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap,Te=T.get(z.envMap||ye,xe),ze=z.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,qe=!!W.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),be=!!W.morphAttributes.position,Ye=!!W.morphAttributes.normal,At=!!W.morphAttributes.color;let lt=Xn;z.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(lt=R.toneMapping);const ot=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,Ht=ot!==void 0?ot.length:0,Ee=Le.get(z),qt=E.state.lights;if(Et===!0&&(Qt===!0||M!==j)){const _t=M===j&&z.id===k;J.setState(z,M,_t)}let et=!1,Si=!1;z.version===Ee.__version?Ee.needsLights&&Ee.lightsStateVersion!==qt.state.version||G.isBatchedMesh&&Ee.batching===!1||!G.isBatchedMesh&&Ee.batching===!0||G.isBatchedMesh&&Ee.batchingColor===!0&&G._colorsTexture===null||G.isBatchedMesh&&Ee.batchingColor===!1&&G._colorsTexture!==null||G.isInstancedMesh&&Ee.instancing===!1||!G.isInstancedMesh&&Ee.instancing===!0||G.isSkinnedMesh&&Ee.skinning===!1||!G.isSkinnedMesh&&Ee.skinning===!0||G.isInstancedMesh&&Ee.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Ee.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Ee.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Ee.instancingMorph===!1&&G.morphTexture!==null||Ee.envMap!==Te||z.fog===!0&&Ee.fog!==fe||Ee.numClippingPlanes!==void 0&&(Ee.numClippingPlanes!==J.numPlanes||Ee.numIntersection!==J.numIntersection)||Ee.vertexAlphas!==ze||Ee.vertexTangents!==qe||Ee.morphTargets!==be||Ee.morphNormals!==Ye||Ee.morphColors!==At||Ee.morphTargetsCount!==Ht||Ee.numLightProbeGrids!==$c(E.state.lightProbeGridArray)?et=!0:(Ee.outputColorSpace!==de||Ee.toneMapping!==lt)&&(Si=!0):(et=!0,Ee.__version=z.version);let Vt=Ee.currentProgram;(et===!0||Si===!0)&&(Vt=Si===!0?Bh(z,I,G,de,lt):Ms(z,I,G),U&&z.isNodeMaterial&&U.onUpdateProgram(z,Vt,Ee));let ir=!1,ei=!1,Mi=!1;const Je=Vt.getUniforms(),Bt=Ee.uniforms;if(ge.useProgram(Vt.program)&&(ir=!0,ei=!0,Mi=!0),z.id!==k&&(k=z.id,ei=!0),ir||j!==M){ge.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),Je.setValue(N,"projectionMatrix",M.projectionMatrix),Je.setValue(N,"viewMatrix",M.matrixWorldInverse);const Ft=Je.map.cameraPosition;Ft!==void 0&&Ft.setValue(N,wn.setFromMatrixPosition(M.matrixWorld)),ft.logarithmicDepthBuffer&&Je.setValue(N,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&Je.setValue(N,"isOrthographic",M.isOrthographicCamera===!0),j!==M&&(j=M,ei=!0,Mi=!0)}if(Ee.needsLights&&(qt.state.sunShadowMap.length>0&&Je.setValue(N,"sunShadowMap",qt.state.sunShadowMap,Oe),qt.state.directionalShadowMap.length>0&&Je.setValue(N,"directionalShadowMap",qt.state.directionalShadowMap,Oe),qt.state.spotShadowMap.length>0&&Je.setValue(N,"spotShadowMap",qt.state.spotShadowMap,Oe),qt.state.pointShadowMap.length>0&&Je.setValue(N,"pointShadowMap",qt.state.pointShadowMap,Oe)),G.isSkinnedMesh){Je.setOptional(N,G,"bindMatrix"),Je.setOptional(N,G,"bindMatrixInverse");const _t=G.skeleton;_t&&(_t.boneTexture===null&&_t.computeBoneTexture(),Je.setValue(N,"boneTexture",_t.boneTexture,Oe))}G.isBatchedMesh&&(Je.setOptional(N,G,"batchingTexture"),Je.setValue(N,"batchingTexture",G._matricesTexture,Oe),Je.setOptional(N,G,"batchingIdTexture"),Je.setValue(N,"batchingIdTexture",G._indirectTexture,Oe),Je.setOptional(N,G,"batchingColorTexture"),G._colorsTexture!==null&&Je.setValue(N,"batchingColorTexture",G._colorsTexture,Oe));const gn=W.morphAttributes;if((gn.position!==void 0||gn.normal!==void 0||gn.color!==void 0)&&Q.update(G,W,Vt),(ei||Ee.receiveShadow!==G.receiveShadow)&&(Ee.receiveShadow=G.receiveShadow,Je.setValue(N,"receiveShadow",G.receiveShadow)),(z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial)&&z.envMap===null&&I.environment!==null&&(Bt.envMapIntensity.value=I.environmentIntensity),Bt.dfgLUT!==void 0&&(Bt.dfgLUT.value=cE()),ei){if(Je.setValue(N,"toneMappingExposure",R.toneMappingExposure),Ee.needsLights&&Hh(Bt,Mi),fe&&z.fog===!0&&oe.refreshFogUniforms(Bt,fe),oe.refreshMaterialUniforms(Bt,z,me,we,E.state.transmissionRenderTarget[M.id]),Ee.needsLights&&Ee.numLightProbeGrids>0){const _t=b;let Ft=0;for(const On of E.state.lightProbeGridArray)On.texture!==null&&(_t.textures[Ft]=On.texture,_t.min[Ft]=On.boundingBox.min,_t.max[Ft]=On.boundingBox.max,_t.resolution[Ft]=On.resolution,Ft++);for(const On in _t)_t[On].length=Ft;Bt.probesSH.value=_t.textures,Bt.probesMin.value=_t.min,Bt.probesMax.value=_t.max,Bt.probesResolution.value=_t.resolution}$r.upload(N,Xc(Ee),Bt,Oe)}if(z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&($r.upload(N,Xc(Ee),Bt,Oe),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&Je.setValue(N,"center",G.center),Je.setValue(N,"modelViewMatrix",G.modelViewMatrix),Je.setValue(N,"normalMatrix",G.normalMatrix),Je.setValue(N,"modelMatrix",G.matrixWorld),z.uniformsGroups!==void 0){const _t=z.uniformsGroups;for(let Ft=0,On=_t.length;Ft<On;Ft++){const Yc=_t[Ft];Ae.update(Yc,Vt),Ae.bind(Yc,Vt)}}return Vt}function Hh(M,I){M.ambientLightColor.needsUpdate=I,M.lightProbe.needsUpdate=I,M.sunLights.needsUpdate=I,M.sunLightShadows.needsUpdate=I,M.directionalLights.needsUpdate=I,M.directionalLightShadows.needsUpdate=I,M.pointLights.needsUpdate=I,M.pointLightShadows.needsUpdate=I,M.spotLights.needsUpdate=I,M.spotLightShadows.needsUpdate=I,M.rectAreaLights.needsUpdate=I,M.hemisphereLights.needsUpdate=I}function Vh(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return q},this.setRenderTargetTextures=function(M,I,W){const z=Le.get(M);z.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1&&(z.__useRenderToTexture=!1),Le.get(M.texture).__webglTexture=I,Le.get(M.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:W,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,I){const W=Le.get(M);W.__webglFramebuffer=I,W.__useDefaultFramebuffer=I===void 0},this.setRenderTarget=function(M,I=0,W=0){q=M,X=I,O=W;let z=null,G=!1,fe=!1;if(M){const de=Le.get(M);if(de.__useDefaultFramebuffer!==void 0){ge.bindFramebuffer(N.FRAMEBUFFER,de.__webglFramebuffer),ne.copy(M.viewport),Se.copy(M.scissor),Me=M.scissorTest,ge.viewport(ne),ge.scissor(Se),ge.setScissorTest(Me),k=-1;return}else if(de.__webglFramebuffer===void 0)Oe.setupRenderTarget(M);else if(de.__hasExternalTextures)Oe.rebindTextures(M,Le.get(M.texture).__webglTexture,Le.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){const ze=M.depthTexture;if(de.__boundDepthTexture!==ze){if(ze!==null&&Le.has(ze)&&(M.width!==ze.image.width||M.height!==ze.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Oe.setupDepthRenderbuffer(M)}}const xe=M.texture;(xe.isData3DTexture||xe.isDataArrayTexture||xe.isCompressedArrayTexture)&&(fe=!0);const Te=Le.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Te[I])?z=Te[I][W]:z=Te[I],G=!0):M.samples>0&&Oe.useMultisampledRTT(M)===!1?z=Le.get(M).__webglMultisampledFramebuffer:Array.isArray(Te)?z=Te[W]:z=Te,ne.copy(M.viewport),Se.copy(M.scissor),Me=M.scissorTest}else ne.copy(Ie).multiplyScalar(me).floor(),Se.copy(je).multiplyScalar(me).floor(),Me=it;if(W!==0&&(z=V),ge.bindFramebuffer(N.FRAMEBUFFER,z)&&ge.drawBuffers(M,z),ge.viewport(ne),ge.scissor(Se),ge.setScissorTest(Me),G){const de=Le.get(M.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+I,de.__webglTexture,W)}else if(fe){const de=I;for(let xe=0;xe<M.textures.length;xe++){const Te=Le.get(M.textures[xe]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+xe,Te.__webglTexture,W,de)}}else if(M!==null&&W!==0){const de=Le.get(M.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,de.__webglTexture,W)}k=-1};function qc(M){const I=Le.get(M);return(I.__readFormat!==M.format||I.__readType!==M.type)&&(I.__readFormat=M.format,I.__readType=M.type,I.__formatReadable=ft.textureFormatReadable(M.format),I.__typeReadable=ft.textureTypeReadable(M.type)),I}this.readRenderTargetPixels=function(M,I,W,z,G,fe,ye,de=0){if(!(M&&M.isWebGLRenderTarget)){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let xe=Le.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&ye!==void 0&&(xe=xe[ye],Array.isArray(xe)&&(xe=xe[0])),xe){ge.bindFramebuffer(N.FRAMEBUFFER,xe);try{const Te=M.textures[de],ze=Te.format,qe=Te.type;M.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+de);const be=qc(Te);if(be.__formatReadable===!1){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(be.__typeReadable===!1){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}I>=0&&I<=M.width-z&&W>=0&&W<=M.height-G&&N.readPixels(I,W,z,G,ae.convert(ze),ae.convert(qe),fe)}finally{const Te=q!==null?Le.get(q).__webglFramebuffer:null;ge.bindFramebuffer(N.FRAMEBUFFER,Te)}}},this.readRenderTargetPixelsAsync=async function(M,I,W,z,G,fe,ye,de=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let xe=Le.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&ye!==void 0&&(xe=xe[ye],Array.isArray(xe)&&(xe=xe[0])),xe)if(I>=0&&I<=M.width-z&&W>=0&&W<=M.height-G){ge.bindFramebuffer(N.FRAMEBUFFER,xe);const Te=M.textures[de],ze=Te.format,qe=Te.type;M.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+de);const be=qc(Te);if(be.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(be.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Ye=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,Ye),N.bufferData(N.PIXEL_PACK_BUFFER,fe.byteLength,N.STREAM_READ),N.readPixels(I,W,z,G,ae.convert(ze),ae.convert(qe),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null);const At=q!==null?Le.get(q).__webglFramebuffer:null;ge.bindFramebuffer(N.FRAMEBUFFER,At);const lt=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await pv(N,lt,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,Ye),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,fe),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(Ye),N.deleteSync(lt),fe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,I=null,W=0){const z=Math.pow(2,-W),G=Math.floor(M.image.width*z),fe=Math.floor(M.image.height*z),ye=I!==null?I.x:0,de=I!==null?I.y:0;Oe.setTexture2D(M,0),N.copyTexSubImage2D(N.TEXTURE_2D,W,0,0,ye,de,G,fe),ge.unbindTexture()},this.copyTextureToTexture=function(M,I,W=null,z=null,G=0,fe=0){let ye,de,xe,Te,ze,qe,be,Ye,At;const lt=M.isCompressedTexture?M.mipmaps[fe]:M.image;if(W!==null)ye=W.max.x-W.min.x,de=W.max.y-W.min.y,xe=W.isBox3?W.max.z-W.min.z:1,Te=W.min.x,ze=W.min.y,qe=W.isBox3?W.min.z:0;else{const Je=Math.pow(2,-G);ye=Math.floor(lt.width*Je),de=Math.floor(lt.height*Je),M.isDataArrayTexture?xe=lt.depth:M.isData3DTexture?xe=Math.floor(lt.depth*Je):xe=1,Te=0,ze=0,qe=0}z!==null?(be=z.x,Ye=z.y,At=z.z):(be=0,Ye=0,At=0);const ot=ae.convert(I.format),Ht=ae.convert(I.type);let Ee;I.isData3DTexture?(Oe.setTexture3D(I,0),Ee=N.TEXTURE_3D):I.isDataArrayTexture||I.isCompressedArrayTexture?(Oe.setTexture2DArray(I,0),Ee=N.TEXTURE_2D_ARRAY):(Oe.setTexture2D(I,0),Ee=N.TEXTURE_2D),ge.activeTexture(N.TEXTURE0),ge.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,I.flipY),ge.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),ge.pixelStorei(N.UNPACK_ALIGNMENT,I.unpackAlignment);const qt=ge.getParameter(N.UNPACK_ROW_LENGTH),et=ge.getParameter(N.UNPACK_IMAGE_HEIGHT),Si=ge.getParameter(N.UNPACK_SKIP_PIXELS),Vt=ge.getParameter(N.UNPACK_SKIP_ROWS),ir=ge.getParameter(N.UNPACK_SKIP_IMAGES);ge.pixelStorei(N.UNPACK_ROW_LENGTH,lt.width),ge.pixelStorei(N.UNPACK_IMAGE_HEIGHT,lt.height),ge.pixelStorei(N.UNPACK_SKIP_PIXELS,Te),ge.pixelStorei(N.UNPACK_SKIP_ROWS,ze),ge.pixelStorei(N.UNPACK_SKIP_IMAGES,qe);const ei=M.isDataArrayTexture||M.isData3DTexture,Mi=I.isDataArrayTexture||I.isData3DTexture;if(M.isDepthTexture){const Je=Le.get(M),Bt=Le.get(I),gn=Le.get(Je.__renderTarget),_t=Le.get(Bt.__renderTarget);ge.bindFramebuffer(N.READ_FRAMEBUFFER,gn.__webglFramebuffer),ge.bindFramebuffer(N.DRAW_FRAMEBUFFER,_t.__webglFramebuffer);for(let Ft=0;Ft<xe;Ft++)ei&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Le.get(M).__webglTexture,G,qe+Ft),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Le.get(I).__webglTexture,fe,At+Ft)),N.blitFramebuffer(Te,ze,Te+ye,ze+de,be,Ye,be+ye,Ye+de,N.DEPTH_BUFFER_BIT,N.NEAREST);ge.bindFramebuffer(N.READ_FRAMEBUFFER,null),ge.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(G!==0||M.isRenderTargetTexture||Le.has(M)){const Je=Le.get(M),Bt=Le.get(I);ge.bindFramebuffer(N.READ_FRAMEBUFFER,P),ge.bindFramebuffer(N.DRAW_FRAMEBUFFER,H);for(let gn=0;gn<xe;gn++)ei?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Je.__webglTexture,G,qe+gn):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Je.__webglTexture,G),Mi?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Bt.__webglTexture,fe,At+gn):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Bt.__webglTexture,fe),G!==0?N.blitFramebuffer(Te,ze,Te+ye,ze+de,be,Ye,be+ye,Ye+de,N.COLOR_BUFFER_BIT,N.NEAREST):Mi?N.copyTexSubImage3D(Ee,fe,be,Ye,At+gn,Te,ze,ye,de):N.copyTexSubImage2D(Ee,fe,be,Ye,Te,ze,ye,de);ge.bindFramebuffer(N.READ_FRAMEBUFFER,null),ge.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else Mi?M.isDataTexture||M.isData3DTexture?N.texSubImage3D(Ee,fe,be,Ye,At,ye,de,xe,ot,Ht,lt.data):I.isCompressedArrayTexture?N.compressedTexSubImage3D(Ee,fe,be,Ye,At,ye,de,xe,ot,lt.data):N.texSubImage3D(Ee,fe,be,Ye,At,ye,de,xe,ot,Ht,lt):M.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,fe,be,Ye,ye,de,ot,Ht,lt.data):M.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,fe,be,Ye,lt.width,lt.height,ot,lt.data):N.texSubImage2D(N.TEXTURE_2D,fe,be,Ye,ye,de,ot,Ht,lt);ge.pixelStorei(N.UNPACK_ROW_LENGTH,qt),ge.pixelStorei(N.UNPACK_IMAGE_HEIGHT,et),ge.pixelStorei(N.UNPACK_SKIP_PIXELS,Si),ge.pixelStorei(N.UNPACK_SKIP_ROWS,Vt),ge.pixelStorei(N.UNPACK_SKIP_IMAGES,ir),fe===0&&I.generateMipmaps===!0&&I.mipmapsAutoUpdate===!0&&N.generateMipmap(Ee),ge.unbindTexture()},this.initRenderTarget=function(M){Le.get(M).__webglFramebuffer===void 0&&Oe.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?Oe.setTextureCube(M,0):M.isData3DTexture?Oe.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?Oe.setTexture2DArray(M,0):Oe.setTexture2D(M,0),ge.unbindTexture()},this.resetState=function(){X=0,O=0,q=null,ge.reset(),ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return bn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=Ke._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ke._getUnpackColorSpace()}}class uE extends hh{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;const e=new Re;e.deleteAttribute("uv");const t=new ut({side:jt}),i=new ut,s=new fx(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);const r=new K(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);const a=new tx(e,i,6),o=new It;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);const c=new K(e,ns(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);const l=new K(e,ns(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(.1,2.425,2.751),this.add(l);const u=new K(e,ns(17));u.position.set(14.904,12.198,-1.832),u.scale.set(.15,4.265,6.331),this.add(u);const h=new K(e,ns(43));h.position.set(-.462,8.89,14.52),h.scale.set(4.38,5.441,.088),this.add(h);const d=new K(e,ns(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);const f=new K(e,ns(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){const e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(const t of e)t.dispose()}}function ns(n){return new cx({color:0,emissive:16777215,emissiveIntensity:n})}const Oh=90;function Ri(n){return n.op==="mul"?n.value>=2:n.value>0}function eo(n){return n.op==="mul"?`×${n.value}`:n.value>0?`+${n.value}`:n.value===0?"+0":`${n.value}`}function dE(n,e){if(n<=0)return 0;let t=n;return e.op==="mul"?t=Math.floor(n*e.value):t=n+e.value,Math.max(0,Math.min(Oh,t))}function hE(n,e,t){const i=Math.max(0,Math.min(.85,e));let s=t,r=0,a=0;for(let o=0;o<n;o++)s+=i,s>=1-1e-9?(s-=1,r++):a++;return{actualLoss:a,deflected:r,nextAccum:Math.max(0,s)}}function fE(n,e=1){if(n.value>=n.maxValue)return{incremented:!1,flippedToPositive:!1};const t=Ri(n);n.shotProgress+=e;let i=!1;for(;n.shotProgress>=n.shotsPerIncrement&&n.value<n.maxValue;)n.shotProgress-=n.shotsPerIncrement,n.op,n.value=Math.min(n.maxValue,n.value+1),i=!0;const s=Ri(n);return{incremented:i,flippedToPositive:!t&&s}}function pE(n){let e=n>>>0;return()=>{e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}const mE=["smg","bazooka","flamethrower","minigun"];function gE(n,e,t){const i=pE(n.seed*997+(e+1)*131);if(n.id===1&&e===0)return{waveIndex:0,gates:[{id:"m1-w0-l",lane:"left",op:"add",value:5,shotsPerIncrement:3,maxValue:12,shotProgress:0,hintLabel:"PASS TO GROW!"},{id:"m1-w0-r",lane:"right",op:"add",value:-2,shotsPerIncrement:2,maxValue:10,shotProgress:0,hintLabel:"SHOOT TO FLIP!"}],enemies:[{kind:"tan_grunt",xNorm:.22,yOffset:0,hp:13},{kind:"tan_grunt",xNorm:.36,yOffset:-8,hp:13},{kind:"tan_grunt",xNorm:.5,yOffset:-4,hp:13},{kind:"tan_grunt",xNorm:.64,yOffset:-8,hp:13},{kind:"tan_grunt",xNorm:.78,yOffset:0,hp:13},{kind:"tan_grunt",xNorm:.28,yOffset:-46,hp:13},{kind:"tan_grunt",xNorm:.43,yOffset:-52,hp:13},{kind:"tan_grunt",xNorm:.57,yOffset:-52,hp:13},{kind:"tan_grunt",xNorm:.72,yOffset:-46,hp:13},{kind:"tan_grunt",xNorm:.34,yOffset:-92,hp:13},{kind:"tan_grunt",xNorm:.5,yOffset:-98,hp:13},{kind:"tan_grunt",xNorm:.66,yOffset:-92,hp:13}],barrels:[{xNorm:.5,yOffset:-26,hp:15}]};const s=n.isEndless?1+e*.19:n.enemyHpScale*(1+e*.13),r=i();let a,o;if(r<.35){const v=-(2+Math.floor(i()*4)),p=3+Math.floor(i()*5),m=i()<.5;a={id:`m${n.id}-w${e}-l`,lane:"left",op:"add",value:m?v:p,shotsPerIncrement:m?2:4,maxValue:m?16:14,shotProgress:0},o={id:`m${n.id}-w${e}-r`,lane:"right",op:"add",value:m?p:v,shotsPerIncrement:m?4:2,maxValue:m?14:16,shotProgress:0}}else if(r<.72){const v=i()<.5,p=4+Math.floor(i()*6);a={id:`m${n.id}-w${e}-l`,lane:"left",op:v?"mul":"add",value:v?2:p,shotsPerIncrement:v?12:3,maxValue:v?3:18,shotProgress:0},o={id:`m${n.id}-w${e}-r`,lane:"right",op:v?"add":"mul",value:v?p:2,shotsPerIncrement:v?3:12,maxValue:v?18:3,shotProgress:0}}else a={id:`m${n.id}-w${e}-l`,lane:"left",op:"add",value:-(1+Math.floor(i()*3)),shotsPerIncrement:2,maxValue:18,shotProgress:0},o={id:`m${n.id}-w${e}-r`,lane:"right",op:"add",value:2+Math.floor(i()*3),shotsPerIncrement:3,maxValue:14,shotProgress:0};const c=Ri(a)||Math.abs(a.value)*a.shotsPerIncrement<=6,l=Ri(o)||Math.abs(o.value)*o.shotsPerIncrement<=6;!c&&!l&&(a.value=Math.max(3,Math.abs(a.value)));const u=Math.min(32,14+e*3+Math.floor(s*2.4)),h=[],d=6;for(let v=0;v<u;v++){const p=v%d,m=Math.floor(v/d),S=.16+p*.136+(i()-.5)*.045,A=-m*34-i()*14;let b="tan_grunt";const w=i();e>=2&&n.id>=2&&w>.87?b="tan_heavy":e>=1&&w>.74&&(b="tan_shield");const E=b==="tan_heavy"?58:b==="tan_shield"?34:13;h.push({kind:b,xNorm:Math.max(.14,Math.min(.86,S)),yOffset:A,hp:Math.max(10,Math.round(E*s))})}let f;if(e===1||e>1&&e%2===1){const v=t.length>1?mE.filter(m=>t.includes(m)||m==="smg"||m==="bazooka"):["smg","bazooka"],p=v[Math.floor(i()*v.length)]??"smg";f={xNorm:i()<.5?.26:.74,hp:Math.round(48*Math.max(1,s*.72)),weaponId:p}}const g=[];return i()<.85&&(g.push({xNorm:.24+i()*.52,yOffset:-28,hp:Math.round(18*Math.max(1,s*.55))}),u>=20&&i()<.5&&g.push({xNorm:.24+i()*.52,yOffset:-92,hp:Math.round(20*Math.max(1,s*.55))})),{waveIndex:e,gates:[a,o],enemies:h,crate:f,barrels:g}}function Fu(...n){return _E.play(...n)}const _E={volume:.3,sampleRate:44100,audioContext:new AudioContext,play:function(...n){return this.playSamples([this.buildSamples(...n)])},playSamples:function(n,e=1,t=1,i=0,s=!1){const r=n.length,a=n[0].length,o=this.audioContext.createBuffer(r,a,this.sampleRate),c=this.audioContext.createBufferSource();n.forEach((h,d)=>o.getChannelData(d).set(h)),c.buffer=o,c.playbackRate.value=t,c.loop=s;const l=this.audioContext.createGain();l.gain.value=this.volume*e,l.connect(this.audioContext.destination),c.gainNode=l;const u=new StereoPannerNode(this.audioContext,{pan:i});return c.connect(u).connect(l),c.start(),c},buildSamples:function(n=1,e=.05,t=220,i=0,s=0,r=.1,a=0,o=1,c=0,l=0,u=0,h=0,d=0,f=0,g=0,v=0,p=0,m=1,S=0,A=0,b=0){let w=this.sampleRate,E=Math.PI*2,_=Math.abs,y=Et=>Et<0?-1:1,L=c*=500*E/w/w,R=t*=(1+e*2*Math.random()-e)*E/w,D=0,U=0,V=0,P=1,H,X,O=0,q=0,k=0,j,ne=2,Se=E*_(b)*2/w,Me=Math.cos(Se),$=Math.sin(Se)/2/ne,se=1+$,pe=-2*Me/se,we=(1-$)/se,me=(1+y(b)*Me)/2/se,Ue=-(y(b)+Me)/se,St=me,Ie=0,je=0,it=0,$e=0;for(i=i*w||9,S*=w,s*=w,r*=w,p*=w,l*=500*E/w**3,g*=E/w,u*=E/w,h*=w,d=d*w|0,H=i+S+s+r+p|0,X=new Float32Array(H>0?H:0);q<H;X[q++]=k*n)++V%(v*100|0)||(k=a?a>1?a>2?a>3?a>4?O/E%1<o/2?1:-1:Math.sin(O**3):Math.max(Math.min(Math.tan(O),1),-1):1-(2*O/E%2+2)%2:1-4*_(Math.round(O/E)-O/E):Math.sin(O),k=(d?1-A+A*Math.sin(E*q/d):1)*(a>4?k:y(k)*_(k)**o)*(q<i?q/i:q<i+S?1-(q-i)/S*(1-m):q<i+S+s?m:q<H-p?(H-q-p)/r*m:0),k=p?k/2+(p>q?0:(q<H-p?1:(H-q)/p)*X[q-p|0]/2/n):k,b&&(k=$e=St*Ie+Ue*(Ie=je)+me*(je=k)-we*it-pe*(it=$e))),j=(t+=c+=l)*Math.cos(g*D++),O+=j+j*f*(q*q*E%2-1),P&&++P>h&&(t+=u,R+=u,P=0),d&&!(++U%d)&&(t=R,c=L,P||=1);return X},getNote:function(n=0,e=440){return e*2**(n/12)}};class vE{enabled=!0;haptics=!0;unlocked=!1;lastShotAt=0;lastStudAt=0;studCombo=0;setSettings(e,t){this.enabled=e,this.haptics=t}unlock(){if(!this.unlocked){this.unlocked=!0;try{Fu(0,0,220,.01,.01,.01)}catch{}}}vibrate(e){if(this.haptics)try{navigator.vibrate?.(e)}catch{}}play(e){if(this.enabled)try{Fu(...e)}catch{}}playShot(e){const t=performance.now(),i=e==="minigun"||e==="flamethrower"?65:95;if(!(t-this.lastShotAt<i))switch(this.lastShotAt=t,e){case"rifle":this.play([.22,.08,420,.01,.03,.05,1,1.4,-18,0,0,0,0,.4]);break;case"smg":this.play([.2,.09,580,.005,.02,.04,1,1.8,-24,0,0,0,0,.3]);break;case"bazooka":this.play([.45,.06,170,.02,.08,.18,4,1.2,-9,0,0,0,0,1.1]);break;case"flamethrower":this.play([.24,.12,240,.01,.05,.09,4,.9,-4,0,0,0,0,1.4]);break;case"minigun":this.play([.18,.1,660,.005,.018,.03,2,1.6,-28,0,0,0,0,.25]);break}}playGateTick(e){const t=Math.min(920,320+Math.max(-6,e)*32);this.play([.25,.02,t,.005,.02,.05,0,1,6])}playGateFlip(){this.play([.42,.02,520,.01,.07,.15,0,1.2,12,0,160,.05]),this.vibrate(18)}playGatePass(e){e?(this.play([.45,.02,480,.01,.1,.2,0,1.1,8,0,220,.06]),this.vibrate(15)):(this.play([.4,.04,180,.01,.09,.2,3,1.4,-14]),this.vibrate([25,25,25]))}playPlasticPop(){this.play([.28,.08,310,.005,.03,.07,4,1.1,-15,0,0,0,0,.7])}playExplosion(){this.play([.55,.05,110,.02,.14,.34,4,1.5,-6,0,0,0,0,1.8]),this.vibrate([30,20,40])}playCrateOpen(){this.play([.48,.02,620,.01,.08,.18,1,1.1,10,0,260,.05]),this.vibrate(22)}playStudCollect(){const e=performance.now();e-this.lastStudAt<280?this.studCombo=Math.min(10,this.studCombo+1):this.studCombo=0,this.lastStudAt=e;const t=720+this.studCombo*48;this.play([.16,.01,t,.005,.025,.06,0,.9,5])}playAirstrike(){this.play([.52,.04,260,.06,.22,.35,2,1.1,8,-4,0,0,0,.6]),this.vibrate([20,30,50])}playVictoryBugle(){if(!this.enabled)return;[523.25,659.25,783.99,1046.5].forEach((t,i)=>{setTimeout(()=>{this.play([.4,.01,t,.01,.12,.18,2,1])},i*115)}),this.vibrate([25,40,25,40,60])}playDefeat(){if(!this.enabled)return;[392,349.23,311.13,261.63].forEach((t,i)=>{setTimeout(()=>{this.play([.35,.02,t,.02,.14,.2,2,1.2,-3])},i*140)})}playUiClick(){this.play([.2,.02,680,.005,.018,.03,0,1])}}const tt=new vE;function gs(n,e){const t=document.createElement("canvas");t.width=n,t.height=e;const i=t.getContext("2d");return[t,i]}function xE(n,e){const[t,i]=gs(512,512),[s,r]=gs(512,512);i.fillStyle=n,i.fillRect(0,0,512,512),r.fillStyle="#808080",r.fillRect(0,0,512,512);for(let c=0;c<180;c++){const l=(c*2.85+c%7*1.3)%512,u=.06+c%5*.025;i.strokeStyle=e,i.globalAlpha=u,i.lineWidth=1+c%3,i.beginPath(),i.moveTo(0,l),i.bezierCurveTo(170,l+Math.sin(c)*4,340,l-Math.cos(c)*4,512,l),i.stroke(),r.strokeStyle=c%2===0?"#969696":"#6a6a6a",r.globalAlpha=.22,r.lineWidth=1.5,r.beginPath(),r.moveTo(0,l),r.lineTo(512,l),r.stroke()}i.globalAlpha=1,r.globalAlpha=1,i.fillStyle="rgba(20, 12, 6, 0.28)",i.fillRect(0,0,512,8),i.fillRect(0,504,512,8),i.fillStyle="rgba(255, 240, 210, 0.14)",i.fillRect(0,8,512,5),r.fillStyle="#303030",r.fillRect(0,0,512,10),r.fillRect(0,502,512,10);for(const c of[34,478])for(const l of[120,392])i.fillStyle="rgba(30, 20, 10, 0.55)",i.beginPath(),i.arc(c,l,7,0,Math.PI*2),i.fill(),i.fillStyle="rgba(235, 200, 120, 0.45)",i.beginPath(),i.arc(c-1.5,l-1.5,4,0,Math.PI*2),i.fill(),r.fillStyle="#d0d0d0",r.beginPath(),r.arc(c,l,6,0,Math.PI*2),r.fill();const a=new Li(t);a.wrapS=a.wrapT=pi,a.colorSpace=Xt,a.anisotropy=4;const o=new Li(s);return o.wrapS=o.wrapT=pi,o.anisotropy=4,{map:a,bumpMap:o}}function SE(n,e){const[t,i]=gs(256,256),[s,r]=gs(256,256);i.fillStyle=n,i.fillRect(0,0,256,256),r.fillStyle="#808080",r.fillRect(0,0,256,256);for(let c=0;c<256;c+=6)for(let l=0;l<256;l+=6){const u=(l+c)/6%2===0;i.fillStyle=u?e:"rgba(255,255,255,0.06)",i.globalAlpha=u?.16:.08,i.fillRect(l,c,4,4),r.fillStyle=u?"#9e9e9e":"#646464",r.fillRect(l,c,3,3)}i.globalAlpha=1;const a=new Li(t);a.wrapS=a.wrapT=pi,a.repeat.set(22,26),a.colorSpace=Xt;const o=new Li(s);return o.wrapS=o.wrapT=pi,o.repeat.set(22,26),{map:a,bumpMap:o}}function ME(){const[n,e]=gs(128,128);e.fillStyle="#808080",e.fillRect(0,0,128,128);let t=4219;const i=()=>(t=t*16807%2147483647,(t-1)/2147483646);for(let r=0;r<1600;r++){const a=112+Math.floor(i()*34);e.fillStyle=`rgb(${a},${a},${a})`,e.fillRect(Math.floor(i()*128),Math.floor(i()*128),2,2)}const s=new Li(n);return s.wrapS=s.wrapT=pi,s.repeat.set(3,3),s}function yE(n){const[e,t]=gs(512,512),i={carpet_beach:["#2b7cc4","#6ab5e8","#d7eefc"],sandbox_trench:["#3b8fd1","#88c8ef","#fae8c8"],kitchen_counter:["#2e6f9e","#76a9cc","#d7e6f0"],attic_fortress:["#3d4a6b","#877899","#e3b89a"]},[s,r,a]=i[n],o=t.createLinearGradient(0,0,0,512);o.addColorStop(0,s),o.addColorStop(.55,r),o.addColorStop(1,a),t.fillStyle=o,t.fillRect(0,0,512,512),t.fillStyle="rgba(255, 255, 255, 0.24)";const c=[[95,118,92,16],[148,112,64,13],[355,96,102,17],[412,105,68,13],[235,148,78,14]];for(const[u,h,d,f]of c)t.beginPath(),t.ellipse(u,h,d,f,0,0,Math.PI*2),t.fill();const l=new Li(e);return l.colorSpace=Xt,l}function bE(){const n=ME();return{greenPlastic:new Rn({color:3123252,roughness:.28,metalness:.04,clearcoat:.58,clearcoatRoughness:.22,bumpMap:n,bumpScale:.014}),greenSarge:new Rn({color:2529580,roughness:.24,metalness:.06,clearcoat:.68,clearcoatRoughness:.18,bumpMap:n,bumpScale:.012}),greenDark:new Rn({color:1861918,roughness:.34,metalness:.05,clearcoat:.42,clearcoatRoughness:.28,bumpMap:n,bumpScale:.012}),tanPlastic:new Rn({color:14463848,roughness:.3,metalness:.04,clearcoat:.52,clearcoatRoughness:.24,bumpMap:n,bumpScale:.014}),tanDark:new Rn({color:10253882,roughness:.36,metalness:.06,clearcoat:.38,clearcoatRoughness:.28,bumpMap:n,bumpScale:.012}),goldStud:new Rn({color:16238888,roughness:.16,metalness:.62,clearcoat:.7,clearcoatRoughness:.14,emissive:5388544,emissiveIntensity:.32}),brass:new ut({color:14198834,roughness:.24,metalness:.68}),redHazard:new Rn({color:14234150,roughness:.25,metalness:.06,clearcoat:.55,clearcoatRoughness:.2}),redGlow:new ut({color:16727357,emissive:12986408,emissiveIntensity:.58,transparent:!0,opacity:.74,roughness:.15}),blueGlow:new ut({color:2725119,emissive:1402304,emissiveIntensity:.58,transparent:!0,opacity:.74,roughness:.15}),woodCrate:new ut({color:11566404,roughness:.68,metalness:.02}),woodTrim:new ut({color:7030562,roughness:.74,metalness:.02}),steel:new ut({color:6451322,roughness:.28,metalness:.74}),chrome:new ut({color:14213866,roughness:.12,metalness:.88}),yellowDozer:new Rn({color:15775768,roughness:.24,metalness:.12,clearcoat:.6,clearcoatRoughness:.2}),tireBlack:new ut({color:2237993,roughness:.82,metalness:.05}),whiteMedic:new Rn({color:16054e3,roughness:.28,metalness:.04,clearcoat:.5,clearcoatRoughness:.22}),bulletPlayer:new Sn({color:16770168}),bulletFlame:new Sn({color:16740384}),bulletRocket:new ut({color:16733986,emissive:12000284,emissiveIntensity:.45,roughness:.25}),bulletEnemy:new Sn({color:16726101}),muzzleFlash:new Sn({color:16774049,transparent:!0,opacity:.92})}}const Fe={basePlate:new dt(.46,.53,.095,16),baseRim:new js(.47,.032,6,16),leg:new dt(.115,.1,.42,10),boot:new Re(.16,.13,.26),arm:new dt(.088,.08,.38,10),shoulderPad:new Yn(.12,10,8),torso:new Re(.46,.5,.3),belt:new Re(.5,.09,.34),pouch:new Re(.11,.13,.08),pack:new Re(.32,.36,.18),bedroll:new dt(.075,.075,.36,10),head:new Yn(.175,12,10),helmetDome:new Yn(.245,14,10,0,Math.PI*2,0,Math.PI*.62),helmetBrim:new dt(.255,.285,.065,14),gunStock:new Re(.075,.13,.26),gunReceiver:new Re(.085,.14,.3),gunMag:new Re(.055,.18,.08),gunBarrel:new dt(.036,.044,.56,8),shield:new Re(.68,.92,.12),barrelBody:new dt(.46,.46,1.15,14),barrelRing:new js(.47,.045,8,16),crateBox:new Re(1.18,1.05,1.18),studCoin:new dt(.3,.3,.14,12),studPip:new dt(.16,.16,.08,10),shard:new Re(.22,.14,.18)};function zu(n,e,t={}){const i=n.userData.rig;if(!i)return;if(t.reducedMotion){i.toyBody.position.y=0,i.toyBody.rotation.set(0,0,0),i.upperBody.rotation.set(0,0,0),i.rightArmPivot.rotation.x=0;return}const s=e+i.phaseOffset,r=Math.sin(s),a=Math.cos(s),o=t.strideAmp??.9,c=t.bankLean??0,l=t.recoil??0,u=t.flinch??0,h=t.forwardLean??.06,d=i.facingDir,f=Math.tanh(r*4.6),g=Math.pow(Math.max(0,1-Math.abs(r)*2.4),2),v=Math.tanh(a*3.2),p=Math.abs(f)*.105*o;i.toyBody.position.y=p+g*.045,i.toyBody.rotation.z=f*.25*o+c,i.toyBody.rotation.y=v*.22*o,i.toyBody.rotation.x=d*(h+g*.14*o-u*.45),i.leftLegPivot.rotation.x=0,i.rightLegPivot.rotation.x=0,i.rightArmPivot.rotation.x=-d*l*.28}function Fh(n,e){const t=new nt,i=new K(Fe.gunStock,n);i.position.set(0,-.02,.14);const s=new K(Fe.gunReceiver,n);s.position.set(0,0,-.08);const r=new K(Fe.gunMag,n);r.position.set(0,-.12,-.1),r.rotation.x=.22;const a=new K(Fe.gunBarrel,n);return a.rotation.x=Math.PI/2,a.position.set(0,.02,-.42),t.add(i,s,r,a),e==="demo"?(a.scale.set(2.3,1.35,2.3),a.position.set(0,.08,-.25),r.visible=!1):e==="sniper"&&(a.scale.set(.9,1.55,.9),a.position.set(0,.02,-.56)),t.traverse(o=>{o instanceof K&&(o.castShadow=!0)}),t}function ku(n,e){const t=new nt,i=new nt;t.add(i);const s=e==="sarge"?n.greenSarge:n.greenPlastic,r=n.greenDark,a=e==="sarge"?1.18:.95,o=new K(Fe.basePlate,s);o.position.y=.048,o.scale.set(1.14,1,.88),o.castShadow=!0,o.receiveShadow=!0;const c=new K(Fe.baseRim,r);c.rotation.x=Math.PI/2,c.position.y=.08,c.scale.set(1.14,.88,1),i.add(o,c);const l=new nt;l.position.set(-.14,.48,-.05);const u=new K(Fe.leg,s);u.position.y=-.2,u.rotation.x=.14,u.castShadow=!0;const h=new K(Fe.boot,r);h.position.set(0,-.37,-.05),h.castShadow=!0,l.add(u,h);const d=new nt;d.position.set(.14,.48,.06);const f=new K(Fe.leg,s);f.position.y=-.2,f.rotation.x=-.14,f.castShadow=!0;const g=new K(Fe.boot,r);g.position.set(0,-.37,-.02),g.castShadow=!0,d.add(f,g),i.add(l,d);const v=new nt;v.position.set(0,.48,0),i.add(v);const p=new K(Fe.torso,s);p.position.set(0,.25,0),p.castShadow=!0;const m=new K(Fe.belt,r);m.position.set(0,.05,0);const S=new K(Fe.pouch,r);S.position.set(-.16,.06,-.16);const A=new K(Fe.pouch,r);A.position.set(.16,.06,-.16);const b=new K(Fe.shoulderPad,s);b.position.set(-.27,.44,0);const w=new K(Fe.shoulderPad,s);w.position.set(.27,.44,0),v.add(p,m,S,A,b,w);const E=new K(Fe.pack,e==="medic"?n.whiteMedic:r);E.position.set(0,.26,.22),E.castShadow=!0;const _=new K(Fe.bedroll,e==="sarge"?n.brass:s);if(_.rotation.z=Math.PI/2,_.position.set(0,.46,.22),_.castShadow=!0,v.add(E,_),e==="sarge"){const X=new K(new Re(.52,.12,.34),n.brass);X.position.set(0,.28,0),X.rotation.z=.38,v.add(X)}const y=new K(Fe.head,s);y.position.set(0,.63,0),y.castShadow=!0;const L=new K(Fe.helmetDome,e==="medic"?n.whiteMedic:s);L.position.set(0,.68,0),L.castShadow=!0;const R=new K(Fe.helmetBrim,e==="medic"?n.whiteMedic:r);R.position.set(0,.67,-.02),v.add(y,L,R);const D=new nt;D.position.set(-.28,.42,0);const U=new K(Fe.arm,s);U.position.set(.08,-.11,-.14),U.rotation.x=.96,U.rotation.z=.3,U.castShadow=!0,D.add(U),v.add(D);const V=new nt;V.position.set(.28,.42,0);const P=new K(Fe.arm,s);P.position.set(-.02,-.11,-.1),P.rotation.x=.88,P.castShadow=!0,V.add(P);const H=Fh(r,e);return H.position.set(-.05,-.12,-.12),V.add(H),v.add(V),t.userData.rig={toyBody:i,upperBody:v,leftLegPivot:l,rightLegPivot:d,leftArmPivot:D,rightArmPivot:V,phaseOffset:e==="sarge"?0:Math.random()*Math.PI*2,facingDir:-1},t.scale.setScalar(a),t}function EE(n,e){const t=new nt,i=new nt;t.add(i);const s=n.tanPlastic,r=n.tanDark,a=e==="tan_heavy"?1.24:e==="tan_shield"?1.1:1,o=new K(Fe.basePlate,s);o.position.y=.048,o.scale.set(1.14,1,.88),o.castShadow=!0,o.receiveShadow=!0;const c=new K(Fe.baseRim,r);c.rotation.x=Math.PI/2,c.position.y=.08,c.scale.set(1.14,.88,1),i.add(o,c);const l=new nt;l.position.set(-.14,.48,.06);const u=new K(Fe.leg,s);u.position.y=-.2,u.rotation.x=-.14,u.castShadow=!0;const h=new K(Fe.boot,r);h.position.set(0,-.37,.04),l.add(u,h);const d=new nt;d.position.set(.14,.48,-.05);const f=new K(Fe.leg,s);f.position.y=-.2,f.rotation.x=.14,f.castShadow=!0;const g=new K(Fe.boot,r);g.position.set(0,-.37,.02),d.add(f,g),i.add(l,d);const v=new nt;v.position.set(0,.48,0),i.add(v);const p=new K(Fe.torso,s);p.position.set(0,.25,0),e==="tan_heavy"&&p.scale.set(1.25,1.1,1.2),p.castShadow=!0;const m=new K(Fe.belt,r);m.position.set(0,.05,0);const S=new K(Fe.shoulderPad,s);S.position.set(-.27,.44,0);const A=new K(Fe.shoulderPad,s);A.position.set(.27,.44,0),v.add(p,m,S,A);const b=new K(Fe.head,s);b.position.set(0,.64,0);const w=new K(Fe.helmetDome,e==="tan_heavy"?n.redHazard:r);w.position.set(0,.7,0),w.castShadow=!0;const E=new K(Fe.helmetBrim,r);E.position.set(0,.68,.02),v.add(b,w,E);const _=new nt;_.position.set(.28,.42,0);const y=new K(Fe.arm,s);if(y.position.set(-.04,-.12,.12),y.rotation.x=-.82,y.castShadow=!0,_.add(y),e==="tan_shield"){const U=new K(Fe.shield,r);U.position.set(-.22,-.22,.44),U.rotation.y=-.18,U.castShadow=!0;const V=new K(new Re(.54,.16,.14),n.redHazard);V.position.set(-.22,-.06,.45),V.rotation.y=-.18,_.add(U,V)}v.add(_);const L=new nt;L.position.set(-.28,.42,0);const R=new K(Fe.arm,s);R.position.set(0,-.12,.12),R.rotation.x=-.88,R.castShadow=!0,L.add(R);const D=Fh(r,e==="tan_heavy"?"demo":"rifleman");return D.rotation.y=Math.PI,D.position.set(.05,-.12,.12),L.add(D),v.add(L),t.userData.rig={toyBody:i,upperBody:v,leftLegPivot:l,rightLegPivot:d,leftArmPivot:_,rightArmPivot:L,phaseOffset:Math.random()*Math.PI*2,facingDir:1},t.scale.setScalar(a),t}function wE(n){const e=new nt,t=new K(Fe.barrelBody,n.redHazard);t.position.y=.58,t.castShadow=!0,t.receiveShadow=!0,e.add(t);for(const i of[.22,.58,.94]){const s=new K(Fe.barrelRing,i===.58?n.yellowDozer:n.steel);s.rotation.x=Math.PI/2,s.position.y=i,e.add(s)}return e}function TE(n,e){const t=new nt,i=new K(Fe.crateBox,n.woodCrate);i.position.y=.54,i.castShadow=!0,i.receiveShadow=!0,t.add(i);const s=new K(new Re(1.24,.18,1.24),n.woodTrim);s.position.y=.94;const r=new K(new Re(1.24,.18,1.24),n.woodTrim);r.position.y=.16;const a=new K(new Re(.28,.24,1.28),n.brass);a.position.y=.56,t.add(s,r,a);const o=Fs(e,"#ffeb3b","#221506",28);return o.position.set(0,1.65,0),o.scale.set(2.4,.72,1),t.add(o),t}function AE(n){const e=new nt,t=new K(Fe.studCoin,n.goldStud);t.rotation.x=Math.PI/2;const i=new K(Fe.studPip,n.goldStud);return i.rotation.x=Math.PI/2,i.position.z=.08,e.add(t,i),e}function RE(n){const e=new nt,t=new K(new Re(.85,.75,2.8),n.greenSarge);t.castShadow=!0;const i=new K(new Re(4.4,.16,1),n.yellowDozer);i.position.set(0,.58,-.2),i.castShadow=!0;const s=new K(new Re(3.8,.16,.9),n.greenPlastic);s.position.set(0,-.1,-.2);const r=new K(new Re(1.5,.14,.6),n.yellowDozer);r.position.set(0,.25,1.25);const a=new K(new Re(1.3,.12,.1),n.brass);return a.position.set(0,.05,-1.48),a.name="propeller",e.add(t,i,s,r,a),e}function CE(n,e){const t=new nt;if(e==="boss_turret"){const i=new K(new dt(1.6,1.78,.45,16),n.tanDark);i.position.y=.22,i.castShadow=!0;const s=new K(new dt(1.35,1.35,1.85,16),n.chrome);s.position.y=1.32,s.castShadow=!0;const r=new K(new dt(1.39,1.39,.42,16),n.redHazard);r.position.y=1.32;const a=new K(new Yn(.65,12,8),n.redHazard);a.position.y=2.28;const o=new K(new dt(.18,.22,1.7,10),n.steel);o.rotation.x=Math.PI/2,o.position.set(-.55,1.4,1.35);const c=o.clone();c.position.x=.55,t.add(i,s,r,a,o,c)}else if(e==="boss_bulldozer"){const i=new K(new Re(.68,.78,2.7),n.tireBlack);i.position.set(-1.35,.42,0),i.castShadow=!0;const s=i.clone();s.position.x=1.35;const r=new K(new Re(2.3,1.05,2.4),n.yellowDozer);r.position.set(0,.92,-.1),r.castShadow=!0;const a=new K(new Re(1.65,.95,1.35),n.yellowDozer);a.position.set(0,1.82,-.45),a.castShadow=!0;const o=new K(new Re(1.45,.45,.14),n.steel);o.position.set(0,1.85,.24);const c=new K(new Re(3.4,1.1,.35),n.chrome);c.position.set(0,.58,1.55),c.rotation.x=-.22,c.castShadow=!0,t.add(i,s,r,a,o,c)}else if(e==="boss_toaster"){const i=new K(new Re(.65,.9,.95),n.steel);i.position.set(-1.05,.45,0),i.castShadow=!0;const s=i.clone();s.position.x=1.05;const r=new K(new Re(2.85,1.85,1.85),n.chrome);r.position.set(0,1.62,0),r.castShadow=!0;const a=new K(new Re(2.1,.12,.28),n.redGlow);a.position.set(0,2.56,-.35);const o=a.clone();o.position.z=.35;const c=new K(new dt(.32,.32,.2,12),n.redHazard);c.rotation.x=Math.PI/2,c.position.set(.75,1.45,.96),t.add(i,s,r,a,o,c)}else{const i=new K(new Re(.78,.82,3.2),n.tireBlack);i.position.set(-1.55,.42,0),i.castShadow=!0;const s=i.clone();s.position.x=1.55;const r=new K(new Re(2.75,.92,2.95),n.tanPlastic);r.position.set(0,.85,0),r.castShadow=!0;const a=new K(new dt(1.18,1.32,.82,10),n.tanDark);a.position.set(0,1.65,-.1),a.castShadow=!0;const o=new K(new dt(.45,.45,.25,10),n.brass);o.position.set(0,2.15,-.1);const c=new K(new dt(.16,.2,2.15,10),n.steel);c.rotation.x=Math.PI/2,c.position.set(-.42,1.65,1.42);const l=c.clone();l.position.x=.42,t.add(i,s,r,a,o,c,l)}return t}function Fs(n,e,t,i=48){const s=document.createElement("canvas");s.width=256,s.height=96;const r=s.getContext("2d");zh(r,s.width,s.height,n,e,t,i);const a=new Li(s);a.colorSpace=Xt;const o=new mh({map:a,transparent:!0,depthTest:!1}),c=new Jv(o);return c.renderOrder=30,c}function Bu(n,e,t,i,s=48){const a=n.material.map,o=a.image,c=o.getContext("2d");zh(c,o.width,o.height,e,t,i,s),a.needsUpdate=!0}function zh(n,e,t,i,s,r,a){n.clearRect(0,0,e,t),r&&(n.fillStyle=r,n.beginPath(),n.roundRect(10,14,e-20,t-28,14),n.fill(),n.strokeStyle="#f5c518",n.lineWidth=4,n.stroke()),n.font=`900 ${a}px "Black Ops One", "Barlow Semi Condensed", sans-serif`,n.textAlign="center",n.textBaseline="middle",n.lineWidth=8,n.strokeStyle="#0d1609",n.strokeText(i,e/2,t/2+2),n.fillStyle=s,n.fillText(i,e/2,t/2+2)}function PE(n,e){const t=new nt,i=[],r={carpet_beach:{sky:6071510,fog:8830176,table:3106342,lane:9726015,plank:7556652,rail:14922036,stripe:13938042,wall:14470064,propColors:[14234150,2523371,15908386,3647559]},sandbox_trench:{sky:14395494,fog:15122058,table:12751442,lane:14265704,plank:12422471,rail:9262372,stripe:16243878,wall:13149298,propColors:[15092249,44225,16498733,4431943]},kitchen_counter:{sky:8036541,fog:10206161,table:3887972,lane:13161174,plank:10793656,rail:13840175,stripe:6059909,wall:15002349,propColors:[15658734,15684432,4367861,16763432]},attic_fortress:{sky:5126444,fog:7032894,table:3483166,lane:5848879,plank:4271393,rail:13079838,stripe:9202515,wall:6374965,propColors:[9268835,7162945,13934628,12000284]}}[n],a=SE(`#${r.table.toString(16).padStart(6,"0")}`,"#0d1a0a"),o=new Di(140,180),c=new ut({map:a.map,bumpMap:a.bumpMap,bumpScale:.08,roughness:.88,metalness:.02}),l=new K(o,c);l.rotation.x=-Math.PI/2,l.position.set(0,-.35,-52),l.receiveShadow=!0,t.add(l);const u=xE(`#${r.lane.toString(16).padStart(6,"0")}`,`#${r.plank.toString(16).padStart(6,"0")}`);u.map.repeat.set(1,28),u.bumpMap.repeat.set(1,28);const h=new K(new Re(11.4,.42,150),new ut({map:u.map,bumpMap:u.bumpMap,bumpScale:.06,roughness:.62,metalness:.04}));h.position.set(0,-.21,-49),h.receiveShadow=!0,t.add(h);const d=new Rn({color:r.rail,roughness:.28,metalness:.14,clearcoat:.45,clearcoatRoughness:.25}),f=new Re(.58,.65,150),g=new K(f,d);g.position.set(-5.96,.14,-49),g.castShadow=!0,g.receiveShadow=!0;const v=g.clone();v.position.x=5.96,t.add(g,v);const p=new Re(.76,1.05,.76);for(let O=-104;O<=18;O+=7.5){const q=new K(p,d);q.position.set(-5.98,.32,O),q.castShadow=!0;const k=q.clone();k.position.x=5.98,t.add(q,k)}const m=new ut({color:r.plank,roughness:.8}),S=new ut({color:r.stripe,roughness:.55}),A=new Re(11.1,.04,.34),b=new Re(.3,.05,1.55);for(let O=0;O<32;O++){const q=-98+O*3.8,k=new K(A,m);k.position.set(0,.015,q),k.receiveShadow=!0,t.add(k),i.push(k);const j=new K(b,S);j.position.set(0,.02,q+1.9),t.add(j),i.push(j)}const w=new ut({color:16027569,roughness:.55}),E=new ut({color:13686750,roughness:.25,metalness:.65}),_=new ut({color:15254417,roughness:.7}),y=new ut({color:2500134,roughness:.4}),L=new ut({color:1450260,roughness:.8}),R=new dt(.28,.28,.22,10);for(let O=0;O<24;O++){const q=O%2===0?-1:1,k=q*(8.6+O%3*1.85),j=-92+O*4.8,ne=r.propColors[O%r.propColors.length],Se=new ut({color:ne,roughness:.26,metalness:.08});if(O%4===0){const Me=new nt,$=new K(new Re(3.2,1.45,1.8),Se);$.position.y=.72,$.castShadow=!0,$.receiveShadow=!0,Me.add($);for(let se=-1.05;se<=1.06;se+=.7)for(const pe of[-.42,.42]){const we=new K(R,Se);we.position.set(se,1.52,pe),Me.add(we)}Me.position.set(k,-.35,j),Me.rotation.y=q*(.25+O%3*.14),t.add(Me)}else if(O%4===1){const Me=new nt,$=new K(new dt(1.35,1.05,2.7,14),Se);$.position.y=1.35,$.castShadow=!0,$.receiveShadow=!0;const se=new K(new js(1.35,.14,8,16),Se);se.rotation.x=Math.PI/2,se.position.y=2.68;const pe=new K(new Nc(1.22,14),L);pe.rotation.x=-Math.PI/2,pe.position.y=2.66,Me.add($,se,pe),Me.position.set(k,-.35,j),t.add(Me)}else if(O%4===2){const Me=new nt,$=new K(new dt(.42,.42,5.2,6),e.yellowDozer);$.rotation.z=Math.PI/2,$.castShadow=!0;const se=new K(new dt(.44,.44,.55,10),E);se.rotation.z=Math.PI/2,se.position.x=-2.85;const pe=new K(new dt(.41,.41,.65,10),w);pe.rotation.z=Math.PI/2,pe.position.x=-3.42;const we=new K(new Ws(.42,1.1,8),_);we.rotation.z=-Math.PI/2,we.position.x=3.15;const me=new K(new Ws(.16,.42,8),y);me.rotation.z=-Math.PI/2,me.position.x=3.85,Me.add($,se,pe,we,me),Me.position.set(k+q*2.1,.08,j),Me.rotation.y=q*.45,t.add(Me)}else{const Me=new nt,$=new K(new Re(2.8,2.8,2.8),Se);$.position.y=1.4,$.castShadow=!0,$.receiveShadow=!0;const se=r.propColors[(O+1)%r.propColors.length],pe=new K(new Re(2.1,2.1,2.1),new ut({color:se,roughness:.3}));pe.position.set(.15,3.85,-.1),pe.rotation.y=.35,pe.castShadow=!0,Me.add($,pe),Me.position.set(k,-.35,j),Me.rotation.y=q*.22,t.add(Me)}}const D=new ut({color:r.wall,roughness:.88}),U=new K(new Re(160,12,2),D);U.position.set(0,5.6,-116);const V=new K(new Re(160,1.1,2.6),d);V.position.set(0,11.7,-115.6),t.add(U,V);const P=new ut({color:12094296,roughness:.65}),H=new ut({color:12986408,roughness:.35});for(const O of[-1,1]){const q=new K(new Re(6.5,16,6.5),P);q.position.set(O*12.5,7.6,-94);const k=new K(new Ws(5.2,5.5,4),H);k.position.set(O*12.5,18.3,-94),k.rotation.y=Math.PI/4,t.add(q,k)}const X=new K(new Re(24,3.2,4.5),P);return X.position.set(0,13.8,-94),t.add(X),{root:t,scrollBands:i,skyColor:r.sky,fogColor:r.fog}}function IE(){return Fe.shard}function Gu(n,e){return n==="bazooka"?{geo:new dt(.14,.16,.65,8),mat:e.bulletRocket}:n==="flamethrower"?{geo:new Yn(.24,7,7),mat:e.bulletFlame}:{geo:new Re(.14,.14,.56),mat:e.bulletPlayer}}const Mt=4.95,wt=7.4,Ti=-32,is=14.5,LE=34;class DE{container;renderer;scene;camera;palette;callbacks;currentSave;mode="attract";mission=Bs(1);reducedMotion=!1;dioramaRoot=null;scrollBands=[];scrollOffset=0;playerX=0;targetPlayerX=0;isDragging=!1;dragStartClientX=0;dragStartPlayerX=0;keysDown=new Set;squadCount=3;maxSquadReached=3;troopsLost=0;activeWeapon="rifle";activeSpecialists=[];squadGroup;troopModels=[];squadBadgeSprite;muzzleFlashMesh;muzzleTimer=0;marchPhase=0;lastTimeMs=0;fireTimerMs=0;volleyCounter=0;sniperTimerMs=0;waveIndex=0;waveTimerMs=0;nextRowId=1;bossSpawned=!1;boss=null;hitstopMs=0;shakeTimerMs=0;shakeIntensity=0;victoryPending=!1;victoryTimerMs=0;killStreak=0;overdriveTimerMs=0;armorShieldAccum=0;swarmMilestoneHit=!1;airstrikeCharge=0;airstrikeActive=!1;airstrikePlane=null;airstrikeProgress=0;airstrikeBombsDropped=0;bannerText=null;bannerTimerMs=0;hudSyncTimerMs=0;studsCollected=0;kills=0;gatesFlipped=0;barrelsPopped=0;airstrikesUsed=0;bossesMelted=0;wavesCleared=0;gates=[];enemies=[];crates=[];barrels=[];projectiles=[];studs=[];particles=[];popups=[];rings=[];pendingChainExplosions=[];enemyBulletGeo=new Yn(.24,8,8);hpBarGeo=new Re(1.15,.12,.12);hpBgMat=new Sn({color:1448722});hpRedMat=new Sn({color:16732754});hpGoldMat=new Sn({color:16106776});baseCamPos=new F(0,8.9,17.4);baseCamLook=new F(0,.5,-14);camFollowX=0;aimGuideMesh;constructor(e,t,i){this.container=e,this.callbacks=t,this.currentSave=i,this.reducedMotion=i.settings.reducedMotion,this.scene=new hh,this.scene.background=new Ge(6071510),this.camera=new fn(72,390/844,.5,190),this.camera.position.copy(this.baseCamPos),this.camera.lookAt(this.baseCamLook),this.renderer=new lE({antialias:!0,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Gd,this.renderer.toneMapping=Sc,this.renderer.toneMappingExposure=1.12,this.renderer.domElement.style.width="100%",this.renderer.domElement.style.height="100%",this.renderer.domElement.style.display="block",this.renderer.domElement.style.touchAction="none",this.container.appendChild(this.renderer.domElement);const s=new Qs(this.renderer),r=s.fromScene(new uE,.04).texture;this.scene.environment=r,this.scene.environmentIntensity=.72,s.dispose(),this.palette=bE(),this.setupLighting(),this.squadGroup=new nt,this.squadGroup.position.set(0,0,wt),this.squadGroup.scale.setScalar(1.14),this.scene.add(this.squadGroup),this.aimGuideMesh=new K(new Di(.16,22),new Sn({color:10352014,transparent:!0,opacity:.34,depthWrite:!1})),this.aimGuideMesh.rotation.x=-Math.PI/2,this.aimGuideMesh.position.set(0,.045,-11.6),this.aimGuideMesh.visible=!1,this.squadGroup.add(this.aimGuideMesh),this.muzzleFlashMesh=new K(new Oc(.38,0),this.palette.muzzleFlash),this.muzzleFlashMesh.position.set(.24,.9,-.95),this.muzzleFlashMesh.visible=!1,this.squadGroup.add(this.muzzleFlashMesh),this.squadBadgeSprite=Fs("3","#e8ffcf","#15240d",44),this.squadBadgeSprite.position.set(0,2.28,-.15),this.squadBadgeSprite.scale.set(1.5,.58,1),this.squadGroup.add(this.squadBadgeSprite),this.loadBiome("carpet_beach"),this.handleResize(),this.setupInput(),this.enterAttractMode(i),this.renderer.setAnimationLoop(a=>this.tick(a))}setupLighting(){const e=new dx(16774876,2505506,.78);this.scene.add(e);const t=new pu(16773580,1.55);t.position.set(14,28,12),t.castShadow=!0,t.shadow.mapSize.width=2048,t.shadow.mapSize.height=2048,t.shadow.camera.near=4,t.shadow.camera.far=96,t.shadow.camera.left=-24,t.shadow.camera.right=24,t.shadow.camera.top=36,t.shadow.camera.bottom=-36,t.shadow.bias=-5e-4,t.shadow.normalBias=.025,this.scene.add(t);const i=new pu(10212607,.65);i.position.set(-14,14,-20),this.scene.add(i)}loadBiome(e){this.dioramaRoot&&this.scene.remove(this.dioramaRoot);const{root:t,scrollBands:i,fogColor:s}=PE(e,this.palette);this.dioramaRoot=t,this.scrollBands=i,this.scene.add(t),this.scene.background=yE(e),this.scene.fog=new Lc(s,68,145)}handleResize=()=>{const e=Math.max(1,this.container.clientWidth||window.innerWidth),t=Math.max(1,this.container.clientHeight||window.innerHeight);this.renderer.setSize(e,t,!1);const i=e/t;this.camera.fov=i<.7?74:i<1?64:50,this.camera.aspect=i,this.camera.updateProjectionMatrix()};setupInput(){window.addEventListener("resize",this.handleResize);const e=this.renderer.domElement;e.addEventListener("pointerdown",i=>{tt.unlock(),this.mode==="playing"&&(this.isDragging=!0,this.dragStartClientX=i.clientX,this.dragStartPlayerX=this.targetPlayerX,e.setPointerCapture?.(i.pointerId))}),e.addEventListener("pointermove",i=>{if(!this.isDragging||this.mode!=="playing")return;const s=Math.max(240,e.clientWidth),r=(i.clientX-this.dragStartClientX)/s;this.targetPlayerX=zt.clamp(this.dragStartPlayerX+r*(Mt*2.15),-Mt+.65,Mt-.65)});const t=()=>{this.isDragging=!1};e.addEventListener("pointerup",t),e.addEventListener("pointercancel",t),window.addEventListener("blur",t),window.addEventListener("keydown",i=>{this.keysDown.add(i.code),i.code==="Space"&&this.mode==="playing"&&this.triggerAirstrike()}),window.addEventListener("keyup",i=>{this.keysDown.delete(i.code)})}applySettings(e){this.currentSave=e,this.reducedMotion=e.settings.reducedMotion}enterAttractMode(e){this.currentSave=e,this.reducedMotion=e.settings.reducedMotion,this.mode="attract",this.clearEntities();const t=Bs(e.highestMissionUnlocked);this.loadBiome(t.biome);const i=ti(e);this.squadCount=Math.max(5,i.startingSquad),this.activeSpecialists=[...e.unlockedSpecialists],this.playerX=0,this.targetPlayerX=0,this.squadGroup.position.set(0,0,2.2),this.squadGroup.rotation.set(0,0,0),this.rebuildSquadFormation(),this.pushHud()}startMission(e,t){this.currentSave=t,this.reducedMotion=t.settings.reducedMotion,this.mission=Bs(e),this.clearEntities(),this.loadBiome(this.mission.biome);const i=ti(t);this.squadCount=i.startingSquad,this.maxSquadReached=this.squadCount,this.troopsLost=0,this.activeWeapon=t.equippedWeapon,this.activeSpecialists=[...t.unlockedSpecialists],this.playerX=0,this.targetPlayerX=0,this.squadGroup.position.set(0,0,wt),this.squadGroup.rotation.set(0,0,0),this.fireTimerMs=0,this.volleyCounter=0,this.sniperTimerMs=0,this.waveIndex=0,this.wavesCleared=0,this.waveTimerMs=450,this.bossSpawned=!1,this.boss=null,this.hitstopMs=0,this.victoryPending=!1,this.victoryTimerMs=0,this.killStreak=0,this.overdriveTimerMs=0,this.armorShieldAccum=0,this.swarmMilestoneHit=!1,this.airstrikeCharge=20,this.airstrikeActive=!1,this.studsCollected=0,this.kills=0,this.gatesFlipped=0,this.barrelsPopped=0,this.airstrikesUsed=0,this.bossesMelted=0,this.mode="playing",this.showBanner(this.mission.isEndless?"SARGE: ENDLESS TOYBOX — HOLD THE LINE!":`SARGE: ${this.mission.title.toUpperCase()} — ROLL OUT!`,1700),this.rebuildSquadFormation(),this.pushHud()}setPaused(e){this.mode==="ended"||this.mode==="attract"||(this.mode=e?"paused":"playing",this.pushHud())}triggerAirstrike(){this.mode!=="playing"||this.airstrikeCharge<100||this.airstrikeActive||(this.airstrikeCharge=0,this.airstrikeActive=!0,this.airstrikesUsed++,tt.playAirstrike(),this.showBanner("SARGE: AIRSTRIKE INBOUND!",1200),this.airstrikePlane=RE(this.palette),this.airstrikePlane.position.set(0,5.2,16),this.scene.add(this.airstrikePlane),this.airstrikeProgress=0,this.airstrikeBombsDropped=0,this.pushHud())}clearEntities(){this.gates.forEach(e=>this.scene.remove(e.group)),this.gates=[],this.enemies.forEach(e=>this.scene.remove(e.group)),this.enemies=[],this.crates.forEach(e=>this.scene.remove(e.group)),this.crates=[],this.barrels.forEach(e=>this.scene.remove(e.group)),this.barrels=[],this.projectiles.forEach(e=>this.scene.remove(e.mesh)),this.projectiles=[],this.studs.forEach(e=>this.scene.remove(e.group)),this.studs=[],this.particles.forEach(e=>this.scene.remove(e.mesh)),this.particles=[],this.popups.forEach(e=>this.scene.remove(e.sprite)),this.popups=[],this.rings.forEach(e=>this.scene.remove(e.mesh)),this.rings=[],this.pendingChainExplosions=[],this.airstrikePlane&&(this.scene.remove(this.airstrikePlane),this.airstrikePlane=null),this.boss&&(this.boss.telegraphMesh&&this.scene.remove(this.boss.telegraphMesh),this.scene.remove(this.boss.group),this.boss=null)}rebuildSquadFormation(){this.troopModels.forEach(s=>this.squadGroup.remove(s)),this.troopModels=[];const e=Math.min(LE,Math.max(0,this.squadCount));if(Bu(this.squadBadgeSprite,`${this.squadCount}`,"#e8ffcf","#15240d",44),e===0)return;const t=ku(this.palette,"sarge");t.position.set(0,0,-.55),t.userData.baseX=0,t.userData.baseZ=-.55,t.userData.row=0,this.squadGroup.add(t),this.troopModels.push(t);const i=[];this.activeSpecialists.includes("medic")&&i.push("medic"),this.activeSpecialists.includes("demo")&&i.push("demo"),this.activeSpecialists.includes("sniper")&&i.push("sniper");for(let s=1;s<e;s++){const r=Math.floor((Math.sqrt(1+8*s)-1)/2),a=r*(r+1)/2,c=(s-a-r/2)*.78,l=.25+r*.68,u=s<=i.length?i[s-1]:"rifleman",h=ku(this.palette,u);h.position.set(c,0,l),h.userData.baseX=c,h.userData.baseZ=l,h.userData.row=r,this.squadGroup.add(h),this.troopModels.push(h)}!this.swarmMilestoneHit&&this.mode==="playing"&&this.squadCount>=25&&(this.swarmMilestoneHit=!0,this.showBanner("SARGE: 25+ SWARM — UNSTOPPABLE!",1500))}showBanner(e,t){this.bannerText=e,this.bannerTimerMs=t,this.pushHud()}bumpStreak(e=1){if(this.killStreak+=e,this.killStreak>0&&this.killStreak%12===0){const t=this.overdriveTimerMs>0;this.overdriveTimerMs=4800,t||(this.showBanner("SARGE: PLASTIC OVERDRIVE! (+35% ROF)",1600),tt.playGateFlip())}}triggerShake(e,t){this.reducedMotion||(this.shakeTimerMs=Math.max(this.shakeTimerMs,e),this.shakeIntensity=Math.max(this.shakeIntensity,t))}tick(e){const t=this.lastTimeMs===0?16.6:e-this.lastTimeMs;this.lastTimeMs=e;const i=Math.min(Math.max(t,1),50),s=i/1e3;this.mode!=="paused"&&this.mode!=="ended"&&(this.hitstopMs>0?this.hitstopMs-=i:this.stepSimulation(s,i));const r=this.mode==="playing"?this.playerX*.42:0;if(this.camFollowX+=(r-this.camFollowX)*Math.min(1,s*8),this.mode==="attract"&&!this.reducedMotion){const a=Math.sin(this.marchPhase*.16);this.camera.position.set(a*1.35,this.baseCamPos.y-.8,this.baseCamPos.z-1.6+Math.cos(this.marchPhase*.16)*.6),this.camera.lookAt(a*.35,1,.5)}else if(this.shakeTimerMs>0){this.shakeTimerMs-=i;const a=(Math.random()-.5)*this.shakeIntensity,o=(Math.random()-.5)*this.shakeIntensity;this.camera.position.set(this.camFollowX+a,this.baseCamPos.y+o,this.baseCamPos.z),this.camera.lookAt(this.camFollowX*.55,this.baseCamLook.y,this.baseCamLook.z)}else this.camera.position.set(this.camFollowX,this.baseCamPos.y,this.baseCamPos.z),this.camera.lookAt(this.camFollowX*.55,this.baseCamLook.y,this.baseCamLook.z);this.aimGuideMesh.visible=this.mode==="playing",this.renderer.render(this.scene,this.camera)}stepSimulation(e,t){const i=this.overdriveTimerMs>0?1.18:1,s=(this.mode==="attract"?4.4:7.2*this.mission.enemySpeedScale)*i;this.scrollOffset=(this.scrollOffset+s*e)%3.8;for(let u=0;u<this.scrollBands.length;u+=2){const h=-98+u/2*3.8;this.scrollBands[u].position.z=h+this.scrollOffset,this.scrollBands[u+1].position.z=h+1.9+this.scrollOffset}if(this.marchPhase+=e*(this.overdriveTimerMs>0?15.5:12.2),this.squadGroup.position.y=0,this.mode==="attract"){const u=this.playerX;this.playerX=Math.sin(this.marchPhase*.14)*2.4;const h=(this.playerX-u)/Math.max(.008,e);this.squadGroup.position.x=this.playerX,this.animateSquadTroopers(e,h,0);return}if(this.victoryPending&&(this.victoryTimerMs-=t,this.victoryTimerMs<=0)){this.finishRun(!0);return}this.overdriveTimerMs>0&&(this.overdriveTimerMs=Math.max(0,this.overdriveTimerMs-t)),this.bannerTimerMs>0&&(this.bannerTimerMs-=t,this.bannerTimerMs<=0&&(this.bannerText=null,this.pushHud())),this.muzzleTimer>0&&(this.muzzleTimer-=t,this.muzzleTimer<=0&&(this.muzzleFlashMesh.visible=!1));let r=0;(this.keysDown.has("ArrowLeft")||this.keysDown.has("KeyA"))&&(r-=1),(this.keysDown.has("ArrowRight")||this.keysDown.has("KeyD"))&&(r+=1),r!==0&&(this.targetPlayerX=zt.clamp(this.targetPlayerX+r*11.2*e,-Mt+.65,Mt-.65));const a=this.playerX;this.playerX=zt.lerp(this.playerX,this.targetPlayerX,Math.min(1,e*18)),this.squadGroup.position.x=this.playerX;const o=(this.playerX-a)/Math.max(.008,e);if(this.reducedMotion)this.squadGroup.rotation.z=0;else{const u=zt.clamp(-o*.016,-.14,.14);this.squadGroup.rotation.z=zt.lerp(this.squadGroup.rotation.z,u,Math.min(1,e*12))}const c=this.muzzleTimer>0?Math.min(1,this.muzzleTimer/55):0;this.animateSquadTroopers(e,o,c),this.victoryPending||(this.updateAutoFire(t),this.updateWaveDirector(t)),this.updateAirstrike(e),this.updatePendingChains(t);const l=5.4*this.mission.enemySpeedScale;this.updateGates(e,l),this.updateCrates(e,l*.92),this.updateBarrels(e,l*.92),this.updateEnemies(e,t),this.updateBoss(e,t),this.updateProjectiles(e),this.updateStuds(e),this.updateEffects(e),this.hudSyncTimerMs+=t,this.hudSyncTimerMs>=100&&(this.hudSyncTimerMs=0,this.pushHud())}updateAirstrike(e){if(!this.airstrikePlane)return;this.airstrikeProgress+=e*.95,this.airstrikePlane.position.z=zt.lerp(16,-28,this.airstrikeProgress);const t=this.airstrikePlane.getObjectByName("propeller");t&&(t.rotation.z+=e*32);const i=[.16,.3,.44,.58,.72],s=ti(this.currentSave);for(;this.airstrikeBombsDropped<i.length&&this.airstrikeProgress>=i[this.airstrikeBombsDropped];){const r=this.airstrikeBombsDropped++,a=(r%3-1)*2.8,o=zt.lerp(3,-15,r/4);this.createExplosion(a,o,4.6,s.airstrikeDamage)}this.airstrikeProgress>=1.15&&(this.scene.remove(this.airstrikePlane),this.airstrikePlane=null,this.airstrikeActive=!1)}updatePendingChains(e){for(let t=this.pendingChainExplosions.length-1;t>=0;t--){const i=this.pendingChainExplosions[t];i.delayMs-=e,i.delayMs<=0&&(this.pendingChainExplosions.splice(t,1),this.createExplosion(i.x,i.z,i.radius,i.damage))}}updateAutoFire(e){if(this.squadCount<=0)return;const t=ti(this.currentSave),i=kr[this.activeWeapon],s=this.overdriveTimerMs>0?1.35:1,r=i.fireIntervalMs/(t.fireRateMultiplier*s);if(this.fireTimerMs+=e,this.fireTimerMs>=r){this.fireTimerMs-=r,this.volleyCounter++,this.reducedMotion||(this.muzzleFlashMesh.visible=!0,this.muzzleFlashMesh.rotation.z=Math.random()*Math.PI,this.muzzleFlashMesh.scale.setScalar(this.overdriveTimerMs>0?1.35:.95),this.muzzleTimer=55);const a=Math.min(6,1+Math.floor(Math.sqrt(this.squadCount)*.85)),o=1+Math.pow(Math.max(0,this.squadCount-1),.74)*.22,c=i.damage*t.damageMultiplier*o/a,{geo:l,mat:u}=Gu(this.activeWeapon,this.palette),h=i.projectileSpeed*.044;for(let d=0;d<a;d++){const f=a===1?0:(d/(a-1)-.5)*Math.min(3.1,.8+this.squadCount*.06);for(let g=0;g<i.projectilesPerVolley;g++){const v=zt.degToRad(i.projectilesPerVolley>1?(g/(i.projectilesPerVolley-1)-.5)*i.spreadDeg:(Math.random()-.5)*i.spreadDeg);this.spawnProjectile({x:this.playerX+f,z:wt-1,vx:Math.sin(v)*h,vz:-Math.cos(v)*h,damage:c/i.projectilesPerVolley,splashRadius:i.splashRadius*.042,pierce:i.pierce,geo:l,mat:u,isEnemy:!1})}}if(this.activeSpecialists.includes("demo")&&this.volleyCounter%5===0){const d=Gu("bazooka",this.palette);this.spawnProjectile({x:this.playerX+.75,z:wt-1,vx:0,vz:-24,damage:36*t.damageMultiplier,splashRadius:2.8,pierce:1,geo:d.geo,mat:d.mat,isEnemy:!1})}tt.playShot(this.activeWeapon)}this.activeSpecialists.includes("sniper")&&(this.sniperTimerMs+=e,this.sniperTimerMs>=1100&&(this.sniperTimerMs=0,this.spawnProjectile({x:this.playerX-.75,z:wt-1,vx:0,vz:-36,damage:42*t.damageMultiplier,splashRadius:0,pierce:4,geo:new Re(.14,.14,1.15),mat:this.palette.bulletPlayer,isEnemy:!1})))}spawnProjectile(e){const t=new K(e.geo,e.mat);t.position.set(e.x,.85,e.z),e.splashRadius>0&&(t.rotation.x=Math.PI/2),this.scene.add(t),this.projectiles.push({mesh:t,vx:e.vx,vz:e.vz,damage:e.damage,splashRadius:e.splashRadius,pierceLeft:e.pierce,hitIds:new Set,isEnemy:e.isEnemy})}updateWaveDirector(e){if(this.bossSpawned||(this.waveIndex>0&&this.waveTimerMs>850&&this.enemies.length===0&&this.gates.length===0&&this.crates.length===0&&(this.waveTimerMs=850),this.waveTimerMs-=e,this.waveTimerMs>0))return;if(!this.mission.isEndless&&this.waveIndex>=this.mission.waveCount){this.enemies.length===0&&this.gates.length===0&&this.spawnBoss();return}if(this.mission.isEndless&&this.waveIndex>0&&this.waveIndex%5===0){if(this.enemies.length===0&&this.gates.length===0){this.spawnBoss();return}this.waveTimerMs=600;return}const t=gE(this.mission,this.waveIndex,this.currentSave.unlockedWeapons),i=this.nextRowId++;for(const s of t.gates)this.spawnGate(s,i,Ti);for(const s of t.enemies){const r=(s.xNorm-.5)*(Mt*1.75),a=Ti-5.2+s.yOffset*.04;this.spawnEnemy(s.kind,r,a,s.hp)}if(t.crate){const s=(t.crate.xNorm-.5)*(Mt*1.65);this.spawnCrate(s,Ti-2.6,t.crate.hp,t.crate.weaponId)}for(const s of t.barrels){const r=(s.xNorm-.5)*(Mt*1.65);this.spawnBarrel(r,Ti-5.8+s.yOffset*.04,s.hp)}this.waveIndex>0&&this.activeSpecialists.includes("medic")&&this.squadCount>0&&this.changeSquadCount(2,"+2 DOC!","#80e27e"),this.waveIndex++,this.wavesCleared=Math.max(this.wavesCleared,this.waveIndex-1),this.waveTimerMs=Hn(this.currentSave.settings.difficulty).waveIntervalMs,this.pushHud()}spawnGate(e,t,i){const s=Mt-.25,r=e.lane==="left"?-Mt/2:Mt/2,a=Ri(e),o=new nt;o.position.set(r,0,i);const c=new Re(.38,2.35,.45),l=new K(c,this.palette.steel);l.position.set(-s/2+.19,1.17,0),l.castShadow=!0;const u=l.clone();u.position.x=s/2-.19;const h=new K(new Re(s,.26,.42),this.palette.brass);h.position.set(0,2.32,0),h.castShadow=!0;const d=new K(new Re(s-.42,2.05,.16),a?this.palette.blueGlow:this.palette.redGlow);d.position.set(0,1.1,0);const f=new K(new Re(s-.5,.18,.28),this.palette.goldStud);f.position.set(0,.14,.14),f.scale.x=.04;const g=Fs(eo(e),"#ffffff",null,58);if(g.position.set(0,1.35,.22),g.scale.set(3.2,1.2,1),o.add(l,u,h,d,f,g),e.hintLabel){const v=Fs(e.hintLabel,"#ffeb3b","#1b2814",24);v.position.set(0,2.95,0),v.scale.set(3.4,.78,1),o.add(v)}this.scene.add(o),this.gates.push({spec:{...e},rowId:t,x:r,z:i,width:s,consumed:!1,group:o,glass:d,progressBar:f,labelSprite:g,popTimer:0})}refreshGateVisual(e,t){const i=Ri(e.spec);e.glass.material=i?this.palette.blueGlow:this.palette.redGlow,Bu(e.labelSprite,eo(e.spec),"#ffffff",null,58);const s=Math.max(.04,Math.min(1,e.spec.shotProgress/e.spec.shotsPerIncrement));e.progressBar.scale.x=s,t&&!this.reducedMotion&&(e.popTimer=.12)}spawnEnemy(e,t,i,s){const r=Hn(this.currentSave.settings.difficulty),a=Math.max(10,Math.round(s*r.enemyHpMult)),o=EE(this.palette,e);o.position.set(t,0,i);const c=new K(this.hpBarGeo,this.hpBgMat);c.position.set(0,1.85,0);const l=new K(this.hpBarGeo,this.hpRedMat);l.position.set(0,1.85,.02),o.add(c,l),this.scene.add(o);const u=e==="tan_heavy"?3.5:e==="tan_shield"?3.9:4.5;this.enemies.push({kind:e,group:o,hpBarFill:l,hp:a,maxHp:a,speed:u*this.mission.enemySpeedScale*r.enemySpeedMult,shootTimer:(1400+Math.random()*1200)*r.enemyFireCooldownMult,flashTimer:0})}spawnCrate(e,t,i,s){const r=kr[s],a=TE(this.palette,r.shortName);a.position.set(e,0,t);const o=new K(this.hpBarGeo,this.hpBgMat);o.position.set(0,1.25,.65);const c=new K(this.hpBarGeo,this.hpGoldMat);c.position.set(0,1.25,.68),a.add(o,c),this.scene.add(a),this.crates.push({weaponId:s,group:a,hpBarFill:c,hp:i,maxHp:i})}spawnBarrel(e,t,i){const s=wE(this.palette);s.position.set(e,0,t),this.scene.add(s),this.barrels.push({group:s,hp:i,maxHp:i})}spawnBoss(){this.bossSpawned=!0;const e=Hn(this.currentSave.settings.difficulty),t=["boss_turret","boss_bulldozer","boss_toaster","boss_megatank"],i=this.mission.isEndless?t[Math.floor(this.waveIndex/5)%t.length]:this.mission.bossType,s=this.mission.isEndless?Math.round(900*(1+this.waveIndex*.28)):this.mission.bossHp,r=Math.round(s*e.bossHpMult),a=CE(this.palette,i);a.position.set(0,0,Ti-3),this.scene.add(a),this.boss={bossType:i,group:a,name:this.mission.isEndless?`WAVE ${this.waveIndex} BOSS`:this.mission.bossName,hp:r,maxHp:r,targetZ:-9.8,vx:3.1*this.mission.enemySpeedScale*e.enemySpeedMult,shootCooldown:Math.round(1350*e.enemyFireCooldownMult),specialCooldown:Math.round(3400*e.enemyFireCooldownMult),enraged:!1,chargeState:"idle",chargeTimerMs:0,flashTimer:0};const o={boss_turret:`SARGE: ${this.boss.name} — DODGE THE SALVO!`,boss_bulldozer:`SARGE: WATCH OUT — ${this.boss.name} CHARGES!`,boss_toaster:`SARGE: POP ${this.boss.name}'S OWN BARRELS!`,boss_megatank:`SARGE: ${this.boss.name} — ALL HANDS FIRE!`};this.showBanner(o[i],2200),tt.playExplosion(),this.pushHud()}updateGates(e,t){for(let i=this.gates.length-1;i>=0;i--){const s=this.gates[i];if(s.z+=t*e,s.group.position.z=s.z,s.popTimer>0){s.popTimer=Math.max(0,s.popTimer-e);const r=1+Math.sin(s.popTimer/.12*Math.PI)*.14;s.group.scale.set(r,r,1)}else s.group.scale.set(1,1,1);if(!s.consumed&&Math.abs(s.z-wt)<1.35&&Math.abs(this.playerX-s.x)<s.width*.54){s.consumed=!0;for(const l of this.gates)l.rowId===s.rowId&&(l.consumed=!0,l.group.visible=!1);const r=Ri(s.spec),a=this.squadCount,o=dE(a,s.spec),c=o-a;if(this.squadCount=o,this.maxSquadReached=Math.max(this.maxSquadReached,this.squadCount),c<0&&(this.troopsLost+=Math.abs(c)),tt.playGatePass(r),this.addAirstrikeCharge(r?8:3),this.spawnPopup(this.playerX,2.2,wt,eo(s.spec),r?"#80ff72":"#ff6b6b"),this.rebuildSquadFormation(),this.pushHud(),this.squadCount<=0){this.finishRun(!1);return}}s.z>is&&(this.scene.remove(s.group),this.gates.splice(i,1))}}updateCrates(e,t){for(let i=this.crates.length-1;i>=0;i--){const s=this.crates[i];s.group.position.z+=t*e,s.group.position.z>is&&(this.scene.remove(s.group),this.crates.splice(i,1))}}updateBarrels(e,t){for(let i=this.barrels.length-1;i>=0;i--){const s=this.barrels[i];s.group.position.z+=t*e,s.group.position.z>is&&(this.scene.remove(s.group),this.barrels.splice(i,1))}}animateSquadTroopers(e,t,i){const s=zt.clamp(-t*.032,-.26,.26),r=zt.clamp(-t*.028,-.28,.28);for(let a=0;a<this.troopModels.length;a++){const o=this.troopModels[a],c=o.userData.baseX??0,l=o.userData.row??0;if(!this.reducedMotion&&l>0){const u=zt.clamp(-t*.045*Math.min(l,4),-.65,.65);o.position.x=zt.lerp(o.position.x,c+u,Math.min(1,e*9))}else o.position.x=c;o.rotation.y=this.reducedMotion?0:zt.lerp(o.rotation.y,r,Math.min(1,e*10)),zu(o,this.marchPhase,{strideAmp:.72,bankLean:s,recoil:i,forwardLean:.14,reducedMotion:this.reducedMotion})}}updateEnemies(e,t){for(let i=this.enemies.length-1;i>=0;i--){const s=this.enemies[i];s.group.position.z+=s.speed*e;let r=0;if(s.group.position.z>Ti+2.5&&s.group.position.z<wt+.5){const h=this.playerX-s.group.position.x,d=Math.max(1.2,wt-s.group.position.z),f=s.group.position.z>wt-11?1.45:1,g=s.kind==="tan_grunt"?1.85:s.kind==="tan_shield"?1.25:.92,v=Math.sign(h)*Math.min(Math.abs(h),g*f*e),p=zt.clamp(s.group.position.x+v,-Mt+.55,Mt-.55);r=(p-s.group.position.x)/Math.max(.008,e),s.group.position.x=p;const m=zt.clamp(Math.atan2(h,d)*.75,-.58,.58);s.group.rotation.y=zt.lerp(s.group.rotation.y,m,Math.min(1,e*7))}let a=0;s.flashTimer>0&&(s.flashTimer-=t,a=Math.max(0,Math.min(1,s.flashTimer/110)),s.group.scale.y=s.flashTimer>0?1.12:1);const o=s.kind==="tan_grunt"?1.28:s.kind==="tan_shield"?.96:.82,c=s.kind==="tan_grunt"?.78:s.kind==="tan_shield"?.56:.48;zu(s.group,this.marchPhase*o,{strideAmp:c,bankLean:zt.clamp(r*.04,-.22,.22),flinch:a,forwardLean:s.kind==="tan_grunt"?.16:.1,reducedMotion:this.reducedMotion});const l=Hn(this.currentSave.settings.difficulty);if((s.kind==="tan_heavy"||s.kind==="tan_shield"&&l.shieldCanShoot)&&s.group.position.z>-16&&s.group.position.z<wt-3.6&&(s.shootTimer-=t,s.shootTimer<=0)){const h=s.kind==="tan_heavy"?2100:2800;s.shootTimer=h*l.enemyFireCooldownMult,this.spawnProjectile({x:s.group.position.x,z:s.group.position.z+.8,vx:0,vz:11.8*Math.max(1,l.enemySpeedMult*.92),damage:l.enemyBulletDamage,splashRadius:0,pierce:1,geo:this.enemyBulletGeo,mat:this.palette.bulletEnemy,isEnemy:!0})}if(Math.abs(s.group.position.z-wt)<1.35&&Math.abs(s.group.position.x-this.playerX)<1.45){const h=s.kind==="tan_heavy"?l.heavyCollisionDamage:l.collisionDamage;if(this.destroyEnemy(i,!1),this.damageSquad(h),this.squadCount<=0)return;continue}s.group.position.z>is&&this.destroyEnemy(i,!1)}}destroyEnemy(e,t){const i=this.enemies[e],s=i.group.position.x,r=i.group.position.z;if(this.scene.remove(i.group),this.enemies.splice(e,1),t){this.kills++,this.bumpStreak(1),this.addAirstrikeCharge(4.5),tt.playPlasticPop(),this.spawnPlasticBurst(s,r,this.palette.tanPlastic,6);const a=i.kind==="tan_heavy"?3:i.kind==="tan_shield"?2:1;for(let o=0;o<a;o++)this.spawnStud(s+(Math.random()-.5)*.9,r+(Math.random()-.5)*.9,4)}}updateBoss(e,t){if(!this.boss)return;const i=this.boss;if(i.flashTimer>0&&(i.flashTimer-=t,i.group.scale.setScalar(i.flashTimer>0?1.05:1)),!i.enraged&&i.hp<=i.maxHp*.5&&(i.enraged=!0,i.vx*=1.32,this.showBanner(`SARGE: ${i.name} ENRAGED!`,1500),tt.playExplosion(),this.triggerShake(160,.55)),i.group.position.z<i.targetZ&&i.chargeState==="idle"){i.group.position.z=Math.min(i.targetZ,i.group.position.z+5.2*e);return}if(i.bossType==="boss_bulldozer"&&i.chargeState!=="idle"){if(i.chargeTimerMs-=t,i.chargeState==="telegraph"){if(i.telegraphMesh){const s=i.telegraphMesh.material;s.opacity=.25+Math.abs(Math.sin(i.chargeTimerMs*.02))*.3}i.chargeTimerMs<=0&&(i.telegraphMesh&&(this.scene.remove(i.telegraphMesh),i.telegraphMesh=void 0),i.chargeState="charging",tt.playExplosion());return}if(i.chargeState==="charging"){if(i.group.position.z+=(i.enraged?18.5:15.5)*e,Math.abs(i.group.position.z-wt)<2&&Math.abs(i.group.position.x-this.playerX)<2.2){const s=Hn(this.currentSave.settings.difficulty);if(this.damageSquad(s.bossRamDamage),i.chargeState="returning",this.squadCount<=0)return}else i.group.position.z>=wt+1.2&&(i.chargeState="returning");return}if(i.chargeState==="returning"){if(i.group.position.z-=10.5*e,i.group.position.z<=i.targetZ){i.group.position.z=i.targetZ,i.chargeState="idle";const s=Hn(this.currentSave.settings.difficulty);i.specialCooldown=Math.round((i.enraged?3400:4400)*s.enemyFireCooldownMult)}return}}if(i.group.position.x+=i.vx*e,i.group.position.x<-Mt+1.9?(i.group.position.x=-Mt+1.9,i.vx=Math.abs(i.vx)):i.group.position.x>Mt-1.9&&(i.group.position.x=Mt-1.9,i.vx=-Math.abs(i.vx)),i.shootCooldown-=t,i.shootCooldown<=0){const s=Hn(this.currentSave.settings.difficulty),r=Math.max(880,1700-this.mission.id*42)*s.enemyFireCooldownMult;i.shootCooldown=i.enraged?r*.78:r;let a;i.bossType==="boss_megatank"?a=i.enraged?[-2.4,-1.2,0,1.2,2.4]:[-1.8,0,1.8]:i.bossType==="boss_turret"&&i.enraged?a=[-1.7,0,1.7]:a=[-1.2,1.2];for(const o of a)this.spawnProjectile({x:i.group.position.x+o*.65,z:i.group.position.z+2,vx:o*1.15,vz:(i.enraged?13:11.4)*Math.max(1,s.enemySpeedMult*.92),damage:s.enemyBulletDamage,splashRadius:0,pierce:1,geo:this.enemyBulletGeo,mat:this.palette.bulletEnemy,isEnemy:!0})}if(i.specialCooldown-=t,i.specialCooldown<=0)if(i.bossType==="boss_bulldozer"){i.chargeState="telegraph",i.chargeTimerMs=680;const s=wt-i.group.position.z+2,r=new K(new Di(3.8,s),new Sn({color:16717636,transparent:!0,opacity:.32}));r.rotation.x=-Math.PI/2,r.position.set(i.group.position.x,.06,(i.group.position.z+wt)/2),this.scene.add(r),i.telegraphMesh=r}else if(i.bossType==="boss_toaster"){i.specialCooldown=i.enraged?3200:4200;const s=zt.clamp(i.group.position.x+(Math.random()-.5)*2.4,-Mt+1.2,Mt-1.2);this.spawnBarrel(s,i.group.position.z+2.2,28);const r=Math.max(18,Math.round(i.maxHp*.025));this.spawnEnemy("tan_grunt",Math.max(-Mt+1,i.group.position.x-2.1),i.group.position.z+1.8,r),this.spawnEnemy("tan_grunt",Math.min(Mt-1,i.group.position.x+2.1),i.group.position.z+1.8,r)}else if(i.bossType==="boss_megatank"){i.specialCooldown=5200;const s=this.nextRowId++;this.spawnGate({id:`boss-gate-${s}-L`,lane:"left",op:"add",value:-2,shotProgress:0,shotsPerIncrement:3,maxValue:10},s,i.group.position.z+2.8),this.spawnGate({id:`boss-gate-${s}-R`,lane:"right",op:"add",value:3,shotProgress:0,shotsPerIncrement:4,maxValue:12},s,i.group.position.z+2.8)}else i.specialCooldown=4500}updateProjectiles(e){for(let t=this.projectiles.length-1;t>=0;t--){const i=this.projectiles[t];if(i.mesh.position.x+=i.vx*e,i.mesh.position.z+=i.vz*e,i.mesh.position.z<Ti-8||i.mesh.position.z>is+2||Math.abs(i.mesh.position.x)>Mt+3){this.scene.remove(i.mesh),this.projectiles.splice(t,1);continue}if(i.isEnemy){if(Math.abs(i.mesh.position.x-this.playerX)<1.3&&Math.abs(i.mesh.position.z-wt)<1.15&&(this.scene.remove(i.mesh),this.projectiles.splice(t,1),this.damageSquad(Math.max(1,Math.round(i.damage))),this.squadCount<=0))return;continue}let s=!1;for(const r of this.gates)if(!(r.consumed||i.hitIds.has(r))&&Math.abs(i.mesh.position.x-r.x)<r.width*.5&&Math.abs(i.mesh.position.z-r.z)<.85){i.hitIds.add(r);const{incremented:a,flippedToPositive:o}=fE(r.spec,1);if(this.refreshGateVisual(r,a),o?(this.gatesFlipped++,this.bumpStreak(2),this.addAirstrikeCharge(7),tt.playGateFlip(),this.spawnPopup(r.x,2.8,r.z,"FLIPPED!","#80ff72"),this.gatesFlipped===1&&this.showBanner("SARGE: GATE FLIPPED — MOVE IN!",1200)):a&&tt.playGateTick(r.spec.value),i.pierceLeft--,i.pierceLeft<=0){s=!0;break}}if(!s)for(let r=this.crates.length-1;r>=0;r--){const a=this.crates[r];if(!i.hitIds.has(a)&&Math.abs(i.mesh.position.x-a.group.position.x)<1.05&&Math.abs(i.mesh.position.z-a.group.position.z)<1.05){if(i.hitIds.add(a),a.hp-=i.damage,a.hpBarFill.scale.x=Math.max(.01,a.hp/a.maxHp),a.hp<=0){const o=kr[a.weaponId];this.activeWeapon=a.weaponId,tt.playCrateOpen(),this.spawnPlasticBurst(a.group.position.x,a.group.position.z,this.palette.woodCrate,8),this.spawnPopup(a.group.position.x,2.2,a.group.position.z,`${o.shortName}!`,"#ffeb3b"),this.scene.remove(a.group),this.crates.splice(r,1),this.pushHud()}if(i.pierceLeft--,i.pierceLeft<=0){s=!0;break}}}if(!s)for(let r=this.barrels.length-1;r>=0;r--){const a=this.barrels[r];if(!i.hitIds.has(a)&&Math.abs(i.mesh.position.x-a.group.position.x)<.95&&Math.abs(i.mesh.position.z-a.group.position.z)<.95){if(i.hitIds.add(a),a.hp-=i.damage,a.hp<=0){const o=a.group.position.x,c=a.group.position.z;this.scene.remove(a.group),this.barrels.splice(r,1),this.barrelsPopped++,this.createExplosion(o,c,4.4,110)}if(i.pierceLeft--,i.pierceLeft<=0){s=!0;break}}}if(!s)for(let r=this.enemies.length-1;r>=0;r--){const a=this.enemies[r];if(!i.hitIds.has(a)&&Math.abs(i.mesh.position.x-a.group.position.x)<.95&&Math.abs(i.mesh.position.z-a.group.position.z)<.95){if(i.hitIds.add(a),i.splashRadius>0){this.createExplosion(i.mesh.position.x,i.mesh.position.z,i.splashRadius,i.damage),s=!0;break}else if(a.hp-=i.damage,a.hpBarFill.scale.x=Math.max(.01,a.hp/a.maxHp),a.flashTimer=60,this.reducedMotion||(a.group.position.z-=.18),a.hp<=0&&this.destroyEnemy(r,!0),i.pierceLeft--,i.pierceLeft<=0){s=!0;break}}}if(!s&&this.boss&&!i.hitIds.has(this.boss)){const r=this.boss;Math.abs(i.mesh.position.x-r.group.position.x)<2.25&&Math.abs(i.mesh.position.z-r.group.position.z)<2.2&&(i.hitIds.add(r),r.hp-=i.damage,r.flashTimer=50,i.splashRadius>0&&this.spawnPlasticBurst(i.mesh.position.x,i.mesh.position.z,this.palette.goldStud,5),r.hp<=0&&this.handleBossDefeated(),s=!0)}s&&(this.scene.remove(i.mesh),this.projectiles.splice(t,1))}}handleBossDefeated(){if(!this.boss)return;const e=this.boss.group.position.x,t=this.boss.group.position.z;this.boss.telegraphMesh&&this.scene.remove(this.boss.telegraphMesh),this.scene.remove(this.boss.group),this.boss=null,this.bossesMelted++,tt.playExplosion(),this.reducedMotion||(this.hitstopMs=140,this.triggerShake(260,.85)),this.spawnPlasticBurst(e,t,this.palette.tanPlastic,18),this.spawnPlasticBurst(e,t,this.palette.goldStud,10);for(let i=0;i<14;i++)this.spawnStud(e+(Math.random()-.5)*2.8,t+(Math.random()-.5)*2.2,6);this.mission.isEndless?(this.bossSpawned=!1,this.waveIndex++,this.wavesCleared=this.waveIndex,this.waveTimerMs=2200,this.showBanner("SARGE: BOSS MELTED! +BONUS STUDS!",1600),this.pushHud()):(this.victoryPending=!0,this.victoryTimerMs=1350,this.wavesCleared=this.mission.waveCount,this.showBanner("SARGE: VICTORY! TAN BOSS MELTED!",1500))}createExplosion(e,t,i,s){tt.playExplosion(),this.triggerShake(120,.45);const r=new K(new Yn(.5,12,10),new Sn({color:16748288,transparent:!0,opacity:.78}));r.position.set(e,.7,t),this.scene.add(r),this.rings.push({mesh:r,maxRadius:i*.72,life:0,maxLife:.28}),this.spawnPlasticBurst(e,t,this.palette.redHazard,7);for(let a=this.barrels.length-1;a>=0;a--){const o=this.barrels[a];if(Math.hypot(e-o.group.position.x,t-o.group.position.z)<=i){const l=o.group.position.x,u=o.group.position.z;this.scene.remove(o.group),this.barrels.splice(a,1),this.barrelsPopped++,this.pendingChainExplosions.push({delayMs:80,x:l,z:u,radius:4.4,damage:110})}}for(let a=this.enemies.length-1;a>=0;a--){const o=this.enemies[a];Math.hypot(e-o.group.position.x,t-o.group.position.z)<=i&&(o.hp-=s,o.hpBarFill.scale.x=Math.max(.01,o.hp/o.maxHp),o.hp<=0&&this.destroyEnemy(a,!0))}this.boss&&Math.hypot(e-this.boss.group.position.x,t-this.boss.group.position.z)<=i+2&&(this.boss.hp-=s,this.boss.flashTimer=60,this.boss.hp<=0&&this.handleBossDefeated())}spawnStud(e,t,i){const s=ti(this.currentSave),r=this.overdriveTimerMs>0?1.5:1,a=AE(this.palette);a.position.set(e,.65,t),this.scene.add(a),this.studs.push({group:a,vx:(Math.random()-.5)*3.6,vy:4.2+Math.random()*2.2,vz:(Math.random()-.5)*2.4,value:Math.max(1,Math.round(i*s.studValueMultiplier*r)),age:0})}updateStuds(e){const i=ti(this.currentSave).studMagnetRadius*.042;for(let s=this.studs.length-1;s>=0;s--){const r=this.studs[s];r.age+=e,r.group.rotation.y+=e*6,r.vy-=14*e,r.group.position.x+=r.vx*e,r.group.position.y=Math.max(.35,r.group.position.y+r.vy*e),r.group.position.y<=.35&&r.vy<0&&(r.vy=-r.vy*.35),r.group.position.z+=r.vz*e;const a=this.playerX-r.group.position.x,o=wt-r.group.position.z,c=Math.hypot(a,o);if(c<i||r.age>.55||this.victoryPending){const l=this.victoryPending?26:r.age>.55?20:15;r.group.position.x+=a/Math.max(.01,c)*l*e,r.group.position.z+=o/Math.max(.01,c)*l*e}if(c<1.25){const l=Hn(this.currentSave.settings.difficulty);this.studsCollected+=Math.max(1,Math.round(r.value*l.studRewardMult)),tt.playStudCollect(),this.scene.remove(r.group),this.studs.splice(s,1);continue}r.group.position.z>is&&(this.scene.remove(r.group),this.studs.splice(s,1))}}damageSquad(e){const i=ti(this.currentSave).armorSaveChance+(this.activeSpecialists.includes("medic")?.12:0),{actualLoss:s,nextAccum:r}=hE(e,i,this.armorShieldAccum);if(this.armorShieldAccum=r,s===0){this.spawnPopup(this.playerX,2.1,wt,"PLASTIC DEFLECT!","#80deea");return}this.killStreak=0,this.troopsLost+=s,this.squadCount=Math.max(0,this.squadCount-s),tt.playPlasticPop(),this.spawnPlasticBurst(this.playerX,wt,this.palette.greenPlastic,6),this.triggerShake(100,.35),this.rebuildSquadFormation(),this.pushHud(),this.squadCount<=0&&this.finishRun(!1)}changeSquadCount(e,t,i){this.squadCount=Math.max(0,Math.min(Oh,this.squadCount+e)),this.maxSquadReached=Math.max(this.maxSquadReached,this.squadCount),this.spawnPopup(this.playerX,2.2,wt,t,i),this.rebuildSquadFormation()}addAirstrikeCharge(e){const t=ti(this.currentSave);this.airstrikeCharge=Math.min(100,this.airstrikeCharge+e*t.airstrikeChargeMultiplier)}spawnPlasticBurst(e,t,i,s){if(this.reducedMotion)return;const r=IE();for(let a=0;a<s;a++){const o=new K(r,i);o.position.set(e,.75,t),this.scene.add(o);const c=Math.random()*Math.PI*2,l=2.5+Math.random()*4.5;this.particles.push({mesh:o,vx:Math.cos(c)*l,vy:3.5+Math.random()*3.5,vz:Math.sin(c)*l,rotSpeed:(Math.random()-.5)*14,life:0,maxLife:.45+Math.random()*.25})}}spawnPopup(e,t,i,s,r){const a=Fs(s,r,null,40);a.position.set(e,t,i),a.scale.set(3.2,1,1),this.scene.add(a),this.popups.push({sprite:a,life:0,maxLife:.65})}updateEffects(e){for(let t=this.particles.length-1;t>=0;t--){const i=this.particles[t];i.life+=e,i.vy-=15*e,i.mesh.position.x+=i.vx*e,i.mesh.position.y=Math.max(.1,i.mesh.position.y+i.vy*e),i.mesh.position.z+=i.vz*e,i.mesh.rotation.x+=i.rotSpeed*e,i.mesh.rotation.y+=i.rotSpeed*e,i.mesh.scale.setScalar(Math.max(.01,1-i.life/i.maxLife)),i.life>=i.maxLife&&(this.scene.remove(i.mesh),this.particles.splice(t,1))}for(let t=this.popups.length-1;t>=0;t--){const i=this.popups[t];i.life+=e,i.sprite.position.y+=2.2*e,i.sprite.material.opacity=Math.max(0,1-i.life/i.maxLife),i.life>=i.maxLife&&(this.scene.remove(i.sprite),this.popups.splice(t,1))}for(let t=this.rings.length-1;t>=0;t--){const i=this.rings[t];i.life+=e;const s=i.life/i.maxLife,r=1+s*i.maxRadius*2;i.mesh.scale.setScalar(r),i.mesh.material.opacity=Math.max(0,.78*(1-s)),i.life>=i.maxLife&&(this.scene.remove(i.mesh),this.rings.splice(t,1))}}finishRun(e){if(this.mode==="ended")return;this.mode="ended",e?tt.playVictoryBugle():tt.playDefeat();const t={missionId:this.mission.id,victory:e,wavesCleared:this.wavesCleared,endingSquad:this.squadCount,maxSquad:this.maxSquadReached,kills:this.kills,gatesFlipped:this.gatesFlipped,barrelsPopped:this.barrelsPopped,airstrikesUsed:this.airstrikesUsed,bossesMelted:this.bossesMelted,studsCollected:this.studsCollected,troopsLost:this.troopsLost};this.pushHud(),this.callbacks.onRunComplete(t)}pushHud(){this.callbacks.onHudUpdate({mode:this.mode,missionId:this.mission.id,missionTitle:this.mission.title,operationName:this.mission.operationName,waveCurrent:Math.min(this.mission.waveCount,Math.max(1,this.waveIndex)),waveTotal:this.mission.waveCount,isEndless:this.mission.isEndless,squadCount:this.squadCount,studsCollected:this.studsCollected,activeWeapon:this.activeWeapon,airstrikeCharge:Math.floor(this.airstrikeCharge),bossName:this.boss?this.boss.name:null,bossHp:this.boss?Math.max(0,Math.ceil(this.boss.hp)):0,bossMaxHp:this.boss?this.boss.maxHp:0,bannerText:this.bannerText,streak:this.killStreak,overdriveActive:this.overdriveTimerMs>0})}}const NE={stud:'<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><path d="M12 7.5v9"/>',helmet:'<path d="M4 14a8 8 0 0 1 16 0v2H4z"/><path d="M3 16h18"/><path d="M9 16v3h6v-3"/>',map:'<path d="M3 6.5 9 4l6 2.5L21 4v13.5L15 20l-6-2.5L3 20z"/><path d="M9 4v13.5"/><path d="M15 6.5V20"/>',wrench:'<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4l-5 5a1.8 1.8 0 0 0 2.6 2.6l5-5a4 4 0 0 0 5.4-5.4l-2.3 2.3-2.6-2.6z"/>',medal:'<path d="M8 3h8l-2 6h-4z"/><circle cx="12" cy="15" r="5"/><path d="M12 12.6v4.8"/>',weapon:'<path d="M3 11h13l3-2v4l-3-1H9l-1 4H5l1-5H3z"/><path d="M11 11V8h3"/>',plane:'<path d="M12 3v18"/><path d="M4 10l8-2 8 2"/><path d="M8 18l4-1.5 4 1.5"/>',pause:'<rect x="6.5" y="5" width="3.8" height="14" rx="1"/><rect x="13.7" y="5" width="3.8" height="14" rx="1"/>',close:'<path d="M6 6l12 12M18 6 6 18"/>',sound:'<path d="M4 10v4h4l5 4V6L8 10z"/><path d="M17 9a4 4 0 0 1 0 6"/><path d="M19.5 6.5a7.5 7.5 0 0 1 0 11"/>',haptics:'<rect x="8" y="4" width="8" height="16" rx="2"/><path d="M4.5 8.5v7"/><path d="M19.5 8.5v7"/>',motion:'<circle cx="12" cy="12" r="7.5"/><path d="M8.5 12h7"/><path d="M12 8.5v7"/>',target:'<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4"/><circle cx="12" cy="12" r="1.2" fill="currentColor"/>',infinity:'<path d="M18.2 8.5a3.5 3.5 0 1 1 0 7c-2.5 0-4.2-3.5-6.2-3.5S8.3 15.5 5.8 15.5a3.5 3.5 0 1 1 0-7c2.5 0 4.2 3.5 6.2 3.5s3.7-3.5 6.2-3.5z"/>',boss:'<path d="M5 13a7 7 0 0 1 14 0v3l-2 2H7l-2-2z"/><circle cx="9.5" cy="12.5" r="1.3" fill="currentColor"/><circle cx="14.5" cy="12.5" r="1.3" fill="currentColor"/><path d="M9.5 16.5h5"/>',starFull:'<path fill="currentColor" d="M12 3.2 14.7 8.7l6.1.9-4.4 4.3 1 6.1L12 17.1 6.6 20l1-6.1-4.4-4.3 6.1-.9z"/>',starEmpty:'<path d="M12 3.2 14.7 8.7l6.1.9-4.4 4.3 1 6.1L12 17.1 6.6 20l1-6.1-4.4-4.3 6.1-.9z"/>',chevron:'<path d="M5 14.5 12 8.5l7 6"/><path d="M5 19 12 13l7 6"/>'};function Xe(n,e="ui-icon"){return`<svg class="${e}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${NE[n]}</svg>`}function Hu(n,e=3){let t="";for(let i=0;i<e;i++)t+=Xe(i<n?"starFull":"starEmpty","star-icon");return`<span class="stars-inline" aria-label="${n} of ${e} stars">${t}</span>`}class UE{root;save;sceneApi=null;hud=null;drawer=null;armoryTab="upgrades";lastOutcome=null;mountedView="none";mountedDrawer=null;constructor(e,t){this.root=e,this.save=t,this.root.addEventListener("click",i=>this.handleClick(i)),window.addEventListener("keydown",i=>this.handleKeyDown(i))}attachScene(e){this.sceneApi=e,this.sceneApi.applySettings(this.save),this.render(!0)}onHudUpdate(e){this.hud=e;const t=e.mode==="playing"||e.mode==="paused";if(t&&this.mountedView==="combat"&&this.drawer===this.mountedDrawer){this.patchCombatHud(e);return}(this.drawer===null||t)&&this.render(!0)}onRunComplete(e){const t=N_(this.save,e);this.save=t.state,Dl(this.save),this.lastOutcome={result:e,outcome:t},this.drawer="debrief",this.render(!0)}updateSave(e){this.save=e,Dl(this.save),this.sceneApi?.applySettings(this.save),this.render(!0)}handleKeyDown(e){if(e.key==="Escape")if(this.drawer&&this.drawer!=="debrief"){e.preventDefault();const t=this.drawer==="pause";this.drawer=null,t&&this.sceneApi?.setPaused(!1),this.render(!0)}else!this.drawer&&this.hud?.mode==="playing"&&(e.preventDefault(),this.drawer="pause",this.sceneApi?.setPaused(!0),this.render(!0))}handleClick(e){const t=e.target?.closest("[data-action]");if(!t)return;switch(tt.unlock(),t.dataset.action){case"deploy-next":{tt.playUiClick(),this.drawer=null,this.sceneApi?.startMission(this.save.highestMissionUnlocked,this.save),this.render(!0);break}case"deploy-mission":{const s=Number(t.dataset.id??"1");tt.playUiClick(),this.drawer=null,this.sceneApi?.startMission(s,this.save),this.render(!0);break}case"open-drawer":{tt.playUiClick(),this.drawer=t.dataset.drawer??null,this.drawer==="pause"&&this.sceneApi?.setPaused(!0),this.render(!0);break}case"close-drawer":{tt.playUiClick();const s=this.drawer==="pause";this.drawer=null,s&&this.sceneApi?.setPaused(!1),this.render(!0);break}case"return-camp":{tt.playUiClick(),this.drawer=null,this.sceneApi?.enterAttractMode(this.save),this.render(!0);break}case"airstrike":{this.sceneApi?.triggerAirstrike();break}case"armory-tab":{tt.playUiClick(),this.armoryTab=t.dataset.tab??"upgrades",this.render(!0);break}case"buy-upgrade":{const s=t.dataset.id,r=P_(this.save,s);r&&(tt.playCrateOpen(),this.updateSave(r),this.hud?.mode==="attract"&&this.sceneApi?.enterAttractMode(r));break}case"weapon-action":{const s=t.dataset.id,r=I_(this.save,s);r&&(tt.playCrateOpen(),this.updateSave(r));break}case"specialist-action":{const s=t.dataset.id,r=L_(this.save,s);r&&(tt.playCrateOpen(),this.updateSave(r),this.hud?.mode==="attract"&&this.sceneApi?.enterAttractMode(r));break}case"toggle-setting":{tt.playUiClick();const s=t.dataset.key,r={...this.save,settings:{...this.save.settings,[s]:!this.save.settings[s]}};this.updateSave(r);break}case"set-difficulty":{tt.playUiClick();const s=t.dataset.mode;if(s in Qr){const r={...this.save,settings:{...this.save.settings,difficulty:s}};this.updateSave(r)}break}}}render(e){if(!e)return;const t=this.hud?.mode??"attract",i=t==="playing"||t==="paused",s=i?this.renderCombatHud():this.renderTitleCamp(),r=this.renderDrawer();this.root.innerHTML=`${s}${r}`,this.mountedView=i?"combat":"camp",this.mountedDrawer=this.drawer,i&&this.hud&&this.patchCombatHud(this.hud),this.drawer&&this.root.querySelector('[role="dialog"] button')?.focus({preventScroll:!0})}patchCombatHud(e){const t=(h,d)=>{const f=this.root.querySelector(`[data-hud="${h}"]`);f&&f.textContent!==d&&(f.textContent=d)};t("squad",String(e.squadCount)),t("wave",e.isEndless?`ENDLESS W${e.waveCurrent}`:`M${e.missionId} • WAVE ${e.waveCurrent}/${e.waveTotal}`),t("studs",String(e.studsCollected));const i=e.isEndless?100:Math.min(100,Math.round(e.waveCurrent/Math.max(1,e.waveTotal)*100)),s=this.root.querySelector('[data-hud="waveBar"]');s&&(s.style.width=`${i}%`);const r=this.root.querySelector('[data-hud="bossCard"]');if(r&&(r.hidden=!e.bossName,e.bossName)){t("bossName",e.bossName),t("bossHp",`${e.bossHp} / ${e.bossMaxHp}`);const h=this.root.querySelector('[data-hud="bossBar"]');if(h){const d=Math.max(0,Math.round(e.bossHp/Math.max(1,e.bossMaxHp)*100));h.style.width=`${d}%`}}const a=this.root.querySelector('[data-hud="banner"]');a&&(a.hidden=!e.bannerText,e.bannerText&&a.textContent!==e.bannerText&&(a.textContent=e.bannerText));const o=this.root.querySelector('[data-hud="streakPill"]');if(o){const h=e.overdriveActive||e.streak>=4;if(o.hidden=!h,h){o.classList.toggle("overdrive",e.overdriveActive);const d=e.overdriveActive?`OVERDRIVE • ${e.streak}x`:`STREAK ${e.streak}x`;o.textContent!==d&&(o.textContent=d)}}t("weapon",kr[e.activeWeapon].shortName);const c=this.root.querySelector('[data-hud="airBtn"]'),l=e.airstrikeCharge>=100;c&&c.classList.toggle("ready",l),t("airLabel",l?"AIRSTRIKE!":`AIR ${e.airstrikeCharge}%`);const u=this.root.querySelector('[data-hud="airBar"]');u&&(u.style.width=`${e.airstrikeCharge}%`)}renderTitleCamp(){const e=wa(this.save.xp),t=Bs(this.save.highestMissionUnlocked),i=Nl(this.save),s=Object.values(this.save.missionStars).reduce((r,a)=>r+a,0);return`
      <header class="pointer-auto">
        <div class="top-strip">
          <div class="pill" aria-label="Military Rank">
            ${Xe("chevron","ui-icon-sm")}
            <span>${e.current.title}</span>
          </div>
          <div class="pill pill-gold tabular" aria-label="Plastic Studs">
            ${Xe("stud","ui-icon-sm")}
            <span>${this.save.studs}</span>
          </div>
        </div>

        <div class="title-hero">
          <h1 class="title-main">PLASTIC PLATOON</h1>
          <p class="title-sub">Sarge's Lane Assault — flip math gates, grow your swarm, and melt the Tan&nbsp;Empire.</p>
        </div>
      </header>

      <nav class="camp-bottom pointer-auto" aria-label="Base Camp Navigation">
        <div class="zeigarnik-bar">
          ${i.canAffordSomething?`${Xe("wrench","ui-icon-sm")}<span>MOTOR POOL READY: ${i.closestLabel} available</span>`:`${Xe("target","ui-icon-sm")}<span>NEXT GOAL: ${i.studsNeeded} Studs for ${i.closestLabel} • ${s}/36 Stars</span>`}
        </div>

        <button class="btn-deploy" data-action="deploy-next" type="button">
          <span>DEPLOY — MISSION ${t.id}</span>
          <small>${t.title.toUpperCase()} • ${R_[t.biome].name.toUpperCase()}</small>
        </button>

        <div class="nav-row">
          <button class="nav-btn" data-action="open-drawer" data-drawer="missions" type="button">
            ${Xe("map")}
            <span>MISSIONS</span>
          </button>
          <button class="nav-btn" data-action="open-drawer" data-drawer="armory" type="button">
            ${i.canAffordSomething?'<span class="badge-dot" aria-hidden="true"></span>':""}
            ${Xe("wrench")}
            <span>MOTOR POOL</span>
          </button>
          <button class="nav-btn" data-action="open-drawer" data-drawer="medals" type="button">
            ${Xe("medal")}
            <span>MEDALS</span>
          </button>
        </div>
      </nav>
    `}renderCombatHud(){return`
      <div class="combat-top pointer-auto">
        <div class="combat-row">
          <div class="pill tabular" aria-label="Squad Count">
            ${Xe("helmet","ui-icon-sm")}
            <span data-hud="squad">3</span>
          </div>

          <div class="wave-meter">
            <div class="wave-meter-label tabular">
              <span data-hud="wave">M1 • WAVE 1/4</span>
              <span class="stud-inline">${Xe("stud","ui-icon-sm")}<span data-hud="studs">0</span></span>
            </div>
            <div class="bar-track">
              <div class="bar-fill-green" data-hud="waveBar" style="width:25%"></div>
            </div>
          </div>

          <button class="icon-btn" data-action="open-drawer" data-drawer="pause" aria-label="Pause Game" type="button">
            ${Xe("pause")}
          </button>
        </div>

        <div class="boss-bar-card" data-hud="bossCard" hidden>
          <div class="boss-bar-head tabular">
            <span class="boss-title-wrap">${Xe("boss","ui-icon-sm")}<span data-hud="bossName"></span></span>
            <span data-hud="bossHp">0 / 0</span>
          </div>
          <div class="bar-track">
            <div class="bar-fill-red" data-hud="bossBar" style="width:100%"></div>
          </div>
        </div>

        <div class="streak-pill tabular" data-hud="streakPill" hidden></div>
        <div class="banner-toast" data-hud="banner" role="status" aria-live="polite" hidden></div>
      </div>

      <div class="combat-bottom pointer-auto">
        <div class="weapon-chip">
          ${Xe("weapon","ui-icon-sm")}
          <span data-hud="weapon">M16 RIFLE</span>
        </div>

        <button
          class="airstrike-btn"
          data-hud="airBtn"
          data-action="airstrike"
          type="button"
          aria-label="Call Tactical Airstrike"
        >
          <span class="airstrike-label">${Xe("plane","ui-icon-sm")}<span data-hud="airLabel">AIR 0%</span></span>
          <div class="bar-track bar-track-thin">
            <div class="bar-fill-green" data-hud="airBar" style="width:0%"></div>
          </div>
        </button>
      </div>
    `}renderDrawer(){return this.drawer?this.drawer==="missions"?this.renderMissionsDrawer():this.drawer==="armory"?this.renderArmoryDrawer():this.drawer==="medals"?this.renderMedalsDrawer():this.drawer==="pause"?this.renderPauseDrawer():this.drawer==="debrief"?this.renderDebriefModal():"":""}renderMissionsDrawer(){const e=(this.save.missionStars[3]??0)>=1;let t="";const i=po.map(s=>{const r=s.id<=this.save.highestMissionUnlocked,a=this.save.missionStars[String(s.id)]??0,o=s.operationName!==t?`<div class="biome-header">${s.operationName}</div>`:"";return t=s.operationName,`
        ${o}
        <div class="card-item ${r?"":"locked"}">
          <div class="card-info">
            <h3>M${s.id}: ${s.title}</h3>
            <p>Boss: ${s.bossName} • Bonus: ${s.clearBonusStuds} Studs</p>
            <div class="card-meta-row">${Hu(a,3)}</div>
          </div>
          <button
            class="btn-action ${r?"secondary":""}"
            data-action="deploy-mission"
            data-id="${s.id}"
            type="button"
            ${r?"":"disabled"}
          >
            ${r?"DEPLOY":"LOCKED"}
          </button>
        </div>
      `}).join("");return`
      <div class="drawer-backdrop pointer-auto">
        <div class="drawer-sheet" role="dialog" aria-modal="true" aria-label="Mission Select">
          <div class="drawer-head">
            <h2 class="drawer-title">${Xe("map")}<span>CAMPAIGN MAP</span></h2>
            <button class="icon-btn" data-action="close-drawer" aria-label="Close" type="button">${Xe("close")}</button>
          </div>
          <div class="drawer-body">
            <div class="card-item ${e?"equipped":"locked"}">
              <div class="card-info">
                <h3>${Xe("infinity","ui-icon-sm")}<span>${kd.title}</span></h3>
                <p>${e?`Best Wave: ${this.save.stats.bestEndlessWave} • Boss every 5 waves.`:"Clear Mission 3 to unlock Endless Survival."}</p>
              </div>
              <button
                class="btn-action"
                data-action="deploy-mission"
                data-id="0"
                type="button"
                ${e?"":"disabled"}
              >
                ${e?"BLITZ":"LOCKED"}
              </button>
            </div>
            ${i}
          </div>
        </div>
      </div>
    `}renderArmoryDrawer(){let e="";return this.armoryTab==="upgrades"?e=gc.map(t=>{const i=this.save.upgrades[t.id],s=i>=t.maxLevel,r=_c(t,i),a=!s&&this.save.studs>=r,o=Array.from({length:t.maxLevel},(c,l)=>`<span class="pip ${l<i?"filled":""}"></span>`).join("");return`
          <div class="card-item">
            <div class="card-info">
              <h3>${t.name} <span class="text-brass">(${t.perLevelLabel})</span></h3>
              <p>${t.description}</p>
              <div class="level-pips" aria-label="Level ${i} of ${t.maxLevel}">${o}</div>
            </div>
            <button
              class="btn-action tabular"
              data-action="buy-upgrade"
              data-id="${t.id}"
              type="button"
              ${a?"":"disabled"}
            >
              ${s?"MAXED":`${Xe("stud","ui-icon-sm")}<span>${r}</span>`}
            </button>
          </div>
        `}).join(""):this.armoryTab==="weapons"?e=fa.map(t=>{const i=this.save.unlockedWeapons.includes(t.id),s=this.save.equippedWeapon===t.id,r=!i&&this.save.studs>=t.unlockCost;return`
          <div class="card-item ${s?"equipped":""}">
            <div class="card-info">
              <h3>${t.name}</h3>
              <p>${t.description}</p>
            </div>
            <button
              class="btn-action tabular ${i?"secondary":""}"
              data-action="weapon-action"
              data-id="${t.id}"
              type="button"
              ${i||r?"":"disabled"}
            >
              ${s?"EQUIPPED":i?"EQUIP":`${Xe("stud","ui-icon-sm")}<span>${t.unlockCost}</span>`}
            </button>
          </div>
        `}).join(""):e=mc.map(t=>{const i=this.save.unlockedSpecialists.includes(t.id),s=this.save.activeSpecialists.includes(t.id),r=!i&&this.save.studs>=t.unlockCost;return`
          <div class="card-item ${s?"equipped":""}">
            <div class="card-info">
              <h3>${t.name}</h3>
              <p>${t.description}</p>
            </div>
            <button
              class="btn-action tabular ${i?"secondary":""}"
              data-action="specialist-action"
              data-id="${t.id}"
              type="button"
              ${i||r?"":"disabled"}
            >
              ${s?"ACTIVE":i?"DEPLOY":`${Xe("stud","ui-icon-sm")}<span>${t.unlockCost}</span>`}
            </button>
          </div>
        `}).join(""),`
      <div class="drawer-backdrop pointer-auto">
        <div class="drawer-sheet" role="dialog" aria-modal="true" aria-label="Motor Pool Armory">
          <div class="drawer-head">
            <h2 class="drawer-title">${Xe("wrench")}<span>MOTOR POOL • ${this.save.studs}</span></h2>
            <button class="icon-btn" data-action="close-drawer" aria-label="Close" type="button">${Xe("close")}</button>
          </div>
          <div class="drawer-tabs" role="tablist">
            <button class="tab-btn ${this.armoryTab==="upgrades"?"active":""}" role="tab" aria-selected="${this.armoryTab==="upgrades"}" data-action="armory-tab" data-tab="upgrades" type="button">UPGRADES</button>
            <button class="tab-btn ${this.armoryTab==="weapons"?"active":""}" role="tab" aria-selected="${this.armoryTab==="weapons"}" data-action="armory-tab" data-tab="weapons" type="button">WEAPONS</button>
            <button class="tab-btn ${this.armoryTab==="specialists"?"active":""}" role="tab" aria-selected="${this.armoryTab==="specialists"}" data-action="armory-tab" data-tab="specialists" type="button">SQUAD</button>
          </div>
          <div class="drawer-body">${e}</div>
        </div>
      </div>
    `}renderMedalsDrawer(){const e=wa(this.save.xp),t=mo.map(i=>{const s=this.save.earnedMedals.includes(i.id);return`
        <div class="card-item ${s?"equipped":"locked"}">
          <div class="card-info">
            <h3>${Xe("medal","ui-icon-sm")}<span>${i.name}</span></h3>
            <p>${i.description}</p>
          </div>
          <div class="pill pill-gold pill-compact tabular">
            ${s?"EARNED":`${Xe("stud","ui-icon-sm")}<span>+${i.rewardStuds}</span>`}
          </div>
        </div>
      `}).join("");return`
      <div class="drawer-backdrop pointer-auto">
        <div class="drawer-sheet" role="dialog" aria-modal="true" aria-label="Field Medals and Settings">
          <div class="drawer-head">
            <h2 class="drawer-title">${Xe("medal")}<span>SERVICE RECORD</span></h2>
            <button class="icon-btn" data-action="close-drawer" aria-label="Close" type="button">${Xe("close")}</button>
          </div>
          <div class="drawer-body">
            <div class="card-item equipped">
              <div class="card-info">
                <h3>${Xe("chevron","ui-icon-sm")}<span>${e.current.title} (${this.save.xp} XP)</span></h3>
                <p>Kills: ${this.save.stats.totalKills} • Gates Flipped: ${this.save.stats.totalGatesFlipped} • Max Swarm: ${this.save.stats.maxSquadReached}</p>
              </div>
            </div>

            <div class="biome-header">SETTINGS</div>
            ${this.renderDifficultyPicker()}
            <div class="toggle-row">
              <span class="toggle-label">${Xe("sound","ui-icon-sm")}<span>Retro Sound Effects</span></span>
              <button class="btn-action secondary btn-toggle" data-action="toggle-setting" data-key="soundEnabled" aria-pressed="${this.save.settings.soundEnabled}" type="button">
                ${this.save.settings.soundEnabled?"ON":"OFF"}
              </button>
            </div>
            <div class="toggle-row">
              <span class="toggle-label">${Xe("haptics","ui-icon-sm")}<span>Tactile Haptics</span></span>
              <button class="btn-action secondary btn-toggle" data-action="toggle-setting" data-key="hapticsEnabled" aria-pressed="${this.save.settings.hapticsEnabled}" type="button">
                ${this.save.settings.hapticsEnabled?"ON":"OFF"}
              </button>
            </div>
            <div class="toggle-row">
              <span class="toggle-label">${Xe("motion","ui-icon-sm")}<span>Reduced Motion</span></span>
              <button class="btn-action secondary btn-toggle" data-action="toggle-setting" data-key="reducedMotion" aria-pressed="${this.save.settings.reducedMotion}" type="button">
                ${this.save.settings.reducedMotion?"ON":"OFF"}
              </button>
            </div>

            <div class="biome-header">FIELD MEDALS (${this.save.earnedMedals.length}/${mo.length})</div>
            ${t}
          </div>
        </div>
      </div>
    `}renderDifficultyPicker(){const e=this.save.settings.difficulty??"standard",t=Hn(e),s=["recruit","standard","veteran"].map(r=>{const a=Qr[r],o=r===e,c=r==="recruit"?"EASIER":r==="veteran"?"HARDER":"DEFAULT";return`
          <button
            class="diff-btn ${o?"active":""}"
            data-action="set-difficulty"
            data-mode="${r}"
            aria-pressed="${o}"
            type="button"
          >
            ${a.label}
            <span>${c}</span>
          </button>
        `}).join("");return`
      <div class="difficulty-card">
        <div class="difficulty-head">
          <span class="toggle-label">${Xe("target","ui-icon-sm")}<span>Combat Difficulty</span></span>
          <span class="pill pill-gold pill-compact">${t.tag}</span>
        </div>
        <div class="diff-group" role="group" aria-label="Combat Difficulty">
          ${s}
        </div>
        <p class="difficulty-desc">${t.description}</p>
      </div>
    `}renderPauseDrawer(){return`
      <div class="drawer-backdrop pointer-auto">
        <div class="debrief-card" role="dialog" aria-modal="true" aria-label="Game Paused">
          <h2 class="debrief-stamp win">PAUSED</h2>
          ${this.renderDifficultyPicker()}
          <div class="toggle-row">
            <span class="toggle-label">${Xe("sound","ui-icon-sm")}<span>Sound Effects</span></span>
            <button class="btn-action secondary btn-toggle" data-action="toggle-setting" data-key="soundEnabled" aria-pressed="${this.save.settings.soundEnabled}" type="button">
              ${this.save.settings.soundEnabled?"ON":"OFF"}
            </button>
          </div>
          <div class="toggle-row">
            <span class="toggle-label">${Xe("motion","ui-icon-sm")}<span>Reduced Motion</span></span>
            <button class="btn-action secondary btn-toggle" data-action="toggle-setting" data-key="reducedMotion" aria-pressed="${this.save.settings.reducedMotion}" type="button">
              ${this.save.settings.reducedMotion?"ON":"OFF"}
            </button>
          </div>
          <button class="btn-deploy" data-action="close-drawer" type="button">RESUME</button>
          <div class="debrief-actions">
            <button class="btn-action" data-action="deploy-mission" data-id="${this.hud?.missionId??1}" type="button">RESTART</button>
            <button class="btn-action secondary" data-action="return-camp" type="button">BASE CAMP</button>
          </div>
        </div>
      </div>
    `}renderDebriefModal(){if(!this.lastOutcome)return"";const{result:e,outcome:t}=this.lastOutcome,i=wa(this.save.xp),s=Nl(this.save),r=e.missionId===0?0:Math.min(12,e.missionId+1),a=e.missionId===0?`WAVE ${e.wavesCleared}`:Hu(t.starsEarned,3);return`
      <div class="drawer-backdrop pointer-auto">
        <div class="debrief-card" role="dialog" aria-modal="true" aria-label="Mission Debrief">
          <h2 class="debrief-stamp ${e.victory?"win":"lose"}">
            ${e.victory?"MISSION COMPLETE":"SQUAD WIPED"}
          </h2>
          <div class="stars-row">${a}</div>
          <p class="debrief-sub">
            ${e.victory?"Tan Empire melted! 100% loot secured.":"100% of collected Plastic Studs kept — upgrade and redeploy."}
          </p>

          <div class="debrief-grid tabular">
            <div class="stat-box">
              <small>Studs Earned</small>
              <strong class="text-brass">${Xe("stud","ui-icon-sm")}<span>+${t.totalStudsGained}</span></strong>
            </div>
            <div class="stat-box">
              <small>Rank XP</small>
              <strong>+${t.xpGained} (${i.current.title})</strong>
            </div>
            <div class="stat-box">
              <small>Tan Melted</small>
              <strong>${e.kills}</strong>
            </div>
            <div class="stat-box">
              <small>Peak Swarm</small>
              <strong>${Xe("helmet","ui-icon-sm")}<span>${e.maxSquad}</span></strong>
            </div>
          </div>

          ${t.newlyEarnedMedals.length>0?`<div class="zeigarnik-bar">${Xe("medal","ui-icon-sm")}<span>NEW MEDAL: ${t.newlyEarnedMedals.map(o=>`${o.name} (+${o.rewardStuds})`).join(", ")}</span></div>`:""}
          ${t.unlockedEndless?`<div class="zeigarnik-bar">${Xe("infinity","ui-icon-sm")}<span>ENDLESS TOYBOX MODE UNLOCKED</span></div>`:""}
          ${s.canAffordSomething?`<div class="zeigarnik-bar">${Xe("wrench","ui-icon-sm")}<span>Motor Pool ready: ${s.closestLabel}</span></div>`:""}

          ${e.victory&&e.missionId>0&&e.missionId<12?`<button class="btn-deploy" data-action="deploy-mission" data-id="${r}" type="button">
                   <span>NEXT — MISSION ${r}</span>
                 </button>`:`<button class="btn-deploy" data-action="deploy-mission" data-id="${e.missionId}" type="button">
                   <span>REDEPLOY NOW</span>
                 </button>`}

          <div class="debrief-actions">
            <button class="btn-action" data-action="open-drawer" data-drawer="armory" type="button">${Xe("wrench","ui-icon-sm")}<span>MOTOR POOL</span></button>
            <button class="btn-action secondary" data-action="return-camp" type="button">BASE CAMP</button>
          </div>
        </div>
      </div>
    `}}function OE(){const n=document.getElementById("game-stage"),e=document.getElementById("ui-layer");if(!n||!e)throw new Error("Missing #game-stage or #ui-layer root elements.");const t=C_();t.stats.runsPlayed===0&&window.matchMedia?.("(prefers-reduced-motion: reduce)").matches&&(t.settings.reducedMotion=!0),tt.setSettings(t.settings.soundEnabled,t.settings.hapticsEnabled);const i=new UE(e,t),s=new DE(n,{onHudUpdate:r=>i.onHudUpdate(r),onRunComplete:r=>i.onRunComplete(r)},t);i.attachScene(s)}OE();
