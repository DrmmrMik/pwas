(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();function Ha(n){const e=Object.values(n).filter(i=>typeof i=="number");return Object.entries(n).filter(([i,s])=>e.indexOf(+i)===-1).map(([i,s])=>s)}function Fc(n,e="|"){return n.map(t=>Iu(t)).join(e)}function Va(n,e){return typeof e=="bigint"?e.toString():e}class Ah{constructor(e){this._getter=e,this._value=void 0}get value(){const e=this._getter;return e!==void 0&&(this._value=e(),this._getter=void 0),this._value}}function $o(n){return new Ah(n)}function Rh(n){return n==null}function Xo(n){const e=n.startsWith("^")?1:0,t=n.endsWith("$")?n.length-1:n.length;return n.slice(e,t)}function Ch(n,e){const t=n/e,i=Math.round(t),s=4*Number.EPSILON*Math.max(Math.abs(t),1);return Math.abs(t-i)<s?0:t-i}function fi(n,e,t){Object.defineProperty(n,e,{value:t,writable:!0,enumerable:!0,configurable:!0})}function Au(n){const e=Object.getOwnPropertyDescriptor(n,"shape");return e?.get?e.get.raw:e?.value}function Xn(n){return Au(n._zod.def)??n._zod.def.shape}function Ru(n,e,t){Object.defineProperty(n,e,{get(){const i=t();return fi(this,e,i),i},enumerable:!0,configurable:!0})}function Cu(n,e,t){e in n?fi(n,e,t):n[e]=t}function Ti(n,e,t,i){const s=Xn(e);for(const r of t){const a=Object.getOwnPropertyDescriptor(s,r);a.enumerable&&(a.get?Ru(n,r,()=>{const o=e._zod.def.shape[r];return i?i(o,r):o}):Cu(n,r,i?i(a.value,r):a.value))}}function Ph(n,e){for(const t of Reflect.ownKeys(e)){const i=Object.getOwnPropertyDescriptor(e,t);i.enumerable&&(i.get?Ru(n,t,()=>e[t]):Cu(n,t,i.value))}}function rn(...n){const e={};for(const t of n){const i=Object.getOwnPropertyDescriptors(t);Object.assign(e,i)}return Object.defineProperties({},e)}function Lh(n){return JSON.stringify(n)}function Ih(n){return n.toLowerCase().trim().replace(/[^\w\s-]/g,"").replace(/[\s_-]+/g,"-").replace(/^-+|-+$/g,"")}const Pu="captureStackTrace"in Error?Error.captureStackTrace:(...n)=>{};function Dr(n){return typeof n=="object"&&n!==null&&!Array.isArray(n)}const Dh=$o(()=>{if(bn.jitless||typeof navigator<"u"&&navigator?.userAgent?.includes("Cloudflare"))return!1;try{const n=Function;return new n(""),!0}catch{return!1}});function Qi(n){if(Dr(n)===!1)return!1;const e=n.constructor;if(e===void 0||typeof e!="function")return!0;const t=e.prototype;return!(Dr(t)===!1||Object.prototype.hasOwnProperty.call(t,"isPrototypeOf")===!1)}function Lu(n){return Qi(n)?{...n}:Array.isArray(n)?[...n]:n instanceof Map?new Map(n):n instanceof Set?new Set(n):n}const Nh=new Set(["string","number","symbol"]);function qr(n){return n.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}function pi(n,e,t){const i=new n._zod.constr(e??n._zod.def);return(!e||t?.parent)&&(i._zod.parent=n),i}function Ae(n){const e=n;if(!e)return{};if(typeof e=="string")return{error:()=>e};if(e?.message!==void 0){if(e?.error!==void 0)throw new Error("Cannot specify both `message` and `error` params");e.error=e.message}return delete e.message,typeof e.error=="string"?{...e,error:()=>e.error}:e}function Iu(n){return typeof n=="bigint"?n.toString()+"n":typeof n=="string"?`"${n}"`:`${n}`}function Uh(n){return Object.keys(n).filter(e=>n[e]._zod.optin!==void 0&&n[e]._zod.optout==="optional")}const Du={safeint:[Number.MIN_SAFE_INTEGER,Number.MAX_SAFE_INTEGER],int32:[-2147483648,2147483647],uint32:[0,4294967295],float32:[-34028234663852886e22,34028234663852886e22],float64:[-Number.MAX_VALUE,Number.MAX_VALUE]},Oh={int64:[BigInt("-9223372036854775808"),BigInt("9223372036854775807")],uint64:[BigInt(0),BigInt("18446744073709551615")]};function Fh(n,e){const t=n._zod.def,i=t.checks;if(i&&i.length>0)throw new Error(".pick() cannot be used on object schemas containing refinements");const r={};return Ti(r,n,Yr(n,e)),pi(n,rn(t,{shape:r,checks:[]}))}function Yr(n,e){const t=Xn(n),i=[];for(const s of Reflect.ownKeys(e)){if(!Object.getOwnPropertyDescriptor(t,s)?.enumerable)throw new Error(`Unrecognized key: "${String(s)}"`);e[s]&&i.push(s)}return i}function zh(n,e){const t=n._zod.def,i=t.checks;if(i&&i.length>0)throw new Error(".omit() cannot be used on object schemas containing refinements");const r=new Set(Yr(n,e)),a={};return Ti(a,n,Reflect.ownKeys(Xn(n)).filter(o=>!r.has(o))),pi(n,rn(t,{shape:a,checks:[]}))}function Bh(n,e){if(!Qi(e))throw new Error("Invalid input to extend: expected a plain object");const t=n._zod.def.checks;if(t&&t.length>0){const s=Xn(n);for(const r of Reflect.ownKeys(e))if(Object.getOwnPropertyDescriptor(s,r)!==void 0)throw new Error("Cannot overwrite keys on object schemas containing refinements. Use `.safeExtend()` instead.")}return pi(n,rn(n._zod.def,{shape:Nu(n,e)}))}function Nu(n,e){const t={};return Ti(t,n,Reflect.ownKeys(Xn(n))),Ph(t,e),t}function kh(n,e){if(!Qi(e))throw new Error("Invalid input to safeExtend: expected a plain object");return pi(n,rn(n._zod.def,{shape:Nu(n,e)}))}function Gh(n,e){if(!e?._zod?.def)throw new Error("Invalid input to merge: expected an object schema. To merge a plain shape, use `.extend()`.");if(n._zod.def.checks?.length)throw new Error(".merge() cannot be used on object schemas containing refinements. Use .safeExtend() instead.");const t={};Ti(t,n,Reflect.ownKeys(Xn(n))),Ti(t,e,Reflect.ownKeys(Xn(e)));const i=rn(n._zod.def,{shape:t,get catchall(){return e._zod.def.catchall},checks:e._zod.def.checks??[]});return pi(n,i)}function zc(n,e,t,i="partial"){const r=e._zod.def.checks;if(r&&r.length>0)throw new Error(`.${i}() cannot be used on object schemas containing refinements`);const o=t?new Set(Yr(e,t)):void 0,c={};return Ti(c,e,Reflect.ownKeys(Xn(e)),n&&((l,u)=>o&&!o.has(u)?l:new n({type:"optional",innerType:l}))),pi(e,rn(e._zod.def,{shape:c,checks:[]}))}function Hh(n,e,t){const i=t?new Set(Yr(e,t)):void 0,s={};return Ti(s,e,Reflect.ownKeys(Xn(e)),(r,a)=>i&&!i.has(a)?r:new n({type:"nonoptional",innerType:r})),pi(e,rn(e._zod.def,{shape:s}))}function Hn(n,e=0){if(n.aborted===!0)return!0;for(let t=e;t<n.issues.length;t++)if(n.issues[t]?.continue!==!0)return!0;return!1}function Vh(n,e=0){if(n.aborted===!0)return!0;for(let t=e;t<n.issues.length;t++)if(n.issues[t]?.continue===!1)return!0;return!1}function Ki(n,e){return e.map(t=>{var i;return(i=t).path??(i.path=[]),t.path.unshift(n),t})}function fs(n){return typeof n=="string"?n:n?.message}function Bc(n){const e=[];for(const t of n??[]){const i=t._zod.def;if(!/_(length|size)$|_equals$/.test(i.check))break;const s=i.maximum??i.length??i.size;s>=0&&e.push([s,t])}return e}function Wa(n,e,t){var i;for(let s=e;s<n.length;s++)(i=n[s]).schema??(i.schema=t)}function ci(n,e,t){var i;const s=n.inst?._zod?.traits;s?.has("$ZodType")&&(s.has("$ZodCheck")?(i=n).schema??(i.schema=n.inst):n.schema=n.inst);const r=n.schema!==n.inst?n.schema?._zod.def?.error:void 0,a=n.message?n.message:fs(n.inst?._zod.def?.error?.(n))??fs(r?.(n))??fs(e?.error?.(n))??fs(t.customError?.(n))??fs(t.localeError?.(n))??"Invalid input",o={};for(const c of Object.keys(n))c==="inst"||c==="schema"||c==="continue"||c==="input"||c==="__proto__"||(o[c]=n[c]);return o.path??(o.path=[]),o.message=a,e?.reportInput&&(o.input=n.input),o}const Wh=/[\uD800-\uDBFF]/;function Zo(n){const e=n.length;if(!Wh.test(n))return e;let t=e;for(let i=0;i<e-1;i++)(n.charCodeAt(i)&64512)===55296&&(n.charCodeAt(i+1)&64512)===56320&&(t--,i++);return t}function qo(n){return Array.isArray(n)?"array":typeof n=="string"?"string":"unknown"}function $h(n){const e=typeof n;switch(e){case"number":return Number.isNaN(n)?"nan":"number";case"object":{if(n===null)return"null";if(Array.isArray(n))return"array";const t=n;if(t&&Object.getPrototypeOf(t)!==Object.prototype&&"constructor"in t&&t.constructor)return t.constructor.name}}return e}function Ns(...n){const[e,t,i]=n;return typeof e=="string"?{message:e,code:"custom",input:t,inst:i}:{...e}}function Xh(n,e){for(const t in e){const i=Object.getOwnPropertyDescriptor(e,t);i.get?Object.defineProperty(n,t,{...i,enumerable:!1}):Zh(n,t,i.value)}}function li(n,e,t,i=!0){return Object.defineProperty(n,e,{configurable:!0,writable:!0,enumerable:i,value:t}),t}function Uu(n,e,t){return li(n,e,t,!1)}function Ou(n,e){for(const t in n){const i=n[t];Object.defineProperty(e,t,{configurable:!0,enumerable:!0,get(){return li(this,t,i(this))},set(s){li(this,t,s)}})}return e}function Zh(n,e,t){Object.defineProperty(n,e,{configurable:!0,get(){return this==null?t:li(this,e,t.bind(this))},set(i){li(this,e,i)}})}function qh(n,e){const t=Object.getPrototypeOf(n);return e in t?void 0:t}let aa,ni=!1;const Yh={configurable:!0,get(){ni=!0}};function at(n,e,t){const i=Object.getPrototypeOf(n._zod);if(e in i&&aa!==n._zod){aa=void 0;return}aa=n._zod,Object.defineProperty(i,e,{configurable:!0,get(){Object.defineProperty(this,e,Yh);const s=ni;ni=!1;try{const r=t(this);return ni?delete this[e]:Object.defineProperty(this,e,{configurable:!0,writable:!0,value:r}),ni=ni||s,r}catch(r){throw delete this[e],ni=ni||s,r}},set(s){Object.defineProperty(this,e,{configurable:!0,writable:!0,value:s})}})}function Kh(n,e,t,i){const s=qh(n,e);s&&Object.defineProperty(s,e,{configurable:!0,get(){const r={configurable:!0,writable:!0,enumerable:i,value:void 0};return Object.defineProperty(this,e,r),r.value=t(this),Object.defineProperty(this,e,r),r.value},set(r){Object.defineProperty(this,e,{configurable:!0,writable:!0,enumerable:i,value:r})}})}const Jh="~constantCatch";function jh(n){const e=()=>n;return e[Jh]=!0,e}var kc;const oa={value:void 0,enumerable:!1};let Gc="captureStackTrace"in Error?Error:null;function Qh(n){const e=Gc;if(e){const t=e.stackTraceLimit;if(typeof t=="number"){try{e.stackTraceLimit=0}catch{return Gc=null,new n}try{return new n}finally{e.stackTraceLimit=t}}}return new n}function te(n,e,t,i){const s={};function r(d){this.def=d,this.constr=h,this.traits=new Set}r.prototype=s;const a=t,o=a&&new WeakSet;function c(d,f){if(d._zod){if(d._zod.traits.has(n))return}else{oa.value=new r(f);try{Object.defineProperty(d,"_zod",oa)}finally{oa.value=void 0}}if(d._zod.traits.add(n),e(d,f),o){const x=Object.getPrototypeOf(d),p=d._zod.constr.prototype;let m=x;for(;m&&m!==p;)m=Object.getPrototypeOf(m);const S=m??x;o.has(S)||(o.add(S),Xh(S,a))}const g=h.prototype;for(const x in g)Object.prototype.hasOwnProperty.call(g,x)&&(x in d||(d[x]=g[x].bind(d)))}const l=i?.Parent??Object;class u extends l{}Object.defineProperty(u,"name",{value:n});function h(d){const f=i?.Parent?Qh(u):this;c(f,d);const g=f._zod.deferred;if(g){for(const p of g)p();f._zod.deferred=void 0}const x=globalThis.__zod_globalConfig?.postProcessor;return x&&x(f),f}return Object.defineProperty(h,"init",{value:c}),Object.defineProperty(h,Symbol.hasInstance,{value:d=>i?.Parent&&d instanceof i.Parent?!0:d?._zod?.traits?.has(n)}),Object.defineProperty(h,"name",{value:n}),h}class Ei extends Error{constructor(){super("Encountered Promise during synchronous parse. Use .parseAsync() instead.")}}class Fu extends Error{constructor(e){super(`Encountered unidirectional transform during encode: ${e}`),this.name="ZodEncodeError"}}(kc=globalThis).__zod_globalConfig??(kc.__zod_globalConfig={});const bn=globalThis.__zod_globalConfig;function In(n){return n&&Object.assign(bn,n),bn}function ef(){const n=this._zod;return n.message??(n.message=JSON.stringify(n.def,Va,2)),n.message}function tf(n){this._zod.message=n}const nf={get:ef,set:tf,enumerable:!0,configurable:!0},ca={value:void 0,enumerable:!1},Hc=new WeakSet([Object.prototype,Error.prototype]),sf=(n,e)=>{n.name="$ZodError",ca.value=e,Object.defineProperty(n,"issues",ca),ca.value=void 0,Object.defineProperty(n,"message",nf);const t=Object.getPrototypeOf(n);Hc.has(t)||(Hc.add(t),Object.defineProperty(t,"toString",{configurable:!0,enumerable:!1,get(){const i=()=>this.message;return Object.defineProperty(this,"toString",{value:i,configurable:!0,writable:!0}),i},set(i){Object.defineProperty(this,"toString",{value:i,configurable:!0,writable:!0})}}))},rf=te("$ZodError",sf);function af(n,e,t){return Object.prototype.hasOwnProperty.call(n,e)||(e==="__proto__"?Object.defineProperty(n,e,{value:t(),writable:!0,enumerable:!0,configurable:!0}):n[e]=t()),n[e]}function of(n,e=t=>t.message){const t={},i=[];for(const s of n.issues)s.path.length>0?af(t,s.path[0],()=>[]).push(e(s)):i.push(e(s));return{formErrors:i,fieldErrors:t}}function cf(n,e=t=>t.message){const t={_errors:[]},i=(s,r=[])=>{for(const a of s.issues)if(a.code==="invalid_union"&&a.errors.length)a.errors.map(o=>i({issues:o},[...r,...a.path]));else if(a.code==="invalid_key")i({issues:a.issues},[...r,...a.path]);else if(a.code==="invalid_element")i({issues:a.issues},[...r,...a.path]);else{const o=[...r,...a.path];if(o.length===0)t._errors.push(e(a));else{let c=t,l=0;for(;l<o.length;){const u=o[l],h=l===o.length-1;if(u==="_errors"){h&&c._errors.push(e(a)),l++;continue}Object.prototype.hasOwnProperty.call(c,u)||Object.defineProperty(c,u,{value:{_errors:[]},enumerable:!0,writable:!0,configurable:!0});const d=c[u];h&&d._errors.push(e(a)),c=d,l++}}}};return i(n),t}function Kr(n,e){return{callee:e?.callee??n,Err:e?.Err}}const Yo=n=>{const e=(t,i,s,r)=>{const a=s?{...s,async:!1}:{async:!1},o=t._zod.run({value:i,issues:[]},a);if(o instanceof Promise)throw new Ei;if(o.issues.length){const c=new(r?.Err??n)(o.issues.map(l=>ci(l,a,In())));throw Pu(c,r?.callee??e),c}return o.value};return e},Ko=n=>{const e=async(t,i,s,r)=>{const a=s?{...s,async:!0}:{async:!0};let o=t._zod.run({value:i,issues:[]},a);if(o instanceof Promise&&(o=await o),o.issues.length){const c=new(r?.Err??n)(o.issues.map(l=>ci(l,a,In())));throw Pu(c,r?.callee??e),c}return o.value};return e},Jo=n=>(e,t,i)=>{const s=i?{...i,async:!1}:{async:!1},r=e._zod.run({value:t,issues:[]},s);if(r instanceof Promise)throw new Ei;return r.issues.length?zu(n,r.issues,s):{success:!0,data:r.value}};function zu(n,e,t){let i;return{success:!1,get error(){return i||(i=new n(e.map(s=>ci(s,t,In()))),e=void 0,t=void 0),i},set error(s){i=s,e=void 0,t=void 0}}}const jo=n=>async(e,t,i)=>{const s=i?{...i,async:!0}:{async:!0};let r=e._zod.run({value:t,issues:[]},s);return r instanceof Promise&&(r=await r),r.issues.length?zu(n,r.issues,s):{success:!0,data:r.value}},lf=Symbol.for("zod.compile.invalid"),uf=Symbol.for("zod.compile.fallback"),df=((n,e,t)=>{const i=n._zod.bag.validator;if(i!==void 0){if(i(e)!==lf)return!0;if(i.definite===!0&&t===void 0)return!1}return hf(n,e,t)});function hf(n,e,t){const i=t?{...t,async:!1,abortEarly:!0}:{async:!1,abortEarly:!0},s=n._zod.bag.fallbackRun;let r;if(s?(i[uf]=!0,r=s({value:e,issues:[]},i)):r=n._zod.run({value:e,issues:[]},i),r instanceof Promise)throw new Ei;return r.issues.length===0}const ff=async(n,e,t)=>{const i=t?{...t,async:!0,abortEarly:!0}:{async:!0,abortEarly:!0};let s=n._zod.run({value:e,issues:[]},i);return s instanceof Promise&&(s=await s),s.issues.length===0},pf=n=>{const e=Yo(n),t=(i,s,r,a)=>{const o=r?{...r,direction:"backward"}:{direction:"backward"};return e(i,s,o,Kr(t,a))};return t},mf=n=>{const e=Yo(n),t=(i,s,r,a)=>e(i,s,r,Kr(t,a));return t},gf=n=>{const e=Ko(n),t=async(i,s,r,a)=>{const o=r?{...r,direction:"backward"}:{direction:"backward"};return await e(i,s,o,Kr(t,a))};return t},_f=n=>{const e=Ko(n),t=async(i,s,r,a)=>await e(i,s,r,Kr(t,a));return t},vf=n=>(e,t,i)=>{const s=i?{...i,direction:"backward"}:{direction:"backward"};return Jo(n)(e,t,s)},Sf=n=>(e,t,i)=>Jo(n)(e,t,i),xf=n=>async(e,t,i)=>{const s=i?{...i,direction:"backward"}:{direction:"backward"};return jo(n)(e,t,s)},Mf=n=>async(e,t,i)=>jo(n)(e,t,i),yf=/^[cC][0-9a-z]{6,}$/,bf=/^[0-9a-z]+$/,Ef=/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/,wf=/^[0-9a-vA-V]{20}$/,Tf=/^[A-Za-z0-9]{27}$/,Af=/^[a-zA-Z0-9_-]{21}$/;function Rf(n){return new RegExp(`^[a-zA-Z0-9_-]{${n}}$`)}const Cf=/^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,Pf=/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,Vc=n=>n?new RegExp(`^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-${n}[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$`):/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,Lf=/^(?:[A-Za-z0-9_'+\-]+\.)*[A-Za-z0-9_'+\-]*[A-Za-z0-9_+-]@(?:[A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/,If="^(?=[\\s\\S]*[\\p{Extended_Pictographic}\\p{Regional_Indicator}\\u20E3])[\\p{Extended_Pictographic}\\p{Emoji_Component}]+$";function Df(){return new RegExp(If,"u")}const Nf=/^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,Uf=/^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))$/,Of=/^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/([0-9]|[1-2][0-9]|3[0-2])$/,Ff=/^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/,zf=/^$|^(?:[0-9a-zA-Z+/]{4})*(?:(?:[0-9a-zA-Z+/]{2}==)|(?:[0-9a-zA-Z+/]{3}=))?$/,Bf=/^(?:[A-Za-z0-9_-]{4})*(?:[A-Za-z0-9_-]{2,3})?$/,kf=/^https?$/,Gf=/^\+[1-9]\d{6,14}$/,Bu="(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))";function Hf(n){return new RegExp(`^${n}$`)}const Vf=Hf(Bu);function $a(n){const e="(?:[01]\\d|2[0-3]):[0-5]\\d";return typeof n.precision=="number"?n.precision===-1?`${e}`:n.precision===0?`${e}:[0-5]\\d`:`${e}:[0-5]\\d\\.\\d{${n.precision}}`:n.seconds?`${e}:[0-5]\\d(?:\\.\\d+)?`:`${e}(?::[0-5]\\d(?:\\.\\d+)?)?`}function Wf(n){return new RegExp(`^${$a(n)}$`)}function $f(n){const e=["Z"];n.offset&&e.push("([+-](?:[01]\\d|2[0-3]):[0-5]\\d)");const t=`${$a({precision:n.precision,seconds:!0})}(?:${e.join("|")})`,i=n.local?`${t}|${$a({precision:n.precision})}`:t;return new RegExp(`^${Bu}T(?:${i})$`)}const Xf=/^[\s\S]{0,}$/,Zf=/^-?\d+$/,Qo=/^-?\d+(?:\.\d+)?$/,qf=/^(?:true|false)$/i,Yf=/^[^A-Z]*$/,Kf=/^[^a-z]*$/,en=te("$ZodCheck",(n,e)=>{var t;n._zod??(n._zod={}),n._zod.def=e,(t=n._zod).onattach??(t.onattach=[])}),ec=n=>{const e=n.value;return!Rh(e)&&e.length!==void 0},Nr={number:"number",bigint:"bigint",object:"date"},ku=te("$ZodCheckLessThan",(n,e)=>{en.init(n,e);const t=Nr[typeof e.value];n._zod.check=i=>{(e.inclusive?i.value<=e.value:i.value<e.value)||i.issues.push({origin:Nr[typeof i.value]??t,code:"too_big",maximum:typeof e.value=="object"?e.value.getTime():e.value,input:i.value,inclusive:e.inclusive,inst:n,continue:!e.abort})}}),Gu=te("$ZodCheckGreaterThan",(n,e)=>{en.init(n,e);const t=Nr[typeof e.value];n._zod.check=i=>{(e.inclusive?i.value>=e.value:i.value>e.value)||i.issues.push({origin:Nr[typeof i.value]??t,code:"too_small",minimum:typeof e.value=="object"?e.value.getTime():e.value,input:i.value,inclusive:e.inclusive,inst:n,continue:!e.abort})}}),Jf=te("$ZodCheckMultipleOf",(n,e)=>{en.init(n,e),n._zod.check=t=>{if(typeof t.value!=typeof e.value)throw new Error("Cannot mix number and bigint in multiple_of check.");(typeof t.value=="bigint"?e.value!==BigInt(0)&&t.value%e.value===BigInt(0):Ch(t.value,e.value)===0)||t.issues.push({origin:typeof t.value,code:"not_multiple_of",divisor:e.value,input:t.value,inst:n,continue:!e.abort})}}),jf=te("$ZodCheckNumberFormat",(n,e)=>{en.init(n,e),e.format=e.format||"float64";const t=e.format?.includes("int"),i=t?"int":"number",[s,r]=Du[e.format];n._zod.check=a=>{const o=a.value;if(t){if(!Number.isInteger(o)){a.issues.push({expected:i,format:e.format,code:"invalid_type",continue:!1,input:o,inst:n});return}if(!Number.isSafeInteger(o)){o>0?a.issues.push({input:o,code:"too_big",maximum:Number.MAX_SAFE_INTEGER,note:"Integers must be within the safe integer range.",inst:n,origin:i,inclusive:!0,continue:!e.abort}):a.issues.push({input:o,code:"too_small",minimum:Number.MIN_SAFE_INTEGER,note:"Integers must be within the safe integer range.",inst:n,origin:i,inclusive:!0,continue:!e.abort});return}}o<s&&a.issues.push({origin:"number",input:o,code:"too_small",minimum:s,inclusive:!0,inst:n,continue:!e.abort}),o>r&&a.issues.push({origin:"number",input:o,code:"too_big",maximum:r,inclusive:!0,inst:n,continue:!e.abort})}}),Qf=te("$ZodCheckMaxLength",(n,e)=>{var t;en.init(n,e),(t=n._zod.def).when??(t.when=ec),n._zod.check=i=>{const s=i.value,r=s.length;if((typeof s=="string"&&r>e.maximum?Zo(s):r)<=e.maximum)return;const o=qo(s);i.issues.push({origin:o,code:"too_big",maximum:e.maximum,inclusive:!0,input:s,inst:n,continue:!e.abort})}}),ep=te("$ZodCheckMinLength",(n,e)=>{var t;en.init(n,e),(t=n._zod.def).when??(t.when=ec),n._zod.check=i=>{const s=i.value,r=s.length;if((typeof s=="string"&&r>=e.minimum&&r<e.minimum*2?Zo(s):r)>=e.minimum)return;const o=qo(s);i.issues.push({origin:o,code:"too_small",minimum:e.minimum,inclusive:!0,input:s,inst:n,continue:!e.abort})}}),tp=te("$ZodCheckLengthEquals",(n,e)=>{var t;en.init(n,e),(t=n._zod.def).when??(t.when=ec),n._zod.check=i=>{const s=i.value,r=s.length,a=typeof s=="string"&&r>=e.length&&r<=e.length*2?Zo(s):r;if(a===e.length)return;const o=qo(s),c=a>e.length;i.issues.push({origin:o,...c?{code:"too_big",maximum:e.length}:{code:"too_small",minimum:e.length},inclusive:!0,exact:!0,input:i.value,inst:n,continue:!e.abort})}}),Jr=te("$ZodCheckStringFormat",(n,e)=>{var t,i;en.init(n,e),e.pattern?(t=n._zod).check??(t.check=s=>{e.pattern.lastIndex=0,!e.pattern.test(s.value)&&s.issues.push({origin:"string",code:"invalid_format",format:e.format,input:s.value,...e.pattern?{pattern:e.pattern.toString()}:{},inst:n,continue:!e.abort})}):(i=n._zod).check??(i.check=()=>{})}),np=te("$ZodCheckRegex",(n,e)=>{Jr.init(n,e),n._zod.check=t=>{e.pattern.lastIndex=0,!e.pattern.test(t.value)&&t.issues.push({origin:"string",code:"invalid_format",format:"regex",input:t.value,pattern:e.pattern.toString(),inst:n,continue:!e.abort})}}),ip=te("$ZodCheckLowerCase",(n,e)=>{e.pattern??(e.pattern=Yf),Jr.init(n,e)}),sp=te("$ZodCheckUpperCase",(n,e)=>{e.pattern??(e.pattern=Kf),Jr.init(n,e)}),rp=te("$ZodCheckIncludes",(n,e)=>{en.init(n,e);const t=qr(e.includes),i=new RegExp(typeof e.position=="number"?`^.{${e.position},}${t}`:t);e.pattern=i,n._zod.check=s=>{s.value.includes(e.includes,e.position)||s.issues.push({origin:"string",code:"invalid_format",format:"includes",includes:e.includes,input:s.value,inst:n,continue:!e.abort})}}),ap=te("$ZodCheckStartsWith",(n,e)=>{en.init(n,e);const t=new RegExp(`^${qr(e.prefix)}.*`);e.pattern??(e.pattern=t),n._zod.check=i=>{i.value.startsWith(e.prefix)||i.issues.push({origin:"string",code:"invalid_format",format:"starts_with",prefix:e.prefix,input:i.value,inst:n,continue:!e.abort})}}),op=te("$ZodCheckEndsWith",(n,e)=>{en.init(n,e);const t=new RegExp(`.*${qr(e.suffix)}$`);e.pattern??(e.pattern=t),n._zod.check=i=>{i.value.endsWith(e.suffix)||i.issues.push({origin:"string",code:"invalid_format",format:"ends_with",suffix:e.suffix,input:i.value,inst:n,continue:!e.abort})}}),cp=te("$ZodCheckOverwrite",(n,e)=>{en.init(n,e),n._zod.check=t=>{t.value=e.tx(t.value)}});class lp{constructor(e=[],t={}){this.content=[],this.indent=0,this.args=e,this.closed=t}indented(e){this.indent+=1;try{e(this)}finally{this.indent-=1}}write(e){if(typeof e=="function"){e(this,{execution:"sync"}),e(this,{execution:"async"});return}const i=e.split(`
`).filter(a=>a),s=Math.min(...i.map(a=>a.length-a.trimStart().length)),r=i.map(a=>a.slice(s)).map(a=>" ".repeat(this.indent*2)+a);for(const a of r)this.content.push(a)}compile(){const e=Function,t=this?.content??[""];return new e(...Object.keys(this.closed),`return function (${this.args.join(", ")}) {
${t.join(`
`)}
};`)(...Object.values(this.closed))}}const up={major:4,minor:6,patch:7},yt=te("$ZodType",(n,e)=>{var t;n??(n={}),n._zod.def=e,n._zod.bag=n._zod.bag||{},n._zod.version=up;const i=n._zod.def.checks,s=n._zod.traits.has("$ZodCheck")?[n,...i??[]]:i?.length?[...i]:[];for(const r of s)for(const a of r._zod.onattach)a(n);if(s.length===0)(t=n._zod).deferred??(t.deferred=[]),n._zod.deferred?.push(()=>{n._zod.run=n._zod.parse});else{const r=(o,c,l)=>{if(o.memo)return o;let u=Hn(o),h;for(const d of c){if(d._zod.def.when){if(Vh(o)||!d._zod.def.when(o))continue}else if(u)continue;const f=o.issues.length,g=d._zod.check(o);if(g instanceof Promise&&l?.async===!1)throw new Ei;if(h||g instanceof Promise)h=(h??Promise.resolve()).then(async()=>{await g,o.issues.length!==f&&(Wa(o.issues,f,n),u||(u=Hn(o,f)))});else{if(o.issues.length===f)continue;Wa(o.issues,f,n),u||(u=Hn(o,f))}}return h?h.then(()=>o):o},a=(o,c,l)=>{if(Hn(o))return o.aborted=!0,o;const u=r(c,s,l);if(u instanceof Promise){if(l.async===!1)throw new Ei;return u.then(h=>n._zod.parse(h,l))}return n._zod.parse(u,l)};n._zod.run=(o,c)=>{if(c.skipChecks)return n._zod.parse(o,c);if(c.direction==="backward"){const u=n._zod.parse({value:o.value,issues:[]},{...c,skipChecks:!0});return u instanceof Promise?u.then(h=>a(h,o,c)):a(u,o,c)}const l=n._zod.parse(o,c);if(l instanceof Promise){if(c.async===!1)throw new Ei;return l.then(u=>r(u,s,c))}return r(l,s,c)}}},{get"~standard"(){return Uu(this,"~standard",Vu(this))},set"~standard"(n){li(this,"~standard",n)}}),Hu=(n,e)=>n.issues.length?{issues:n.issues.map(t=>ci(t,e,In()))}:{value:n.value};async function dp(n,e){const t={async:!0};return Hu(await n._zod.run({value:e,issues:[]},t),t)}function Vu(n){return{validate:e=>{const t={async:!1};try{const i=n._zod.run({value:e,issues:[]},t);if(!(i instanceof Promise))return Hu(i,t)}catch{}return dp(n,e)},vendor:"zod",version:1}}const tc=te("$ZodString",(n,e)=>{yt.init(n,e),n._zod.pattern=e.pattern??Xf,n._zod.parse=(t,i)=>{if(e.coerce)try{t.value=String(t.value)}catch{}return typeof t.value=="string"||t.issues.push({expected:"string",code:"invalid_type",input:t.value,inst:n}),t}}),mt=te("$ZodStringFormat",(n,e)=>{Jr.init(n,e),tc.init(n,e)}),hp=te("$ZodGUID",(n,e)=>{e.pattern??(e.pattern=Pf),mt.init(n,e)}),fp=te("$ZodUUID",(n,e)=>{if(e.version){const i={v1:1,v2:2,v3:3,v4:4,v5:5,v6:6,v7:7,v8:8}[e.version];if(i===void 0)throw new Error(`Invalid UUID version: "${e.version}"`);e.pattern??(e.pattern=Vc(i))}else e.pattern??(e.pattern=Vc());mt.init(n,e)}),pp=te("$ZodEmail",(n,e)=>{e.pattern??(e.pattern=Lf),mt.init(n,e)}),Wu=1,Ur=2;function $u(n){try{return typeof URL<"u"&&typeof URL.canParse=="function"?URL.canParse(n):(new URL(n),!0)}catch{return!1}}function mp(n,e){return!("normalize"in e)&&!("hostname"in e)&&!("protocol"in e)?$u(n)||Ur:gp(n,e)}function gp(n,e){if(!e.normalize&&e.protocol?.source===kf.source&&!/^https?:\/\//i.test(n))return Wu;try{if(typeof URL<"u"){const t=URL;if(typeof t.parse=="function")return t.parse(n)??Ur}return new URL(n)}catch{return Ur}}const _p=/[\t\n\r]/g;function Wc(n){return n.replace(_p,"")}function vp(n,e){return e.lastIndex=0,e.test(n.hostname)}function Sp(n,e){return e.lastIndex=0,e.test(n.protocol.endsWith(":")?n.protocol.slice(0,-1):n.protocol)}const xp=te("$ZodURL",(n,e)=>{mt.init(n,e),n._zod.check=t=>{try{const i=t.value.trim(),s=mp(i,e);if(s===Wu){t.issues.push({code:"invalid_format",format:"url",note:"Invalid URL format",input:t.value,inst:n,continue:!e.abort});return}if(s===Ur){t.issues.push({code:"invalid_format",format:"url",input:t.value,inst:n,continue:!e.abort});return}if(s===!0){t.value=Wc(i);return}e.hostname&&!vp(s,e.hostname)&&t.issues.push({code:"invalid_format",format:"url",note:"Invalid hostname",pattern:e.hostname.source,input:t.value,inst:n,continue:!e.abort}),e.protocol&&!Sp(s,e.protocol)&&t.issues.push({code:"invalid_format",format:"url",note:"Invalid protocol",pattern:e.protocol.source,input:t.value,inst:n,continue:!e.abort}),t.value=e.normalize?s.href:Wc(i);return}catch{t.issues.push({code:"invalid_format",format:"url",input:t.value,inst:n,continue:!e.abort})}}}),Mp=te("$ZodEmoji",(n,e)=>{e.pattern??(e.pattern=Df()),mt.init(n,e)}),yp=te("$ZodNanoID",(n,e)=>{if(e.length!==void 0&&(!Number.isInteger(e.length)||e.length<1))throw new Error(`Invalid nanoid length: ${e.length}`);e.pattern??(e.pattern=e.length===void 0?Af:Rf(e.length)),mt.init(n,e)}),bp=te("$ZodCUID",(n,e)=>{e.pattern??(e.pattern=yf),mt.init(n,e)}),Ep=te("$ZodCUID2",(n,e)=>{e.pattern??(e.pattern=bf),mt.init(n,e)}),wp=te("$ZodULID",(n,e)=>{e.pattern??(e.pattern=Ef),mt.init(n,e)}),Tp=te("$ZodXID",(n,e)=>{e.pattern??(e.pattern=wf),mt.init(n,e)}),Ap=te("$ZodKSUID",(n,e)=>{e.pattern??(e.pattern=Tf),mt.init(n,e)}),Rp=te("$ZodISODateTime",(n,e)=>{e.pattern??(e.pattern=$f(e)),mt.init(n,e)}),Cp=te("$ZodISODate",(n,e)=>{e.pattern??(e.pattern=Vf),mt.init(n,e)}),Pp=te("$ZodISOTime",(n,e)=>{e.pattern??(e.pattern=Wf(e)),mt.init(n,e)}),Lp=te("$ZodISODuration",(n,e)=>{e.pattern??(e.pattern=Cf),mt.init(n,e)}),Ip=te("$ZodIPv4",(n,e)=>{e.pattern??(e.pattern=Nf),mt.init(n,e)}),Dp=/^[0-9a-fA-F:.]+$/;function Xu(n){return Dp.test(n)?$u(`http://[${n}]`):!1}const Np=te("$ZodIPv6",(n,e)=>{e.pattern??(e.pattern=Uf),mt.init(n,e),n._zod.check=t=>{Xu(t.value)||t.issues.push({code:"invalid_format",format:"ipv6",input:t.value,inst:n,continue:!e.abort})}}),Up=te("$ZodCIDRv4",(n,e)=>{e.pattern??(e.pattern=Of),mt.init(n,e)});function Op(n){const e=n.split("/");if(e.length!==2)return!1;const[t,i]=e;if(!i)return!1;const s=Number(i);return`${s}`!==i||s<0||s>128?!1:Xu(t)}const Fp=te("$ZodCIDRv6",(n,e)=>{e.pattern??(e.pattern=Ff),mt.init(n,e),n._zod.check=t=>{Op(t.value)||t.issues.push({code:"invalid_format",format:"cidrv6",input:t.value,inst:n,continue:!e.abort})}});function Zu(n){if(n==="")return!0;if(/\s/.test(n)||n.length%4!==0)return!1;try{return atob(n),!0}catch{return!1}}const qu=/^[0-9a-zA-Z+/]*={0,2}$/,zp=te("$ZodBase64",(n,e)=>{e.pattern??(e.pattern=qu),mt.init(n,e),n._zod.check=t=>{Zu(t.value)||t.issues.push({code:"invalid_format",format:"base64",input:t.value,inst:n,continue:!e.abort})}}),nc=/^[A-Za-z0-9_-]*$/;function Bp(n){if(!nc.test(n))return!1;const e=n.replace(/[-_]/g,i=>i==="-"?"+":"/"),t=e.padEnd(Math.ceil(e.length/4)*4,"=");return Zu(t)}const kp=te("$ZodBase64URL",(n,e)=>{e.pattern??(e.pattern=nc),mt.init(n,e),n._zod.check=t=>{Bp(t.value)||t.issues.push({code:"invalid_format",format:"base64url",input:t.value,inst:n,continue:!e.abort})}}),Gp=te("$ZodE164",(n,e)=>{e.pattern??(e.pattern=Gf),mt.init(n,e)});function Hp(n,e=null){try{const t=n.split(".");if(t.length!==3)return!1;const[i]=t;if(!i)return!1;const s=JSON.parse(atob(i));return!("typ"in s&&s?.typ!=="JWT"||!s.alg||e&&(!("alg"in s)||s.alg!==e))}catch{return!1}}const Vp=te("$ZodJWT",(n,e)=>{mt.init(n,e),n._zod.check=t=>{Hp(t.value,e.alg)||t.issues.push({code:"invalid_format",format:"jwt",input:t.value,inst:n,continue:!e.abort})}}),Yu=te("$ZodNumber",(n,e)=>{yt.init(n,e),n._zod.pattern=Qo,n._zod.parse=(t,i)=>{if(e.coerce)try{t.value=Number(t.value)}catch{}const s=t.value;if(typeof s=="number"&&!Number.isNaN(s)&&Number.isFinite(s))return t;const r=typeof s=="number"?Number.isNaN(s)?"NaN":Number.isFinite(s)?void 0:String(s):void 0;return t.issues.push({expected:"number",code:"invalid_type",input:s,inst:n,...r?{received:r}:{}}),t}}),Wp=te("$ZodNumberFormat",(n,e)=>{jf.init(n,e),Yu.init(n,e)}),$p=te("$ZodBoolean",(n,e)=>{yt.init(n,e),n._zod.pattern=qf,n._zod.parse=(t,i)=>{if(e.coerce)try{t.value=!!t.value}catch{}const s=t.value;return typeof s=="boolean"||t.issues.push({expected:"boolean",code:"invalid_type",input:s,inst:n}),t}}),Xp=te("$ZodUnknown",(n,e)=>{yt.init(n,e),n._zod.parse=t=>t}),Zp=te("$ZodNever",(n,e)=>{yt.init(n,e),n._zod.parse=(t,i)=>(t.issues.push({expected:"never",code:"invalid_type",input:t.value,inst:n}),t)});function qp(n,e){const t=Bc(n._zod.def.checks);if(!t.length)return;const i=Math.min(...t.map(r=>r[0])),s=n._zod.parse;n._zod.parse=(r,a)=>{const o=e(r.value);if(o>i&&!a?.skipChecks&&a?.direction!=="backward"){for(const[c,l]of Bc(n._zod.def.checks))if(o>c&&l._zod.def.when(r)){const u=r.issues.length;return l._zod.check(r),r.issues[u].continue=!1,Wa(r.issues,u,n),r}}return s(r,a)}}const Yp=n=>Array.isArray(n)?n.length:-1;function $c(n,e,t){n.issues.length&&e.issues.push(...Ki(t,n.issues)),e.value[t]=n.value}const Kp=te("$ZodArray",(n,e)=>{yt.init(n,e);const t=bn.memoizer;t?.attach(n),n._zod.parse=(i,s)=>{const r=i.value;if(!Array.isArray(r))return i.issues.push({expected:"array",code:"invalid_type",input:r,inst:n}),i;i.value=t?t.alloc(n,i,Array(r.length),s):Array(r.length);const a=[],o=s?.abortEarly;for(let c=0;c<r.length;c++){const l=r[c],u=e.element._zod.run({value:l,issues:[]},s);if(u instanceof Promise)a.push(u.then(h=>$c(h,i,c)));else if($c(u,i,c),o&&u.issues.length!==0&&Hn(u))break}return a.length?Promise.all(a).then(()=>i):i},qp(n,Yp)});function Or(n,e,t,i,s,r){const a=t in i,o=r==="optional";if(!(!a&&o&&s==="optional")){if(n.issues.length){if(s!==void 0&&o&&!a)return;e.issues.push(...Ki(t,n.issues))}if(!a&&s===void 0){n.issues.length||e.issues.push({code:"invalid_type",expected:"nonoptional",input:void 0,path:[t]});return}n.value===void 0?(a||s==="defaulted"&&!o)&&(e.value[t]=void 0):e.value[t]=n.value}}const Jp=[];function Ku(n){const e=Object.keys(n.shape),t=Object.getOwnPropertySymbols(n.shape),i=t.length?t:Jp,s=i.length?[...e,...i]:e;for(const a of s)if(!n.shape?.[a]?._zod?.traits?.has("$ZodType"))throw new Error(`Invalid element at key "${String(a)}": expected a Zod schema`);const r=Uh(n.shape);return{...n,allKeys:s,symbolKeys:i,keySet:new Set(e),numKeys:e.length,optionalKeys:new Set(r)}}function Ju(n,e,t,i,s,r,a){const o=[],c=s.keySet,l=s.catchall._zod,u=l.def.type,h=l.optin,d=l.optout;let f=0;for(const g in e){if(a&&t.issues.length!==f){if(Hn(t,f))break;f=t.issues.length}if(c.has(g))continue;if(g==="__proto__"){u==="never"&&o.push(g);continue}if(u==="never"){o.push(g);continue}const x=l.run({value:e[g],issues:[]},i);x instanceof Promise?n.push(x.then(p=>Or(p,t,g,e,h,d))):Or(x,t,g,e,h,d)}return o.length&&t.issues.push({code:"unrecognized_keys",keys:o,input:e,inst:r,continue:!0}),n.length?Promise.all(n).then(()=>t):t}const jp=te("$ZodObject",(n,e)=>{yt.init(n,e);const t=Object.getOwnPropertyDescriptor(e,"shape"),i=t?.get?t.get.raw:e.shape??{};if(i){const l=()=>{const u={...i};return Object.defineProperty(e,"shape",{value:u}),l.raw=u,u};l.raw=i,Object.defineProperty(e,"shape",{get:l})}const s=$o(()=>Ku(e));at(n,"propValues",l=>{const u=l.def.shape,h={};for(const d in u){const f=u[d]._zod;if(f.values){Object.prototype.hasOwnProperty.call(h,d)||fi(h,d,new Set);for(const g of f.values)h[d].add(g);f.optin!==void 0&&h[d].add(void 0)}}return h});const r=Dr,a=e.catchall;let o;const c=bn.memoizer;c?.attach(n),n._zod.parse=(l,u)=>{o??(o=s.value);const h=l.value;if(!r(h))return l.issues.push({expected:"object",code:"invalid_type",input:h,inst:n}),l;l.value=c?c.alloc(n,l,{},u):{};const d=[],f=o.shape,g=u?.abortEarly;let x=l.issues.length;for(const p of o.allKeys){if(g&&l.issues.length!==x){if(Hn(l,x))break;x=l.issues.length}if(p==="__proto__")continue;const m=f[p],S=m._zod.optin,T=m._zod.optout,y=m._zod.run({value:h[p],issues:[]},u);y instanceof Promise?d.push(y.then(w=>Or(w,l,p,h,S,T))):Or(y,l,p,h,S,T)}return a?Ju(d,h,l,u,s.value,n,g===!0):d.length?Promise.all(d).then(()=>l):l}}),Qp=te("$ZodObjectJIT",(n,e)=>{jp.init(n,e);const t=n._zod.parse,i=$o(()=>Ku(e)),s=bn.memoizer,r=f=>{const g=i.value,x=g.symbolKeys,p=new lp(["payload","ctx"],{shape:f,inst:n,memo:s,syms:x}),m=w=>`shape[${w}]._zod.run({ value: input[${w}], issues: [] }, ctx)`,S=(w,E)=>`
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
          }`;p.write("const input = payload.value;");const T=Object.create(null);let y=0;for(const w of g.allKeys)T[w]=`key_${y++}`;p.write(s?"const newResult = memo.alloc(inst, payload, {}, ctx);":"const newResult = {};");for(const w of g.allKeys){if(w==="__proto__")continue;const E=T[w],_=typeof w=="symbol"?`syms[${x.indexOf(w)}]`:Lh(w),b=`${_} in input`,D=f[w],R=D?._zod?.optin,I=R!==void 0,O=D?._zod?.optout==="optional";if(p.write(`const ${E} = ${m(_)};`),I&&O){const $=R==="optional"?`${E}_present`:`${E}.value !== undefined || ${E}_present`;p.write(`
        const ${E}_present = ${b};
        if (!${E}.issues.length || ${E}_present) {
          if (${E}.issues.length) {${S(E,_)}
          }

          if (${$}) {
            newResult[${_}] = ${E}.value;
          }
        }

      `)}else I?(p.write(`
        if (${E}.issues.length) {${S(E,_)}
        }
      `),R==="defaulted"?p.write(`newResult[${_}] = ${E}.value;`):p.write(`
        if (${E}.value !== undefined || ${b}) {
          newResult[${_}] = ${E}.value;
        }
      `)):p.write(`
        const ${E}_present = ${b};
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

      `)}return p.write("payload.value = newResult;"),p.write("return payload;"),p.compile()};let a;const o=Dr,c=!bn.jitless,u=c&&Dh.value,h=e.catchall;let d;n._zod.parse=(f,g)=>{d??(d=i.value);const x=f.value;return o(x)?c&&u&&g?.async===!1&&g.jitless!==!0?(a||(a=r(e.shape)),f=a(f,g),h?Ju([],x,f,g,d,n,g?.abortEarly===!0):f):t(f,g):(f.issues.push({expected:"object",code:"invalid_type",input:x,inst:n}),f)}});function Xc(n,e,t,i){for(const r of n)if(r.issues.length===0)return e.value=r.value,e;const s=n.filter(r=>!Hn(r));return s.length===1?(e.value=s[0].value,s[0]):(e.issues.push({code:"invalid_union",input:e.value,inst:t,errors:n.map(r=>r.issues.map(a=>ci(a,i,In())))}),e)}const em=te("$ZodUnion",(n,e)=>{yt.init(n,e),at(n,"optin",i=>i.def.options.some(s=>s._zod.optin==="defaulted")?"defaulted":i.def.options.some(s=>s._zod.optin!==void 0)?"optional":void 0),at(n,"optout",i=>i.def.options.some(s=>s._zod.optout==="optional")?"optional":void 0),at(n,"values",i=>{if(i.def.options.every(s=>s._zod.values))return new Set(i.def.options.flatMap(s=>Array.from(s._zod.values)))}),at(n,"pattern",i=>{if(i.def.options.every(s=>s._zod.pattern)){const s=i.def.options.map(r=>r._zod.pattern);return new RegExp(`^(${s.map(r=>Xo(r.source)).join("|")})$`)}});const t=e.options.length===1?e.options[0]._zod.run:null;n._zod.parse=(i,s)=>{if(t)return t(i,s);let r=!1;const a=[];for(const o of e.options){const c=o._zod.run({value:i.value,issues:[]},s);if(c instanceof Promise)a.push(c),r=!0;else{if(c.issues.length===0)return c;a.push(c)}}return r?Promise.all(a).then(o=>Xc(o,i,n,s)):Xc(a,i,n,s)}}),tm=te("$ZodIntersection",(n,e)=>{yt.init(n,e),n._zod.parse=(t,i)=>{const s=t.value,r=e.left._zod.run({value:s,issues:[]},i),a=e.right._zod.run({value:s,issues:[]},i);return r instanceof Promise||a instanceof Promise?Promise.all([r,a]).then(([c,l])=>Zc(t,c,l)):Zc(t,r,a)}});function Xa(n,e){if(n===e)return{valid:!0,data:n};if(n instanceof Date&&e instanceof Date&&+n==+e)return{valid:!0,data:n};if(Qi(n)&&Qi(e)){const t=Object.keys(e),i=Object.keys(n).filter(r=>t.indexOf(r)!==-1),s={...n,...e};Object.prototype.hasOwnProperty.call(s,"__proto__")&&delete s.__proto__;for(const r of i){if(r==="__proto__")continue;const a=Xa(n[r],e[r]);if(!a.valid)return{valid:!1,mergeErrorPath:[r,...a.mergeErrorPath]};s[r]=a.data}return{valid:!0,data:s}}if(Array.isArray(n)&&Array.isArray(e)){if(n.length!==e.length)return{valid:!1,mergeErrorPath:[]};const t=[];for(let i=0;i<n.length;i++){const s=n[i],r=e[i],a=Xa(s,r);if(!a.valid)return{valid:!1,mergeErrorPath:[i,...a.mergeErrorPath]};t.push(a.data)}return{valid:!0,data:t}}return{valid:!1,mergeErrorPath:[]}}function Zc(n,e,t){const i=new Map;let s;const r=new Map,a=(l,u)=>{let h;if(l.code==="unrecognized_keys"&&!l.path?.length)s??(s=l),h=l.keys;else if(l.code==="invalid_key"&&l.origin==="record"&&l.path?.length===1){const d=String(l.path[0]);r.has(d)||r.set(d,l),h=[d]}else return!1;for(const d of h)i.has(d)||i.set(d,{}),i.get(d)[u]=!0;return!0};for(const l of e.issues)a(l,"l")||n.issues.push(l);for(const l of t.issues)a(l,"r")||n.issues.push(l);const o=[...i].filter(([,l])=>l.l&&l.r).map(([l])=>l);if(o.length){const l=s?o.filter(u=>s.keys.includes(u)):[];l.length&&n.issues.push({...s,keys:l});for(const u of o)!l.includes(u)&&r.has(u)&&n.issues.push(r.get(u))}const c=Xa(e.value,t.value);if(!c.valid){if(Hn(n))return n;throw new Error(`Unmergable intersection. Error path: ${JSON.stringify(c.mergeErrorPath)}`)}return n.value=c.data,n}const nm=te("$ZodRecord",(n,e)=>{yt.init(n,e);const t=bn.memoizer;t?.attach(n),n._zod.parse=(i,s)=>{const r=i.value;if(!Qi(r))return i.issues.push({expected:"record",code:"invalid_type",input:r,inst:n}),i;const a=[],o=e.keyType._zod.values;if(o&&!e.partial){i.value=t?t.alloc(n,i,{},s):{};const c=new Set;for(const u of o)if(typeof u=="string"||typeof u=="number"||typeof u=="symbol"){if(c.add(typeof u=="number"?u.toString():u),u==="__proto__")continue;const h=e.keyType._zod.run({value:u,issues:[]},s);if(h instanceof Promise)throw new Error("Async schemas not supported in object keys currently");if(h.issues.length){i.issues.push({code:"invalid_key",origin:"record",issues:h.issues.map(g=>ci(g,s,In())),input:u,path:[u],inst:n});continue}const d=h.value;if(d==="__proto__")continue;const f=e.valueType._zod.run({value:r[u],issues:[]},s);f instanceof Promise?a.push(f.then(g=>{g.issues.length&&i.issues.push(...Ki(u,g.issues)),i.value[d]=g.value})):(f.issues.length&&i.issues.push(...Ki(u,f.issues)),i.value[d]=f.value)}let l;for(const u in r)if(!c.has(u))if(e.mode==="loose"){if(u==="__proto__")continue;i.value[u]=r[u]}else l=l??[],l.push(u);l&&l.length>0&&i.issues.push({code:"unrecognized_keys",input:r,inst:n,keys:l,continue:!0})}else{i.value=t?t.alloc(n,i,{},s):{};let c;for(const l of Reflect.ownKeys(r)){if(l==="__proto__"||!Object.prototype.propertyIsEnumerable.call(r,l))continue;let u=e.keyType._zod.run({value:l,issues:[]},s);if(u instanceof Promise)throw new Error("Async schemas not supported in object keys currently");if(typeof l=="string"&&Qo.test(l)&&u.issues.length){const g=e.keyType._zod.run({value:Number(l),issues:[]},s);if(g instanceof Promise)throw new Error("Async schemas not supported in object keys currently");g.issues.length===0&&(u=g)}if(u.issues.length){e.mode==="loose"?i.value[l]=r[l]:o?(c=c??[],c.push(l)):i.issues.push({code:"invalid_key",origin:"record",issues:u.issues.map(g=>ci(g,s,In())),input:l,path:[l],inst:n});continue}const d=u.value;if(d==="__proto__")continue;const f=e.valueType._zod.run({value:r[l],issues:[]},s);f instanceof Promise?a.push(f.then(g=>{g.issues.length&&i.issues.push(...Ki(l,g.issues)),i.value[d]=g.value})):(f.issues.length&&i.issues.push(...Ki(l,f.issues)),i.value[d]=f.value)}c&&c.length>0&&i.issues.push({code:"unrecognized_keys",input:r,inst:n,keys:c,continue:!0})}return a.length?Promise.all(a).then(()=>i):i}}),im=te("$ZodEnum",(n,e)=>{yt.init(n,e);const t=Ha(e.entries),i=new Set(t);n._zod.values=i,at(n,"pattern",s=>{const r=Ha(s.def.entries).filter(a=>Nh.has(typeof a));return new RegExp(r.length?`^(${r.map(a=>qr(a.toString())).join("|")})$`:"^[^\\s\\S]$")}),n._zod.parse=(s,r)=>{const a=s.value;return i.has(a)||s.issues.push({code:"invalid_value",values:t,input:a,inst:n}),s}}),sm=te("$ZodTransform",(n,e)=>{yt.init(n,e),n._zod.optin="optional",bn.memoizer?.guard(n),n._zod.parse=(t,i)=>{if(i.direction==="backward")throw new Fu(n.constructor.name);const s=e.transform(t.value,t);if(i.async)return(s instanceof Promise?s:Promise.resolve(s)).then(a=>(t.value=a,t));if(s instanceof Promise)throw new Ei;return t.value=s,t}});function qc(n,e){return n.value=e.issues.length?void 0:e.value,n}const ju=te("$ZodOptional",(n,e)=>{yt.init(n,e),at(n,"optin",t=>t.def.innerType._zod.optin==="defaulted"?"defaulted":"optional"),n._zod.optout="optional",at(n,"values",t=>{const i=t.def.innerType._zod.values;return i?new Set([...i,void 0]):void 0}),at(n,"pattern",t=>{const i=t.def.innerType._zod.pattern;return i?new RegExp(`^(${Xo(i.source)})?$`):void 0}),n._zod.parse=(t,i)=>{if(t.value===void 0){if(e.innerType._zod.optin!=="defaulted")return t;const s=e.innerType._zod.run({value:t.value,issues:[]},i);return s instanceof Promise?s.then(r=>qc(t,r)):qc(t,s)}return e.innerType._zod.run(t,i)}}),rm=te("$ZodExactOptional",(n,e)=>{ju.init(n,e),at(n,"values",t=>t.def.innerType._zod.values),at(n,"pattern",t=>t.def.innerType._zod.pattern),n._zod.parse=(t,i)=>e.innerType._zod.run(t,i)}),am=te("$ZodNullable",(n,e)=>{yt.init(n,e),at(n,"optin",t=>t.def.innerType._zod.optin),at(n,"optout",t=>t.def.innerType._zod.optout),at(n,"pattern",t=>{const i=t.def.innerType._zod.pattern;return i?new RegExp(`^(${Xo(i.source)}|null)$`):void 0}),at(n,"values",t=>t.def.innerType._zod.values?new Set([...t.def.innerType._zod.values,null]):void 0),n._zod.parse=(t,i)=>t.value===null?t:e.innerType._zod.run(t,i)}),om=te("$ZodDefault",(n,e)=>{yt.init(n,e),n._zod.optin="defaulted",at(n,"values",t=>t.def.innerType._zod.values),n._zod.parse=(t,i)=>{if(i.direction==="backward")return e.innerType._zod.run(t,i);if(t.value===void 0)return t.value=e.defaultValue,t;const s=e.innerType._zod.run(t,i);return s instanceof Promise?s.then(r=>Yc(r,e)):Yc(s,e)}});function Yc(n,e){return n.value===void 0&&(n.value=e.defaultValue),n}const cm=te("$ZodPrefault",(n,e)=>{yt.init(n,e),n._zod.optin="defaulted",at(n,"values",t=>t.def.innerType._zod.values),n._zod.parse=(t,i)=>(i.direction==="backward"||t.value===void 0&&(t.value=e.defaultValue),e.innerType._zod.run(t,i))}),lm=te("$ZodNonOptional",(n,e)=>{yt.init(n,e),at(n,"values",t=>{const i=t.def.innerType._zod.values;return i?new Set([...i].filter(s=>s!==void 0)):void 0}),n._zod.parse=(t,i)=>{const s=e.innerType._zod.run(t,i);return s instanceof Promise?s.then(r=>Kc(r,n)):Kc(s,n)}});function Kc(n,e){return!n.issues.length&&n.value===void 0&&n.issues.push({code:"invalid_type",expected:"nonoptional",input:n.value,inst:e}),n}function Jc(n,e,t,i){return e.issues.length?(n.value=t.catchValue({...e,value:n.value,error:{issues:e.issues.map(s=>ci(s,i,In()))},input:n.value}),n):(n.value=e.value,e.memo&&(n.memo=!0),n)}const um=te("$ZodCatch",(n,e)=>{yt.init(n,e),at(n,"optin",t=>t.def.innerType._zod.optin==="defaulted"?"defaulted":"optional"),at(n,"optout",t=>t.def.innerType._zod.optout),at(n,"values",t=>t.def.innerType._zod.values),n._zod.parse=(t,i)=>{if(i.direction==="backward")return e.innerType._zod.run(t,i);const s=e.innerType._zod.run({value:t.value,issues:[]},i);return s instanceof Promise?s.then(r=>Jc(t,r,e,i)):Jc(t,s,e,i)}}),dm=te("$ZodPipe",(n,e)=>{yt.init(n,e),at(n,"values",t=>t.def.in._zod.values),at(n,"optin",t=>t.def.in._zod.optin),at(n,"optout",t=>t.def.out._zod.optout),at(n,"propValues",t=>t.def.in._zod.propValues),n._zod.parse=(t,i)=>{if(i.direction==="backward"){const r=e.out._zod.run(t,i);return r instanceof Promise?r.then(a=>$s(a,e.in,i)):$s(r,e.in,i)}const s=e.in._zod.run(t,i);return s instanceof Promise?s.then(r=>$s(r,e.out,i)):$s(s,e.out,i)}});function $s(n,e,t){return n.issues.some(i=>i.code!=="unrecognized_keys")?(n.aborted=!0,n):e._zod.run({value:n.value,issues:n.issues},t)}const hm=te("$ZodReadonly",(n,e)=>{yt.init(n,e),at(n,"propValues",t=>t.def.innerType._zod.propValues),at(n,"values",t=>t.def.innerType._zod.values),at(n,"optin",t=>t.def.innerType?._zod?.optin),at(n,"optout",t=>t.def.innerType?._zod?.optout),n._zod.parse=(t,i)=>{if(i.direction==="backward")return e.innerType._zod.run(t,i);const s=e.innerType._zod.run(t,i);return s instanceof Promise?s.then(jc):jc(s)}});function jc(n){return n.memo||(n.value=Object.freeze(n.value)),n}const fm=te("$ZodCustom",(n,e)=>{en.init(n,e),yt.init(n,e),n._zod.parse=(t,i)=>t,n._zod.check=t=>{const i=t.value,s=e.fn(i);if(s instanceof Promise)return s.then(r=>Qc(r,t,i,n));Qc(s,t,i,n)}});function Qc(n,e,t,i){if(!n){const s={code:"custom",input:t,inst:i,path:[...i._zod.def.path??[]],continue:!i._zod.def.abort};i._zod.def.params&&(s.params=i._zod.def.params),e.issues.push(Ns(s))}}class pm extends Error{constructor(){super("Cannot parse a reference cycle that closes through a transform"),this.name="ZodCyclicError"}}const Za="~memo",el=[];function Qu(n){return n!==null&&typeof n=="object"}function la(n){return n.map(e=>e.path?{...e,path:e.path.slice()}:{...e})}const ed=new WeakMap,ys=0,yr=1,As=2;function br(n,e,t){const i=ed.get(n);if(i!==void 0)return i?As:ys;if(e.has(n))return As;e.add(n);let s=ys;const r=u=>{if(s!==As&&u?._zod){const h=br(u,e);h>s&&(s=h)}},a=(u,h)=>{let d=ys;for(const f of Reflect.ownKeys(u)){const g=Object.getOwnPropertyDescriptor(u,f);if(!g.enumerable)continue;const x=g.get?yr:g.value?._zod?br(g.value,e):ys;x>d&&(d=x)}return d},o=u=>{u>s&&(s=u)},c=n._zod.def;switch(c.type){case"object":{const u=Au(c);o(u?a(u):yr),r(c.catchall);break}case"array":r(c.element);break;case"tuple":for(const u of c.items)r(u);r(c.rest);break;case"record":case"map":r(c.keyType),r(c.valueType);break;case"set":r(c.valueType);break;case"union":for(const u of c.options)r(u);break;case"intersection":r(c.left),r(c.right);break;case"optional":case"nullable":case"default":case"prefault":case"catch":case"readonly":case"nonoptional":case"promise":case"success":r(c.innerType);break;case"pipe":r(c.in),r(c.out);break;case"function":r(c.input),r(c.output);break;case"lazy":{const u=c._cachedInner??void 0;o(u?br(u,e):yr);break}case"template_literal":case"string":case"number":case"int":case"boolean":case"bigint":case"symbol":case"undefined":case"null":case"void":case"never":case"any":case"unknown":case"date":case"nan":case"enum":case"literal":case"file":case"transform":case"custom":break;default:for(const u in c){const h=Object.getOwnPropertyDescriptor(c,u);if(!h||h.get)continue;const d=h.value;if(!(!d||typeof d!="object")){if(d._zod)r(d);else if(Array.isArray(d))for(const f of d)r(f)}}}return e.delete(n),mm(n,s)}function mm(n,e){return e!==yr&&ed.set(n,e===As),e}function gm(n,e){let t=n.buckets.get(e);return t||(t=new WeakMap,n.buckets.set(e,t)),t}let Xs;const Zs=[],_m={alloc(n,e,t){const i=Xs;if(!i)return t;Xs=void 0;const s={value:t,issues:null};return i.set(e.value,s),Zs.push(s),t},guard(n){var e;(e=n._zod).deferred??(e.deferred=[]),n._zod.deferred.push(()=>{const t=n._zod.parse,i=(s,r)=>{if(r.direction!=="backward"&&Sm(r,s.value))throw new pm;return t(s,r)};n._zod.parse=i,n._zod.run===t&&(n._zod.run=i)})},attach(n){var e;let t,i=!1,s,r;(e=n._zod).deferred??(e.deferred=[]),n._zod.deferred.push(()=>{const a=n._zod.parse,o=(c,l)=>{if(t===void 0){const m=br(n,new Set);if(m===ys)return n._zod.parse=a,n._zod.run===o&&(n._zod.run=a),a(c,l);m===As||i?t=!0:i=!0}const u=c.value;if(!Qu(u))return a(c,l);let h=l[Za];h||(h={buckets:new WeakMap,backEdges:void 0},l[Za]=h);let d;s===l?d=r:(d=gm(h,n),s=l,r=d);const f=d.get(u);if(f)return c.value=f.value,f.issues?f.issues.length&&c.issues.push(...la(f.issues)):(c.memo=!0,h.backEdges??(h.backEdges=new WeakSet),h.backEdges.add(f.value)),c;Xs=d;const g=Zs.length,x=a(c,l);Xs=void 0;const p=Zs.length>g?Zs.pop():void 0;return x instanceof Promise?x.then(m=>(p&&(p.issues=m.issues.length?la(m.issues):el),m)):(p&&(p.issues=x.issues.length?la(x.issues):el),x)};n._zod.parse=o,n._zod.run===a&&(n._zod.run=o)})}};function vm(){return _m}function Sm(n,e){const t=n[Za]?.backEdges;return t!==void 0&&Qu(e)&&t.has(e)}const xm=()=>{const n={string:{unit:"characters",verb:"to have"},file:{unit:"bytes",verb:"to have"},array:{unit:"items",verb:"to have"},set:{unit:"items",verb:"to have"},map:{unit:"entries",verb:"to have"}};function e(r){return n[r]??null}const t={regex:"input",email:"email address",url:"URL",emoji:"emoji",uuid:"UUID",uuidv4:"UUIDv4",uuidv6:"UUIDv6",nanoid:"nanoid",guid:"GUID",cuid:"cuid",cuid2:"cuid2",ulid:"ULID",xid:"XID",ksuid:"KSUID",datetime:"ISO datetime",date:"ISO date",time:"ISO time",duration:"ISO duration",ipv4:"IPv4 address",ipv6:"IPv6 address",mac:"MAC address",cidrv4:"IPv4 range",cidrv6:"IPv6 range",base64:"base64-encoded string",base64url:"base64url-encoded string",json_string:"JSON string",e164:"E.164 number",currency_code:"currency code",credit_card:"credit card number",iban:"IBAN",jwt:"JWT",template_literal:"input"},i={nan:"NaN"};function s(r,a){return r==="number"&&typeof a=="number"&&!Number.isFinite(a)?String(a):i[r]??r}return r=>{switch(r.code){case"invalid_type":{const a=s(r.expected),o=$h(r.input),c=s(o,r.input);return`Invalid input: expected ${a}, received ${c}`}case"invalid_value":return r.values.length===1?`Invalid input: expected ${Iu(r.values[0])}`:`Invalid option: expected one of ${Fc(r.values,"|")}`;case"too_big":{const a=r.exact?"exactly ":r.inclusive?"<=":"<",o=e(r.origin);return o?`Too big: expected ${r.origin??"value"} to have ${a}${r.maximum.toString()} ${o.unit??"elements"}`:`Too big: expected ${r.origin??"value"} to be ${a}${r.maximum.toString()}`}case"too_small":{const a=r.exact?"exactly ":r.inclusive?">=":">",o=e(r.origin);return o?`Too small: expected ${r.origin} to have ${a}${r.minimum.toString()} ${o.unit}`:`Too small: expected ${r.origin} to be ${a}${r.minimum.toString()}`}case"invalid_format":{const a=r;return a.format==="starts_with"?`Invalid string: must start with "${a.prefix}"`:a.format==="ends_with"?`Invalid string: must end with "${a.suffix}"`:a.format==="includes"?`Invalid string: must include "${a.includes}"`:a.format==="regex"?`Invalid string: must match pattern ${a.pattern}`:`Invalid ${t[a.format]??r.format}`}case"not_multiple_of":return`Invalid number: must be a multiple of ${r.divisor}`;case"unrecognized_keys":return`Unrecognized key${r.keys.length>1?"s":""}: ${Fc(r.keys,", ")}`;case"invalid_key":return`Invalid key in ${r.origin}`;case"invalid_union":return r.options&&Array.isArray(r.options)&&r.options.length>0?`Invalid discriminator value. Expected ${r.options.map(o=>`'${o}'`).join(" | ")}`:r.inclusive===!1?"Invalid input: more than one option matched":"Invalid input";case"invalid_element":return`Invalid value in ${r.origin}`;default:return"Invalid input"}}};function Mm(){return{localeError:xm()}}var tl;class ym{constructor(){this._map=new WeakMap,this._idmap=new Map}add(e,...t){const i=t[0];return this._map.set(e,i),i&&typeof i=="object"&&"id"in i&&this._idmap.set(i.id,e),this}clear(){return this._map=new WeakMap,this._idmap=new Map,this}remove(e){const t=this._map.get(e);return t&&typeof t=="object"&&"id"in t&&this._idmap.delete(t.id),this._map.delete(e),this}get(e){const t=e._zod.parent;if(t){const i={...this.get(t)??{}};delete i.id;const s={...i,...this._map.get(e)};return Object.keys(s).length?s:void 0}return this._map.get(e)}has(e){return this._map.has(e)}}function bm(){return new ym}(tl=globalThis).__zod_globalRegistry??(tl.__zod_globalRegistry=bm());const bs=globalThis.__zod_globalRegistry;function td(n){return n.checks&&(n.checks=[...n.checks]),n}function Em(n,e){return new n(td({type:"string",...Ae(e)}))}function wm(n,e){return new n({type:"string",format:"email",check:"string_format",abort:!1,...Ae(e)})}function Tm(n,e){return new n({type:"string",format:"guid",check:"string_format",abort:!1,...Ae(e)})}function Am(n,e){return new n({type:"string",format:"uuid",check:"string_format",abort:!1,...Ae(e)})}function Rm(n,e){return new n({type:"string",format:"uuid",check:"string_format",abort:!1,version:"v4",...Ae(e)})}function Cm(n,e){return new n({type:"string",format:"uuid",check:"string_format",abort:!1,version:"v6",...Ae(e)})}function Pm(n,e){return new n({type:"string",format:"uuid",check:"string_format",abort:!1,version:"v7",...Ae(e)})}function Lm(n,e){return new n({type:"string",format:"url",check:"string_format",abort:!1,...Ae(e)})}function Im(n,e){return new n({type:"string",format:"emoji",check:"string_format",abort:!1,...Ae(e)})}function Dm(n,e){return new n({type:"string",format:"nanoid",check:"string_format",abort:!1,...Ae(e)})}function Nm(n,e){return new n({type:"string",format:"cuid",check:"string_format",abort:!1,...Ae(e)})}function Um(n,e){return new n({type:"string",format:"cuid2",check:"string_format",abort:!1,...Ae(e)})}function Om(n,e){return new n({type:"string",format:"ulid",check:"string_format",abort:!1,...Ae(e)})}function Fm(n,e){return new n({type:"string",format:"xid",check:"string_format",abort:!1,...Ae(e)})}function zm(n,e){return new n({type:"string",format:"ksuid",check:"string_format",abort:!1,...Ae(e)})}function Bm(n,e){return new n({type:"string",format:"ipv4",check:"string_format",abort:!1,...Ae(e)})}function km(n,e){return new n({type:"string",format:"ipv6",check:"string_format",abort:!1,...Ae(e)})}function Gm(n,e){return new n({type:"string",format:"cidrv4",check:"string_format",abort:!1,...Ae(e)})}function Hm(n,e){return new n({type:"string",format:"cidrv6",check:"string_format",abort:!1,...Ae(e)})}function Vm(n,e){return new n({type:"string",format:"base64",check:"string_format",abort:!1,...Ae(e)})}function Wm(n,e){return new n({type:"string",format:"base64url",check:"string_format",abort:!1,...Ae(e)})}function $m(n,e){return new n({type:"string",format:"e164",check:"string_format",abort:!1,...Ae(e)})}function Xm(n,e){return new n({type:"string",format:"jwt",check:"string_format",abort:!1,...Ae(e)})}function Zm(n,e){return new n({type:"string",format:"datetime",check:"string_format",offset:!1,local:!1,precision:null,...Ae(e)})}function qm(n,e){return new n({type:"string",format:"date",check:"string_format",...Ae(e)})}function Ym(n,e){return new n({type:"string",format:"time",check:"string_format",precision:null,...Ae(e)})}function Km(n,e){return new n({type:"string",format:"duration",check:"string_format",...Ae(e)})}function Jm(n,e){return new n(td({type:"number",checks:[],...Ae(e)}))}function jm(n,e){return new n({type:"number",check:"number_format",abort:!1,format:"safeint",...Ae(e)})}function Qm(n,e){return new n({type:"boolean",...Ae(e)})}function eg(n){return new n({type:"unknown"})}function tg(n,e){return new n({type:"never",...Ae(e)})}function nl(n,e){return new ku({check:"less_than",...Ae(e),value:n,inclusive:!1})}function ua(n,e){return new ku({check:"less_than",...Ae(e),value:n,inclusive:!0})}function il(n,e){return new Gu({check:"greater_than",...Ae(e),value:n,inclusive:!1})}function da(n,e){return new Gu({check:"greater_than",...Ae(e),value:n,inclusive:!0})}function sl(n,e){return new Jf({check:"multiple_of",...Ae(e),value:n})}function nd(n,e){return new Qf({check:"max_length",...Ae(e),maximum:n})}function Fr(n,e){return new ep({check:"min_length",...Ae(e),minimum:n})}function id(n,e){return new tp({check:"length_equals",...Ae(e),length:n})}function ng(n,e){return new np({check:"string_format",format:"regex",...Ae(e),pattern:n})}function ig(n){return new ip({check:"string_format",format:"lowercase",...Ae(n)})}function sg(n){return new sp({check:"string_format",format:"uppercase",...Ae(n)})}function rg(n,e){return new rp({check:"string_format",format:"includes",...Ae(e),includes:n})}function ag(n,e){return new ap({check:"string_format",format:"starts_with",...Ae(e),prefix:n})}function og(n,e){return new op({check:"string_format",format:"ends_with",...Ae(e),suffix:n})}function as(n){return new cp({check:"overwrite",tx:n})}function cg(n){return as(e=>e.normalize(n))}function lg(){return as(n=>n.trim())}function ug(){return as(n=>n.toLowerCase())}function dg(){return as(n=>n.toUpperCase())}function hg(){return as(n=>Ih(n))}function fg(n,e,t){return new n({type:"array",element:e,...Ae(t)})}function pg(n,e,t){return new n({type:"custom",check:"custom",fn:e,...Ae(t)})}function mg(n,e){const t=gg(i=>(i.addIssue=s=>{if(typeof s=="string")i.issues.push(Ns(s,i.value,t._zod.def));else{const r=s;r.fatal&&(r.continue=!1),r.code??(r.code="custom"),"input"in r||(r.input=i.value),r.inst??(r.inst=t),r.continue??(r.continue=!t._zod.def.abort),i.issues.push(Ns(r))}},n(i.value,i)),e);return t}function gg(n,e){const t=new en({check:"custom",...Ae(e)});return t._zod.check=n,t}function Rs(n,...e){for(const t of e)for(const i of Reflect.ownKeys(t))Object.prototype.propertyIsEnumerable.call(t,i)&&fi(n,i,t[i]);return n}function sd(n){let e=n?.target??"draft-2020-12";return e==="draft-4"&&(e="draft-04"),e==="draft-7"&&(e="draft-07"),{processors:n.processors??{},metadataRegistry:n?.metadata??bs,target:e,unrepresentable:n?.unrepresentable??"throw",override:n?.override??(()=>{}),io:n?.io??"output",counter:0,seen:new Map,sharedDefsExtractedFor:void 0,sharedEmitDoneFor:void 0,cycles:n?.cycles??"ref",reused:n?.reused??"inline",intersections:[],deferred:[],external:n?.external??void 0}}function os(n,e,t,i,s){const r=typeof e.unrepresentable=="function"?e.unrepresentable({zodSchema:n,path:i.path,message:s}):e.unrepresentable;if(r==="any")return!1;if(r===void 0||r==="throw")throw new Error(s);return Object.assign(t,r),!0}function Ct(n,e,t={path:[],schemaPath:[]}){var i;const s=n._zod.def,r=e.seen.get(n);if(r)return r.count++,t.schemaPath.includes(n)&&(r.cycle=t.path),r.schema;const a={schema:{},count:1,cycle:void 0,path:t.path};e.seen.set(n,a),e.sharedDefsExtractedFor=void 0,e.sharedEmitDoneFor=void 0;const o=n._zod.toJSONSchema?.();if(o)a.schema=o;else{const u={...t,schemaPath:[...t.schemaPath,n],path:t.path};if(n._zod.processJSONSchema)n._zod.processJSONSchema(e,a.schema,u);else{const d=a.schema,f=e.processors[s.type];if(!f)throw new Error(`[toJSONSchema]: Non-representable type encountered: ${s.type}`);f(n,e,d,u)}const h=n._zod.parent;h&&(a.ref||(a.ref=h),Ct(h,e,u),e.seen.get(h).isParent=!0)}const c=e.metadataRegistry.get(n);return c&&Rs(a.schema,c),e.io==="input"&&Yt(n)&&(delete a.schema.examples,delete a.schema.default),e.io==="input"&&"_prefault"in a.schema&&((i=a.schema).default??(i.default=a.schema._prefault)),delete a.schema._prefault,e.seen.get(n).schema}function rl(n){return n.replace(/~/g,"~0").replace(/\//g,"~1")}function rd(n,e){const t=n.seen.get(e);if(!t)throw new Error("Unprocessed schema. This is a bug in Zod.");if(n.external&&n.sharedDefsExtractedFor===n.external)return;const i=new Map;for(const a of n.seen.entries()){const o=n.metadataRegistry.get(a[0])?.id;if(o){const c=i.get(o);if(c&&c!==a[0])throw new Error(`Duplicate schema id "${o}" detected during JSON Schema conversion. Two different schemas cannot share the same id when converted together.`);i.set(o,a[0])}}const s=a=>{const o=n.target==="draft-2020-12"?"$defs":"definitions";if(n.external){const h=n.external.registry.get(a[0])?.id,d=n.external.uri??(g=>g);if(h)return{ref:d(h)};const f=a[1].defId??a[1].schema.id??`schema${n.counter++}`;return a[1].defId=f,{defId:f,ref:`${d("__shared")}#/${o}/${rl(f)}`}}const c="#",l=`${c}/${o}/`;if(a[1]===t&&!a[1].schema.id)return{ref:c};const u=a[1].schema.id??`__schema${n.counter++}`;return{defId:u,ref:l+rl(u)}},r=a=>{if(a[1].schema.$ref)return;const o=a[1],{ref:c,defId:l}=s(a);o.def={...o.schema},l&&(o.defId=l);const u=o.schema;for(const h in u)delete u[h];u.$ref=c};if(n.cycles==="throw")for(const a of n.seen.entries()){const o=a[1];if(o.cycle)throw new Error(`Cycle detected: #/${o.cycle?.join("/")}/<root>

Set the \`cycles\` parameter to \`"ref"\` to resolve cyclical schemas with defs.`)}for(const a of n.seen.entries()){const o=a[1];if(e===a[0]){r(a);continue}if(n.external){const l=n.external.registry.get(a[0])?.id;if(e!==a[0]&&l){r(a);continue}}if(n.metadataRegistry.get(a[0])?.id){r(a);continue}if(o.cycle){r(a);continue}o.count>1&&n.reused==="ref"&&r(a)}n.external&&(n.sharedDefsExtractedFor=n.external)}function ad(n){const e=n.anyOf;if(!Array.isArray(e)||e.length===0||n.type!==void 0)return;const t=[];for(const i of e){if(!i||typeof i!="object")return;ad(i);const s=Object.keys(i);if(s.length!==1||s[0]!=="type")return;const r=i.type;for(const a of Array.isArray(r)?r:[r]){if(typeof a!="string")return;t.includes(a)||t.push(a)}}delete n.anyOf,n.type=t.length===1?t[0]:t}const od=new Set(["type","properties","required","additionalProperties"]),al=["oneOf","anyOf"];function ol(n){const e=n.additionalProperties;return e===void 0||e===!1||typeof e!="object"||e===null?null:Object.keys(e).length?e:null}function qa(n){const e=[];for(const r of n){if(typeof r!="object"||r.type!=="object")return null;for(const a in r)if(!od.has(a))return null;e.push(r)}const t={},i=new Set;for(const r of e){for(const a in r.properties){if(Object.prototype.hasOwnProperty.call(t,a))continue;const o=[];for(const l of e){const u=l.properties?.[a]??ol(l);u!=null&&(o.some(h=>JSON.stringify(h)===JSON.stringify(u))||o.push(u))}const c=o.length===1?o[0]:qa(o)??{allOf:o};fi(t,a,c)}for(const a of r.required??[])i.add(a)}const s={type:"object",properties:t};if(i.size&&(s.required=[...i]),e.every(r=>r.additionalProperties===!1))s.additionalProperties=!1;else{const r=[];for(const a of e){const o=ol(a);o&&!r.some(c=>JSON.stringify(c)===JSON.stringify(o))&&r.push(o)}r.length===1?s.additionalProperties=r[0]:r.length>1&&(s.additionalProperties={allOf:r})}return s}function _g(n){const e=n.allOf;if(!Array.isArray(e)||e.length<2)return;for(const s of od)if(s in n)return;const t=e.filter(s=>al.some(r=>Array.isArray(s[r])));let i=null;if(!t.length)i=qa(e);else{const s=t[0],r=al.find(c=>Array.isArray(s[c]));if(Object.keys(s).length!==1)return;const a=e.filter(c=>c!==s),o=s[r].map(c=>qa([...a,c]));if(o.some(c=>!c))return;i={[r]:o}}i&&(delete n.allOf,Rs(n,i))}function cd(n,e){const t=n.seen.get(e);if(!t)throw new Error("Unprocessed schema. This is a bug in Zod.");const i=o=>{const c=n.seen.get(o);if(c.ref===null)return;const l=c.def??c.schema,u={...l},h=c.ref;if(c.ref=null,h){i(h);const f=n.seen.get(h),g=f.schema;if(g.$ref&&(n.target==="draft-07"||n.target==="draft-04"||n.target==="openapi-3.0")?(l.allOf=l.allOf??[],l.allOf.push(g)):Rs(l,g),Rs(l,u),o._zod.parent===h)for(const p in l)p==="$ref"||p==="allOf"||p in u||delete l[p];if(g.$ref&&f.def)for(const p in l)p==="$ref"||p==="allOf"||p in f.def&&JSON.stringify(l[p])===JSON.stringify(f.def[p])&&delete l[p]}const d=o._zod.parent;if(d&&d!==h){i(d);const f=n.seen.get(d);if(f?.schema.$ref&&(l.$ref=f.schema.$ref,f.def))for(const g in l)g==="$ref"||g==="allOf"||g in f.def&&JSON.stringify(l[g])===JSON.stringify(f.def[g])&&delete l[g]}n.override({zodSchema:o,jsonSchema:l,path:c.path??[]})};if(!n.external||n.sharedEmitDoneFor!==n.external){for(const o of[...n.seen.entries()].reverse())i(o[0]);if(n.target!=="openapi-3.0")for(const o of n.seen.entries())ad(o[1].def??o[1].schema);for(const o of n.deferred)o();if(n.intersections.length){const o=new Map;for(const c of n.seen.values())for(const l of[c.schema,c.def]){const u=l?.allOf;if(!Array.isArray(u))continue;const h=o.get(u);h?h.push(l):o.set(u,[l])}for(const c of n.intersections)for(const l of o.get(c)??[])_g(l)}}const s={};if(n.target==="draft-2020-12"?s.$schema="https://json-schema.org/draft/2020-12/schema":n.target==="draft-07"?s.$schema="http://json-schema.org/draft-07/schema#":n.target==="draft-04"?s.$schema="http://json-schema.org/draft-04/schema#":n.target,n.external?.uri){const o=n.external.registry.get(e)?.id;if(!o)throw new Error("Schema is missing an `id` property");s.$id=n.external.uri(o)}Rs(s,t.defId?t.schema:t.def??t.schema);const r=n.metadataRegistry.get(e)?.id;r!==void 0&&s.id===r&&delete s.id;const a=n.external?.defs??{};if(!n.external||n.sharedEmitDoneFor!==n.external)for(const o of n.seen.entries()){const c=o[1];c.def&&c.defId&&(c.def.id===c.defId&&delete c.def.id,fi(a,c.defId,c.def))}n.external&&(n.sharedEmitDoneFor=n.external),n.external||Object.keys(a).length>0&&(n.target==="draft-2020-12"?s.$defs=a:s.definitions=a);try{const o=JSON.parse(JSON.stringify(s));return Object.defineProperty(o,"~standard",{value:{...e["~standard"],jsonSchema:{input:zr(e,"input",n.processors),output:zr(e,"output",n.processors)}},enumerable:!1,writable:!1}),o}catch{throw new Error("Error converting schema to JSON.")}}function Yt(n,e){const t=e??{seen:new Set};if(t.seen.has(n))return!1;t.seen.add(n);const i=n._zod.def;if(i.type==="transform")return!0;if(i.type==="array")return Yt(i.element,t);if(i.type==="set")return Yt(i.valueType,t);if(i.type==="lazy")return Yt(i.getter(),t);if(i.type==="promise"||i.type==="optional"||i.type==="nonoptional"||i.type==="nullable"||i.type==="readonly"||i.type==="default"||i.type==="prefault"||i.type==="catch")return Yt(i.innerType,t);if(i.type==="intersection")return Yt(i.left,t)||Yt(i.right,t);if(i.type==="record"||i.type==="map")return Yt(i.keyType,t)||Yt(i.valueType,t);if(i.type==="pipe")return n._zod.traits.has("$ZodCodec")?!0:Yt(i.in,t)||Yt(i.out,t);if(i.type==="object"){for(const s in i.shape)if(Yt(i.shape[s],t))return!0;return!1}if(i.type==="union"){for(const s of i.options)if(Yt(s,t))return!0;return!1}if(i.type==="tuple"){for(const s of i.items)if(Yt(s,t))return!0;return!!(i.rest&&Yt(i.rest,t))}return!1}const vg=(n,e={})=>t=>{const i=sd({...t,processors:e});return Ct(n,i),rd(i,n),cd(i,n)},zr=(n,e,t={})=>i=>{const{libraryOptions:s,target:r}=i??{},a=sd({...s??{},target:r,io:e,processors:t});return Ct(n,a),rd(a,n),cd(a,n)},es=(n,e,t)=>{(n[e]===void 0||t>n[e])&&(n[e]=t)},ts=(n,e,t)=>{(n[e]===void 0||t<n[e])&&(n[e]=t)},cl=(n,e)=>{es(n,"minimum",e),ts(n,"maximum",e)},ld=(n,e)=>{n.multipleOf??(n.multipleOf=[]),n.multipleOf.includes(e)||n.multipleOf.push(e)},ud=(n,e)=>{n.patterns??(n.patterns=new Set),n.patterns.add(e)},dd=(n,e)=>{n.mime=n.mime?n.mime.filter(t=>e.includes(t)):[...e]},hd=(n,e)=>{n.format=e,e.includes("int")&&(n.isInt=!0)},ll=(n,e)=>es(n,"minimum",e.minimum),ul=(n,e)=>ts(n,"maximum",e.maximum),dl=n=>(e,t)=>{hd(e,t.format);const[i,s]=n[t.format];es(e,"minimum",i),ts(e,"maximum",s)},Sg={greater_than:(n,e)=>es(n,e.inclusive?"minimum":"exclusiveMinimum",e.value),less_than:(n,e)=>ts(n,e.inclusive?"maximum":"exclusiveMaximum",e.value),multiple_of:(n,e)=>ld(n,e.value),number_format:dl(Du),bigint_format:dl(Oh),min_length:ll,max_length:ul,length_equals:(n,e)=>cl(n,e.length),min_size:ll,max_size:ul,size_equals:(n,e)=>cl(n,e.size),string_format:(n,e)=>{hd(n,e.format),e.pattern&&ud(n,e.pattern),(e.format==="base64"||e.format==="base64url")&&(n.contentEncoding=e.format),(e.local||e.precision===-1)&&(n.laxFormat=!0)},mime_type:(n,e)=>dd(n,e.mime)};function Mn(n){const e={},t=n._zod.def,i=n._zod.traits.has("$ZodCheck")?[n,...t.checks??[]]:t.checks??[];for(const r of i)Sg[r._zod.def.check]?.(e,r._zod.def);const s=n._zod.bag;s.minimum!==void 0&&es(e,"minimum",s.minimum),s.exclusiveMinimum!==void 0&&es(e,"exclusiveMinimum",s.exclusiveMinimum),s.maximum!==void 0&&ts(e,"maximum",s.maximum),s.exclusiveMaximum!==void 0&&ts(e,"exclusiveMaximum",s.exclusiveMaximum),s.multipleOf!==void 0&&ld(e,s.multipleOf),s.format!==void 0&&(e.format??(e.format=s.format),s.format.includes("int")&&(e.isInt=!0)),s.mime&&dd(e,s.mime);for(const r of s.patterns??[])ud(e,r);return e}const xg={guid:"uuid",url:"uri",datetime:"date-time",json_string:"json-string",regex:""},Mg=new Map([[qu,zf],[nc,Bf]]),fd=n=>Mg.get(n)??n,yg=(n,e,t,i)=>{const s=t;s.type="string";const{minimum:r,maximum:a,format:o,patterns:c,contentEncoding:l,laxFormat:u}=Mn(n);if(typeof r=="number"&&(s.minLength=r),typeof a=="number"&&(s.maxLength=a),o&&(s.format=xg[o]??o,s.format===""&&delete s.format,(o==="time"||u)&&delete s.format),l&&(s.contentEncoding=l),c&&c.size>0){const h=[...c].map(fd);h.length===1?s.pattern=h[0].source:h.length>1&&(s.allOf=[...h.map(d=>({...e.target==="draft-07"||e.target==="draft-04"||e.target==="openapi-3.0"?{type:"string"}:{},pattern:d.source}))])}},bg=(n,e,t,i)=>{const s=t,{minimum:r,maximum:a,multipleOf:o,exclusiveMaximum:c,exclusiveMinimum:l,isInt:u}=Mn(n);s.type=u?"integer":"number";const h=typeof l=="number"&&l>=(r??Number.NEGATIVE_INFINITY),d=typeof c=="number"&&c<=(a??Number.POSITIVE_INFINITY),f=e.target==="draft-04"||e.target==="openapi-3.0";if(h?f?(s.minimum=l,s.exclusiveMinimum=!0):s.exclusiveMinimum=l:typeof r=="number"&&(s.minimum=r),d?f?(s.maximum=c,s.exclusiveMaximum=!0):s.exclusiveMaximum=c:typeof a=="number"&&(s.maximum=a),o){const g=new Set;for(const m of o)Number.isFinite(m)&&m!==0?g.add(Math.abs(m)):os(n,e,s,i,`A multipleOf divisor of ${m} cannot be represented in JSON Schema`);const[x,...p]=g;x!==void 0&&(s.multipleOf=x),p.length&&(s.allOf=[...s.allOf??[],...p.map(m=>({multipleOf:m}))])}},Eg=(n,e,t,i)=>{t.type="boolean"},wg=(n,e,t,i)=>{t.not={}},Tg=(n,e,t,i)=>{},Ag=(n,e,t,i)=>{const s=n._zod.def,r=Ha(s.entries);if(r.length===0){t.not={};return}r.every(a=>typeof a=="number")&&(t.type="number"),r.every(a=>typeof a=="string")&&(t.type="string"),t.enum=r},Rg=(n,e,t,i)=>{os(n,e,t,i,"Custom types cannot be represented in JSON Schema")},Cg=(n,e,t,i)=>{os(n,e,t,i,"Transforms cannot be represented in JSON Schema")},Pg=(n,e,t,i)=>{const s=t,r=n._zod.def,{minimum:a,maximum:o}=Mn(n);typeof a=="number"&&(s.minItems=a),typeof o=="number"&&(s.maxItems=o),s.type="array",s.items=Ct(r.element,e,{...i,path:[...i.path,"items"]})};function Br(n){const e=n._zod.def;return e.type==="pipe"&&e.in._zod.traits.has("$ZodTransform")?Br(e.out):e.type==="catch"?Br(e.innerType):n._zod.optin}const Lg=(n,e,t,i)=>{const s=t,r=n._zod.def,a=r.shape;if(Object.getOwnPropertySymbols(a).length&&os(n,e,s,i,"Symbol keys cannot be represented in JSON Schema"))return;s.type="object",s.properties={};for(const l in a)fi(s.properties,l,Ct(a[l],e,{...i,path:[...i.path,"properties",l]}));const c=[];for(const l of Object.keys(a)){const u=r.shape[l];(e.io==="input"?Br(u)===void 0:u._zod.optout===void 0)&&c.push(l)}c.length>0&&(s.required=c),r.catchall?._zod.def.type==="never"?s.additionalProperties=!1:r.catchall?r.catchall&&(s.additionalProperties=Ct(r.catchall,e,{...i,path:[...i.path,"additionalProperties"]})):e.io==="output"&&(s.additionalProperties=!1)},Ig=(n,e,t,i)=>{const s=n._zod.def,r=s.inclusive===!1,a=s.options.map((o,c)=>Ct(o,e,{...i,path:[...i.path,r?"oneOf":"anyOf",c]}));r?t.oneOf=a:t.anyOf=a},Dg=(n,e,t,i)=>{const s=n._zod.def,r=Ct(s.left,e,{...i,path:[...i.path,"allOf",0]}),a=Ct(s.right,e,{...i,path:[...i.path,"allOf",1]}),o=l=>"allOf"in l&&Object.keys(l).length===1,c=[...o(r)?r.allOf:[r],...o(a)?a.allOf:[a]];t.allOf=c,e.intersections.push(c)};function Ya(n,e,t){if(e.$ref){if(t.has(e))return e;t.add(e);const g=n.get(e)?.def;if(!g)return e;const x=Ya(n,g,t);return x===g?e:x}for(const g of["anyOf","oneOf"]){const x=e[g];if(!Array.isArray(x))continue;const p=x.map(m=>Ya(n,m,t));p.some((m,S)=>m!==x[S])&&(e={...e,[g]:p})}const i=Array.isArray(e.type)?e.type:[e.type],s=!i.includes("string")&&i.some(g=>g==="number"||g==="integer"),r=e.enum??(e.const!==void 0?[e.const]:void 0);if(!s&&!r?.some(g=>typeof g=="number"))return e;const{minimum:a,maximum:o,exclusiveMinimum:c,exclusiveMaximum:l,multipleOf:u,format:h,id:d,...f}=e;return f.enum?f.enum=f.enum.map(g=>typeof g=="number"?String(g):g):typeof f.const=="number"&&(f.const=String(f.const)),s&&(f.type="string",r||(f.pattern=(i.includes("number")?Qo:Zf).source)),f}const Ka=new WeakMap;function Ng(n){const e=new Map;for(const i of n.seen.values())i.def&&!e.has(i.schema)&&e.set(i.schema,i);const t=new Map;for(const i of Ka.get(n)??[]){const s=n.seen.get(i),r=(s?.def??s?.schema)?.propertyNames;if(!r||r===!0||t.has(r))continue;const a=Ya(e,r,new Set);a!==r&&t.set(r,a)}if(t.size)for(const i of n.seen.values())for(const s of[i.schema,i.def]){const r=s&&t.get(s.propertyNames);r&&(s.propertyNames=r)}}const Ug=(n,e,t,i)=>{const s=t,r=n._zod.def;s.type="object";const a=r.keyType,o=Mn(a).patterns;if(r.mode==="loose"&&o&&o.size>0){const u=Ct(r.valueType,e,{...i,path:[...i.path,"patternProperties","*"]});s.patternProperties={};for(const h of o)fi(s.patternProperties,fd(h).source,u)}else{if(e.target==="draft-07"||e.target==="draft-2020-12"){s.propertyNames=Ct(r.keyType,e,{...i,path:[...i.path,"propertyNames"]});let u=Ka.get(e);u||(u=[],Ka.set(e,u),e.deferred.push(()=>Ng(e))),u.push(n)}s.additionalProperties=Ct(r.valueType,e,{...i,path:[...i.path,"additionalProperties"]})}const c=a._zod.values,l=e.io==="input"&&Br(r.valueType)!==void 0;if(c&&!r.partial&&!l){const u=[...c].filter(h=>typeof h=="string"||typeof h=="number");u.length>0&&(s.required=u.map(String))}},Og=(n,e,t,i)=>{const s=n._zod.def,r=Ct(s.innerType,e,i),a=e.seen.get(n);e.target==="openapi-3.0"?(a.ref=s.innerType,t.nullable=!0):t.anyOf=[r,{type:"null"}]},Fg=(n,e,t,i)=>{const s=n._zod.def;Ct(s.innerType,e,i);const r=e.seen.get(n);r.ref=s.innerType},ic=Symbol();function pd(n,e,t,i,s){let r=!1;const a=JSON.stringify(n,(o,c)=>typeof c!="bigint"?c:(r=!0,null));return r?(os(e,t,i,s,"BigInt defaults cannot be represented in JSON Schema"),ic):JSON.parse(a)}const zg=(n,e,t,i)=>{const s=n._zod.def;Ct(s.innerType,e,i);const r=e.seen.get(n);r.ref=s.innerType;const a=pd(s.defaultValue,n,e,t,i);a!==ic&&(t.default=a)},Bg=(n,e,t,i)=>{const s=n._zod.def;Ct(s.innerType,e,i);const r=e.seen.get(n);if(r.ref=s.innerType,e.io!=="input")return;const a=pd(s.defaultValue,n,e,t,i);a!==ic&&(t._prefault=a)},kg=(n,e,t,i)=>{const s=n._zod.def;Ct(s.innerType,e,i);const r=e.seen.get(n);r.ref=s.innerType;let a;try{a=s.catchValue(void 0)}catch{os(n,e,t,i,"Dynamic catch values are not supported in JSON Schema");return}t.default=a},Gg=(n,e,t,i)=>{const s=n._zod.def,r=s.in._zod.traits.has("$ZodTransform"),a=e.io==="input"?r?s.out:s.in:s.out;Ct(a,e,i);const o=e.seen.get(n);o.ref=a},Hg=(n,e,t,i)=>{const s=n._zod.def;Ct(s.innerType,e,i);const r=e.seen.get(n);r.ref=s.innerType,t.readOnly=!0},md=(n,e,t,i)=>{const s=n._zod.def;Ct(s.innerType,e,i);const r=e.seen.get(n);r.ref=s.innerType},hl=new WeakSet([Object.prototype,Error.prototype]);function qs(n,e,t){Object.defineProperty(n,e,{configurable:!0,enumerable:!1,get(){const i=t(this);return Object.defineProperty(this,e,{value:i,configurable:!0,writable:!0}),i},set(i){Object.defineProperty(this,e,{value:i,configurable:!0,writable:!0})}})}const Vg=(n,e)=>{rf.init(n,e),n.name="ZodError";const t=Object.getPrototypeOf(n);hl.has(t)||(hl.add(t),qs(t,"format",i=>s=>cf(i,s)),qs(t,"flatten",i=>s=>of(i,s)),qs(t,"addIssue",i=>s=>{i.issues.push(s),i.message=JSON.stringify(i.issues,Va,2)}),qs(t,"addIssues",i=>s=>{i.issues.push(...s),i.message=JSON.stringify(i.issues,Va,2)}),Object.defineProperty(t,"isEmpty",{configurable:!0,enumerable:!1,get(){return this.issues.length===0}}))},pn=te("ZodError",Vg,void 0,{Parent:Error}),Wg=Yo(pn),$g=Ko(pn),Xg=Jo(pn),Zg=jo(pn),qg=pf(pn),Yg=mf(pn),Kg=gf(pn),Jg=_f(pn),jg=vf(pn),Qg=Sf(pn),e0=xf(pn),t0=Mf(pn);function n0(){bn.localeError||In(Mm())}function jr(){bn.memoizer||In({memoizer:vm()})}const bt=te("ZodType",(n,e)=>(n0(),yt.init(n,e),n.def=e,n.type=e.type,n),{check(...n){const e=this.def;return this.clone(rn(e,{checks:[...e.checks??[],...n.map(t=>typeof t=="function"?{_zod:{check:t,def:{check:"custom"},onattach:[]}}:t)]}),{parent:!0})},with(...n){return this.check(...n)},clone(n,e){return pi(this,n,e)},brand(){return this},register(n,e){return n.add(this,e),this},refine(n,e){return this.check(Q0(n,e))},superRefine(n,e){return this.check(e_(n,e))},overwrite(n){return this.check(as(n))},optional(){return gl(this)},exactOptional(){return k0(this)},nullable(){return _l(this)},nullish(){return gl(_l(this))},nonoptional(n){return X0(this,n)},array(){return Rn(this)},or(n){return N0([this,n])},and(n){return O0(this,n)},transform(n){return vl(this,B0(n))},default(n){return V0(this,n)},prefault(n){return $0(this,n)},catch(n){return q0(this,n)},pipe(n){return vl(this,n)},readonly(){return J0(this)},describe(n){const e=this.clone();return bs.add(e,{description:n}),e},meta(...n){if(n.length===0)return bs.get(this);const e=this.clone();return bs.add(e,n[0]),e},isOptional(){return this.safeParse(void 0).success},isNullable(){return this.safeParse(null).success},apply(n,...e){return e.length===0?n(this):n(this,...e)},get"~standard"(){return Uu(this,"~standard",{...Vu(this),jsonSchema:{input:zr(this,"input"),output:zr(this,"output")}})},set"~standard"(n){li(this,"~standard",n)},parse:function n(e,t){return Wg(this,e,t,{callee:n})},parseAsync:async function n(e,t){return await $g(this,e,t,{callee:n})},safeParse(n,e){return Xg(this,n,e)},async safeParseAsync(n,e){return Zg(this,n,e)},get spa(){return this?.safeParseAsync},set spa(n){li(this,"spa",n)},validate(n,e){return df(this,n,e)},validateAsync(n,e){return ff(this,n,e)},encode:function n(e,t){return qg(this,e,t,{callee:n})},decode:function n(e,t){return Yg(this,e,t,{callee:n})},encodeAsync:async function n(e,t){return await Kg(this,e,t,{callee:n})},decodeAsync:async function n(e,t){return await Jg(this,e,t,{callee:n})},safeEncode(n,e){return jg(this,n,e)},safeDecode(n,e){return Qg(this,n,e)},async safeEncodeAsync(n,e){return e0(this,n,e)},async safeDecodeAsync(n,e){return t0(this,n,e)},toJSONSchema(n){return vg(this,{})(n)},get description(){return bs.get(this)?.description},get _def(){return this._zod.def}}),gd=te("_ZodString",(n,e)=>{tc.init(n,e),bt.init(n,e),n._zod.processJSONSchema=(t,i,s)=>yg(n,t,i)},Ou({format:n=>Mn(n).format??null,minLength:n=>Mn(n).minimum??null,maxLength:n=>Mn(n).maximum??null},{regex(...n){return this.check(ng(...n))},includes(...n){return this.check(rg(...n))},startsWith(...n){return this.check(ag(...n))},endsWith(...n){return this.check(og(...n))},min(...n){return this.check(Fr(...n))},max(...n){return this.check(nd(...n))},length(...n){return this.check(id(...n))},nonempty(...n){return this.check(Fr(1,...n))},lowercase(n){return this.check(ig(n))},uppercase(n){return this.check(sg(n))},trim(){return this.check(lg())},normalize(...n){return this.check(cg(...n))},toLowerCase(){return this.check(ug())},toUpperCase(){return this.check(dg())},slugify(){return this.check(hg())}})),i0=te("ZodString",(n,e)=>{tc.init(n,e),gd.init(n,e)},{email(n){return this.check(wm(c0,n))},url(n){return this.check(Lm(u0,n))},jwt(n){return this.check(Xm(w0,n))},emoji(n){return this.check(Im(d0,n))},guid(n){return this.check(Tm(l0,n))},uuid(n){return this.check(Am(Ys,n))},uuidv4(n){return this.check(Rm(Ys,n))},uuidv6(n){return this.check(Cm(Ys,n))},uuidv7(n){return this.check(Pm(Ys,n))},nanoid(n){return this.check(Dm(h0,n))},cuid(n){return this.check(Nm(f0,n))},cuid2(n){return this.check(Um(p0,n))},ulid(n){return this.check(Om(m0,n))},base64(n){return this.check(Vm(y0,n))},base64url(n){return this.check(Wm(b0,n))},xid(n){return this.check(Fm(g0,n))},ksuid(n){return this.check(zm(_0,n))},ipv4(n){return this.check(Bm(v0,n))},ipv6(n){return this.check(km(S0,n))},cidrv4(n){return this.check(Gm(x0,n))},cidrv6(n){return this.check(Hm(M0,n))},e164(n){return this.check($m(E0,n))},datetime(n){return this.check(Zm(s0,n))},date(n){return this.check(qm(r0,n))},time(n){return this.check(Ym(a0,n))},duration(n){return this.check(Km(o0,n))}});function vt(n){return Em(i0,n)}const St=te("ZodStringFormat",(n,e)=>{mt.init(n,e),gd.init(n,e)}),s0=te("ZodISODateTime",(n,e)=>{Rp.init(n,e),St.init(n,e)}),r0=te("ZodISODate",(n,e)=>{Cp.init(n,e),St.init(n,e)}),a0=te("ZodISOTime",(n,e)=>{Pp.init(n,e),St.init(n,e)}),o0=te("ZodISODuration",(n,e)=>{Lp.init(n,e),St.init(n,e)}),c0=te("ZodEmail",(n,e)=>{pp.init(n,e),St.init(n,e)}),l0=te("ZodGUID",(n,e)=>{hp.init(n,e),St.init(n,e)}),Ys=te("ZodUUID",(n,e)=>{fp.init(n,e),St.init(n,e)}),u0=te("ZodURL",(n,e)=>{xp.init(n,e),St.init(n,e)}),d0=te("ZodEmoji",(n,e)=>{Mp.init(n,e),St.init(n,e)}),h0=te("ZodNanoID",(n,e)=>{yp.init(n,e),St.init(n,e)}),f0=te("ZodCUID",(n,e)=>{bp.init(n,e),St.init(n,e)}),p0=te("ZodCUID2",(n,e)=>{Ep.init(n,e),St.init(n,e)}),m0=te("ZodULID",(n,e)=>{wp.init(n,e),St.init(n,e)}),g0=te("ZodXID",(n,e)=>{Tp.init(n,e),St.init(n,e)}),_0=te("ZodKSUID",(n,e)=>{Ap.init(n,e),St.init(n,e)}),v0=te("ZodIPv4",(n,e)=>{Ip.init(n,e),St.init(n,e)}),S0=te("ZodIPv6",(n,e)=>{Np.init(n,e),St.init(n,e)}),x0=te("ZodCIDRv4",(n,e)=>{Up.init(n,e),St.init(n,e)}),M0=te("ZodCIDRv6",(n,e)=>{Fp.init(n,e),St.init(n,e)}),y0=te("ZodBase64",(n,e)=>{zp.init(n,e),St.init(n,e)}),b0=te("ZodBase64URL",(n,e)=>{kp.init(n,e),St.init(n,e)}),E0=te("ZodE164",(n,e)=>{Gp.init(n,e),St.init(n,e)}),w0=te("ZodJWT",(n,e)=>{Vp.init(n,e),St.init(n,e)}),_d=te("ZodNumber",(n,e)=>{Yu.init(n,e),bt.init(n,e),n._zod.processJSONSchema=(t,i,s)=>bg(n,t,i,s),n.isFinite=!0},Ou({minValue:n=>{const{minimum:e,exclusiveMinimum:t}=Mn(n);return Math.max(e??Number.NEGATIVE_INFINITY,t??Number.NEGATIVE_INFINITY)},maxValue:n=>{const{maximum:e,exclusiveMaximum:t}=Mn(n);return Math.min(e??Number.POSITIVE_INFINITY,t??Number.POSITIVE_INFINITY)},isInt:n=>{const{isInt:e,multipleOf:t}=Mn(n);return!!e||!!t?.some(Number.isSafeInteger)},format:n=>Mn(n).format??null},{gt(n,e){return this.check(il(n,e))},gte(n,e){return this.check(da(n,e))},min(n,e){return this.check(da(n,e))},lt(n,e){return this.check(nl(n,e))},lte(n,e){return this.check(ua(n,e))},max(n,e){return this.check(ua(n,e))},int(n){return this.check(fl(n))},safe(n){return this.check(fl(n))},positive(n){return this.check(il(0,n))},nonnegative(n){return this.check(da(0,n))},negative(n){return this.check(nl(0,n))},nonpositive(n){return this.check(ua(0,n))},multipleOf(n,e){return this.check(sl(n,e))},step(n,e){return this.check(sl(n,e))},finite(){return this}}));function Be(n){return Jm(_d,n)}const T0=te("ZodNumberFormat",(n,e)=>{Wp.init(n,e),_d.init(n,e)});function fl(n){return jm(T0,n)}const A0=te("ZodBoolean",(n,e)=>{$p.init(n,e),bt.init(n,e),n._zod.processJSONSchema=(t,i,s)=>Eg(n,t,i)});function Er(n){return Qm(A0,n)}const R0=te("ZodUnknown",(n,e)=>{Xp.init(n,e),bt.init(n,e),n._zod.processJSONSchema=(t,i,s)=>Tg()});function pl(){return eg(R0)}const C0=te("ZodNever",(n,e)=>{Zp.init(n,e),bt.init(n,e),n._zod.processJSONSchema=(t,i,s)=>wg(n,t,i)});function P0(n){return tg(C0,n)}const L0=te("ZodArray",(n,e)=>{jr(),Kp.init(n,e),bt.init(n,e),n._zod.processJSONSchema=(t,i,s)=>Pg(n,t,i,s),n.element=e.element},{min(n,e){return this.check(Fr(n,e))},nonempty(n){return this.check(Fr(1,n))},max(n,e){return this.check(nd(n,e))},length(n,e){return this.check(id(n,e))},unwrap(){return this.element}});function Rn(n,e){return fg(L0,n,e)}const I0=te("ZodObject",(n,e)=>{jr(),Qp.init(n,e),bt.init(n,e),n._zod.processJSONSchema=(t,i,s)=>Lg(n,t,i,s),Kh(n,"shape",t=>t._zod.def.shape,!1)},{keyof(){return cs(Object.keys(this._zod.def.shape))},catchall(n){return this.clone(rn(this._zod.def,{catchall:n}))},passthrough(){return this.clone(rn(this._zod.def,{catchall:pl()}))},loose(){return this.clone(rn(this._zod.def,{catchall:pl()}))},strict(){return this.clone(rn(this._zod.def,{catchall:P0()}))},strip(){return this.clone(rn(this._zod.def,{catchall:void 0}))},extend(n){return Bh(this,n)},safeExtend(n){return kh(this,n)},merge(n){return Gh(this,n)},pick(n){return Fh(this,n)},omit(n){return zh(this,n)},partial(...n){return zc(vd,this,n[0])},exactPartial(...n){return zc(Sd,this,n[0],"exactPartial")},required(...n){return Hh(xd,this,n[0])}});function Zn(n,e){const t={type:"object",shape:n??{},...Ae(e)};return new I0(t)}const D0=te("ZodUnion",(n,e)=>{em.init(n,e),bt.init(n,e),n._zod.processJSONSchema=(t,i,s)=>Ig(n,t,i,s),n.options=e.options});function N0(n,e){return new D0({type:"union",options:n,...Ae(e)})}const U0=te("ZodIntersection",(n,e)=>{tm.init(n,e),bt.init(n,e),n._zod.processJSONSchema=(t,i,s)=>Dg(n,t,i,s)});function O0(n,e){return new U0({type:"intersection",left:n,right:e})}const ml=te("ZodRecord",(n,e)=>{jr(),nm.init(n,e),bt.init(n,e),n._zod.processJSONSchema=(t,i,s)=>Ug(n,t,i,s),n.keyType=e.keyType,n.valueType=e.valueType});function F0(n,e,t){return!e||!e._zod?new ml({type:"record",keyType:vt(),valueType:n,...Ae(e)}):new ml({type:"record",keyType:n,valueType:e,...Ae(t)})}const Ja=te("ZodEnum",(n,e)=>{im.init(n,e),bt.init(n,e),n._zod.processJSONSchema=(i,s,r)=>Ag(n,i,s),n.enum=e.entries,n.options=[...n._zod.values];const t=new Set(Object.keys(e.entries));n.extract=(i,s)=>{const r={};for(const a of i)if(t.has(a))r[a]=e.entries[a];else throw new Error(`Key ${a} not found in enum`);return new Ja({...e,checks:[],...Ae(s),entries:r})},n.exclude=(i,s)=>{const r={...e.entries};for(const a of i)if(t.has(a))delete r[a];else throw new Error(`Key ${a} not found in enum`);return new Ja({...e,checks:[],...Ae(s),entries:r})}});function cs(n,e){const t=Array.isArray(n)?Object.fromEntries(n.map(i=>[i,i])):n;return new Ja({type:"enum",entries:t,...Ae(e)})}const z0=te("ZodTransform",(n,e)=>{jr(),sm.init(n,e),bt.init(n,e),n._zod.processJSONSchema=(t,i,s)=>Cg(n,t,i,s),n._zod.parse=(t,i)=>{if(i.direction==="backward")throw new Fu(n.constructor.name);t.addIssue=r=>{if(typeof r=="string")t.issues.push(Ns(r,t.value,e));else{const a=r;a.fatal&&(a.continue=!1),a.code??(a.code="custom"),"input"in a||(a.input=t.value),a.inst??(a.inst=n),t.issues.push(Ns(a))}};const s=e.transform(t.value,t);return s instanceof Promise?s.then(r=>(t.value=r,t)):(t.value=s,t)}});function B0(n){return new z0({type:"transform",transform:n})}const vd=te("ZodOptional",(n,e)=>{ju.init(n,e),bt.init(n,e),n._zod.processJSONSchema=(t,i,s)=>md(n,t,i,s),n.unwrap=()=>n._zod.def.innerType});function gl(n){return new vd({type:"optional",innerType:n})}const Sd=te("ZodExactOptional",(n,e)=>{rm.init(n,e),bt.init(n,e),n._zod.processJSONSchema=(t,i,s)=>md(n,t,i,s),n.unwrap=()=>n._zod.def.innerType});function k0(n){return new Sd({type:"optional",innerType:n})}const G0=te("ZodNullable",(n,e)=>{am.init(n,e),bt.init(n,e),n._zod.processJSONSchema=(t,i,s)=>Og(n,t,i,s),n.unwrap=()=>n._zod.def.innerType});function _l(n){return new G0({type:"nullable",innerType:n})}const H0=te("ZodDefault",(n,e)=>{om.init(n,e),bt.init(n,e),n._zod.processJSONSchema=(t,i,s)=>zg(n,t,i,s),n.unwrap=()=>n._zod.def.innerType,n.removeDefault=n.unwrap});function V0(n,e){return new H0({type:"default",innerType:n,get defaultValue(){return typeof e=="function"?e():Lu(e)}})}const W0=te("ZodPrefault",(n,e)=>{cm.init(n,e),bt.init(n,e),n._zod.processJSONSchema=(t,i,s)=>Bg(n,t,i,s),n.unwrap=()=>n._zod.def.innerType});function $0(n,e){return new W0({type:"prefault",innerType:n,get defaultValue(){return typeof e=="function"?e():Lu(e)}})}const xd=te("ZodNonOptional",(n,e)=>{lm.init(n,e),bt.init(n,e),n._zod.processJSONSchema=(t,i,s)=>Fg(n,t,i,s),n.unwrap=()=>n._zod.def.innerType});function X0(n,e){return new xd({type:"nonoptional",innerType:n,...Ae(e)})}const Z0=te("ZodCatch",(n,e)=>{um.init(n,e),bt.init(n,e),n._zod.processJSONSchema=(t,i,s)=>kg(n,t,i,s),n.unwrap=()=>n._zod.def.innerType,n.removeCatch=n.unwrap});function q0(n,e){return new Z0({type:"catch",innerType:n,catchValue:typeof e=="function"?e:jh(e)})}const Y0=te("ZodPipe",(n,e)=>{dm.init(n,e),bt.init(n,e),n._zod.processJSONSchema=(t,i,s)=>Gg(n,t,i,s),n.in=e.in,n.out=e.out});function vl(n,e){return new Y0({type:"pipe",in:n,out:e})}const K0=te("ZodReadonly",(n,e)=>{hm.init(n,e),bt.init(n,e),n._zod.processJSONSchema=(t,i,s)=>Hg(n,t,i,s),n.unwrap=()=>n._zod.def.innerType});function J0(n){return new K0({type:"readonly",innerType:n})}const j0=te("ZodCustom",(n,e)=>{fm.init(n,e),bt.init(n,e),n._zod.processJSONSchema=(t,i,s)=>Rg(n,t,i,s)});function Q0(n,e={}){return pg(j0,n,e)}function e_(n,e){return mg(n,e)}const ja=cs(["rifle","smg","bazooka","flamethrower","minigun"]),Qa=cs(["medic","demo","sniper"]),t_=cs(["firepower","fireRate","startingSquad","studMagnet","armor","airstrikeCharge"]),n_=cs(["carpet_beach","sandbox_trench","kitchen_counter","attic_fortress"]),i_=cs(["boss_turret","boss_bulldozer","boss_toaster","boss_megatank"]),s_=Zn({id:ja,name:vt().min(1),shortName:vt().min(1),description:vt().min(1),unlockCost:Be().int().nonnegative(),damage:Be().positive(),fireIntervalMs:Be().positive(),projectileSpeed:Be().positive(),projectilesPerVolley:Be().int().positive(),spreadDeg:Be().nonnegative(),splashRadius:Be().nonnegative(),pierce:Be().int().positive(),bulletFrame:vt().min(1),accentColor:vt().min(1)}),r_=Zn({id:Qa,name:vt().min(1),callsign:vt().min(1),description:vt().min(1),unlockCost:Be().int().nonnegative(),spriteFrame:vt().min(1),accentColor:vt().min(1)}),a_=Zn({id:t_,name:vt().min(1),description:vt().min(1),maxLevel:Be().int().positive(),baseCost:Be().int().positive(),costStep:Be().int().positive(),perLevelLabel:vt().min(1)}),Md=Zn({id:Be().int().nonnegative(),title:vt().min(1),operationName:vt().min(1),biome:n_,seed:Be().int().positive(),waveCount:Be().int().positive(),enemyHpScale:Be().positive(),enemySpeedScale:Be().positive(),bossType:i_,bossName:vt().min(1),bossHp:Be().int().positive(),clearBonusStuds:Be().int().nonnegative(),targetSquadFor3Stars:Be().int().positive(),isEndless:Er().default(!1)}),o_=Zn({id:vt().min(1),name:vt().min(1),description:vt().min(1),rewardStuds:Be().int().positive(),icon:vt().min(1)}),c_=Zn({soundEnabled:Er().default(!0),hapticsEnabled:Er().default(!0),reducedMotion:Er().default(!1)}),l_=Zn({runsPlayed:Be().int().nonnegative().default(0),missionsWon:Be().int().nonnegative().default(0),totalKills:Be().int().nonnegative().default(0),totalGatesFlipped:Be().int().nonnegative().default(0),totalBarrelsPopped:Be().int().nonnegative().default(0),totalAirstrikes:Be().int().nonnegative().default(0),maxSquadReached:Be().int().nonnegative().default(0),bossesMelted:Be().int().nonnegative().default(0),bestEndlessWave:Be().int().nonnegative().default(0),flawlessClears:Be().int().nonnegative().default(0)}),yd=Zn({schemaVersion:Be().int().positive().default(1),studs:Be().int().nonnegative().default(0),xp:Be().int().nonnegative().default(0),highestMissionUnlocked:Be().int().min(1).max(12).default(1),missionStars:F0(vt(),Be().int().min(0).max(3)).default({}),unlockedWeapons:Rn(ja).default(["rifle"]),equippedWeapon:ja.default("rifle"),unlockedSpecialists:Rn(Qa).default([]),activeSpecialists:Rn(Qa).default([]),upgrades:Zn({firepower:Be().int().min(0).max(5).default(0),fireRate:Be().int().min(0).max(5).default(0),startingSquad:Be().int().min(0).max(5).default(0),studMagnet:Be().int().min(0).max(5).default(0),armor:Be().int().min(0).max(5).default(0),airstrikeCharge:Be().int().min(0).max(5).default(0)}).default({firepower:0,fireRate:0,startingSquad:0,studMagnet:0,armor:0,airstrikeCharge:0}),earnedMedals:Rn(vt()).default([]),stats:l_.default({runsPlayed:0,missionsWon:0,totalKills:0,totalGatesFlipped:0,totalBarrelsPopped:0,totalAirstrikes:0,maxSquadReached:0,bossesMelted:0,bestEndlessWave:0,flawlessClears:0}),settings:c_.default({soundEnabled:!0,hapticsEnabled:!0,reducedMotion:!1})}),Qr=Rn(s_).parse([{id:"rifle",name:"M16 Plastic Rifle",shortName:"M16 RIFLE",description:"Reliable rapid-fire green plastic standard issue.",unlockCost:0,damage:10,fireIntervalMs:220,projectileSpeed:760,projectilesPerVolley:1,spreadDeg:3,splashRadius:0,pierce:1,bulletFrame:"bullet_rifle",accentColor:"#7cb342"},{id:"smg",name:"Twin Toy SMGs",shortName:"TWIN SMG",description:"Double-stream hailstorm that flips red gates fast.",unlockCost:140,damage:8,fireIntervalMs:145,projectileSpeed:790,projectilesPerVolley:2,spreadDeg:10,splashRadius:0,pierce:1,bulletFrame:"bullet_smg",accentColor:"#29b6f6"},{id:"bazooka",name:"Sarge's Toy Bazooka",shortName:"BAZOOKA",description:"High-impact plastic rockets with wide blast splash.",unlockCost:320,damage:34,fireIntervalMs:460,projectileSpeed:620,projectilesPerVolley:1,spreadDeg:2,splashRadius:72,pierce:1,bulletFrame:"bullet_rocket",accentColor:"#ef5350"},{id:"flamethrower",name:"Melt-O-Matic Flamer",shortName:"FLAMER",description:"Wide scorching cone that pierces & melts Tan formations.",unlockCost:520,damage:14,fireIntervalMs:120,projectileSpeed:520,projectilesPerVolley:3,spreadDeg:22,splashRadius:28,pierce:2,bulletFrame:"bullet_flame",accentColor:"#ff7043"},{id:"minigun",name:"Brass Gatling Minigun",shortName:"MINIGUN",description:"Relentless plastic storm. Shreds bosses & gates alike.",unlockCost:820,damage:13,fireIntervalMs:85,projectileSpeed:840,projectilesPerVolley:2,spreadDeg:12,splashRadius:0,pierce:1,bulletFrame:"bullet_rifle",accentColor:"#f5c518"}]),wr=Object.fromEntries(Qr.map(n=>[n.id,n])),sc=Rn(r_).parse([{id:"medic",name:'Medic "Doc"',callsign:"DOC",description:"Recovers +2 plastic troops after every wave & reduces collision loss.",unlockCost:180,spriteFrame:"green_medic",accentColor:"#ef5350"},{id:"demo",name:'Demo "Boomer"',callsign:"BOOMER",description:"Every 5th volley launches an explosive mini-rocket into Tan lines.",unlockCost:360,spriteFrame:"green_demo",accentColor:"#ff9800"},{id:"sniper",name:'Sniper "Hawkeye"',callsign:"HAWKEYE",description:"Fires high-velocity piercing bolts that punch straight through shields.",unlockCost:540,spriteFrame:"green_sniper",accentColor:"#26c6da"}]),rc=Rn(a_).parse([{id:"firepower",name:"Heavy Plastic",description:"Boosts all weapon bullet damage.",maxLevel:5,baseCost:55,costStep:55,perLevelLabel:"+18% DMG"},{id:"fireRate",name:"Hair Trigger",description:"Faster volleys for quicker gate flips.",maxLevel:5,baseCost:65,costStep:60,perLevelLabel:"+12% ROF"},{id:"startingSquad",name:"Reinforcements",description:"Deploy with extra plastic troopers on frame 1.",maxLevel:5,baseCost:75,costStep:70,perLevelLabel:"+2 Troops"},{id:"studMagnet",name:"Brass Magnet",description:"Wider stud pickup radius + bonus stud value.",maxLevel:5,baseCost:50,costStep:50,perLevelLabel:"+15% Studs"},{id:"armor",name:"Thick Molding",description:"Higher chance to deflect enemy hits without losing a trooper.",maxLevel:5,baseCost:70,costStep:65,perLevelLabel:"+10% Save"},{id:"airstrikeCharge",name:"Air Support",description:"Toy Biplane Airstrike charges faster and hits harder.",maxLevel:5,baseCost:60,costStep:60,perLevelLabel:"+20% Charge"}]),u_={carpet_beach:{name:"Carpet Beach",bgHex:7228202,laneHex:8871480,stripeHex:6044960,borderHex:3894818,cssAccent:"#8bc34a"},sandbox_trench:{name:"Sandbox Trench",bgHex:13148517,laneHex:14267512,stripeHex:11898194,borderHex:3046706,cssAccent:"#ffb74d"},kitchen_counter:{name:"Kitchen Counter",bgHex:3622735,laneHex:4545124,stripeHex:2503224,borderHex:44225,cssAccent:"#4dd0e1"},attic_fortress:{name:"Attic Fortress",bgHex:4073251,laneHex:5125166,stripeHex:2824984,borderHex:14172949,cssAccent:"#ff7043"}},eo=Rn(Md).parse([{id:1,title:"Beachhead Rug",operationName:"OP 1: CARPET BEACH",biome:"carpet_beach",seed:101,waveCount:4,enemyHpScale:.85,enemySpeedScale:.9,bossType:"boss_turret",bossName:"CPL. TIN-CAN TURRET",bossHp:420,clearBonusStuds:75,targetSquadFor3Stars:16,isEndless:!1},{id:2,title:"Lincoln Log Alley",operationName:"OP 1: CARPET BEACH",biome:"carpet_beach",seed:102,waveCount:5,enemyHpScale:1,enemySpeedScale:.95,bossType:"boss_turret",bossName:"SGT. TWIN-CAN",bossHp:620,clearBonusStuds:95,targetSquadFor3Stars:20,isEndless:!1},{id:3,title:"Toybox Break-Out",operationName:"OP 1: CARPET BEACH",biome:"carpet_beach",seed:103,waveCount:5,enemyHpScale:1.18,enemySpeedScale:1,bossType:"boss_turret",bossName:"CAPT. TIN-CANNON",bossHp:850,clearBonusStuds:120,targetSquadFor3Stars:24,isEndless:!1},{id:4,title:"Bucket Ridge",operationName:"OP 2: SANDBOX TRENCH",biome:"sandbox_trench",seed:201,waveCount:5,enemyHpScale:1.35,enemySpeedScale:1.02,bossType:"boss_bulldozer",bossName:"SGT. BULLDOZER",bossHp:1150,clearBonusStuds:145,targetSquadFor3Stars:26,isEndless:!1},{id:5,title:"Dune Barricade",operationName:"OP 2: SANDBOX TRENCH",biome:"sandbox_trench",seed:202,waveCount:6,enemyHpScale:1.55,enemySpeedScale:1.05,bossType:"boss_bulldozer",bossName:"IRON SCOOP",bossHp:1480,clearBonusStuds:170,targetSquadFor3Stars:28,isEndless:!1},{id:6,title:"Sandcastle Siege",operationName:"OP 2: SANDBOX TRENCH",biome:"sandbox_trench",seed:203,waveCount:6,enemyHpScale:1.78,enemySpeedScale:1.08,bossType:"boss_bulldozer",bossName:"GEN. DOZER PRIME",bossHp:1850,clearBonusStuds:200,targetSquadFor3Stars:32,isEndless:!1},{id:7,title:"Linoleum Ambush",operationName:"OP 3: KITCHEN COUNTER",biome:"kitchen_counter",seed:301,waveCount:6,enemyHpScale:2,enemySpeedScale:1.1,bossType:"boss_toaster",bossName:"THE TOASTER MECH",bossHp:2300,clearBonusStuds:230,targetSquadFor3Stars:34,isEndless:!1},{id:8,title:"Cereal Box Canyon",operationName:"OP 3: KITCHEN COUNTER",biome:"kitchen_counter",seed:302,waveCount:6,enemyHpScale:2.25,enemySpeedScale:1.12,bossType:"boss_toaster",bossName:"CHROME CRISP-9000",bossHp:2750,clearBonusStuds:260,targetSquadFor3Stars:36,isEndless:!1},{id:9,title:"Pantry Blitz",operationName:"OP 3: KITCHEN COUNTER",biome:"kitchen_counter",seed:303,waveCount:7,enemyHpScale:2.55,enemySpeedScale:1.15,bossType:"boss_toaster",bossName:"INFERNO TOASTER",bossHp:3300,clearBonusStuds:300,targetSquadFor3Stars:40,isEndless:!1},{id:10,title:"Battery Bunker",operationName:"OP 4: ATTIC FORTRESS",biome:"attic_fortress",seed:401,waveCount:7,enemyHpScale:2.9,enemySpeedScale:1.16,bossType:"boss_megatank",bossName:"TAN IRONCLAD",bossHp:3900,clearBonusStuds:340,targetSquadFor3Stars:42,isEndless:!1},{id:11,title:"Workbench Gauntlet",operationName:"OP 4: ATTIC FORTRESS",biome:"attic_fortress",seed:402,waveCount:7,enemyHpScale:3.3,enemySpeedScale:1.18,bossType:"boss_megatank",bossName:"COL. PLASTIC-CRUSHER",bossHp:4600,clearBonusStuds:390,targetSquadFor3Stars:45,isEndless:!1},{id:12,title:"Plastro's Last Stand",operationName:"OP 4: ATTIC FORTRESS",biome:"attic_fortress",seed:403,waveCount:8,enemyHpScale:3.8,enemySpeedScale:1.2,bossType:"boss_megatank",bossName:"PLASTRO'S MEGA-TANK",bossHp:5600,clearBonusStuds:500,targetSquadFor3Stars:48,isEndless:!1}]),bd=Md.parse({id:0,title:"Endless Toybox Blitz",operationName:"ENDLESS SURVIVAL",biome:"carpet_beach",seed:9001,waveCount:999,enemyHpScale:1.1,enemySpeedScale:1,bossType:"boss_turret",bossName:"ENDLESS BOSS",bossHp:900,clearBonusStuds:0,targetSquadFor3Stars:30,isEndless:!0});function Cs(n){return n===0?bd:eo.find(e=>e.id===n)??eo[0]}const to=Rn(o_).parse([{id:"first_victory",name:"Boot Camp Grad",description:"Clear your first Operation.",rewardStuds:60,icon:"🎖️"},{id:"gate_flipper",name:"Gate Flipper",description:"Flip 10 hostile Red gates into Blue.",rewardStuds:80,icon:"🔄"},{id:"swarm_30",name:"Plastic Swarm",description:"Command 30+ troopers at once.",rewardStuds:100,icon:"🪖"},{id:"swarm_60",name:"Toybox Legion",description:"Command 60+ troopers at once.",rewardStuds:180,icon:"⭐"},{id:"barrel_popper",name:"Demolitions",description:"Detonate 15 explosive red barrels.",rewardStuds:90,icon:"💥"},{id:"air_ace",name:"Biplane Ace",description:"Call in 5 Tactical Airstrikes.",rewardStuds:90,icon:"✈️"},{id:"boss_hunter",name:"Plastic Melter",description:"Melt 5 Tan Empire Bosses.",rewardStuds:150,icon:"🔥"},{id:"flawless_op",name:"Untouchable",description:"Earn a 3-Star clear on any mission.",rewardStuds:120,icon:"🏆"},{id:"kill_250",name:"Tan Sweeper",description:"Melt 250 Tan troopers total.",rewardStuds:120,icon:"🎯"},{id:"armory_collector",name:"Full Arsenal",description:"Unlock 3 different weapons.",rewardStuds:150,icon:"🔫"},{id:"endless_10",name:"Toybox Veteran",description:"Reach Wave 10 in Endless Toybox.",rewardStuds:200,icon:"♾️"},{id:"campaign_hero",name:"Sarge's Hero",description:"Defeat Plastro's Mega-Tank (Mission 12).",rewardStuds:400,icon:"👑"}]),Ks=[{title:"PRIVATE",minXp:0,badge:"I"},{title:"CORPORAL",minXp:120,badge:"II"},{title:"SERGEANT",minXp:320,badge:"III"},{title:"LIEUTENANT",minXp:650,badge:"★"},{title:"CAPTAIN",minXp:1150,badge:"★★"},{title:"MAJOR",minXp:1850,badge:"✦"},{title:"COLONEL",minXp:2800,badge:"🦅"},{title:"GENERAL",minXp:4200,badge:"★★★★"}];function ha(n){let e=0;for(let r=0;r<Ks.length;r++)n>=Ks[r].minXp&&(e=r);const t=Ks[e],i=Ks[e+1]??null,s=i?Math.min(1,Math.max(0,(n-t.minXp)/(i.minXp-t.minXp))):1;return{current:t,next:i,progress:s,index:e}}function ac(n,e){return n.baseCost+e*n.costStep}const Ed="plastic_platoon_save_v1";function Sl(){return yd.parse({})}function d_(){try{const n=localStorage.getItem(Ed);if(!n)return Sl();const e=JSON.parse(n);return yd.parse(e)}catch{return Sl()}}function xl(n){try{localStorage.setItem(Ed,JSON.stringify(n))}catch{}}function Kn(n){return{damageMultiplier:1+n.upgrades.firepower*.18,fireRateMultiplier:1+n.upgrades.fireRate*.12,startingSquad:3+n.upgrades.startingSquad*2,studValueMultiplier:1+n.upgrades.studMagnet*.15,studMagnetRadius:95+n.upgrades.studMagnet*28,armorSaveChance:Math.min(.55,n.upgrades.armor*.1),airstrikeChargeMultiplier:1+n.upgrades.airstrikeCharge*.2,airstrikeDamage:180+n.upgrades.airstrikeCharge*55}}function h_(n,e){const t=rc.find(r=>r.id===e);if(!t)return null;const i=n.upgrades[e];if(i>=t.maxLevel)return null;const s=ac(t,i);return n.studs<s?null:{...n,studs:n.studs-s,upgrades:{...n.upgrades,[e]:i+1}}}function f_(n,e){const t=Qr.find(i=>i.id===e);return t?n.unlockedWeapons.includes(e)?{...n,equippedWeapon:e}:n.studs<t.unlockCost?null:{...n,studs:n.studs-t.unlockCost,unlockedWeapons:[...n.unlockedWeapons,e],equippedWeapon:e}:null}function p_(n,e){const t=sc.find(i=>i.id===e);if(!t)return null;if(n.unlockedSpecialists.includes(e)){const i=n.activeSpecialists.includes(e)?n.activeSpecialists.filter(s=>s!==e):[...n.activeSpecialists,e];return{...n,activeSpecialists:i}}return n.studs<t.unlockCost?null:{...n,studs:n.studs-t.unlockCost,unlockedSpecialists:[...n.unlockedSpecialists,e],activeSpecialists:[...n.activeSpecialists,e]}}function m_(n){const e=[],t=s=>n.earnedMedals.includes(s),i=[["first_victory",n.stats.missionsWon>=1],["gate_flipper",n.stats.totalGatesFlipped>=10],["swarm_30",n.stats.maxSquadReached>=30],["swarm_60",n.stats.maxSquadReached>=60],["barrel_popper",n.stats.totalBarrelsPopped>=15],["air_ace",n.stats.totalAirstrikes>=5],["boss_hunter",n.stats.bossesMelted>=5],["flawless_op",n.stats.flawlessClears>=1],["kill_250",n.stats.totalKills>=250],["armory_collector",n.unlockedWeapons.length>=3],["endless_10",n.stats.bestEndlessWave>=10],["campaign_hero",(n.missionStars[12]??0)>=1]];for(const[s,r]of i)if(r&&!t(s)){const a=to.find(o=>o.id===s);a&&e.push(a)}return e}function g_(n,e){const t=Cs(e.missionId);let i=0;!t.isEndless&&e.victory&&(i=1,e.endingSquad>=Math.ceil(t.targetSquadFor3Stars*.55)&&(i=2),(e.endingSquad>=t.targetSquadFor3Stars||e.troopsLost<=2)&&(i=3));const s=n.missionStars[String(e.missionId)]??0,r=!t.isEndless&&e.victory&&s===0,a=!t.isEndless&&e.victory?r?t.clearBonusStuds:Math.round(t.clearBonusStuds*.45):0,o=e.kills*2+e.wavesCleared*14+(e.victory?65:15)+e.bossesMelted*40,c={...n.missionStars};!t.isEndless&&i>s&&(c[String(e.missionId)]=i);const l=!t.isEndless&&e.victory&&e.missionId===n.highestMissionUnlocked&&n.highestMissionUnlocked<12,u=l?n.highestMissionUnlocked+1:n.highestMissionUnlocked,h=!t.isEndless&&e.victory&&e.missionId===3&&s===0,d={...n,studs:n.studs+e.studsCollected+a,xp:n.xp+o,highestMissionUnlocked:u,missionStars:c,stats:{runsPlayed:n.stats.runsPlayed+1,missionsWon:n.stats.missionsWon+(e.victory?1:0),totalKills:n.stats.totalKills+e.kills,totalGatesFlipped:n.stats.totalGatesFlipped+e.gatesFlipped,totalBarrelsPopped:n.stats.totalBarrelsPopped+e.barrelsPopped,totalAirstrikes:n.stats.totalAirstrikes+e.airstrikesUsed,maxSquadReached:Math.max(n.stats.maxSquadReached,e.maxSquad),bossesMelted:n.stats.bossesMelted+e.bossesMelted,bestEndlessWave:t.isEndless?Math.max(n.stats.bestEndlessWave,e.wavesCleared):n.stats.bestEndlessWave,flawlessClears:n.stats.flawlessClears+(i===3?1:0)}},f=m_(d),g=f.reduce((p,m)=>p+m.rewardStuds,0);return{state:{...d,studs:d.studs+g,earnedMedals:[...d.earnedMedals,...f.map(p=>p.id)]},starsEarned:i,clearBonus:a,medalBonus:g,totalStudsGained:e.studsCollected+a+g,xpGained:o,newlyEarnedMedals:f,unlockedNextMission:l,unlockedEndless:h}}function Ml(n){let e=1/0,t="Maxed Out!",i=!1;for(const s of rc){const r=n.upgrades[s.id];if(r<s.maxLevel){const a=ac(s,r);n.studs>=a&&(i=!0),a<e&&(e=a,t=`${s.name} Lv.${r+1}`)}}for(const s of Qr)n.unlockedWeapons.includes(s.id)||(n.studs>=s.unlockCost&&(i=!0),s.unlockCost<e&&(e=s.unlockCost,t=s.name));for(const s of sc)n.unlockedSpecialists.includes(s.id)||(n.studs>=s.unlockCost&&(i=!0),s.unlockCost<e&&(e=s.unlockCost,t=s.name));return{canAffordSomething:i,closestLabel:t,studsNeeded:e===1/0?0:Math.max(0,e-n.studs)}}const oc="187",__=0,yl=1,v_=2,Tr=1,wd=2,Es=3,Ai=0,Qt=1,Gn=2,Ji=0,Ps=1,bl=2,El=3,wl=4,S_=5,Yi=100,x_=101,M_=102,y_=103,b_=104,E_=200,w_=201,T_=202,A_=203,Td=204,Ad=205,R_=206,C_=207,P_=208,L_=209,I_=210,D_=211,N_=212,U_=213,O_=214,no=0,io=1,so=2,Us=3,ro=4,ao=5,oo=6,co=7,Rd=0,F_=1,z_=2,Wn=0,Cd=1,Pd=2,Ld=3,cc=4,Id=5,Dd=6,Nd=7,Ud=300,ns=301,Os=302,fa=303,pa=304,lo=1e3,Vn=1001,uo=1002,Gt=1003,B_=1004,Js=1005,jt=1006,ma=1007,ri=1008,an=1009,Od=1010,Fd=1011,Fs=1012,lc=1013,Dn=1014,Cn=1015,Nn=1016,uc=1017,dc=1018,is=1020,zd=35902,Bd=35899,kd=1021,Gd=1022,Pn=1023,ui=1026,ai=1027,Hd=1028,hc=1029,Ri=1030,fc=1031,pc=1033,Ar=33776,Rr=33777,Cr=33778,Pr=33779,ho=35840,fo=35841,po=35842,mo=35843,go=36196,_o=37492,vo=37496,So=37488,xo=37489,kr=37490,Mo=37491,yo=37808,bo=37809,Eo=37810,wo=37811,To=37812,Ao=37813,Ro=37814,Co=37815,Po=37816,Lo=37817,Io=37818,Do=37819,No=37820,Uo=37821,Oo=36492,Fo=36494,zo=36495,Bo=36283,ko=36284,Gr=36285,Go=36286,k_=3200,Ho=0,G_=1,si="",sn="srgb",Hr="srgb-linear",Vr="linear",rt="srgb",ga=7680,H_=519,V_=512,W_=513,$_=514,Vd=515,X_=516,Z_=517,Wd=518,$d=519,Xd=35044,Tl="300 es",yn=2e3,zs=2001;function q_(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Wr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Y_(){const n=Wr("canvas");return n.style.display="block",n}const Al={};function $r(...n){const e="THREE."+n.shift();console.log(e,...n)}function Zd(n){const e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function De(...n){n=Zd(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Qe(...n){n=Zd(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Lr(...n){const e=n.join(" ");e in Al||(Al[e]=!0,De(...n))}function K_(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}const J_={[no]:no,[so]:oo,[ro]:ro,[Us]:ao,[io]:io,[oo]:so,[co]:co,[ao]:Us};class Li{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const s=i[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const Wt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Rl=1234567;const Ls=Math.PI/180,Bs=180/Math.PI;function mi(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Wt[n&255]+Wt[n>>8&255]+Wt[n>>16&255]+Wt[n>>24&255]+"-"+Wt[e&255]+Wt[e>>8&255]+"-"+Wt[e>>16&15|64]+Wt[e>>24&255]+"-"+Wt[t&63|128]+Wt[t>>8&255]+"-"+Wt[t>>16&255]+Wt[t>>24&255]+Wt[i&255]+Wt[i>>8&255]+Wt[i>>16&255]+Wt[i>>24&255]).toLowerCase()}function qe(n,e,t){return Math.max(e,Math.min(t,n))}function mc(n,e){return(n%e+e)%e}function j_(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function Q_(n,e,t){return n!==e?(t-n)/(e-n):0}function Is(n,e,t){return(1-t)*n+t*e}function ev(n,e,t,i){return Is(n,e,1-Math.exp(-t*i))}function tv(n,e=1){return e-Math.abs(mc(n,e*2)-e)}function nv(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function iv(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function sv(n,e){return n+Math.floor(Math.random()*(e-n+1))}function rv(n,e){return n+Math.random()*(e-n)}function av(n){return n*(.5-Math.random())}function ov(n){n!==void 0&&(Rl=n);let e=Rl+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function cv(n){return n*Ls}function lv(n){return n*Bs}function uv(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function dv(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function qd(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function hv(n,e,t,i,s){const r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+i)/2),u=a((e+i)/2),h=r((e-i)/2),d=a((e-i)/2),f=r((i-e)/2),g=a((i-e)/2);switch(s){case"XYX":n.set(o*u,c*h,c*d,o*l);break;case"YZY":n.set(c*d,o*u,c*h,o*l);break;case"ZXZ":n.set(c*h,c*d,o*u,o*l);break;case"XZX":n.set(o*u,c*g,c*f,o*l);break;case"YXY":n.set(c*f,o*u,c*g,o*l);break;case"ZYZ":n.set(c*g,c*f,o*u,o*l);break;default:De("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ea(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function gc(n,e){if(e.constructor===Float32Array)return n;const t=ea(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function _c(n,e){if(e.constructor===Float32Array)return n;const t=ea(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}const Ft={DEG2RAD:Ls,RAD2DEG:Bs,generateUUID:mi,clamp:qe,euclideanModulo:mc,mapLinear:j_,inverseLerp:Q_,lerp:Is,damp:ev,pingpong:tv,smoothstep:nv,smootherstep:iv,randInt:sv,randFloat:rv,randFloatSpread:av,seededRandom:ov,degToRad:cv,radToDeg:lv,isPowerOfTwo:uv,ceilPowerOfTwo:dv,floorPowerOfTwo:qd,setQuaternionFromProperEuler:hv,normalize:_c,denormalize:gc};class Fe{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=qe(this.x,e.x,t.x),this.y=qe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=qe(this.x,e,t),this.y=qe(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(qe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(qe(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ls{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let c=i[s+0],l=i[s+1],u=i[s+2],h=i[s+3],d=r[a+0],f=r[a+1],g=r[a+2],x=r[a+3];if(h!==x||c!==d||l!==f||u!==g){let p=c*d+l*f+u*g+h*x;p<0&&(d=-d,f=-f,g=-g,x=-x,p=-p);let m=1-o;if(p<.9995){const S=Math.acos(p),T=Math.sin(S);m=Math.sin(m*S)/T,o=Math.sin(o*S)/T,c=c*m+d*o,l=l*m+f*o,u=u*m+g*o,h=h*m+x*o}else{c=c*m+d*o,l=l*m+f*o,u=u*m+g*o,h=h*m+x*o;const S=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=S,l*=S,u*=S,h*=S}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,s,r,a){const o=i[s],c=i[s+1],l=i[s+2],u=i[s+3],h=r[a],d=r[a+1],f=r[a+2],g=r[a+3];return e[t]=o*g+u*h+c*f-l*d,e[t+1]=c*g+u*d+l*h-o*f,e[t+2]=l*g+u*f+o*d-c*h,e[t+3]=u*g-o*h-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(i/2),u=o(s/2),h=o(r/2),d=c(i/2),f=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=d*u*h+l*f*g,this._y=l*f*h-d*u*g,this._z=l*u*g+d*f*h,this._w=l*u*h-d*f*g;break;case"YXZ":this._x=d*u*h+l*f*g,this._y=l*f*h-d*u*g,this._z=l*u*g-d*f*h,this._w=l*u*h+d*f*g;break;case"ZXY":this._x=d*u*h-l*f*g,this._y=l*f*h+d*u*g,this._z=l*u*g+d*f*h,this._w=l*u*h-d*f*g;break;case"ZYX":this._x=d*u*h-l*f*g,this._y=l*f*h+d*u*g,this._z=l*u*g-d*f*h,this._w=l*u*h+d*f*g;break;case"YZX":this._x=d*u*h+l*f*g,this._y=l*f*h+d*u*g,this._z=l*u*g-d*f*h,this._w=l*u*h-d*f*g;break;case"XZY":this._x=d*u*h-l*f*g,this._y=l*f*h-d*u*g,this._z=l*u*g+d*f*h,this._w=l*u*h+d*f*g;break;default:De("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],u=t[6],h=t[10],d=i+o+h;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-c)*f,this._y=(r-l)*f,this._z=(a-s)*f}else if(i>o&&i>h){const f=2*Math.sqrt(1+i-o-h);this._w=(u-c)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+l)/f}else if(o>h){const f=2*Math.sqrt(1+o-i-h);this._w=(r-l)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(c+u)/f}else{const f=2*Math.sqrt(1+h-i-o);this._w=(a-s)/f,this._x=(r+l)/f,this._y=(c+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(qe(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,u=t._w;return this._x=i*u+a*o+s*l-r*c,this._y=s*u+a*c+r*o-i*l,this._z=r*u+a*l+i*c-s*o,this._w=a*u-i*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){const l=Math.acos(o),u=Math.sin(l);c=Math.sin(c*l)/u,t=Math.sin(t*l)/u,this._x=this._x*c+i*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+i*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class z{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Cl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Cl.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*i),u=2*(o*t-r*s),h=2*(r*i-a*t);return this.x=t+c*l+a*h-o*u,this.y=i+c*u+o*l-r*h,this.z=s+c*h+r*u-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=qe(this.x,e.x,t.x),this.y=qe(this.y,e.y,t.y),this.z=qe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=qe(this.x,e,t),this.y=qe(this.y,e,t),this.z=qe(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(qe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-i*c,this.z=i*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return _a.copy(this).projectOnVector(e),this.sub(_a)}reflect(e){return this.sub(_a.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(qe(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const _a=new z,Cl=new ls;class ze{static{this.prototype.isMatrix3=!0}constructor(e,t,i,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,c,l)}set(e,t,i,s,r,a,o,c,l){const u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=c,u[6]=i,u[7]=a,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],u=i[4],h=i[7],d=i[2],f=i[5],g=i[8],x=s[0],p=s[3],m=s[6],S=s[1],T=s[4],y=s[7],w=s[2],E=s[5],_=s[8];return r[0]=a*x+o*S+c*w,r[3]=a*p+o*T+c*E,r[6]=a*m+o*y+c*_,r[1]=l*x+u*S+h*w,r[4]=l*p+u*T+h*E,r[7]=l*m+u*y+h*_,r[2]=d*x+f*S+g*w,r[5]=d*p+f*T+g*E,r[8]=d*m+f*y+g*_,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8];return t*a*u-t*o*l-i*r*u+i*o*c+s*r*l-s*a*c}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],h=u*a-o*l,d=o*c-u*r,f=l*r-a*c,g=t*h+i*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/g;return e[0]=h*x,e[1]=(s*l-u*i)*x,e[2]=(o*i-s*a)*x,e[3]=d*x,e[4]=(u*t-s*c)*x,e[5]=(s*r-o*t)*x,e[6]=f*x,e[7]=(i*c-l*t)*x,e[8]=(a*t-i*r)*x,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){const c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return Lr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(va.makeScale(e,t)),this}rotate(e){return Lr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(va.makeRotation(-e)),this}translate(e,t){return Lr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(va.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const va=new ze,Pl=new ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ll=new ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function fv(){const n={enabled:!0,workingColorSpace:Hr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===rt&&(s.r=$n(s.r),s.g=$n(s.g),s.b=$n(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===rt&&(s.r=ji(s.r),s.g=ji(s.g),s.b=ji(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===si?Vr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Hr]:{primaries:e,whitePoint:i,transfer:Vr,toXYZ:Pl,fromXYZ:Ll,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:sn},outputColorSpaceConfig:{drawingBufferColorSpace:sn}},[sn]:{primaries:e,whitePoint:i,transfer:rt,toXYZ:Pl,fromXYZ:Ll,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:sn}}}),n}const Ye=fv();function $n(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ji(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Ii;class pv{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Ii===void 0&&(Ii=Wr("canvas")),Ii.width=e.width,Ii.height=e.height;const s=Ii.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Ii}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Wr("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=$n(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor($n(t[i]/255)*255):t[i]=$n(t[i]);return{data:t,width:e.width,height:e.height}}else return De("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let mv=0;class vc{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:mv++}),this.uuid=mi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Sa(s[a].image)):r.push(Sa(s[a]))}else r=Sa(s);i.url=r}return t||(e.images[this.uuid]=i),i}}function Sa(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?pv.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(De("Texture: Unable to serialize Texture."),{})}let gv=0;const xa=new z;class Xt extends Li{constructor(e=Xt.DEFAULT_IMAGE,t=Xt.DEFAULT_MAPPING,i=Vn,s=Vn,r=jt,a=ri,o=Pn,c=an,l=Xt.DEFAULT_ANISOTROPY,u=si){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:gv++}),this.uuid=mi(),this.name="",this.source=new vc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Fe(0,0),this.repeat=new Fe(1,1),this.center=new Fe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ze,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(xa).x}get height(){return this.source.getSize(xa).y}get depth(){return this.source.getSize(xa).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){De(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){De(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ud)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case lo:e.x=e.x-Math.floor(e.x);break;case Vn:e.x=e.x<0?0:1;break;case uo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case lo:e.y=e.y-Math.floor(e.y);break;case Vn:e.y=e.y<0?0:1;break;case uo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Xt.DEFAULT_IMAGE=null;Xt.DEFAULT_MAPPING=Ud;Xt.DEFAULT_ANISOTROPY=1;class Tt{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r;const c=e.elements,l=c[0],u=c[4],h=c[8],d=c[1],f=c[5],g=c[9],x=c[2],p=c[6],m=c[10];if(Math.abs(u-d)<.01&&Math.abs(h-x)<.01&&Math.abs(g-p)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+x)<.1&&Math.abs(g+p)<.1&&Math.abs(l+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const T=(l+1)/2,y=(f+1)/2,w=(m+1)/2,E=(u+d)/4,_=(h+x)/4,b=(g+p)/4;return T>y&&T>w?T<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(T),s=E/i,r=_/i):y>w?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=E/s,r=b/s):w<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),i=_/r,s=b/r),this.set(i,s,r,t),this}let S=Math.sqrt((p-g)*(p-g)+(h-x)*(h-x)+(d-u)*(d-u));return Math.abs(S)<.001&&(S=1),this.x=(p-g)/S,this.y=(h-x)/S,this.z=(d-u)/S,this.w=Math.acos((l+f+m-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=qe(this.x,e.x,t.x),this.y=qe(this.y,e.y,t.y),this.z=qe(this.z,e.z,t.z),this.w=qe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=qe(this.x,e,t),this.y=qe(this.y,e,t),this.z=qe(this.z,e,t),this.w=qe(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(qe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class _v extends Li{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:jt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Tt(0,0,e,t),this.scissorTest=!1,this.viewport=new Tt(0,0,e,t),this.textures=[];const s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Xt({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:jt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new vc(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ln extends _v{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class Yd extends Xt{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Gt,this.minFilter=Gt,this.wrapR=Vn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class vv extends Xt{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Gt,this.minFilter=Gt,this.wrapR=Vn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}class ft{static{this.prototype.isMatrix4=!0}constructor(e,t,i,s,r,a,o,c,l,u,h,d,f,g,x,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,c,l,u,h,d,f,g,x,p)}set(e,t,i,s,r,a,o,c,l,u,h,d,f,g,x,p){const m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=c,m[2]=l,m[6]=u,m[10]=h,m[14]=d,m[3]=f,m[7]=g,m[11]=x,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ft().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,i=e.elements,s=1/Di.setFromMatrixColumn(e,0).length(),r=1/Di.setFromMatrixColumn(e,1).length(),a=1/Di.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){const d=a*u,f=a*h,g=o*u,x=o*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=f+g*l,t[5]=d-x*l,t[9]=-o*c,t[2]=x-d*l,t[6]=g+f*l,t[10]=a*c}else if(e.order==="YXZ"){const d=c*u,f=c*h,g=l*u,x=l*h;t[0]=d+x*o,t[4]=g*o-f,t[8]=a*l,t[1]=a*h,t[5]=a*u,t[9]=-o,t[2]=f*o-g,t[6]=x+d*o,t[10]=a*c}else if(e.order==="ZXY"){const d=c*u,f=c*h,g=l*u,x=l*h;t[0]=d-x*o,t[4]=-a*h,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*u,t[9]=x-d*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){const d=a*u,f=a*h,g=o*u,x=o*h;t[0]=c*u,t[4]=g*l-f,t[8]=d*l+x,t[1]=c*h,t[5]=x*l+d,t[9]=f*l-g,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){const d=a*c,f=a*l,g=o*c,x=o*l;t[0]=c*u,t[4]=x-d*h,t[8]=g*h+f,t[1]=h,t[5]=a*u,t[9]=-o*u,t[2]=-l*u,t[6]=f*h+g,t[10]=d-x*h}else if(e.order==="XZY"){const d=a*c,f=a*l,g=o*c,x=o*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=d*h+x,t[5]=a*u,t[9]=f*h-g,t[2]=g*h-f,t[6]=o*u,t[10]=x*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Sv,e,xv)}lookAt(e,t,i){const s=this.elements;return tn.subVectors(e,t),tn.lengthSq()===0&&(tn.z=1),tn.normalize(),Jn.crossVectors(i,tn),Jn.lengthSq()===0&&(Math.abs(i.z)===1?tn.x+=1e-4:tn.z+=1e-4,tn.normalize(),Jn.crossVectors(i,tn)),Jn.normalize(),js.crossVectors(tn,Jn),s[0]=Jn.x,s[4]=js.x,s[8]=tn.x,s[1]=Jn.y,s[5]=js.y,s[9]=tn.y,s[2]=Jn.z,s[6]=js.z,s[10]=tn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],u=i[1],h=i[5],d=i[9],f=i[13],g=i[2],x=i[6],p=i[10],m=i[14],S=i[3],T=i[7],y=i[11],w=i[15],E=s[0],_=s[4],b=s[8],D=s[12],R=s[1],I=s[5],O=s[9],$=s[13],P=s[2],F=s[6],W=s[10],U=s[14],Q=s[3],H=s[7],j=s[11],J=s[15];return r[0]=a*E+o*R+c*P+l*Q,r[4]=a*_+o*I+c*F+l*H,r[8]=a*b+o*O+c*W+l*j,r[12]=a*D+o*$+c*U+l*J,r[1]=u*E+h*R+d*P+f*Q,r[5]=u*_+h*I+d*F+f*H,r[9]=u*b+h*O+d*W+f*j,r[13]=u*D+h*$+d*U+f*J,r[2]=g*E+x*R+p*P+m*Q,r[6]=g*_+x*I+p*F+m*H,r[10]=g*b+x*O+p*W+m*j,r[14]=g*D+x*$+p*U+m*J,r[3]=S*E+T*R+y*P+w*Q,r[7]=S*_+T*I+y*F+w*H,r[11]=S*b+T*O+y*W+w*j,r[15]=S*D+T*$+y*U+w*J,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],u=e[2],h=e[6],d=e[10],f=e[14],g=e[3],x=e[7],p=e[11],m=e[15],S=c*f-l*d,T=o*f-l*h,y=o*d-c*h,w=a*f-l*u,E=a*d-c*u,_=a*h-o*u;return t*(x*S-p*T+m*y)-i*(g*S-p*w+m*E)+s*(g*T-x*w+m*_)-r*(g*y-x*E+p*_)}determinantAffine(){const e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],c=e[2],l=e[6],u=e[10];return t*(a*u-o*l)-i*(r*u-o*c)+s*(r*l-a*c)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],h=e[9],d=e[10],f=e[11],g=e[12],x=e[13],p=e[14],m=e[15],S=t*o-i*a,T=t*c-s*a,y=t*l-r*a,w=i*c-s*o,E=i*l-r*o,_=s*l-r*c,b=u*x-h*g,D=u*p-d*g,R=u*m-f*g,I=h*p-d*x,O=h*m-f*x,$=d*m-f*p,P=S*$-T*O+y*I+w*R-E*D+_*b;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const F=1/P;return e[0]=(o*$-c*O+l*I)*F,e[1]=(s*O-i*$-r*I)*F,e[2]=(x*_-p*E+m*w)*F,e[3]=(d*E-h*_-f*w)*F,e[4]=(c*R-a*$-l*D)*F,e[5]=(t*$-s*R+r*D)*F,e[6]=(p*y-g*_-m*T)*F,e[7]=(u*_-d*y+f*T)*F,e[8]=(a*O-o*R+l*b)*F,e[9]=(i*R-t*O-r*b)*F,e[10]=(g*E-x*y+m*S)*F,e[11]=(h*y-u*E-f*S)*F,e[12]=(o*D-a*I-c*b)*F,e[13]=(t*I-i*D+s*b)*F,e[14]=(x*T-g*w-p*S)*F,e[15]=(u*w-h*T+d*S)*F,this}scale(e){const t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,c=e.z,l=r*a,u=r*o;return this.set(l*a+i,l*o-s*c,l*c+s*o,0,l*o+s*c,u*o+i,u*c-s*a,0,l*c-s*o,u*c+s*a,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){const s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,u=a+a,h=o+o,d=r*l,f=r*u,g=r*h,x=a*u,p=a*h,m=o*h,S=c*l,T=c*u,y=c*h,w=i.x,E=i.y,_=i.z;return s[0]=(1-(x+m))*w,s[1]=(f+y)*w,s[2]=(g-T)*w,s[3]=0,s[4]=(f-y)*E,s[5]=(1-(d+m))*E,s[6]=(p+S)*E,s[7]=0,s[8]=(g+T)*_,s[9]=(p-S)*_,s[10]=(1-(d+x))*_,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=Di.set(s[0],s[1],s[2]).length();const o=Di.set(s[4],s[5],s[6]).length(),c=Di.set(s[8],s[9],s[10]).length();r<0&&(a=-a),gn.copy(this);const l=1/a,u=1/o,h=1/c;return gn.elements[0]*=l,gn.elements[1]*=l,gn.elements[2]*=l,gn.elements[4]*=u,gn.elements[5]*=u,gn.elements[6]*=u,gn.elements[8]*=h,gn.elements[9]*=h,gn.elements[10]*=h,t.setFromRotationMatrix(gn),i.x=a,i.y=o,i.z=c,this}makePerspective(e,t,i,s,r,a,o=yn,c=!1){const l=this.elements,u=2*r/(t-e),h=2*r/(i-s),d=(t+e)/(t-e),f=(i+s)/(i-s);let g,x;if(c)g=r/(a-r),x=a*r/(a-r);else if(o===yn)g=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===zs)g=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=yn,c=!1){const l=this.elements,u=2/(t-e),h=2/(i-s),d=-(t+e)/(t-e),f=-(i+s)/(i-s);let g,x;if(c)g=1/(a-r),x=a/(a-r);else if(o===yn)g=-2/(a-r),x=-(a+r)/(a-r);else if(o===zs)g=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=h,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const Di=new z,gn=new ft,Sv=new z(0,0,0),xv=new z(1,1,1),Jn=new z,js=new z,tn=new z,Il=new ft,Dl=new ls;class di{constructor(e=0,t=0,i=0,s=di.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],u=s[9],h=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-qe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(qe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-qe(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(qe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-qe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:De("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Il.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Il,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Dl.setFromEuler(this),this.setFromQuaternion(Dl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}di.DEFAULT_ORDER="XYZ";class Kd{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Mv=0;const Nl=new z,Ni=new ls,On=new ft,Qs=new z,ps=new z,yv=new z,bv=new ls,Ul=new z(1,0,0),Ol=new z(0,1,0),Fl=new z(0,0,1),zl={type:"added"},Ev={type:"removed"},Ui={type:"childadded",child:null},Ma={type:"childremoved",child:null};class Bt extends Li{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Mv++}),this.uuid=mi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Bt.DEFAULT_UP.clone();const e=new z,t=new di,i=new ls,s=new z(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ft},normalMatrix:{value:new ze}}),this.matrix=new ft,this.matrixWorld=new ft,this.matrixAutoUpdate=Bt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Bt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Kd,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ni.setFromAxisAngle(e,t),this.quaternion.multiply(Ni),this}rotateOnWorldAxis(e,t){return Ni.setFromAxisAngle(e,t),this.quaternion.premultiply(Ni),this}rotateX(e){return this.rotateOnAxis(Ul,e)}rotateY(e){return this.rotateOnAxis(Ol,e)}rotateZ(e){return this.rotateOnAxis(Fl,e)}translateOnAxis(e,t){return Nl.copy(e).applyQuaternion(this.quaternion),this.position.add(Nl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ul,e)}translateY(e){return this.translateOnAxis(Ol,e)}translateZ(e){return this.translateOnAxis(Fl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(On.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Qs.copy(e):Qs.set(e,t,i);const s=this.parent;this.updateWorldMatrix(!0,!1),ps.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?On.lookAt(ps,Qs,this.up):On.lookAt(Qs,ps,this.up),this.quaternion.setFromRotationMatrix(On),s&&(On.extractRotation(s.matrixWorld),Ni.setFromRotationMatrix(On),this.quaternion.premultiply(Ni.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Qe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(zl),Ui.child=e,this.dispatchEvent(Ui),Ui.child=null):Qe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ev),Ma.child=e,this.dispatchEvent(Ma),Ma.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),On.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),On.multiply(e.parent.matrixWorld)),e.applyMatrix4(On),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(zl),Ui.child=e,this.dispatchEvent(Ui),Ui.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){const a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ps,e,yv),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ps,bv,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){const r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){const h=c[l];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){const o=a(e.geometries),c=a(e.materials),l=a(e.textures),u=a(e.images),h=a(e.shapes),d=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){const c=[];for(const l in o){const u=o[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Bt.DEFAULT_UP=new z(0,1,0);Bt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Bt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class it extends Bt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const wv={type:"move"};class ya{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new it,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new it,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new it,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null;const o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(const x of e.hand.values()){const p=t.getJointPose(x,i),m=this._getHandJoint(l,x);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}const u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,g=.005;l.inputState.pinching&&d>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(wv)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new it;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const Jd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},jn={h:0,s:0,l:0},er={h:0,s:0,l:0};function ba(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class $e{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=sn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ye.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=Ye.workingColorSpace){return this.r=e,this.g=t,this.b=i,Ye.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=Ye.workingColorSpace){if(e=mc(e,1),t=qe(t,0,1),i=qe(i,0,1),t===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=ba(a,r,e+1/3),this.g=ba(a,r,e),this.b=ba(a,r,e-1/3)}return Ye.colorSpaceToWorking(this,s),this}setStyle(e,t=sn){function i(r){r!==void 0&&parseFloat(r)<1&&De("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:De("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);De("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=sn){const i=Jd[e.toLowerCase()];return i!==void 0?this.setHex(i,t):De("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=$n(e.r),this.g=$n(e.g),this.b=$n(e.b),this}copyLinearToSRGB(e){return this.r=ji(e.r),this.g=ji(e.g),this.b=ji(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=sn){return Ye.workingToColorSpace($t.copy(this),e),Math.round(qe($t.r*255,0,255))*65536+Math.round(qe($t.g*255,0,255))*256+Math.round(qe($t.b*255,0,255))}getHexString(e=sn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ye.workingColorSpace){Ye.workingToColorSpace($t.copy(this),t);const i=$t.r,s=$t.g,r=$t.b,a=Math.max(i,s,r),o=Math.min(i,s,r);let c,l;const u=(o+a)/2;if(o===a)c=0,l=0;else{const h=a-o;switch(l=u<=.5?h/(a+o):h/(2-a-o),a){case i:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-i)/h+2;break;case r:c=(i-s)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=Ye.workingColorSpace){return Ye.workingToColorSpace($t.copy(this),t),e.r=$t.r,e.g=$t.g,e.b=$t.b,e}getStyle(e=sn){Ye.workingToColorSpace($t.copy(this),e);const t=$t.r,i=$t.g,s=$t.b;return e!==sn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(jn),this.setHSL(jn.h+e,jn.s+t,jn.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(jn),e.getHSL(er);const i=Is(jn.h,er.h,t),s=Is(jn.s,er.s,t),r=Is(jn.l,er.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const $t=new $e;$e.NAMES=Jd;class Sc{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new $e(e),this.near=t,this.far=i}clone(){return new Sc(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Tv extends Bt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new di,this.environmentIntensity=1,this.environmentRotation=new di,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const _n=new z,Fn=new z,Ea=new z,zn=new z,Oi=new z,Fi=new z,Bl=new z,wa=new z,Ta=new z,Aa=new z,Ra=new Tt,Ca=new Tt,Pa=new Tt;class fn{constructor(e=new z,t=new z,i=new z){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),_n.subVectors(e,t),s.cross(_n);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){_n.subVectors(s,t),Fn.subVectors(i,t),Ea.subVectors(e,t);const a=_n.dot(_n),o=_n.dot(Fn),c=_n.dot(Ea),l=Fn.dot(Fn),u=Fn.dot(Ea),h=a*l-o*o;if(h===0)return r.set(0,0,0),null;const d=1/h,f=(l*c-o*u)*d,g=(a*u-o*c)*d;return r.set(1-f-g,g,f)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,zn)===null?!1:zn.x>=0&&zn.y>=0&&zn.x+zn.y<=1}static getInterpolation(e,t,i,s,r,a,o,c){return this.getBarycoord(e,t,i,s,zn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,zn.x),c.addScaledVector(a,zn.y),c.addScaledVector(o,zn.z),c)}static getInterpolatedAttribute(e,t,i,s,r,a){return Ra.setScalar(0),Ca.setScalar(0),Pa.setScalar(0),Ra.fromBufferAttribute(e,t),Ca.fromBufferAttribute(e,i),Pa.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Ra,r.x),a.addScaledVector(Ca,r.y),a.addScaledVector(Pa,r.z),a}static isFrontFacing(e,t,i,s){return _n.subVectors(i,t),Fn.subVectors(e,t),_n.cross(Fn).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return _n.subVectors(this.c,this.b),Fn.subVectors(this.a,this.b),_n.cross(Fn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return fn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return fn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return fn.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return fn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return fn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,s=this.b,r=this.c;let a,o;Oi.subVectors(s,i),Fi.subVectors(r,i),wa.subVectors(e,i);const c=Oi.dot(wa),l=Fi.dot(wa);if(c<=0&&l<=0)return t.copy(i);Ta.subVectors(e,s);const u=Oi.dot(Ta),h=Fi.dot(Ta);if(u>=0&&h<=u)return t.copy(s);const d=c*h-u*l;if(d<=0&&c>=0&&u<=0&&c-u>0)return a=c/(c-u),t.copy(i).addScaledVector(Oi,a);Aa.subVectors(e,r);const f=Oi.dot(Aa),g=Fi.dot(Aa);if(g>=0&&f<=g)return t.copy(r);const x=f*l-c*g;if(x<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(i).addScaledVector(Fi,o);const p=u*g-f*h;if(p<=0&&h-u>=0&&f-g>=0)return Bl.subVectors(r,s),o=(h-u)/(h-u+(f-g)),t.copy(s).addScaledVector(Bl,o);const m=1/(p+x+d);return a=x*m,o=d*m,t.copy(i).addScaledVector(Oi,a).addScaledVector(Fi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Gs{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(vn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(vn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=vn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,vn):vn.fromBufferAttribute(r,a),vn.applyMatrix4(e.matrixWorld),this.expandByPoint(vn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),tr.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),tr.copy(i.boundingBox)),tr.applyMatrix4(e.matrixWorld),this.union(tr)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,vn),vn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ms),nr.subVectors(this.max,ms),zi.subVectors(e.a,ms),Bi.subVectors(e.b,ms),ki.subVectors(e.c,ms),Qn.subVectors(Bi,zi),ei.subVectors(ki,Bi),Si.subVectors(zi,ki);let t=[0,-Qn.z,Qn.y,0,-ei.z,ei.y,0,-Si.z,Si.y,Qn.z,0,-Qn.x,ei.z,0,-ei.x,Si.z,0,-Si.x,-Qn.y,Qn.x,0,-ei.y,ei.x,0,-Si.y,Si.x,0];return!La(t,zi,Bi,ki,nr)||(t=[1,0,0,0,1,0,0,0,1],!La(t,zi,Bi,ki,nr))?!1:(ir.crossVectors(Qn,ei),t=[ir.x,ir.y,ir.z],La(t,zi,Bi,ki,nr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,vn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(vn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Bn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Bn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Bn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Bn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Bn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Bn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Bn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Bn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Bn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Bn=[new z,new z,new z,new z,new z,new z,new z,new z],vn=new z,tr=new Gs,zi=new z,Bi=new z,ki=new z,Qn=new z,ei=new z,Si=new z,ms=new z,nr=new z,ir=new z,xi=new z;function La(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){xi.fromArray(n,r);const o=s.x*Math.abs(xi.x)+s.y*Math.abs(xi.y)+s.z*Math.abs(xi.z),c=e.dot(xi),l=t.dot(xi),u=i.dot(xi);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>o)return!1}return!0}const Rt=new z,sr=new Fe;let Av=0;class oi extends Li{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Av++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Xd,this.updateRanges=[],this.gpuType=Cn,this.version=0,this._normalizationScale=e!==void 0?ea(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)sr.fromBufferAttribute(this,t),sr.applyMatrix3(e),this.setXY(t,sr.x,sr.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Rt.fromBufferAttribute(this,t),Rt.applyMatrix3(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Rt.fromBufferAttribute(this,t),Rt.applyMatrix4(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Rt.fromBufferAttribute(this,t),Rt.applyNormalMatrix(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Rt.fromBufferAttribute(this,t),Rt.transformDirection(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):gc(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):_c(e,this.array)}}class jd extends oi{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class Qd extends oi{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class pt extends oi{constructor(e,t,i){super(new Float32Array(e),t,i)}}const Rv=new Gs,gs=new z,Ia=new z;class xc{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):Rv.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;gs.subVectors(e,this.center);const t=gs.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(gs,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ia.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(gs.copy(e.center).add(Ia)),this.expandByPoint(gs.copy(e.center).sub(Ia))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let Cv=0;const hn=new ft,Da=new Bt,Gi=new z,nn=new Gs,_s=new Gs,zt=new z;class on extends Li{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Cv++}),this.uuid=mi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(q_(e)?Qd:jd)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new ze().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return hn.makeRotationFromQuaternion(e),this.applyMatrix4(hn),this}rotateX(e){return hn.makeRotationX(e),this.applyMatrix4(hn),this}rotateY(e){return hn.makeRotationY(e),this.applyMatrix4(hn),this}rotateZ(e){return hn.makeRotationZ(e),this.applyMatrix4(hn),this}translate(e,t,i){return hn.makeTranslation(e,t,i),this.applyMatrix4(hn),this}scale(e,t,i){return hn.makeScale(e,t,i),this.applyMatrix4(hn),this}lookAt(e){return Da.lookAt(e),Da.updateMatrix(),this.applyMatrix4(Da.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Gi).negate(),this.translate(Gi.x,Gi.y,Gi.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new pt(i,3))}else{const i=Math.min(e.length,t.count);for(let s=0;s<i;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&De("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Gs);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Qe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){const r=t[i];nn.setFromBufferAttribute(r),this.morphTargetsRelative?(zt.addVectors(this.boundingBox.min,nn.min),this.boundingBox.expandByPoint(zt),zt.addVectors(this.boundingBox.max,nn.max),this.boundingBox.expandByPoint(zt)):(this.boundingBox.expandByPoint(nn.min),this.boundingBox.expandByPoint(nn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Qe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new xc);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Qe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(e){const i=this.boundingSphere.center;if(nn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];_s.setFromBufferAttribute(o),this.morphTargetsRelative?(zt.addVectors(nn.min,_s.min),nn.expandByPoint(zt),zt.addVectors(nn.max,_s.max),nn.expandByPoint(zt)):(nn.expandByPoint(_s.min),nn.expandByPoint(_s.max))}nn.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)zt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(zt));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],c=this.morphTargetsRelative;for(let l=0,u=o.count;l<u;l++)zt.fromBufferAttribute(o,l),c&&(Gi.fromBufferAttribute(e,l),zt.add(Gi)),s=Math.max(s,i.distanceToSquared(zt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Qe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Qe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,s=t.normal,r=t.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new oi(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));const o=[],c=[],l=new Uint8Array(i.count);for(let D=0;D<i.count;D++)o[D]=new z,c[D]=new z;const u=new z,h=new z,d=new z,f=new Fe,g=new Fe,x=new Fe,p=new z,m=new z;function S(D,R,I){l[D]=l[R]=l[I]=1,u.fromBufferAttribute(i,D),h.fromBufferAttribute(i,R),d.fromBufferAttribute(i,I),f.fromBufferAttribute(r,D),g.fromBufferAttribute(r,R),x.fromBufferAttribute(r,I),h.sub(u),d.sub(u),g.sub(f),x.sub(f);const O=1/(g.x*x.y-x.x*g.y);isFinite(O)&&(p.copy(h).multiplyScalar(x.y).addScaledVector(d,-g.y).multiplyScalar(O),m.copy(d).multiplyScalar(g.x).addScaledVector(h,-x.x).multiplyScalar(O),o[D].add(p),o[R].add(p),o[I].add(p),c[D].add(m),c[R].add(m),c[I].add(m))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let D=0,R=T.length;D<R;++D){const I=T[D],O=I.start,$=I.count;for(let P=O,F=O+$;P<F;P+=3)S(e.getX(P+0),e.getX(P+1),e.getX(P+2))}const y=new z,w=new z,E=new z,_=new z;function b(D){E.fromBufferAttribute(s,D),_.copy(E);const R=o[D];y.copy(R),y.sub(E.multiplyScalar(E.dot(R))).normalize(),w.crossVectors(_,R);const O=w.dot(c[D])<0?-1:1;a.setXYZW(D,y.x,y.y,y.z,O)}for(let D=0,R=i.count;D<R;++D)l[D]&&b(D);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new oi(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);const s=new z,r=new z,a=new z,o=new z,c=new z,l=new z,u=new z,h=new z;if(e)for(let d=0,f=e.count;d<f;d+=3){const g=e.getX(d+0),x=e.getX(d+1),p=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,p),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),o.fromBufferAttribute(i,g),c.fromBufferAttribute(i,x),l.fromBufferAttribute(i,p),o.add(u),c.add(u),l.add(u),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(p,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)zt.fromBufferAttribute(e,t),zt.normalize(),e.setXYZ(t,zt.x,zt.y,zt.z)}toNonIndexed(){function e(o,c){const l=o.array,u=o.itemSize,h=o.normalized,d=new l.constructor(c.length*u);let f=0,g=0;for(let x=0,p=c.length;x<p;x++){o.isInterleavedBufferAttribute?f=c[x]*o.data.stride+o.offset:f=c[x]*u;for(let m=0;m<u;m++)d[g++]=l[f++]}return new oi(d,u,h)}if(this.index===null)return De("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new on,i=this.index.array,s=this.attributes;for(const o in s){const c=s[o],l=e(c,i);t.setAttribute(o,l)}const r=this.morphAttributes;for(const o in r){const c=[],l=r[o];for(let u=0,h=l.length;u<h;u++){const d=l[u],f=e(d,i);c.push(f)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const c in i){const l=i[c];e.data.attributes[c]=l.toJSON(e.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],u=[];for(let h=0,d=l.length;h<d;h++){const f=l[h];u.push(f.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const s=e.attributes;for(const l in s){const u=s[l];this.setAttribute(l,u.clone(t))}const r=e.morphAttributes;for(const l in r){const u=[],h=r[l];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let l=0,u=a.length;l<u;l++){const h=a[l];this.addGroup(h.start,h.count,h.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Pv{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Xd,this.updateRanges=[],this.version=0,this.uuid=mi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=kl(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);const i=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=kl(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}}function kl(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=mi()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}const qt=new z;class Xr{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s,this._normalizationScale=e!==void 0?ea(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)qt.fromBufferAttribute(this,t),qt.applyMatrix4(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)qt.fromBufferAttribute(this,t),qt.applyNormalMatrix(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)qt.fromBufferAttribute(this,t),qt.transformDirection(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){$r("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new oi(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Xr(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){$r("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):gc(e,this.data.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):_c(e,this.data.array)}}const Na=new z,Lv=new z,Iv=new ze;class ii{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const s=Na.subVectors(i,t).cross(Lv.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){const s=e.delta(Na),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||Iv.getNormalMatrix(e),s=this.coplanarPoint(Na).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let Dv=0;class us extends Li{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Dv++}),this.uuid=mi(),this.name="",this.type="Material",this.blending=Ps,this.side=Ai,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Td,this.blendDst=Ad,this.blendEquation=Yi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new $e(0,0,0),this.blendAlpha=0,this.depthFunc=Us,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=H_,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ga,this.stencilZFail=ga,this.stencilZPass=ga,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){De(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){De(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const a=[];for(const o in r){const c=r[o];delete c.metadata,a.push(c)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new $e().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new ii().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Fe().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Fe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class eh extends us{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new $e(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Hi;const vs=new z,Vi=new z,Wi=new z,$i=new Fe,Ss=new Fe,th=new ft,rr=new z,xs=new z,ar=new z,Gl=new Fe,Ua=new Fe,Hl=new Fe;class Nv extends Bt{constructor(e=new eh){if(super(),this.isSprite=!0,this.type="Sprite",Hi===void 0){Hi=new on;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Pv(t,5);Hi.setIndex([0,1,2,0,2,3]),Hi.setAttribute("position",new Xr(i,3,0,!1)),Hi.setAttribute("uv",new Xr(i,2,3,!1))}this.geometry=Hi,this.material=e,this.center=new Fe(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Qe('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Vi.setFromMatrixScale(this.matrixWorld),th.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Wi.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Vi.multiplyScalar(-Wi.z);const i=this.material.rotation;let s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));const a=this.center;or(rr.set(-.5,-.5,0),Wi,a,Vi,s,r),or(xs.set(.5,-.5,0),Wi,a,Vi,s,r),or(ar.set(.5,.5,0),Wi,a,Vi,s,r),Gl.set(0,0),Ua.set(1,0),Hl.set(1,1);let o=e.ray.intersectTriangle(rr,xs,ar,!1,vs);if(o===null&&(or(xs.set(-.5,.5,0),Wi,a,Vi,s,r),Ua.set(0,1),o=e.ray.intersectTriangle(rr,ar,xs,!1,vs),o===null))return;const c=e.ray.origin.distanceTo(vs);c<e.near||c>e.far||t.push({distance:c,point:vs.clone(),uv:fn.getInterpolation(vs,rr,xs,ar,Gl,Ua,Hl,new Fe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){const t=super.toJSON(e);return t.object.center=this.center.toArray(),t}}function or(n,e,t,i,s,r){$i.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(Ss.x=r*$i.x-s*$i.y,Ss.y=s*$i.x+r*$i.y):Ss.copy($i),n.copy(e),n.x+=Ss.x,n.y+=Ss.y,n.applyMatrix4(th)}const kn=new z,Oa=new z,cr=new z,lr=new z;class Uv{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,kn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=kn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(kn.copy(this.origin).addScaledVector(this.direction,t),kn.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Oa.copy(e).add(t).multiplyScalar(.5),cr.copy(t).sub(e).normalize(),lr.copy(this.origin).sub(Oa);const r=e.distanceTo(t)*.5,a=-this.direction.dot(cr),o=lr.dot(this.direction),c=-lr.dot(cr),l=lr.lengthSq(),u=Math.abs(1-a*a);let h,d,f,g;if(u>0)if(h=a*c-o,d=a*o-c,g=r*u,h>=0)if(d>=-g)if(d<=g){const x=1/u;h*=x,d*=x,f=h*(h+a*d+2*o)+d*(a*h+d+2*c)+l}else d=r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*c)+l;else d=-r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*c)+l;else d<=-g?(h=Math.max(0,-(-a*r+o)),d=h>0?-r:Math.min(Math.max(-r,-c),r),f=-h*h+d*(d+2*c)+l):d<=g?(h=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(h=Math.max(0,-(a*r+o)),d=h>0?r:Math.min(Math.max(-r,-c),r),f=-h*h+d*(d+2*c)+l);else d=a>0?-r:r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Oa).addScaledVector(cr,d),f}intersectSphere(e,t){if(e.radius<0)return null;kn.subVectors(e.center,this.origin);const i=kn.dot(this.direction),s=kn.dot(kn)-i*i,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,c;const l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return l>=0?(i=(e.min.x-d.x)*l,s=(e.max.x-d.x)*l):(i=(e.max.x-d.x)*l,s=(e.min.x-d.x)*l),u>=0?(r=(e.min.y-d.y)*u,a=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,a=(e.min.y-d.y)*u),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(e.min.z-d.z)*h,c=(e.max.z-d.z)*h):(o=(e.max.z-d.z)*h,c=(e.min.z-d.z)*h),i>c||o>s)||((o>i||i!==i)&&(i=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,kn)!==null}intersectTriangle(e,t,i,s,r){const a=this.origin,o=this.direction,c=o.x,l=o.y,u=o.z,h=e.x-a.x,d=e.y-a.y,f=e.z-a.z,g=t.x-a.x,x=t.y-a.y,p=t.z-a.z,m=i.x-a.x,S=i.y-a.y,T=i.z-a.z,y=Math.abs(c),w=Math.abs(l),E=Math.abs(u);let _,b,D,R,I,O,$,P,F,W,U,Q;if(y>=w&&y>=E?(D=c,O=h,F=g,Q=m,c>=0?(_=l,b=u,R=d,I=f,$=x,P=p,W=S,U=T):(_=u,b=l,R=f,I=d,$=p,P=x,W=T,U=S)):w>=E?(D=l,O=d,F=x,Q=S,l>=0?(_=u,b=c,R=f,I=h,$=p,P=g,W=T,U=m):(_=c,b=u,R=h,I=f,$=g,P=p,W=m,U=T)):(D=u,O=f,F=p,Q=T,u>=0?(_=c,b=l,R=h,I=d,$=g,P=x,W=m,U=S):(_=l,b=c,R=d,I=h,$=x,P=g,W=S,U=m)),D===0)return null;const H=_/D,j=b/D,J=1/D,de=R-H*O,Ee=I-j*O,X=$-H*F,ae=P-j*F,xe=W-H*Q,Ce=U-j*Q,ge=xe*ae-Ce*X,Ne=de*Ce-Ee*xe,xt=X*Ee-ae*de;if(s){if(ge<0||Ne<0||xt<0)return null}else if((ge<0||Ne<0||xt<0)&&(ge>0||Ne>0||xt>0))return null;const Pe=ge+Ne+xt;if(Pe===0)return null;const je=J*(ge*O+Ne*F+xt*Q);return(Pe>0?je<0:je>0)?null:this.at(je/Pe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Sn extends us{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new $e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new di,this.combine=Rd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Vl=new ft,Mi=new Uv,ur=new xc,Wl=new z,dr=new z,hr=new z,fr=new z,Fa=new z,pr=new z,$l=new z,mr=new z;class ne extends Bt{constructor(e=new on,t=new Sn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);const o=this.morphTargetInfluences;if(r&&o){pr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const u=o[c],h=r[c];u!==0&&(Fa.fromBufferAttribute(h,e),a?pr.addScaledVector(Fa,u):pr.addScaledVector(Fa.sub(t),u))}t.add(pr)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ur.copy(i.boundingSphere),ur.applyMatrix4(r),Mi.copy(e.ray).recast(e.near),!(ur.containsPoint(Mi.origin)===!1&&(Mi.intersectSphere(ur,Wl)===null||Mi.origin.distanceToSquared(Wl)>(e.far-e.near)**2))&&(Vl.copy(r).invert(),Mi.copy(e.ray).applyMatrix4(Vl),!(i.boundingBox!==null&&Mi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Mi)))}_computeIntersections(e,t,i){let s;const r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=d.length;g<x;g++){const p=d[g],m=a[p.materialIndex],S=Math.max(p.start,f.start),T=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let y=S,w=T;y<w;y+=3){const E=o.getX(y),_=o.getX(y+1),b=o.getX(y+2);s=gr(this,m,e,i,l,u,h,E,_,b),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{const g=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let p=g,m=x;p<m;p+=3){const S=o.getX(p),T=o.getX(p+1),y=o.getX(p+2);s=gr(this,a,e,i,l,u,h,S,T,y),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,x=d.length;g<x;g++){const p=d[g],m=a[p.materialIndex],S=Math.max(p.start,f.start),T=Math.min(c.count,Math.min(p.start+p.count,f.start+f.count));for(let y=S,w=T;y<w;y+=3){const E=y,_=y+1,b=y+2;s=gr(this,m,e,i,l,u,h,E,_,b),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{const g=Math.max(0,f.start),x=Math.min(c.count,f.start+f.count);for(let p=g,m=x;p<m;p+=3){const S=p,T=p+1,y=p+2;s=gr(this,a,e,i,l,u,h,S,T,y),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}}function Ov(n,e,t,i,s,r,a,o){let c;if(e.side===Qt?c=i.intersectTriangle(a,r,s,!0,o):c=i.intersectTriangle(s,r,a,e.side===Ai,o),c===null)return null;mr.copy(o),mr.applyMatrix4(n.matrixWorld);const l=t.ray.origin.distanceTo(mr);return l<t.near||l>t.far?null:{distance:l,point:mr.clone(),object:n}}function gr(n,e,t,i,s,r,a,o,c,l){n.getVertexPosition(o,dr),n.getVertexPosition(c,hr),n.getVertexPosition(l,fr);const u=Ov(n,e,t,i,dr,hr,fr,$l);if(u){const h=new z;fn.getBarycoord($l,dr,hr,fr,h),s&&(u.uv=fn.getInterpolatedAttribute(s,o,c,l,h,new Fe)),r&&(u.uv1=fn.getInterpolatedAttribute(r,o,c,l,h,new Fe)),a&&(u.normal=fn.getInterpolatedAttribute(a,o,c,l,h,new z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const d={a:o,b:c,c:l,normal:new z,materialIndex:0};fn.getNormal(dr,hr,fr,d.normal),u.face=d,u.barycoord=h}return u}class Fv extends Xt{constructor(e=null,t=1,i=1,s,r,a,o,c,l=Gt,u=Gt,h,d){super(null,a,o,c,l,u,s,r,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const yi=new xc,zv=new Fe(.5,.5),_r=new z;class ks{constructor(e=new ii,t=new ii,i=new ii,s=new ii,r=new ii,a=new ii){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=yn,i=!1){const s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],u=r[4],h=r[5],d=r[6],f=r[7],g=r[8],x=r[9],p=r[10],m=r[11],S=r[12],T=r[13],y=r[14],w=r[15];if(s[0].setComponents(l-a,f-u,m-g,w-S).normalize(),s[1].setComponents(l+a,f+u,m+g,w+S).normalize(),s[2].setComponents(l+o,f+h,m+x,w+T).normalize(),s[3].setComponents(l-o,f-h,m-x,w-T).normalize(),i)s[4].setComponents(c,d,p,y).normalize(),s[5].setComponents(l-c,f-d,m-p,w-y).normalize();else if(s[4].setComponents(l-c,f-d,m-p,w-y).normalize(),t===yn)s[5].setComponents(l+c,f+d,m+p,w+y).normalize();else if(t===zs)s[5].setComponents(c,d,p,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),yi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),yi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(yi)}intersectsSprite(e){yi.center.set(0,0,0);const t=zv.distanceTo(e.center);return yi.radius=.7071067811865476+t,yi.applyMatrix4(e.matrixWorld),this.intersectsSphere(yi)}intersectsSphere(e){const t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const s=t[i];if(_r.x=s.normal.x>0?e.max.x:e.min.x,_r.y=s.normal.y>0?e.max.y:e.min.y,_r.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(_r)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Xl=new ft;class Mc{constructor(){this.coordinateSystem=yn,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){const r=t[s];Xl.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new ks),i[s].setFromProjectionMatrix(Xl,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new ks),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new Mc().copy(this)}}class nh extends Xt{constructor(e=[],t=ns,i,s,r,a,o,c,l,u){super(e,t,i,s,r,a,o,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Bv extends Xt{constructor(e,t,i,s,r,a,o,c,l){super(e,t,i,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ss extends Xt{constructor(e,t,i=Dn,s,r,a,o=Gt,c=Gt,l,u=ui,h=1){if(u!==ui&&u!==ai)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:e,height:t,depth:h};super(d,s,r,a,o,c,u,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new vc(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class ih extends ss{constructor(e,t=Dn,i=ns,s,r,a=Gt,o=Gt,c,l=ui){const u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,i,s,r,a,o,c,l),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class sh extends Xt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Ie extends on{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const c=[],l=[],u=[],h=[];let d=0,f=0;g("z","y","x",-1,-1,i,t,e,a,r,0),g("z","y","x",1,-1,i,t,-e,a,r,1),g("x","z","y",1,1,e,i,t,s,a,2),g("x","z","y",1,-1,e,i,-t,s,a,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new pt(l,3)),this.setAttribute("normal",new pt(u,3)),this.setAttribute("uv",new pt(h,2));function g(x,p,m,S,T,y,w,E,_,b,D){const R=y/_,I=w/b,O=y/2,$=w/2,P=E/2,F=_+1,W=b+1;let U=0,Q=0;const H=new z;for(let j=0;j<W;j++){const J=j*I-$;for(let de=0;de<F;de++){const Ee=de*R-O;H[x]=Ee*S,H[p]=J*T,H[m]=P,l.push(H.x,H.y,H.z),H[x]=0,H[p]=0,H[m]=E>0?1:-1,u.push(H.x,H.y,H.z),h.push(de/_),h.push(1-j/b),U+=1}}for(let j=0;j<b;j++)for(let J=0;J<_;J++){const de=d+J+F*j,Ee=d+J+F*(j+1),X=d+(J+1)+F*(j+1),ae=d+(J+1)+F*j;c.push(de,Ee,ae),c.push(Ee,X,ae),Q+=6}o.addGroup(f,Q,D),f+=Q,d+=U}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ie(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class yc extends on{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);const r=[],a=[],o=[],c=[],l=new z,u=new Fe;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let h=0,d=3;h<=t;h++,d+=3){const f=i+h/t*s;l.x=e*Math.cos(f),l.y=e*Math.sin(f),a.push(l.x,l.y,l.z),o.push(0,0,1),u.x=(a[d]/e+1)/2,u.y=(a[d+1]/e+1)/2,c.push(u.x,u.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new pt(a,3)),this.setAttribute("normal",new pt(o,3)),this.setAttribute("uv",new pt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new yc(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class ut extends on{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const u=[],h=[],d=[],f=[];let g=0;const x=[],p=i/2;let m=0;S(),a===!1&&(e>0&&T(!0),t>0&&T(!1)),this.setIndex(u),this.setAttribute("position",new pt(h,3)),this.setAttribute("normal",new pt(d,3)),this.setAttribute("uv",new pt(f,2));function S(){const y=new z,w=new z;let E=0;const _=(t-e)/i;for(let b=0;b<=r;b++){const D=[],R=b/r,I=R*(t-e)+e;for(let O=0;O<=s;O++){const $=O/s,P=$*c+o,F=Math.sin(P),W=Math.cos(P);w.x=I*F,w.y=-R*i+p,w.z=I*W,h.push(w.x,w.y,w.z),y.set(F,_,W).normalize(),d.push(y.x,y.y,y.z),f.push($,1-R),D.push(g++)}x.push(D)}for(let b=0;b<s;b++)for(let D=0;D<r;D++){const R=x[D][b],I=x[D+1][b],O=x[D+1][b+1],$=x[D][b+1];(e>0||D!==0)&&(u.push(R,I,$),E+=3),(t>0||D!==r-1)&&(u.push(I,O,$),E+=3)}l.addGroup(m,E,0),m+=E}function T(y){const w=g,E=new Fe,_=new z;let b=0;const D=y===!0?e:t,R=y===!0?1:-1;for(let O=1;O<=s;O++)h.push(0,p*R,0),d.push(0,R,0),f.push(.5,.5),g++;const I=g;for(let O=0;O<=s;O++){const P=O/s*c+o,F=Math.cos(P),W=Math.sin(P);_.x=D*W,_.y=p*R,_.z=D*F,h.push(_.x,_.y,_.z),d.push(0,R,0),E.x=F*.5+.5,E.y=W*.5*R+.5,f.push(E.x,E.y),g++}for(let O=0;O<s;O++){const $=w+O,P=I+O;y===!0?u.push(P,P+1,$):u.push(P+1,P,$),b+=3}l.addGroup(m,b,y===!0?1:2),m+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ut(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Ds extends ut{constructor(e=1,t=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new Ds(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class bc extends on{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};const r=[],a=[];o(s),l(i),u(),this.setAttribute("position",new pt(r,3)),this.setAttribute("normal",new pt(r.slice(),3)),this.setAttribute("uv",new pt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(S){const T=new z,y=new z,w=new z;for(let E=0;E<t.length;E+=3)f(t[E+0],T),f(t[E+1],y),f(t[E+2],w),c(T,y,w,S)}function c(S,T,y,w){const E=w+1,_=[];for(let b=0;b<=E;b++){_[b]=[];const D=S.clone().lerp(y,b/E),R=T.clone().lerp(y,b/E),I=E-b;for(let O=0;O<=I;O++)O===0&&b===E?_[b][O]=D:_[b][O]=D.clone().lerp(R,O/I)}for(let b=0;b<E;b++)for(let D=0;D<2*(E-b)-1;D++){const R=Math.floor(D/2);D%2===0?(d(_[b][R+1]),d(_[b+1][R]),d(_[b][R])):(d(_[b][R+1]),d(_[b+1][R+1]),d(_[b+1][R]))}}function l(S){const T=new z;for(let y=0;y<r.length;y+=3)T.x=r[y+0],T.y=r[y+1],T.z=r[y+2],T.normalize().multiplyScalar(S),r[y+0]=T.x,r[y+1]=T.y,r[y+2]=T.z}function u(){const S=new z;for(let T=0;T<r.length;T+=3){S.x=r[T+0],S.y=r[T+1],S.z=r[T+2];const y=p(S)/2/Math.PI+.5,w=m(S)/Math.PI+.5;a.push(y,1-w)}g(),h()}function h(){for(let S=0;S<a.length;S+=6){const T=a[S+0],y=a[S+2],w=a[S+4],E=Math.max(T,y,w),_=Math.min(T,y,w);E>.9&&_<.1&&(T<.2&&(a[S+0]+=1),y<.2&&(a[S+2]+=1),w<.2&&(a[S+4]+=1))}}function d(S){r.push(S.x,S.y,S.z)}function f(S,T){const y=S*3;T.x=e[y+0],T.y=e[y+1],T.z=e[y+2]}function g(){const S=new z,T=new z,y=new z,w=new z,E=new Fe,_=new Fe,b=new Fe;for(let D=0,R=0;D<r.length;D+=9,R+=6){S.set(r[D+0],r[D+1],r[D+2]),T.set(r[D+3],r[D+4],r[D+5]),y.set(r[D+6],r[D+7],r[D+8]),E.set(a[R+0],a[R+1]),_.set(a[R+2],a[R+3]),b.set(a[R+4],a[R+5]),w.copy(S).add(T).add(y).divideScalar(3);const I=p(w);x(E,R+0,S,I),x(_,R+2,T,I),x(b,R+4,y,I)}}function x(S,T,y,w){w<0&&S.x===1&&(a[T]=S.x-1),y.x===0&&y.z===0&&(a[T]=w/2/Math.PI+.5)}function p(S){return Math.atan2(S.z,-S.x)}function m(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new bc(e.vertices,e.indices,e.radius,e.detail)}}class Ec extends bc{constructor(e=1,t=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Ec(e.radius,e.detail)}}class Ci extends on{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(i),c=Math.floor(s),l=o+1,u=c+1,h=e/o,d=t/c,f=[],g=[],x=[],p=[];for(let m=0;m<u;m++){const S=m*d-a;for(let T=0;T<l;T++){const y=T*h-r;g.push(y,-S,0),x.push(0,0,1),p.push(T/o),p.push(1-m/c)}}for(let m=0;m<c;m++)for(let S=0;S<o;S++){const T=S+l*m,y=S+l*(m+1),w=S+1+l*(m+1),E=S+1+l*m;f.push(T,y,E),f.push(y,w,E)}this.setIndex(f),this.setAttribute("position",new pt(g,3)),this.setAttribute("normal",new pt(x,3)),this.setAttribute("uv",new pt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ci(e.width,e.height,e.widthSegments,e.heightSegments)}}class hi extends on{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const c=Math.min(a+o,Math.PI);let l=0;const u=[],h=new z,d=new z,f=[],g=[],x=[],p=[];for(let m=0;m<=i;m++){const S=[],T=m/i,y=a+T*o,w=e*Math.cos(y),E=Math.sqrt(e*e-w*w);let _=0;m===0&&a===0?_=.5/t:m===i&&c===Math.PI&&(_=-.5/t);for(let b=0;b<=t;b++){const D=b/t,R=s+D*r;h.x=-E*Math.cos(R),h.y=w,h.z=E*Math.sin(R),g.push(h.x,h.y,h.z),d.copy(h).normalize(),x.push(d.x,d.y,d.z),p.push(D+_,1-T),S.push(l++)}u.push(S)}for(let m=0;m<i;m++)for(let S=0;S<t;S++){const T=u[m][S+1],y=u[m][S],w=u[m+1][S],E=u[m+1][S+1];(m!==0||a>0)&&f.push(T,y,E),(m!==i-1||c<Math.PI)&&f.push(y,w,E)}this.setIndex(f),this.setAttribute("position",new pt(g,3)),this.setAttribute("normal",new pt(x,3)),this.setAttribute("uv",new pt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new hi(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class ta extends on{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);const c=[],l=[],u=[],h=[],d=new z,f=new z,g=new z;for(let x=0;x<=i;x++){const p=a+x/i*o;for(let m=0;m<=s;m++){const S=m/s*r;f.x=(e+t*Math.cos(p))*Math.cos(S),f.y=(e+t*Math.cos(p))*Math.sin(S),f.z=t*Math.sin(p),l.push(f.x,f.y,f.z),d.x=e*Math.cos(S),d.y=e*Math.sin(S),g.subVectors(f,d).normalize(),u.push(g.x,g.y,g.z),h.push(m/s),h.push(x/i)}}for(let x=1;x<=i;x++)for(let p=1;p<=s;p++){const m=(s+1)*x+p-1,S=(s+1)*(x-1)+p-1,T=(s+1)*(x-1)+p,y=(s+1)*x+p;c.push(m,S,y),c.push(S,T,y)}this.setIndex(c),this.setAttribute("position",new pt(l,3)),this.setAttribute("normal",new pt(u,3)),this.setAttribute("uv",new pt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ta(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}function rs(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const s=n[t][i];if(Zl(s))s.isRenderTargetTexture?(De("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(Zl(s[0])){const r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function Kt(n){const e={};for(let t=0;t<n.length;t++){const i=rs(n[t]);for(const s in i)e[s]=i[s]}return e}function Zl(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function kv(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function rh(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ye.workingColorSpace}const Gv={clone:rs,merge:Kt};var Hv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Vv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Pi extends us{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Hv,this.fragmentShader=Vv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=rs(e.uniforms),this.uniformsGroups=kv(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const i in e.uniforms){const s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new $e().setHex(s.value);break;case"v2":this.uniforms[i].value=new Fe().fromArray(s.value);break;case"v3":this.uniforms[i].value=new z().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Tt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new ze().fromArray(s.value);break;case"m4":this.uniforms[i].value=new ft().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class Wv extends Pi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Je extends us{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new $e(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ho,this.normalScale=new Fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new di,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class $v extends us{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=k_,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Xv extends us{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class ah extends Bt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new $e(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class Zv extends ah{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Bt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new $e(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const za=new ft,ql=new z,Yl=new z;class qv{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Fe(512,512),this.mapType=an,this.map=null,this.mapPass=null,this.matrix=new ft,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ks,this._frameExtents=new Fe(1,1),this._viewportCount=1,this._viewports=[new Tt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;ql.setFromMatrixPosition(e.matrixWorld),t.position.copy(ql),Yl.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Yl),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){za.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(za,e.coordinateSystem,e.reversedDepth);const r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===zs||e.reversedDepth?t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),t.multiply(za)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const vr=new z,Sr=new ls,wn=new z;class oh extends Bt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ft,this.projectionMatrix=new ft,this.projectionMatrixInverse=new ft,this.coordinateSystem=yn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(vr,Sr,wn),wn.x===1&&wn.y===1&&wn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(vr,Sr,wn.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(vr,Sr,wn),wn.x===1&&wn.y===1&&wn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(vr,Sr,wn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const ti=new z,Kl=new Fe,Jl=new Fe;class xn extends oh{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Bs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Ls*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Bs*2*Math.atan(Math.tan(Ls*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){ti.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ti.x,ti.y).multiplyScalar(-e/ti.z),ti.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ti.x,ti.y).multiplyScalar(-e/ti.z)}getViewSize(e,t){return this.getViewBounds(e,Kl,Jl),t.subVectors(Jl,Kl)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Ls*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*i/l,s*=a.width/c,i*=a.height/l}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class ch extends oh{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-e,a=i+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Yv extends qv{constructor(){super(new ch(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class jl extends ah{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Bt.DEFAULT_UP),this.updateMatrix(),this.target=new Bt,this.shadow=new Yv}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const Xi=-90,Zi=1;class Vo extends Bt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new xn(Xi,Zi,e,t);s.layers=this.layers,this.add(s);const r=new xn(Xi,Zi,e,t);r.layers=this.layers,this.add(r);const a=new xn(Xi,Zi,e,t);a.layers=this.layers,this.add(a);const o=new xn(Xi,Zi,e,t);o.layers=this.layers,this.add(o);const c=new xn(Xi,Zi,e,t);c.layers=this.layers,this.add(c);const l=new xn(Xi,Zi,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,c]=t;for(const l of t)this.remove(l);if(e===yn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===zs)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,c,l,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(i,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),i.texture.mipmapsAutoUpdate=x,e.setRenderTarget(i,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,d,f),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class Kv extends xn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}function Ql(n,e,t,i){const s=Jv(i);switch(t){case kd:return n*e;case Hd:return n*e/s.components*s.byteLength;case hc:return n*e/s.components*s.byteLength;case Ri:return n*e*2/s.components*s.byteLength;case fc:return n*e*2/s.components*s.byteLength;case Gd:return n*e*3/s.components*s.byteLength;case Pn:return n*e*4/s.components*s.byteLength;case pc:return n*e*4/s.components*s.byteLength;case Ar:case Rr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Cr:case Pr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case fo:case mo:return Math.max(n,16)*Math.max(e,8)/4;case ho:case po:return Math.max(n,8)*Math.max(e,8)/2;case go:case _o:case So:case xo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case vo:case kr:case Mo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case yo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case bo:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Eo:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case wo:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case To:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Ao:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Ro:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Co:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Po:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Lo:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Io:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Do:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case No:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Uo:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Oo:case Fo:case zo:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Bo:case ko:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Gr:case Go:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Jv(n){switch(n){case an:case Od:return{byteLength:1,components:1};case Fs:case Fd:case Nn:return{byteLength:2,components:1};case uc:case dc:return{byteLength:2,components:4};case Dn:case lc:case Cn:return{byteLength:4,components:1};case zd:case Bd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:oc}}));typeof window<"u"&&(window.__THREE__?De("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=oc);function lh(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function jv(n){const e=new WeakMap;function t(o,c){const l=o.array,u=o.usage,h=l.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,l,u),o.onUploadCallback();let f;if(l instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=n.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=n.SHORT;else if(l instanceof Uint32Array)f=n.UNSIGNED_INT;else if(l instanceof Int32Array)f=n.INT;else if(l instanceof Int8Array)f=n.BYTE;else if(l instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:h}}function i(o,c,l){const u=c.array,h=c.updateRanges;if(n.bindBuffer(l,o),h.length===0)n.bufferSubData(l,0,u);else{h.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<h.length;f++){const g=h[d],x=h[f];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,h[d]=x)}h.length=d+1;for(let f=0,g=h.length;f<g;f++){const x=h[f];n.bufferSubData(l,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=e.get(o);c&&(n.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var Qv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,eS=`#ifdef USE_ALPHAHASH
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
#endif`,tS=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,nS=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,iS=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,sS=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,rS=`#ifdef USE_AOMAP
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
#endif`,aS=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,oS=`#ifdef USE_BATCHING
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
#endif`,cS=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,lS=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,uS=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,dS=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,hS=`#ifdef USE_IRIDESCENCE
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
#endif`,fS=`#ifdef USE_BUMPMAP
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
#endif`,pS=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,mS=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,gS=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,_S=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,vS=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,SS=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,xS=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,MS=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,yS=`#define PI 3.141592653589793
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
} // validated`,bS=`vec3 transformedNormal = objectNormal;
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
#endif`,ES=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,wS=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,TS=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,AS=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,RS="gl_FragColor = linearToOutputTexel( gl_FragColor );",CS=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,PS=`#ifdef USE_ENVMAP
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
#endif`,LS=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,IS=`#ifdef USE_ENVMAP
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
#endif`,DS=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,NS=`#ifdef USE_ENVMAP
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
#endif`,US=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,OS=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,FS=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,zS=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,BS=`#ifdef USE_GRADIENTMAP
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
}`,kS=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,GS=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,HS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,VS=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,WS=`#ifdef USE_ENVMAP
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
#endif`,$S=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,XS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ZS=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,qS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,YS=`PhysicalMaterial material;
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
#endif`,KS=`uniform sampler2D dfgLUT;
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
}`,JS=`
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
#endif`,jS=`#if defined( RE_IndirectDiffuse )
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
#endif`,QS=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ex=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,tx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,nx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ix=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,rx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ax=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ox=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,cx=`#if defined( USE_POINTS_UV )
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
#endif`,lx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ux=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,dx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,hx=`#if defined( USE_MORPHCOLORS )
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
#endif`,fx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,px=`#ifdef USE_MORPHTARGETS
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
#endif`,mx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,_x=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,vx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Sx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Mx=`#ifdef USE_NORMALMAP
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
#endif`,yx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,bx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ex=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,wx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Tx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ax=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Rx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Cx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Px=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Lx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ix=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Dx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Nx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ux=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ox=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Fx=`float getShadowMask() {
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
}`,zx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Bx=`#ifdef USE_SKINNING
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
#endif`,kx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Gx=`#ifdef USE_SKINNING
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
#endif`,Hx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Vx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Wx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,$x=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Xx=`#ifdef USE_TRANSMISSION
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
#endif`,Zx=`#ifdef USE_TRANSMISSION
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
#endif`,qx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Kx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const jx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Qx=`uniform sampler2D t2D;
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
}`,eM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tM=`uniform float backgroundBlurriness;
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
}`,nM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,iM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sM=`#include <common>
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
}`,rM=`#if DEPTH_PACKING == 3200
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
}`,aM=`#define DISTANCE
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
}`,oM=`#define DISTANCE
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
}`,cM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,lM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,uM=`uniform float scale;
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
}`,dM=`uniform vec3 diffuse;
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
}`,hM=`#include <common>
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
}`,fM=`uniform vec3 diffuse;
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
}`,pM=`#define LAMBERT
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
}`,mM=`#define LAMBERT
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
}`,gM=`#define MATCAP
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
}`,_M=`#define MATCAP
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
}`,vM=`#define NORMAL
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
}`,SM=`#define NORMAL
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
}`,xM=`#define PHONG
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
}`,MM=`#define PHONG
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
}`,yM=`#define STANDARD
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
}`,bM=`#define STANDARD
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
}`,EM=`#define TOON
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
}`,wM=`#define TOON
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
}`,TM=`uniform float size;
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
}`,AM=`uniform vec3 diffuse;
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
}`,RM=`#include <common>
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
}`,CM=`uniform vec3 color;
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
}`,PM=`uniform float rotation;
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
}`,LM=`uniform vec3 diffuse;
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
}`,He={alphahash_fragment:Qv,alphahash_pars_fragment:eS,alphamap_fragment:tS,alphamap_pars_fragment:nS,alphatest_fragment:iS,alphatest_pars_fragment:sS,aomap_fragment:rS,aomap_pars_fragment:aS,batching_pars_vertex:oS,batching_vertex:cS,begin_vertex:lS,beginnormal_vertex:uS,bsdfs:dS,iridescence_fragment:hS,bumpmap_pars_fragment:fS,clipping_planes_fragment:pS,clipping_planes_pars_fragment:mS,clipping_planes_pars_vertex:gS,clipping_planes_vertex:_S,color_fragment:vS,color_pars_fragment:SS,color_pars_vertex:xS,color_vertex:MS,common:yS,defaultnormal_vertex:bS,displacementmap_pars_vertex:ES,displacementmap_vertex:wS,emissivemap_fragment:TS,emissivemap_pars_fragment:AS,colorspace_fragment:RS,colorspace_pars_fragment:CS,envmap_fragment:PS,envmap_common_pars_fragment:LS,envmap_pars_fragment:IS,envmap_pars_vertex:DS,envmap_physical_pars_fragment:WS,envmap_vertex:NS,fog_vertex:US,fog_pars_vertex:OS,fog_fragment:FS,fog_pars_fragment:zS,gradientmap_pars_fragment:BS,lightmap_pars_fragment:kS,lights_lambert_fragment:GS,lights_lambert_pars_fragment:HS,lights_pars_begin:VS,lights_toon_fragment:$S,lights_toon_pars_fragment:XS,lights_phong_fragment:ZS,lights_phong_pars_fragment:qS,lights_physical_fragment:YS,lights_physical_pars_fragment:KS,lights_fragment_begin:JS,lights_fragment_maps:jS,lights_fragment_end:QS,lightprobes_pars_fragment:ex,logdepthbuf_fragment:tx,logdepthbuf_pars_fragment:nx,logdepthbuf_pars_vertex:ix,logdepthbuf_vertex:sx,map_fragment:rx,map_pars_fragment:ax,map_particle_fragment:ox,map_particle_pars_fragment:cx,metalnessmap_fragment:lx,metalnessmap_pars_fragment:ux,morphinstance_vertex:dx,morphcolor_vertex:hx,morphnormal_vertex:fx,morphtarget_pars_vertex:px,morphtarget_vertex:mx,normal_fragment_begin:gx,normal_fragment_maps:_x,normal_pars_fragment:vx,normal_pars_vertex:Sx,normal_vertex:xx,normalmap_pars_fragment:Mx,clearcoat_normal_fragment_begin:yx,clearcoat_normal_fragment_maps:bx,clearcoat_pars_fragment:Ex,iridescence_pars_fragment:wx,opaque_fragment:Tx,packing:Ax,premultiplied_alpha_fragment:Rx,project_vertex:Cx,dithering_fragment:Px,dithering_pars_fragment:Lx,roughnessmap_fragment:Ix,roughnessmap_pars_fragment:Dx,shadowmap_pars_fragment:Nx,shadowmap_pars_vertex:Ux,shadowmap_vertex:Ox,shadowmask_pars_fragment:Fx,skinbase_vertex:zx,skinning_pars_vertex:Bx,skinning_vertex:kx,skinnormal_vertex:Gx,specularmap_fragment:Hx,specularmap_pars_fragment:Vx,tonemapping_fragment:Wx,tonemapping_pars_fragment:$x,transmission_fragment:Xx,transmission_pars_fragment:Zx,uv_pars_fragment:qx,uv_pars_vertex:Yx,uv_vertex:Kx,worldpos_vertex:Jx,background_vert:jx,background_frag:Qx,backgroundCube_vert:eM,backgroundCube_frag:tM,cube_vert:nM,cube_frag:iM,depth_vert:sM,depth_frag:rM,distance_vert:aM,distance_frag:oM,equirect_vert:cM,equirect_frag:lM,linedashed_vert:uM,linedashed_frag:dM,meshbasic_vert:hM,meshbasic_frag:fM,meshlambert_vert:pM,meshlambert_frag:mM,meshmatcap_vert:gM,meshmatcap_frag:_M,meshnormal_vert:vM,meshnormal_frag:SM,meshphong_vert:xM,meshphong_frag:MM,meshphysical_vert:yM,meshphysical_frag:bM,meshtoon_vert:EM,meshtoon_frag:wM,points_vert:TM,points_frag:AM,shadow_vert:RM,shadow_frag:CM,sprite_vert:PM,sprite_frag:LM},ve={common:{diffuse:{value:new $e(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ze},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ze}},envmap:{envMap:{value:null},envMapRotation:{value:new ze},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ze},normalScale:{value:new Fe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new $e(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new $e(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0},uvTransform:{value:new ze}},sprite:{diffuse:{value:new $e(16777215)},opacity:{value:1},center:{value:new Fe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ze},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0}}},An={basic:{uniforms:Kt([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.fog]),vertexShader:He.meshbasic_vert,fragmentShader:He.meshbasic_frag},lambert:{uniforms:Kt([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new $e(0)},envMapIntensity:{value:1}}]),vertexShader:He.meshlambert_vert,fragmentShader:He.meshlambert_frag},phong:{uniforms:Kt([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new $e(0)},specular:{value:new $e(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:He.meshphong_vert,fragmentShader:He.meshphong_frag},standard:{uniforms:Kt([ve.common,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.roughnessmap,ve.metalnessmap,ve.fog,ve.lights,{emissive:{value:new $e(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:He.meshphysical_vert,fragmentShader:He.meshphysical_frag},toon:{uniforms:Kt([ve.common,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.gradientmap,ve.fog,ve.lights,{emissive:{value:new $e(0)}}]),vertexShader:He.meshtoon_vert,fragmentShader:He.meshtoon_frag},matcap:{uniforms:Kt([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,{matcap:{value:null}}]),vertexShader:He.meshmatcap_vert,fragmentShader:He.meshmatcap_frag},points:{uniforms:Kt([ve.points,ve.fog]),vertexShader:He.points_vert,fragmentShader:He.points_frag},dashed:{uniforms:Kt([ve.common,ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:He.linedashed_vert,fragmentShader:He.linedashed_frag},depth:{uniforms:Kt([ve.common,ve.displacementmap]),vertexShader:He.depth_vert,fragmentShader:He.depth_frag},normal:{uniforms:Kt([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,{opacity:{value:1}}]),vertexShader:He.meshnormal_vert,fragmentShader:He.meshnormal_frag},sprite:{uniforms:Kt([ve.sprite,ve.fog]),vertexShader:He.sprite_vert,fragmentShader:He.sprite_frag},background:{uniforms:{uvTransform:{value:new ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:He.background_vert,fragmentShader:He.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ze}},vertexShader:He.backgroundCube_vert,fragmentShader:He.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:He.cube_vert,fragmentShader:He.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:He.equirect_vert,fragmentShader:He.equirect_frag},distance:{uniforms:Kt([ve.common,ve.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:He.distance_vert,fragmentShader:He.distance_frag},shadow:{uniforms:Kt([ve.lights,ve.fog,{color:{value:new $e(0)},opacity:{value:1}}]),vertexShader:He.shadow_vert,fragmentShader:He.shadow_frag}};An.physical={uniforms:Kt([An.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ze},clearcoatNormalScale:{value:new Fe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ze},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ze},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ze},sheen:{value:0},sheenColor:{value:new $e(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ze},transmissionSamplerSize:{value:new Fe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ze},attenuationDistance:{value:0},attenuationColor:{value:new $e(0)},specularColor:{value:new $e(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ze},anisotropyVector:{value:new Fe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ze}}]),vertexShader:He.meshphysical_vert,fragmentShader:He.meshphysical_frag};const xr={r:0,b:0,g:0},IM=new ft,uh=new ze;uh.set(-1,0,0,0,1,0,0,0,1);function DM(n,e,t,i,s,r){const a=new $e(0);let o=s===!0?0:1,c,l,u=null,h=0,d=null;function f(S){let T=S.isScene===!0?S.background:null;if(T&&T.isTexture){const y=S.backgroundBlurriness>0;T=e.get(T,y)}return T}function g(S){let T=!1;const y=f(S);y===null?p(a,o):y&&y.isColor&&(p(y,1),T=!0);const w=n.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||T)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function x(S,T){const y=f(T);y&&y.isCubeTexture?(l===void 0&&(l=new ne(new Ie(1,1,1),new Pi({name:"BackgroundCubeMaterial",uniforms:rs(An.backgroundCube.uniforms),vertexShader:An.backgroundCube.vertexShader,fragmentShader:An.backgroundCube.fragmentShader,side:Qt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(w,E,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=y,l.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(IM.makeRotationFromEuler(T.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(uh),l.material.toneMapped=Ye.getTransfer(y.colorSpace)!==rt,(u!==y||h!==y.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,u=y,h=y.version,d=n.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new ne(new Ci(2,2),new Pi({name:"BackgroundMaterial",uniforms:rs(An.background.uniforms),vertexShader:An.background.vertexShader,fragmentShader:An.background.fragmentShader,side:Ai,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.toneMapped=Ye.getTransfer(y.colorSpace)!==rt,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||h!==y.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,u=y,h=y.version,d=n.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null))}function p(S,T){S.getRGB(xr,rh(n)),t.buffers.color.setClear(xr.r,xr.g,xr.b,T,r)}function m(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(S,T=1){a.set(S),o=T,p(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(S){o=S,p(a,o)},render:g,addToRenderList:x,dispose:m}}function NM(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null);let r=s,a=!1;function o(I,O,$,P,F){let W=!1;const U=h(I,P,$,O);r!==U&&(r=U,l(r.object)),W=f(I,P,$,F),W&&g(I,P,$,F),F!==null&&e.update(F,n.ELEMENT_ARRAY_BUFFER),(W||a)&&(a=!1,y(I,O,$,P),F!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(F).buffer))}function c(){return n.createVertexArray()}function l(I){return n.bindVertexArray(I)}function u(I){return n.deleteVertexArray(I)}function h(I,O,$,P){const F=P.wireframe===!0;let W=i[O.id];W===void 0&&(W={},i[O.id]=W);const U=I.isInstancedMesh===!0?I.id:0;let Q=W[U];Q===void 0&&(Q={},W[U]=Q);let H=Q[$.id];H===void 0&&(H={},Q[$.id]=H);let j=H[F];return j===void 0&&(j=d(c()),H[F]=j),j}function d(I){const O=[],$=[],P=[];for(let F=0;F<t;F++)O[F]=0,$[F]=0,P[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:$,attributeDivisors:P,object:I,attributes:{},index:null}}function f(I,O,$,P){const F=r.attributes,W=O.attributes;let U=0;const Q=$.getAttributes();for(const H in Q)if(Q[H].location>=0){const J=F[H];let de=W[H];if(de===void 0&&(H==="instanceMatrix"&&I.instanceMatrix&&(de=I.instanceMatrix),H==="instanceColor"&&I.instanceColor&&(de=I.instanceColor)),J===void 0||J.attribute!==de||de&&J.data!==de.data)return!0;U++}return r.attributesNum!==U||r.index!==P}function g(I,O,$,P){const F={},W=O.attributes;let U=0;const Q=$.getAttributes();for(const H in Q)if(Q[H].location>=0){let J=W[H];J===void 0&&(H==="instanceMatrix"&&I.instanceMatrix&&(J=I.instanceMatrix),H==="instanceColor"&&I.instanceColor&&(J=I.instanceColor));const de={};de.attribute=J,J&&J.data&&(de.data=J.data),F[H]=de,U++}r.attributes=F,r.attributesNum=U,r.index=P}function x(){const I=r.newAttributes;for(let O=0,$=I.length;O<$;O++)I[O]=0}function p(I){m(I,0)}function m(I,O){const $=r.newAttributes,P=r.enabledAttributes,F=r.attributeDivisors;$[I]=1,P[I]===0&&(n.enableVertexAttribArray(I),P[I]=1),F[I]!==O&&(n.vertexAttribDivisor(I,O),F[I]=O)}function S(){const I=r.newAttributes,O=r.enabledAttributes;for(let $=0,P=O.length;$<P;$++)O[$]!==I[$]&&(n.disableVertexAttribArray($),O[$]=0)}function T(I,O,$,P,F,W,U){U===!0?n.vertexAttribIPointer(I,O,$,F,W):n.vertexAttribPointer(I,O,$,P,F,W)}function y(I,O,$,P){x();const F=P.attributes,W=$.getAttributes(),U=O.defaultAttributeValues;for(const Q in W){const H=W[Q];if(H.location>=0){let j=F[Q];if(j===void 0&&(Q==="instanceMatrix"&&I.instanceMatrix&&(j=I.instanceMatrix),Q==="instanceColor"&&I.instanceColor&&(j=I.instanceColor)),j!==void 0){const J=j.normalized,de=j.itemSize,Ee=e.get(j);if(Ee===void 0)continue;const X=Ee.buffer,ae=Ee.type,xe=Ee.bytesPerElement,Ce=ae===n.INT||ae===n.UNSIGNED_INT||j.gpuType===lc;if(j.isInterleavedBufferAttribute){const ge=j.data,Ne=ge.isInterleavedBuffer===!0?ge.stride:ge.itemSize,xt=j.offset;if(ge.isInstancedInterleavedBuffer||ge.isInstancedBufferAttribute){for(let Pe=0;Pe<H.locationSize;Pe++)m(H.location+Pe,ge.meshPerAttribute);I.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=ge.meshPerAttribute*ge.count)}else for(let Pe=0;Pe<H.locationSize;Pe++)p(H.location+Pe);n.bindBuffer(n.ARRAY_BUFFER,X);for(let Pe=0;Pe<H.locationSize;Pe++)T(H.location+Pe,de/H.locationSize,ae,J,Ne*xe,(xt+de/H.locationSize*Pe)*xe,Ce)}else{if(j.isInstancedBufferAttribute){for(let ge=0;ge<H.locationSize;ge++)m(H.location+ge,j.meshPerAttribute);I.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let ge=0;ge<H.locationSize;ge++)p(H.location+ge);n.bindBuffer(n.ARRAY_BUFFER,X);for(let ge=0;ge<H.locationSize;ge++)T(H.location+ge,de/H.locationSize,ae,J,de*xe,de/H.locationSize*ge*xe,Ce)}}else if(U!==void 0){const J=U[Q];if(J!==void 0)switch(J.length){case 2:n.vertexAttrib2fv(H.location,J);break;case 3:n.vertexAttrib3fv(H.location,J);break;case 4:n.vertexAttrib4fv(H.location,J);break;default:n.vertexAttrib1fv(H.location,J)}}}}S()}function w(){D();for(const I in i){const O=i[I];for(const $ in O){const P=O[$];for(const F in P){const W=P[F];for(const U in W)u(W[U].object),delete W[U];delete P[F]}}delete i[I]}}function E(I){if(i[I.id]===void 0)return;const O=i[I.id];for(const $ in O){const P=O[$];for(const F in P){const W=P[F];for(const U in W)u(W[U].object),delete W[U];delete P[F]}}delete i[I.id]}function _(I){for(const O in i){const $=i[O];for(const P in $){const F=$[P];if(F[I.id]===void 0)continue;const W=F[I.id];for(const U in W)u(W[U].object),delete W[U];delete F[I.id]}}}function b(I){for(const O in i){const $=i[O],P=I.isInstancedMesh===!0?I.id:0,F=$[P];if(F!==void 0){for(const W in F){const U=F[W];for(const Q in U)u(U[Q].object),delete U[Q];delete F[W]}delete $[P],Object.keys($).length===0&&delete i[O]}}}function D(){R(),a=!0,r!==s&&(r=s,l(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:D,resetDefaultState:R,dispose:w,releaseStatesOfGeometry:E,releaseStatesOfObject:b,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:p,disableUnusedAttributes:S}}function UM(n,e,t){let i;function s(c){i=c}function r(c,l){n.drawArrays(i,c,l),t.update(l,i,1)}function a(c,l,u){u!==0&&(n.drawArraysInstanced(i,c,l,u),t.update(l,i,u))}function o(c,l,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,u);let d=0;for(let f=0;f<u;f++)d+=l[f];t.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function OM(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const _=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==Pn&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){const b=_===Nn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==an&&_!==Cn&&!b&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(_){if(_==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const u=c(l);u!==l&&(De("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);const h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&De("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&De("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),S=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),T=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=n.getParameter(n.MAX_SAMPLES),E=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:S,maxVaryings:T,maxFragmentUniforms:y,maxSamples:w,samples:E}}function FM(n){const e=this;let t=null,i=0,s=!1,r=!1;const a=new ii,o=new ze,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){const f=h.length!==0||d||i!==0||s;return s=d,i=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,f){const g=h.clippingPlanes,x=h.clipIntersection,p=h.clipShadows,m=n.get(h);if(!s||g===null||g.length===0||r&&!p)r?u(null):l();else{const S=r?0:i,T=S*4;let y=m.clippingState||null;c.value=y,y=u(g,d,T,f);for(let w=0;w!==T;++w)y[w]=t[w];m.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=S}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,d,f,g){const x=h!==null?h.length:0;let p=null;if(x!==0){if(p=c.value,g!==!0||p===null){const m=f+x*4,S=d.matrixWorldInverse;o.getNormalMatrix(S),(p===null||p.length<m)&&(p=new Float32Array(m));for(let T=0,y=f;T!==x;++T,y+=4)a.copy(h[T]).applyMatrix4(S,o),a.normal.toArray(p,y),p[y+3]=a.constant}c.value=p,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,p}}class wc extends Ln{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new nh(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ie(5,5,5),r=new Pi({name:"CubemapFromEquirect",uniforms:rs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Qt,blending:Ji});r.uniforms.tEquirect.value=t;const a=new ne(s,r),o=t.minFilter;return t.minFilter===ri&&(t.minFilter=jt),new Vo(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}}const eu=256,zM=3,BM=20,dh=256,hh=16,kM=3,GM=new z,HM=new $e;class Zr{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Vo(1,10,null),this._boxMesh=new ne(new Ie(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){const{size:a=256,position:o=GM}=r,c=this._renderer;this._setSize(a);const l=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);const h=c.autoClear,d=c.autoClearColor,f=c.autoClearDepth,g=c.autoClearStencil,x=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,x===null&&(e.background=c.getClearColor(HM));const p=new Vo(i,s,u);return p.position.copy(o),p.update(c,e),c.autoClear=h,c.autoClearColor=d,c.autoClearDepth=f,c.autoClearStencil=g,e.background=x,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=iu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=nu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(eu,qd(e))}_fromTexture(e,t){e.mapping===ns||e.mapping===Os?this._setSize(e.image.length===0?eu:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,t=tu(e,!1,!1),i=Math.log2(e)-zM;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=tu(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){const s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;const a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===ns||e.mapping===Os?(this._cubemapMaterial===null&&(this._cubemapMaterial=iu()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=nu()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=VM(),this._integrationMaterial=WM());const t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/hh);for(let a=0;a<=i;a++){const o=Zr.lodToRoughness(a,i);if(a>i-kM)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{const c=o>0?Math.log2(t)+.5*Math.log2(6/(dh*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=$M());const i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,i),s.envMap.value=e.texture,this._renderCube(r,0,i)}}function tu(n,e,t){return new wc(n,{minFilter:ri,generateMipmaps:e,type:Nn,colorSpace:Hr,depthBuffer:t})}function Hs(n,e,t){return new Pi({name:n,uniforms:e,vertexShader:He.cube_vert,fragmentShader:t,side:Qt,blending:Ji,depthTest:!1,depthWrite:!1})}function VM(){return Hs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${dh}u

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
	`)}function WM(){return Hs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:hh}},`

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
	`)}function $M(){return Hs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${BM}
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
	`)}function nu(){return Hs("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function iu(){return Hs("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function XM(n){let e=new WeakMap,t=new WeakMap,i=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){const f=d.mapping;if(f===fa||f===pa)if(e.has(d)){const g=e.get(d).texture;return o(g,d.mapping)}else{const g=d.image;if(g&&g.height>0){const x=new wc(g.height);return x.fromEquirectangularTexture(n,d),e.set(d,x),d.addEventListener("dispose",l),o(x.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){const f=d.mapping,g=f===fa||f===pa,x=f===ns||f===Os;if(g||x){let p=t.get(d);const m=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return i===null&&(i=new Zr(n)),p=g?i.fromEquirectangular(d,p):i.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),p.texture;if(p!==void 0)return p.texture;{const S=d.image;return g&&S&&S.height>0||x&&S&&c(S)?(i===null&&(i=new Zr(n)),p=g?i.fromEquirectangular(d):i.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),d.addEventListener("dispose",u),p.texture):null}}}return d}function o(d,f){return f===fa?d.mapping=ns:f===pa&&(d.mapping=Os),d}function c(d){let f=0;const g=6;for(let x=0;x<g;x++)d[x]!==void 0&&f++;return f===g}function l(d){const f=d.target;f.removeEventListener("dispose",l);const g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function u(d){const f=d.target;f.removeEventListener("dispose",u);const g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function h(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:h}}function ZM(n){const e={};function t(i){if(e[i]!==void 0)return e[i];const s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const s=t(i);return s===null&&Lr("WebGLRenderer: "+i+" extension not supported."),s}}}function qM(n,e,t,i){const s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){c(g.target)}function c(g){g.index!==null&&e.remove(g.index);for(const p in g.attributes)e.remove(g.attributes[p]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);const x=r.get(g);x&&(e.remove(x),r.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function l(g,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),t.memory.geometries++),x}function u(g){const x=g.attributes;for(const p in x)e.update(x[p],n.ARRAY_BUFFER)}function h(g){const x=g.index,p=g.attributes.position;let m=0;if(p===void 0)return;const S=x!==null?x.array.length:p.array.length/3-1,T=p.count>=65535?Qd:jd,y=new T(Math.ceil(S/3)*6,1),w=y.array;if(x!==null){const _=x.array;m=x.version;for(let b=0,D=0;b<S;b+=3){const R=_[b+0],I=_[b+1],O=_[b+2];w[D++]=R,w[D++]=I,w[D++]=I,w[D++]=O,w[D++]=O,w[D++]=R}}else{m=p.version;for(let _=0,b=0;_<S;_+=3){const D=_+0,R=_+1,I=_+2;w[b++]=D,w[b++]=R,w[b++]=R,w[b++]=I,w[b++]=I,w[b++]=D}}y.version=m;const E=r.get(g);E&&e.remove(E),r.set(g,y)}function d(g){const x=r.get(g);if(x){const p=g.index;p!==null&&x.version<p.version&&h(g)}else h(g);return r.get(g)}function f(){for(const g in s){const x=s[g].deref();x!==void 0&&c(x)}}return{get:l,update:u,getWireframeAttribute:d,dispose:f}}function YM(n,e,t){let i;function s(h){i=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function c(h,d){n.drawElements(i,d,r,h*a),t.update(d,i,1)}function l(h,d,f){f!==0&&(n.drawElementsInstanced(i,d,r,h*a,f),t.update(d,i,f))}function u(h,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,h,0,f);let x=0;for(let p=0;p<f;p++)x+=d[p];t.update(x,i,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function KM(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:Qe("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function JM(n,e,t){const i=new WeakMap,s=new Tt;function r(a,o,c){const l=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0;let d=i.get(o);if(d===void 0||d.count!==h){let R=function(){b.dispose(),i.delete(o),o.removeEventListener("dispose",R)};var f=R;d!==void 0&&d.texture.dispose();const g=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,p=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],S=o.morphAttributes.normal||[],T=o.morphAttributes.color||[];let y=0;g===!0&&(y=1),x===!0&&(y=2),p===!0&&(y=3);let w=o.attributes.position.count*y,E=1;w>e.maxTextureSize&&(E=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);const _=new Float32Array(w*E*4*h),b=new Yd(_,w,E,h);b.type=Cn,b.needsUpdate=!0;const D=y*4;for(let I=0;I<h;I++){const O=m[I],$=S[I],P=T[I],F=w*E*4*I;for(let W=0;W<O.count;W++){const U=W*D;g===!0&&(s.fromBufferAttribute(O,W),_[F+U+0]=s.x,_[F+U+1]=s.y,_[F+U+2]=s.z,_[F+U+3]=0),x===!0&&(s.fromBufferAttribute($,W),_[F+U+4]=s.x,_[F+U+5]=s.y,_[F+U+6]=s.z,_[F+U+7]=0),p===!0&&(s.fromBufferAttribute(P,W),_[F+U+8]=s.x,_[F+U+9]=s.y,_[F+U+10]=s.z,_[F+U+11]=P.itemSize===4?s.w:1)}}d={count:h,texture:b,size:new Fe(w,E)},i.set(o,d),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let g=0;for(let p=0;p<l.length;p++)g+=l[p];const x=o.morphTargetsRelative?1:1-g;c.getUniforms().setValue(n,"morphTargetBaseInfluence",x),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function jM(n,e,t,i,s){let r=new WeakMap;function a(l){const u=s.render.frame,h=l.geometry,d=e.get(l,h);if(r.get(d)!==u&&(e.update(d),r.set(d,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==u&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,u))),l.isSkinnedMesh){const f=l.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return d}function o(){r=new WeakMap}function c(l){const u=l.target;u.removeEventListener("dispose",c),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}const QM={[Cd]:"LINEAR_TONE_MAPPING",[Pd]:"REINHARD_TONE_MAPPING",[Ld]:"CINEON_TONE_MAPPING",[cc]:"ACES_FILMIC_TONE_MAPPING",[Dd]:"AGX_TONE_MAPPING",[Nd]:"NEUTRAL_TONE_MAPPING",[Id]:"CUSTOM_TONE_MAPPING"};function ey(n,e,t,i,s,r){const a=new Ln(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,c=null,l=null;const u=new on;u.setAttribute("position",new pt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new pt([0,2,0,0,2,0],2));const h=new Wv({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new ne(u,h),f=new ch(-1,1,1,-1,0,1);let g=null,x=null,p=!1,m,S=null,T=[],y=!1;this.setSize=function(w,E){a.setSize(w,E),o!==null&&o.setSize(w,E),c!==null&&c.setSize(w,E);for(let _=0;_<T.length;_++){const b=T[_];b.setSize&&b.setSize(w,E)}},this.setEffects=function(w){T=w,y=T.length>0&&T[0].isRenderPass===!0;const E=a.width,_=a.height;T.length>0&&o===null&&(o=new Ln(E,_,{type:Nn,depthBuffer:!1,stencilBuffer:!1}),c=new Ln(E,_,{type:Nn,depthBuffer:!1,stencilBuffer:!1}));const b=s===!0&&T.some(D=>D.needsDepthTexture===!0);b!==(a.depthTexture!==null)&&(b===!0&&l===null&&(l=new ss(E,_),r===!0&&(l.format=ai,l.type=is)),a.dispose(),a.depthTexture=b?l:null,a.resolveDepthBuffer=b,a.storeMultisampledDepthBuffer=b);for(let D=0;D<T.length;D++){const R=T[D];R.setSize&&R.setSize(E,_),b&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(l)}},this.begin=function(w,E){if(p||w.toneMapping===Wn&&T.length===0)return!1;if(S=E,E!==null){const _=E.width,b=E.height;(a.width!==_||a.height!==b)&&this.setSize(_,b)}return y===!1&&w.setRenderTarget(a),m=w.toneMapping,w.toneMapping=Wn,!0},this.hasRenderPass=function(){return y},this.end=function(w,E){w.toneMapping=m,p=!0;let _=a,b=o;for(let D=0;D<T.length;D++){const R=T[D];R.enabled!==!1&&(R.render(w,b,_,E),R.needsSwap!==!1&&(_=b,b=b===o?c:o))}if(g!==w.outputColorSpace||x!==w.toneMapping){g=w.outputColorSpace,x=w.toneMapping,h.defines={},Ye.getTransfer(g)===rt&&(h.defines.SRGB_TRANSFER="");const D=QM[x];D&&(h.defines[D]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=_.texture,w.setRenderTarget(S),w.render(d,f),S=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),u.dispose(),h.dispose()}}const fh=new Xt,ph=new ss(1,1),mh=new ih(1),gh=new Yd,_h=new vv,vh=new nh,su=[],ru=[],au=new Float32Array(16),ou=new Float32Array(9),cu=new Float32Array(4);function ds(n,e,t){const i=n[0];if(i<=0||i>0)return n;const s=e*t;let r=su[s];if(r===void 0&&(r=new Float32Array(s),su[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function Lt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function It(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function na(n,e){let t=ru[e];t===void 0&&(t=new Int32Array(e),ru[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function ty(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function ny(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;n.uniform2fv(this.addr,e),It(t,e)}}function iy(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Lt(t,e))return;n.uniform3fv(this.addr,e),It(t,e)}}function sy(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;n.uniform4fv(this.addr,e),It(t,e)}}function ry(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Lt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),It(t,e)}else{if(Lt(t,i))return;cu.set(i),n.uniformMatrix2fv(this.addr,!1,cu),It(t,i)}}function ay(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Lt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),It(t,e)}else{if(Lt(t,i))return;ou.set(i),n.uniformMatrix3fv(this.addr,!1,ou),It(t,i)}}function oy(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Lt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),It(t,e)}else{if(Lt(t,i))return;au.set(i),n.uniformMatrix4fv(this.addr,!1,au),It(t,i)}}function cy(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function ly(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;n.uniform2iv(this.addr,e),It(t,e)}}function uy(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Lt(t,e))return;n.uniform3iv(this.addr,e),It(t,e)}}function dy(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;n.uniform4iv(this.addr,e),It(t,e)}}function hy(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function fy(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;n.uniform2uiv(this.addr,e),It(t,e)}}function py(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Lt(t,e))return;n.uniform3uiv(this.addr,e),It(t,e)}}function my(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;n.uniform4uiv(this.addr,e),It(t,e)}}function ia(n){return n.version===0&&(n.compareFunction=$d,n.needsUpdate=!0),n}function gy(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=ia(ph):r=fh,t.setTexture2D(e||r,s)}function _y(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||_h,s)}function vy(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=ia(mh):r=vh,t.setTextureCube(e||r,s)}function Sy(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||gh,s)}function xy(n){switch(n){case 5126:return ty;case 35664:return ny;case 35665:return iy;case 35666:return sy;case 35674:return ry;case 35675:return ay;case 35676:return oy;case 5124:case 35670:return cy;case 35667:case 35671:return ly;case 35668:case 35672:return uy;case 35669:case 35673:return dy;case 5125:return hy;case 36294:return fy;case 36295:return py;case 36296:return my;case 35678:case 36198:case 36298:case 36306:case 35682:return gy;case 35679:case 36299:case 36307:return _y;case 35680:case 36300:case 36308:case 36293:return vy;case 36289:case 36303:case 36311:case 36292:return Sy}}function My(n,e){n.uniform1fv(this.addr,e)}function yy(n,e){const t=ds(e,this.size,2);n.uniform2fv(this.addr,t)}function by(n,e){const t=ds(e,this.size,3);n.uniform3fv(this.addr,t)}function Ey(n,e){const t=ds(e,this.size,4);n.uniform4fv(this.addr,t)}function wy(n,e){const t=ds(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Ty(n,e){const t=ds(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Ay(n,e){const t=ds(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Ry(n,e){n.uniform1iv(this.addr,e)}function Cy(n,e){n.uniform2iv(this.addr,e)}function Py(n,e){n.uniform3iv(this.addr,e)}function Ly(n,e){n.uniform4iv(this.addr,e)}function Iy(n,e){n.uniform1uiv(this.addr,e)}function Dy(n,e){n.uniform2uiv(this.addr,e)}function Ny(n,e){n.uniform3uiv(this.addr,e)}function Uy(n,e){n.uniform4uiv(this.addr,e)}function Oy(n,e,t){const i=this.cache,s=e.length,r=na(t,s);Lt(i,r)||(n.uniform1iv(this.addr,r),It(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=ia(ph):a=fh;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function Fy(n,e,t){const i=this.cache,s=e.length,r=na(t,s);Lt(i,r)||(n.uniform1iv(this.addr,r),It(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||_h,r[a])}function zy(n,e,t){const i=this.cache,s=e.length,r=na(t,s);Lt(i,r)||(n.uniform1iv(this.addr,r),It(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=ia(mh):a=vh;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function By(n,e,t){const i=this.cache,s=e.length,r=na(t,s);Lt(i,r)||(n.uniform1iv(this.addr,r),It(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||gh,r[a])}function ky(n){switch(n){case 5126:return My;case 35664:return yy;case 35665:return by;case 35666:return Ey;case 35674:return wy;case 35675:return Ty;case 35676:return Ay;case 5124:case 35670:return Ry;case 35667:case 35671:return Cy;case 35668:case 35672:return Py;case 35669:case 35673:return Ly;case 5125:return Iy;case 36294:return Dy;case 36295:return Ny;case 36296:return Uy;case 35678:case 36198:case 36298:case 36306:case 35682:return Oy;case 35679:case 36299:case 36307:return Fy;case 35680:case 36300:case 36308:case 36293:return zy;case 36289:case 36303:case 36311:case 36292:return By}}class Gy{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=xy(t.type)}}class Hy{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=ky(t.type)}}class Vy{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],i)}}}const Ba=/(\w+)(\])?(\[|\.)?/g;function lu(n,e){n.seq.push(e),n.map[e.id]=e}function Wy(n,e,t){const i=n.name,s=i.length;for(Ba.lastIndex=0;;){const r=Ba.exec(i),a=Ba.lastIndex;let o=r[1];const c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){lu(t,l===void 0?new Gy(o,n,e):new Hy(o,n,e));break}else{let h=t.map[o];h===void 0&&(h=new Vy(o),lu(t,h)),t=h}}}class Ir{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){const o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);Wy(o,c,this)}const s=[],r=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){const r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){const s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],c=i[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){const i=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&i.push(a)}return i}}function uu(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const $y=37297;let Xy=0;function Zy(n,e){const t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}const du=new ze;function qy(n){Ye._getMatrix(du,Ye.workingColorSpace,n);const e=`mat3( ${du.elements.map(t=>t.toFixed(4))} )`;switch(Ye.getTransfer(n)){case Vr:return[e,"LinearTransferOETF"];case rt:return[e,"sRGBTransferOETF"];default:return De("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function hu(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Zy(n.getShaderSource(e),o)}else return r}function Yy(n,e){const t=qy(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const Ky={[Cd]:"Linear",[Pd]:"Reinhard",[Ld]:"Cineon",[cc]:"ACESFilmic",[Dd]:"AgX",[Nd]:"Neutral",[Id]:"Custom"};function Jy(n,e){const t=Ky[e];return t===void 0?(De("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Mr=new z;function jy(){Ye.getLuminanceCoefficients(Mr);const n=Mr.x.toFixed(4),e=Mr.y.toFixed(4),t=Mr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Qy(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ws).join(`
`)}function eb(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function tb(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(e,s),a=r.name;let o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function ws(n){return n!==""}function fu(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function pu(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const nb=/^[ \t]*#include +<([\w\d./]+)>/gm;function Wo(n){return n.replace(nb,ib)}function ib(n,e){const t=He[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Wo(t)}const sb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function mu(n){return n.replace(sb,rb)}function rb(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function gu(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}const ab={[Tr]:"SHADOWMAP_TYPE_PCF",[Es]:"SHADOWMAP_TYPE_VSM"};function ob(n){return ab[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const cb={[Os]:"ENVMAP_MODE_REFRACTION"};function lb(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":cb[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const ub={[Rd]:"ENVMAP_BLENDING_MULTIPLY",[F_]:"ENVMAP_BLENDING_MIX",[z_]:"ENVMAP_BLENDING_ADD"};function db(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":ub[n.combine]||"ENVMAP_BLENDING_NONE"}function hb(n,e,t,i){const s=n.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const c=ob(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=lb(t),h=db(t),d=Qy(t),f=eb(r),g=s.createProgram();let x,p,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(ws).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(ws).join(`
`),p.length>0&&(p+=`
`)):(x=[gu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ws).join(`
`),p=[gu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Wn?"#define TONE_MAPPING":"",t.toneMapping!==Wn?He.tonemapping_pars_fragment:"",t.toneMapping!==Wn?Jy("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",He.colorspace_pars_fragment,Yy("linearToOutputTexel",t.outputColorSpace),jy(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ws).join(`
`)),a=Wo(a),a=fu(a,t),a=pu(a,t),o=Wo(o),o=fu(o,t),o=pu(o,t),a=mu(a),o=mu(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",t.glslVersion===Tl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Tl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const S=m+x+a,T=m+p+o,y=uu(s,s.VERTEX_SHADER,S),w=uu(s,s.FRAGMENT_SHADER,T);s.attachShader(g,y),s.attachShader(g,w),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function E(R){if(n.debug.checkShaderErrors){const I=s.getProgramInfoLog(g)||"",O=s.getShaderInfoLog(y)||"",$=s.getShaderInfoLog(w)||"",P=I.trim(),F=O.trim(),W=$.trim();let U=!0,Q=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(U=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,y,w);else{const H=hu(s,y,"vertex"),j=hu(s,w,"fragment");Qe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+P+`
`+H+`
`+j)}else P!==""?De("WebGLProgram: Program Info Log:",P):(F===""||W==="")&&(Q=!1);Q&&(R.diagnostics={runnable:U,programLog:P,vertexShader:{log:F,prefix:x},fragmentShader:{log:W,prefix:p}})}s.deleteShader(y),s.deleteShader(w),_=new Ir(s,g),b=tb(s,g)}let _;this.getUniforms=function(){return _===void 0&&E(this),_};let b;this.getAttributes=function(){return b===void 0&&E(this),b};let D=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(g,$y)),D},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Xy++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=y,this.fragmentShader=w,this}let fb=0;class pb{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){const s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new mb(e),t.set(e,i)),i}}class mb{constructor(e){this.id=fb++,this.code=e,this.usedTimes=0}}function gb(n){return n===Ri||n===kr||n===Gr}function _b(n,e,t,i,s,r){const a=new Kd,o=new pb,c=new Set,l=[],u=new Map,h=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(_){return c.add(_),_===0?"uv":`uv${_}`}function g(_,b,D,R,I,O){const $=R.fog,P=I.geometry,F=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?R.environment:null,W=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,U=e.get(_.envMap||F,W),Q=d[_.type];let H=i.precision;_.precision!==null&&(H=i.getMaxPrecision(_.precision),H!==_.precision&&De("WebGLProgram.getParameters:",_.precision,"not supported, using",H,"instead."));const j=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,J=j!==void 0?j.length:0;let de=0;P.morphAttributes.position!==void 0&&(de=1),P.morphAttributes.normal!==void 0&&(de=2),P.morphAttributes.color!==void 0&&(de=3);let Ee,X,ae,xe;if(Q){const _e=An[Q];Ee=_e.vertexShader,X=_e.fragmentShader}else{Ee=_.vertexShader,X=_.fragmentShader;const _e=o.getVertexShaderStage(_),st=o.getFragmentShaderStage(_);o.update(_,_e,st),ae=_e.id,xe=st.id}const Ce=n.getRenderTarget(),ge=n.state.buffers.depth.getReversed(),Ne=I.isInstancedMesh===!0,xt=I.isBatchedMesh===!0,Pe=!!_.map,je=!!_.matcap,tt=!!U,Ve=tt&&U.isPMREMTexture===!0,Dt=!!_.aoMap,Et=!!_.lightMap,Jt=!!_.bumpMap&&_.wireframe===!1,gt=!!_.normalMap,En=!!_.displacementMap,Nt=!!_.emissiveMap,cn=!!_.metalnessMap,ln=!!_.roughnessMap,un=_.anisotropy>0,N=_.clearcoat>0,dn=_.diffuseRoughness>0,dt=_.dispersion>0,ht=_.retroreflectivity>0,me=_.iridescence>0,Pt=_.sheen>0,Le=_.transmission>0,Ue=un&&!!_.anisotropyMap,A=N&&!!_.clearcoatMap,v=N&&!!_.clearcoatNormalMap,k=N&&!!_.clearcoatRoughnessMap,ie=dn&&!!_.diffuseRoughnessMap,ee=me&&!!_.iridescenceMap,oe=me&&!!_.iridescenceThicknessMap,fe=Pt&&!!_.sheenColorMap,q=Pt&&!!_.sheenRoughnessMap,Y=!!_.specularMap,le=!!_.specularColorMap,C=!!_.specularIntensityMap,K=Le&&!!_.transmissionMap,Z=Le&&!!_.thicknessMap,ue=!!_.gradientMap,re=!!_.alphaMap,ce=_.alphaTest>0,Te=!!_.alphaHash,Ge=!!_.extensions;let se=Wn;_.toneMapped&&(Ce===null||Ce.isXRRenderTarget===!0)&&(se=n.toneMapping);const Re=Ve?U.isCompressedCubeTexture?U.image[0].mipmaps:U.mipmaps:null,ke={shaderID:Q,shaderType:_.type,shaderName:_.name,vertexShader:Ee,fragmentShader:X,defines:_.defines,customVertexShaderID:ae,customFragmentShaderID:xe,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:H,batching:xt,batchingColor:xt&&I._colorsTexture!==null,instancing:Ne,instancingColor:Ne&&I.instanceColor!==null,instancingMorph:Ne&&I.morphTexture!==null,outputColorSpace:Ce===null?n.outputColorSpace:Ce.isXRRenderTarget===!0?Ce.texture.colorSpace:Ye.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Pe,matcap:je,envMap:tt,envMapMode:tt&&U.mapping,envMapPMREM:Ve,envMapMaxLod:Ve?Re.length-1:null,envMapSize:Ve?Re[0].width:null,aoMap:Dt,lightMap:Et,bumpMap:Jt,normalMap:gt,displacementMap:En,emissiveMap:Nt,normalMapObjectSpace:gt&&_.normalMapType===G_,normalMapTangentSpace:gt&&_.normalMapType===Ho,packedNormalMap:gt&&_.normalMapType===Ho&&gb(_.normalMap.format),metalnessMap:cn,roughnessMap:ln,anisotropy:un,anisotropyMap:Ue,clearcoat:N,clearcoatMap:A,clearcoatNormalMap:v,clearcoatRoughnessMap:k,diffuseRoughness:dn,diffuseRoughnessMap:ie,dispersion:dt,retroreflection:ht,iridescence:me,iridescenceMap:ee,iridescenceThicknessMap:oe,sheen:Pt,sheenColorMap:fe,sheenRoughnessMap:q,specularMap:Y,specularColorMap:le,specularIntensityMap:C,transmission:Le,transmissionMap:K,thicknessMap:Z,gradientMap:ue,opaque:_.transparent===!1&&_.blending===Ps&&_.alphaToCoverage===!1,alphaMap:re,alphaTest:ce,alphaHash:Te,combine:_.combine,mapUv:Pe&&f(_.map.channel),aoMapUv:Dt&&f(_.aoMap.channel),lightMapUv:Et&&f(_.lightMap.channel),bumpMapUv:Jt&&f(_.bumpMap.channel),normalMapUv:gt&&f(_.normalMap.channel),displacementMapUv:En&&f(_.displacementMap.channel),emissiveMapUv:Nt&&f(_.emissiveMap.channel),metalnessMapUv:cn&&f(_.metalnessMap.channel),roughnessMapUv:ln&&f(_.roughnessMap.channel),anisotropyMapUv:Ue&&f(_.anisotropyMap.channel),clearcoatMapUv:A&&f(_.clearcoatMap.channel),clearcoatNormalMapUv:v&&f(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:k&&f(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ie&&f(_.diffuseRoughnessMap.channel),iridescenceMapUv:ee&&f(_.iridescenceMap.channel),iridescenceThicknessMapUv:oe&&f(_.iridescenceThicknessMap.channel),sheenColorMapUv:fe&&f(_.sheenColorMap.channel),sheenRoughnessMapUv:q&&f(_.sheenRoughnessMap.channel),specularMapUv:Y&&f(_.specularMap.channel),specularColorMapUv:le&&f(_.specularColorMap.channel),specularIntensityMapUv:C&&f(_.specularIntensityMap.channel),transmissionMapUv:K&&f(_.transmissionMap.channel),thicknessMapUv:Z&&f(_.thicknessMap.channel),alphaMapUv:re&&f(_.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(gt||un),vertexNormals:!!P.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!P.attributes.uv&&(Pe||re),fog:!!$,useFog:_.fog===!0,fogExp2:!!$&&$.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||P.attributes.normal===void 0&&gt===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:ge,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:J,morphTextureStride:de,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:O.filter(_e=>_e.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&D.length>0,shadowMapType:n.shadowMap.type,toneMapping:se,decodeVideoTexture:Pe&&_.map.isVideoTexture===!0&&Ye.getTransfer(_.map.colorSpace)===rt,decodeVideoTextureEmissive:Nt&&_.emissiveMap.isVideoTexture===!0&&Ye.getTransfer(_.emissiveMap.colorSpace)===rt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Gn,flipSided:_.side===Qt,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Ge&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ge&&_.extensions.multiDraw===!0||xt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return ke.vertexUv1s=c.has(1),ke.vertexUv2s=c.has(2),ke.vertexUv3s=c.has(3),c.clear(),ke}function x(_){const b=[];if(_.shaderID?b.push(_.shaderID):(b.push(_.customVertexShaderID),b.push(_.customFragmentShaderID)),_.defines!==void 0)for(const D in _.defines)b.push(D),b.push(_.defines[D]);return _.isRawShaderMaterial===!1&&(p(b,_),m(b,_),b.push(n.outputColorSpace)),b.push(_.customProgramCacheKey),b.join()}function p(_,b){_.push(b.precision),_.push(b.outputColorSpace),_.push(b.envMapMode),_.push(b.envMapPMREM),_.push(b.envMapMaxLod),_.push(b.envMapSize),_.push(b.mapUv),_.push(b.alphaMapUv),_.push(b.lightMapUv),_.push(b.aoMapUv),_.push(b.bumpMapUv),_.push(b.normalMapUv),_.push(b.displacementMapUv),_.push(b.emissiveMapUv),_.push(b.metalnessMapUv),_.push(b.roughnessMapUv),_.push(b.anisotropyMapUv),_.push(b.clearcoatMapUv),_.push(b.clearcoatNormalMapUv),_.push(b.clearcoatRoughnessMapUv),_.push(b.diffuseRoughnessMapUv),_.push(b.iridescenceMapUv),_.push(b.iridescenceThicknessMapUv),_.push(b.sheenColorMapUv),_.push(b.sheenRoughnessMapUv),_.push(b.specularMapUv),_.push(b.specularColorMapUv),_.push(b.specularIntensityMapUv),_.push(b.transmissionMapUv),_.push(b.thicknessMapUv),_.push(b.combine),_.push(b.fogExp2),_.push(b.sizeAttenuation),_.push(b.morphTargetsCount),_.push(b.numSunLights),_.push(b.numDirLights),_.push(b.numPointLights),_.push(b.numSpotLights),_.push(b.numSpotLightMaps),_.push(b.numHemiLights),_.push(b.numRectAreaLights),_.push(b.numSunLightShadows),_.push(b.numDirLightShadows),_.push(b.numPointLightShadows),_.push(b.numSpotLightShadows),_.push(b.numSpotLightShadowsWithMaps),_.push(b.numLightProbes),_.push(b.numLightProbeGrids),_.push(b.shadowMapType),_.push(b.toneMapping),_.push(b.numClippingPlanes),_.push(b.numClipIntersection),_.push(b.depthPacking)}function m(_,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function S(_){const b=d[_.type];let D;if(b){const R=An[b];D=Gv.clone(R.uniforms)}else D=_.uniforms;return D}function T(_,b){let D=u.get(b);return D!==void 0?++D.usedTimes:(D=new hb(n,b,_,s),l.push(D),u.set(b,D)),D}function y(_){if(--_.usedTimes===0){const b=l.indexOf(_);l[b]=l[l.length-1],l.pop(),u.delete(_.cacheKey),_.destroy()}}function w(_){o.remove(_)}function E(){o.dispose()}return{getParameters:g,getProgramCacheKey:x,getUniforms:S,acquireProgram:T,releaseProgram:y,releaseShaderCache:w,programs:l,dispose:E}}function vb(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,c){n.get(a)[o]=c}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function Sb(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function _u(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function vu(){const n=[];let e=0;const t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,g,x,p,m){let S=n[e];return S===void 0?(S={id:d.id,object:d,geometry:f,material:g,materialVariant:a(d),groupOrder:x,renderOrder:d.renderOrder,z:p,group:m},n[e]=S):(S.id=d.id,S.object=d,S.geometry=f,S.material=g,S.materialVariant=a(d),S.groupOrder=x,S.renderOrder=d.renderOrder,S.z=p,S.group=m),e++,S}function c(d,f,g,x,p,m,S){S.reversedDepth===!0&&(p=-p);const T=o(d,f,g,x,p,m);g.transmission>0?i.push(T):g.transparent===!0?s.push(T):t.push(T)}function l(d,f,g,x,p,m){const S=o(d,f,g,x,p,m);g.transmission>0?i.unshift(S):g.transparent===!0?s.unshift(S):t.unshift(S)}function u(d,f){t.length>1&&t.sort(d||Sb),i.length>1&&i.sort(f||_u),s.length>1&&s.sort(f||_u)}function h(){for(let d=e,f=n.length;d<f;d++){const g=n[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:c,unshift:l,finish:h,sort:u}}function xb(){let n=new WeakMap;function e(i,s){const r=n.get(i);let a;return r===void 0?(a=new vu,n.set(i,[a])):s>=r.length?(a=new vu,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function Mb(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new z,color:new $e};break;case"SpotLight":t={position:new z,direction:new z,color:new $e,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new z,color:new $e,distance:0,decay:0};break;case"HemisphereLight":t={direction:new z,skyColor:new $e,groundColor:new $e};break;case"RectAreaLight":t={color:new $e,position:new z,halfWidth:new z,halfHeight:new z};break}return n[e.id]=t,t}}}function yb(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let bb=0;function Eb(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function wb(n){const e=new Mb,t=yb(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new z);const s=new z,r=new ft,a=new ft;function o(l){let u=0,h=0,d=0;for(let O=0;O<9;O++)i.probe[O].set(0,0,0);let f=0,g=0,x=0,p=0,m=0,S=0,T=0,y=0,w=0,E=0,_=0,b=0,D=0,R=0;l.sort(Eb);for(let O=0,$=l.length;O<$;O++){const P=l[O],F=P.color,W=P.intensity,U=P.distance;let Q=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Ri?Q=P.shadow.map.texture:Q=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)u+=F.r*W,h+=F.g*W,d+=F.b*W;else if(P.isLightProbe){for(let H=0;H<9;H++)i.probe[H].addScaledVector(P.sh.coefficients[H],W);R++}else if(P.isSunLight){const H=e.get(P);if(H.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const j=P.shadow,J=t.get(P);J.shadowIntensity=j.intensity,J.shadowBias=j.bias,J.shadowNormalBias=j.normalBias,J.shadowRadius=j.radius,J.shadowMapSize.copy(j.mapSize).multiply(j.getFrameExtents()),i.sunShadow[g]=J,i.sunShadowMap[g]=Q;const de=j.getViewportCount();for(let Ee=0;Ee<de;Ee++)i.sunShadowMatrix[x+Ee]=j.getMatrix(Ee),i.sunShadowCascade[x+Ee]=j._cascadeData[Ee];x+=de,g++}i.sun[f]=H,f++}else if(P.isDirectionalLight){const H=e.get(P);if(H.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const j=P.shadow,J=t.get(P);J.shadowIntensity=j.intensity,J.shadowBias=j.bias,J.shadowNormalBias=j.normalBias,J.shadowRadius=j.radius,J.shadowMapSize=j.mapSize,i.directionalShadow[p]=J,i.directionalShadowMap[p]=Q,i.directionalShadowMatrix[p]=P.shadow.matrix,w++}i.directional[p]=H,p++}else if(P.isSpotLight){const H=e.get(P);H.position.setFromMatrixPosition(P.matrixWorld),H.color.copy(F).multiplyScalar(W),H.distance=U,H.coneCos=Math.cos(P.angle),H.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),H.decay=P.decay,i.spot[S]=H;const j=P.shadow;if(P.map&&(i.spotLightMap[b]=P.map,b++,j.updateMatrices(P),P.castShadow&&D++),i.spotLightMatrix[S]=j.matrix,P.castShadow){const J=t.get(P);J.shadowIntensity=j.intensity,J.shadowBias=j.bias,J.shadowNormalBias=j.normalBias,J.shadowRadius=j.radius,J.shadowMapSize=j.mapSize,i.spotShadow[S]=J,i.spotShadowMap[S]=Q,_++}S++}else if(P.isRectAreaLight){const H=e.get(P);H.color.copy(F).multiplyScalar(W),H.halfWidth.set(P.width*.5,0,0),H.halfHeight.set(0,P.height*.5,0),i.rectArea[T]=H,T++}else if(P.isPointLight){const H=e.get(P);if(H.color.copy(P.color).multiplyScalar(P.intensity),H.distance=P.distance,H.decay=P.decay,P.castShadow){const j=P.shadow,J=t.get(P);J.shadowIntensity=j.intensity,J.shadowBias=j.bias,J.shadowNormalBias=j.normalBias,J.shadowRadius=j.radius,J.shadowMapSize=j.mapSize,J.shadowCameraNear=j.camera.near,J.shadowCameraFar=j.camera.far,i.pointShadow[m]=J,i.pointShadowMap[m]=Q,i.pointShadowMatrix[m]=P.shadow.matrix,E++}i.point[m]=H,m++}else if(P.isHemisphereLight){const H=e.get(P);H.skyColor.copy(P.color).multiplyScalar(W),H.groundColor.copy(P.groundColor).multiplyScalar(W),i.hemi[y]=H,y++}}T>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ve.LTC_FLOAT_1,i.rectAreaLTC2=ve.LTC_FLOAT_2):(i.rectAreaLTC1=ve.LTC_HALF_1,i.rectAreaLTC2=ve.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=d;const I=i.hash;(I.sunLength!==f||I.directionalLength!==p||I.pointLength!==m||I.spotLength!==S||I.rectAreaLength!==T||I.hemiLength!==y||I.numSunShadows!==g||I.numDirectionalShadows!==w||I.numPointShadows!==E||I.numSpotShadows!==_||I.numSpotMaps!==b||I.numLightProbes!==R)&&(i.sun.length=f,i.directional.length=p,i.spot.length=S,i.rectArea.length=T,i.point.length=m,i.hemi.length=y,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=E,i.pointShadowMap.length=E,i.pointShadowMatrix.length=E,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+b-D,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=D,i.numLightProbes=R,I.sunLength=f,I.directionalLength=p,I.pointLength=m,I.spotLength=S,I.rectAreaLength=T,I.hemiLength=y,I.numSunShadows=g,I.numDirectionalShadows=w,I.numPointShadows=E,I.numSpotShadows=_,I.numSpotMaps=b,I.numLightProbes=R,i.version=bb++)}function c(l,u){let h=0,d=0,f=0,g=0,x=0,p=0;const m=u.matrixWorldInverse;for(let S=0,T=l.length;S<T;S++){const y=l[S];if(y.isSunLight){const w=i.sun[h];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(m),h++}else if(y.isDirectionalLight){const w=i.directional[d];w.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),d++}else if(y.isSpotLight){const w=i.spot[g];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(m),w.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),g++}else if(y.isRectAreaLight){const w=i.rectArea[x];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(m),a.identity(),r.copy(y.matrixWorld),r.premultiply(m),a.extractRotation(r),w.halfWidth.set(y.width*.5,0,0),w.halfHeight.set(0,y.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),x++}else if(y.isPointLight){const w=i.point[f];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(m),f++}else if(y.isHemisphereLight){const w=i.hemi[p];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(m),p++}}}return{setup:o,setupView:c,state:i}}function Su(n){const e=new wb(n),t=[],i=[],s=[];function r(h){u.camera=h,t.length=0,i.length=0,s.length=0}function a(h){h.isLightProbeGrid?s.push(h):t.push(h)}function o(h){i.push(h)}function c(){e.setup(t),s.sort((h,d)=>h.priority-d.priority||h.id-d.id)}function l(h){e.setupView(t,h)}const u={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function Tb(n){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new Su(n),e.set(s,[o])):r>=a.length?(o=new Su(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}const Ab=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Rb=`uniform sampler2D shadow_pass;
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
}`,Cb=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],Pb=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],xu=new ft,Ms=new z,ka=new z;function Lb(n,e,t){let i=new ks;const s=new Fe,r=new Fe,a=new Tt,o=new $v,c=new Xv,l={},u=t.maxTextureSize,h={[Ai]:Qt,[Qt]:Ai,[Gn]:Gn},d=new Pi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Fe},radius:{value:4}},vertexShader:Ab,fragmentShader:Rb}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new on;g.setAttribute("position",new oi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new ne(g,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Tr;let m=this.type;this.render=function(E,_,b){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||E.length===0)return;this.type===wd&&(De("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Tr);const D=n.getRenderTarget(),R=n.getActiveCubeFace(),I=n.getActiveMipmapLevel(),O=n.state;O.setBlending(Ji),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);const $=m!==this.type;$&&_.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(F=>F.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,F=E.length;P<F;P++){const W=E[P],U=W.shadow;if(U===void 0){De("WebGLShadowMap:",W,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;s.copy(U.mapSize);const Q=U.getFrameExtents();s.multiply(Q),r.copy(U.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/Q.x),s.x=r.x*Q.x,U.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/Q.y),s.y=r.y*Q.y,U.mapSize.y=r.y));const H=n.state.buffers.depth.getReversed();if(U.camera._reversedDepth=H,U.map===null||$===!0){if(U.map!==null&&(U.map.depthTexture!==null&&(U.map.depthTexture.dispose(),U.map.depthTexture=null),U.map.dispose()),this.type===Es){if(W.isPointLight){De("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}U.map=new Ln(s.x,s.y,{format:Ri,type:Nn,minFilter:jt,magFilter:jt,generateMipmaps:!1}),U.map.texture.name=W.name+".shadowMap",U.map.depthTexture=new ss(s.x,s.y,Cn),U.map.depthTexture.name=W.name+".shadowMapDepth",U.map.depthTexture.format=ui,U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=Gt,U.map.depthTexture.magFilter=Gt}else W.isPointLight?(U.map=new wc(s.x),U.map.depthTexture=new ih(s.x,Dn)):(U.map=new Ln(s.x,s.y),U.map.depthTexture=new ss(s.x,s.y,Dn)),U.map.depthTexture.name=W.name+".shadowMap",U.map.depthTexture.format=ui,this.type===Tr?(U.map.depthTexture.compareFunction=H?Wd:Vd,U.map.depthTexture.minFilter=jt,U.map.depthTexture.magFilter=jt):(U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=Gt,U.map.depthTexture.magFilter=Gt);U.camera.updateProjectionMatrix()}U.map.isWebGLCubeRenderTarget!==!0&&(U.map.width!==s.x||U.map.height!==s.y)&&U.map.setSize(s.x,s.y);const j=U.map.isWebGLCubeRenderTarget?6:U.getViewportCount();W.isPointLight!==!0&&U.updateMatrices(W,b);const J=(U.camera.layers.mask&4294967294)!==0?U.camera.layers:b.layers;for(let de=0;de<j;de++){const Ee=U.getCamera(de);if(W.isPointLight){const X=U.camera,ae=U.matrix,xe=W.distance||X.far;xe!==X.far&&(X.far=xe,X.updateProjectionMatrix()),Ms.setFromMatrixPosition(W.matrixWorld),X.position.copy(Ms),ka.copy(X.position),ka.add(Cb[de]),X.up.copy(Pb[de]),X.lookAt(ka),X.updateMatrixWorld(),ae.makeTranslation(-Ms.x,-Ms.y,-Ms.z),xu.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),U._frustum.setFromProjectionMatrix(xu,X.coordinateSystem,X.reversedDepth)}if(U.map.isWebGLCubeRenderTarget)n.setRenderTarget(U.map,de),n.clear();else{de===0&&(n.setRenderTarget(U.map),n.clear());const X=U.getViewport(de);a.set(r.x*X.x,r.y*X.y,r.x*X.z,r.y*X.w),O.viewport(a)}i=U.getFrustum(de),y(_,b,Ee,W,J,this.type)}U.isPointLightShadow!==!0&&this.type===Es&&S(U,b),U.needsUpdate=!1}m=this.type,p.needsUpdate=!1,n.setRenderTarget(D,R,I)};function S(E,_){const b=e.update(x);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null?E.mapPass=new Ln(s.x,s.y,{format:Ri,type:Nn}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),d.uniforms.shadow_pass.value=E.map.depthTexture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(_,null,b,d,x,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(_,null,b,f,x,null)}function T(E,_,b,D){let R=null;const I=b.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(I!==void 0)R=I;else if(R=b.isPointLight===!0?c:o,n.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){const O=R.uuid,$=_.uuid;let P=l[O];P===void 0&&(P={},l[O]=P);let F=P[$];F===void 0&&(F=R.clone(),P[$]=F,_.addEventListener("dispose",w)),R=F}if(R.visible=_.visible,R.wireframe=_.wireframe,D===Es?R.side=_.shadowSide!==null?_.shadowSide:_.side:R.side=_.shadowSide!==null?_.shadowSide:h[_.side],R.alphaMap=_.alphaMap,R.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,R.map=_.map,R.clipShadows=_.clipShadows,R.clippingPlanes=_.clippingPlanes,R.clipIntersection=_.clipIntersection,R.displacementMap=_.displacementMap,R.displacementScale=_.displacementScale,R.displacementBias=_.displacementBias,R.wireframeLinewidth=_.wireframeLinewidth,R.linewidth=_.linewidth,b.isPointLight===!0&&R.isMeshDistanceMaterial===!0){const O=n.properties.get(R);O.light=b}return R}function y(E,_,b,D,R,I){if(E.visible===!1)return;if(E.layers.test(R)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&I===Es)&&(!E.frustumCulled||E.intersectsFrustum(i))){E.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,E.matrixWorld);const P=e.update(E),F=E.material;if(Array.isArray(F)){const W=P.groups;for(let U=0,Q=W.length;U<Q;U++){const H=W[U],j=F[H.materialIndex];if(j&&j.visible){const J=T(E,j,D,I);E.onBeforeShadow(n,E,_,b,P,J,H),n.renderBufferDirect(b,null,P,J,E,H),E.onAfterShadow(n,E,_,b,P,J,H)}}}else if(F.visible){const W=T(E,F,D,I);E.onBeforeShadow(n,E,_,b,P,W,null),n.renderBufferDirect(b,null,P,W,E,null),E.onAfterShadow(n,E,_,b,P,W,null)}}const $=E.children;for(let P=0,F=$.length;P<F;P++)y($[P],_,b,D,R,I)}function w(E){E.target.removeEventListener("dispose",w);for(const b in l){const D=l[b],R=E.target.uuid;R in D&&(D[R].dispose(),delete D[R])}}}function Ib(n,e){function t(){let C=!1;const K=new Tt;let Z=null;const ue=new Tt(0,0,0,0);return{setMask:function(re){Z!==re&&!C&&(n.colorMask(re,re,re,re),Z=re)},setLocked:function(re){C=re},setClear:function(re,ce,Te,Ge,se){se===!0&&(re*=Ge,ce*=Ge,Te*=Ge),K.set(re,ce,Te,Ge),ue.equals(K)===!1&&(n.clearColor(re,ce,Te,Ge),ue.copy(K))},reset:function(){C=!1,Z=null,ue.set(-1,0,0,0)}}}function i(){let C=!1,K=!1,Z=null,ue=null,re=null;return{setReversed:function(ce){if(K!==ce){const Te=e.get("EXT_clip_control");ce?Te.clipControlEXT(Te.LOWER_LEFT_EXT,Te.ZERO_TO_ONE_EXT):Te.clipControlEXT(Te.LOWER_LEFT_EXT,Te.NEGATIVE_ONE_TO_ONE_EXT),K=ce;const Ge=re;re=null,this.setClear(Ge)}},getReversed:function(){return K},setTest:function(ce){ce?ge(n.DEPTH_TEST):Ne(n.DEPTH_TEST)},setMask:function(ce){Z!==ce&&!C&&(n.depthMask(ce),Z=ce)},setFunc:function(ce){if(K&&(ce=J_[ce]),ue!==ce){switch(ce){case no:n.depthFunc(n.NEVER);break;case io:n.depthFunc(n.ALWAYS);break;case so:n.depthFunc(n.LESS);break;case Us:n.depthFunc(n.LEQUAL);break;case ro:n.depthFunc(n.EQUAL);break;case ao:n.depthFunc(n.GEQUAL);break;case oo:n.depthFunc(n.GREATER);break;case co:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ue=ce}},setLocked:function(ce){C=ce},setClear:function(ce){re!==ce&&(re=ce,K&&(ce=1-ce),n.clearDepth(ce))},reset:function(){C=!1,Z=null,ue=null,re=null,K=!1}}}function s(){let C=!1,K=null,Z=null,ue=null,re=null,ce=null,Te=null,Ge=null,se=null;return{setTest:function(Re){C||(Re?ge(n.STENCIL_TEST):Ne(n.STENCIL_TEST))},setMask:function(Re){K!==Re&&!C&&(n.stencilMask(Re),K=Re)},setFunc:function(Re,ke,_e){(Z!==Re||ue!==ke||re!==_e)&&(n.stencilFunc(Re,ke,_e),Z=Re,ue=ke,re=_e)},setOp:function(Re,ke,_e){(ce!==Re||Te!==ke||Ge!==_e)&&(n.stencilOp(Re,ke,_e),ce=Re,Te=ke,Ge=_e)},setLocked:function(Re){C=Re},setClear:function(Re){se!==Re&&(n.clearStencil(Re),se=Re)},reset:function(){C=!1,K=null,Z=null,ue=null,re=null,ce=null,Te=null,Ge=null,se=null}}}const r=new t,a=new i,o=new s;let c={};const l=new WeakMap;let u={},h={},d={},f=new WeakMap,g=[],x=null,p=!1,m=null,S=null,T=null,y=null,w=null,E=null,_=null,b=new $e(0,0,0),D=0,R=!1,I=null,O=null,$=null,P=null,F=null;const W=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let U=!1,Q=0;const H=n.getParameter(n.VERSION);H.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(H)[1]),U=Q>=1):H.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),U=Q>=2);let j=null,J={};const de=n.getParameter(n.SCISSOR_BOX),Ee=n.getParameter(n.VIEWPORT),X=new Tt().fromArray(de),ae=new Tt().fromArray(Ee);function xe(C,K,Z,ue){const re=new Uint8Array(4),ce=n.createTexture();n.bindTexture(C,ce),n.texParameteri(C,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(C,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Te=0;Te<Z;Te++)C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY?n.texImage3D(K,0,n.RGBA,1,1,ue,0,n.RGBA,n.UNSIGNED_BYTE,re):n.texImage2D(K+Te,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,re);return ce}const Ce={};Ce[n.TEXTURE_2D]=xe(n.TEXTURE_2D,n.TEXTURE_2D,1),Ce[n.TEXTURE_CUBE_MAP]=xe(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ce[n.TEXTURE_2D_ARRAY]=xe(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ce[n.TEXTURE_3D]=xe(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ge(n.DEPTH_TEST),a.setFunc(Us),Jt(!1),gt(yl),ge(n.CULL_FACE),Dt(Ji);function ge(C){u[C]!==!0&&(n.enable(C),u[C]=!0)}function Ne(C){u[C]!==!1&&(n.disable(C),u[C]=!1)}function xt(C,K){return d[C]!==K?(n.bindFramebuffer(C,K),d[C]=K,C===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=K),C===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=K),!0):!1}function Pe(C,K){let Z=g,ue=!1;if(C){Z=f.get(K),Z===void 0&&(Z=[],f.set(K,Z));const re=C.textures;if(Z.length!==re.length||Z[0]!==n.COLOR_ATTACHMENT0){for(let ce=0,Te=re.length;ce<Te;ce++)Z[ce]=n.COLOR_ATTACHMENT0+ce;Z.length=re.length,ue=!0}}else Z[0]!==n.BACK&&(Z[0]=n.BACK,ue=!0);ue&&n.drawBuffers(Z)}function je(C){return x!==C?(n.useProgram(C),x=C,!0):!1}const tt={[Yi]:n.FUNC_ADD,[x_]:n.FUNC_SUBTRACT,[M_]:n.FUNC_REVERSE_SUBTRACT};tt[y_]=n.MIN,tt[b_]=n.MAX;const Ve={[E_]:n.ZERO,[w_]:n.ONE,[T_]:n.SRC_COLOR,[Td]:n.SRC_ALPHA,[I_]:n.SRC_ALPHA_SATURATE,[P_]:n.DST_COLOR,[R_]:n.DST_ALPHA,[A_]:n.ONE_MINUS_SRC_COLOR,[Ad]:n.ONE_MINUS_SRC_ALPHA,[L_]:n.ONE_MINUS_DST_COLOR,[C_]:n.ONE_MINUS_DST_ALPHA,[D_]:n.CONSTANT_COLOR,[N_]:n.ONE_MINUS_CONSTANT_COLOR,[U_]:n.CONSTANT_ALPHA,[O_]:n.ONE_MINUS_CONSTANT_ALPHA};function Dt(C,K,Z,ue,re,ce,Te,Ge,se,Re){if(C===Ji){p===!0&&(Ne(n.BLEND),p=!1);return}if(p===!1&&(ge(n.BLEND),p=!0),C!==S_){if(C!==m||Re!==R){if((S!==Yi||w!==Yi)&&(n.blendEquation(n.FUNC_ADD),S=Yi,w=Yi),Re)switch(C){case Ps:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case bl:n.blendFunc(n.ONE,n.ONE);break;case El:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case wl:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Qe("WebGLState: Invalid blending: ",C);break}else switch(C){case Ps:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case bl:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case El:Qe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case wl:Qe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Qe("WebGLState: Invalid blending: ",C);break}T=null,y=null,E=null,_=null,b.set(0,0,0),D=0,m=C,R=Re}return}re=re||K,ce=ce||Z,Te=Te||ue,(K!==S||re!==w)&&(n.blendEquationSeparate(tt[K],tt[re]),S=K,w=re),(Z!==T||ue!==y||ce!==E||Te!==_)&&(n.blendFuncSeparate(Ve[Z],Ve[ue],Ve[ce],Ve[Te]),T=Z,y=ue,E=ce,_=Te),(Ge.equals(b)===!1||se!==D)&&(n.blendColor(Ge.r,Ge.g,Ge.b,se),b.copy(Ge),D=se),m=C,R=!1}function Et(C,K){C.side===Gn?Ne(n.CULL_FACE):ge(n.CULL_FACE);let Z=C.side===Qt;K&&(Z=!Z),Jt(Z),C.blending===Ps&&C.transparent===!1?Dt(Ji):Dt(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),a.setFunc(C.depthFunc),a.setTest(C.depthTest),a.setMask(C.depthWrite),r.setMask(C.colorWrite);const ue=C.stencilWrite;o.setTest(ue),ue&&(o.setMask(C.stencilWriteMask),o.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),o.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),Nt(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?ge(n.SAMPLE_ALPHA_TO_COVERAGE):Ne(n.SAMPLE_ALPHA_TO_COVERAGE)}function Jt(C){I!==C&&(C?n.frontFace(n.CW):n.frontFace(n.CCW),I=C)}function gt(C){C!==__?(ge(n.CULL_FACE),C!==O&&(C===yl?n.cullFace(n.BACK):C===v_?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ne(n.CULL_FACE),O=C}function En(C){C!==$&&(U&&n.lineWidth(C),$=C)}function Nt(C,K,Z){C?(ge(n.POLYGON_OFFSET_FILL),(P!==K||F!==Z)&&(P=K,F=Z,a.getReversed()&&(K=-K,Z=-Z),n.polygonOffset(K,Z))):Ne(n.POLYGON_OFFSET_FILL)}function cn(C){C?ge(n.SCISSOR_TEST):Ne(n.SCISSOR_TEST)}function ln(C){C===void 0&&(C=n.TEXTURE0+W-1),j!==C&&(n.activeTexture(C),j=C)}function un(C,K,Z){Z===void 0&&(j===null?Z=n.TEXTURE0+W-1:Z=j);let ue=J[Z];ue===void 0&&(ue={type:void 0,texture:void 0},J[Z]=ue),(ue.type!==C||ue.texture!==K)&&(j!==Z&&(n.activeTexture(Z),j=Z),n.bindTexture(C,K||Ce[C]),ue.type=C,ue.texture=K)}function N(){const C=J[j];C!==void 0&&C.type!==void 0&&(n.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function dn(){try{n.compressedTexImage2D(...arguments)}catch(C){Qe("WebGLState:",C)}}function dt(){try{n.compressedTexImage3D(...arguments)}catch(C){Qe("WebGLState:",C)}}function ht(){try{n.texSubImage2D(...arguments)}catch(C){Qe("WebGLState:",C)}}function me(){try{n.texSubImage3D(...arguments)}catch(C){Qe("WebGLState:",C)}}function Pt(){try{n.compressedTexSubImage2D(...arguments)}catch(C){Qe("WebGLState:",C)}}function Le(){try{n.compressedTexSubImage3D(...arguments)}catch(C){Qe("WebGLState:",C)}}function Ue(){try{n.texStorage2D(...arguments)}catch(C){Qe("WebGLState:",C)}}function A(){try{n.texStorage3D(...arguments)}catch(C){Qe("WebGLState:",C)}}function v(){try{n.texImage2D(...arguments)}catch(C){Qe("WebGLState:",C)}}function k(){try{n.texImage3D(...arguments)}catch(C){Qe("WebGLState:",C)}}function ie(C){return h[C]!==void 0?h[C]:n.getParameter(C)}function ee(C,K){h[C]!==K&&(n.pixelStorei(C,K),h[C]=K)}function oe(C){X.equals(C)===!1&&(n.scissor(C.x,C.y,C.z,C.w),X.copy(C))}function fe(C){ae.equals(C)===!1&&(n.viewport(C.x,C.y,C.z,C.w),ae.copy(C))}function q(C,K){let Z=l.get(K);Z===void 0&&(Z=new WeakMap,l.set(K,Z));let ue=Z.get(C);ue===void 0&&(ue=n.getUniformBlockIndex(K,C.name),n.uniformBlockBinding(K,ue,ue),Z.set(C,ue))}function Y(C,K,Z){const re=l.get(K).get(C);c[re]!==Z&&(n.bindBufferBase(n.UNIFORM_BUFFER,re,Z),c[re]=Z)}function le(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},h={},j=null,J={},d={},c={},f=new WeakMap,g=[],x=null,p=!1,m=null,S=null,T=null,y=null,w=null,E=null,_=null,b=new $e(0,0,0),D=0,R=!1,I=null,O=null,$=null,P=null,F=null,X.set(0,0,n.canvas.width,n.canvas.height),ae.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ge,disable:Ne,bindFramebuffer:xt,drawBuffers:Pe,useProgram:je,setBlending:Dt,setMaterial:Et,setFlipSided:Jt,setCullFace:gt,setLineWidth:En,setPolygonOffset:Nt,setScissorTest:cn,activeTexture:ln,bindTexture:un,unbindTexture:N,compressedTexImage2D:dn,compressedTexImage3D:dt,texImage2D:v,texImage3D:k,pixelStorei:ee,getParameter:ie,updateUBOMapping:q,uniformBlockBinding:Y,texStorage2D:Ue,texStorage3D:A,texSubImage2D:ht,texSubImage3D:me,compressedTexSubImage2D:Pt,compressedTexSubImage3D:Le,scissor:oe,viewport:fe,reset:le}}function Db(n,e,t,i,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Fe,u=new WeakMap,h=new Set;let d;const f=new WeakMap,g=new Set,x=new FinalizationRegistry(A=>g.delete(A));let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(A,v){return p?new OffscreenCanvas(A,v):Wr("canvas")}function S(A,v,k){let ie=1;const ee=Ue(A);if((ee.width>k||ee.height>k)&&(ie=k/Math.max(ee.width,ee.height)),ie<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){const oe=Math.floor(ie*ee.width),fe=Math.floor(ie*ee.height);d===void 0&&(d=m(oe,fe));const q=v?m(oe,fe):d;return q.width=oe,q.height=fe,q.getContext("2d").drawImage(A,0,0,oe,fe),De("WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+oe+"x"+fe+")."),q}else return"data"in A&&De("WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),A;return A}function T(A){return A.generateMipmaps}function y(A){n.generateMipmap(A)}function w(A){return A.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?n.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function E(A,v,k,ie,ee,oe=!1){if(A!==null){if(n[A]!==void 0)return n[A];De("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let fe;ie&&(fe=e.get("EXT_texture_norm16"),fe||De("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let q=v;if(v===n.RED&&(k===n.FLOAT&&(q=n.R32F),k===n.HALF_FLOAT&&(q=n.R16F),k===n.UNSIGNED_BYTE&&(q=n.R8),k===n.UNSIGNED_SHORT&&fe&&(q=fe.R16_EXT),k===n.SHORT&&fe&&(q=fe.R16_SNORM_EXT)),v===n.RED_INTEGER&&(k===n.UNSIGNED_BYTE&&(q=n.R8UI),k===n.UNSIGNED_SHORT&&(q=n.R16UI),k===n.UNSIGNED_INT&&(q=n.R32UI),k===n.BYTE&&(q=n.R8I),k===n.SHORT&&(q=n.R16I),k===n.INT&&(q=n.R32I)),v===n.RG&&(k===n.FLOAT&&(q=n.RG32F),k===n.HALF_FLOAT&&(q=n.RG16F),k===n.UNSIGNED_BYTE&&(q=n.RG8),k===n.UNSIGNED_SHORT&&fe&&(q=fe.RG16_EXT),k===n.SHORT&&fe&&(q=fe.RG16_SNORM_EXT)),v===n.RG_INTEGER&&(k===n.UNSIGNED_BYTE&&(q=n.RG8UI),k===n.UNSIGNED_SHORT&&(q=n.RG16UI),k===n.UNSIGNED_INT&&(q=n.RG32UI),k===n.BYTE&&(q=n.RG8I),k===n.SHORT&&(q=n.RG16I),k===n.INT&&(q=n.RG32I)),v===n.RGB_INTEGER&&(k===n.UNSIGNED_BYTE&&(q=n.RGB8UI),k===n.UNSIGNED_SHORT&&(q=n.RGB16UI),k===n.UNSIGNED_INT&&(q=n.RGB32UI),k===n.BYTE&&(q=n.RGB8I),k===n.SHORT&&(q=n.RGB16I),k===n.INT&&(q=n.RGB32I)),v===n.RGBA_INTEGER&&(k===n.UNSIGNED_BYTE&&(q=n.RGBA8UI),k===n.UNSIGNED_SHORT&&(q=n.RGBA16UI),k===n.UNSIGNED_INT&&(q=n.RGBA32UI),k===n.BYTE&&(q=n.RGBA8I),k===n.SHORT&&(q=n.RGBA16I),k===n.INT&&(q=n.RGBA32I)),v===n.RGB&&(k===n.UNSIGNED_SHORT&&fe&&(q=fe.RGB16_EXT),k===n.SHORT&&fe&&(q=fe.RGB16_SNORM_EXT),k===n.UNSIGNED_INT_5_9_9_9_REV&&(q=n.RGB9_E5),k===n.UNSIGNED_INT_10F_11F_11F_REV&&(q=n.R11F_G11F_B10F)),v===n.RGBA){const Y=oe?Vr:Ye.getTransfer(ee);k===n.FLOAT&&(q=n.RGBA32F),k===n.HALF_FLOAT&&(q=n.RGBA16F),k===n.UNSIGNED_BYTE&&(q=Y===rt?n.SRGB8_ALPHA8:n.RGBA8),k===n.UNSIGNED_SHORT&&fe&&(q=fe.RGBA16_EXT),k===n.SHORT&&fe&&(q=fe.RGBA16_SNORM_EXT),k===n.UNSIGNED_SHORT_4_4_4_4&&(q=n.RGBA4),k===n.UNSIGNED_SHORT_5_5_5_1&&(q=n.RGB5_A1)}return(q===n.R16F||q===n.R32F||q===n.RG16F||q===n.RG32F||q===n.RGBA16F||q===n.RGBA32F)&&e.get("EXT_color_buffer_float"),q}function _(A,v){let k;return A?v===null||v===Dn||v===is?k=n.DEPTH24_STENCIL8:v===Cn?k=n.DEPTH32F_STENCIL8:v===Fs&&(k=n.DEPTH24_STENCIL8,De("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Dn||v===is?k=n.DEPTH_COMPONENT24:v===Cn?k=n.DEPTH_COMPONENT32F:v===Fs&&(k=n.DEPTH_COMPONENT16),k}function b(A,v){return T(A)===!0||A.isFramebufferTexture&&A.minFilter!==Gt&&A.minFilter!==jt?Math.log2(Math.max(v.width,v.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?v.mipmaps.length:1}function D(A){const v=new WeakRef(A);i.get(A).__ref=v,g.add(v),x.register(A,v,v)}function R(A){const v=i.get(A).__ref;v!==void 0&&(g.delete(v),x.unregister(v))}function I(A){$(A.target)}function O(A){P(A.target)}function $(A){A.removeEventListener("dispose",I),R(A),W(A),A.isVideoTexture&&u.delete(A),A.isHTMLTexture&&h.delete(A)}function P(A){A.removeEventListener("dispose",O),R(A),Q(A)}function F(){for(const A of g){const v=A.deref();v!==void 0&&(v.isRenderTarget===!0?P(v):$(v))}g.clear(),h.clear()}function W(A){const v=i.get(A);if(v.__webglInit===void 0)return;const k=A.source,ie=f.get(k);if(ie){const ee=ie[v.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&U(A),Object.keys(ie).length===0&&f.delete(k)}i.remove(A)}function U(A){const v=i.get(A);n.deleteTexture(v.__webglTexture);const k=A.source,ie=f.get(k);delete ie[v.__cacheKey],a.memory.textures--}function Q(A){const v=i.get(A);v.__depthDisposeCallback&&v.__depthDisposeCallback();const k=A.depthTexture;if(k&&k.renderTarget===A&&$(k),A.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(v.__webglFramebuffer[ee]))for(let oe=0;oe<v.__webglFramebuffer[ee].length;oe++)n.deleteFramebuffer(v.__webglFramebuffer[ee][oe]);else n.deleteFramebuffer(v.__webglFramebuffer[ee]);v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer[ee])}else{if(Array.isArray(v.__webglFramebuffer))for(let ee=0;ee<v.__webglFramebuffer.length;ee++)n.deleteFramebuffer(v.__webglFramebuffer[ee]);else n.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&n.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let ee=0;ee<v.__webglColorRenderbuffer.length;ee++)v.__webglColorRenderbuffer[ee]&&n.deleteRenderbuffer(v.__webglColorRenderbuffer[ee]);v.__webglDepthRenderbuffer&&n.deleteRenderbuffer(v.__webglDepthRenderbuffer)}const ie=A.textures;for(let ee=0,oe=ie.length;ee<oe;ee++){const fe=i.get(ie[ee]);fe.__webglTexture&&(n.deleteTexture(fe.__webglTexture),a.memory.textures--),i.remove(ie[ee])}i.remove(A)}let H=0;function j(){H=0}function J(){return H}function de(A){H=A}function Ee(){const A=H;return A>=s.maxTextures&&De("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+s.maxTextures),H+=1,A}function X(A){const v=[];return v.push(A.wrapS),v.push(A.wrapT),v.push(A.wrapR||0),v.push(A.magFilter),v.push(A.minFilter),v.push(A.anisotropy),v.push(A.internalFormat),v.push(A.format),v.push(A.type),v.push(A.generateMipmaps),v.push(A.mipmapsAutoUpdate),v.push(A.premultiplyAlpha),v.push(A.flipY),v.push(A.unpackAlignment),v.push(A.colorSpace),v.join()}function ae(A,v){const k=i.get(A);if(A.isVideoTexture&&Pt(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&k.__version!==A.version){const ie=A.image;if(ie===null)De("WebGLRenderer: Texture marked for update but no image data found.");else if(ie.complete===!1)De("WebGLRenderer: Texture marked for update but image is incomplete");else{Et(k,A,v);return}}else A.isExternalTexture&&(k.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,k.__webglTexture,n.TEXTURE0+v)}function xe(A,v){const k=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&k.__version!==A.version){Et(k,A,v);return}else A.isExternalTexture&&(k.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,k.__webglTexture,n.TEXTURE0+v)}function Ce(A,v){const k=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&k.__version!==A.version){Et(k,A,v);return}t.bindTexture(n.TEXTURE_3D,k.__webglTexture,n.TEXTURE0+v)}function ge(A,v){const k=i.get(A);if(A.version>0&&k.__version!==A.version){Jt(k,A,v);return}t.bindTexture(n.TEXTURE_CUBE_MAP,k.__webglTexture,n.TEXTURE0+v)}const Ne={[lo]:n.REPEAT,[Vn]:n.CLAMP_TO_EDGE,[uo]:n.MIRRORED_REPEAT},xt={[Gt]:n.NEAREST,[B_]:n.NEAREST_MIPMAP_NEAREST,[Js]:n.NEAREST_MIPMAP_LINEAR,[jt]:n.LINEAR,[ma]:n.LINEAR_MIPMAP_NEAREST,[ri]:n.LINEAR_MIPMAP_LINEAR},Pe={[V_]:n.NEVER,[$d]:n.ALWAYS,[W_]:n.LESS,[Vd]:n.LEQUAL,[$_]:n.EQUAL,[Wd]:n.GEQUAL,[X_]:n.GREATER,[Z_]:n.NOTEQUAL};function je(A,v){if(v.type===Cn&&e.has("OES_texture_float_linear")===!1&&(v.magFilter===jt||v.magFilter===ma||v.magFilter===Js||v.magFilter===ri||v.minFilter===jt||v.minFilter===ma||v.minFilter===Js||v.minFilter===ri)&&De("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(A,n.TEXTURE_WRAP_S,Ne[v.wrapS]),n.texParameteri(A,n.TEXTURE_WRAP_T,Ne[v.wrapT]),(A===n.TEXTURE_3D||A===n.TEXTURE_2D_ARRAY)&&n.texParameteri(A,n.TEXTURE_WRAP_R,Ne[v.wrapR]),n.texParameteri(A,n.TEXTURE_MAG_FILTER,xt[v.magFilter]),n.texParameteri(A,n.TEXTURE_MIN_FILTER,xt[v.minFilter]),v.compareFunction&&(n.texParameteri(A,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(A,n.TEXTURE_COMPARE_FUNC,Pe[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Gt||v.minFilter!==Js&&v.minFilter!==ri||v.type===Cn&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||i.get(v).__currentAnisotropy){const k=e.get("EXT_texture_filter_anisotropic");n.texParameterf(A,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),i.get(v).__currentAnisotropy=v.anisotropy}}}function tt(A,v){let k=!1;A.__webglInit===void 0&&(A.__webglInit=!0,v.addEventListener("dispose",I),D(v));const ie=v.source;let ee=f.get(ie);ee===void 0&&(ee={},f.set(ie,ee));const oe=X(v);if(oe!==A.__cacheKey){ee[oe]===void 0&&(ee[oe]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,k=!0),ee[oe].usedTimes++;const fe=ee[A.__cacheKey];fe!==void 0&&(ee[A.__cacheKey].usedTimes--,fe.usedTimes===0&&U(v)),A.__cacheKey=oe,A.__webglTexture=ee[oe].texture}return k}function Ve(A,v,k){return Math.floor(Math.floor(A/k)/v)}function Dt(A,v,k,ie){const oe=A.updateRanges;if(oe.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,v.width,v.height,k,ie,v.data);else{oe.sort((C,K)=>C.start-K.start);let fe=0;for(let C=1;C<oe.length;C++){const K=oe[fe],Z=oe[C],ue=K.start+K.count,re=Ve(Z.start,v.width,4),ce=Ve(K.start,v.width,4);Z.start<=ue+1&&re===ce&&Ve(Z.start+Z.count-1,v.width,4)===re?K.count=Math.max(K.count,Z.start+Z.count-K.start):(++fe,oe[fe]=Z)}oe.length=fe+1;const q=t.getParameter(n.UNPACK_ROW_LENGTH),Y=t.getParameter(n.UNPACK_SKIP_PIXELS),le=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,v.width);for(let C=0,K=oe.length;C<K;C++){const Z=oe[C],ue=Math.floor(Z.start/4),re=Math.ceil(Z.count/4),ce=ue%v.width,Te=Math.floor(ue/v.width),Ge=re,se=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,ce),t.pixelStorei(n.UNPACK_SKIP_ROWS,Te),t.texSubImage2D(n.TEXTURE_2D,0,ce,Te,Ge,se,k,ie,v.data)}A.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,q),t.pixelStorei(n.UNPACK_SKIP_PIXELS,Y),t.pixelStorei(n.UNPACK_SKIP_ROWS,le)}}function Et(A,v,k){let ie=n.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(ie=n.TEXTURE_2D_ARRAY),v.isData3DTexture&&(ie=n.TEXTURE_3D);const ee=tt(A,v),oe=v.source;t.bindTexture(ie,A.__webglTexture,n.TEXTURE0+k);const fe=i.get(oe);if(oe.version!==fe.__version||ee===!0){if(t.activeTexture(n.TEXTURE0+k),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){const se=Ye.getPrimaries(Ye.workingColorSpace),Re=v.colorSpace===si?null:Ye.getPrimaries(v.colorSpace),ke=v.colorSpace===si||se===Re?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ke)}t.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment);let Y=S(v.image,!1,s.maxTextureSize);Y=Le(v,Y);const le=r.convert(v.format,v.colorSpace),C=r.convert(v.type);let K=E(v.internalFormat,le,C,v.normalized,v.colorSpace,v.isVideoTexture);je(ie,v);let Z;const ue=v.mipmaps,re=v.isVideoTexture!==!0,ce=fe.__version===void 0||ee===!0,Te=oe.dataReady,Ge=b(v,Y);if(v.isDepthTexture)K=_(v.format===ai,v.type),ce&&(re?t.texStorage2D(n.TEXTURE_2D,1,K,Y.width,Y.height):t.texImage2D(n.TEXTURE_2D,0,K,Y.width,Y.height,0,le,C,null));else if(v.isDataTexture)if(ue.length>0){re&&ce&&t.texStorage2D(n.TEXTURE_2D,Ge,K,ue[0].width,ue[0].height);for(let se=0,Re=ue.length;se<Re;se++)Z=ue[se],re?Te&&t.texSubImage2D(n.TEXTURE_2D,se,0,0,Z.width,Z.height,le,C,Z.data):t.texImage2D(n.TEXTURE_2D,se,K,Z.width,Z.height,0,le,C,Z.data);v.generateMipmaps=!1}else re?(ce&&t.texStorage2D(n.TEXTURE_2D,Ge,K,Y.width,Y.height),Te&&Dt(v,Y,le,C)):t.texImage2D(n.TEXTURE_2D,0,K,Y.width,Y.height,0,le,C,Y.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){re&&ce&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ge,K,ue[0].width,ue[0].height,Y.depth);for(let se=0,Re=ue.length;se<Re;se++)if(Z=ue[se],v.format!==Pn)if(le!==null)if(re){if(Te)if(v.layerUpdates.size>0){const ke=Ql(Z.width,Z.height,v.format,v.type);for(const _e of v.layerUpdates){const st=Z.data.subarray(_e*ke/Z.data.BYTES_PER_ELEMENT,(_e+1)*ke/Z.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,se,0,0,_e,Z.width,Z.height,1,le,st)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,se,0,0,0,Z.width,Z.height,Y.depth,le,Z.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,se,K,Z.width,Z.height,Y.depth,0,Z.data,0,0);else De("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else re?Te&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,se,0,0,0,Z.width,Z.height,Y.depth,le,C,Z.data):t.texImage3D(n.TEXTURE_2D_ARRAY,se,K,Z.width,Z.height,Y.depth,0,le,C,Z.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{re&&ce&&t.texStorage2D(n.TEXTURE_2D,Ge,K,ue[0].width,ue[0].height);for(let se=0,Re=ue.length;se<Re;se++)Z=ue[se],v.format!==Pn?le!==null?re?Te&&t.compressedTexSubImage2D(n.TEXTURE_2D,se,0,0,Z.width,Z.height,le,Z.data):t.compressedTexImage2D(n.TEXTURE_2D,se,K,Z.width,Z.height,0,Z.data):De("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):re?Te&&t.texSubImage2D(n.TEXTURE_2D,se,0,0,Z.width,Z.height,le,C,Z.data):t.texImage2D(n.TEXTURE_2D,se,K,Z.width,Z.height,0,le,C,Z.data)}else if(v.isDataArrayTexture)if(re){if(ce&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ge,K,Y.width,Y.height,Y.depth),Te)if(v.layerUpdates.size>0){const se=Ql(Y.width,Y.height,v.format,v.type);for(const Re of v.layerUpdates){const ke=Y.data.subarray(Re*se/Y.data.BYTES_PER_ELEMENT,(Re+1)*se/Y.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Re,Y.width,Y.height,1,le,C,ke)}v.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Y.width,Y.height,Y.depth,le,C,Y.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,K,Y.width,Y.height,Y.depth,0,le,C,Y.data);else if(v.isData3DTexture)re?(ce&&t.texStorage3D(n.TEXTURE_3D,Ge,K,Y.width,Y.height,Y.depth),Te&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Y.width,Y.height,Y.depth,le,C,Y.data)):t.texImage3D(n.TEXTURE_3D,0,K,Y.width,Y.height,Y.depth,0,le,C,Y.data);else if(v.isFramebufferTexture){if(ce)if(re)t.texStorage2D(n.TEXTURE_2D,Ge,K,Y.width,Y.height);else{let se=Y.width,Re=Y.height;for(let ke=0;ke<Ge;ke++)t.texImage2D(n.TEXTURE_2D,ke,K,se,Re,0,le,C,null),se>>=1,Re>>=1}}else if(v.isHTMLTexture){if("texElementImage2D"in n){const se=n.canvas;if(se.hasAttribute("layoutsubtree")||se.setAttribute("layoutsubtree","true"),Y.parentNode!==se){se.appendChild(Y),h.add(v),se.onpaint=Re=>{const ke=Re.changedElements;for(const _e of h)ke.includes(_e.image)&&(_e.needsUpdate=!0)},se.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,Y);else{const ke=n.RGBA,_e=n.RGBA,st=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,ke,_e,st,Y)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ue.length>0){if(re&&ce){const se=Ue(ue[0]);t.texStorage2D(n.TEXTURE_2D,Ge,K,se.width,se.height)}for(let se=0,Re=ue.length;se<Re;se++)Z=ue[se],re?Te&&t.texSubImage2D(n.TEXTURE_2D,se,0,0,le,C,Z):t.texImage2D(n.TEXTURE_2D,se,K,le,C,Z);v.generateMipmaps=!1}else if(re){if(ce){const se=Ue(Y);t.texStorage2D(n.TEXTURE_2D,Ge,K,se.width,se.height)}Te&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,le,C,Y)}else t.texImage2D(n.TEXTURE_2D,0,K,le,C,Y);T(v)&&v.mipmapsAutoUpdate===!0&&y(ie),fe.__version=oe.version,v.onUpdate&&v.onUpdate(v)}A.__version=v.version}function Jt(A,v,k){if(v.image.length!==6)return;const ie=tt(A,v),ee=v.source;t.bindTexture(n.TEXTURE_CUBE_MAP,A.__webglTexture,n.TEXTURE0+k);const oe=i.get(ee);if(ee.version!==oe.__version||ie===!0){t.activeTexture(n.TEXTURE0+k);const fe=Ye.getPrimaries(Ye.workingColorSpace),q=v.colorSpace===si?null:Ye.getPrimaries(v.colorSpace),Y=v.colorSpace===si||fe===q?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Y);const le=v.isCompressedTexture||v.image[0].isCompressedTexture,C=v.image[0]&&v.image[0].isDataTexture,K=[];for(let _e=0;_e<6;_e++)!le&&!C?K[_e]=S(v.image[_e],!0,s.maxCubemapSize):K[_e]=C?v.image[_e].image:v.image[_e],K[_e]=Le(v,K[_e]);const Z=K[0],ue=r.convert(v.format,v.colorSpace),re=r.convert(v.type);let ce=E(v.internalFormat,ue,re,v.normalized,v.colorSpace);const Te=v.isVideoTexture!==!0,Ge=oe.__version===void 0||ie===!0,se=ee.dataReady;let Re=b(v,Z);je(n.TEXTURE_CUBE_MAP,v);let ke;if(v.isDepthTexture){if(ce=_(v.format===ai,v.type),Ge)if(Te)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,ce,Z.width,Z.height);else for(let _e=0;_e<6;_e++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,ce,Z.width,Z.height,0,ue,re,null)}else if(le){Te&&Ge&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Re,ce,Z.width,Z.height);for(let _e=0;_e<6;_e++){ke=K[_e].mipmaps;for(let st=0;st<ke.length;st++){const Ut=ke[st];v.format!==Pn?ue!==null?Te?se&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,st,0,0,Ut.width,Ut.height,ue,Ut.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,st,ce,Ut.width,Ut.height,0,Ut.data):De("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Te?se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,st,0,0,Ut.width,Ut.height,ue,re,Ut.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,st,ce,Ut.width,Ut.height,0,ue,re,Ut.data)}}}else{if(ke=v.mipmaps,Te&&Ge){ke.length>0&&Re++;const _e=Ue(K[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Re,ce,_e.width,_e.height)}for(let _e=0;_e<6;_e++)if(C){Te?se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,K[_e].width,K[_e].height,ue,re,K[_e].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,ce,K[_e].width,K[_e].height,0,ue,re,K[_e].data);for(let st=0;st<ke.length;st++){const qn=ke[st].image[_e].image;Te?se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,st+1,0,0,qn.width,qn.height,ue,re,qn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,st+1,ce,qn.width,qn.height,0,ue,re,qn.data)}}else{Te?se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,ue,re,K[_e]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,ce,ue,re,K[_e]);for(let st=0;st<ke.length;st++){const Ut=ke[st];Te?se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,st+1,0,0,ue,re,Ut.image[_e]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,st+1,ce,ue,re,Ut.image[_e])}}}T(v)&&v.mipmapsAutoUpdate===!0&&y(n.TEXTURE_CUBE_MAP),oe.__version=ee.version,v.onUpdate&&v.onUpdate(v)}A.__version=v.version}function gt(A,v,k,ie,ee,oe){const fe=r.convert(k.format,k.colorSpace),q=r.convert(k.type),Y=E(k.internalFormat,fe,q,k.normalized,k.colorSpace),le=i.get(v),C=i.get(k);if(C.__renderTarget=v,!le.__hasExternalTextures){const K=Math.max(1,v.width>>oe),Z=Math.max(1,v.height>>oe);ee===n.TEXTURE_3D||ee===n.TEXTURE_2D_ARRAY?t.texImage3D(ee,oe,Y,K,Z,v.depth,0,fe,q,null):t.texImage2D(ee,oe,Y,K,Z,0,fe,q,null)}t.bindFramebuffer(n.FRAMEBUFFER,A),me(v)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ie,ee,C.__webglTexture,0,ht(v)):(ee===n.TEXTURE_2D||ee>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ie,ee,C.__webglTexture,oe),t.bindFramebuffer(n.FRAMEBUFFER,null)}function En(A,v,k){if(n.bindRenderbuffer(n.RENDERBUFFER,A),v.depthBuffer){const ie=v.depthTexture,ee=ie&&ie.isDepthTexture?ie.type:null,oe=_(v.stencilBuffer,ee),fe=v.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;me(v)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ht(v),oe,v.width,v.height):k?n.renderbufferStorageMultisample(n.RENDERBUFFER,ht(v),oe,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,oe,v.width,v.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,fe,n.RENDERBUFFER,A)}else{const ie=v.textures;for(let ee=0;ee<ie.length;ee++){const oe=ie[ee],fe=r.convert(oe.format,oe.colorSpace),q=r.convert(oe.type),Y=E(oe.internalFormat,fe,q,oe.normalized,oe.colorSpace);me(v)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ht(v),Y,v.width,v.height):k?n.renderbufferStorageMultisample(n.RENDERBUFFER,ht(v),Y,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,Y,v.width,v.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Nt(A,v,k){const ie=v.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,A),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const ee=i.get(v.depthTexture);ee.__renderTarget=v;const oe=ie?v.depthTexture.image[0]:v.depthTexture.image;(!ee.__webglTexture||oe.width!==v.width||oe.height!==v.height)&&(oe.width=v.width,oe.height=v.height,v.depthTexture.needsUpdate=!0),ie?ge(v.depthTexture,0):ae(v.depthTexture,0);const fe=ee.__webglTexture,q=ht(v),Y=ie?n.TEXTURE_CUBE_MAP_POSITIVE_X+k:n.TEXTURE_2D,le=v.depthTexture.format===ai?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(v.depthTexture.format===ui)me(v)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,le,Y,fe,0,q):n.framebufferTexture2D(n.FRAMEBUFFER,le,Y,fe,0);else if(v.depthTexture.format===ai)me(v)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,le,Y,fe,0,q):n.framebufferTexture2D(n.FRAMEBUFFER,le,Y,fe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function cn(A){const v=i.get(A),k=A.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==A.depthTexture){const ie=A.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),ie){const ee=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,ie.removeEventListener("dispose",ee)};ie.addEventListener("dispose",ee),v.__depthDisposeCallback=ee}v.__boundDepthTexture=ie}if(A.depthTexture&&!v.__autoAllocateDepthBuffer)if(k)for(let ie=0;ie<6;ie++)Nt(v.__webglFramebuffer[ie],A,ie);else A.texture.mipmaps.length>0?Nt(v.__webglFramebuffer[0],A,0):Nt(v.__webglFramebuffer,A,0);else if(k){v.__webglDepthbuffer=[];for(let ie=0;ie<6;ie++)if(t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[ie]),v.__webglDepthbuffer[ie]===void 0)v.__webglDepthbuffer[ie]=n.createRenderbuffer(),En(v.__webglDepthbuffer[ie],A,!1);else{const ee=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,oe=v.__webglDepthbuffer[ie];n.bindRenderbuffer(n.RENDERBUFFER,oe),n.framebufferRenderbuffer(n.FRAMEBUFFER,ee,n.RENDERBUFFER,oe)}}else if(A.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=n.createRenderbuffer(),En(v.__webglDepthbuffer,A,!1);else{const ee=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,oe=v.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,oe),n.framebufferRenderbuffer(n.FRAMEBUFFER,ee,n.RENDERBUFFER,oe)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function ln(A,v,k){const ie=i.get(A);v!==void 0&&gt(ie.__webglFramebuffer,A,A.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),k!==void 0&&cn(A)}function un(A){const v=A.texture,k=i.get(A),ie=i.get(v);A.addEventListener("dispose",O),D(A);const ee=A.textures,oe=A.isWebGLCubeRenderTarget===!0,fe=ee.length>1;if(fe||(ie.__webglTexture===void 0&&(ie.__webglTexture=n.createTexture()),ie.__version=v.version,a.memory.textures++),oe){k.__webglFramebuffer=[];for(let q=0;q<6;q++)if(v.mipmaps.length>0){k.__webglFramebuffer[q]=[];for(let Y=0;Y<v.mipmaps.length;Y++)k.__webglFramebuffer[q][Y]=n.createFramebuffer()}else k.__webglFramebuffer[q]=n.createFramebuffer()}else{if(v.mipmaps.length>0){k.__webglFramebuffer=[];for(let q=0;q<v.mipmaps.length;q++)k.__webglFramebuffer[q]=n.createFramebuffer()}else k.__webglFramebuffer=n.createFramebuffer();if(fe)for(let q=0,Y=ee.length;q<Y;q++){const le=i.get(ee[q]);le.__webglTexture===void 0&&(le.__webglTexture=n.createTexture(),a.memory.textures++)}if(A.samples>0&&me(A)===!1){k.__webglMultisampledFramebuffer=n.createFramebuffer(),k.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let q=0;q<ee.length;q++){const Y=ee[q];k.__webglColorRenderbuffer[q]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,k.__webglColorRenderbuffer[q]);const le=r.convert(Y.format,Y.colorSpace),C=r.convert(Y.type),K=E(Y.internalFormat,le,C,Y.normalized,Y.colorSpace,A.isXRRenderTarget===!0),Z=ht(A);n.renderbufferStorageMultisample(n.RENDERBUFFER,Z,K,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+q,n.RENDERBUFFER,k.__webglColorRenderbuffer[q])}n.bindRenderbuffer(n.RENDERBUFFER,null),A.depthBuffer&&(k.__webglDepthRenderbuffer=n.createRenderbuffer(),En(k.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(oe){t.bindTexture(n.TEXTURE_CUBE_MAP,ie.__webglTexture),je(n.TEXTURE_CUBE_MAP,v);for(let q=0;q<6;q++)if(v.mipmaps.length>0)for(let Y=0;Y<v.mipmaps.length;Y++)gt(k.__webglFramebuffer[q][Y],A,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+q,Y);else gt(k.__webglFramebuffer[q],A,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+q,0);T(v)?y(n.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}else if(fe){for(let q=0,Y=ee.length;q<Y;q++){const le=ee[q],C=i.get(le);let K=n.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(K=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(K,C.__webglTexture),je(K,le),gt(k.__webglFramebuffer,A,le,n.COLOR_ATTACHMENT0+q,K,0),T(le)&&y(K)}t.unbindTexture()}else{let q=n.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(q=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(q,ie.__webglTexture),je(q,v),v.mipmaps.length>0)for(let Y=0;Y<v.mipmaps.length;Y++)gt(k.__webglFramebuffer[Y],A,v,n.COLOR_ATTACHMENT0,q,Y);else gt(k.__webglFramebuffer,A,v,n.COLOR_ATTACHMENT0,q,0);T(v)?y(q):v.mipmaps.length>0&&n.texParameteri(q,n.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}A.depthBuffer&&cn(A)}function N(A){const v=A.textures;for(let k=0,ie=v.length;k<ie;k++){const ee=v[k];if(T(ee)&&ee.mipmapsAutoUpdate===!0){const oe=w(A),fe=i.get(ee).__webglTexture;t.bindTexture(oe,fe),y(oe),t.unbindTexture()}}}const dn=[];function dt(A){if(A.samples>0){if(me(A)===!1){const v=A.textures,k=A.width,ie=A.height;let ee=n.COLOR_BUFFER_BIT;const oe=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,fe=i.get(A),q=v.length>1;if(q)for(let le=0;le<v.length;le++)t.bindFramebuffer(n.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+le,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,fe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+le,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,fe.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,fe.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,fe.__webglFramebuffer);for(let le=0;le<v.length;le++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(ee|=n.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(ee|=n.STENCIL_BUFFER_BIT)),q){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,fe.__webglColorRenderbuffer[le]);const C=i.get(v[le]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,C,0)}n.blitFramebuffer(0,0,k,ie,0,0,k,ie,ee,n.NEAREST),c===!0&&(dn.length=0,dn.push(n.COLOR_ATTACHMENT0+le),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&dn.push(oe),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,dn))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),q)for(let le=0;le<v.length;le++){t.bindFramebuffer(n.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+le,n.RENDERBUFFER,fe.__webglColorRenderbuffer[le]);const C=i.get(v[le]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,fe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+le,n.TEXTURE_2D,C,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,fe.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&c){const v=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[v])}}}function ht(A){return Math.min(s.maxSamples,A.samples)}function me(A){const v=i.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function Pt(A){const v=a.render.frame;u.get(A)!==v&&(u.set(A,v),A.update())}function Le(A,v){const k=A.colorSpace,ie=A.format,ee=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||k!==Hr&&k!==si&&(Ye.getTransfer(k)===rt?(ie!==Pn||ee!==an)&&De("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Qe("WebGLTextures: Unsupported texture color space:",k)),v}function Ue(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(l.width=A.naturalWidth||A.width,l.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(l.width=A.displayWidth,l.height=A.displayHeight):(l.width=A.width,l.height=A.height),l}this.allocateTextureUnit=Ee,this.resetTextureUnits=j,this.getTextureUnits=J,this.setTextureUnits=de,this.setTexture2D=ae,this.setTexture2DArray=xe,this.setTexture3D=Ce,this.setTextureCube=ge,this.rebindTextures=ln,this.setupRenderTarget=un,this.updateRenderTargetMipmap=N,this.updateMultisampleRenderTarget=dt,this.setupDepthRenderbuffer=cn,this.setupFrameBufferTexture=gt,this.useMultisampledRTT=me,this.dispose=F}function Nb(n,e){function t(i,s=si){let r;const a=Ye.getTransfer(s);if(i===an)return n.UNSIGNED_BYTE;if(i===uc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===dc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===zd)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Bd)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Od)return n.BYTE;if(i===Fd)return n.SHORT;if(i===Fs)return n.UNSIGNED_SHORT;if(i===lc)return n.INT;if(i===Dn)return n.UNSIGNED_INT;if(i===Cn)return n.FLOAT;if(i===Nn)return n.HALF_FLOAT;if(i===kd)return n.ALPHA;if(i===Gd)return n.RGB;if(i===Pn)return n.RGBA;if(i===ui)return n.DEPTH_COMPONENT;if(i===ai)return n.DEPTH_STENCIL;if(i===Hd)return n.RED;if(i===hc)return n.RED_INTEGER;if(i===Ri)return n.RG;if(i===fc)return n.RG_INTEGER;if(i===pc)return n.RGBA_INTEGER;if(i===Ar||i===Rr||i===Cr||i===Pr)if(a===rt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ar)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Rr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Cr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Pr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ar)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Rr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Cr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Pr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ho||i===fo||i===po||i===mo)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===ho)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===fo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===po)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===mo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===go||i===_o||i===vo||i===So||i===xo||i===kr||i===Mo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===go||i===_o)return a===rt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===vo)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===So)return r.COMPRESSED_R11_EAC;if(i===xo)return r.COMPRESSED_SIGNED_R11_EAC;if(i===kr)return r.COMPRESSED_RG11_EAC;if(i===Mo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===yo||i===bo||i===Eo||i===wo||i===To||i===Ao||i===Ro||i===Co||i===Po||i===Lo||i===Io||i===Do||i===No||i===Uo)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===yo)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===bo)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Eo)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===wo)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===To)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ao)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ro)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Co)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Po)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Lo)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Io)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Do)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===No)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Uo)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Oo||i===Fo||i===zo)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Oo)return a===rt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Fo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===zo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Bo||i===ko||i===Gr||i===Go)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Bo)return r.COMPRESSED_RED_RGTC1_EXT;if(i===ko)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Gr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Go)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===is?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const Ub=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ob=`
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

}`;class Fb{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new sh(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new Pi({vertexShader:Ub,fragmentShader:Ob,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ne(new Ci(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class zb extends Li{constructor(e,t){super();const i=this;let s=null,r=1,a=null,o="local-floor",c=1,l=null,u=null,h=null,d=null,f=null,g=null;const x=typeof XRWebGLBinding<"u",p=new Fb,m={},S=t.getContextAttributes();let T=null,y=null;const w=[],E=[],_=new Fe;let b=null,D=null;const R=new xn;R.viewport=new Tt;const I=new xn;I.viewport=new Tt;const O=[R,I],$=new Kv;let P=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let ae=w[X];return ae===void 0&&(ae=new ya,w[X]=ae),ae.getTargetRaySpace()},this.getControllerGrip=function(X){let ae=w[X];return ae===void 0&&(ae=new ya,w[X]=ae),ae.getGripSpace()},this.getHand=function(X){let ae=w[X];return ae===void 0&&(ae=new ya,w[X]=ae),ae.getHandSpace()};function W(X){const ae=E.indexOf(X.inputSource);if(ae===-1)return;const xe=w[ae];xe!==void 0&&(xe.update(X.inputSource,X.frame,l||a),xe.dispatchEvent({type:X.type,data:X.inputSource}))}function U(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",Q);for(let X=0;X<w.length;X++){const ae=E[X];ae!==null&&(E[X]=null,w[X].disconnect(ae))}P=null,F=null,p.reset();for(const X in m)delete m[X];if(e.setRenderTarget(T),f=null,d=null,h=null,s=null,y=null,Ee.stop(),i.isPresenting=!1,e.setPixelRatio(b),e.setSize(_.width,_.height,!1),D!==null){const X=D.camera;X.fov=D.fov,X.zoom=D.zoom,X.updateProjectionMatrix(),D=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,i.isPresenting===!0&&De("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,i.isPresenting===!0&&De("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(X){l=X},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(T=e.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",U),s.addEventListener("inputsourceschange",Q),S.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let xe=null,Ce=null,ge=null;S.depth&&(ge=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,xe=S.stencil?ai:ui,Ce=S.stencil?is:Dn);const Ne={colorFormat:t.RGBA8,depthFormat:ge,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(Ne),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new Ln(d.textureWidth,d.textureHeight,{format:Pn,type:an,depthTexture:new ss(d.textureWidth,d.textureHeight,Ce,void 0,void 0,void 0,void 0,void 0,void 0,xe),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{const xe={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,xe),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new Ln(f.framebufferWidth,f.framebufferHeight,{format:Pn,type:an,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),Ee.setContext(s),Ee.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function Q(X){for(let ae=0;ae<X.removed.length;ae++){const xe=X.removed[ae],Ce=E.indexOf(xe);Ce>=0&&(E[Ce]=null,w[Ce].disconnect(xe))}for(let ae=0;ae<X.added.length;ae++){const xe=X.added[ae];let Ce=E.indexOf(xe);if(Ce===-1){for(let Ne=0;Ne<w.length;Ne++)if(Ne>=E.length){E.push(xe),Ce=Ne;break}else if(E[Ne]===null){E[Ne]=xe,Ce=Ne;break}if(Ce===-1)break}const ge=w[Ce];ge&&ge.connect(xe)}}function H(X,ae){ae===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(ae.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let ae=X.near,xe=X.far;p.texture!==null&&(p.depthNear>0&&(ae=p.depthNear),p.depthFar>0&&(xe=p.depthFar)),$.near=I.near=R.near=ae,$.far=I.far=R.far=xe,(P!==$.near||F!==$.far)&&(s.updateRenderState({depthNear:$.near,depthFar:$.far}),P=$.near,F=$.far),$.layers.mask=X.layers.mask|6,R.layers.mask=$.layers.mask&-5,I.layers.mask=$.layers.mask&-3;const Ce=X.parent,ge=$.cameras;H($,Ce);for(let Ne=0;Ne<ge.length;Ne++)H(ge[Ne],Ce);$.projectionMatrix.copy(R.projectionMatrix),$.projectionMatrixInverse.copy(R.projectionMatrixInverse),D===null&&X.isPerspectiveCamera&&(D={camera:X,fov:X.fov,zoom:X.zoom}),j(X,$,Ce)};function j(X,ae,xe){xe===null?X.matrix.copy(ae.matrixWorld):(X.matrix.copy(xe.matrixWorld),X.matrix.invert(),X.matrix.multiply(ae.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(ae.projectionMatrix),X.projectionMatrixInverse.copy(ae.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Bs*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return $},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(X){c=X,d!==null&&(d.fixedFoveation=X),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=X)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh($)},this.getCameraTexture=function(X){return m[X]};let J=null;function de(X,ae){if(u=ae.getViewerPose(l||a),g=ae,u!==null){const xe=u.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let Ce=!1;xe.length!==$.cameras.length&&($.cameras.length=0,Ce=!0);for(let Pe=0;Pe<xe.length;Pe++){const je=xe[Pe];let tt=null;if(f!==null)tt=f.getViewport(je);else{const Dt=h.getViewSubImage(d,je);tt=Dt.viewport,Pe===0&&(e.setRenderTargetTextures(y,Dt.colorTexture,Dt.depthStencilTexture),e.setRenderTarget(y))}let Ve=O[Pe];Ve===void 0&&(Ve=new xn,Ve.layers.enable(Pe),Ve.viewport=new Tt,O[Pe]=Ve),Ve.matrix.fromArray(je.transform.matrix),Ve.matrix.decompose(Ve.position,Ve.quaternion,Ve.scale),Ve.projectionMatrix.fromArray(je.projectionMatrix),Ve.projectionMatrixInverse.copy(Ve.projectionMatrix).invert(),Ve.viewport.set(tt.x,tt.y,tt.width,tt.height),Pe===0&&($.matrix.copy(Ve.matrix),$.matrix.decompose($.position,$.quaternion,$.scale)),Ce===!0&&$.cameras.push(Ve)}const ge=s.enabledFeatures;if(ge&&ge.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){h=i.getBinding();const Pe=h.getDepthInformation(xe[0]);Pe&&Pe.isValid&&Pe.texture&&p.init(Pe,s.renderState)}if(ge&&ge.includes("camera-access")&&x){e.state.unbindTexture(),h=i.getBinding();for(let Pe=0;Pe<xe.length;Pe++){const je=xe[Pe].camera;if(je){let tt=m[je];tt||(tt=new sh,m[je]=tt);const Ve=h.getCameraImage(je);tt.sourceTexture=Ve}}}}for(let xe=0;xe<w.length;xe++){const Ce=E[xe],ge=w[xe];Ce!==null&&ge!==void 0&&ge.update(Ce,ae,l||a)}J&&J(X,ae),ae.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ae}),g=null}const Ee=new lh;Ee.setAnimationLoop(de),this.setAnimationLoop=function(X){J=X},this.dispose=function(){}}}const Bb=new ft,Sh=new ze;Sh.set(-1,0,0,0,1,0,0,0,1);function kb(n,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function i(p,m){m.color.getRGB(p.fogColor.value,rh(n)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,S,T,y){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),h(p,m)):m.isMeshPhongMaterial?(r(p,m),u(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),d(p,m),m.isMeshPhysicalMaterial&&f(p,m,y)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),x(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?c(p,m,S,T):m.isSpriteMaterial?l(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Qt&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Qt&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);const S=e.get(m),T=S.envMap,y=S.envMapRotation;T&&(p.envMap.value=T,p.envMapRotation.value.setFromMatrix4(Bb.makeRotationFromEuler(y)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Sh),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function c(p,m,S,T){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*S,p.scale.value=T*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function l(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function u(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function h(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function d(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,S){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Qt&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=S.texture,p.transmissionSamplerSize.value.set(S.width,S.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function x(p,m){const S=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(S.matrixWorld),p.nearDistance.value=S.shadow.camera.near,p.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Gb(n,e,t,i){let s={},r={};function a(S,T){const y=T.program;i.uniformBlockBinding(S,y,s[S.id])}function o(S,T){let y=s[S.id];y===void 0&&(g(S),y=c(S),s[S.id]=y,S.addEventListener("dispose",p));const w=T.program;i.updateUBOMapping(S,w);const E=e.render.frame;r[S.id]!==E&&(l(S),r[S.id]=E)}function c(S){const T=n.createBuffer(),y=S.__size,w=S.usage;return n.bindBuffer(n.UNIFORM_BUFFER,T),n.bufferData(n.UNIFORM_BUFFER,y,w),n.bindBuffer(n.UNIFORM_BUFFER,null),T}function l(S){const T=s[S.id],y=S.uniforms,w=S.__cache;n.bindBuffer(n.UNIFORM_BUFFER,T);for(let E=0,_=y.length;E<_;E++){const b=y[E];if(Array.isArray(b))for(let D=0,R=b.length;D<R;D++)u(b[D],E,D,w);else u(b,E,0,w)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(S,T,y,w){if(d(S,T,y,w)===!0){const E=S.__offset,_=S.value;if(Array.isArray(_)){let b=0;for(let D=0;D<_.length;D++){const R=_[D],I=x(R,!0);h(R,S.__data,b),b+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else h(_,S.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,E,S.__data)}}function h(S,T,y){typeof S=="number"||typeof S=="boolean"?T[y]=S:S.isMatrix3?(T[y]=S.elements[0],T[y+1]=S.elements[1],T[y+2]=S.elements[2],T[y+3]=0,T[y+4]=S.elements[3],T[y+5]=S.elements[4],T[y+6]=S.elements[5],T[y+7]=0,T[y+8]=S.elements[6],T[y+9]=S.elements[7],T[y+10]=S.elements[8],T[y+11]=0):ArrayBuffer.isView(S)?T.set(S.subarray(0,T.length-y),y):S.toArray(T,y)}function d(S,T,y,w){const E=S.value,_=T+"_"+y;if(Array.isArray(E)){w[_]===void 0&&(w[_]=[]);const b=w[_];let D=!1;for(let R=0;R<E.length;R++)f(E[R],b,R)===!0&&(D=!0);return D}return f(E,w,_)}function f(S,T,y){if(T[y]===void 0)return typeof S=="number"||typeof S=="boolean"?T[y]=S:ArrayBuffer.isView(S)?T[y]=S.slice():T[y]=S.clone(),!0;{const w=T[y];if(typeof S=="number"||typeof S=="boolean"){if(w!==S)return T[y]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(w.equals(S)===!1)return w.copy(S),!0}}return!1}function g(S){const T=S.uniforms;let y=0;const w=16;for(let _=0,b=T.length;_<b;_++){const D=Array.isArray(T[_])?T[_]:[T[_]];for(let R=0,I=D.length;R<I;R++){const O=D[R],$=Array.isArray(O.value)?O.value:[O.value],P=Array.isArray(T[_])||Array.isArray(O.value);let F=y;for(let U=0,Q=$.length;U<Q;U++){const H=$[U],j=x(H,P),J=y%w,de=J%j.boundary,Ee=J+de;y+=de,Ee!==0&&w-Ee<j.storage&&(y+=w-Ee),U===0&&(F=y),y+=j.storage}const W=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new W((y-F)/Float32Array.BYTES_PER_ELEMENT),O.__offset=F}}const E=y%w;return E>0&&(y+=w-E),S.__size=y,S.__cache={},this}function x(S,T){const y={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(y.boundary=4,y.storage=4):S.isVector2?(y.boundary=8,y.storage=8):S.isVector3||S.isColor?(y.boundary=16,y.storage=12):S.isVector4?(y.boundary=16,y.storage=16):S.isMatrix3?(y.boundary=16,y.storage=48):S.isMatrix4?(y.boundary=16,y.storage=64):S.isTexture?De("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(y.boundary=16,y.storage=S.byteLength):De("WebGLRenderer: Unsupported uniform value type.",S),T===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function p(S){const T=S.target;T.removeEventListener("dispose",p),n.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function m(){for(const S in s)n.deleteBuffer(s[S]);s={},r={}}return{bind:a,update:o,dispose:m}}const Hb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Tn=null;function Vb(){return Tn===null&&(Tn=new Fv(Hb,16,16,Ri,Nn),Tn.name="DFG_LUT",Tn.minFilter=jt,Tn.magFilter=jt,Tn.wrapS=Vn,Tn.wrapT=Vn,Tn.generateMipmaps=!1,Tn.needsUpdate=!0),Tn}class Wb{constructor(e={}){const{canvas:t=Y_(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:f=an}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=a;const x=f,p=new Set([pc,fc,hc]),m=new Set([an,Dn,Fs,is,uc,dc]),S=new Uint32Array(4),T=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]};let w=null,E=null;const _=[],b=[];let D=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Wn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const R=this;let I=!1,O=null,$=null,P=null,F=null;this._outputColorSpace=sn;let W=0,U=0,Q=null,H=-1,j=null;const J=new Tt,de=new Tt;let Ee=null;const X=new $e(0);let ae=0,xe=t.width,Ce=t.height,ge=1,Ne=null,xt=null;const Pe=new Tt(0,0,xe,Ce),je=new Tt(0,0,xe,Ce);let tt=!1;const Ve=new ks,Dt=new Mc;let Et=!1,Jt=!1;const gt=new ft,En=new z,Nt=new Tt,cn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ln=!1;function un(){return Q===null?ge:1}let N=i;function dn(M,L){return t.getContext(M,L)}let dt,ht,me,Pt,Le,Ue,A,v,k,ie,ee,oe,fe,q,Y,le,C,K,Z,ue,re,ce,Te;try{const M={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${oc}`),t.addEventListener("webglcontextlost",Re,!1),t.addEventListener("webglcontextrestored",ke,!1),t.addEventListener("webglcontextcreationerror",_e,!1),N===null){const L="webgl2";if(N=dn(L,M),N===null)throw dn(L)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ge()}catch(M){throw t.removeEventListener("webglcontextlost",Re,!1),t.removeEventListener("webglcontextrestored",ke,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),Qe("WebGLRenderer: "+M.message),M}function Ge(){dt=new ZM(N),dt.init(),re=new Nb(N,dt),ht=new OM(N,dt,e,re),me=new Ib(N,dt),ht.reversedDepthBuffer&&d&&me.buffers.depth.setReversed(!0),$=N.createFramebuffer(),P=N.createFramebuffer(),F=N.createFramebuffer(),Pt=new KM(N),Le=new vb,Ue=new Db(N,dt,me,Le,ht,re,Pt),A=new XM(R),v=new jv(N),ce=new NM(N,v),k=new qM(N,v,Pt,ce),ie=new jM(N,k,v,ce,Pt),K=new JM(N,ht,Ue),Y=new FM(Le),ee=new _b(R,A,dt,ht,ce,Y),oe=new kb(R,Le),fe=new xb,q=new Tb(dt),C=new DM(R,A,me,ie,g,c),le=new Lb(R,ie,ht),Te=new Gb(N,Pt,ht,me),Z=new UM(N,dt,Pt),ue=new YM(N,dt,Pt),Pt.programs=ee.programs,R.capabilities=ht,R.extensions=dt,R.properties=Le,R.renderLists=fe,R.shadowMap=le,R.state=me,R.info=Pt}x!==an&&(D=new ey(x,t.width,t.height,o,s,r));const se=new zb(R,N);this.xr=se,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){const M=dt.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){const M=dt.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return ge},this.setPixelRatio=function(M){M!==void 0&&(ge=M,this.setSize(xe,Ce,!1))},this.getSize=function(M){return M.set(xe,Ce)},this.setSize=function(M,L,V=!0){if(se.isPresenting){De("WebGLRenderer: Can't change size while VR device is presenting.");return}xe=M,Ce=L,t.width=Math.floor(M*ge),t.height=Math.floor(L*ge),V===!0&&(t.style.width=M+"px",t.style.height=L+"px"),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,M,L)},this.getDrawingBufferSize=function(M){return M.set(xe*ge,Ce*ge).floor()},this.setDrawingBufferSize=function(M,L,V){xe=M,Ce=L,ge=V,t.width=Math.floor(M*V),t.height=Math.floor(L*V),this.setViewport(0,0,M,L)},this.setEffects=function(M){if(x===an){Qe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let L=0;L<M.length;L++)if(M[L].isOutputPass===!0){De("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(J)},this.getViewport=function(M){return M.copy(Pe)},this.setViewport=function(M,L,V,B){M.isVector4?Pe.set(M.x,M.y,M.z,M.w):Pe.set(M,L,V,B),me.viewport(J.copy(Pe).multiplyScalar(un()).round())},this.getScissor=function(M){return M.copy(je)},this.setScissor=function(M,L,V,B){M.isVector4?je.set(M.x,M.y,M.z,M.w):je.set(M,L,V,B),me.scissor(de.copy(je).multiplyScalar(un()).round())},this.getScissorTest=function(){return tt},this.setScissorTest=function(M){me.setScissorTest(tt=M)},this.setOpaqueSort=function(M){Ne=M},this.setTransparentSort=function(M){xt=M},this.getClearColor=function(M){return M.copy(C.getClearColor())},this.setClearColor=function(){C.setClearColor(...arguments)},this.getClearAlpha=function(){return C.getClearAlpha()},this.setClearAlpha=function(){C.setClearAlpha(...arguments)},this.clear=function(M=!0,L=!0,V=!0){let B=0;if(M){let G=!1;if(Q!==null){const pe=Q.texture.format;G=p.has(pe)}if(G){const pe=Q.texture.type,Me=m.has(pe),he=C.getClearColor(),Se=C.getClearAlpha(),we=he.r,Oe=he.g,Xe=he.b;Me?(S[0]=we,S[1]=Oe,S[2]=Xe,S[3]=Se,N.clearBufferuiv(N.COLOR,0,S)):(T[0]=we,T[1]=Oe,T[2]=Xe,T[3]=Se,N.clearBufferiv(N.COLOR,0,T))}else B|=N.COLOR_BUFFER_BIT}L&&(B|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),V&&(B|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B!==0&&N.clear(B)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),O=M},this.dispose=function(){t.removeEventListener("webglcontextlost",Re,!1),t.removeEventListener("webglcontextrestored",ke,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),C.dispose(),fe.dispose(),q.dispose(),Ue.dispose(),Le.dispose(),A.dispose(),ie.dispose(),k.dispose(),ce.dispose(),Te.dispose(),ee.dispose(),se.dispose(),se.removeEventListener("sessionstart",Ac),se.removeEventListener("sessionend",Rc),gi.stop()};function Re(M){M.preventDefault(),$r("WebGLRenderer: Context Lost."),I=!0}function ke(){$r("WebGLRenderer: Context Restored."),I=!1;const M=Pt.autoReset,L=le.enabled,V=le.autoUpdate,B=le.needsUpdate,G=le.type;Ge(),Pt.autoReset=M,le.enabled=L,le.autoUpdate=V,le.needsUpdate=B,le.type=G}function _e(M){Qe("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function st(M){const L=M.target;L.removeEventListener("dispose",st),Ut(L)}function Ut(M){qn(M),Le.remove(M)}function qn(M){const L=Le.get(M).programs;L!==void 0&&(L.forEach(function(V){ee.releaseProgram(V)}),M.isShaderMaterial&&ee.releaseShaderCache(M))}this.renderBufferDirect=function(M,L,V,B,G,pe){L===null&&(L=cn);const Me=G.isMesh&&G.matrixWorld.determinantAffine()<0,he=Eh(M,L,V,B,G);me.setMaterial(B,Me);let Se=V.index,we=1;if(B.wireframe===!0){if(Se=k.getWireframeAttribute(V),Se===void 0)return;we=2}const Oe=V.drawRange,Xe=V.attributes.position;let ye=Oe.start*we,Ze=(Oe.start+Oe.count)*we;pe!==null&&(ye=Math.max(ye,pe.start*we),Ze=Math.min(Ze,(pe.start+pe.count)*we)),Se!==null?(ye=Math.max(ye,0),Ze=Math.min(Ze,Se.count)):Xe!=null&&(ye=Math.max(ye,0),Ze=Math.min(Ze,Xe.count));const At=Ze-ye;if(At<0||At===1/0)return;ce.setup(G,B,he,V,Se);let lt,ct=Z;if(Se!==null&&(lt=v.get(Se),ct=ue,ct.setIndex(lt)),G.isMesh)B.wireframe===!0?(me.setLineWidth(B.wireframeLinewidth*un()),ct.setMode(N.LINES)):ct.setMode(N.TRIANGLES);else if(G.isLine){let Ht=B.linewidth;Ht===void 0&&(Ht=1),me.setLineWidth(Ht*un()),G.isLineSegments?ct.setMode(N.LINES):G.isLineLoop?ct.setMode(N.LINE_LOOP):ct.setMode(N.LINE_STRIP)}else G.isPoints?ct.setMode(N.POINTS):G.isSprite&&ct.setMode(N.TRIANGLES);if(G.isBatchedMesh)if(dt.get("WEBGL_multi_draw"))ct.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{const Ht=G._multiDrawStarts,be=G._multiDrawCounts,Zt=G._multiDrawCount,et=Se?v.get(Se).bytesPerElement:1,_i=Le.get(B).currentProgram.getUniforms();for(let Vt=0;Vt<Zt;Vt++)_i.setValue(N,"_gl_DrawID",Vt),ct.render(Ht[Vt]/et,be[Vt])}else if(G.isInstancedMesh)ct.renderInstances(ye,At,G.count);else if(V.isInstancedBufferGeometry){const Ht=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,be=Math.min(V.instanceCount,Ht);ct.renderInstances(ye,At,be)}else ct.render(ye,At)};function Tc(M,L,V,B){O!==null&&M.isNodeMaterial&&O.setObject(B,M),Et===!0&&Y.setState(M,V,!1),M.transparent===!0&&M.side===Gn&&M.forceSinglePass===!1?(M.side=Qt,M.needsUpdate=!0,hs(M,L,B),M.side=Ai,M.needsUpdate=!0,hs(M,L,B),M.side=Gn):hs(M,L,B)}this.compile=function(M,L,V=null){V===null&&(V=M),O!==null&&O.renderStart(M,L,V),E=q.get(V),E.init(L),b.push(E),V.traverseVisible(function(G){G.isLight&&G.layers.test(L.layers)&&(E.pushLight(G),G.castShadow&&E.pushShadow(G))}),M!==V&&M.traverseVisible(function(G){G.isLight&&G.layers.test(L.layers)&&(E.pushLight(G),G.castShadow&&E.pushShadow(G))}),E.setupLights(),O!==null&&O.updateLights(E.state.lightsArray),Jt=this.localClippingEnabled,Et=Y.init(this.clippingPlanes,Jt),Et===!0&&Y.setGlobalState(this.clippingPlanes,L),O!==null&&le.render(E.state.shadowsArray,V,L);const B=new Set;return M.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;const pe=G.material;if(pe)if(Array.isArray(pe))for(let Me=0;Me<pe.length;Me++){const he=pe[Me];Tc(he,V,L,G),B.add(he)}else Tc(pe,V,L,G),B.add(pe)}),E=b.pop(),O!==null&&O.renderEnd(),B},this.compileAsync=function(M,L,V=null){const B=this.compile(M,L,V);return new Promise(G=>{function pe(){if(B.forEach(function(Me){const Se=Le.get(Me).currentProgram;(Se===void 0||Se.isReady())&&B.delete(Me)}),B.size===0){G(M);return}setTimeout(pe,10)}dt.get("KHR_parallel_shader_compile")!==null?pe():setTimeout(pe,10)})};let sa=null;function yh(M){sa&&sa(M)}function Ac(){gi.stop()}function Rc(){gi.start()}const gi=new lh;gi.setAnimationLoop(yh),typeof self<"u"&&gi.setContext(self),this.setAnimationLoop=function(M){sa=M,se.setAnimationLoop(M),M===null?gi.stop():gi.start()},se.addEventListener("sessionstart",Ac),se.addEventListener("sessionend",Rc),this.render=function(M,L){if(L!==void 0&&L.isCamera!==!0){Qe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;O!==null&&O.renderStart(M,L);const V=se.enabled===!0&&se.isPresenting===!0,B=D!==null&&(Q===null||V)&&D.begin(R,Q);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),L.parent===null&&L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),se.enabled===!0&&se.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(se.cameraAutoUpdate===!0&&se.updateCamera(L),L=se.getCamera()),M.isScene===!0&&M.onBeforeRender(R,M,L,Q),E=q.get(M,b.length),E.init(L),E.state.textureUnits=Ue.getTextureUnits(),b.push(E),gt.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),L.isArrayCamera?Dt.setFromArrayCamera(L):Ve.setFromProjectionMatrix(gt,yn,L.reversedDepth),Jt=this.localClippingEnabled,Et=Y.init(this.clippingPlanes,Jt),w=fe.get(M,_.length),w.init(),_.push(w),this.info.render.frame++,se.enabled===!0&&se.isPresenting===!0){const Me=R.xr.getDepthSensingMesh();Me!==null&&ra(Me,L,-1/0,R.sortObjects)}ra(M,L,0,R.sortObjects),w.finish(),O!==null&&O.updateLights(E.state.lightsArray),R.sortObjects===!0&&w.sort(Ne,xt),ln=se.enabled===!1||se.isPresenting===!1||se.hasDepthSensing()===!1,ln&&C.addToRenderList(w,M),this.info.autoReset===!0&&this.info.reset(),Et===!0&&Y.beginShadows();const G=E.state.shadowsArray;if(le.render(G,M,L),Et===!0&&Y.endShadows(),(B&&D.hasRenderPass())===!1){const Me=w.opaque,he=w.transmissive;if(E.setupLights(),L.isArrayCamera){const Se=L.cameras;if(he.length>0)for(let we=0,Oe=Se.length;we<Oe;we++){const Xe=Se[we];Pc(Me,he,M,Xe)}ln&&C.render(M);for(let we=0,Oe=Se.length;we<Oe;we++){const Xe=Se[we];Cc(w,M,Xe,Xe.viewport)}}else he.length>0&&Pc(Me,he,M,L),ln&&C.render(M),Cc(w,M,L)}Q!==null&&U===0&&(Ue.updateMultisampleRenderTarget(Q),Ue.updateRenderTargetMipmap(Q)),B&&D.end(R),M.isScene===!0&&M.onAfterRender(R,M,L),ce.resetDefaultState(),H=-1,j=null,b.pop(),b.length>0?(E=b[b.length-1],Ue.setTextureUnits(E.state.textureUnits),Et===!0&&Y.setGlobalState(R.clippingPlanes,E.state.camera)):E=null,_.pop(),_.length>0?w=_[_.length-1]:w=null,O!==null&&O.renderEnd()};function ra(M,L,V,B){if(M.visible===!1)return;if(M.layers.test(L.layers)){if(M.isGroup)V=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(L);else if(M.isLight)E.pushLight(M),M.castShadow&&E.pushShadow(M);else if(M.isSprite){const Me=L.isArrayCamera?Dt:Ve;if(!M.frustumCulled||M.intersectsFrustum(Me)){B&&Nt.setFromMatrixPosition(M.matrixWorld).applyMatrix4(gt);const he=ie.update(M),Se=M.material;Se.visible&&w.push(M,he,Se,V,Nt.z,null,L)}}else if(M.isMesh||M.isLine||M.isPoints){const Me=L.isArrayCamera?Dt:Ve;if(!M.frustumCulled||M.intersectsFrustum(Me)){const he=ie.update(M),Se=M.material;if(B&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),Nt.copy(M.boundingSphere.center)):(he.boundingSphere===null&&he.computeBoundingSphere(),Nt.copy(he.boundingSphere.center)),Nt.applyMatrix4(M.matrixWorld).applyMatrix4(gt)),Array.isArray(Se)){const we=he.groups;for(let Oe=0,Xe=we.length;Oe<Xe;Oe++){const ye=we[Oe],Ze=Se[ye.materialIndex];Ze&&Ze.visible&&w.push(M,he,Ze,V,Nt.z,ye,L)}}else Se.visible&&w.push(M,he,Se,V,Nt.z,null,L)}}}const pe=M.children;for(let Me=0,he=pe.length;Me<he;Me++)ra(pe[Me],L,V,B)}function Cc(M,L,V,B){const{opaque:G,transmissive:pe,transparent:Me}=M;E.setupLightsView(V),Et===!0&&Y.setGlobalState(R.clippingPlanes,V),B&&me.viewport(J.copy(B)),G.length>0&&Vs(G,L,V),pe.length>0&&Vs(pe,L,V),Me.length>0&&Vs(Me,L,V),me.buffers.depth.setTest(!0),me.buffers.depth.setMask(!0),me.buffers.color.setMask(!0),me.setPolygonOffset(!1)}function Pc(M,L,V,B){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[B.id]===void 0){const ye=dt.has("EXT_color_buffer_half_float")||dt.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[B.id]=new Ln(1,1,{generateMipmaps:!0,type:ye?Nn:an,minFilter:ri,samples:Math.max(4,ht.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ye.workingColorSpace})}const pe=E.state.transmissionRenderTarget[B.id],Me=B.viewport||J;pe.setSize(Me.z*R.transmissionResolutionScale,Me.w*R.transmissionResolutionScale);const he=R.getRenderTarget(),Se=R.getActiveCubeFace(),we=R.getActiveMipmapLevel();R.setRenderTarget(pe),R.getClearColor(X),ae=R.getClearAlpha(),ae<1&&R.setClearColor(16777215,.5),R.clear(),ln&&C.render(V);const Oe=R.toneMapping;R.toneMapping=Wn;const Xe=B.viewport;if(B.viewport!==void 0&&(B.viewport=void 0),E.setupLightsView(B),Et===!0&&Y.setGlobalState(R.clippingPlanes,B),Vs(M,V,B),Ue.updateMultisampleRenderTarget(pe),Ue.updateRenderTargetMipmap(pe),dt.has("WEBGL_multisampled_render_to_texture")===!1){let ye=!1;for(let Ze=0,At=L.length;Ze<At;Ze++){const lt=L[Ze],{object:ct,geometry:Ht,material:be,group:Zt}=lt;if(be.side===Gn&&ct.layers.test(B.layers)){const et=be.side;be.side=Qt,be.needsUpdate=!0,Lc(ct,V,B,Ht,be,Zt),be.side=et,be.needsUpdate=!0,ye=!0}}ye===!0&&(Ue.updateMultisampleRenderTarget(pe),Ue.updateRenderTargetMipmap(pe))}R.setRenderTarget(he,Se,we),R.setClearColor(X,ae),Xe!==void 0&&(B.viewport=Xe),R.toneMapping=Oe}function Vs(M,L,V){const B=L.isScene===!0?L.overrideMaterial:null;for(let G=0,pe=M.length;G<pe;G++){const Me=M[G],{object:he,geometry:Se,group:we}=Me;let Oe=Me.material;Oe.allowOverride===!0&&B!==null&&(Oe=B),he.layers.test(V.layers)&&Lc(he,L,V,Se,Oe,we)}}function Lc(M,L,V,B,G,pe){O!==null&&G.isNodeMaterial&&O.setObject(M,G),M.onBeforeRender(R,L,V,B,G,pe),M.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),G.onBeforeRender(R,L,V,B,M,pe),G.transparent===!0&&G.side===Gn&&G.forceSinglePass===!1?(G.side=Qt,G.needsUpdate=!0,R.renderBufferDirect(V,L,B,G,M,pe),G.side=Ai,G.needsUpdate=!0,R.renderBufferDirect(V,L,B,G,M,pe),G.side=Gn):R.renderBufferDirect(V,L,B,G,M,pe),M.onAfterRender(R,L,V,B,G,pe)}function Ic(M){let L=0;for(const V of M)V.texture!==null&&L++;return L}function hs(M,L,V){L.isScene!==!0&&(L=cn);const B=Le.get(M),G=E.state.lights,pe=E.state.shadowsArray,Me=G.state.version,he=ee.getParameters(M,G.state,pe,L,V,E.state.lightProbeGridArray),Se=ee.getProgramCacheKey(he);let we=B.programs;B.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?L.environment:null,B.fog=L.fog;const Oe=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;B.envMap=A.get(M.envMap||B.environment,Oe),B.envMapRotation=B.environment!==null&&M.envMap===null?L.environmentRotation:M.envMapRotation,we===void 0&&(M.addEventListener("dispose",st),we=new Map,B.programs=we,B.programVariants=new Map);let Xe=we.get(Se);if(Xe!==void 0){if(B.currentProgram===Xe&&B.lightsStateVersion===Me)return Nc(M,he),Xe}else he.uniforms=ee.getUniforms(M),O!==null&&M.isNodeMaterial&&O.build(M,V,he),M.onBeforeCompile(he,R),Xe=ee.acquireProgram(he,Se),we.set(Se,Xe),B.uniforms=he.uniforms;const ye=B.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(ye.clippingPlanes=Y.uniform),Nc(M,he),B.needsLights=Th(M),B.lightsStateVersion=Me,B.needsLights&&(ye.ambientLightColor.value=G.state.ambient,ye.lightProbe.value=G.state.probe,ye.sunLights.value=G.state.sun,ye.sunLightShadows.value=G.state.sunShadow,ye.directionalLights.value=G.state.directional,ye.directionalLightShadows.value=G.state.directionalShadow,ye.spotLights.value=G.state.spot,ye.spotLightShadows.value=G.state.spotShadow,ye.rectAreaLights.value=G.state.rectArea,ye.ltc_1.value=G.state.rectAreaLTC1,ye.ltc_2.value=G.state.rectAreaLTC2,ye.pointLights.value=G.state.point,ye.pointLightShadows.value=G.state.pointShadow,ye.hemisphereLights.value=G.state.hemi,ye.sunShadowMatrix.value=G.state.sunShadowMatrix,ye.sunShadowCascade.value=G.state.sunShadowCascade,ye.directionalShadowMatrix.value=G.state.directionalShadowMatrix,ye.spotLightMatrix.value=G.state.spotLightMatrix,ye.spotLightMap.value=G.state.spotLightMap,ye.pointShadowMatrix.value=G.state.pointShadowMatrix),B.numLightProbeGrids=Ic(E.state.lightProbeGridArray),B.currentProgram=Xe,B.uniformsList=null,Xe}function bh(M,L,V,B,G){const pe=Le.get(M),Me=pe.currentProgram.id+","+B+","+G;let he=pe.programVariants.get(Me);return he===void 0?(he=hs(M,L,V),pe.programVariants.set(Me,he)):(pe.currentProgram=he,pe.uniformsList=null,pe.outputColorSpace=B,pe.toneMapping=G),he}function Dc(M){if(M.uniformsList===null){const L=M.currentProgram.getUniforms();M.uniformsList=Ir.seqWithValue(L.seq,M.uniforms)}return M.uniformsList}function Nc(M,L){const V=Le.get(M);V.outputColorSpace=L.outputColorSpace,V.batching=L.batching,V.batchingColor=L.batchingColor,V.instancing=L.instancing,V.instancingColor=L.instancingColor,V.instancingMorph=L.instancingMorph,V.skinning=L.skinning,V.morphTargets=L.morphTargets,V.morphNormals=L.morphNormals,V.morphColors=L.morphColors,V.morphTargetsCount=L.morphTargetsCount,V.numClippingPlanes=L.numClippingPlanes,V.numIntersection=L.numClipIntersection,V.vertexAlphas=L.vertexAlphas,V.vertexTangents=L.vertexTangents,V.toneMapping=L.toneMapping}function Eh(M,L,V,B,G){L.isScene!==!0&&(L=cn),Ue.resetTextureUnits();const pe=L.fog,Me=B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial?L.environment:null,he=Q===null?R.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:Ye.workingColorSpace,Se=B.isMeshStandardMaterial||B.isMeshLambertMaterial&&!B.envMap||B.isMeshPhongMaterial&&!B.envMap,we=A.get(B.envMap||Me,Se),Oe=B.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,Xe=!!V.attributes.tangent&&(!!B.normalMap||B.anisotropy>0),ye=!!V.morphAttributes.position,Ze=!!V.morphAttributes.normal,At=!!V.morphAttributes.color;let lt=Wn;B.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(lt=R.toneMapping);const ct=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,Ht=ct!==void 0?ct.length:0,be=Le.get(B),Zt=E.state.lights;if(Et===!0&&(Jt===!0||M!==j)){const _t=M===j&&B.id===H;Y.setState(B,M,_t)}let et=!1,_i=!1;B.version===be.__version?be.needsLights&&be.lightsStateVersion!==Zt.state.version||G.isBatchedMesh&&be.batching===!1||!G.isBatchedMesh&&be.batching===!0||G.isBatchedMesh&&be.batchingColor===!0&&G._colorsTexture===null||G.isBatchedMesh&&be.batchingColor===!1&&G._colorsTexture!==null||G.isInstancedMesh&&be.instancing===!1||!G.isInstancedMesh&&be.instancing===!0||G.isSkinnedMesh&&be.skinning===!1||!G.isSkinnedMesh&&be.skinning===!0||G.isInstancedMesh&&be.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&be.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&be.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&be.instancingMorph===!1&&G.morphTexture!==null||be.envMap!==we||B.fog===!0&&be.fog!==pe||be.numClippingPlanes!==void 0&&(be.numClippingPlanes!==Y.numPlanes||be.numIntersection!==Y.numIntersection)||be.vertexAlphas!==Oe||be.vertexTangents!==Xe||be.morphTargets!==ye||be.morphNormals!==Ze||be.morphColors!==At||be.morphTargetsCount!==Ht||be.numLightProbeGrids!==Ic(E.state.lightProbeGridArray)?et=!0:(be.outputColorSpace!==he||be.toneMapping!==lt)&&(_i=!0):(et=!0,be.__version=B.version);let Vt=be.currentProgram;(et===!0||_i===!0)&&(Vt=_i===!0?bh(B,L,G,he,lt):hs(B,L,G),O&&B.isNodeMaterial&&O.onUpdateProgram(B,Vt,be));let Ws=!1,Yn=!1,vi=!1;const Ke=Vt.getUniforms(),kt=be.uniforms;if(me.useProgram(Vt.program)&&(Ws=!0,Yn=!0,vi=!0),B.id!==H&&(H=B.id,Yn=!0),Ws||j!==M){me.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),Ke.setValue(N,"projectionMatrix",M.projectionMatrix),Ke.setValue(N,"viewMatrix",M.matrixWorldInverse);const Ot=Ke.map.cameraPosition;Ot!==void 0&&Ot.setValue(N,En.setFromMatrixPosition(M.matrixWorld)),ht.logarithmicDepthBuffer&&Ke.setValue(N,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(B.isMeshPhongMaterial||B.isMeshToonMaterial||B.isMeshLambertMaterial||B.isMeshBasicMaterial||B.isMeshStandardMaterial||B.isShaderMaterial)&&Ke.setValue(N,"isOrthographic",M.isOrthographicCamera===!0),j!==M&&(j=M,Yn=!0,vi=!0)}if(be.needsLights&&(Zt.state.sunShadowMap.length>0&&Ke.setValue(N,"sunShadowMap",Zt.state.sunShadowMap,Ue),Zt.state.directionalShadowMap.length>0&&Ke.setValue(N,"directionalShadowMap",Zt.state.directionalShadowMap,Ue),Zt.state.spotShadowMap.length>0&&Ke.setValue(N,"spotShadowMap",Zt.state.spotShadowMap,Ue),Zt.state.pointShadowMap.length>0&&Ke.setValue(N,"pointShadowMap",Zt.state.pointShadowMap,Ue)),G.isSkinnedMesh){Ke.setOptional(N,G,"bindMatrix"),Ke.setOptional(N,G,"bindMatrixInverse");const _t=G.skeleton;_t&&(_t.boneTexture===null&&_t.computeBoneTexture(),Ke.setValue(N,"boneTexture",_t.boneTexture,Ue))}G.isBatchedMesh&&(Ke.setOptional(N,G,"batchingTexture"),Ke.setValue(N,"batchingTexture",G._matricesTexture,Ue),Ke.setOptional(N,G,"batchingIdTexture"),Ke.setValue(N,"batchingIdTexture",G._indirectTexture,Ue),Ke.setOptional(N,G,"batchingColorTexture"),G._colorsTexture!==null&&Ke.setValue(N,"batchingColorTexture",G._colorsTexture,Ue));const mn=V.morphAttributes;if((mn.position!==void 0||mn.normal!==void 0||mn.color!==void 0)&&K.update(G,V,Vt),(Yn||be.receiveShadow!==G.receiveShadow)&&(be.receiveShadow=G.receiveShadow,Ke.setValue(N,"receiveShadow",G.receiveShadow)),(B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial)&&B.envMap===null&&L.environment!==null&&(kt.envMapIntensity.value=L.environmentIntensity),kt.dfgLUT!==void 0&&(kt.dfgLUT.value=Vb()),Yn){if(Ke.setValue(N,"toneMappingExposure",R.toneMappingExposure),be.needsLights&&wh(kt,vi),pe&&B.fog===!0&&oe.refreshFogUniforms(kt,pe),oe.refreshMaterialUniforms(kt,B,ge,Ce,E.state.transmissionRenderTarget[M.id]),be.needsLights&&be.numLightProbeGrids>0){const _t=y;let Ot=0;for(const Un of E.state.lightProbeGridArray)Un.texture!==null&&(_t.textures[Ot]=Un.texture,_t.min[Ot]=Un.boundingBox.min,_t.max[Ot]=Un.boundingBox.max,_t.resolution[Ot]=Un.resolution,Ot++);for(const Un in _t)_t[Un].length=Ot;kt.probesSH.value=_t.textures,kt.probesMin.value=_t.min,kt.probesMax.value=_t.max,kt.probesResolution.value=_t.resolution}Ir.upload(N,Dc(be),kt,Ue)}if(B.isShaderMaterial&&B.uniformsNeedUpdate===!0&&(Ir.upload(N,Dc(be),kt,Ue),B.uniformsNeedUpdate=!1),B.isSpriteMaterial&&Ke.setValue(N,"center",G.center),Ke.setValue(N,"modelViewMatrix",G.modelViewMatrix),Ke.setValue(N,"normalMatrix",G.normalMatrix),Ke.setValue(N,"modelMatrix",G.matrixWorld),B.uniformsGroups!==void 0){const _t=B.uniformsGroups;for(let Ot=0,Un=_t.length;Ot<Un;Ot++){const Oc=_t[Ot];Te.update(Oc,Vt),Te.bind(Oc,Vt)}}return Vt}function wh(M,L){M.ambientLightColor.needsUpdate=L,M.lightProbe.needsUpdate=L,M.sunLights.needsUpdate=L,M.sunLightShadows.needsUpdate=L,M.directionalLights.needsUpdate=L,M.directionalLightShadows.needsUpdate=L,M.pointLights.needsUpdate=L,M.pointLightShadows.needsUpdate=L,M.spotLights.needsUpdate=L,M.spotLightShadows.needsUpdate=L,M.rectAreaLights.needsUpdate=L,M.hemisphereLights.needsUpdate=L}function Th(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return Q},this.setRenderTargetTextures=function(M,L,V){const B=Le.get(M);B.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,B.__autoAllocateDepthBuffer===!1&&(B.__useRenderToTexture=!1),Le.get(M.texture).__webglTexture=L,Le.get(M.depthTexture).__webglTexture=B.__autoAllocateDepthBuffer?void 0:V,B.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,L){const V=Le.get(M);V.__webglFramebuffer=L,V.__useDefaultFramebuffer=L===void 0},this.setRenderTarget=function(M,L=0,V=0){Q=M,W=L,U=V;let B=null,G=!1,pe=!1;if(M){const he=Le.get(M);if(he.__useDefaultFramebuffer!==void 0){me.bindFramebuffer(N.FRAMEBUFFER,he.__webglFramebuffer),J.copy(M.viewport),de.copy(M.scissor),Ee=M.scissorTest,me.viewport(J),me.scissor(de),me.setScissorTest(Ee),H=-1;return}else if(he.__webglFramebuffer===void 0)Ue.setupRenderTarget(M);else if(he.__hasExternalTextures)Ue.rebindTextures(M,Le.get(M.texture).__webglTexture,Le.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){const Oe=M.depthTexture;if(he.__boundDepthTexture!==Oe){if(Oe!==null&&Le.has(Oe)&&(M.width!==Oe.image.width||M.height!==Oe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ue.setupDepthRenderbuffer(M)}}const Se=M.texture;(Se.isData3DTexture||Se.isDataArrayTexture||Se.isCompressedArrayTexture)&&(pe=!0);const we=Le.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(we[L])?B=we[L][V]:B=we[L],G=!0):M.samples>0&&Ue.useMultisampledRTT(M)===!1?B=Le.get(M).__webglMultisampledFramebuffer:Array.isArray(we)?B=we[V]:B=we,J.copy(M.viewport),de.copy(M.scissor),Ee=M.scissorTest}else J.copy(Pe).multiplyScalar(ge).floor(),de.copy(je).multiplyScalar(ge).floor(),Ee=tt;if(V!==0&&(B=$),me.bindFramebuffer(N.FRAMEBUFFER,B)&&me.drawBuffers(M,B),me.viewport(J),me.scissor(de),me.setScissorTest(Ee),G){const he=Le.get(M.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+L,he.__webglTexture,V)}else if(pe){const he=L;for(let Se=0;Se<M.textures.length;Se++){const we=Le.get(M.textures[Se]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+Se,we.__webglTexture,V,he)}}else if(M!==null&&V!==0){const he=Le.get(M.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,he.__webglTexture,V)}H=-1};function Uc(M){const L=Le.get(M);return(L.__readFormat!==M.format||L.__readType!==M.type)&&(L.__readFormat=M.format,L.__readType=M.type,L.__formatReadable=ht.textureFormatReadable(M.format),L.__typeReadable=ht.textureTypeReadable(M.type)),L}this.readRenderTargetPixels=function(M,L,V,B,G,pe,Me,he=0){if(!(M&&M.isWebGLRenderTarget)){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Se=Le.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Me!==void 0&&(Se=Se[Me],Array.isArray(Se)&&(Se=Se[0])),Se){me.bindFramebuffer(N.FRAMEBUFFER,Se);try{const we=M.textures[he],Oe=we.format,Xe=we.type;M.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+he);const ye=Uc(we);if(ye.__formatReadable===!1){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ye.__typeReadable===!1){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}L>=0&&L<=M.width-B&&V>=0&&V<=M.height-G&&N.readPixels(L,V,B,G,re.convert(Oe),re.convert(Xe),pe)}finally{const we=Q!==null?Le.get(Q).__webglFramebuffer:null;me.bindFramebuffer(N.FRAMEBUFFER,we)}}},this.readRenderTargetPixelsAsync=async function(M,L,V,B,G,pe,Me,he=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Se=Le.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Me!==void 0&&(Se=Se[Me],Array.isArray(Se)&&(Se=Se[0])),Se)if(L>=0&&L<=M.width-B&&V>=0&&V<=M.height-G){me.bindFramebuffer(N.FRAMEBUFFER,Se);const we=M.textures[he],Oe=we.format,Xe=we.type;M.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+he);const ye=Uc(we);if(ye.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ye.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Ze=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,Ze),N.bufferData(N.PIXEL_PACK_BUFFER,pe.byteLength,N.STREAM_READ),N.readPixels(L,V,B,G,re.convert(Oe),re.convert(Xe),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null);const At=Q!==null?Le.get(Q).__webglFramebuffer:null;me.bindFramebuffer(N.FRAMEBUFFER,At);const lt=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await K_(N,lt,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,Ze),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,pe),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(Ze),N.deleteSync(lt),pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,L=null,V=0){const B=Math.pow(2,-V),G=Math.floor(M.image.width*B),pe=Math.floor(M.image.height*B),Me=L!==null?L.x:0,he=L!==null?L.y:0;Ue.setTexture2D(M,0),N.copyTexSubImage2D(N.TEXTURE_2D,V,0,0,Me,he,G,pe),me.unbindTexture()},this.copyTextureToTexture=function(M,L,V=null,B=null,G=0,pe=0){let Me,he,Se,we,Oe,Xe,ye,Ze,At;const lt=M.isCompressedTexture?M.mipmaps[pe]:M.image;if(V!==null)Me=V.max.x-V.min.x,he=V.max.y-V.min.y,Se=V.isBox3?V.max.z-V.min.z:1,we=V.min.x,Oe=V.min.y,Xe=V.isBox3?V.min.z:0;else{const Ke=Math.pow(2,-G);Me=Math.floor(lt.width*Ke),he=Math.floor(lt.height*Ke),M.isDataArrayTexture?Se=lt.depth:M.isData3DTexture?Se=Math.floor(lt.depth*Ke):Se=1,we=0,Oe=0,Xe=0}B!==null?(ye=B.x,Ze=B.y,At=B.z):(ye=0,Ze=0,At=0);const ct=re.convert(L.format),Ht=re.convert(L.type);let be;L.isData3DTexture?(Ue.setTexture3D(L,0),be=N.TEXTURE_3D):L.isDataArrayTexture||L.isCompressedArrayTexture?(Ue.setTexture2DArray(L,0),be=N.TEXTURE_2D_ARRAY):(Ue.setTexture2D(L,0),be=N.TEXTURE_2D),me.activeTexture(N.TEXTURE0),me.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,L.flipY),me.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),me.pixelStorei(N.UNPACK_ALIGNMENT,L.unpackAlignment);const Zt=me.getParameter(N.UNPACK_ROW_LENGTH),et=me.getParameter(N.UNPACK_IMAGE_HEIGHT),_i=me.getParameter(N.UNPACK_SKIP_PIXELS),Vt=me.getParameter(N.UNPACK_SKIP_ROWS),Ws=me.getParameter(N.UNPACK_SKIP_IMAGES);me.pixelStorei(N.UNPACK_ROW_LENGTH,lt.width),me.pixelStorei(N.UNPACK_IMAGE_HEIGHT,lt.height),me.pixelStorei(N.UNPACK_SKIP_PIXELS,we),me.pixelStorei(N.UNPACK_SKIP_ROWS,Oe),me.pixelStorei(N.UNPACK_SKIP_IMAGES,Xe);const Yn=M.isDataArrayTexture||M.isData3DTexture,vi=L.isDataArrayTexture||L.isData3DTexture;if(M.isDepthTexture){const Ke=Le.get(M),kt=Le.get(L),mn=Le.get(Ke.__renderTarget),_t=Le.get(kt.__renderTarget);me.bindFramebuffer(N.READ_FRAMEBUFFER,mn.__webglFramebuffer),me.bindFramebuffer(N.DRAW_FRAMEBUFFER,_t.__webglFramebuffer);for(let Ot=0;Ot<Se;Ot++)Yn&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Le.get(M).__webglTexture,G,Xe+Ot),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Le.get(L).__webglTexture,pe,At+Ot)),N.blitFramebuffer(we,Oe,we+Me,Oe+he,ye,Ze,ye+Me,Ze+he,N.DEPTH_BUFFER_BIT,N.NEAREST);me.bindFramebuffer(N.READ_FRAMEBUFFER,null),me.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(G!==0||M.isRenderTargetTexture||Le.has(M)){const Ke=Le.get(M),kt=Le.get(L);me.bindFramebuffer(N.READ_FRAMEBUFFER,P),me.bindFramebuffer(N.DRAW_FRAMEBUFFER,F);for(let mn=0;mn<Se;mn++)Yn?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ke.__webglTexture,G,Xe+mn):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Ke.__webglTexture,G),vi?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,kt.__webglTexture,pe,At+mn):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,kt.__webglTexture,pe),G!==0?N.blitFramebuffer(we,Oe,we+Me,Oe+he,ye,Ze,ye+Me,Ze+he,N.COLOR_BUFFER_BIT,N.NEAREST):vi?N.copyTexSubImage3D(be,pe,ye,Ze,At+mn,we,Oe,Me,he):N.copyTexSubImage2D(be,pe,ye,Ze,we,Oe,Me,he);me.bindFramebuffer(N.READ_FRAMEBUFFER,null),me.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else vi?M.isDataTexture||M.isData3DTexture?N.texSubImage3D(be,pe,ye,Ze,At,Me,he,Se,ct,Ht,lt.data):L.isCompressedArrayTexture?N.compressedTexSubImage3D(be,pe,ye,Ze,At,Me,he,Se,ct,lt.data):N.texSubImage3D(be,pe,ye,Ze,At,Me,he,Se,ct,Ht,lt):M.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,pe,ye,Ze,Me,he,ct,Ht,lt.data):M.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,pe,ye,Ze,lt.width,lt.height,ct,lt.data):N.texSubImage2D(N.TEXTURE_2D,pe,ye,Ze,Me,he,ct,Ht,lt);me.pixelStorei(N.UNPACK_ROW_LENGTH,Zt),me.pixelStorei(N.UNPACK_IMAGE_HEIGHT,et),me.pixelStorei(N.UNPACK_SKIP_PIXELS,_i),me.pixelStorei(N.UNPACK_SKIP_ROWS,Vt),me.pixelStorei(N.UNPACK_SKIP_IMAGES,Ws),pe===0&&L.generateMipmaps===!0&&L.mipmapsAutoUpdate===!0&&N.generateMipmap(be),me.unbindTexture()},this.initRenderTarget=function(M){Le.get(M).__webglFramebuffer===void 0&&Ue.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?Ue.setTextureCube(M,0):M.isData3DTexture?Ue.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?Ue.setTexture2DArray(M,0):Ue.setTexture2D(M,0),me.unbindTexture()},this.resetState=function(){W=0,U=0,Q=null,me.reset(),ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return yn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=Ye._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ye._getUnpackColorSpace()}}const xh=90;function wi(n){return n.op==="mul"?n.value>=2:n.value>0}function Ga(n){return n.op==="mul"?`×${n.value}`:n.value>0?`+${n.value}`:n.value===0?"+0":`${n.value}`}function $b(n,e){if(n<=0)return 0;let t=n;return e.op==="mul"?t=Math.floor(n*e.value):t=n+e.value,Math.max(0,Math.min(xh,t))}function Xb(n,e,t){const i=Math.max(0,Math.min(.85,e));let s=t,r=0,a=0;for(let o=0;o<n;o++)s+=i,s>=1-1e-9?(s-=1,r++):a++;return{actualLoss:a,deflected:r,nextAccum:Math.max(0,s)}}function Zb(n,e=1){if(n.value>=n.maxValue)return{incremented:!1,flippedToPositive:!1};const t=wi(n);n.shotProgress+=e;let i=!1;for(;n.shotProgress>=n.shotsPerIncrement&&n.value<n.maxValue;)n.shotProgress-=n.shotsPerIncrement,n.op,n.value=Math.min(n.maxValue,n.value+1),i=!0;const s=wi(n);return{incremented:i,flippedToPositive:!t&&s}}function qb(n){let e=n>>>0;return()=>{e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}const Yb=["smg","bazooka","flamethrower","minigun"];function Kb(n,e,t){const i=qb(n.seed*997+(e+1)*131);if(n.id===1&&e===0)return{waveIndex:0,gates:[{id:"m1-w0-l",lane:"left",op:"add",value:5,shotsPerIncrement:3,maxValue:12,shotProgress:0,hintLabel:"PASS TO GROW!"},{id:"m1-w0-r",lane:"right",op:"add",value:-2,shotsPerIncrement:2,maxValue:10,shotProgress:0,hintLabel:"SHOOT TO FLIP!"}],enemies:[{kind:"tan_grunt",xNorm:.32,yOffset:0,hp:22},{kind:"tan_grunt",xNorm:.5,yOffset:-34,hp:22},{kind:"tan_grunt",xNorm:.68,yOffset:0,hp:22}],barrels:[{xNorm:.5,yOffset:-18,hp:18}]};const s=n.isEndless?1+e*.22:n.enemyHpScale*(1+e*.14),r=i();let a,o;if(r<.35){const g=-(2+Math.floor(i()*4)),x=3+Math.floor(i()*5),p=i()<.5;a={id:`m${n.id}-w${e}-l`,lane:"left",op:"add",value:p?g:x,shotsPerIncrement:p?2:4,maxValue:p?16:14,shotProgress:0},o={id:`m${n.id}-w${e}-r`,lane:"right",op:"add",value:p?x:g,shotsPerIncrement:p?4:2,maxValue:p?14:16,shotProgress:0}}else if(r<.72){const g=i()<.5,x=4+Math.floor(i()*6);a={id:`m${n.id}-w${e}-l`,lane:"left",op:g?"mul":"add",value:g?2:x,shotsPerIncrement:g?12:3,maxValue:g?3:18,shotProgress:0},o={id:`m${n.id}-w${e}-r`,lane:"right",op:g?"add":"mul",value:g?x:2,shotsPerIncrement:g?3:12,maxValue:g?18:3,shotProgress:0}}else a={id:`m${n.id}-w${e}-l`,lane:"left",op:"add",value:-(1+Math.floor(i()*3)),shotsPerIncrement:2,maxValue:18,shotProgress:0},o={id:`m${n.id}-w${e}-r`,lane:"right",op:"add",value:2+Math.floor(i()*3),shotsPerIncrement:3,maxValue:14,shotProgress:0};const c=wi(a)||Math.abs(a.value)*a.shotsPerIncrement<=6,l=wi(o)||Math.abs(o.value)*o.shotsPerIncrement<=6;!c&&!l&&(a.value=Math.max(3,Math.abs(a.value)));const u=Math.min(18,4+e+Math.floor(s*1.6)),h=[];for(let g=0;g<u;g++){const x=g%5,p=Math.floor(g/5),m=.18+x*.16+(i()-.5)*.05,S=-p*44-i()*14;let T="tan_grunt";const y=i();e>=2&&n.id>=2&&y>.78?T="tan_heavy":e>=1&&y>.55&&(T="tan_shield");const w=T==="tan_heavy"?70:T==="tan_shield"?48:24;h.push({kind:T,xNorm:Math.max(.14,Math.min(.86,m)),yOffset:S,hp:Math.round(w*s)})}let d;if(e===1||e>1&&e%2===1){const g=t.length>1?Yb.filter(p=>t.includes(p)||p==="smg"||p==="bazooka"):["smg","bazooka"],x=g[Math.floor(i()*g.length)]??"smg";d={xNorm:i()<.5?.26:.74,hp:Math.round(55*Math.max(1,s*.75)),weaponId:x}}const f=[];return i()<.75&&f.push({xNorm:.25+i()*.5,yOffset:-24,hp:Math.round(24*Math.max(1,s*.6))}),{waveIndex:e,gates:[a,o],enemies:h,crate:d,barrels:f}}function Mu(...n){return Jb.play(...n)}const Jb={volume:.3,sampleRate:44100,audioContext:new AudioContext,play:function(...n){return this.playSamples([this.buildSamples(...n)])},playSamples:function(n,e=1,t=1,i=0,s=!1){const r=n.length,a=n[0].length,o=this.audioContext.createBuffer(r,a,this.sampleRate),c=this.audioContext.createBufferSource();n.forEach((h,d)=>o.getChannelData(d).set(h)),c.buffer=o,c.playbackRate.value=t,c.loop=s;const l=this.audioContext.createGain();l.gain.value=this.volume*e,l.connect(this.audioContext.destination),c.gainNode=l;const u=new StereoPannerNode(this.audioContext,{pan:i});return c.connect(u).connect(l),c.start(),c},buildSamples:function(n=1,e=.05,t=220,i=0,s=0,r=.1,a=0,o=1,c=0,l=0,u=0,h=0,d=0,f=0,g=0,x=0,p=0,m=1,S=0,T=0,y=0){let w=this.sampleRate,E=Math.PI*2,_=Math.abs,b=Et=>Et<0?-1:1,D=c*=500*E/w/w,R=t*=(1+e*2*Math.random()-e)*E/w,I=0,O=0,$=0,P=1,F,W,U=0,Q=0,H=0,j,J=2,de=E*_(y)*2/w,Ee=Math.cos(de),X=Math.sin(de)/2/J,ae=1+X,xe=-2*Ee/ae,Ce=(1-X)/ae,ge=(1+b(y)*Ee)/2/ae,Ne=-(b(y)+Ee)/ae,xt=ge,Pe=0,je=0,tt=0,Ve=0;for(i=i*w||9,S*=w,s*=w,r*=w,p*=w,l*=500*E/w**3,g*=E/w,u*=E/w,h*=w,d=d*w|0,F=i+S+s+r+p|0,W=new Float32Array(F>0?F:0);Q<F;W[Q++]=H*n)++$%(x*100|0)||(H=a?a>1?a>2?a>3?a>4?U/E%1<o/2?1:-1:Math.sin(U**3):Math.max(Math.min(Math.tan(U),1),-1):1-(2*U/E%2+2)%2:1-4*_(Math.round(U/E)-U/E):Math.sin(U),H=(d?1-T+T*Math.sin(E*Q/d):1)*(a>4?H:b(H)*_(H)**o)*(Q<i?Q/i:Q<i+S?1-(Q-i)/S*(1-m):Q<i+S+s?m:Q<F-p?(F-Q-p)/r*m:0),H=p?H/2+(p>Q?0:(Q<F-p?1:(F-Q)/p)*W[Q-p|0]/2/n):H,y&&(H=Ve=xt*Pe+Ne*(Pe=je)+ge*(je=H)-Ce*tt-xe*(tt=Ve))),j=(t+=c+=l)*Math.cos(g*I++),U+=j+j*f*(Q*Q*E%2-1),P&&++P>h&&(t+=u,R+=u,P=0),d&&!(++O%d)&&(t=R,c=D,P||=1);return W},getNote:function(n=0,e=440){return e*2**(n/12)}};class jb{enabled=!0;haptics=!0;unlocked=!1;lastShotAt=0;lastStudAt=0;studCombo=0;setSettings(e,t){this.enabled=e,this.haptics=t}unlock(){if(!this.unlocked){this.unlocked=!0;try{Mu(0,0,220,.01,.01,.01)}catch{}}}vibrate(e){if(this.haptics)try{navigator.vibrate?.(e)}catch{}}play(e){if(this.enabled)try{Mu(...e)}catch{}}playShot(e){const t=performance.now(),i=e==="minigun"||e==="flamethrower"?65:95;if(!(t-this.lastShotAt<i))switch(this.lastShotAt=t,e){case"rifle":this.play([.22,.08,420,.01,.03,.05,1,1.4,-18,0,0,0,0,.4]);break;case"smg":this.play([.2,.09,580,.005,.02,.04,1,1.8,-24,0,0,0,0,.3]);break;case"bazooka":this.play([.45,.06,170,.02,.08,.18,4,1.2,-9,0,0,0,0,1.1]);break;case"flamethrower":this.play([.24,.12,240,.01,.05,.09,4,.9,-4,0,0,0,0,1.4]);break;case"minigun":this.play([.18,.1,660,.005,.018,.03,2,1.6,-28,0,0,0,0,.25]);break}}playGateTick(e){const t=Math.min(920,320+Math.max(-6,e)*32);this.play([.25,.02,t,.005,.02,.05,0,1,6])}playGateFlip(){this.play([.42,.02,520,.01,.07,.15,0,1.2,12,0,160,.05]),this.vibrate(18)}playGatePass(e){e?(this.play([.45,.02,480,.01,.1,.2,0,1.1,8,0,220,.06]),this.vibrate(15)):(this.play([.4,.04,180,.01,.09,.2,3,1.4,-14]),this.vibrate([25,25,25]))}playPlasticPop(){this.play([.28,.08,310,.005,.03,.07,4,1.1,-15,0,0,0,0,.7])}playExplosion(){this.play([.55,.05,110,.02,.14,.34,4,1.5,-6,0,0,0,0,1.8]),this.vibrate([30,20,40])}playCrateOpen(){this.play([.48,.02,620,.01,.08,.18,1,1.1,10,0,260,.05]),this.vibrate(22)}playStudCollect(){const e=performance.now();e-this.lastStudAt<280?this.studCombo=Math.min(10,this.studCombo+1):this.studCombo=0,this.lastStudAt=e;const t=720+this.studCombo*48;this.play([.16,.01,t,.005,.025,.06,0,.9,5])}playAirstrike(){this.play([.52,.04,260,.06,.22,.35,2,1.1,8,-4,0,0,0,.6]),this.vibrate([20,30,50])}playVictoryBugle(){if(!this.enabled)return;[523.25,659.25,783.99,1046.5].forEach((t,i)=>{setTimeout(()=>{this.play([.4,.01,t,.01,.12,.18,2,1])},i*115)}),this.vibrate([25,40,25,40,60])}playDefeat(){if(!this.enabled)return;[392,349.23,311.13,261.63].forEach((t,i)=>{setTimeout(()=>{this.play([.35,.02,t,.02,.14,.2,2,1.2,-3])},i*140)})}playUiClick(){this.play([.2,.02,680,.005,.018,.03,0,1])}}const nt=new jb;function Qb(){return{greenPlastic:new Je({color:3516466,roughness:.26,metalness:.06}),greenSarge:new Je({color:2922793,roughness:.22,metalness:.08}),greenDark:new Je({color:1993500,roughness:.32,metalness:.06}),tanPlastic:new Je({color:14266726,roughness:.28,metalness:.05}),tanDark:new Je({color:10254396,roughness:.35,metalness:.06}),goldStud:new Je({color:16238888,roughness:.18,metalness:.48,emissive:4862976,emissiveIntensity:.35}),brass:new Je({color:14198834,roughness:.28,metalness:.55}),redHazard:new Je({color:14234150,roughness:.26,metalness:.08}),redGlow:new Je({color:16727357,emissive:12986408,emissiveIntensity:.55,transparent:!0,opacity:.72,roughness:.15}),blueGlow:new Je({color:2725119,emissive:1402304,emissiveIntensity:.55,transparent:!0,opacity:.72,roughness:.15}),woodCrate:new Je({color:11566404,roughness:.72,metalness:.02}),woodTrim:new Je({color:7030562,roughness:.78,metalness:.02}),steel:new Je({color:6451322,roughness:.34,metalness:.65}),chrome:new Je({color:13950436,roughness:.14,metalness:.85}),yellowDozer:new Je({color:15775768,roughness:.25,metalness:.12}),tireBlack:new Je({color:2237993,roughness:.82,metalness:.05}),whiteMedic:new Je({color:16054e3,roughness:.3,metalness:.04}),bulletPlayer:new Sn({color:16769126}),bulletFlame:new Sn({color:16740384}),bulletRocket:new Je({color:16733986,emissive:12000284,emissiveIntensity:.45,roughness:.25}),bulletEnemy:new Sn({color:16726101}),muzzleFlash:new Sn({color:16774049,transparent:!0,opacity:.92})}}const ot={basePlate:new ut(.46,.5,.09,10),leg:new ut(.11,.12,.42,7),arm:new ut(.085,.09,.38,7),torso:new Ie(.46,.52,.3),pack:new Ie(.32,.36,.18),head:new hi(.18,8,8),helmetDome:new hi(.24,10,7,0,Math.PI*2,0,Math.PI*.62),helmetBrim:new ut(.26,.28,.06,10),gunBarrel:new ut(.045,.055,.72,6),shield:new Ie(.68,.92,.12),barrelBody:new ut(.46,.46,1.15,12),barrelRing:new ta(.47,.045,6,14),crateBox:new Ie(1.18,1.05,1.18),studCoin:new ut(.3,.3,.14,8),studPip:new ut(.16,.16,.08,8),shard:new Ie(.22,.14,.18)};function yu(n,e,t={}){const i=n.userData.rig;if(!i)return;if(t.reducedMotion){i.toyBody.position.y=0,i.toyBody.rotation.set(0,0,0),i.upperBody.rotation.set(0,0,0),i.rightArmPivot.rotation.x=0;return}const s=e+i.phaseOffset,r=Math.sin(s),a=Math.cos(s),o=t.strideAmp??.85,c=t.bankLean??0,l=t.recoil??0,u=t.flinch??0,h=t.forwardLean??.09,d=i.facingDir,f=Math.pow(Math.abs(r),.72);i.toyBody.position.y=f*.24*o,i.toyBody.rotation.z=r*.29*o+c,i.toyBody.rotation.y=a*.27*o,i.toyBody.rotation.x=d*(h+f*.09-u*.45),i.leftLegPivot.rotation.x=0,i.rightLegPivot.rotation.x=0,i.rightArmPivot.rotation.x=-d*l*.3}function bu(n,e){const t=new it,i=new it;t.add(i);const s=e==="sarge"?n.greenSarge:n.greenPlastic,r=e==="sarge"?1.16:.94,a=new ne(ot.basePlate,s);a.position.y=.045,a.scale.set(1.12,1,.86),a.castShadow=!0,a.receiveShadow=!0,i.add(a);const o=new it;o.position.set(-.14,.48,-.05);const c=new ne(ot.leg,s);c.position.y=-.2,c.rotation.x=.14,c.castShadow=!0,o.add(c);const l=new it;l.position.set(.14,.48,.06);const u=new ne(ot.leg,s);u.position.y=-.2,u.rotation.x=-.14,u.castShadow=!0,l.add(u),i.add(o,l);const h=new it;h.position.set(0,.48,0),i.add(h);const d=new ne(ot.torso,s);d.position.set(0,.24,0),d.castShadow=!0,h.add(d);const f=new ne(ot.pack,e==="medic"?n.whiteMedic:n.greenDark);if(f.position.set(0,.26,.22),f.castShadow=!0,h.add(f),e==="sarge"){const E=new ne(new Ie(.5,.14,.34),n.brass);E.position.set(0,.28,0),E.rotation.z=.35,h.add(E)}const g=new ne(ot.head,s);g.position.set(0,.63,0),g.castShadow=!0;const x=new ne(ot.helmetDome,e==="medic"?n.whiteMedic:s);x.position.set(0,.68,0),x.castShadow=!0;const p=new ne(ot.helmetBrim,e==="medic"?n.whiteMedic:s);p.position.set(0,.67,-.02),h.add(g,x,p);const m=new it;m.position.set(-.28,.42,0);const S=new ne(ot.arm,s);S.position.set(.06,-.12,-.14),S.rotation.x=.95,S.rotation.z=.25,S.castShadow=!0,m.add(S),h.add(m);const T=new it;T.position.set(.28,.42,0);const y=new ne(ot.arm,s);y.position.set(0,-.12,-.1),y.rotation.x=.88,y.castShadow=!0,T.add(y);const w=new ne(ot.gunBarrel,n.greenDark);return w.rotation.x=Math.PI/2,w.position.set(-.04,-.12,-.36),e==="demo"?(w.scale.set(2.1,1.35,2.1),w.position.set(.02,.06,-.24)):e==="sniper"&&(w.scale.set(.85,1.55,.85),w.position.set(-.04,-.1,-.48)),w.castShadow=!0,T.add(w),h.add(T),t.userData.rig={toyBody:i,upperBody:h,leftLegPivot:o,rightLegPivot:l,leftArmPivot:m,rightArmPivot:T,phaseOffset:e==="sarge"?0:Math.random()*Math.PI*2,facingDir:-1},t.scale.setScalar(r),t}function eE(n,e){const t=new it,i=new it;t.add(i);const s=n.tanPlastic,r=n.tanDark,a=e==="tan_heavy"?1.26:e==="tan_shield"?1.12:1.04,o=new ne(ot.basePlate,s);o.position.y=.045,o.scale.set(1.12,1,.86),o.castShadow=!0,o.receiveShadow=!0,i.add(o);const c=new it;c.position.set(-.14,.48,.06);const l=new ne(ot.leg,s);l.position.y=-.2,l.rotation.x=-.14,l.castShadow=!0,c.add(l);const u=new it;u.position.set(.14,.48,-.05);const h=new ne(ot.leg,s);h.position.y=-.2,h.rotation.x=.14,h.castShadow=!0,u.add(h),i.add(c,u);const d=new it;d.position.set(0,.48,0),i.add(d);const f=new ne(ot.torso,s);f.position.set(0,.24,0),e==="tan_heavy"&&f.scale.set(1.25,1.1,1.2),f.castShadow=!0,d.add(f);const g=new ne(ot.head,s);g.position.set(0,.64,0);const x=new ne(ot.helmetDome,e==="tan_heavy"?n.redHazard:r);x.position.set(0,.7,0),x.castShadow=!0;const p=new ne(ot.helmetBrim,r);p.position.set(0,.68,.02),d.add(g,x,p);const m=new it;m.position.set(.28,.42,0);const S=new ne(ot.arm,s);if(S.position.set(-.04,-.12,.12),S.rotation.x=-.82,S.castShadow=!0,m.add(S),e==="tan_shield"){const E=new ne(ot.shield,r);E.position.set(-.22,-.22,.44),E.rotation.y=-.18,E.castShadow=!0;const _=new ne(new Ie(.54,.16,.14),n.redHazard);_.position.set(-.22,-.06,.45),_.rotation.y=-.18,m.add(E,_)}d.add(m);const T=new it;T.position.set(-.28,.42,0);const y=new ne(ot.arm,s);y.position.set(0,-.12,.12),y.rotation.x=-.88,y.castShadow=!0,T.add(y);const w=new ne(ot.gunBarrel,r);return w.rotation.x=Math.PI/2,w.position.set(.04,-.12,.36),e==="tan_heavy"&&w.scale.set(1.8,1.2,1.8),w.castShadow=!0,T.add(w),d.add(T),t.userData.rig={toyBody:i,upperBody:d,leftLegPivot:c,rightLegPivot:u,leftArmPivot:m,rightArmPivot:T,phaseOffset:Math.random()*Math.PI*2,facingDir:1},t.scale.setScalar(a),t}function tE(n){const e=new it,t=new ne(ot.barrelBody,n.redHazard);t.position.y=.58,t.castShadow=!0,t.receiveShadow=!0,e.add(t);for(const i of[.22,.58,.94]){const s=new ne(ot.barrelRing,i===.58?n.yellowDozer:n.steel);s.rotation.x=Math.PI/2,s.position.y=i,e.add(s)}return e}function nE(n,e){const t=new it,i=new ne(ot.crateBox,n.woodCrate);i.position.y=.54,i.castShadow=!0,i.receiveShadow=!0,t.add(i);const s=new ne(new Ie(1.24,.18,1.24),n.woodTrim);s.position.y=.94;const r=new ne(new Ie(1.24,.18,1.24),n.woodTrim);r.position.y=.16;const a=new ne(new Ie(.28,.24,1.28),n.brass);a.position.y=.56,t.add(s,r,a);const o=Ts(e,"#ffeb3b","#221506",28);return o.position.set(0,1.65,0),o.scale.set(2.4,.72,1),t.add(o),t}function iE(n){const e=new it,t=new ne(ot.studCoin,n.goldStud);t.rotation.x=Math.PI/2;const i=new ne(ot.studPip,n.goldStud);return i.rotation.x=Math.PI/2,i.position.z=.08,e.add(t,i),e}function sE(n){const e=new it,t=new ne(new Ie(.85,.75,2.8),n.greenSarge);t.castShadow=!0;const i=new ne(new Ie(4.4,.16,1),n.yellowDozer);i.position.set(0,.58,-.2),i.castShadow=!0;const s=new ne(new Ie(3.8,.16,.9),n.greenPlastic);s.position.set(0,-.1,-.2);const r=new ne(new Ie(1.5,.14,.6),n.yellowDozer);r.position.set(0,.25,1.25);const a=new ne(new Ie(1.3,.12,.1),n.brass);return a.position.set(0,.05,-1.48),a.name="propeller",e.add(t,i,s,r,a),e}function rE(n,e){const t=new it;if(e==="boss_turret"){const i=new ne(new ut(1.6,1.78,.45,16),n.tanDark);i.position.y=.22,i.castShadow=!0;const s=new ne(new ut(1.35,1.35,1.85,16),n.chrome);s.position.y=1.32,s.castShadow=!0;const r=new ne(new ut(1.39,1.39,.42,16),n.redHazard);r.position.y=1.32;const a=new ne(new hi(.65,12,8),n.redHazard);a.position.y=2.28;const o=new ne(new ut(.18,.22,1.7,10),n.steel);o.rotation.x=Math.PI/2,o.position.set(-.55,1.4,1.35);const c=o.clone();c.position.x=.55,t.add(i,s,r,a,o,c)}else if(e==="boss_bulldozer"){const i=new ne(new Ie(.68,.78,2.7),n.tireBlack);i.position.set(-1.35,.42,0),i.castShadow=!0;const s=i.clone();s.position.x=1.35;const r=new ne(new Ie(2.3,1.05,2.4),n.yellowDozer);r.position.set(0,.92,-.1),r.castShadow=!0;const a=new ne(new Ie(1.65,.95,1.35),n.yellowDozer);a.position.set(0,1.82,-.45),a.castShadow=!0;const o=new ne(new Ie(1.45,.45,.14),n.steel);o.position.set(0,1.85,.24);const c=new ne(new Ie(3.4,1.1,.35),n.chrome);c.position.set(0,.58,1.55),c.rotation.x=-.22,c.castShadow=!0,t.add(i,s,r,a,o,c)}else if(e==="boss_toaster"){const i=new ne(new Ie(.65,.9,.95),n.steel);i.position.set(-1.05,.45,0),i.castShadow=!0;const s=i.clone();s.position.x=1.05;const r=new ne(new Ie(2.85,1.85,1.85),n.chrome);r.position.set(0,1.62,0),r.castShadow=!0;const a=new ne(new Ie(2.1,.12,.28),n.redGlow);a.position.set(0,2.56,-.35);const o=a.clone();o.position.z=.35;const c=new ne(new ut(.32,.32,.2,12),n.redHazard);c.rotation.x=Math.PI/2,c.position.set(.75,1.45,.96),t.add(i,s,r,a,o,c)}else{const i=new ne(new Ie(.78,.82,3.2),n.tireBlack);i.position.set(-1.55,.42,0),i.castShadow=!0;const s=i.clone();s.position.x=1.55;const r=new ne(new Ie(2.75,.92,2.95),n.tanPlastic);r.position.set(0,.85,0),r.castShadow=!0;const a=new ne(new ut(1.18,1.32,.82,10),n.tanDark);a.position.set(0,1.65,-.1),a.castShadow=!0;const o=new ne(new ut(.45,.45,.25,10),n.brass);o.position.set(0,2.15,-.1);const c=new ne(new ut(.16,.2,2.15,10),n.steel);c.rotation.x=Math.PI/2,c.position.set(-.42,1.65,1.42);const l=c.clone();l.position.x=.42,t.add(i,s,r,a,o,c,l)}return t}function Ts(n,e,t,i=48){const s=document.createElement("canvas");s.width=256,s.height=96;const r=s.getContext("2d");Mh(r,s.width,s.height,n,e,t,i);const a=new Bv(s);a.colorSpace=sn;const o=new eh({map:a,transparent:!0,depthTest:!1}),c=new Nv(o);return c.renderOrder=30,c}function Eu(n,e,t,i,s=48){const a=n.material.map,o=a.image,c=o.getContext("2d");Mh(c,o.width,o.height,e,t,i,s),a.needsUpdate=!0}function Mh(n,e,t,i,s,r,a){n.clearRect(0,0,e,t),r&&(n.fillStyle=r,n.beginPath(),n.roundRect(10,14,e-20,t-28,14),n.fill(),n.strokeStyle="#f5c518",n.lineWidth=4,n.stroke()),n.font=`900 ${a}px "Black Ops One", "Barlow Semi Condensed", sans-serif`,n.textAlign="center",n.textBaseline="middle",n.lineWidth=8,n.strokeStyle="#0d1609",n.strokeText(i,e/2,t/2+2),n.fillStyle=s,n.fillText(i,e/2,t/2+2)}function aE(n,e){const t=new it,i=[],r={carpet_beach:{sky:6071510,fog:8830176,table:3106342,lane:9726015,plank:7556652,rail:14922036,stripe:13938042,wall:14470064,propColors:[14234150,2523371,15908386,3647559]},sandbox_trench:{sky:14395494,fog:15122058,table:12751442,lane:14265704,plank:12422471,rail:9262372,stripe:16243878,wall:13149298,propColors:[15092249,44225,16498733,4431943]},kitchen_counter:{sky:8036541,fog:10206161,table:3887972,lane:13161174,plank:10793656,rail:13840175,stripe:6059909,wall:15002349,propColors:[15658734,15684432,4367861,16763432]},attic_fortress:{sky:5126444,fog:7032894,table:3483166,lane:5848879,plank:4271393,rail:13079838,stripe:9202515,wall:6374965,propColors:[9268835,7162945,13934628,12000284]}}[n],a=new Ci(140,180),o=new Je({color:r.table,roughness:.86,metalness:.02}),c=new ne(a,o);c.rotation.x=-Math.PI/2,c.position.set(0,-.35,-52),c.receiveShadow=!0,t.add(c);const l=new ne(new Ie(11.4,.42,150),new Je({color:r.lane,roughness:.72,metalness:.04}));l.position.set(0,-.21,-49),l.receiveShadow=!0,t.add(l);const u=new Je({color:r.rail,roughness:.34,metalness:.12}),h=new Ie(.58,.65,150),d=new ne(h,u);d.position.set(-5.96,.14,-49),d.castShadow=!0,d.receiveShadow=!0;const f=d.clone();f.position.x=5.96,t.add(d,f);const g=new Ie(.76,1.05,.76);for(let F=-104;F<=18;F+=7.5){const W=new ne(g,u);W.position.set(-5.98,.32,F),W.castShadow=!0;const U=W.clone();U.position.x=5.98,t.add(W,U)}const x=new Je({color:r.plank,roughness:.8}),p=new Je({color:r.stripe,roughness:.55}),m=new Ie(11.1,.04,.34),S=new Ie(.3,.05,1.55);for(let F=0;F<32;F++){const W=-98+F*3.8,U=new ne(m,x);U.position.set(0,.015,W),U.receiveShadow=!0,t.add(U),i.push(U);const Q=new ne(S,p);Q.position.set(0,.02,W+1.9),t.add(Q),i.push(Q)}const T=new Je({color:16027569,roughness:.55}),y=new Je({color:13686750,roughness:.25,metalness:.65}),w=new Je({color:15254417,roughness:.7}),E=new Je({color:2500134,roughness:.4}),_=new Je({color:1450260,roughness:.8}),b=new ut(.28,.28,.22,10);for(let F=0;F<24;F++){const W=F%2===0?-1:1,U=W*(8.6+F%3*1.85),Q=-92+F*4.8,H=r.propColors[F%r.propColors.length],j=new Je({color:H,roughness:.26,metalness:.08});if(F%4===0){const J=new it,de=new ne(new Ie(3.2,1.45,1.8),j);de.position.y=.72,de.castShadow=!0,de.receiveShadow=!0,J.add(de);for(let Ee=-1.05;Ee<=1.06;Ee+=.7)for(const X of[-.42,.42]){const ae=new ne(b,j);ae.position.set(Ee,1.52,X),J.add(ae)}J.position.set(U,-.35,Q),J.rotation.y=W*(.25+F%3*.14),t.add(J)}else if(F%4===1){const J=new it,de=new ne(new ut(1.35,1.05,2.7,14),j);de.position.y=1.35,de.castShadow=!0,de.receiveShadow=!0;const Ee=new ne(new ta(1.35,.14,8,16),j);Ee.rotation.x=Math.PI/2,Ee.position.y=2.68;const X=new ne(new yc(1.22,14),_);X.rotation.x=-Math.PI/2,X.position.y=2.66,J.add(de,Ee,X),J.position.set(U,-.35,Q),t.add(J)}else if(F%4===2){const J=new it,de=new ne(new ut(.42,.42,5.2,6),e.yellowDozer);de.rotation.z=Math.PI/2,de.castShadow=!0;const Ee=new ne(new ut(.44,.44,.55,10),y);Ee.rotation.z=Math.PI/2,Ee.position.x=-2.85;const X=new ne(new ut(.41,.41,.65,10),T);X.rotation.z=Math.PI/2,X.position.x=-3.42;const ae=new ne(new Ds(.42,1.1,8),w);ae.rotation.z=-Math.PI/2,ae.position.x=3.15;const xe=new ne(new Ds(.16,.42,8),E);xe.rotation.z=-Math.PI/2,xe.position.x=3.85,J.add(de,Ee,X,ae,xe),J.position.set(U+W*2.1,.08,Q),J.rotation.y=W*.45,t.add(J)}else{const J=new it,de=new ne(new Ie(2.8,2.8,2.8),j);de.position.y=1.4,de.castShadow=!0,de.receiveShadow=!0;const Ee=r.propColors[(F+1)%r.propColors.length],X=new ne(new Ie(2.1,2.1,2.1),new Je({color:Ee,roughness:.3}));X.position.set(.15,3.85,-.1),X.rotation.y=.35,X.castShadow=!0,J.add(de,X),J.position.set(U,-.35,Q),J.rotation.y=W*.22,t.add(J)}}const D=new Je({color:r.wall,roughness:.88}),R=new ne(new Ie(160,12,2),D);R.position.set(0,5.6,-116);const I=new ne(new Ie(160,1.1,2.6),u);I.position.set(0,11.7,-115.6),t.add(R,I);const O=new Je({color:12094296,roughness:.65}),$=new Je({color:12986408,roughness:.35});for(const F of[-1,1]){const W=new ne(new Ie(6.5,16,6.5),O);W.position.set(F*12.5,7.6,-94);const U=new ne(new Ds(5.2,5.5,4),$);U.position.set(F*12.5,18.3,-94),U.rotation.y=Math.PI/4,t.add(W,U)}const P=new ne(new Ie(24,3.2,4.5),O);return P.position.set(0,13.8,-94),t.add(P),{root:t,scrollBands:i,skyColor:r.sky,fogColor:r.fog}}function oE(){return ot.shard}function wu(n,e){return n==="bazooka"?{geo:new ut(.14,.16,.65,8),mat:e.bulletRocket}:n==="flamethrower"?{geo:new hi(.24,7,7),mat:e.bulletFlame}:{geo:new Ie(.14,.14,.56),mat:e.bulletPlayer}}const Mt=4.95,wt=7.4,bi=-32,qi=14.5,cE=34;class lE{container;renderer;scene;camera;palette;callbacks;currentSave;mode="attract";mission=Cs(1);reducedMotion=!1;dioramaRoot=null;scrollBands=[];scrollOffset=0;playerX=0;targetPlayerX=0;isDragging=!1;dragStartClientX=0;dragStartPlayerX=0;keysDown=new Set;squadCount=3;maxSquadReached=3;troopsLost=0;activeWeapon="rifle";activeSpecialists=[];squadGroup;troopModels=[];squadBadgeSprite;muzzleFlashMesh;muzzleTimer=0;marchPhase=0;lastTimeMs=0;fireTimerMs=0;volleyCounter=0;sniperTimerMs=0;waveIndex=0;waveTimerMs=0;nextRowId=1;bossSpawned=!1;boss=null;hitstopMs=0;shakeTimerMs=0;shakeIntensity=0;victoryPending=!1;victoryTimerMs=0;killStreak=0;overdriveTimerMs=0;armorShieldAccum=0;swarmMilestoneHit=!1;airstrikeCharge=0;airstrikeActive=!1;airstrikePlane=null;airstrikeProgress=0;airstrikeBombsDropped=0;bannerText=null;bannerTimerMs=0;hudSyncTimerMs=0;studsCollected=0;kills=0;gatesFlipped=0;barrelsPopped=0;airstrikesUsed=0;bossesMelted=0;wavesCleared=0;gates=[];enemies=[];crates=[];barrels=[];projectiles=[];studs=[];particles=[];popups=[];rings=[];pendingChainExplosions=[];enemyBulletGeo=new hi(.24,8,8);hpBarGeo=new Ie(1.15,.12,.12);hpBgMat=new Sn({color:1448722});hpRedMat=new Sn({color:16732754});hpGoldMat=new Sn({color:16106776});baseCamPos=new z(0,8.9,17.4);baseCamLook=new z(0,.5,-14);camFollowX=0;aimGuideMesh;constructor(e,t,i){this.container=e,this.callbacks=t,this.currentSave=i,this.reducedMotion=i.settings.reducedMotion,this.scene=new Tv,this.scene.background=new $e(6071510),this.camera=new xn(72,390/844,.5,190),this.camera.position.copy(this.baseCamPos),this.camera.lookAt(this.baseCamLook),this.renderer=new Wb({antialias:!0,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=wd,this.renderer.toneMapping=cc,this.renderer.toneMappingExposure=1.15,this.renderer.domElement.style.width="100%",this.renderer.domElement.style.height="100%",this.renderer.domElement.style.display="block",this.renderer.domElement.style.touchAction="none",this.container.appendChild(this.renderer.domElement),this.palette=Qb(),this.setupLighting(),this.squadGroup=new it,this.squadGroup.position.set(0,0,wt),this.squadGroup.scale.setScalar(1.14),this.scene.add(this.squadGroup),this.aimGuideMesh=new ne(new Ci(.16,22),new Sn({color:10352014,transparent:!0,opacity:.34,depthWrite:!1})),this.aimGuideMesh.rotation.x=-Math.PI/2,this.aimGuideMesh.position.set(0,.045,-11.6),this.aimGuideMesh.visible=!1,this.squadGroup.add(this.aimGuideMesh),this.muzzleFlashMesh=new ne(new Ec(.38,0),this.palette.muzzleFlash),this.muzzleFlashMesh.position.set(.24,.9,-.95),this.muzzleFlashMesh.visible=!1,this.squadGroup.add(this.muzzleFlashMesh),this.squadBadgeSprite=Ts("3","#e8ffcf","#15240d",44),this.squadBadgeSprite.position.set(0,2.28,-.15),this.squadBadgeSprite.scale.set(1.5,.58,1),this.squadGroup.add(this.squadBadgeSprite),this.loadBiome("carpet_beach"),this.handleResize(),this.setupInput(),this.enterAttractMode(i),this.renderer.setAnimationLoop(s=>this.tick(s))}setupLighting(){const e=new Zv(16774870,2504736,.92);this.scene.add(e);const t=new jl(16774354,1.45);t.position.set(14,28,12),t.castShadow=!0,t.shadow.mapSize.width=1024,t.shadow.mapSize.height=1024,t.shadow.camera.near=4,t.shadow.camera.far=92,t.shadow.camera.left=-20,t.shadow.camera.right=20,t.shadow.camera.top=34,t.shadow.camera.bottom=-34,t.shadow.bias=-.001,this.scene.add(t);const i=new jl(9489145,.45);i.position.set(-14,12,-16),this.scene.add(i)}loadBiome(e){this.dioramaRoot&&this.scene.remove(this.dioramaRoot);const{root:t,scrollBands:i,skyColor:s,fogColor:r}=aE(e,this.palette);this.dioramaRoot=t,this.scrollBands=i,this.scene.add(t),this.scene.background=new $e(s),this.scene.fog=new Sc(r,68,145)}handleResize=()=>{const e=Math.max(1,this.container.clientWidth||window.innerWidth),t=Math.max(1,this.container.clientHeight||window.innerHeight);this.renderer.setSize(e,t,!1);const i=e/t;this.camera.fov=i<.7?74:i<1?64:50,this.camera.aspect=i,this.camera.updateProjectionMatrix()};setupInput(){window.addEventListener("resize",this.handleResize);const e=this.renderer.domElement;e.addEventListener("pointerdown",i=>{nt.unlock(),this.mode==="playing"&&(this.isDragging=!0,this.dragStartClientX=i.clientX,this.dragStartPlayerX=this.targetPlayerX,e.setPointerCapture?.(i.pointerId))}),e.addEventListener("pointermove",i=>{if(!this.isDragging||this.mode!=="playing")return;const s=Math.max(240,e.clientWidth),r=(i.clientX-this.dragStartClientX)/s;this.targetPlayerX=Ft.clamp(this.dragStartPlayerX+r*(Mt*2.15),-Mt+.65,Mt-.65)});const t=()=>{this.isDragging=!1};e.addEventListener("pointerup",t),e.addEventListener("pointercancel",t),window.addEventListener("blur",t),window.addEventListener("keydown",i=>{this.keysDown.add(i.code),i.code==="Space"&&this.mode==="playing"&&this.triggerAirstrike()}),window.addEventListener("keyup",i=>{this.keysDown.delete(i.code)})}applySettings(e){this.currentSave=e,this.reducedMotion=e.settings.reducedMotion}enterAttractMode(e){this.currentSave=e,this.reducedMotion=e.settings.reducedMotion,this.mode="attract",this.clearEntities();const t=Cs(e.highestMissionUnlocked);this.loadBiome(t.biome);const i=Kn(e);this.squadCount=Math.max(5,i.startingSquad),this.activeSpecialists=[...e.unlockedSpecialists],this.playerX=0,this.targetPlayerX=0,this.squadGroup.position.set(0,0,2.2),this.squadGroup.rotation.set(0,0,0),this.rebuildSquadFormation(),this.pushHud()}startMission(e,t){this.currentSave=t,this.reducedMotion=t.settings.reducedMotion,this.mission=Cs(e),this.clearEntities(),this.loadBiome(this.mission.biome);const i=Kn(t);this.squadCount=i.startingSquad,this.maxSquadReached=this.squadCount,this.troopsLost=0,this.activeWeapon=t.equippedWeapon,this.activeSpecialists=[...t.unlockedSpecialists],this.playerX=0,this.targetPlayerX=0,this.squadGroup.position.set(0,0,wt),this.squadGroup.rotation.set(0,0,0),this.fireTimerMs=0,this.volleyCounter=0,this.sniperTimerMs=0,this.waveIndex=0,this.wavesCleared=0,this.waveTimerMs=450,this.bossSpawned=!1,this.boss=null,this.hitstopMs=0,this.victoryPending=!1,this.victoryTimerMs=0,this.killStreak=0,this.overdriveTimerMs=0,this.armorShieldAccum=0,this.swarmMilestoneHit=!1,this.airstrikeCharge=20,this.airstrikeActive=!1,this.studsCollected=0,this.kills=0,this.gatesFlipped=0,this.barrelsPopped=0,this.airstrikesUsed=0,this.bossesMelted=0,this.mode="playing",this.showBanner(this.mission.isEndless?"SARGE: ENDLESS TOYBOX — HOLD THE LINE!":`SARGE: ${this.mission.title.toUpperCase()} — ROLL OUT!`,1700),this.rebuildSquadFormation(),this.pushHud()}setPaused(e){this.mode==="ended"||this.mode==="attract"||(this.mode=e?"paused":"playing",this.pushHud())}triggerAirstrike(){this.mode!=="playing"||this.airstrikeCharge<100||this.airstrikeActive||(this.airstrikeCharge=0,this.airstrikeActive=!0,this.airstrikesUsed++,nt.playAirstrike(),this.showBanner("SARGE: AIRSTRIKE INBOUND!",1200),this.airstrikePlane=sE(this.palette),this.airstrikePlane.position.set(0,5.2,16),this.scene.add(this.airstrikePlane),this.airstrikeProgress=0,this.airstrikeBombsDropped=0,this.pushHud())}clearEntities(){this.gates.forEach(e=>this.scene.remove(e.group)),this.gates=[],this.enemies.forEach(e=>this.scene.remove(e.group)),this.enemies=[],this.crates.forEach(e=>this.scene.remove(e.group)),this.crates=[],this.barrels.forEach(e=>this.scene.remove(e.group)),this.barrels=[],this.projectiles.forEach(e=>this.scene.remove(e.mesh)),this.projectiles=[],this.studs.forEach(e=>this.scene.remove(e.group)),this.studs=[],this.particles.forEach(e=>this.scene.remove(e.mesh)),this.particles=[],this.popups.forEach(e=>this.scene.remove(e.sprite)),this.popups=[],this.rings.forEach(e=>this.scene.remove(e.mesh)),this.rings=[],this.pendingChainExplosions=[],this.airstrikePlane&&(this.scene.remove(this.airstrikePlane),this.airstrikePlane=null),this.boss&&(this.boss.telegraphMesh&&this.scene.remove(this.boss.telegraphMesh),this.scene.remove(this.boss.group),this.boss=null)}rebuildSquadFormation(){this.troopModels.forEach(s=>this.squadGroup.remove(s)),this.troopModels=[];const e=Math.min(cE,Math.max(0,this.squadCount));if(Eu(this.squadBadgeSprite,`${this.squadCount}`,"#e8ffcf","#15240d",44),e===0)return;const t=bu(this.palette,"sarge");t.position.set(0,0,-.55),t.userData.baseX=0,t.userData.baseZ=-.55,t.userData.row=0,this.squadGroup.add(t),this.troopModels.push(t);const i=[];this.activeSpecialists.includes("medic")&&i.push("medic"),this.activeSpecialists.includes("demo")&&i.push("demo"),this.activeSpecialists.includes("sniper")&&i.push("sniper");for(let s=1;s<e;s++){const r=Math.floor((Math.sqrt(1+8*s)-1)/2),a=r*(r+1)/2,c=(s-a-r/2)*.78,l=.25+r*.68,u=s<=i.length?i[s-1]:"rifleman",h=bu(this.palette,u);h.position.set(c,0,l),h.userData.baseX=c,h.userData.baseZ=l,h.userData.row=r,this.squadGroup.add(h),this.troopModels.push(h)}!this.swarmMilestoneHit&&this.mode==="playing"&&this.squadCount>=25&&(this.swarmMilestoneHit=!0,this.showBanner("SARGE: 25+ SWARM — UNSTOPPABLE!",1500))}showBanner(e,t){this.bannerText=e,this.bannerTimerMs=t,this.pushHud()}bumpStreak(e=1){if(this.killStreak+=e,this.killStreak>0&&this.killStreak%12===0){const t=this.overdriveTimerMs>0;this.overdriveTimerMs=4800,t||(this.showBanner("SARGE: PLASTIC OVERDRIVE! (+35% ROF)",1600),nt.playGateFlip())}}triggerShake(e,t){this.reducedMotion||(this.shakeTimerMs=Math.max(this.shakeTimerMs,e),this.shakeIntensity=Math.max(this.shakeIntensity,t))}tick(e){const t=this.lastTimeMs===0?16.6:e-this.lastTimeMs;this.lastTimeMs=e;const i=Math.min(Math.max(t,1),50),s=i/1e3;this.mode!=="paused"&&this.mode!=="ended"&&(this.hitstopMs>0?this.hitstopMs-=i:this.stepSimulation(s,i));const r=this.mode==="playing"?this.playerX*.42:0;if(this.camFollowX+=(r-this.camFollowX)*Math.min(1,s*8),this.mode==="attract"&&!this.reducedMotion){const a=Math.sin(this.marchPhase*.16);this.camera.position.set(a*1.35,this.baseCamPos.y-.8,this.baseCamPos.z-1.6+Math.cos(this.marchPhase*.16)*.6),this.camera.lookAt(a*.35,1,.5)}else if(this.shakeTimerMs>0){this.shakeTimerMs-=i;const a=(Math.random()-.5)*this.shakeIntensity,o=(Math.random()-.5)*this.shakeIntensity;this.camera.position.set(this.camFollowX+a,this.baseCamPos.y+o,this.baseCamPos.z),this.camera.lookAt(this.camFollowX*.55,this.baseCamLook.y,this.baseCamLook.z)}else this.camera.position.set(this.camFollowX,this.baseCamPos.y,this.baseCamPos.z),this.camera.lookAt(this.camFollowX*.55,this.baseCamLook.y,this.baseCamLook.z);this.aimGuideMesh.visible=this.mode==="playing",this.renderer.render(this.scene,this.camera)}stepSimulation(e,t){const i=this.overdriveTimerMs>0?1.18:1,s=(this.mode==="attract"?4.4:7.2*this.mission.enemySpeedScale)*i;this.scrollOffset=(this.scrollOffset+s*e)%3.8;for(let u=0;u<this.scrollBands.length;u+=2){const h=-98+u/2*3.8;this.scrollBands[u].position.z=h+this.scrollOffset,this.scrollBands[u+1].position.z=h+1.9+this.scrollOffset}if(this.marchPhase+=e*(this.overdriveTimerMs>0?15.5:12.2),this.squadGroup.position.y=0,this.mode==="attract"){const u=this.playerX;this.playerX=Math.sin(this.marchPhase*.14)*2.4;const h=(this.playerX-u)/Math.max(.008,e);this.squadGroup.position.x=this.playerX,this.animateSquadTroopers(e,h,0);return}if(this.victoryPending&&(this.victoryTimerMs-=t,this.victoryTimerMs<=0)){this.finishRun(!0);return}this.overdriveTimerMs>0&&(this.overdriveTimerMs=Math.max(0,this.overdriveTimerMs-t)),this.bannerTimerMs>0&&(this.bannerTimerMs-=t,this.bannerTimerMs<=0&&(this.bannerText=null,this.pushHud())),this.muzzleTimer>0&&(this.muzzleTimer-=t,this.muzzleTimer<=0&&(this.muzzleFlashMesh.visible=!1));let r=0;(this.keysDown.has("ArrowLeft")||this.keysDown.has("KeyA"))&&(r-=1),(this.keysDown.has("ArrowRight")||this.keysDown.has("KeyD"))&&(r+=1),r!==0&&(this.targetPlayerX=Ft.clamp(this.targetPlayerX+r*11.2*e,-Mt+.65,Mt-.65));const a=this.playerX;this.playerX=Ft.lerp(this.playerX,this.targetPlayerX,Math.min(1,e*18)),this.squadGroup.position.x=this.playerX;const o=(this.playerX-a)/Math.max(.008,e);if(this.reducedMotion)this.squadGroup.rotation.z=0;else{const u=Ft.clamp(-o*.016,-.14,.14);this.squadGroup.rotation.z=Ft.lerp(this.squadGroup.rotation.z,u,Math.min(1,e*12))}const c=this.muzzleTimer>0?Math.min(1,this.muzzleTimer/55):0;this.animateSquadTroopers(e,o,c),this.victoryPending||(this.updateAutoFire(t),this.updateWaveDirector(t)),this.updateAirstrike(e),this.updatePendingChains(t);const l=5.4*this.mission.enemySpeedScale;this.updateGates(e,l),this.updateCrates(e,l*.92),this.updateBarrels(e,l*.92),this.updateEnemies(e,t),this.updateBoss(e,t),this.updateProjectiles(e),this.updateStuds(e),this.updateEffects(e),this.hudSyncTimerMs+=t,this.hudSyncTimerMs>=100&&(this.hudSyncTimerMs=0,this.pushHud())}updateAirstrike(e){if(!this.airstrikePlane)return;this.airstrikeProgress+=e*.95,this.airstrikePlane.position.z=Ft.lerp(16,-28,this.airstrikeProgress);const t=this.airstrikePlane.getObjectByName("propeller");t&&(t.rotation.z+=e*32);const i=[.16,.3,.44,.58,.72],s=Kn(this.currentSave);for(;this.airstrikeBombsDropped<i.length&&this.airstrikeProgress>=i[this.airstrikeBombsDropped];){const r=this.airstrikeBombsDropped++,a=(r%3-1)*2.8,o=Ft.lerp(3,-15,r/4);this.createExplosion(a,o,4.6,s.airstrikeDamage)}this.airstrikeProgress>=1.15&&(this.scene.remove(this.airstrikePlane),this.airstrikePlane=null,this.airstrikeActive=!1)}updatePendingChains(e){for(let t=this.pendingChainExplosions.length-1;t>=0;t--){const i=this.pendingChainExplosions[t];i.delayMs-=e,i.delayMs<=0&&(this.pendingChainExplosions.splice(t,1),this.createExplosion(i.x,i.z,i.radius,i.damage))}}updateAutoFire(e){if(this.squadCount<=0)return;const t=Kn(this.currentSave),i=wr[this.activeWeapon],s=this.overdriveTimerMs>0?1.35:1,r=i.fireIntervalMs/(t.fireRateMultiplier*s);if(this.fireTimerMs+=e,this.fireTimerMs>=r){this.fireTimerMs-=r,this.volleyCounter++,this.reducedMotion||(this.muzzleFlashMesh.visible=!0,this.muzzleFlashMesh.rotation.z=Math.random()*Math.PI,this.muzzleFlashMesh.scale.setScalar(this.overdriveTimerMs>0?1.35:.95),this.muzzleTimer=55);const a=Math.min(5,1+Math.floor(Math.sqrt(this.squadCount)*.72)),o=1+(this.squadCount-1)*.24,c=i.damage*t.damageMultiplier*o/a,{geo:l,mat:u}=wu(this.activeWeapon,this.palette),h=i.projectileSpeed*.044;for(let d=0;d<a;d++){const f=a===1?0:(d/(a-1)-.5)*Math.min(2.6,.7+this.squadCount*.05);for(let g=0;g<i.projectilesPerVolley;g++){const x=Ft.degToRad(i.projectilesPerVolley>1?(g/(i.projectilesPerVolley-1)-.5)*i.spreadDeg:(Math.random()-.5)*i.spreadDeg);this.spawnProjectile({x:this.playerX+f,z:wt-1,vx:Math.sin(x)*h,vz:-Math.cos(x)*h,damage:c/i.projectilesPerVolley,splashRadius:i.splashRadius*.042,pierce:i.pierce,geo:l,mat:u,isEnemy:!1})}}if(this.activeSpecialists.includes("demo")&&this.volleyCounter%5===0){const d=wu("bazooka",this.palette);this.spawnProjectile({x:this.playerX+.75,z:wt-1,vx:0,vz:-24,damage:36*t.damageMultiplier,splashRadius:2.8,pierce:1,geo:d.geo,mat:d.mat,isEnemy:!1})}nt.playShot(this.activeWeapon)}this.activeSpecialists.includes("sniper")&&(this.sniperTimerMs+=e,this.sniperTimerMs>=1100&&(this.sniperTimerMs=0,this.spawnProjectile({x:this.playerX-.75,z:wt-1,vx:0,vz:-36,damage:42*t.damageMultiplier,splashRadius:0,pierce:4,geo:new Ie(.14,.14,1.15),mat:this.palette.bulletPlayer,isEnemy:!1})))}spawnProjectile(e){const t=new ne(e.geo,e.mat);t.position.set(e.x,.85,e.z),e.splashRadius>0&&(t.rotation.x=Math.PI/2),this.scene.add(t),this.projectiles.push({mesh:t,vx:e.vx,vz:e.vz,damage:e.damage,splashRadius:e.splashRadius,pierceLeft:e.pierce,hitIds:new Set,isEnemy:e.isEnemy})}updateWaveDirector(e){if(this.bossSpawned||(this.waveIndex>0&&this.waveTimerMs>850&&this.enemies.length===0&&this.gates.length===0&&this.crates.length===0&&(this.waveTimerMs=850),this.waveTimerMs-=e,this.waveTimerMs>0))return;if(!this.mission.isEndless&&this.waveIndex>=this.mission.waveCount){this.enemies.length===0&&this.gates.length===0&&this.spawnBoss();return}if(this.mission.isEndless&&this.waveIndex>0&&this.waveIndex%5===0){if(this.enemies.length===0&&this.gates.length===0){this.spawnBoss();return}this.waveTimerMs=600;return}const t=Kb(this.mission,this.waveIndex,this.currentSave.unlockedWeapons),i=this.nextRowId++;for(const s of t.gates)this.spawnGate(s,i,bi);for(const s of t.enemies){const r=(s.xNorm-.5)*(Mt*1.75),a=bi-5.2+s.yOffset*.04;this.spawnEnemy(s.kind,r,a,s.hp)}if(t.crate){const s=(t.crate.xNorm-.5)*(Mt*1.65);this.spawnCrate(s,bi-2.6,t.crate.hp,t.crate.weaponId)}for(const s of t.barrels){const r=(s.xNorm-.5)*(Mt*1.65);this.spawnBarrel(r,bi-5.8+s.yOffset*.04,s.hp)}this.waveIndex>0&&this.activeSpecialists.includes("medic")&&this.squadCount>0&&this.changeSquadCount(2,"+2 DOC!","#80e27e"),this.waveIndex++,this.wavesCleared=Math.max(this.wavesCleared,this.waveIndex-1),this.waveTimerMs=5400,this.pushHud()}spawnGate(e,t,i){const s=Mt-.25,r=e.lane==="left"?-Mt/2:Mt/2,a=wi(e),o=new it;o.position.set(r,0,i);const c=new Ie(.38,2.35,.45),l=new ne(c,this.palette.steel);l.position.set(-s/2+.19,1.17,0),l.castShadow=!0;const u=l.clone();u.position.x=s/2-.19;const h=new ne(new Ie(s,.26,.42),this.palette.brass);h.position.set(0,2.32,0),h.castShadow=!0;const d=new ne(new Ie(s-.42,2.05,.16),a?this.palette.blueGlow:this.palette.redGlow);d.position.set(0,1.1,0);const f=new ne(new Ie(s-.5,.18,.28),this.palette.goldStud);f.position.set(0,.14,.14),f.scale.x=.04;const g=Ts(Ga(e),"#ffffff",null,58);if(g.position.set(0,1.35,.22),g.scale.set(3.2,1.2,1),o.add(l,u,h,d,f,g),e.hintLabel){const x=Ts(e.hintLabel,"#ffeb3b","#1b2814",24);x.position.set(0,2.95,0),x.scale.set(3.4,.78,1),o.add(x)}this.scene.add(o),this.gates.push({spec:{...e},rowId:t,x:r,z:i,width:s,consumed:!1,group:o,glass:d,progressBar:f,labelSprite:g,popTimer:0})}refreshGateVisual(e,t){const i=wi(e.spec);e.glass.material=i?this.palette.blueGlow:this.palette.redGlow,Eu(e.labelSprite,Ga(e.spec),"#ffffff",null,58);const s=Math.max(.04,Math.min(1,e.spec.shotProgress/e.spec.shotsPerIncrement));e.progressBar.scale.x=s,t&&!this.reducedMotion&&(e.popTimer=.12)}spawnEnemy(e,t,i,s){const r=eE(this.palette,e);r.position.set(t,0,i);const a=new ne(this.hpBarGeo,this.hpBgMat);a.position.set(0,1.85,0);const o=new ne(this.hpBarGeo,this.hpRedMat);o.position.set(0,1.85,.02),r.add(a,o),this.scene.add(r);const c=e==="tan_heavy"?3.5:e==="tan_shield"?3.9:4.5;this.enemies.push({kind:e,group:r,hpBarFill:o,hp:s,maxHp:s,speed:c*this.mission.enemySpeedScale,shootTimer:1600+Math.random()*1400,flashTimer:0})}spawnCrate(e,t,i,s){const r=wr[s],a=nE(this.palette,r.shortName);a.position.set(e,0,t);const o=new ne(this.hpBarGeo,this.hpBgMat);o.position.set(0,1.25,.65);const c=new ne(this.hpBarGeo,this.hpGoldMat);c.position.set(0,1.25,.68),a.add(o,c),this.scene.add(a),this.crates.push({weaponId:s,group:a,hpBarFill:c,hp:i,maxHp:i})}spawnBarrel(e,t,i){const s=tE(this.palette);s.position.set(e,0,t),this.scene.add(s),this.barrels.push({group:s,hp:i,maxHp:i})}spawnBoss(){this.bossSpawned=!0;const e=["boss_turret","boss_bulldozer","boss_toaster","boss_megatank"],t=this.mission.isEndless?e[Math.floor(this.waveIndex/5)%e.length]:this.mission.bossType,i=this.mission.isEndless?Math.round(900*(1+this.waveIndex*.28)):this.mission.bossHp,s=rE(this.palette,t);s.position.set(0,0,bi-3),this.scene.add(s),this.boss={bossType:t,group:s,name:this.mission.isEndless?`WAVE ${this.waveIndex} BOSS`:this.mission.bossName,hp:i,maxHp:i,targetZ:-9.8,vx:3.1*this.mission.enemySpeedScale,shootCooldown:1350,specialCooldown:3400,enraged:!1,chargeState:"idle",chargeTimerMs:0,flashTimer:0};const r={boss_turret:`SARGE: ${this.boss.name} — DODGE THE SALVO!`,boss_bulldozer:`SARGE: WATCH OUT — ${this.boss.name} CHARGES!`,boss_toaster:`SARGE: POP ${this.boss.name}'S OWN BARRELS!`,boss_megatank:`SARGE: ${this.boss.name} — ALL HANDS FIRE!`};this.showBanner(r[t],2200),nt.playExplosion(),this.pushHud()}updateGates(e,t){for(let i=this.gates.length-1;i>=0;i--){const s=this.gates[i];if(s.z+=t*e,s.group.position.z=s.z,s.popTimer>0){s.popTimer=Math.max(0,s.popTimer-e);const r=1+Math.sin(s.popTimer/.12*Math.PI)*.14;s.group.scale.set(r,r,1)}else s.group.scale.set(1,1,1);if(!s.consumed&&Math.abs(s.z-wt)<1.35&&Math.abs(this.playerX-s.x)<s.width*.54){s.consumed=!0;for(const l of this.gates)l.rowId===s.rowId&&(l.consumed=!0,l.group.visible=!1);const r=wi(s.spec),a=this.squadCount,o=$b(a,s.spec),c=o-a;if(this.squadCount=o,this.maxSquadReached=Math.max(this.maxSquadReached,this.squadCount),c<0&&(this.troopsLost+=Math.abs(c)),nt.playGatePass(r),this.addAirstrikeCharge(r?8:3),this.spawnPopup(this.playerX,2.2,wt,Ga(s.spec),r?"#80ff72":"#ff6b6b"),this.rebuildSquadFormation(),this.pushHud(),this.squadCount<=0){this.finishRun(!1);return}}s.z>qi&&(this.scene.remove(s.group),this.gates.splice(i,1))}}updateCrates(e,t){for(let i=this.crates.length-1;i>=0;i--){const s=this.crates[i];s.group.position.z+=t*e,s.group.position.z>qi&&(this.scene.remove(s.group),this.crates.splice(i,1))}}updateBarrels(e,t){for(let i=this.barrels.length-1;i>=0;i--){const s=this.barrels[i];s.group.position.z+=t*e,s.group.position.z>qi&&(this.scene.remove(s.group),this.barrels.splice(i,1))}}animateSquadTroopers(e,t,i){const s=Ft.clamp(-t*.032,-.26,.26),r=Ft.clamp(-t*.028,-.28,.28);for(let a=0;a<this.troopModels.length;a++){const o=this.troopModels[a],c=o.userData.baseX??0,l=o.userData.row??0;if(!this.reducedMotion&&l>0){const u=Ft.clamp(-t*.045*Math.min(l,4),-.65,.65);o.position.x=Ft.lerp(o.position.x,c+u,Math.min(1,e*9))}else o.position.x=c;o.rotation.y=this.reducedMotion?0:Ft.lerp(o.rotation.y,r,Math.min(1,e*10)),yu(o,this.marchPhase,{strideAmp:.72,bankLean:s,recoil:i,forwardLean:.14,reducedMotion:this.reducedMotion})}}updateEnemies(e,t){for(let i=this.enemies.length-1;i>=0;i--){const s=this.enemies[i];s.group.position.z+=s.speed*e;let r=0;if(s.group.position.z>bi+2.5&&s.group.position.z<wt+.5){const l=this.playerX-s.group.position.x,u=Math.max(1.2,wt-s.group.position.z),h=s.group.position.z>wt-11?1.45:1,d=s.kind==="tan_grunt"?1.85:s.kind==="tan_shield"?1.25:.92,f=Math.sign(l)*Math.min(Math.abs(l),d*h*e),g=Ft.clamp(s.group.position.x+f,-Mt+.55,Mt-.55);r=(g-s.group.position.x)/Math.max(.008,e),s.group.position.x=g;const x=Ft.clamp(Math.atan2(l,u)*.75,-.58,.58);s.group.rotation.y=Ft.lerp(s.group.rotation.y,x,Math.min(1,e*7))}let a=0;s.flashTimer>0&&(s.flashTimer-=t,a=Math.max(0,Math.min(1,s.flashTimer/110)),s.group.scale.y=s.flashTimer>0?1.12:1);const o=s.kind==="tan_grunt"?1.28:s.kind==="tan_shield"?.96:.82,c=s.kind==="tan_grunt"?.78:s.kind==="tan_shield"?.56:.48;if(yu(s.group,this.marchPhase*o,{strideAmp:c,bankLean:Ft.clamp(r*.04,-.22,.22),flinch:a,forwardLean:s.kind==="tan_grunt"?.16:.1,reducedMotion:this.reducedMotion}),s.kind==="tan_heavy"&&s.group.position.z>-14&&s.group.position.z<wt-4.2&&(s.shootTimer-=t,s.shootTimer<=0&&(s.shootTimer=2400,this.spawnProjectile({x:s.group.position.x,z:s.group.position.z+.8,vx:0,vz:11.2,damage:1,splashRadius:0,pierce:1,geo:this.enemyBulletGeo,mat:this.palette.bulletEnemy,isEnemy:!0}))),Math.abs(s.group.position.z-wt)<1.35&&Math.abs(s.group.position.x-this.playerX)<1.45){const l=s.kind==="tan_heavy"?2:1;if(this.destroyEnemy(i,!1),this.damageSquad(l),this.squadCount<=0)return;continue}s.group.position.z>qi&&this.destroyEnemy(i,!1)}}destroyEnemy(e,t){const i=this.enemies[e],s=i.group.position.x,r=i.group.position.z;if(this.scene.remove(i.group),this.enemies.splice(e,1),t){this.kills++,this.bumpStreak(1),this.addAirstrikeCharge(4.5),nt.playPlasticPop(),this.spawnPlasticBurst(s,r,this.palette.tanPlastic,6);const a=i.kind==="tan_heavy"?3:i.kind==="tan_shield"?2:1;for(let o=0;o<a;o++)this.spawnStud(s+(Math.random()-.5)*.9,r+(Math.random()-.5)*.9,4)}}updateBoss(e,t){if(!this.boss)return;const i=this.boss;if(i.flashTimer>0&&(i.flashTimer-=t,i.group.scale.setScalar(i.flashTimer>0?1.05:1)),!i.enraged&&i.hp<=i.maxHp*.5&&(i.enraged=!0,i.vx*=1.32,this.showBanner(`SARGE: ${i.name} ENRAGED!`,1500),nt.playExplosion(),this.triggerShake(160,.55)),i.group.position.z<i.targetZ&&i.chargeState==="idle"){i.group.position.z=Math.min(i.targetZ,i.group.position.z+5.2*e);return}if(i.bossType==="boss_bulldozer"&&i.chargeState!=="idle"){if(i.chargeTimerMs-=t,i.chargeState==="telegraph"){if(i.telegraphMesh){const s=i.telegraphMesh.material;s.opacity=.25+Math.abs(Math.sin(i.chargeTimerMs*.02))*.3}i.chargeTimerMs<=0&&(i.telegraphMesh&&(this.scene.remove(i.telegraphMesh),i.telegraphMesh=void 0),i.chargeState="charging",nt.playExplosion());return}if(i.chargeState==="charging"){if(i.group.position.z+=(i.enraged?18.5:15.5)*e,Math.abs(i.group.position.z-wt)<2&&Math.abs(i.group.position.x-this.playerX)<2.2){if(this.damageSquad(2),i.chargeState="returning",this.squadCount<=0)return}else i.group.position.z>=wt+1.2&&(i.chargeState="returning");return}if(i.chargeState==="returning"){i.group.position.z-=10.5*e,i.group.position.z<=i.targetZ&&(i.group.position.z=i.targetZ,i.chargeState="idle",i.specialCooldown=i.enraged?3400:4400);return}}if(i.group.position.x+=i.vx*e,i.group.position.x<-Mt+1.9?(i.group.position.x=-Mt+1.9,i.vx=Math.abs(i.vx)):i.group.position.x>Mt-1.9&&(i.group.position.x=Mt-1.9,i.vx=-Math.abs(i.vx)),i.shootCooldown-=t,i.shootCooldown<=0){const s=Math.max(880,1700-this.mission.id*42);i.shootCooldown=i.enraged?s*.78:s;let r;i.bossType==="boss_megatank"?r=i.enraged?[-2.4,-1.2,0,1.2,2.4]:[-1.8,0,1.8]:i.bossType==="boss_turret"&&i.enraged?r=[-1.7,0,1.7]:r=[-1.2,1.2];for(const a of r)this.spawnProjectile({x:i.group.position.x+a*.65,z:i.group.position.z+2,vx:a*1.15,vz:i.enraged?13:11.4,damage:1,splashRadius:0,pierce:1,geo:this.enemyBulletGeo,mat:this.palette.bulletEnemy,isEnemy:!0})}if(i.specialCooldown-=t,i.specialCooldown<=0)if(i.bossType==="boss_bulldozer"){i.chargeState="telegraph",i.chargeTimerMs=680;const s=wt-i.group.position.z+2,r=new ne(new Ci(3.8,s),new Sn({color:16717636,transparent:!0,opacity:.32}));r.rotation.x=-Math.PI/2,r.position.set(i.group.position.x,.06,(i.group.position.z+wt)/2),this.scene.add(r),i.telegraphMesh=r}else if(i.bossType==="boss_toaster"){i.specialCooldown=i.enraged?3200:4200;const s=Ft.clamp(i.group.position.x+(Math.random()-.5)*2.4,-Mt+1.2,Mt-1.2);this.spawnBarrel(s,i.group.position.z+2.2,28);const r=Math.max(18,Math.round(i.maxHp*.025));this.spawnEnemy("tan_grunt",Math.max(-Mt+1,i.group.position.x-2.1),i.group.position.z+1.8,r),this.spawnEnemy("tan_grunt",Math.min(Mt-1,i.group.position.x+2.1),i.group.position.z+1.8,r)}else if(i.bossType==="boss_megatank"){i.specialCooldown=5200;const s=this.nextRowId++;this.spawnGate({id:`boss-gate-${s}-L`,lane:"left",op:"add",value:-2,shotProgress:0,shotsPerIncrement:3,maxValue:10},s,i.group.position.z+2.8),this.spawnGate({id:`boss-gate-${s}-R`,lane:"right",op:"add",value:3,shotProgress:0,shotsPerIncrement:4,maxValue:12},s,i.group.position.z+2.8)}else i.specialCooldown=4500}updateProjectiles(e){for(let t=this.projectiles.length-1;t>=0;t--){const i=this.projectiles[t];if(i.mesh.position.x+=i.vx*e,i.mesh.position.z+=i.vz*e,i.mesh.position.z<bi-8||i.mesh.position.z>qi+2||Math.abs(i.mesh.position.x)>Mt+3){this.scene.remove(i.mesh),this.projectiles.splice(t,1);continue}if(i.isEnemy){if(Math.abs(i.mesh.position.x-this.playerX)<1.3&&Math.abs(i.mesh.position.z-wt)<1.15&&(this.scene.remove(i.mesh),this.projectiles.splice(t,1),this.damageSquad(1),this.squadCount<=0))return;continue}let s=!1;for(const r of this.gates)if(!(r.consumed||i.hitIds.has(r))&&Math.abs(i.mesh.position.x-r.x)<r.width*.5&&Math.abs(i.mesh.position.z-r.z)<.85){i.hitIds.add(r);const{incremented:a,flippedToPositive:o}=Zb(r.spec,1);if(this.refreshGateVisual(r,a),o?(this.gatesFlipped++,this.bumpStreak(2),this.addAirstrikeCharge(7),nt.playGateFlip(),this.spawnPopup(r.x,2.8,r.z,"FLIPPED!","#80ff72"),this.gatesFlipped===1&&this.showBanner("SARGE: GATE FLIPPED — MOVE IN!",1200)):a&&nt.playGateTick(r.spec.value),i.pierceLeft--,i.pierceLeft<=0){s=!0;break}}if(!s)for(let r=this.crates.length-1;r>=0;r--){const a=this.crates[r];if(!i.hitIds.has(a)&&Math.abs(i.mesh.position.x-a.group.position.x)<1.05&&Math.abs(i.mesh.position.z-a.group.position.z)<1.05){if(i.hitIds.add(a),a.hp-=i.damage,a.hpBarFill.scale.x=Math.max(.01,a.hp/a.maxHp),a.hp<=0){const o=wr[a.weaponId];this.activeWeapon=a.weaponId,nt.playCrateOpen(),this.spawnPlasticBurst(a.group.position.x,a.group.position.z,this.palette.woodCrate,8),this.spawnPopup(a.group.position.x,2.2,a.group.position.z,`${o.shortName}!`,"#ffeb3b"),this.scene.remove(a.group),this.crates.splice(r,1),this.pushHud()}if(i.pierceLeft--,i.pierceLeft<=0){s=!0;break}}}if(!s)for(let r=this.barrels.length-1;r>=0;r--){const a=this.barrels[r];if(!i.hitIds.has(a)&&Math.abs(i.mesh.position.x-a.group.position.x)<.95&&Math.abs(i.mesh.position.z-a.group.position.z)<.95){if(i.hitIds.add(a),a.hp-=i.damage,a.hp<=0){const o=a.group.position.x,c=a.group.position.z;this.scene.remove(a.group),this.barrels.splice(r,1),this.barrelsPopped++,this.createExplosion(o,c,4.4,110)}if(i.pierceLeft--,i.pierceLeft<=0){s=!0;break}}}if(!s)for(let r=this.enemies.length-1;r>=0;r--){const a=this.enemies[r];if(!i.hitIds.has(a)&&Math.abs(i.mesh.position.x-a.group.position.x)<.95&&Math.abs(i.mesh.position.z-a.group.position.z)<.95){if(i.hitIds.add(a),i.splashRadius>0){this.createExplosion(i.mesh.position.x,i.mesh.position.z,i.splashRadius,i.damage),s=!0;break}else if(a.hp-=i.damage,a.hpBarFill.scale.x=Math.max(.01,a.hp/a.maxHp),a.flashTimer=60,this.reducedMotion||(a.group.position.z-=.18),a.hp<=0&&this.destroyEnemy(r,!0),i.pierceLeft--,i.pierceLeft<=0){s=!0;break}}}if(!s&&this.boss&&!i.hitIds.has(this.boss)){const r=this.boss;Math.abs(i.mesh.position.x-r.group.position.x)<2.25&&Math.abs(i.mesh.position.z-r.group.position.z)<2.2&&(i.hitIds.add(r),r.hp-=i.damage,r.flashTimer=50,i.splashRadius>0&&this.spawnPlasticBurst(i.mesh.position.x,i.mesh.position.z,this.palette.goldStud,5),r.hp<=0&&this.handleBossDefeated(),s=!0)}s&&(this.scene.remove(i.mesh),this.projectiles.splice(t,1))}}handleBossDefeated(){if(!this.boss)return;const e=this.boss.group.position.x,t=this.boss.group.position.z;this.boss.telegraphMesh&&this.scene.remove(this.boss.telegraphMesh),this.scene.remove(this.boss.group),this.boss=null,this.bossesMelted++,nt.playExplosion(),this.reducedMotion||(this.hitstopMs=140,this.triggerShake(260,.85)),this.spawnPlasticBurst(e,t,this.palette.tanPlastic,18),this.spawnPlasticBurst(e,t,this.palette.goldStud,10);for(let i=0;i<14;i++)this.spawnStud(e+(Math.random()-.5)*2.8,t+(Math.random()-.5)*2.2,6);this.mission.isEndless?(this.bossSpawned=!1,this.waveIndex++,this.wavesCleared=this.waveIndex,this.waveTimerMs=2200,this.showBanner("SARGE: BOSS MELTED! +BONUS STUDS!",1600),this.pushHud()):(this.victoryPending=!0,this.victoryTimerMs=1350,this.wavesCleared=this.mission.waveCount,this.showBanner("SARGE: VICTORY! TAN BOSS MELTED!",1500))}createExplosion(e,t,i,s){nt.playExplosion(),this.triggerShake(120,.45);const r=new ne(new hi(.5,12,10),new Sn({color:16748288,transparent:!0,opacity:.78}));r.position.set(e,.7,t),this.scene.add(r),this.rings.push({mesh:r,maxRadius:i*.72,life:0,maxLife:.28}),this.spawnPlasticBurst(e,t,this.palette.redHazard,7);for(let a=this.barrels.length-1;a>=0;a--){const o=this.barrels[a];if(Math.hypot(e-o.group.position.x,t-o.group.position.z)<=i){const l=o.group.position.x,u=o.group.position.z;this.scene.remove(o.group),this.barrels.splice(a,1),this.barrelsPopped++,this.pendingChainExplosions.push({delayMs:80,x:l,z:u,radius:4.4,damage:110})}}for(let a=this.enemies.length-1;a>=0;a--){const o=this.enemies[a];Math.hypot(e-o.group.position.x,t-o.group.position.z)<=i&&(o.hp-=s,o.hpBarFill.scale.x=Math.max(.01,o.hp/o.maxHp),o.hp<=0&&this.destroyEnemy(a,!0))}this.boss&&Math.hypot(e-this.boss.group.position.x,t-this.boss.group.position.z)<=i+2&&(this.boss.hp-=s,this.boss.flashTimer=60,this.boss.hp<=0&&this.handleBossDefeated())}spawnStud(e,t,i){const s=Kn(this.currentSave),r=this.overdriveTimerMs>0?1.5:1,a=iE(this.palette);a.position.set(e,.65,t),this.scene.add(a),this.studs.push({group:a,vx:(Math.random()-.5)*3.6,vy:4.2+Math.random()*2.2,vz:(Math.random()-.5)*2.4,value:Math.max(1,Math.round(i*s.studValueMultiplier*r)),age:0})}updateStuds(e){const i=Kn(this.currentSave).studMagnetRadius*.042;for(let s=this.studs.length-1;s>=0;s--){const r=this.studs[s];r.age+=e,r.group.rotation.y+=e*6,r.vy-=14*e,r.group.position.x+=r.vx*e,r.group.position.y=Math.max(.35,r.group.position.y+r.vy*e),r.group.position.y<=.35&&r.vy<0&&(r.vy=-r.vy*.35),r.group.position.z+=r.vz*e;const a=this.playerX-r.group.position.x,o=wt-r.group.position.z,c=Math.hypot(a,o);if(c<i||r.age>.55||this.victoryPending){const l=this.victoryPending?26:r.age>.55?20:15;r.group.position.x+=a/Math.max(.01,c)*l*e,r.group.position.z+=o/Math.max(.01,c)*l*e}if(c<1.25){this.studsCollected+=r.value,nt.playStudCollect(),this.scene.remove(r.group),this.studs.splice(s,1);continue}r.group.position.z>qi&&(this.scene.remove(r.group),this.studs.splice(s,1))}}damageSquad(e){const i=Kn(this.currentSave).armorSaveChance+(this.activeSpecialists.includes("medic")?.12:0),{actualLoss:s,nextAccum:r}=Xb(e,i,this.armorShieldAccum);if(this.armorShieldAccum=r,s===0){this.spawnPopup(this.playerX,2.1,wt,"PLASTIC DEFLECT!","#80deea");return}this.killStreak=0,this.troopsLost+=s,this.squadCount=Math.max(0,this.squadCount-s),nt.playPlasticPop(),this.spawnPlasticBurst(this.playerX,wt,this.palette.greenPlastic,6),this.triggerShake(100,.35),this.rebuildSquadFormation(),this.pushHud(),this.squadCount<=0&&this.finishRun(!1)}changeSquadCount(e,t,i){this.squadCount=Math.max(0,Math.min(xh,this.squadCount+e)),this.maxSquadReached=Math.max(this.maxSquadReached,this.squadCount),this.spawnPopup(this.playerX,2.2,wt,t,i),this.rebuildSquadFormation()}addAirstrikeCharge(e){const t=Kn(this.currentSave);this.airstrikeCharge=Math.min(100,this.airstrikeCharge+e*t.airstrikeChargeMultiplier)}spawnPlasticBurst(e,t,i,s){if(this.reducedMotion)return;const r=oE();for(let a=0;a<s;a++){const o=new ne(r,i);o.position.set(e,.75,t),this.scene.add(o);const c=Math.random()*Math.PI*2,l=2.5+Math.random()*4.5;this.particles.push({mesh:o,vx:Math.cos(c)*l,vy:3.5+Math.random()*3.5,vz:Math.sin(c)*l,rotSpeed:(Math.random()-.5)*14,life:0,maxLife:.45+Math.random()*.25})}}spawnPopup(e,t,i,s,r){const a=Ts(s,r,null,40);a.position.set(e,t,i),a.scale.set(3.2,1,1),this.scene.add(a),this.popups.push({sprite:a,life:0,maxLife:.65})}updateEffects(e){for(let t=this.particles.length-1;t>=0;t--){const i=this.particles[t];i.life+=e,i.vy-=15*e,i.mesh.position.x+=i.vx*e,i.mesh.position.y=Math.max(.1,i.mesh.position.y+i.vy*e),i.mesh.position.z+=i.vz*e,i.mesh.rotation.x+=i.rotSpeed*e,i.mesh.rotation.y+=i.rotSpeed*e,i.mesh.scale.setScalar(Math.max(.01,1-i.life/i.maxLife)),i.life>=i.maxLife&&(this.scene.remove(i.mesh),this.particles.splice(t,1))}for(let t=this.popups.length-1;t>=0;t--){const i=this.popups[t];i.life+=e,i.sprite.position.y+=2.2*e,i.sprite.material.opacity=Math.max(0,1-i.life/i.maxLife),i.life>=i.maxLife&&(this.scene.remove(i.sprite),this.popups.splice(t,1))}for(let t=this.rings.length-1;t>=0;t--){const i=this.rings[t];i.life+=e;const s=i.life/i.maxLife,r=1+s*i.maxRadius*2;i.mesh.scale.setScalar(r),i.mesh.material.opacity=Math.max(0,.78*(1-s)),i.life>=i.maxLife&&(this.scene.remove(i.mesh),this.rings.splice(t,1))}}finishRun(e){if(this.mode==="ended")return;this.mode="ended",e?nt.playVictoryBugle():nt.playDefeat();const t={missionId:this.mission.id,victory:e,wavesCleared:this.wavesCleared,endingSquad:this.squadCount,maxSquad:this.maxSquadReached,kills:this.kills,gatesFlipped:this.gatesFlipped,barrelsPopped:this.barrelsPopped,airstrikesUsed:this.airstrikesUsed,bossesMelted:this.bossesMelted,studsCollected:this.studsCollected,troopsLost:this.troopsLost};this.pushHud(),this.callbacks.onRunComplete(t)}pushHud(){this.callbacks.onHudUpdate({mode:this.mode,missionId:this.mission.id,missionTitle:this.mission.title,operationName:this.mission.operationName,waveCurrent:Math.min(this.mission.waveCount,Math.max(1,this.waveIndex)),waveTotal:this.mission.waveCount,isEndless:this.mission.isEndless,squadCount:this.squadCount,studsCollected:this.studsCollected,activeWeapon:this.activeWeapon,airstrikeCharge:Math.floor(this.airstrikeCharge),bossName:this.boss?this.boss.name:null,bossHp:this.boss?Math.max(0,Math.ceil(this.boss.hp)):0,bossMaxHp:this.boss?this.boss.maxHp:0,bannerText:this.bannerText,streak:this.killStreak,overdriveActive:this.overdriveTimerMs>0})}}const uE={stud:'<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><path d="M12 7.5v9"/>',helmet:'<path d="M4 14a8 8 0 0 1 16 0v2H4z"/><path d="M3 16h18"/><path d="M9 16v3h6v-3"/>',map:'<path d="M3 6.5 9 4l6 2.5L21 4v13.5L15 20l-6-2.5L3 20z"/><path d="M9 4v13.5"/><path d="M15 6.5V20"/>',wrench:'<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4l-5 5a1.8 1.8 0 0 0 2.6 2.6l5-5a4 4 0 0 0 5.4-5.4l-2.3 2.3-2.6-2.6z"/>',medal:'<path d="M8 3h8l-2 6h-4z"/><circle cx="12" cy="15" r="5"/><path d="M12 12.6v4.8"/>',weapon:'<path d="M3 11h13l3-2v4l-3-1H9l-1 4H5l1-5H3z"/><path d="M11 11V8h3"/>',plane:'<path d="M12 3v18"/><path d="M4 10l8-2 8 2"/><path d="M8 18l4-1.5 4 1.5"/>',pause:'<rect x="6.5" y="5" width="3.8" height="14" rx="1"/><rect x="13.7" y="5" width="3.8" height="14" rx="1"/>',close:'<path d="M6 6l12 12M18 6 6 18"/>',sound:'<path d="M4 10v4h4l5 4V6L8 10z"/><path d="M17 9a4 4 0 0 1 0 6"/><path d="M19.5 6.5a7.5 7.5 0 0 1 0 11"/>',haptics:'<rect x="8" y="4" width="8" height="16" rx="2"/><path d="M4.5 8.5v7"/><path d="M19.5 8.5v7"/>',motion:'<circle cx="12" cy="12" r="7.5"/><path d="M8.5 12h7"/><path d="M12 8.5v7"/>',target:'<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4"/><circle cx="12" cy="12" r="1.2" fill="currentColor"/>',infinity:'<path d="M18.2 8.5a3.5 3.5 0 1 1 0 7c-2.5 0-4.2-3.5-6.2-3.5S8.3 15.5 5.8 15.5a3.5 3.5 0 1 1 0-7c2.5 0 4.2 3.5 6.2 3.5s3.7-3.5 6.2-3.5z"/>',boss:'<path d="M5 13a7 7 0 0 1 14 0v3l-2 2H7l-2-2z"/><circle cx="9.5" cy="12.5" r="1.3" fill="currentColor"/><circle cx="14.5" cy="12.5" r="1.3" fill="currentColor"/><path d="M9.5 16.5h5"/>',starFull:'<path fill="currentColor" d="M12 3.2 14.7 8.7l6.1.9-4.4 4.3 1 6.1L12 17.1 6.6 20l1-6.1-4.4-4.3 6.1-.9z"/>',starEmpty:'<path d="M12 3.2 14.7 8.7l6.1.9-4.4 4.3 1 6.1L12 17.1 6.6 20l1-6.1-4.4-4.3 6.1-.9z"/>',chevron:'<path d="M5 14.5 12 8.5l7 6"/><path d="M5 19 12 13l7 6"/>'};function We(n,e="ui-icon"){return`<svg class="${e}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${uE[n]}</svg>`}function Tu(n,e=3){let t="";for(let i=0;i<e;i++)t+=We(i<n?"starFull":"starEmpty","star-icon");return`<span class="stars-inline" aria-label="${n} of ${e} stars">${t}</span>`}class dE{root;save;sceneApi=null;hud=null;drawer=null;armoryTab="upgrades";lastOutcome=null;mountedView="none";mountedDrawer=null;constructor(e,t){this.root=e,this.save=t,this.root.addEventListener("click",i=>this.handleClick(i)),window.addEventListener("keydown",i=>this.handleKeyDown(i))}attachScene(e){this.sceneApi=e,this.sceneApi.applySettings(this.save),this.render(!0)}onHudUpdate(e){this.hud=e;const t=e.mode==="playing"||e.mode==="paused";if(t&&this.mountedView==="combat"&&this.drawer===this.mountedDrawer){this.patchCombatHud(e);return}(this.drawer===null||t)&&this.render(!0)}onRunComplete(e){const t=g_(this.save,e);this.save=t.state,xl(this.save),this.lastOutcome={result:e,outcome:t},this.drawer="debrief",this.render(!0)}updateSave(e){this.save=e,xl(this.save),this.sceneApi?.applySettings(this.save),this.render(!0)}handleKeyDown(e){if(e.key==="Escape")if(this.drawer&&this.drawer!=="debrief"){e.preventDefault();const t=this.drawer==="pause";this.drawer=null,t&&this.sceneApi?.setPaused(!1),this.render(!0)}else!this.drawer&&this.hud?.mode==="playing"&&(e.preventDefault(),this.drawer="pause",this.sceneApi?.setPaused(!0),this.render(!0))}handleClick(e){const t=e.target?.closest("[data-action]");if(!t)return;switch(nt.unlock(),t.dataset.action){case"deploy-next":{nt.playUiClick(),this.drawer=null,this.sceneApi?.startMission(this.save.highestMissionUnlocked,this.save),this.render(!0);break}case"deploy-mission":{const s=Number(t.dataset.id??"1");nt.playUiClick(),this.drawer=null,this.sceneApi?.startMission(s,this.save),this.render(!0);break}case"open-drawer":{nt.playUiClick(),this.drawer=t.dataset.drawer??null,this.drawer==="pause"&&this.sceneApi?.setPaused(!0),this.render(!0);break}case"close-drawer":{nt.playUiClick();const s=this.drawer==="pause";this.drawer=null,s&&this.sceneApi?.setPaused(!1),this.render(!0);break}case"return-camp":{nt.playUiClick(),this.drawer=null,this.sceneApi?.enterAttractMode(this.save),this.render(!0);break}case"airstrike":{this.sceneApi?.triggerAirstrike();break}case"armory-tab":{nt.playUiClick(),this.armoryTab=t.dataset.tab??"upgrades",this.render(!0);break}case"buy-upgrade":{const s=t.dataset.id,r=h_(this.save,s);r&&(nt.playCrateOpen(),this.updateSave(r),this.hud?.mode==="attract"&&this.sceneApi?.enterAttractMode(r));break}case"weapon-action":{const s=t.dataset.id,r=f_(this.save,s);r&&(nt.playCrateOpen(),this.updateSave(r));break}case"specialist-action":{const s=t.dataset.id,r=p_(this.save,s);r&&(nt.playCrateOpen(),this.updateSave(r),this.hud?.mode==="attract"&&this.sceneApi?.enterAttractMode(r));break}case"toggle-setting":{nt.playUiClick();const s=t.dataset.key,r={...this.save,settings:{...this.save.settings,[s]:!this.save.settings[s]}};this.updateSave(r);break}}}render(e){if(!e)return;const t=this.hud?.mode??"attract",i=t==="playing"||t==="paused",s=i?this.renderCombatHud():this.renderTitleCamp(),r=this.renderDrawer();this.root.innerHTML=`${s}${r}`,this.mountedView=i?"combat":"camp",this.mountedDrawer=this.drawer,i&&this.hud&&this.patchCombatHud(this.hud),this.drawer&&this.root.querySelector('[role="dialog"] button')?.focus({preventScroll:!0})}patchCombatHud(e){const t=(h,d)=>{const f=this.root.querySelector(`[data-hud="${h}"]`);f&&f.textContent!==d&&(f.textContent=d)};t("squad",String(e.squadCount)),t("wave",e.isEndless?`ENDLESS W${e.waveCurrent}`:`M${e.missionId} • WAVE ${e.waveCurrent}/${e.waveTotal}`),t("studs",String(e.studsCollected));const i=e.isEndless?100:Math.min(100,Math.round(e.waveCurrent/Math.max(1,e.waveTotal)*100)),s=this.root.querySelector('[data-hud="waveBar"]');s&&(s.style.width=`${i}%`);const r=this.root.querySelector('[data-hud="bossCard"]');if(r&&(r.hidden=!e.bossName,e.bossName)){t("bossName",e.bossName),t("bossHp",`${e.bossHp} / ${e.bossMaxHp}`);const h=this.root.querySelector('[data-hud="bossBar"]');if(h){const d=Math.max(0,Math.round(e.bossHp/Math.max(1,e.bossMaxHp)*100));h.style.width=`${d}%`}}const a=this.root.querySelector('[data-hud="banner"]');a&&(a.hidden=!e.bannerText,e.bannerText&&a.textContent!==e.bannerText&&(a.textContent=e.bannerText));const o=this.root.querySelector('[data-hud="streakPill"]');if(o){const h=e.overdriveActive||e.streak>=4;if(o.hidden=!h,h){o.classList.toggle("overdrive",e.overdriveActive);const d=e.overdriveActive?`OVERDRIVE • ${e.streak}x`:`STREAK ${e.streak}x`;o.textContent!==d&&(o.textContent=d)}}t("weapon",wr[e.activeWeapon].shortName);const c=this.root.querySelector('[data-hud="airBtn"]'),l=e.airstrikeCharge>=100;c&&c.classList.toggle("ready",l),t("airLabel",l?"AIRSTRIKE!":`AIR ${e.airstrikeCharge}%`);const u=this.root.querySelector('[data-hud="airBar"]');u&&(u.style.width=`${e.airstrikeCharge}%`)}renderTitleCamp(){const e=ha(this.save.xp),t=Cs(this.save.highestMissionUnlocked),i=Ml(this.save),s=Object.values(this.save.missionStars).reduce((r,a)=>r+a,0);return`
      <header class="pointer-auto">
        <div class="top-strip">
          <div class="pill" aria-label="Military Rank">
            ${We("chevron","ui-icon-sm")}
            <span>${e.current.title}</span>
          </div>
          <div class="pill pill-gold tabular" aria-label="Plastic Studs">
            ${We("stud","ui-icon-sm")}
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
          ${i.canAffordSomething?`${We("wrench","ui-icon-sm")}<span>MOTOR POOL READY: ${i.closestLabel} available</span>`:`${We("target","ui-icon-sm")}<span>NEXT GOAL: ${i.studsNeeded} Studs for ${i.closestLabel} • ${s}/36 Stars</span>`}
        </div>

        <button class="btn-deploy" data-action="deploy-next" type="button">
          <span>DEPLOY — MISSION ${t.id}</span>
          <small>${t.title.toUpperCase()} • ${u_[t.biome].name.toUpperCase()}</small>
        </button>

        <div class="nav-row">
          <button class="nav-btn" data-action="open-drawer" data-drawer="missions" type="button">
            ${We("map")}
            <span>MISSIONS</span>
          </button>
          <button class="nav-btn" data-action="open-drawer" data-drawer="armory" type="button">
            ${i.canAffordSomething?'<span class="badge-dot" aria-hidden="true"></span>':""}
            ${We("wrench")}
            <span>MOTOR POOL</span>
          </button>
          <button class="nav-btn" data-action="open-drawer" data-drawer="medals" type="button">
            ${We("medal")}
            <span>MEDALS</span>
          </button>
        </div>
      </nav>
    `}renderCombatHud(){return`
      <div class="combat-top pointer-auto">
        <div class="combat-row">
          <div class="pill tabular" aria-label="Squad Count">
            ${We("helmet","ui-icon-sm")}
            <span data-hud="squad">3</span>
          </div>

          <div class="wave-meter">
            <div class="wave-meter-label tabular">
              <span data-hud="wave">M1 • WAVE 1/4</span>
              <span class="stud-inline">${We("stud","ui-icon-sm")}<span data-hud="studs">0</span></span>
            </div>
            <div class="bar-track">
              <div class="bar-fill-green" data-hud="waveBar" style="width:25%"></div>
            </div>
          </div>

          <button class="icon-btn" data-action="open-drawer" data-drawer="pause" aria-label="Pause Game" type="button">
            ${We("pause")}
          </button>
        </div>

        <div class="boss-bar-card" data-hud="bossCard" hidden>
          <div class="boss-bar-head tabular">
            <span class="boss-title-wrap">${We("boss","ui-icon-sm")}<span data-hud="bossName"></span></span>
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
          ${We("weapon","ui-icon-sm")}
          <span data-hud="weapon">M16 RIFLE</span>
        </div>

        <button
          class="airstrike-btn"
          data-hud="airBtn"
          data-action="airstrike"
          type="button"
          aria-label="Call Tactical Airstrike"
        >
          <span class="airstrike-label">${We("plane","ui-icon-sm")}<span data-hud="airLabel">AIR 0%</span></span>
          <div class="bar-track bar-track-thin">
            <div class="bar-fill-green" data-hud="airBar" style="width:0%"></div>
          </div>
        </button>
      </div>
    `}renderDrawer(){return this.drawer?this.drawer==="missions"?this.renderMissionsDrawer():this.drawer==="armory"?this.renderArmoryDrawer():this.drawer==="medals"?this.renderMedalsDrawer():this.drawer==="pause"?this.renderPauseDrawer():this.drawer==="debrief"?this.renderDebriefModal():"":""}renderMissionsDrawer(){const e=(this.save.missionStars[3]??0)>=1;let t="";const i=eo.map(s=>{const r=s.id<=this.save.highestMissionUnlocked,a=this.save.missionStars[String(s.id)]??0,o=s.operationName!==t?`<div class="biome-header">${s.operationName}</div>`:"";return t=s.operationName,`
        ${o}
        <div class="card-item ${r?"":"locked"}">
          <div class="card-info">
            <h3>M${s.id}: ${s.title}</h3>
            <p>Boss: ${s.bossName} • Bonus: ${s.clearBonusStuds} Studs</p>
            <div class="card-meta-row">${Tu(a,3)}</div>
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
            <h2 class="drawer-title">${We("map")}<span>CAMPAIGN MAP</span></h2>
            <button class="icon-btn" data-action="close-drawer" aria-label="Close" type="button">${We("close")}</button>
          </div>
          <div class="drawer-body">
            <div class="card-item ${e?"equipped":"locked"}">
              <div class="card-info">
                <h3>${We("infinity","ui-icon-sm")}<span>${bd.title}</span></h3>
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
    `}renderArmoryDrawer(){let e="";return this.armoryTab==="upgrades"?e=rc.map(t=>{const i=this.save.upgrades[t.id],s=i>=t.maxLevel,r=ac(t,i),a=!s&&this.save.studs>=r,o=Array.from({length:t.maxLevel},(c,l)=>`<span class="pip ${l<i?"filled":""}"></span>`).join("");return`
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
              ${s?"MAXED":`${We("stud","ui-icon-sm")}<span>${r}</span>`}
            </button>
          </div>
        `}).join(""):this.armoryTab==="weapons"?e=Qr.map(t=>{const i=this.save.unlockedWeapons.includes(t.id),s=this.save.equippedWeapon===t.id,r=!i&&this.save.studs>=t.unlockCost;return`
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
              ${s?"EQUIPPED":i?"EQUIP":`${We("stud","ui-icon-sm")}<span>${t.unlockCost}</span>`}
            </button>
          </div>
        `}).join(""):e=sc.map(t=>{const i=this.save.unlockedSpecialists.includes(t.id),s=this.save.activeSpecialists.includes(t.id),r=!i&&this.save.studs>=t.unlockCost;return`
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
              ${s?"ACTIVE":i?"DEPLOY":`${We("stud","ui-icon-sm")}<span>${t.unlockCost}</span>`}
            </button>
          </div>
        `}).join(""),`
      <div class="drawer-backdrop pointer-auto">
        <div class="drawer-sheet" role="dialog" aria-modal="true" aria-label="Motor Pool Armory">
          <div class="drawer-head">
            <h2 class="drawer-title">${We("wrench")}<span>MOTOR POOL • ${this.save.studs}</span></h2>
            <button class="icon-btn" data-action="close-drawer" aria-label="Close" type="button">${We("close")}</button>
          </div>
          <div class="drawer-tabs" role="tablist">
            <button class="tab-btn ${this.armoryTab==="upgrades"?"active":""}" role="tab" aria-selected="${this.armoryTab==="upgrades"}" data-action="armory-tab" data-tab="upgrades" type="button">UPGRADES</button>
            <button class="tab-btn ${this.armoryTab==="weapons"?"active":""}" role="tab" aria-selected="${this.armoryTab==="weapons"}" data-action="armory-tab" data-tab="weapons" type="button">WEAPONS</button>
            <button class="tab-btn ${this.armoryTab==="specialists"?"active":""}" role="tab" aria-selected="${this.armoryTab==="specialists"}" data-action="armory-tab" data-tab="specialists" type="button">SQUAD</button>
          </div>
          <div class="drawer-body">${e}</div>
        </div>
      </div>
    `}renderMedalsDrawer(){const e=ha(this.save.xp),t=to.map(i=>{const s=this.save.earnedMedals.includes(i.id);return`
        <div class="card-item ${s?"equipped":"locked"}">
          <div class="card-info">
            <h3>${We("medal","ui-icon-sm")}<span>${i.name}</span></h3>
            <p>${i.description}</p>
          </div>
          <div class="pill pill-gold pill-compact tabular">
            ${s?"EARNED":`${We("stud","ui-icon-sm")}<span>+${i.rewardStuds}</span>`}
          </div>
        </div>
      `}).join("");return`
      <div class="drawer-backdrop pointer-auto">
        <div class="drawer-sheet" role="dialog" aria-modal="true" aria-label="Field Medals and Settings">
          <div class="drawer-head">
            <h2 class="drawer-title">${We("medal")}<span>SERVICE RECORD</span></h2>
            <button class="icon-btn" data-action="close-drawer" aria-label="Close" type="button">${We("close")}</button>
          </div>
          <div class="drawer-body">
            <div class="card-item equipped">
              <div class="card-info">
                <h3>${We("chevron","ui-icon-sm")}<span>${e.current.title} (${this.save.xp} XP)</span></h3>
                <p>Kills: ${this.save.stats.totalKills} • Gates Flipped: ${this.save.stats.totalGatesFlipped} • Max Swarm: ${this.save.stats.maxSquadReached}</p>
              </div>
            </div>

            <div class="biome-header">SETTINGS</div>
            <div class="toggle-row">
              <span class="toggle-label">${We("sound","ui-icon-sm")}<span>Retro Sound Effects</span></span>
              <button class="btn-action secondary btn-toggle" data-action="toggle-setting" data-key="soundEnabled" aria-pressed="${this.save.settings.soundEnabled}" type="button">
                ${this.save.settings.soundEnabled?"ON":"OFF"}
              </button>
            </div>
            <div class="toggle-row">
              <span class="toggle-label">${We("haptics","ui-icon-sm")}<span>Tactile Haptics</span></span>
              <button class="btn-action secondary btn-toggle" data-action="toggle-setting" data-key="hapticsEnabled" aria-pressed="${this.save.settings.hapticsEnabled}" type="button">
                ${this.save.settings.hapticsEnabled?"ON":"OFF"}
              </button>
            </div>
            <div class="toggle-row">
              <span class="toggle-label">${We("motion","ui-icon-sm")}<span>Reduced Motion</span></span>
              <button class="btn-action secondary btn-toggle" data-action="toggle-setting" data-key="reducedMotion" aria-pressed="${this.save.settings.reducedMotion}" type="button">
                ${this.save.settings.reducedMotion?"ON":"OFF"}
              </button>
            </div>

            <div class="biome-header">FIELD MEDALS (${this.save.earnedMedals.length}/${to.length})</div>
            ${t}
          </div>
        </div>
      </div>
    `}renderPauseDrawer(){return`
      <div class="drawer-backdrop pointer-auto">
        <div class="debrief-card" role="dialog" aria-modal="true" aria-label="Game Paused">
          <h2 class="debrief-stamp win">PAUSED</h2>
          <div class="toggle-row">
            <span class="toggle-label">${We("sound","ui-icon-sm")}<span>Sound Effects</span></span>
            <button class="btn-action secondary btn-toggle" data-action="toggle-setting" data-key="soundEnabled" aria-pressed="${this.save.settings.soundEnabled}" type="button">
              ${this.save.settings.soundEnabled?"ON":"OFF"}
            </button>
          </div>
          <div class="toggle-row">
            <span class="toggle-label">${We("motion","ui-icon-sm")}<span>Reduced Motion</span></span>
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
    `}renderDebriefModal(){if(!this.lastOutcome)return"";const{result:e,outcome:t}=this.lastOutcome,i=ha(this.save.xp),s=Ml(this.save),r=e.missionId===0?0:Math.min(12,e.missionId+1),a=e.missionId===0?`WAVE ${e.wavesCleared}`:Tu(t.starsEarned,3);return`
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
              <strong class="text-brass">${We("stud","ui-icon-sm")}<span>+${t.totalStudsGained}</span></strong>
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
              <strong>${We("helmet","ui-icon-sm")}<span>${e.maxSquad}</span></strong>
            </div>
          </div>

          ${t.newlyEarnedMedals.length>0?`<div class="zeigarnik-bar">${We("medal","ui-icon-sm")}<span>NEW MEDAL: ${t.newlyEarnedMedals.map(o=>`${o.name} (+${o.rewardStuds})`).join(", ")}</span></div>`:""}
          ${t.unlockedEndless?`<div class="zeigarnik-bar">${We("infinity","ui-icon-sm")}<span>ENDLESS TOYBOX MODE UNLOCKED</span></div>`:""}
          ${s.canAffordSomething?`<div class="zeigarnik-bar">${We("wrench","ui-icon-sm")}<span>Motor Pool ready: ${s.closestLabel}</span></div>`:""}

          ${e.victory&&e.missionId>0&&e.missionId<12?`<button class="btn-deploy" data-action="deploy-mission" data-id="${r}" type="button">
                   <span>NEXT — MISSION ${r}</span>
                 </button>`:`<button class="btn-deploy" data-action="deploy-mission" data-id="${e.missionId}" type="button">
                   <span>REDEPLOY NOW</span>
                 </button>`}

          <div class="debrief-actions">
            <button class="btn-action" data-action="open-drawer" data-drawer="armory" type="button">${We("wrench","ui-icon-sm")}<span>MOTOR POOL</span></button>
            <button class="btn-action secondary" data-action="return-camp" type="button">BASE CAMP</button>
          </div>
        </div>
      </div>
    `}}function hE(){const n=document.getElementById("game-stage"),e=document.getElementById("ui-layer");if(!n||!e)throw new Error("Missing #game-stage or #ui-layer root elements.");const t=d_();t.stats.runsPlayed===0&&window.matchMedia?.("(prefers-reduced-motion: reduce)").matches&&(t.settings.reducedMotion=!0),nt.setSettings(t.settings.soundEnabled,t.settings.hapticsEnabled);const i=new dE(e,t),s=new lE(n,{onHudUpdate:r=>i.onHudUpdate(r),onRunComplete:r=>i.onRunComplete(r)},t);i.attachScene(s)}hE();
