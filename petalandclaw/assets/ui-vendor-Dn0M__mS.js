var y,ze,S,Y,O,Ce,V,Se,se,ee,De,Q=Symbol.for("pv"),R={},G=[],st=/^m(i|n|o|s|text|space)$/,X=Array.isArray,re=G.slice,H=Object.assign;function A(t){t&&t.parentNode&&t.remove()}function te(t,e,_){var n,c,o,a={},s=arguments.length;for(o in e)o=="key"?n=e[o]:o=="ref"&&typeof t!="function"?c=e[o]:a[o]=e[o];return s>2&&(a.children=s>3?re.call(arguments,2):_),T(t,a,n,c,null)}function T(t,e,_,n,c){var o={type:t,props:e,key:_,ref:n,__k:null,__:null,__b:0,__e:null,__c:null,constructor:Q,__v:c||++ze,__i:-1,__u:0};return!c&&y.vnode&&y.vnode(o),o}function Z(t){return t.children}function I(t,e){this.props=t,this.context=e,this.__g=0}function D(t,e){if(e==null)return t.__&&D(t.__,t.__i+1);for(var _;e<t.__k.length;e++)if((_=t.__k[e])&&_.__e)return _.__e;return typeof t.type!="function"||t.props.__P?null:D(t)}function rt(t){var e,_=t.__v,n=_.__e,c=[],o=[],a=t.__P;a&&((e=H({constructor:Q},_)).__v=_.__v+1,y.vnode&&y.vnode(e),le(a,e,_,t.__n,a.namespaceURI,32&_.__u?[n]:null,c,n||D(_),32&_.__u,o),e.__v=_.__v,e.__.__k[e.__i]=e,Le(c,e,o),_.__=_.__e=null,e.__e!=n&&Ne(e))}function Ne(t){if((t=t.__)&&t.__c&&!t.props.__P)return t.__e=null,t.__k.some(function(e){return e&&(t.__e=e.__e)}),Ne(t)}function _e(t){(8&t.__g||(t.__g|=8,S.push(t),O++))&&Y==y.debounceRendering||((Y=y.debounceRendering)||queueMicrotask)(Pe)}function Pe(){try{for(var t,e=1;S.length;)S.length>e&&S.sort(Ce),t=S.shift(),e=S.length,8&t.__g&&rt(t)}finally{(O=S.length)&&(Y||queueMicrotask)(Pe)}}function Ae(t,e,_,n,c,o,a,s,u,p,r){var k,l,i,h,g,f,m=n.__k||G,d=e.length;for(u=lt(_,e,m,u,d),k=0;k<d;k++)(i=_.__k[k])!=null&&(l=~i.__i&&m[i.__i]||R,i.__i=k,f=le(t,i,l,c,o,a,s,u,p,r),h=i.__e,(l.ref!=i.ref||8&l.__u)&&(l.ref&&ue(l.ref,null,i,l),i.ref&&r.push(i.ref,i.__c||h,i)),g=g||h,4&i.__u?(u=He(i,u,t,!l.__v),l.__e&&(l.__e=null)):typeof i.type=="function"&&f!==void 0?u=f:h&&(u=h.nextSibling),i.__u&=-21);return _.__e=g,u}function lt(t,e,_,n,c){var o,a,s,u,p,r,k,l,i,h=_.length,g=h,f=0,m=0,d=t.__k=Array(c);for(o=0;o<c;o++)(a=e[o])!=null&&typeof a!="boolean"&&typeof a!="function"?(typeof a!="object"||a.constructor===String?a=d[o]=T(null,a):X(a)?a=d[o]=T(Z,{children:a}):a.constructor===Q&&a.__b?a=d[o]=T(a.type,a.props,a.key,a.ref,a.__v):d[o]=a,u=o+f,a.__=t,a.__b=t.__b+1,s=null,~(p=a.__i=ut(a,_,u,g))&&(g--,(s=_[p])&&(s.__u|=2)),s&&s.__v?(a.__u|=16,p==u-1?f--:p==u+1?f++:p!=u&&(p>u?f--:f++,m=1)):(~p||(c>h?f--:c<h&&f++),typeof a.type!="function"&&(a.__u|=4))):d[o]=null;if(m){for(r=[],k=[],o=0;o<c;o++)if((a=d[o])&&16&a.__u){for(f=0,l=r.length;f<l;)r[i=f+l>>1]<a.__i?f=i+1:l=i;r[f]=a.__i,k[o]=f+1}for(f=r.length;o--;)k[o]&&(k[o]==f?f--:d[o].__u|=4)}if(g)for(o=0;o<h;o++)!(s=_[o])||2&s.__u||(s.__e==n&&(n=D(s)),he(s,s));return n}function He(t,e,_,n){var c,o,a,s;if(typeof t.type=="function"){if(t.props.__P)return e;if(c=t.__k)for(o=0;o<c.length;o++)c[o]&&(c[o].__=t,e=He(c[o],e,_,!1));return e}for(e&&!e.parentNode&&(e=D(t))&&!e.parentNode&&(e=null),a=t.__e,s=e;s&&s.nodeType==8;)s=s.nextSibling;for(a!=s&&(!n&&_.moveBefore&&a.parentNode?_.moveBefore(a,e):_.insertBefore(a,e||null)),e=a;(e=e&&e.nextSibling)&&e.nodeType==8&&!e.data.startsWith("$s"););return e}function We(t,e){return e=e||[],t!=null&&typeof t!="boolean"&&(X(t)?t.some(function(_){We(_,e)}):e.push(t)),e}function ut(t,e,_,n){var c,o=t.key,a=t.type,s=e[_],u=s&&!(2&s.__u);if(s===null&&o==null||u&&o==s.key&&a==s.type)return _;if(n>(u?1:0)){for(c=_-1;c>=0;c--)if((s=e[c])&&!(2&s.__u)&&o==s.key&&a==s.type)return c;for(c=_+1;c<e.length;c++)if((s=e[c])&&!(2&s.__u)&&o==s.key&&a==s.type)return c}return-1}function pe(t,e,_){_==null&&(_=""),e[0]=="-"?t.setProperty(e,_):t[e]=_}function F(t,e,_,n,c){var o,a;if(e=="style")if(typeof _=="string")t.style.cssText=_;else{if(typeof n=="string"&&(t.style.cssText=n=""),n)for(e in n)_&&e in _||pe(t.style,e);if(_)for(e in _)n&&_[e]==n[e]||pe(t.style,e,_[e])}else if(e[0]=="o"&&e[1]=="n")typeof _!="function"&&(_=null),typeof n!="function"&&(n=null),(t.__e||(t.__e={}))[e]=_,_&&n||(a=ee[e]||(ee[e]=ht(e)),(t.__a||(t.__a={}))[e]=se,o=e!=(e=e.replace(Se,"$1")),(e=e.slice(2))[0]<"a"&&(e=e.toLowerCase()),_?t.addEventListener(e,a,o):t.removeEventListener(e,a,o));else{if(c=="http://www.w3.org/2000/svg")e=e.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if(e!="width"&&e!="height"&&e!="href"&&e!="list"&&e!="form"&&e!="tabIndex"&&e!="download"&&e!="rowSpan"&&e!="colSpan"&&e!="role"&&e!="popover"&&e in t)try{return void(t[e]=_??"")}catch{}if(typeof _=="function")return;_==null||_===!1&&e[4]!="-"?t.removeAttribute(e):t.setAttribute(e,e=="popover"&&_==1?"":_)}}function ht(t){return function(e){var _=this.__e;if(_){if(_=_[t],e[V]==null)e[V]=se++;else if(e[V]<this.__a[t])return;return _(y.event?y.event(e):e)}}}function le(t,e,_,n,c,o,a,s,u,p){var r,k,l,i,h,g,f,m,d,x,v,L,B,W,N,de,C,P,z=e.type;if(e.constructor!==Q)return null;128&_.__u&&(u=32&_.__u,r=_.__c.__z)&&(e.__u|=u,k=o=[],r.nodeType==8?s=E(r,o):o.push(r),s=o[0]||s),(r=y.__b)&&r(e);e:if(typeof z=="function"){l=a.length;try{if(m=e.props,d=(r=z.prototype)&&r.render,x=(r=z.contextType)&&n[r.__c],v=r?x?x.props.value:r.__:n,(i=_.__c)?(e.__c=i,2&i.__g&&(i.__g|=1)):(d?e.__c=i=new z(m,v):(e.__c=i=new I(m,v),i.constructor=z,i.render=dt),x&&x.sub(i),i.state||(i.state={}),i.__n=n,i.__g|=8,i.__h=[],i.__k=[]),d&&(i.__s||(i.__s=i.state),z.getDerivedStateFromProps&&(i.__s==i.state&&(i.__s=H({},i.__s)),H(i.__s,z.getDerivedStateFromProps(m,i.__s)))),h=i.props,g=i.state,i.__v=e,_.__c){if(m!==h&&d&&!z.getDerivedStateFromProps&&i.componentWillReceiveProps&&i.componentWillReceiveProps(m,v),e.__v==_.__v&&!(8&i.__g)||!(4&i.__g)&&i.shouldComponentUpdate&&i.shouldComponentUpdate(m,i.__s,v)===!1){e.__v!=_.__v&&(i.props=m,i.state=i.__s,i.__g&=-9),e.__e=_.__e,e.__k=_.__k,e.__k.some(function($){$&&($.__=e)}),G.push.apply(i.__h,i.__k),i.__k=[],i.__h.length&&a.push(i),s=D(_);break e}i.componentWillUpdate&&i.componentWillUpdate(m,i.__s,v),d&&i.componentDidUpdate&&i.__h.push(function(){i.componentDidUpdate(h,g,f)})}else d&&!z.getDerivedStateFromProps&&i.componentWillMount&&i.componentWillMount(),d&&i.componentDidMount&&i.__h.push(i.componentDidMount);i.context=v,i.props=m,i.__P=t,i.__g&=-5,L=y.__r,B=d?25:0;do i.__g&=-9,L&&L(e),r=i.render(i.props,i.state=i.__s,i.context);while(8&i.__g&&++B<25);d&&(G.push.apply(i.__h,i.__k),i.__k=[]),i.state=i.__s,i.getChildContext&&(n=H({},n,i.getChildContext())),d&&_.__c&&i.getSnapshotBeforeUpdate&&(f=i.getSnapshotBeforeUpdate(h,g)),W=r&&r.type===Z&&r.key==null?r.props.children:r,m.__P&&(r=s,c=(t=m.__P).namespaceURI,u=o=null,_.props&&_.props.__P!=t&&(_.__k.some(function($){$&&he($,$)}),_.__k=null),s=_.__k?D(_,0):null),s=Ae(t,X(W)?W:[W],e,_,n,c,o,a,s,u,p),m.__P&&(e.__e=null,s=r),e.__u&=-161,k&&k.some(A),i.__h.length&&a.push(i),1&i.__g&&(i.__g&=-4)}catch($){if(a.length=l,e.__v=null,u||o)if($&&$.then){if(e.__u|=128|u,o){for(~(C=o.indexOf(s||void 0))||(C=o.length);(P=o[C-1])&&P.nodeType==8;)C--;for(;C<o.length;C++)if(P=o[C])if(o[C]=null,N){if(P==de)break}else{if(P.nodeType!=8)break;P.data.startsWith("$s")&&(de=E(N=P))}}if(!N){for(;s&&s.nodeType==8&&s.nextSibling;)s=s.nextSibling;N=s}(r=E(N=e.__c.__z||(e.__c.__z=N)))?(e.__e=N,s=r):e.__e=s,s=s&&s.nextSibling}else o&&o.some(A);else e.__e=_.__e;e.__k||(e.__k=_.__k||[]),$&&$.then||je(e),y.__e($,e,_)}}else s=e.__e=ft(_.__e,e,_,n,c,o,a,u,p,t);return(r=y.diffed)&&r(e),s}function E(t,e){if(t&&t.nodeType==8&&t.data.startsWith("$s"))for(var _=1;t=t.nextSibling;){if(t.nodeType==8){if(t.data.startsWith("$s"))_++;else if(t.data.startsWith("/$s")&&!--_)return t}e&&e.push(t)}}function je(t){t&&(t.__c&&(t.__c.__g|=4),t.__k&&t.__k.some(je))}function Le(t,e,_){for(var n=0;n<_.length;)ue(_[n++],_[n++],_[n++]);y.__c&&y.__c(e,t),t.some(function(c){try{t=c.__h,c.__h=[],t.some(function(o){o.call(c)})}catch(o){y.__e(o,c.__v)}})}function ft(t,e,_,n,c,o,a,s,u,p){var r,k,l,i,h,g,f,m,d=_.props||R,x=e.props,v=e.type;if(v=="svg"?c="http://www.w3.org/2000/svg":v=="math"?c="http://www.w3.org/1998/Math/MathML":c||(c="http://www.w3.org/1999/xhtml"),o){for(r=0;r<o.length;r++)if((h=o[r])&&(v?h.localName==v:h.nodeType==3)){t=h,o[r]=null;break}}if(!t){if(m=p.ownerDocument||document,!v)return m.createTextNode(x);t=m.createElementNS(c,v,x.is?x:p),s&&(y.__m&&y.__m(e,o),s=!1),o=null}if(v){if(p=v=="template"&&t.content||t,o=v=="textarea"&&x.defaultValue!=null?null:o&&re.call(p.childNodes),!s&&o)for(d={},r=0;r<t.attributes.length;r++)d[(h=t.attributes[r]).name]=h.value;for(r in d)h=d[r],r=="dangerouslySetInnerHTML"?l=h:r=="children"||r in x||r=="value"&&"defaultValue"in x||r=="checked"&&"defaultChecked"in x||F(t,r,null,h,c);for(r in x)h=x[r],r=="children"?i=h:r=="dangerouslySetInnerHTML"?k=h:r=="value"?g=h:r=="checked"?f=h:s&&typeof h!="function"||d[r]===h||F(t,r,h,d[r],c);k?(s||l&&(k.__html==l.__html||k.__html==t.innerHTML)||(t.innerHTML=k.__html),e.__k=[]):(l&&(t.textContent=""),(v=="foreignObject"||c=="http://www.w3.org/1998/Math/MathML"&&st.test(v))&&(c="http://www.w3.org/1999/xhtml"),Ae(p,X(i)?i:[i],e,_,n,c,o,a,o?o[0]:_.__k&&D(_,0),s,u),o&&o.some(A)),s&&v!="textarea"||(r="value",v=="progress"&&g==null?t.removeAttribute(r):g==null||g===t[r]&&(v!="progress"||g)||F(t,r,g,d[r],c),r="checked",f!=null&&f!=t[r]&&F(t,r,f,d[r],c))}else d===x||s&&t.data==x||(t.data=x);return t}function ue(t,e,_,n){try{typeof t=="function"?e?e.__x=t(e)||1:n&&(n=n.__c||n.__e)&&(e=n.__x)&&(n.__x=null,typeof e=="function"?e():t(null)):t.current=e}catch(c){y.__e(c,_)}}function he(t,e,_){var n,c,o,a;if(y.unmount&&y.unmount(t),!(n=t.ref)||n.current&&n.current!=t.__e||ue(n,null,e,t),n=t.__c){if(n.componentWillUnmount)try{n.componentWillUnmount()}catch(s){y.__e(s,e)}n.__P=n.__n=null}if(n=t.__k)for(a=0;a<n.length;a++)n[a]&&he(n[a],e,typeof t.type!="function"||_&&!t.props.__P);!_&&(n=t.__c)&&(n=n.__z)&&(c=E(n,o=[]))&&(n==t.__e&&o.some(A),A(c),A(n)),_||A(t.__e),t.__e=t.__c=t.__=null}function dt(t,e,_){return this.constructor(t,_)}function Pt(t,e){var _,n,c,o;y.__&&y.__(t,e),e.nodeType==9&&(e=e.documentElement),n=(_=t&&32&t.__u)?null:e.__k,e.__k=T(Z,{children:[t]}),c=[],o=[],le(e,e.__k,n||R,R,e.namespaceURI,n?null:e.firstChild?re.call(e.childNodes):null,c,n?n.__e:e.firstChild,_,o),Le(c,e.__k,o),e.__k.props.children=null}function pt(t){function e(_){var n,c;return this.getChildContext||(n=new Set,(c={})[e.__c]=this,this.getChildContext=function(){return c},this.shouldComponentUpdate=function(o){this.props.value!=o.value&&n.forEach(function(a){a.__g|=4,_e(a)})},this.sub=function(o){n.add(o);var a=o.componentWillUnmount;o.componentWillUnmount=function(){n.delete(o),a&&a.call(o)}}),_.children}return e.__c="__cC"+De++,e.__=t,e.Provider=(e.Consumer=function(_,n){return _.children(n)}).contextType=e,e}y={__e:function(t,e,_,n){for(var c,o,a;e=e.__;)if((c=e.__c)&&!(1&c.__g)){c.__g|=4;try{if((a=(o=c.constructor)&&o.getDerivedStateFromError)&&c.setState(o.getDerivedStateFromError(t)),c.componentDidCatch&&(c.componentDidCatch(t,n||{}),a=1),a&&8&c.__g)return void(c.__g|=2)}catch(s){t=s}}throw O=0,t}},ze=0,I.prototype.setState=function(t,e){var _=this.__s;_&&_!=this.state||(_=this.__s=H({},this.state)),typeof t=="function"&&(t=t(H({},_),this.props)),t&&(H(_,t),this.__v&&(e&&this.__k.push(e),_e(this)))},I.prototype.forceUpdate=function(t){this.__v&&(this.__g|=4,t&&this.__h.push(t),_e(this))},I.prototype.render=Z,S=[],O=0,Ce=function(t,e){return t.__v.__b-e.__v.__b},V=Symbol(),Se=/(PointerCapture)$|Capture$/i,se=0,ee={},De=0;var yt=Symbol.for("pv"),kt=0;function At(t,e,_,n,c,o){e||(e={});var a,s,u=e;if("ref"in u&&typeof t!="function")for(s in u={},e)s=="ref"?a=e[s]:u[s]=e[s];var p={type:t,props:u,key:_,ref:a,__k:null,__:null,__b:0,__e:null,__c:null,constructor:yt,__v:--kt,__i:-1,__u:0};return y.vnode&&y.vnode(p),p}/**
 * @license lucide-preact v1.83.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */function mt(t,e,_=[]){throw new Error("[lucide]: iconNode is required when icon name is used")}/**
 * @license lucide-preact v1.83.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vt=t=>{let e="",_=!1;for(const n of t){if(n==="-"||n==="_"||n<=" "){_=e.length>0;continue}e.length===0?e+=n.toLowerCase():e+=_?n.toUpperCase():n,_=!1}return e};/**
 * @license lucide-preact v1.83.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gt=t=>{const e=vt(t);return e.charAt(0).toUpperCase()+e.slice(1)};/**
 * @license lucide-preact v1.83.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const j={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};/**
 * @license lucide-preact v1.83.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ne=(...t)=>{const e=new Set;for(const _ of t)if(typeof _=="string")for(const n of _.split(/\s+/))n&&e.add(n);return[...e].join(" ")};/**
 * @license lucide-preact v1.83.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */function J(t){return t!=null}function wt(t,e={}){const _=e.attributeNames??{},n=l=>_[l]??l,c=t.size??t.width??j.width,o=t.size??t.height??j.height,a=t.aliases?.filter(l=>typeof l=="string"&&l.trim()!=="").map(l=>`lucide-${l}`)??[],s=[...t.name?[`lucide-${t.name}`]:[],...a],u=e.className?.split(" ").filter(Boolean)??[],p=e.includeDefaultClasses===!1?ne(...u):ne("lucide",...s,...u);let r=e.strokeWidth??j["stroke-width"];if(e.absoluteStrokeWidth){const l=Number(r)*Number(t.size??t.width??j.width)/Number(e.size??e.width??j.width);Number.isFinite(l)&&(r=l)}return["svg",{...Object.entries(j).reduce((l,[i,h])=>(l[n(i)]=h,l),{}),..."color"in e&&e.color&&{[n("stroke")]:e.color},..."size"in e&&J(e.size)&&{[n("width")]:e.size,[n("height")]:e.size},..."width"in e&&J(e.width)&&{[n("width")]:e.width},..."height"in e&&J(e.height)&&{[n("height")]:e.height},[n("stroke-width")]:r,...p&&{[n("class")]:p},[n("viewBox")]:`0 0 ${c} ${o}`,...e.hasA11yProp===!1?{[n("aria-hidden")]:"true"}:{},..."attributes"in e&&e.attributes},t.node.map(l=>{const[i,h,g]=l,f=e.nonScalingStroke?{[n("vector-effect")]:"non-scaling-stroke",...h}:h;return g?[i,f,g]:[i,f]})]}/**
 * @license lucide-preact v1.83.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bt=t=>{if(t==null||typeof t!="object")return!1;for(const e in t)if(Object.prototype.hasOwnProperty.call(t,e)&&(e.startsWith("aria-")||e==="role"||e==="title")&&t[e]!=null)return!0;return!1};var U,b,K,ye,oe=Object.is,ie=0,Te=[],ce=[],M=y,ke=M.__b,me=M.__r,ve=M.diffed,ge=M.__c,we=M.unmount,be=M.__;function fe(t,e){M.__h&&M.__h(b,t,ie||e),ie=0;var _=b.__H||(b.__H={__:[],__h:[]});return t>=_.__.length&&_.__.push({}),_.__[t]}function Ht(t){return ie=1,xt(qe,t)}function xt(t,e,_){var n=fe(U++,2);if(n.t=t,!n.__c&&(n.__=[qe(void 0,e),function(o){var a=(n.__N||n.__)[0],s=n.t(a,o);oe(a,s)||(n.__N=[s,n.__[1]],n.__c.setState({}))}],n.__c=b,!b.__f)){b.__f=!0;var c=b.shouldComponentUpdate;b.shouldComponentUpdate=function(o,a,s){var u=this.__H;if(!u)return!0;var p=!1,r=this.props!=o;if(u.__.some(function(l){l.__N&&(p=!0,oe(l.__[0],l.__N[0])||(r=!0))}),c){var k=c.call(this,o,a,s);return p?k||r:k}return!p||r}}return n.__}function Wt(t,e){var _=fe(U++,3);!M.__s&&Ct(_.__H,e)&&(_.__P=!0,_.__=t,_.u=e,b.__H.__h.push(_))}function Mt(t){var e=b.context[t.__c],_=fe(U++,9);return _.c=t,e?(_.__==null&&(_.__=!0,e.sub(b)),e.props.value):t.__}function $t(){var t;do{for(;t=ce.shift();)try{q(t)}catch(_){M.__e(_,{__:(t=t.__P)&&t.__v})}for(;t=Te.shift();){var e=t.__H;if(t.__P&&e)try{e.__h.some(q),e.__h.some(ae),e.__h=[]}catch(_){e.__h=[],M.__e(_,t.__v)}}}while(ce.length)}M.__b=function(t){b=null,ke&&ke(t)},M.__=function(t,e){t&&e.__k&&e.__k.__m&&(t.__m=e.__k.__m),be&&be(t,e)},M.__r=function(t){me&&me(t),U=0;var e=(b=t.__c).__H;e&&(K==b?b.__h=[]:(e.__h.some(q),e.__h.some(ae),U=0),e.__h=[],e.__.some(function(_){_.__N&&(_.__=_.__N),_.u=_.__N=void 0})),K=b},M.diffed=function(t){ve&&ve(t);var e=t.__c;e&&e.__H&&(e.__H.__h.length&&Me(Te.push(e)),e.__H.__.some(function(_){_.u&&(_.__H=_.u)})),K=b=null},M.__c=function(t,e){e.some(function(_){try{_.__h.some(q),_.__h=_.__h.filter(function(n){return!n.__||ae(n)})}catch(n){_.__h=[function(){throw n}]}}),ge&&ge(t,e)},M.unmount=function(t){we&&we(t);var e,_,n=t.__c;n&&n.__H&&(n.__H.__.some(function(c){try{if(c.__P&&c.__c){if(_===void 0){for(_=t.__;_&&(!_.__c||!_.__c.__P);)_=_.__;_=_&&_.__c}c.__P=_,Me(ce.push(c))}else q(c)}catch(o){e=o}}),n.__H=void 0,e&&M.__e(e,n.__v))};var xe=typeof requestAnimationFrame=="function";function zt(t){var e,_=function(){clearTimeout(n),xe&&cancelAnimationFrame(e),setTimeout(t)},n=setTimeout(_,35);xe&&(e=requestAnimationFrame(_))}function Me(t){t!=1&&ye==M.requestAnimationFrame||((ye=M.requestAnimationFrame)||zt)($t)}function q(t){var e=b,_=t.__c;typeof _=="function"&&(t.__c=void 0,_()),b=e}function ae(t){var e=b;t.__c=t.__(),b=e}function Ct(t,e){return!t||t.length!=e.length||e.some(function(_,n){return!oe(_,t[n])})}function qe(t,e){return typeof e=="function"?e(t):e}/**
 * @license lucide-preact v1.83.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const St=pt({size:24,color:"currentColor",strokeWidth:2,absoluteStrokeWidth:!1,nonScalingStroke:!1,class:""}),Dt=()=>Mt(St);/**
 * @license lucide-preact v1.83.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $e=t=>typeof t=="object"?t?.value:t,Nt=({color:t,size:e,width:_,height:n,strokeWidth:c,absoluteStrokeWidth:o,nonScalingStroke:a,children:s,iconNode:u=[],icon:p={node:u,aliases:[],size:24},class:r="",className:k="",...l})=>{const{size:i=24,strokeWidth:h=2,absoluteStrokeWidth:g=!1,nonScalingStroke:f=!1,color:m="currentColor",class:d=""}=Dt()??{},[x,v,L=[]]=wt(p,{color:t??m,width:_??e??i,height:n??e??i,strokeWidth:c??h,absoluteStrokeWidth:o??g,nonScalingStroke:a??f,className:ne(d,$e(r),$e(k)),hasA11yProp:!!s||bt(l),attributes:l});return te(x,{...v},[...L.map(([B,W])=>te(B,W)),...We(s)])};/**
 * @license lucide-preact v1.83.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */function w(t,e,_=[]){const n=typeof t=="string"?mt(t,e,_):t,c=({children:o,...a})=>te(Nt,{...a,icon:n},o);return n.name&&(c.displayName=gt(n.name)),c}/**
 * @license lucide-preact v1.83.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ue={name:"bell",size:24,node:[["path",{d:"M10.268 21a2 2 0 0 0 3.464 0",key:"vwvbt9"}],["path",{d:"M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326",key:"11g9vi"}]]};Ue.node;const jt=w(Ue);/**
 * @license lucide-preact v1.83.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Be={name:"book-open",size:24,node:[["path",{d:"M12 5v16",key:"1f6ucr"}],["path",{d:"M20.001 19A2 2 0 0022 17V5a2 2 0 00-1.999-2L16 3.002A5 5 0 0012 5a5 5 0 00-4-2H4a2 2 0 00-2 2v12a2 2 0 001.999 2H8a5 5 0 014 2 5 5 0 014-2z",key:"1fyvmf"}]]};Be.node;const Lt=w(Be);/**
 * @license lucide-preact v1.83.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Fe={name:"bug",size:24,node:[["path",{d:"M12 20v-9",key:"1qisl0"}],["path",{d:"M14 7a4 4 0 0 1 4 4v3a6 6 0 0 1-12 0v-3a4 4 0 0 1 4-4z",key:"uouzyp"}],["path",{d:"M14.12 3.88 16 2",key:"qol33r"}],["path",{d:"M21 21a4 4 0 0 0-3.81-4",key:"1b0z45"}],["path",{d:"M21 5a4 4 0 0 1-3.55 3.97",key:"5cxbf6"}],["path",{d:"M22 13h-4",key:"1jl80f"}],["path",{d:"M3 21a4 4 0 0 1 3.81-4",key:"1fjd4g"}],["path",{d:"M3 5a4 4 0 0 0 3.55 3.97",key:"1d7oge"}],["path",{d:"M6 13H2",key:"82j7cp"}],["path",{d:"m8 2 1.88 1.88",key:"fmnt4t"}],["path",{d:"M9 7.13V6a3 3 0 1 1 6 0v1.13",key:"1vgav8"}]]};Fe.node;const Tt=w(Fe);/**
 * @license lucide-preact v1.83.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ve={name:"check",size:24,node:[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]]};Ve.node;const qt=w(Ve);/**
 * @license lucide-preact v1.83.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ie={name:"chevron-left",size:24,node:[["path",{d:"m15 18-6-6 6-6",key:"1wnfg3"}]]};Ie.node;const Ut=w(Ie);/**
 * @license lucide-preact v1.83.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ee={name:"chevron-right",size:24,node:[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]]};Ee.node;const Bt=w(Ee);/**
 * @license lucide-preact v1.83.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Oe={name:"circle-question-mark",size:24,node:[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M9 9.5a3 2.5 0 016 0c0 2-2 2-3 3.5",key:"1awbb0"}],["path",{d:"M12 17h.01",key:"p32p05"}]],aliases:["help-circle","circle-help"]};Oe.node;const Ft=w(Oe);/**
 * @license lucide-preact v1.83.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Re={name:"coins",size:24,node:[["path",{d:"M13.744 17.736a6 6 0 1 1-7.48-7.48",key:"bq4yh3"}],["path",{d:"M15 6h1v4",key:"11y1tn"}],["path",{d:"m6.134 14.768.866-.5 2 3.464",key:"17snzx"}],["circle",{cx:"16",cy:"8",r:"6",key:"14bfc9"}]]};Re.node;const Vt=w(Re);/**
 * @license lucide-preact v1.83.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ge={name:"dna",size:24,node:[["path",{d:"m10 16 1.5 1.5",key:"11lckj"}],["path",{d:"m14 8-1.5-1.5",key:"1ohn8i"}],["path",{d:"M15 2c-1.798 1.998-2.518 3.995-2.807 5.993",key:"80uv8i"}],["path",{d:"m16.5 10.5 1 1",key:"696xn5"}],["path",{d:"m17 6-2.891-2.891",key:"xu6p2f"}],["path",{d:"M2 15c6.667-6 13.333 0 20-6",key:"1pyr53"}],["path",{d:"m20 9 .891.891",key:"3xwk7g"}],["path",{d:"M3.109 14.109 4 15",key:"q76aoh"}],["path",{d:"m6.5 12.5 1 1",key:"cs35ky"}],["path",{d:"m7 18 2.891 2.891",key:"1sisit"}],["path",{d:"M9 22c1.798-1.998 2.518-3.995 2.807-5.993",key:"q3hbxp"}]]};Ge.node;const It=w(Ge);/**
 * @license lucide-preact v1.83.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Qe={name:"droplets",size:24,node:[["path",{d:"M7 16.3c2.2 0 4-1.83 4-4.05 0-1.16-.57-2.26-1.71-3.19S7.29 6.75 7 5.3c-.29 1.45-1.14 2.84-2.29 3.76S3 11.1 3 12.25c0 2.22 1.8 4.05 4 4.05z",key:"1ptgy4"}],["path",{d:"M12.56 6.6A10.97 10.97 0 0 0 14 3.02c.5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a6.98 6.98 0 0 1-11.91 4.97",key:"1sl1rz"}]]};Qe.node;const Et=w(Qe);/**
 * @license lucide-preact v1.83.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xe={name:"ferris-wheel",size:24,node:[["circle",{cx:"12",cy:"12",r:"2",key:"1c9p78"}],["path",{d:"M12 2v4",key:"3427ic"}],["path",{d:"m6.8 15-3.5 2",key:"hjy98k"}],["path",{d:"m20.7 7-3.5 2",key:"f08gto"}],["path",{d:"M6.8 9 3.3 7",key:"1aevh4"}],["path",{d:"m20.7 17-3.5-2",key:"1liqo3"}],["path",{d:"m9 22 3-8 3 8",key:"wees03"}],["path",{d:"M8 22h8",key:"rmew8v"}],["path",{d:"M18 18.7a9 9 0 1 0-12 0",key:"dhzg4g"}]]};Xe.node;const Ot=w(Xe);/**
 * @license lucide-preact v1.83.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ze={name:"flower-2",size:24,node:[["path",{d:"M12 5a3 3 0 1 1 3 3m-3-3a3 3 0 1 0-3 3m3-3v1M9 8a3 3 0 1 0 3 3M9 8h1m5 0a3 3 0 1 1-3 3m3-3h-1m-2 3v-1",key:"3pnvol"}],["circle",{cx:"12",cy:"8",r:"2",key:"1822b1"}],["path",{d:"M12 10v12",key:"6ubwww"}],["path",{d:"M12 22c4.2 0 7-1.667 7-5-4.2 0-7 1.667-7 5Z",key:"9hd38g"}],["path",{d:"M12 22c-4.2 0-7-1.667-7-5 4.2 0 7 1.667 7 5Z",key:"ufn41s"}]]};Ze.node;const Rt=w(Ze);/**
 * @license lucide-preact v1.83.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Je={name:"grip",size:24,node:[["circle",{cx:"12",cy:"5",r:"1",key:"gxeob9"}],["circle",{cx:"19",cy:"5",r:"1",key:"w8mnmm"}],["circle",{cx:"5",cy:"5",r:"1",key:"lttvr7"}],["circle",{cx:"12",cy:"12",r:"1",key:"41hilf"}],["circle",{cx:"19",cy:"12",r:"1",key:"1wjl8i"}],["circle",{cx:"5",cy:"12",r:"1",key:"1pcz8c"}],["circle",{cx:"12",cy:"19",r:"1",key:"lyex9k"}],["circle",{cx:"19",cy:"19",r:"1",key:"shf9b7"}],["circle",{cx:"5",cy:"19",r:"1",key:"bfqh0e"}]]};Je.node;const Gt=w(Je);/**
 * @license lucide-preact v1.83.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ke={name:"lock-open",size:24,node:[["rect",{width:"18",height:"11",x:"3",y:"11",rx:"2",ry:"2",key:"1w4ew1"}],["path",{d:"M7 11V7a5 5 0 0 1 9.9-1",key:"1mm8w8"}]],aliases:["unlock"]};Ke.node;const Qt=w(Ke);/**
 * @license lucide-preact v1.83.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ye={name:"lock",size:24,node:[["rect",{width:"18",height:"11",x:"3",y:"11",rx:"2",ry:"2",key:"1w4ew1"}],["path",{d:"M7 11V7a5 5 0 0 1 10 0v4",key:"fwvmzm"}]]};Ye.node;const Xt=w(Ye);/**
 * @license lucide-preact v1.83.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const et={name:"pin-off",size:24,node:[["path",{d:"M12 17v5",key:"bb1du9"}],["path",{d:"M15 9.34V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H7.89",key:"znwnzq"}],["path",{d:"m2 2 20 20",key:"1ooewy"}],["path",{d:"M9 9v1.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h11",key:"c9qhm2"}]]};et.node;const Zt=w(et);/**
 * @license lucide-preact v1.83.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tt={name:"pin",size:24,node:[["path",{d:"M12 17v5",key:"bb1du9"}],["path",{d:"M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z",key:"1nkz8b"}]]};tt.node;const Jt=w(tt);/**
 * @license lucide-preact v1.83.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _t={name:"sparkles",size:24,node:[["path",{d:"M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z",key:"1s2grr"}],["path",{d:"M20 2v4",key:"1rf3ol"}],["path",{d:"M22 4h-4",key:"gwowj6"}],["circle",{cx:"4",cy:"20",r:"2",key:"6kqj1y"}]],aliases:["stars"]};_t.node;const Kt=w(_t);/**
 * @license lucide-preact v1.83.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nt={name:"sprout",size:24,node:[["path",{d:"M14 9.536V7a4 4 0 0 1 4-4h1.5a.5.5 0 0 1 .5.5V5a4 4 0 0 1-4 4 4 4 0 0 0-4 4c0 2 1 3 1 5a5 5 0 0 1-1 3",key:"139s4v"}],["path",{d:"M4 9a5 5 0 0 1 8 4 5 5 0 0 1-8-4",key:"1dlkgp"}],["path",{d:"M5 21h14",key:"11awu3"}]]};nt.node;const Yt=w(nt);/**
 * @license lucide-preact v1.83.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ot={name:"sunrise",size:24,node:[["path",{d:"M12 3v6",key:"1holv5"}],["path",{d:"M16 17a4 4 0 00-8 0",key:"101xn4"}],["path",{d:"m19.07 9.93-1.41 1.41",key:"1vdfeg"}],["path",{d:"M2 17h2",key:"7oei6x"}],["path",{d:"M20 17h2",key:"1fpfkl"}],["path",{d:"M22 21H2",key:"1gy6en"}],["path",{d:"m4.93 9.93 1.41 1.41",key:"1vwisp"}],["path",{d:"m9 6 3-3 3 3",key:"1t5rr5"}]]};ot.node;const e_=w(ot);/**
 * @license lucide-preact v1.83.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const it={name:"volume-2",size:24,node:[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",key:"uqj9uw"}],["path",{d:"M16 9a5 5 0 0 1 0 6",key:"1q6k2b"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728",key:"ijwkga"}]]};it.node;const t_=w(it);/**
 * @license lucide-preact v1.83.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ct={name:"volume-x",size:24,node:[["path",{d:"M11 4.702a.7.7 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.7.7 0 0 0 11 19.298z",key:"1p7khw"}],["path",{d:"m16.5 14.5 5-5",key:"cul3yw"}],["path",{d:"m16.5 9.5 5 5",key:"1akey5"}]]};ct.node;const __=w(ct);/**
 * @license lucide-preact v1.83.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const at={name:"x",size:24,node:[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]};at.node;const n_=w(at);export{Z as $,Wt as A,Tt as B,Vt as C,Et as D,Ot as F,Gt as G,Xt as L,Jt as P,Pt as Q,e_ as S,__ as V,n_ as X,At as a,t_ as b,Ut as c,Ht as d,Bt as e,Kt as f,Qt as g,Yt as h,jt as i,Lt as j,qt as k,Ft as l,Zt as m,It as n,Rt as o};
