var y,ze,S,Y,O,Ce,V,Se,se,ee,De,Q=Symbol.for("pv"),R={},G=[],ut=/^m(i|n|o|s|text|space)$/,X=Array.isArray,re=G.slice,H=Object.assign;function P(t){t&&t.parentNode&&t.remove()}function te(t,e,n){var _,c,o,a={},s=arguments.length;for(o in e)o=="key"?_=e[o]:o=="ref"&&typeof t!="function"?c=e[o]:a[o]=e[o];return s>2&&(a.children=s>3?re.call(arguments,2):n),L(t,a,_,c,null)}function L(t,e,n,_,c){var o={type:t,props:e,key:n,ref:_,__k:null,__:null,__b:0,__e:null,__c:null,constructor:Q,__v:c||++ze,__i:-1,__u:0};return!c&&y.vnode&&y.vnode(o),o}function Z(t){return t.children}function I(t,e){this.props=t,this.context=e,this.__g=0}function D(t,e){if(e==null)return t.__&&D(t.__,t.__i+1);for(var n;e<t.__k.length;e++)if((n=t.__k[e])&&n.__e)return n.__e;return typeof t.type!="function"||t.props.__P?null:D(t)}function ht(t){var e,n=t.__v,_=n.__e,c=[],o=[],a=t.__P;a&&((e=H({constructor:Q},n)).__v=n.__v+1,y.vnode&&y.vnode(e),le(a,e,n,t.__n,a.namespaceURI,32&n.__u?[_]:null,c,_||D(n),32&n.__u,o),e.__v=n.__v,e.__.__k[e.__i]=e,qe(c,e,o),n.__=n.__e=null,e.__e!=_&&Ne(e))}function Ne(t){if((t=t.__)&&t.__c&&!t.props.__P)return t.__e=null,t.__k.some(function(e){return e&&(t.__e=e.__e)}),Ne(t)}function ne(t){(8&t.__g||(t.__g|=8,S.push(t),O++))&&Y==y.debounceRendering||((Y=y.debounceRendering)||queueMicrotask)(Ae)}function Ae(){try{for(var t,e=1;S.length;)S.length>e&&S.sort(Ce),t=S.shift(),e=S.length,8&t.__g&&ht(t)}finally{(O=S.length)&&(Y||queueMicrotask)(Ae)}}function Pe(t,e,n,_,c,o,a,s,u,p,r){var k,l,i,h,w,d,v=_.__k||G,f=e.length;for(u=dt(n,e,v,u,f),k=0;k<f;k++)(i=n.__k[k])!=null&&(l=~i.__i&&v[i.__i]||R,i.__i=k,d=le(t,i,l,c,o,a,s,u,p,r),h=i.__e,(l.ref!=i.ref||8&l.__u)&&(l.ref&&ue(l.ref,null,i,l),i.ref&&r.push(i.ref,i.__c||h,i)),w=w||h,4&i.__u?(u=He(i,u,t,!l.__v),l.__e&&(l.__e=null)):typeof i.type=="function"&&d!==void 0?u=d:h&&(u=h.nextSibling),i.__u&=-21);return n.__e=w,u}function dt(t,e,n,_,c){var o,a,s,u,p,r,k,l,i,h=n.length,w=h,d=0,v=0,f=t.__k=Array(c);for(o=0;o<c;o++)(a=e[o])!=null&&typeof a!="boolean"&&typeof a!="function"?(typeof a!="object"||a.constructor===String?a=f[o]=L(null,a):X(a)?a=f[o]=L(Z,{children:a}):a.constructor===Q&&a.__b?a=f[o]=L(a.type,a.props,a.key,a.ref,a.__v):f[o]=a,u=o+d,a.__=t,a.__b=t.__b+1,s=null,~(p=a.__i=ft(a,n,u,w))&&(w--,(s=n[p])&&(s.__u|=2)),s&&s.__v?(a.__u|=16,p==u-1?d--:p==u+1?d++:p!=u&&(p>u?d--:d++,v=1)):(~p||(c>h?d--:c<h&&d++),typeof a.type!="function"&&(a.__u|=4))):f[o]=null;if(v){for(r=[],k=[],o=0;o<c;o++)if((a=f[o])&&16&a.__u){for(d=0,l=r.length;d<l;)r[i=d+l>>1]<a.__i?d=i+1:l=i;r[d]=a.__i,k[o]=d+1}for(d=r.length;o--;)k[o]&&(k[o]==d?d--:f[o].__u|=4)}if(w)for(o=0;o<h;o++)!(s=n[o])||2&s.__u||(s.__e==_&&(_=D(s)),he(s,s));return _}function He(t,e,n,_){var c,o,a,s;if(typeof t.type=="function"){if(t.props.__P)return e;if(c=t.__k)for(o=0;o<c.length;o++)c[o]&&(c[o].__=t,e=He(c[o],e,n,!1));return e}for(e&&!e.parentNode&&(e=D(t))&&!e.parentNode&&(e=null),a=t.__e,s=e;s&&s.nodeType==8;)s=s.nextSibling;for(a!=s&&(!_&&n.moveBefore&&a.parentNode?n.moveBefore(a,e):n.insertBefore(a,e||null)),e=a;(e=e&&e.nextSibling)&&e.nodeType==8&&!e.data.startsWith("$s"););return e}function We(t,e){return e=e||[],t!=null&&typeof t!="boolean"&&(X(t)?t.some(function(n){We(n,e)}):e.push(t)),e}function ft(t,e,n,_){var c,o=t.key,a=t.type,s=e[n],u=s&&!(2&s.__u);if(s===null&&o==null||u&&o==s.key&&a==s.type)return n;if(_>(u?1:0)){for(c=n-1;c>=0;c--)if((s=e[c])&&!(2&s.__u)&&o==s.key&&a==s.type)return c;for(c=n+1;c<e.length;c++)if((s=e[c])&&!(2&s.__u)&&o==s.key&&a==s.type)return c}return-1}function pe(t,e,n){n==null&&(n=""),e[0]=="-"?t.setProperty(e,n):t[e]=n}function F(t,e,n,_,c){var o,a;if(e=="style")if(typeof n=="string")t.style.cssText=n;else{if(typeof _=="string"&&(t.style.cssText=_=""),_)for(e in _)n&&e in n||pe(t.style,e);if(n)for(e in n)_&&n[e]==_[e]||pe(t.style,e,n[e])}else if(e[0]=="o"&&e[1]=="n")typeof n!="function"&&(n=null),typeof _!="function"&&(_=null),(t.__e||(t.__e={}))[e]=n,n&&_||(a=ee[e]||(ee[e]=pt(e)),(t.__a||(t.__a={}))[e]=se,o=e!=(e=e.replace(Se,"$1")),(e=e.slice(2))[0]<"a"&&(e=e.toLowerCase()),n?t.addEventListener(e,a,o):t.removeEventListener(e,a,o));else{if(c=="http://www.w3.org/2000/svg")e=e.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if(e!="width"&&e!="height"&&e!="href"&&e!="list"&&e!="form"&&e!="tabIndex"&&e!="download"&&e!="rowSpan"&&e!="colSpan"&&e!="role"&&e!="popover"&&e in t)try{return void(t[e]=n??"")}catch{}if(typeof n=="function")return;n==null||n===!1&&e[4]!="-"?t.removeAttribute(e):t.setAttribute(e,e=="popover"&&n==1?"":n)}}function pt(t){return function(e){var n=this.__e;if(n){if(n=n[t],e[V]==null)e[V]=se++;else if(e[V]<this.__a[t])return;return n(y.event?y.event(e):e)}}}function le(t,e,n,_,c,o,a,s,u,p){var r,k,l,i,h,w,d,v,f,x,g,q,B,W,N,fe,C,A,z=e.type;if(e.constructor!==Q)return null;128&n.__u&&(u=32&n.__u,r=n.__c.__z)&&(e.__u|=u,k=o=[],r.nodeType==8?s=E(r,o):o.push(r),s=o[0]||s),(r=y.__b)&&r(e);e:if(typeof z=="function"){l=a.length;try{if(v=e.props,f=(r=z.prototype)&&r.render,x=(r=z.contextType)&&_[r.__c],g=r?x?x.props.value:r.__:_,(i=n.__c)?(e.__c=i,2&i.__g&&(i.__g|=1)):(f?e.__c=i=new z(v,g):(e.__c=i=new I(v,g),i.constructor=z,i.render=kt),x&&x.sub(i),i.state||(i.state={}),i.__n=_,i.__g|=8,i.__h=[],i.__k=[]),f&&(i.__s||(i.__s=i.state),z.getDerivedStateFromProps&&(i.__s==i.state&&(i.__s=H({},i.__s)),H(i.__s,z.getDerivedStateFromProps(v,i.__s)))),h=i.props,w=i.state,i.__v=e,n.__c){if(v!==h&&f&&!z.getDerivedStateFromProps&&i.componentWillReceiveProps&&i.componentWillReceiveProps(v,g),e.__v==n.__v&&!(8&i.__g)||!(4&i.__g)&&i.shouldComponentUpdate&&i.shouldComponentUpdate(v,i.__s,g)===!1){e.__v!=n.__v&&(i.props=v,i.state=i.__s,i.__g&=-9),e.__e=n.__e,e.__k=n.__k,e.__k.some(function($){$&&($.__=e)}),G.push.apply(i.__h,i.__k),i.__k=[],i.__h.length&&a.push(i),s=D(n);break e}i.componentWillUpdate&&i.componentWillUpdate(v,i.__s,g),f&&i.componentDidUpdate&&i.__h.push(function(){i.componentDidUpdate(h,w,d)})}else f&&!z.getDerivedStateFromProps&&i.componentWillMount&&i.componentWillMount(),f&&i.componentDidMount&&i.__h.push(i.componentDidMount);i.context=g,i.props=v,i.__P=t,i.__g&=-5,q=y.__r,B=f?25:0;do i.__g&=-9,q&&q(e),r=i.render(i.props,i.state=i.__s,i.context);while(8&i.__g&&++B<25);f&&(G.push.apply(i.__h,i.__k),i.__k=[]),i.state=i.__s,i.getChildContext&&(_=H({},_,i.getChildContext())),f&&n.__c&&i.getSnapshotBeforeUpdate&&(d=i.getSnapshotBeforeUpdate(h,w)),W=r&&r.type===Z&&r.key==null?r.props.children:r,v.__P&&(r=s,c=(t=v.__P).namespaceURI,u=o=null,n.props&&n.props.__P!=t&&(n.__k.some(function($){$&&he($,$)}),n.__k=null),s=n.__k?D(n,0):null),s=Pe(t,X(W)?W:[W],e,n,_,c,o,a,s,u,p),v.__P&&(e.__e=null,s=r),e.__u&=-161,k&&k.some(P),i.__h.length&&a.push(i),1&i.__g&&(i.__g&=-4)}catch($){if(a.length=l,e.__v=null,u||o)if($&&$.then){if(e.__u|=128|u,o){for(~(C=o.indexOf(s||void 0))||(C=o.length);(A=o[C-1])&&A.nodeType==8;)C--;for(;C<o.length;C++)if(A=o[C])if(o[C]=null,N){if(A==fe)break}else{if(A.nodeType!=8)break;A.data.startsWith("$s")&&(fe=E(N=A))}}if(!N){for(;s&&s.nodeType==8&&s.nextSibling;)s=s.nextSibling;N=s}(r=E(N=e.__c.__z||(e.__c.__z=N)))?(e.__e=N,s=r):e.__e=s,s=s&&s.nextSibling}else o&&o.some(P);else e.__e=n.__e;e.__k||(e.__k=n.__k||[]),$&&$.then||je(e),y.__e($,e,n)}}else s=e.__e=yt(n.__e,e,n,_,c,o,a,u,p,t);return(r=y.diffed)&&r(e),s}function E(t,e){if(t&&t.nodeType==8&&t.data.startsWith("$s"))for(var n=1;t=t.nextSibling;){if(t.nodeType==8){if(t.data.startsWith("$s"))n++;else if(t.data.startsWith("/$s")&&!--n)return t}e&&e.push(t)}}function je(t){t&&(t.__c&&(t.__c.__g|=4),t.__k&&t.__k.some(je))}function qe(t,e,n){for(var _=0;_<n.length;)ue(n[_++],n[_++],n[_++]);y.__c&&y.__c(e,t),t.some(function(c){try{t=c.__h,c.__h=[],t.some(function(o){o.call(c)})}catch(o){y.__e(o,c.__v)}})}function yt(t,e,n,_,c,o,a,s,u,p){var r,k,l,i,h,w,d,v,f=n.props||R,x=e.props,g=e.type;if(g=="svg"?c="http://www.w3.org/2000/svg":g=="math"?c="http://www.w3.org/1998/Math/MathML":c||(c="http://www.w3.org/1999/xhtml"),o){for(r=0;r<o.length;r++)if((h=o[r])&&(g?h.localName==g:h.nodeType==3)){t=h,o[r]=null;break}}if(!t){if(v=p.ownerDocument||document,!g)return v.createTextNode(x);t=v.createElementNS(c,g,x.is?x:p),s&&(y.__m&&y.__m(e,o),s=!1),o=null}if(g){if(p=g=="template"&&t.content||t,o=g=="textarea"&&x.defaultValue!=null?null:o&&re.call(p.childNodes),!s&&o)for(f={},r=0;r<t.attributes.length;r++)f[(h=t.attributes[r]).name]=h.value;for(r in f)h=f[r],r=="dangerouslySetInnerHTML"?l=h:r=="children"||r in x||r=="value"&&"defaultValue"in x||r=="checked"&&"defaultChecked"in x||F(t,r,null,h,c);for(r in x)h=x[r],r=="children"?i=h:r=="dangerouslySetInnerHTML"?k=h:r=="value"?w=h:r=="checked"?d=h:s&&typeof h!="function"||f[r]===h||F(t,r,h,f[r],c);k?(s||l&&(k.__html==l.__html||k.__html==t.innerHTML)||(t.innerHTML=k.__html),e.__k=[]):(l&&(t.textContent=""),(g=="foreignObject"||c=="http://www.w3.org/1998/Math/MathML"&&ut.test(g))&&(c="http://www.w3.org/1999/xhtml"),Pe(p,X(i)?i:[i],e,n,_,c,o,a,o?o[0]:n.__k&&D(n,0),s,u),o&&o.some(P)),s&&g!="textarea"||(r="value",g=="progress"&&w==null?t.removeAttribute(r):w==null||w===t[r]&&(g!="progress"||w)||F(t,r,w,f[r],c),r="checked",d!=null&&d!=t[r]&&F(t,r,d,f[r],c))}else f===x||s&&t.data==x||(t.data=x);return t}function ue(t,e,n,_){try{typeof t=="function"?e?e.__x=t(e)||1:_&&(_=_.__c||_.__e)&&(e=_.__x)&&(_.__x=null,typeof e=="function"?e():t(null)):t.current=e}catch(c){y.__e(c,n)}}function he(t,e,n){var _,c,o,a;if(y.unmount&&y.unmount(t),!(_=t.ref)||_.current&&_.current!=t.__e||ue(_,null,e,t),_=t.__c){if(_.componentWillUnmount)try{_.componentWillUnmount()}catch(s){y.__e(s,e)}_.__P=_.__n=null}if(_=t.__k)for(a=0;a<_.length;a++)_[a]&&he(_[a],e,typeof t.type!="function"||n&&!t.props.__P);!n&&(_=t.__c)&&(_=_.__z)&&(c=E(_,o=[]))&&(_==t.__e&&o.some(P),P(c),P(_)),n||P(t.__e),t.__e=t.__c=t.__=null}function kt(t,e,n){return this.constructor(t,n)}function Wt(t,e){var n,_,c,o;y.__&&y.__(t,e),e.nodeType==9&&(e=e.documentElement),_=(n=t&&32&t.__u)?null:e.__k,e.__k=L(Z,{children:[t]}),c=[],o=[],le(e,e.__k,_||R,R,e.namespaceURI,_?null:e.firstChild?re.call(e.childNodes):null,c,_?_.__e:e.firstChild,n,o),qe(c,e.__k,o),e.__k.props.children=null}function mt(t){function e(n){var _,c;return this.getChildContext||(_=new Set,(c={})[e.__c]=this,this.getChildContext=function(){return c},this.shouldComponentUpdate=function(o){this.props.value!=o.value&&_.forEach(function(a){a.__g|=4,ne(a)})},this.sub=function(o){_.add(o);var a=o.componentWillUnmount;o.componentWillUnmount=function(){_.delete(o),a&&a.call(o)}}),n.children}return e.__c="__cC"+De++,e.__=t,e.Provider=(e.Consumer=function(n,_){return n.children(_)}).contextType=e,e}y={__e:function(t,e,n,_){for(var c,o,a;e=e.__;)if((c=e.__c)&&!(1&c.__g)){c.__g|=4;try{if((a=(o=c.constructor)&&o.getDerivedStateFromError)&&c.setState(o.getDerivedStateFromError(t)),c.componentDidCatch&&(c.componentDidCatch(t,_||{}),a=1),a&&8&c.__g)return void(c.__g|=2)}catch(s){t=s}}throw O=0,t}},ze=0,I.prototype.setState=function(t,e){var n=this.__s;n&&n!=this.state||(n=this.__s=H({},this.state)),typeof t=="function"&&(t=t(H({},n),this.props)),t&&(H(n,t),this.__v&&(e&&this.__k.push(e),ne(this)))},I.prototype.forceUpdate=function(t){this.__v&&(this.__g|=4,t&&this.__h.push(t),ne(this))},I.prototype.render=Z,S=[],O=0,Ce=function(t,e){return t.__v.__b-e.__v.__b},V=Symbol(),Se=/(PointerCapture)$|Capture$/i,se=0,ee={},De=0;var vt=Symbol.for("pv"),gt=0;function jt(t,e,n,_,c,o){e||(e={});var a,s,u=e;if("ref"in u&&typeof t!="function")for(s in u={},e)s=="ref"?a=e[s]:u[s]=e[s];var p={type:t,props:u,key:n,ref:a,__k:null,__:null,__b:0,__e:null,__c:null,constructor:vt,__v:--gt,__i:-1,__u:0};return y.vnode&&y.vnode(p),p}/**
 * @license lucide-preact v1.83.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */function wt(t,e,n=[]){throw new Error("[lucide]: iconNode is required when icon name is used")}/**
 * @license lucide-preact v1.83.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bt=t=>{let e="",n=!1;for(const _ of t){if(_==="-"||_==="_"||_<=" "){n=e.length>0;continue}e.length===0?e+=_.toLowerCase():e+=n?_.toUpperCase():_,n=!1}return e};/**
 * @license lucide-preact v1.83.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xt=t=>{const e=bt(t);return e.charAt(0).toUpperCase()+e.slice(1)};/**
 * @license lucide-preact v1.83.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const j={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};/**
 * @license lucide-preact v1.83.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _e=(...t)=>{const e=new Set;for(const n of t)if(typeof n=="string")for(const _ of n.split(/\s+/))_&&e.add(_);return[...e].join(" ")};/**
 * @license lucide-preact v1.83.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */function J(t){return t!=null}function Mt(t,e={}){const n=e.attributeNames??{},_=l=>n[l]??l,c=t.size??t.width??j.width,o=t.size??t.height??j.height,a=t.aliases?.filter(l=>typeof l=="string"&&l.trim()!=="").map(l=>`lucide-${l}`)??[],s=[...t.name?[`lucide-${t.name}`]:[],...a],u=e.className?.split(" ").filter(Boolean)??[],p=e.includeDefaultClasses===!1?_e(...u):_e("lucide",...s,...u);let r=e.strokeWidth??j["stroke-width"];if(e.absoluteStrokeWidth){const l=Number(r)*Number(t.size??t.width??j.width)/Number(e.size??e.width??j.width);Number.isFinite(l)&&(r=l)}return["svg",{...Object.entries(j).reduce((l,[i,h])=>(l[_(i)]=h,l),{}),..."color"in e&&e.color&&{[_("stroke")]:e.color},..."size"in e&&J(e.size)&&{[_("width")]:e.size,[_("height")]:e.size},..."width"in e&&J(e.width)&&{[_("width")]:e.width},..."height"in e&&J(e.height)&&{[_("height")]:e.height},[_("stroke-width")]:r,...p&&{[_("class")]:p},[_("viewBox")]:`0 0 ${c} ${o}`,...e.hasA11yProp===!1?{[_("aria-hidden")]:"true"}:{},..."attributes"in e&&e.attributes},t.node.map(l=>{const[i,h,w]=l,d=e.nonScalingStroke?{[_("vector-effect")]:"non-scaling-stroke",...h}:h;return w?[i,d,w]:[i,d]})]}/**
 * @license lucide-preact v1.83.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $t=t=>{if(t==null||typeof t!="object")return!1;for(const e in t)if(Object.prototype.hasOwnProperty.call(t,e)&&(e.startsWith("aria-")||e==="role"||e==="title")&&t[e]!=null)return!0;return!1};var U,b,K,ye,oe=Object.is,ie=0,Le=[],ce=[],M=y,ke=M.__b,me=M.__r,ve=M.diffed,ge=M.__c,we=M.unmount,be=M.__;function de(t,e){M.__h&&M.__h(b,t,ie||e),ie=0;var n=b.__H||(b.__H={__:[],__h:[]});return t>=n.__.length&&n.__.push({}),n.__[t]}function qt(t){return ie=1,zt(Te,t)}function zt(t,e,n){var _=de(U++,2);if(_.t=t,!_.__c&&(_.__=[Te(void 0,e),function(o){var a=(_.__N||_.__)[0],s=_.t(a,o);oe(a,s)||(_.__N=[s,_.__[1]],_.__c.setState({}))}],_.__c=b,!b.__f)){b.__f=!0;var c=b.shouldComponentUpdate;b.shouldComponentUpdate=function(o,a,s){var u=this.__H;if(!u)return!0;var p=!1,r=this.props!=o;if(u.__.some(function(l){l.__N&&(p=!0,oe(l.__[0],l.__N[0])||(r=!0))}),c){var k=c.call(this,o,a,s);return p?k||r:k}return!p||r}}return _.__}function Lt(t,e){var n=de(U++,3);!M.__s&&Nt(n.__H,e)&&(n.__P=!0,n.__=t,n.u=e,b.__H.__h.push(n))}function Ct(t){var e=b.context[t.__c],n=de(U++,9);return n.c=t,e?(n.__==null&&(n.__=!0,e.sub(b)),e.props.value):t.__}function St(){var t;do{for(;t=ce.shift();)try{T(t)}catch(n){M.__e(n,{__:(t=t.__P)&&t.__v})}for(;t=Le.shift();){var e=t.__H;if(t.__P&&e)try{e.__h.some(T),e.__h.some(ae),e.__h=[]}catch(n){e.__h=[],M.__e(n,t.__v)}}}while(ce.length)}M.__b=function(t){b=null,ke&&ke(t)},M.__=function(t,e){t&&e.__k&&e.__k.__m&&(t.__m=e.__k.__m),be&&be(t,e)},M.__r=function(t){me&&me(t),U=0;var e=(b=t.__c).__H;e&&(K==b?b.__h=[]:(e.__h.some(T),e.__h.some(ae),U=0),e.__h=[],e.__.some(function(n){n.__N&&(n.__=n.__N),n.u=n.__N=void 0})),K=b},M.diffed=function(t){ve&&ve(t);var e=t.__c;e&&e.__H&&(e.__H.__h.length&&Me(Le.push(e)),e.__H.__.some(function(n){n.u&&(n.__H=n.u)})),K=b=null},M.__c=function(t,e){e.some(function(n){try{n.__h.some(T),n.__h=n.__h.filter(function(_){return!_.__||ae(_)})}catch(_){n.__h=[function(){throw _}]}}),ge&&ge(t,e)},M.unmount=function(t){we&&we(t);var e,n,_=t.__c;_&&_.__H&&(_.__H.__.some(function(c){try{if(c.__P&&c.__c){if(n===void 0){for(n=t.__;n&&(!n.__c||!n.__c.__P);)n=n.__;n=n&&n.__c}c.__P=n,Me(ce.push(c))}else T(c)}catch(o){e=o}}),_.__H=void 0,e&&M.__e(e,_.__v))};var xe=typeof requestAnimationFrame=="function";function Dt(t){var e,n=function(){clearTimeout(_),xe&&cancelAnimationFrame(e),setTimeout(t)},_=setTimeout(n,35);xe&&(e=requestAnimationFrame(n))}function Me(t){t!=1&&ye==M.requestAnimationFrame||((ye=M.requestAnimationFrame)||Dt)(St)}function T(t){var e=b,n=t.__c;typeof n=="function"&&(t.__c=void 0,n()),b=e}function ae(t){var e=b;t.__c=t.__(),b=e}function Nt(t,e){return!t||t.length!=e.length||e.some(function(n,_){return!oe(n,t[_])})}function Te(t,e){return typeof e=="function"?e(t):e}/**
 * @license lucide-preact v1.83.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const At=mt({size:24,color:"currentColor",strokeWidth:2,absoluteStrokeWidth:!1,nonScalingStroke:!1,class:""}),Pt=()=>Ct(At);/**
 * @license lucide-preact v1.83.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $e=t=>typeof t=="object"?t?.value:t,Ht=({color:t,size:e,width:n,height:_,strokeWidth:c,absoluteStrokeWidth:o,nonScalingStroke:a,children:s,iconNode:u=[],icon:p={node:u,aliases:[],size:24},class:r="",className:k="",...l})=>{const{size:i=24,strokeWidth:h=2,absoluteStrokeWidth:w=!1,nonScalingStroke:d=!1,color:v="currentColor",class:f=""}=Pt()??{},[x,g,q=[]]=Mt(p,{color:t??v,width:n??e??i,height:_??e??i,strokeWidth:c??h,absoluteStrokeWidth:o??w,nonScalingStroke:a??d,className:_e(f,$e(r),$e(k)),hasA11yProp:!!s||$t(l),attributes:l});return te(x,{...g},[...q.map(([B,W])=>te(B,W)),...We(s)])};/**
 * @license lucide-preact v1.83.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */function m(t,e,n=[]){const _=typeof t=="string"?wt(t,e,n):t,c=({children:o,...a})=>te(Ht,{...a,icon:_},o);return _.name&&(c.displayName=xt(_.name)),c}/**
 * @license lucide-preact v1.83.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ue={name:"bell",size:24,node:[["path",{d:"M10.268 21a2 2 0 0 0 3.464 0",key:"vwvbt9"}],["path",{d:"M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326",key:"11g9vi"}]]};Ue.node;const Tt=m(Ue);/**
 * @license lucide-preact v1.83.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Be={name:"book-open",size:24,node:[["path",{d:"M12 5v16",key:"1f6ucr"}],["path",{d:"M20.001 19A2 2 0 0022 17V5a2 2 0 00-1.999-2L16 3.002A5 5 0 0012 5a5 5 0 00-4-2H4a2 2 0 00-2 2v12a2 2 0 001.999 2H8a5 5 0 014 2 5 5 0 014-2z",key:"1fyvmf"}]]};Be.node;const Ut=m(Be);/**
 * @license lucide-preact v1.83.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Fe={name:"bug",size:24,node:[["path",{d:"M12 20v-9",key:"1qisl0"}],["path",{d:"M14 7a4 4 0 0 1 4 4v3a6 6 0 0 1-12 0v-3a4 4 0 0 1 4-4z",key:"uouzyp"}],["path",{d:"M14.12 3.88 16 2",key:"qol33r"}],["path",{d:"M21 21a4 4 0 0 0-3.81-4",key:"1b0z45"}],["path",{d:"M21 5a4 4 0 0 1-3.55 3.97",key:"5cxbf6"}],["path",{d:"M22 13h-4",key:"1jl80f"}],["path",{d:"M3 21a4 4 0 0 1 3.81-4",key:"1fjd4g"}],["path",{d:"M3 5a4 4 0 0 0 3.55 3.97",key:"1d7oge"}],["path",{d:"M6 13H2",key:"82j7cp"}],["path",{d:"m8 2 1.88 1.88",key:"fmnt4t"}],["path",{d:"M9 7.13V6a3 3 0 1 1 6 0v1.13",key:"1vgav8"}]]};Fe.node;const Bt=m(Fe);/**
 * @license lucide-preact v1.83.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ve={name:"check",size:24,node:[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]]};Ve.node;const Ft=m(Ve);/**
 * @license lucide-preact v1.83.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ie={name:"chevron-left",size:24,node:[["path",{d:"m15 18-6-6 6-6",key:"1wnfg3"}]]};Ie.node;const Vt=m(Ie);/**
 * @license lucide-preact v1.83.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ee={name:"chevron-right",size:24,node:[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]]};Ee.node;const It=m(Ee);/**
 * @license lucide-preact v1.83.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Oe={name:"circle-question-mark",size:24,node:[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M9 9.5a3 2.5 0 016 0c0 2-2 2-3 3.5",key:"1awbb0"}],["path",{d:"M12 17h.01",key:"p32p05"}]],aliases:["help-circle","circle-help"]};Oe.node;const Et=m(Oe);/**
 * @license lucide-preact v1.83.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Re={name:"coins",size:24,node:[["path",{d:"M13.744 17.736a6 6 0 1 1-7.48-7.48",key:"bq4yh3"}],["path",{d:"M15 6h1v4",key:"11y1tn"}],["path",{d:"m6.134 14.768.866-.5 2 3.464",key:"17snzx"}],["circle",{cx:"16",cy:"8",r:"6",key:"14bfc9"}]]};Re.node;const Ot=m(Re);/**
 * @license lucide-preact v1.83.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ge={name:"dna",size:24,node:[["path",{d:"m10 16 1.5 1.5",key:"11lckj"}],["path",{d:"m14 8-1.5-1.5",key:"1ohn8i"}],["path",{d:"M15 2c-1.798 1.998-2.518 3.995-2.807 5.993",key:"80uv8i"}],["path",{d:"m16.5 10.5 1 1",key:"696xn5"}],["path",{d:"m17 6-2.891-2.891",key:"xu6p2f"}],["path",{d:"M2 15c6.667-6 13.333 0 20-6",key:"1pyr53"}],["path",{d:"m20 9 .891.891",key:"3xwk7g"}],["path",{d:"M3.109 14.109 4 15",key:"q76aoh"}],["path",{d:"m6.5 12.5 1 1",key:"cs35ky"}],["path",{d:"m7 18 2.891 2.891",key:"1sisit"}],["path",{d:"M9 22c1.798-1.998 2.518-3.995 2.807-5.993",key:"q3hbxp"}]]};Ge.node;const Rt=m(Ge);/**
 * @license lucide-preact v1.83.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Qe={name:"droplets",size:24,node:[["path",{d:"M7 16.3c2.2 0 4-1.83 4-4.05 0-1.16-.57-2.26-1.71-3.19S7.29 6.75 7 5.3c-.29 1.45-1.14 2.84-2.29 3.76S3 11.1 3 12.25c0 2.22 1.8 4.05 4 4.05z",key:"1ptgy4"}],["path",{d:"M12.56 6.6A10.97 10.97 0 0 0 14 3.02c.5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a6.98 6.98 0 0 1-11.91 4.97",key:"1sl1rz"}]]};Qe.node;const Gt=m(Qe);/**
 * @license lucide-preact v1.83.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xe={name:"ferris-wheel",size:24,node:[["circle",{cx:"12",cy:"12",r:"2",key:"1c9p78"}],["path",{d:"M12 2v4",key:"3427ic"}],["path",{d:"m6.8 15-3.5 2",key:"hjy98k"}],["path",{d:"m20.7 7-3.5 2",key:"f08gto"}],["path",{d:"M6.8 9 3.3 7",key:"1aevh4"}],["path",{d:"m20.7 17-3.5-2",key:"1liqo3"}],["path",{d:"m9 22 3-8 3 8",key:"wees03"}],["path",{d:"M8 22h8",key:"rmew8v"}],["path",{d:"M18 18.7a9 9 0 1 0-12 0",key:"dhzg4g"}]]};Xe.node;const Qt=m(Xe);/**
 * @license lucide-preact v1.83.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ze={name:"flower-2",size:24,node:[["path",{d:"M12 5a3 3 0 1 1 3 3m-3-3a3 3 0 1 0-3 3m3-3v1M9 8a3 3 0 1 0 3 3M9 8h1m5 0a3 3 0 1 1-3 3m3-3h-1m-2 3v-1",key:"3pnvol"}],["circle",{cx:"12",cy:"8",r:"2",key:"1822b1"}],["path",{d:"M12 10v12",key:"6ubwww"}],["path",{d:"M12 22c4.2 0 7-1.667 7-5-4.2 0-7 1.667-7 5Z",key:"9hd38g"}],["path",{d:"M12 22c-4.2 0-7-1.667-7-5 4.2 0 7 1.667 7 5Z",key:"ufn41s"}]]};Ze.node;const Xt=m(Ze);/**
 * @license lucide-preact v1.83.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Je={name:"grip",size:24,node:[["circle",{cx:"12",cy:"5",r:"1",key:"gxeob9"}],["circle",{cx:"19",cy:"5",r:"1",key:"w8mnmm"}],["circle",{cx:"5",cy:"5",r:"1",key:"lttvr7"}],["circle",{cx:"12",cy:"12",r:"1",key:"41hilf"}],["circle",{cx:"19",cy:"12",r:"1",key:"1wjl8i"}],["circle",{cx:"5",cy:"12",r:"1",key:"1pcz8c"}],["circle",{cx:"12",cy:"19",r:"1",key:"lyex9k"}],["circle",{cx:"19",cy:"19",r:"1",key:"shf9b7"}],["circle",{cx:"5",cy:"19",r:"1",key:"bfqh0e"}]]};Je.node;const Zt=m(Je);/**
 * @license lucide-preact v1.83.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ke={name:"lock-open",size:24,node:[["rect",{width:"18",height:"11",x:"3",y:"11",rx:"2",ry:"2",key:"1w4ew1"}],["path",{d:"M7 11V7a5 5 0 0 1 9.9-1",key:"1mm8w8"}]],aliases:["unlock"]};Ke.node;const Jt=m(Ke);/**
 * @license lucide-preact v1.83.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ye={name:"lock",size:24,node:[["rect",{width:"18",height:"11",x:"3",y:"11",rx:"2",ry:"2",key:"1w4ew1"}],["path",{d:"M7 11V7a5 5 0 0 1 10 0v4",key:"fwvmzm"}]]};Ye.node;const Kt=m(Ye);/**
 * @license lucide-preact v1.83.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const et={name:"pin-off",size:24,node:[["path",{d:"M12 17v5",key:"bb1du9"}],["path",{d:"M15 9.34V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H7.89",key:"znwnzq"}],["path",{d:"m2 2 20 20",key:"1ooewy"}],["path",{d:"M9 9v1.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h11",key:"c9qhm2"}]]};et.node;const Yt=m(et);/**
 * @license lucide-preact v1.83.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tt={name:"pin",size:24,node:[["path",{d:"M12 17v5",key:"bb1du9"}],["path",{d:"M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z",key:"1nkz8b"}]]};tt.node;const en=m(tt);/**
 * @license lucide-preact v1.83.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nt={name:"rotate-ccw",size:24,node:[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]]};nt.node;const tn=m(nt);/**
 * @license lucide-preact v1.83.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _t={name:"settings",size:24,node:[["path",{d:"M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915",key:"1i5ecw"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]]};_t.node;const nn=m(_t);/**
 * @license lucide-preact v1.83.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ot={name:"shuffle",size:24,node:[["path",{d:"m18 14 4 4-4 4",key:"10pe0f"}],["path",{d:"m18 2 4 4-4 4",key:"pucp1d"}],["path",{d:"M2 18h1.973a4 4 0 0 0 3.3-1.7l5.454-8.6a4 4 0 0 1 3.3-1.7H22",key:"1ailkh"}],["path",{d:"M2 6h1.972a4 4 0 0 1 3.6 2.2",key:"km57vx"}],["path",{d:"M22 18h-6.041a4 4 0 0 1-3.3-1.8l-.359-.45",key:"os18l9"}]]};ot.node;const _n=m(ot);/**
 * @license lucide-preact v1.83.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const it={name:"sparkles",size:24,node:[["path",{d:"M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z",key:"1s2grr"}],["path",{d:"M20 2v4",key:"1rf3ol"}],["path",{d:"M22 4h-4",key:"gwowj6"}],["circle",{cx:"4",cy:"20",r:"2",key:"6kqj1y"}]],aliases:["stars"]};it.node;const on=m(it);/**
 * @license lucide-preact v1.83.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ct={name:"sprout",size:24,node:[["path",{d:"M14 9.536V7a4 4 0 0 1 4-4h1.5a.5.5 0 0 1 .5.5V5a4 4 0 0 1-4 4 4 4 0 0 0-4 4c0 2 1 3 1 5a5 5 0 0 1-1 3",key:"139s4v"}],["path",{d:"M4 9a5 5 0 0 1 8 4 5 5 0 0 1-8-4",key:"1dlkgp"}],["path",{d:"M5 21h14",key:"11awu3"}]]};ct.node;const cn=m(ct);/**
 * @license lucide-preact v1.83.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const at={name:"sunrise",size:24,node:[["path",{d:"M12 3v6",key:"1holv5"}],["path",{d:"M16 17a4 4 0 00-8 0",key:"101xn4"}],["path",{d:"m19.07 9.93-1.41 1.41",key:"1vdfeg"}],["path",{d:"M2 17h2",key:"7oei6x"}],["path",{d:"M20 17h2",key:"1fpfkl"}],["path",{d:"M22 21H2",key:"1gy6en"}],["path",{d:"m4.93 9.93 1.41 1.41",key:"1vwisp"}],["path",{d:"m9 6 3-3 3 3",key:"1t5rr5"}]]};at.node;const an=m(at);/**
 * @license lucide-preact v1.83.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const st={name:"volume-2",size:24,node:[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",key:"uqj9uw"}],["path",{d:"M16 9a5 5 0 0 1 0 6",key:"1q6k2b"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728",key:"ijwkga"}]]};st.node;const sn=m(st);/**
 * @license lucide-preact v1.83.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rt={name:"volume-x",size:24,node:[["path",{d:"M11 4.702a.7.7 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.7.7 0 0 0 11 19.298z",key:"1p7khw"}],["path",{d:"m16.5 14.5 5-5",key:"cul3yw"}],["path",{d:"m16.5 9.5 5 5",key:"1akey5"}]]};rt.node;const rn=m(rt);/**
 * @license lucide-preact v1.83.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lt={name:"x",size:24,node:[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]};lt.node;const ln=m(lt);export{Z as $,Lt as A,Bt as B,Ot as C,Gt as D,Qt as F,Zt as G,Kt as L,en as P,Wt as Q,tn as R,nn as S,rn as V,ln as X,jt as a,sn as b,Et as c,qt as d,Vt as e,It as f,an as g,on as h,Jt as i,cn as j,Tt as k,Ut as l,Ft as m,Yt as n,_n as o,Rt as p,Xt as q};
