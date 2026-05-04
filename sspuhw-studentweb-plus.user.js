// ==UserScript==
// @name         sspuhw-studentweb-plus
// @namespace    https://github.com/sspuhw/studentweb-plus
// @version      0.2.0
// @description  上海第二工业大学《操作系统》作业提交页面增强：UI 美化 + 作业状态 + 图片裁切压缩
// @author       sspuhw
// @match        https://studentweb.sspu.edu.cn/*
// @grant        GM_addStyle
// @grant        GM_setValue
// @grant        GM_getValue
// ==/UserScript==

(function () {
  'use strict';

  /* ── Cropper.js v1.6.2 inlined ── */
  var _CropperClass;
  (function() {
    var _win = typeof unsafeWindow !== 'undefined' ? unsafeWindow : window;
    var _prev = _win.Cropper;
    /*!
 * Cropper.js v1.6.2
 * https://fengyuanchen.github.io/cropperjs
 *
 * Copyright 2015-present Chen Fengyuan
 * Released under the MIT license
 *
 * Date: 2024-04-21T07:43:05.335Z
 */
!function(t,e){"object"==typeof exports&&"undefined"!=typeof module?module.exports=e():"function"==typeof define&&define.amd?define(e):(t="undefined"!=typeof globalThis?globalThis:t||self).Cropper=e()}(this,function(){"use strict";function C(e,t){var i,a=Object.keys(e);return Object.getOwnPropertySymbols&&(i=Object.getOwnPropertySymbols(e),t&&(i=i.filter(function(t){return Object.getOwnPropertyDescriptor(e,t).enumerable})),a.push.apply(a,i)),a}function S(a){for(var t=1;t<arguments.length;t++){var n=null!=arguments[t]?arguments[t]:{};t%2?C(Object(n),!0).forEach(function(t){var e,i;e=a,i=n[t=t],(t=D(t))in e?Object.defineProperty(e,t,{value:i,enumerable:!0,configurable:!0,writable:!0}):e[t]=i}):Object.getOwnPropertyDescriptors?Object.defineProperties(a,Object.getOwnPropertyDescriptors(n)):C(Object(n)).forEach(function(t){Object.defineProperty(a,t,Object.getOwnPropertyDescriptor(n,t))})}return a}function D(t){t=function(t,e){if("object"!=typeof t||!t)return t;var i=t[Symbol.toPrimitive];if(void 0===i)return("string"===e?String:Number)(t);if("object"!=typeof(i=i.call(t,e||"default")))return i;throw new TypeError("@@toPrimitive must return a primitive value.")}(t,"string");return"symbol"==typeof t?t:t+""}function j(t){return(j="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(t){return typeof t}:function(t){return t&&"function"==typeof Symbol&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t})(t)}function A(t,e){for(var i=0;i<e.length;i++){var a=e[i];a.enumerable=a.enumerable||!1,a.configurable=!0,"value"in a&&(a.writable=!0),Object.defineProperty(t,D(a.key),a)}}function P(t){return function(t){if(Array.isArray(t))return a(t)}(t)||function(t){if("undefined"!=typeof Symbol&&null!=t[Symbol.iterator]||null!=t["@@iterator"])return Array.from(t)}(t)||function(t,e){var i;if(t)return"string"==typeof t?a(t,e):"Map"===(i="Object"===(i=Object.prototype.toString.call(t).slice(8,-1))&&t.constructor?t.constructor.name:i)||"Set"===i?Array.from(t):"Arguments"===i||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(i)?a(t,e):void 0}(t)||function(){throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")}()}function a(t,e){(null==e||e>t.length)&&(e=t.length);for(var i=0,a=new Array(e);i<e;i++)a[i]=t[i];return a}var t="undefined"!=typeof window&&void 0!==window.document,h=t?window:{},e=!(!t||!h.document.documentElement)&&"ontouchstart"in h.document.documentElement,i=t&&"PointerEvent"in h,c="cropper",I="all",U="crop",q="move",$="zoom",B="e",k="w",O="s",T="n",E="ne",W="nw",H="se",N="sw",Q="".concat(c,"-crop"),K="".concat(c,"-disabled"),L="".concat(c,"-hidden"),Z="".concat(c,"-hide"),G="".concat(c,"-invisible"),n="".concat(c,"-modal"),V="".concat(c,"-move"),d="".concat(c,"Action"),m="".concat(c,"Preview"),F="crop",J="move",_="none",tt="crop",et="cropend",it="cropmove",at="cropstart",nt="dblclick",ot=i?"pointerdown":e?"touchstart":"mousedown",ht=i?"pointermove":e?"touchmove":"mousemove",rt=i?"pointerup pointercancel":e?"touchend touchcancel":"mouseup",st="zoom",ct="image/jpeg",dt=/^e|w|s|n|se|sw|ne|nw|all|crop|move|zoom$/,lt=/^data:/,pt=/^data:image\/jpeg;base64,/,mt=/^img|canvas$/i,ut={viewMode:0,dragMode:F,initialAspectRatio:NaN,aspectRatio:NaN,data:null,preview:"",responsive:!0,restore:!0,checkCrossOrigin:!0,checkOrientation:!0,modal:!0,guides:!0,center:!0,highlight:!0,background:!0,autoCrop:!0,autoCropArea:.8,movable:!0,rotatable:!0,scalable:!0,zoomable:!0,zoomOnTouch:!0,zoomOnWheel:!0,wheelZoomRatio:.1,cropBoxMovable:!0,cropBoxResizable:!0,toggleDragModeOnDblclick:!0,minCanvasWidth:0,minCanvasHeight:0,minCropBoxWidth:0,minCropBoxHeight:0,minContainerWidth:200,minContainerHeight:100,ready:null,cropstart:null,cropmove:null,cropend:null,crop:null,zoom:null},gt=Number.isNaN||h.isNaN;function p(t){return"number"==typeof t&&!gt(t)}function ft(t){return 0<t&&t<1/0}function vt(t){return void 0===t}function o(t){return"object"===j(t)&&null!==t}var wt=Object.prototype.hasOwnProperty;function u(t){if(!o(t))return!1;try{var e=t.constructor,i=e.prototype;return e&&i&&wt.call(i,"isPrototypeOf")}catch(t){return!1}}function l(t){return"function"==typeof t}var bt=Array.prototype.slice;function yt(t){return Array.from?Array.from(t):bt.call(t)}function z(i,a){return i&&l(a)&&(Array.isArray(i)||p(i.length)?yt(i).forEach(function(t,e){a.call(i,t,e,i)}):o(i)&&Object.keys(i).forEach(function(t){a.call(i,i[t],t,i)})),i}var g=Object.assign||function(i){for(var t=arguments.length,e=new Array(1<t?t-1:0),a=1;a<t;a++)e[a-1]=arguments[a];return o(i)&&0<e.length&&e.forEach(function(e){o(e)&&Object.keys(e).forEach(function(t){i[t]=e[t]})}),i},xt=/\.\d*(?:0|9){12}\d*$/;function Y(t,e){e=1<arguments.length&&void 0!==e?e:1e11;return xt.test(t)?Math.round(t*e)/e:t}var Mt=/^width|height|left|top|marginLeft|marginTop$/;function f(t,e){var i=t.style;z(e,function(t,e){Mt.test(e)&&p(t)&&(t="".concat(t,"px")),i[e]=t})}function v(t,e){var i;e&&(p(t.length)?z(t,function(t){v(t,e)}):t.classList?t.classList.add(e):(i=t.className.trim())?i.indexOf(e)<0&&(t.className="".concat(i," ").concat(e)):t.className=e)}function X(t,e){e&&(p(t.length)?z(t,function(t){X(t,e)}):t.classList?t.classList.remove(e):0<=t.className.indexOf(e)&&(t.className=t.className.replace(e,"")))}function r(t,e,i){e&&(p(t.length)?z(t,function(t){r(t,e,i)}):(i?v:X)(t,e))}var Ct=/([a-z\d])([A-Z])/g;function Dt(t){return t.replace(Ct,"$1-$2").toLowerCase()}function Bt(t,e){return o(t[e])?t[e]:t.dataset?t.dataset[e]:t.getAttribute("data-".concat(Dt(e)))}function w(t,e,i){o(i)?t[e]=i:t.dataset?t.dataset[e]=i:t.setAttribute("data-".concat(Dt(e)),i)}var kt,Ot,Tt=/\s\s*/,Et=(Ot=!1,t&&(kt=!1,i=function(){},e=Object.defineProperty({},"once",{get:function(){return Ot=!0,kt},set:function(t){kt=t}}),h.addEventListener("test",i,e),h.removeEventListener("test",i,e)),Ot);function s(i,t,a,e){var n=3<arguments.length&&void 0!==e?e:{},o=a;t.trim().split(Tt).forEach(function(t){var e;Et||(e=i.listeners)&&e[t]&&e[t][a]&&(o=e[t][a],delete e[t][a],0===Object.keys(e[t]).length&&delete e[t],0===Object.keys(e).length)&&delete i.listeners,i.removeEventListener(t,o,n)})}function b(o,t,h,e){var r=3<arguments.length&&void 0!==e?e:{},s=h;t.trim().split(Tt).forEach(function(a){var t,n;r.once&&!Et&&(t=o.listeners,s=function(){delete n[a][h],o.removeEventListener(a,s,r);for(var t=arguments.length,e=new Array(t),i=0;i<t;i++)e[i]=arguments[i];h.apply(o,e)},(n=void 0===t?{}:t)[a]||(n[a]={}),n[a][h]&&o.removeEventListener(a,n[a][h],r),n[a][h]=s,o.listeners=n),o.addEventListener(a,s,r)})}function y(t,e,i){var a;return l(Event)&&l(CustomEvent)?a=new CustomEvent(e,{detail:i,bubbles:!0,cancelable:!0}):(a=document.createEvent("CustomEvent")).initCustomEvent(e,!0,!0,i),t.dispatchEvent(a)}function Wt(t){t=t.getBoundingClientRect();return{left:t.left+(window.pageXOffset-document.documentElement.clientLeft),top:t.top+(window.pageYOffset-document.documentElement.clientTop)}}var Ht=h.location,Nt=/^(\w+:)\/\/([^:/?#]*):?(\d*)/i;function Lt(t){t=t.match(Nt);return null!==t&&(t[1]!==Ht.protocol||t[2]!==Ht.hostname||t[3]!==Ht.port)}function zt(t){var e="timestamp=".concat((new Date).getTime());return t+(-1===t.indexOf("?")?"?":"&")+e}function x(t){var e=t.rotate,i=t.scaleX,a=t.scaleY,n=t.translateX,t=t.translateY,o=[],n=(p(n)&&0!==n&&o.push("translateX(".concat(n,"px)")),p(t)&&0!==t&&o.push("translateY(".concat(t,"px)")),p(e)&&0!==e&&o.push("rotate(".concat(e,"deg)")),p(i)&&1!==i&&o.push("scaleX(".concat(i,")")),p(a)&&1!==a&&o.push("scaleY(".concat(a,")")),o.length?o.join(" "):"none");return{WebkitTransform:n,msTransform:n,transform:n}}function M(t,e){var i=t.pageX,t=t.pageY,a={endX:i,endY:t};return e?a:S({startX:i,startY:t},a)}function R(t,e){var i,a=t.aspectRatio,n=t.height,t=t.width,e=1<arguments.length&&void 0!==e?e:"contain",o=ft(t),h=ft(n);return o&&h?(i=n*a,"contain"===e&&t<i||"cover"===e&&i<t?n=t/a:t=n*a):o?n=t/a:h&&(t=n*a),{width:t,height:n}}var Yt=String.fromCharCode;var Xt=/^data:.*,/;function Rt(t){var e,i,a,n,o,h,r,s=new DataView(t);try{if(255===s.getUint8(0)&&216===s.getUint8(1))for(var c=s.byteLength,d=2;d+1<c;){if(255===s.getUint8(d)&&225===s.getUint8(d+1)){i=d;break}d+=1}if(a=i&&(n=i+10,"Exif"===function(t,e,i){var a="";i+=e;for(var n=e;n<i;n+=1)a+=Yt(t.getUint8(n));return a}(s,i+4,4))&&((r=18761===(o=s.getUint16(n)))||19789===o)&&42===s.getUint16(n+2,r)&&8<=(h=s.getUint32(n+4,r))?n+h:a)for(var l,p=s.getUint16(a,r),m=0;m<p;m+=1)if(l=a+12*m+2,274===s.getUint16(l,r)){l+=8,e=s.getUint16(l,r),s.setUint16(l,1,r);break}}catch(t){e=1}return e}var t={render:function(){this.initContainer(),this.initCanvas(),this.initCropBox(),this.renderCanvas(),this.cropped&&this.renderCropBox()},initContainer:function(){var t=this.element,e=this.options,i=this.container,a=this.cropper,n=Number(e.minContainerWidth),e=Number(e.minContainerHeight),n=(v(a,L),X(t,L),{width:Math.max(i.offsetWidth,0<=n?n:200),height:Math.max(i.offsetHeight,0<=e?e:100)});f(a,{width:(this.containerData=n).width,height:n.height}),v(t,L),X(a,L)},initCanvas:function(){var t=this.containerData,e=this.imageData,i=this.options.viewMode,a=Math.abs(e.rotate)%180==90,n=a?e.naturalHeight:e.naturalWidth,a=a?e.naturalWidth:e.naturalHeight,e=n/a,o=t.width,h=t.height,e=(t.height*e>t.width?3===i?o=t.height*e:h=t.width/e:3===i?h=t.width/e:o=t.height*e,{aspectRatio:e,naturalWidth:n,naturalHeight:a,width:o,height:h});this.canvasData=e,this.limited=1===i||2===i,this.limitCanvas(!0,!0),e.width=Math.min(Math.max(e.width,e.minWidth),e.maxWidth),e.height=Math.min(Math.max(e.height,e.minHeight),e.maxHeight),e.left=(t.width-e.width)/2,e.top=(t.height-e.height)/2,e.oldLeft=e.left,e.oldTop=e.top,this.initialCanvasData=g({},e)},limitCanvas:function(t,e){var i=this.options,a=this.containerData,n=this.canvasData,o=this.cropBoxData,h=i.viewMode,r=n.aspectRatio,s=this.cropped&&o;t&&(t=Number(i.minCanvasWidth)||0,i=Number(i.minCanvasHeight)||0,1<h?(t=Math.max(t,a.width),i=Math.max(i,a.height),3===h&&(t<i*r?t=i*r:i=t/r)):0<h&&(t?t=Math.max(t,s?o.width:0):i?i=Math.max(i,s?o.height:0):s&&((t=o.width)<(i=o.height)*r?t=i*r:i=t/r)),t=(r=R({aspectRatio:r,width:t,height:i})).width,i=r.height,n.minWidth=t,n.minHeight=i,n.maxWidth=1/0,n.maxHeight=1/0),e&&((s?0:1)<h?(r=a.width-n.width,t=a.height-n.height,n.minLeft=Math.min(0,r),n.minTop=Math.min(0,t),n.maxLeft=Math.max(0,r),n.maxTop=Math.max(0,t),s&&this.limited&&(n.minLeft=Math.min(o.left,o.left+(o.width-n.width)),n.minTop=Math.min(o.top,o.top+(o.height-n.height)),n.maxLeft=o.left,n.maxTop=o.top,2===h)&&(n.width>=a.width&&(n.minLeft=Math.min(0,r),n.maxLeft=Math.max(0,r)),n.height>=a.height)&&(n.minTop=Math.min(0,t),n.maxTop=Math.max(0,t))):(n.minLeft=-n.width,n.minTop=-n.height,n.maxLeft=a.width,n.maxTop=a.height))},renderCanvas:function(t,e){var i,a,n,o,h=this.canvasData,r=this.imageData;e&&(e={width:r.naturalWidth*Math.abs(r.scaleX||1),height:r.naturalHeight*Math.abs(r.scaleY||1),degree:r.rotate||0},r=e.width,o=e.height,e=e.degree,i=90==(e=Math.abs(e)%180)?{width:o,height:r}:(a=e%90*Math.PI/180,i=Math.sin(a),n=r*(a=Math.cos(a))+o*i,r=r*i+o*a,90<e?{width:r,height:n}:{width:n,height:r}),a=h.width*((o=i.width)/h.naturalWidth),n=h.height*((e=i.height)/h.naturalHeight),h.left-=(a-h.width)/2,h.top-=(n-h.height)/2,h.width=a,h.height=n,h.aspectRatio=o/e,h.naturalWidth=o,h.naturalHeight=e,this.limitCanvas(!0,!1)),(h.width>h.maxWidth||h.width<h.minWidth)&&(h.left=h.oldLeft),(h.height>h.maxHeight||h.height<h.minHeight)&&(h.top=h.oldTop),h.width=Math.min(Math.max(h.width,h.minWidth),h.maxWidth),h.height=Math.min(Math.max(h.height,h.minHeight),h.maxHeight),this.limitCanvas(!1,!0),h.left=Math.min(Math.max(h.left,h.minLeft),h.maxLeft),h.top=Math.min(Math.max(h.top,h.minTop),h.maxTop),h.oldLeft=h.left,h.oldTop=h.top,f(this.canvas,g({width:h.width,height:h.height},x({translateX:h.left,translateY:h.top}))),this.renderImage(t),this.cropped&&this.limited&&this.limitCropBox(!0,!0)},renderImage:function(t){var e=this.canvasData,i=this.imageData,a=i.naturalWidth*(e.width/e.naturalWidth),n=i.naturalHeight*(e.height/e.naturalHeight);g(i,{width:a,height:n,left:(e.width-a)/2,top:(e.height-n)/2}),f(this.image,g({width:i.width,height:i.height},x(g({translateX:i.left,translateY:i.top},i)))),t&&this.output()},initCropBox:function(){var t=this.options,e=this.canvasData,i=t.aspectRatio||t.initialAspectRatio,t=Number(t.autoCropArea)||.8,a={width:e.width,height:e.height};i&&(e.height*i>e.width?a.height=a.width/i:a.width=a.height*i),this.cropBoxData=a,this.limitCropBox(!0,!0),a.width=Math.min(Math.max(a.width,a.minWidth),a.maxWidth),a.height=Math.min(Math.max(a.height,a.minHeight),a.maxHeight),a.width=Math.max(a.minWidth,a.width*t),a.height=Math.max(a.minHeight,a.height*t),a.left=e.left+(e.width-a.width)/2,a.top=e.top+(e.height-a.height)/2,a.oldLeft=a.left,a.oldTop=a.top,this.initialCropBoxData=g({},a)},limitCropBox:function(t,e){var i,a,n=this.options,o=this.containerData,h=this.canvasData,r=this.cropBoxData,s=this.limited,c=n.aspectRatio;t&&(t=Number(n.minCropBoxWidth)||0,n=Number(n.minCropBoxHeight)||0,i=s?Math.min(o.width,h.width,h.width+h.left,o.width-h.left):o.width,a=s?Math.min(o.height,h.height,h.height+h.top,o.height-h.top):o.height,t=Math.min(t,o.width),n=Math.min(n,o.height),c&&(t&&n?t<n*c?n=t/c:t=n*c:t?n=t/c:n&&(t=n*c),i<a*c?a=i/c:i=a*c),r.minWidth=Math.min(t,i),r.minHeight=Math.min(n,a),r.maxWidth=i,r.maxHeight=a),e&&(s?(r.minLeft=Math.max(0,h.left),r.minTop=Math.max(0,h.top),r.maxLeft=Math.min(o.width,h.left+h.width)-r.width,r.maxTop=Math.min(o.height,h.top+h.height)-r.height):(r.minLeft=0,r.minTop=0,r.maxLeft=o.width-r.width,r.maxTop=o.height-r.height))},renderCropBox:function(){var t=this.options,e=this.containerData,i=this.cropBoxData;(i.width>i.maxWidth||i.width<i.minWidth)&&(i.left=i.oldLeft),(i.height>i.maxHeight||i.height<i.minHeight)&&(i.top=i.oldTop),i.width=Math.min(Math.max(i.width,i.minWidth),i.maxWidth),i.height=Math.min(Math.max(i.height,i.minHeight),i.maxHeight),this.limitCropBox(!1,!0),i.left=Math.min(Math.max(i.left,i.minLeft),i.maxLeft),i.top=Math.min(Math.max(i.top,i.minTop),i.maxTop),i.oldLeft=i.left,i.oldTop=i.top,t.movable&&t.cropBoxMovable&&w(this.face,d,i.width>=e.width&&i.height>=e.height?q:I),f(this.cropBox,g({width:i.width,height:i.height},x({translateX:i.left,translateY:i.top}))),this.cropped&&this.limited&&this.limitCanvas(!0,!0),this.disabled||this.output()},output:function(){this.preview(),y(this.element,tt,this.getData())}},i={initPreview:function(){var t=this.element,i=this.crossOrigin,e=this.options.preview,a=i?this.crossOriginUrl:this.url,n=t.alt||"The image to preview",o=document.createElement("img");i&&(o.crossOrigin=i),o.src=a,o.alt=n,this.viewBox.appendChild(o),this.viewBoxImage=o,e&&("string"==typeof(o=e)?o=t.ownerDocument.querySelectorAll(e):e.querySelector&&(o=[e]),z(this.previews=o,function(t){var e=document.createElement("img");w(t,m,{width:t.offsetWidth,height:t.offsetHeight,html:t.innerHTML}),i&&(e.crossOrigin=i),e.src=a,e.alt=n,e.style.cssText='display:block;width:100%;height:auto;min-width:0!important;min-height:0!important;max-width:none!important;max-height:none!important;image-orientation:0deg!important;"',t.innerHTML="",t.appendChild(e)}))},resetPreview:function(){z(this.previews,function(e){var i=Bt(e,m),i=(f(e,{width:i.width,height:i.height}),e.innerHTML=i.html,e),e=m;if(o(i[e]))try{delete i[e]}catch(t){i[e]=void 0}else if(i.dataset)try{delete i.dataset[e]}catch(t){i.dataset[e]=void 0}else i.removeAttribute("data-".concat(Dt(e)))})},preview:function(){var h=this.imageData,t=this.canvasData,e=this.cropBoxData,r=e.width,s=e.height,c=h.width,d=h.height,l=e.left-t.left-h.left,p=e.top-t.top-h.top;this.cropped&&!this.disabled&&(f(this.viewBoxImage,g({width:c,height:d},x(g({translateX:-l,translateY:-p},h)))),z(this.previews,function(t){var e=Bt(t,m),i=e.width,e=e.height,a=i,n=e,o=1;r&&(n=s*(o=i/r)),s&&e<n&&(a=r*(o=e/s),n=e),f(t,{width:a,height:n}),f(t.getElementsByTagName("img")[0],g({width:c*o,height:d*o},x(g({translateX:-l*o,translateY:-p*o},h))))}))}},e={bind:function(){var t=this.element,e=this.options,i=this.cropper;l(e.cropstart)&&b(t,at,e.cropstart),l(e.cropmove)&&b(t,it,e.cropmove),l(e.cropend)&&b(t,et,e.cropend),l(e.crop)&&b(t,tt,e.crop),l(e.zoom)&&b(t,st,e.zoom),b(i,ot,this.onCropStart=this.cropStart.bind(this)),e.zoomable&&e.zoomOnWheel&&b(i,"wheel",this.onWheel=this.wheel.bind(this),{passive:!1,capture:!0}),e.toggleDragModeOnDblclick&&b(i,nt,this.onDblclick=this.dblclick.bind(this)),b(t.ownerDocument,ht,this.onCropMove=this.cropMove.bind(this)),b(t.ownerDocument,rt,this.onCropEnd=this.cropEnd.bind(this)),e.responsive&&b(window,"resize",this.onResize=this.resize.bind(this))},unbind:function(){var t=this.element,e=this.options,i=this.cropper;l(e.cropstart)&&s(t,at,e.cropstart),l(e.cropmove)&&s(t,it,e.cropmove),l(e.cropend)&&s(t,et,e.cropend),l(e.crop)&&s(t,tt,e.crop),l(e.zoom)&&s(t,st,e.zoom),s(i,ot,this.onCropStart),e.zoomable&&e.zoomOnWheel&&s(i,"wheel",this.onWheel,{passive:!1,capture:!0}),e.toggleDragModeOnDblclick&&s(i,nt,this.onDblclick),s(t.ownerDocument,ht,this.onCropMove),s(t.ownerDocument,rt,this.onCropEnd),e.responsive&&s(window,"resize",this.onResize)}},St={resize:function(){var t,e,i,a,n,o,h;this.disabled||(t=this.options,a=this.container,e=this.containerData,i=a.offsetWidth/e.width,a=a.offsetHeight/e.height,1!=(n=Math.abs(i-1)>Math.abs(a-1)?i:a)&&(t.restore&&(o=this.getCanvasData(),h=this.getCropBoxData()),this.render(),t.restore)&&(this.setCanvasData(z(o,function(t,e){o[e]=t*n})),this.setCropBoxData(z(h,function(t,e){h[e]=t*n}))))},dblclick:function(){var t,e;this.disabled||this.options.dragMode===_||this.setDragMode((t=this.dragBox,e=Q,(t.classList?t.classList.contains(e):-1<t.className.indexOf(e))?J:F))},wheel:function(t){var e=this,i=Number(this.options.wheelZoomRatio)||.1,a=1;this.disabled||(t.preventDefault(),this.wheeling)||(this.wheeling=!0,setTimeout(function(){e.wheeling=!1},50),t.deltaY?a=0<t.deltaY?1:-1:t.wheelDelta?a=-t.wheelDelta/120:t.detail&&(a=0<t.detail?1:-1),this.zoom(-a*i,t))},cropStart:function(t){var e,i=t.buttons,a=t.button;this.disabled||("mousedown"===t.type||"pointerdown"===t.type&&"mouse"===t.pointerType)&&(p(i)&&1!==i||p(a)&&0!==a||t.ctrlKey)||(i=this.options,e=this.pointers,t.changedTouches?z(t.changedTouches,function(t){e[t.identifier]=M(t)}):e[t.pointerId||0]=M(t),a=1<Object.keys(e).length&&i.zoomable&&i.zoomOnTouch?$:Bt(t.target,d),dt.test(a)&&!1!==y(this.element,at,{originalEvent:t,action:a})&&(t.preventDefault(),this.action=a,this.cropping=!1,a===U)&&(this.cropping=!0,v(this.dragBox,n)))},cropMove:function(t){var e,i=this.action;!this.disabled&&i&&(e=this.pointers,t.preventDefault(),!1!==y(this.element,it,{originalEvent:t,action:i}))&&(t.changedTouches?z(t.changedTouches,function(t){g(e[t.identifier]||{},M(t,!0))}):g(e[t.pointerId||0]||{},M(t,!0)),this.change(t))},cropEnd:function(t){var e,i;this.disabled||(e=this.action,i=this.pointers,t.changedTouches?z(t.changedTouches,function(t){delete i[t.identifier]}):delete i[t.pointerId||0],e&&(t.preventDefault(),Object.keys(i).length||(this.action=""),this.cropping&&(this.cropping=!1,r(this.dragBox,n,this.cropped&&this.options.modal)),y(this.element,et,{originalEvent:t,action:e})))}},jt={change:function(t){function e(t){switch(t){case B:f+D.x>y&&(D.x=y-f);break;case k:p+D.x<w&&(D.x=w-p);break;case T:m+D.y<b&&(D.y=b-m);break;case O:v+D.y>x&&(D.y=x-v)}}var i,a,o,n=this.options,h=this.canvasData,r=this.containerData,s=this.cropBoxData,c=this.pointers,d=this.action,l=n.aspectRatio,p=s.left,m=s.top,u=s.width,g=s.height,f=p+u,v=m+g,w=0,b=0,y=r.width,x=r.height,M=!0,C=(!l&&t.shiftKey&&(l=u&&g?u/g:1),this.limited&&(w=s.minLeft,b=s.minTop,y=w+Math.min(r.width,h.width,h.left+h.width),x=b+Math.min(r.height,h.height,h.top+h.height)),c[Object.keys(c)[0]]),D={x:C.endX-C.startX,y:C.endY-C.startY};switch(d){case I:p+=D.x,m+=D.y;break;case B:0<=D.x&&(y<=f||l&&(m<=b||x<=v))?M=!1:(e(B),(u+=D.x)<0&&(d=k,p-=u=-u),l&&(m+=(s.height-(g=u/l))/2));break;case T:D.y<=0&&(m<=b||l&&(p<=w||y<=f))?M=!1:(e(T),g-=D.y,m+=D.y,g<0&&(d=O,m-=g=-g),l&&(p+=(s.width-(u=g*l))/2));break;case k:D.x<=0&&(p<=w||l&&(m<=b||x<=v))?M=!1:(e(k),u-=D.x,p+=D.x,u<0&&(d=B,p-=u=-u),l&&(m+=(s.height-(g=u/l))/2));break;case O:0<=D.y&&(x<=v||l&&(p<=w||y<=f))?M=!1:(e(O),(g+=D.y)<0&&(d=T,m-=g=-g),l&&(p+=(s.width-(u=g*l))/2));break;case E:if(l){if(D.y<=0&&(m<=b||y<=f)){M=!1;break}e(T),g-=D.y,m+=D.y,u=g*l}else e(T),e(B),!(0<=D.x)||f<y?u+=D.x:D.y<=0&&m<=b&&(M=!1),(!(D.y<=0)||b<m)&&(g-=D.y,m+=D.y);u<0&&g<0?(d=N,m-=g=-g,p-=u=-u):u<0?(d=W,p-=u=-u):g<0&&(d=H,m-=g=-g);break;case W:if(l){if(D.y<=0&&(m<=b||p<=w)){M=!1;break}e(T),g-=D.y,m+=D.y,p+=s.width-(u=g*l)}else e(T),e(k),!(D.x<=0)||w<p?(u-=D.x,p+=D.x):D.y<=0&&m<=b&&(M=!1),(!(D.y<=0)||b<m)&&(g-=D.y,m+=D.y);u<0&&g<0?(d=H,m-=g=-g,p-=u=-u):u<0?(d=E,p-=u=-u):g<0&&(d=N,m-=g=-g);break;case N:if(l){if(D.x<=0&&(p<=w||x<=v)){M=!1;break}e(k),u-=D.x,p+=D.x,g=u/l}else e(O),e(k),!(D.x<=0)||w<p?(u-=D.x,p+=D.x):0<=D.y&&x<=v&&(M=!1),(!(0<=D.y)||v<x)&&(g+=D.y);u<0&&g<0?(d=E,m-=g=-g,p-=u=-u):u<0?(d=H,p-=u=-u):g<0&&(d=W,m-=g=-g);break;case H:if(l){if(0<=D.x&&(y<=f||x<=v)){M=!1;break}e(B),g=(u+=D.x)/l}else e(O),e(B),!(0<=D.x)||f<y?u+=D.x:0<=D.y&&x<=v&&(M=!1),(!(0<=D.y)||v<x)&&(g+=D.y);u<0&&g<0?(d=W,m-=g=-g,p-=u=-u):u<0?(d=N,p-=u=-u):g<0&&(d=E,m-=g=-g);break;case q:this.move(D.x,D.y),M=!1;break;case $:this.zoom((a=S({},i=c),o=0,z(i,function(n,t){delete a[t],z(a,function(t){var e=Math.abs(n.startX-t.startX),i=Math.abs(n.startY-t.startY),a=Math.abs(n.endX-t.endX),t=Math.abs(n.endY-t.endY),e=Math.sqrt(e*e+i*i),i=(Math.sqrt(a*a+t*t)-e)/e;Math.abs(i)>Math.abs(o)&&(o=i)})}),o),t),M=!1;break;case U:D.x&&D.y?(i=Wt(this.cropper),p=C.startX-i.left,m=C.startY-i.top,u=s.minWidth,g=s.minHeight,0<D.x?d=0<D.y?H:E:D.x<0&&(p-=u,d=0<D.y?N:W),D.y<0&&(m-=g),this.cropped||(X(this.cropBox,L),this.cropped=!0,this.limited&&this.limitCropBox(!0,!0))):M=!1}M&&(s.width=u,s.height=g,s.left=p,s.top=m,this.action=d,this.renderCropBox()),z(c,function(t){t.startX=t.endX,t.startY=t.endY})}},At={crop:function(){return!this.ready||this.cropped||this.disabled||(this.cropped=!0,this.limitCropBox(!0,!0),this.options.modal&&v(this.dragBox,n),X(this.cropBox,L),this.setCropBoxData(this.initialCropBoxData)),this},reset:function(){return this.ready&&!this.disabled&&(this.imageData=g({},this.initialImageData),this.canvasData=g({},this.initialCanvasData),this.cropBoxData=g({},this.initialCropBoxData),this.renderCanvas(),this.cropped)&&this.renderCropBox(),this},clear:function(){return this.cropped&&!this.disabled&&(g(this.cropBoxData,{left:0,top:0,width:0,height:0}),this.cropped=!1,this.renderCropBox(),this.limitCanvas(!0,!0),this.renderCanvas(),X(this.dragBox,n),v(this.cropBox,L)),this},replace:function(e){var t=1<arguments.length&&void 0!==arguments[1]&&arguments[1];return!this.disabled&&e&&(this.isImg&&(this.element.src=e),t?(this.url=e,this.image.src=e,this.ready&&(this.viewBoxImage.src=e,z(this.previews,function(t){t.getElementsByTagName("img")[0].src=e}))):(this.isImg&&(this.replaced=!0),this.options.data=null,this.uncreate(),this.load(e))),this},enable:function(){return this.ready&&this.disabled&&(this.disabled=!1,X(this.cropper,K)),this},disable:function(){return this.ready&&!this.disabled&&(this.disabled=!0,v(this.cropper,K)),this},destroy:function(){var t=this.element;return t[c]&&(t[c]=void 0,this.isImg&&this.replaced&&(t.src=this.originalUrl),this.uncreate()),this},move:function(t){var e=1<arguments.length&&void 0!==arguments[1]?arguments[1]:t,i=this.canvasData,a=i.left,i=i.top;return this.moveTo(vt(t)?t:a+Number(t),vt(e)?e:i+Number(e))},moveTo:function(t){var e=1<arguments.length&&void 0!==arguments[1]?arguments[1]:t,i=this.canvasData,a=!1;return t=Number(t),e=Number(e),this.ready&&!this.disabled&&this.options.movable&&(p(t)&&(i.left=t,a=!0),p(e)&&(i.top=e,a=!0),a)&&this.renderCanvas(!0),this},zoom:function(t,e){var i=this.canvasData;return t=Number(t),this.zoomTo(i.width*(t=t<0?1/(1-t):1+t)/i.naturalWidth,null,e)},zoomTo:function(t,e,i){var a,n,o,h=this.options,r=this.canvasData,s=r.width,c=r.height,d=r.naturalWidth,l=r.naturalHeight;if(0<=(t=Number(t))&&this.ready&&!this.disabled&&h.zoomable){h=d*t,l=l*t;if(!1===y(this.element,st,{ratio:t,oldRatio:s/d,originalEvent:i}))return this;i?(t=this.pointers,d=Wt(this.cropper),t=t&&Object.keys(t).length?(o=n=a=0,z(t,function(t){var e=t.startX,t=t.startY;a+=e,n+=t,o+=1}),{pageX:a/=o,pageY:n/=o}):{pageX:i.pageX,pageY:i.pageY},r.left-=(h-s)*((t.pageX-d.left-r.left)/s),r.top-=(l-c)*((t.pageY-d.top-r.top)/c)):u(e)&&p(e.x)&&p(e.y)?(r.left-=(h-s)*((e.x-r.left)/s),r.top-=(l-c)*((e.y-r.top)/c)):(r.left-=(h-s)/2,r.top-=(l-c)/2),r.width=h,r.height=l,this.renderCanvas(!0)}return this},rotate:function(t){return this.rotateTo((this.imageData.rotate||0)+Number(t))},rotateTo:function(t){return p(t=Number(t))&&this.ready&&!this.disabled&&this.options.rotatable&&(this.imageData.rotate=t%360,this.renderCanvas(!0,!0)),this},scaleX:function(t){var e=this.imageData.scaleY;return this.scale(t,p(e)?e:1)},scaleY:function(t){var e=this.imageData.scaleX;return this.scale(p(e)?e:1,t)},scale:function(t){var e=1<arguments.length&&void 0!==arguments[1]?arguments[1]:t,i=this.imageData,a=!1;return t=Number(t),e=Number(e),this.ready&&!this.disabled&&this.options.scalable&&(p(t)&&(i.scaleX=t,a=!0),p(e)&&(i.scaleY=e,a=!0),a)&&this.renderCanvas(!0,!0),this},getData:function(){var i,a,t=0<arguments.length&&void 0!==arguments[0]&&arguments[0],e=this.options,n=this.imageData,o=this.canvasData,h=this.cropBoxData;return this.ready&&this.cropped?(i={x:h.left-o.left,y:h.top-o.top,width:h.width,height:h.height},a=n.width/n.naturalWidth,z(i,function(t,e){i[e]=t/a}),t&&(o=Math.round(i.y+i.height),h=Math.round(i.x+i.width),i.x=Math.round(i.x),i.y=Math.round(i.y),i.width=h-i.x,i.height=o-i.y)):i={x:0,y:0,width:0,height:0},e.rotatable&&(i.rotate=n.rotate||0),e.scalable&&(i.scaleX=n.scaleX||1,i.scaleY=n.scaleY||1),i},setData:function(t){var e,i=this.options,a=this.imageData,n=this.canvasData,o={};return this.ready&&!this.disabled&&u(t)&&(e=!1,i.rotatable&&p(t.rotate)&&t.rotate!==a.rotate&&(a.rotate=t.rotate,e=!0),i.scalable&&(p(t.scaleX)&&t.scaleX!==a.scaleX&&(a.scaleX=t.scaleX,e=!0),p(t.scaleY))&&t.scaleY!==a.scaleY&&(a.scaleY=t.scaleY,e=!0),e&&this.renderCanvas(!0,!0),i=a.width/a.naturalWidth,p(t.x)&&(o.left=t.x*i+n.left),p(t.y)&&(o.top=t.y*i+n.top),p(t.width)&&(o.width=t.width*i),p(t.height)&&(o.height=t.height*i),this.setCropBoxData(o)),this},getContainerData:function(){return this.ready?g({},this.containerData):{}},getImageData:function(){return this.sized?g({},this.imageData):{}},getCanvasData:function(){var e=this.canvasData,i={};return this.ready&&z(["left","top","width","height","naturalWidth","naturalHeight"],function(t){i[t]=e[t]}),i},setCanvasData:function(t){var e=this.canvasData,i=e.aspectRatio;return this.ready&&!this.disabled&&u(t)&&(p(t.left)&&(e.left=t.left),p(t.top)&&(e.top=t.top),p(t.width)?(e.width=t.width,e.height=t.width/i):p(t.height)&&(e.height=t.height,e.width=t.height*i),this.renderCanvas(!0)),this},getCropBoxData:function(){var t,e=this.cropBoxData;return(t=this.ready&&this.cropped?{left:e.left,top:e.top,width:e.width,height:e.height}:t)||{}},setCropBoxData:function(t){var e,i,a=this.cropBoxData,n=this.options.aspectRatio;return this.ready&&this.cropped&&!this.disabled&&u(t)&&(p(t.left)&&(a.left=t.left),p(t.top)&&(a.top=t.top),p(t.width)&&t.width!==a.width&&(e=!0,a.width=t.width),p(t.height)&&t.height!==a.height&&(i=!0,a.height=t.height),n&&(e?a.height=a.width/n:i&&(a.width=a.height*n)),this.renderCropBox()),this},getCroppedCanvas:function(){var t,e,i,a,n,o,h,r,s,c,d,l,p,m,u,g,f,v,w,b,y,x,M,C,D,B,k,O=0<arguments.length&&void 0!==arguments[0]?arguments[0]:{};return this.ready&&window.HTMLCanvasElement?(B=this.canvasData,u=this.image,l=this.imageData,a=B,v=O,g=l.aspectRatio,e=l.naturalWidth,n=l.naturalHeight,c=void 0===(c=l.rotate)?0:c,d=void 0===(d=l.scaleX)?1:d,l=void 0===(l=l.scaleY)?1:l,i=a.aspectRatio,r=a.naturalWidth,a=a.naturalHeight,h=void 0===(h=v.fillColor)?"transparent":h,p=void 0===(p=v.imageSmoothingEnabled)||p,m=void 0===(m=v.imageSmoothingQuality)?"low":m,o=void 0===(o=v.maxWidth)?1/0:o,k=void 0===(k=v.maxHeight)?1/0:k,t=void 0===(t=v.minWidth)?0:t,v=void 0===(v=v.minHeight)?0:v,w=document.createElement("canvas"),f=w.getContext("2d"),s=R({aspectRatio:i,width:o,height:k}),i=R({aspectRatio:i,width:t,height:v},"cover"),r=Math.min(s.width,Math.max(i.width,r)),s=Math.min(s.height,Math.max(i.height,a)),i=R({aspectRatio:g,width:o,height:k}),a=R({aspectRatio:g,width:t,height:v},"cover"),o=Math.min(i.width,Math.max(a.width,e)),k=Math.min(i.height,Math.max(a.height,n)),g=[-o/2,-k/2,o,k],w.width=Y(r),w.height=Y(s),f.fillStyle=h,f.fillRect(0,0,r,s),f.save(),f.translate(r/2,s/2),f.rotate(c*Math.PI/180),f.scale(d,l),f.imageSmoothingEnabled=p,f.imageSmoothingQuality=m,f.drawImage.apply(f,[u].concat(P(g.map(function(t){return Math.floor(Y(t))})))),f.restore(),t=w,this.cropped?(e=(v=this.getData(O.rounded)).x,i=v.y,a=v.width,n=v.height,1!=(o=t.width/Math.floor(B.naturalWidth))&&(e*=o,i*=o,a*=o,n*=o),h=R({aspectRatio:k=a/n,width:O.maxWidth||1/0,height:O.maxHeight||1/0}),r=R({aspectRatio:k,width:O.minWidth||0,height:O.minHeight||0},"cover"),c=(s=R({aspectRatio:k,width:O.width||(1!=o?t.width:a),height:O.height||(1!=o?t.height:n)})).width,d=s.height,c=Math.min(h.width,Math.max(r.width,c)),d=Math.min(h.height,Math.max(r.height,d)),p=(l=document.createElement("canvas")).getContext("2d"),l.width=Y(c),l.height=Y(d),p.fillStyle=O.fillColor||"transparent",p.fillRect(0,0,c,d),m=O.imageSmoothingEnabled,u=O.imageSmoothingQuality,p.imageSmoothingEnabled=void 0===m||m,u&&(p.imageSmoothingQuality=u),g=t.width,f=t.height,w=i,(v=e)<=-a||g<v?C=x=b=v=0:v<=0?(x=-v,v=0,C=b=Math.min(g,a+v)):v<=g&&(x=0,C=b=Math.min(a,g-v)),b<=0||w<=-n||f<w?D=M=y=w=0:w<=0?(M=-w,w=0,D=y=Math.min(f,n+w)):w<=f&&(M=0,D=y=Math.min(n,f-w)),B=[v,w,b,y],0<C&&0<D&&B.push(x*(k=c/a),M*k,C*k,D*k),p.drawImage.apply(p,[t].concat(P(B.map(function(t){return Math.floor(Y(t))})))),l):t):null},setAspectRatio:function(t){var e=this.options;return this.disabled||vt(t)||(e.aspectRatio=Math.max(0,t)||NaN,this.ready&&(this.initCropBox(),this.cropped)&&this.renderCropBox()),this},setDragMode:function(t){var e,i,a=this.options,n=this.dragBox,o=this.face;return this.ready&&!this.disabled&&(i=a.movable&&t===J,a.dragMode=t=(e=t===F)||i?t:_,w(n,d,t),r(n,Q,e),r(n,V,i),a.cropBoxMovable||(w(o,d,t),r(o,Q,e),r(o,V,i))),this}},Pt=h.Cropper,It=function(){function n(t){var e=1<arguments.length&&void 0!==arguments[1]?arguments[1]:{},i=this,a=n;if(!(i instanceof a))throw new TypeError("Cannot call a class as a function");if(!t||!mt.test(t.tagName))throw new Error("The first argument is required and must be an <img> or <canvas> element.");this.element=t,this.options=g({},ut,u(e)&&e),this.cropped=!1,this.disabled=!1,this.pointers={},this.ready=!1,this.reloading=!1,this.replaced=!1,this.sized=!1,this.sizing=!1,this.init()}return t=n,i=[{key:"noConflict",value:function(){return window.Cropper=Pt,n}},{key:"setDefaults",value:function(t){g(ut,u(t)&&t)}}],(e=[{key:"init",value:function(){var t,e=this.element,i=e.tagName.toLowerCase();if(!e[c]){if(e[c]=this,"img"===i){if(this.isImg=!0,t=e.getAttribute("src")||"",!(this.originalUrl=t))return;t=e.src}else"canvas"===i&&window.HTMLCanvasElement&&(t=e.toDataURL());this.load(t)}}},{key:"load",value:function(t){var e,i,a,n,o,h,r=this;t&&(this.url=t,this.imageData={},e=this.element,(i=this.options).rotatable||i.scalable||(i.checkOrientation=!1),i.checkOrientation&&window.ArrayBuffer?lt.test(t)?pt.test(t)?this.read((h=(h=t).replace(Xt,""),a=atob(h),h=new ArrayBuffer(a.length),z(n=new Uint8Array(h),function(t,e){n[e]=a.charCodeAt(e)}),h)):this.clone():(o=new XMLHttpRequest,h=this.clone.bind(this),this.reloading=!0,(this.xhr=o).onabort=h,o.onerror=h,o.ontimeout=h,o.onprogress=function(){o.getResponseHeader("content-type")!==ct&&o.abort()},o.onload=function(){r.read(o.response)},o.onloadend=function(){r.reloading=!1,r.xhr=null},i.checkCrossOrigin&&Lt(t)&&e.crossOrigin&&(t=zt(t)),o.open("GET",t,!0),o.responseType="arraybuffer",o.withCredentials="use-credentials"===e.crossOrigin,o.send()):this.clone())}},{key:"read",value:function(t){var e=this.options,i=this.imageData,a=Rt(t),n=0,o=1,h=1;1<a&&(this.url=function(t,e){for(var i=[],a=new Uint8Array(t);0<a.length;)i.push(Yt.apply(null,yt(a.subarray(0,8192)))),a=a.subarray(8192);return"data:".concat(e,";base64,").concat(btoa(i.join("")))}(t,ct),n=(t=function(t){var e=0,i=1,a=1;switch(t){case 2:i=-1;break;case 3:e=-180;break;case 4:a=-1;break;case 5:e=90,a=-1;break;case 6:e=90;break;case 7:e=90,i=-1;break;case 8:e=-90}return{rotate:e,scaleX:i,scaleY:a}}(a)).rotate,o=t.scaleX,h=t.scaleY),e.rotatable&&(i.rotate=n),e.scalable&&(i.scaleX=o,i.scaleY=h),this.clone()}},{key:"clone",value:function(){var t=this.element,e=this.url,i=t.crossOrigin,a=e,n=(this.options.checkCrossOrigin&&Lt(e)&&(i=i||"anonymous",a=zt(e)),this.crossOrigin=i,this.crossOriginUrl=a,document.createElement("img"));i&&(n.crossOrigin=i),n.src=a||e,n.alt=t.alt||"The image to crop",(this.image=n).onload=this.start.bind(this),n.onerror=this.stop.bind(this),v(n,Z),t.parentNode.insertBefore(n,t.nextSibling)}},{key:"start",value:function(){function t(t,e){g(a.imageData,{naturalWidth:t,naturalHeight:e,aspectRatio:t/e}),a.initialImageData=g({},a.imageData),a.sizing=!1,a.sized=!0,a.build()}var e,i,a=this,n=this.image,o=(n.onload=null,n.onerror=null,this.sizing=!0,h.navigator&&/(?:iPad|iPhone|iPod).*?AppleWebKit/i.test(h.navigator.userAgent));n.naturalWidth&&!o?t(n.naturalWidth,n.naturalHeight):(e=document.createElement("img"),i=document.body||document.documentElement,(this.sizingImage=e).onload=function(){t(e.width,e.height),o||i.removeChild(e)},e.src=n.src,o||(e.style.cssText="left:0;max-height:none!important;max-width:none!important;min-height:0!important;min-width:0!important;opacity:0;position:absolute;top:0;z-index:-1;",i.appendChild(e)))}},{key:"stop",value:function(){var t=this.image;t.onload=null,t.onerror=null,t.parentNode.removeChild(t),this.image=null}},{key:"build",value:function(){var t,e,i,a,n,o,h,r,s;this.sized&&!this.ready&&(t=this.element,e=this.options,i=this.image,a=t.parentNode,(n=document.createElement("div")).innerHTML='<div class="cropper-container" touch-action="none"><div class="cropper-wrap-box"><div class="cropper-canvas"></div></div><div class="cropper-drag-box"></div><div class="cropper-crop-box"><span class="cropper-view-box"></span><span class="cropper-dashed dashed-h"></span><span class="cropper-dashed dashed-v"></span><span class="cropper-center"></span><span class="cropper-face"></span><span class="cropper-line line-e" data-cropper-action="e"></span><span class="cropper-line line-n" data-cropper-action="n"></span><span class="cropper-line line-w" data-cropper-action="w"></span><span class="cropper-line line-s" data-cropper-action="s"></span><span class="cropper-point point-e" data-cropper-action="e"></span><span class="cropper-point point-n" data-cropper-action="n"></span><span class="cropper-point point-w" data-cropper-action="w"></span><span class="cropper-point point-s" data-cropper-action="s"></span><span class="cropper-point point-ne" data-cropper-action="ne"></span><span class="cropper-point point-nw" data-cropper-action="nw"></span><span class="cropper-point point-sw" data-cropper-action="sw"></span><span class="cropper-point point-se" data-cropper-action="se"></span></div></div>',o=(n=n.querySelector(".".concat(c,"-container"))).querySelector(".".concat(c,"-canvas")),h=n.querySelector(".".concat(c,"-drag-box")),s=(r=n.querySelector(".".concat(c,"-crop-box"))).querySelector(".".concat(c,"-face")),this.container=a,this.cropper=n,this.canvas=o,this.dragBox=h,this.cropBox=r,this.viewBox=n.querySelector(".".concat(c,"-view-box")),this.face=s,o.appendChild(i),v(t,L),a.insertBefore(n,t.nextSibling),X(i,Z),this.initPreview(),this.bind(),e.initialAspectRatio=Math.max(0,e.initialAspectRatio)||NaN,e.aspectRatio=Math.max(0,e.aspectRatio)||NaN,e.viewMode=Math.max(0,Math.min(3,Math.round(e.viewMode)))||0,v(r,L),e.guides||v(r.getElementsByClassName("".concat(c,"-dashed")),L),e.center||v(r.getElementsByClassName("".concat(c,"-center")),L),e.background&&v(n,"".concat(c,"-bg")),e.highlight||v(s,G),e.cropBoxMovable&&(v(s,V),w(s,d,I)),e.cropBoxResizable||(v(r.getElementsByClassName("".concat(c,"-line")),L),v(r.getElementsByClassName("".concat(c,"-point")),L)),this.render(),this.ready=!0,this.setDragMode(e.dragMode),e.autoCrop&&this.crop(),this.setData(e.data),l(e.ready)&&b(t,"ready",e.ready,{once:!0}),y(t,"ready"))}},{key:"unbuild",value:function(){var t;this.ready&&(this.ready=!1,this.unbind(),this.resetPreview(),(t=this.cropper.parentNode)&&t.removeChild(this.cropper),X(this.element,L))}},{key:"uncreate",value:function(){this.ready?(this.unbuild(),this.ready=!1,this.cropped=!1):this.sizing?(this.sizingImage.onload=null,this.sizing=!1,this.sized=!1):this.reloading?(this.xhr.onabort=null,this.xhr.abort()):this.image&&this.stop()}}])&&A(t.prototype,e),i&&A(t,i),Object.defineProperty(t,"prototype",{writable:!1}),t;var t,e,i}();return g(It.prototype,t,i,e,St,jt,At),It});
    _CropperClass = _win.Cropper || _prev;
    if (!_CropperClass && typeof Cropper !== 'undefined') _CropperClass = Cropper;
  })();


  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

  function getPage() {
    const p = location.pathname;
    if (p === '/' || p === '') return 'login';
    if (p.startsWith('/TaskList')) return 'tasklist';
    if (p === '/detail')  return 'choice';
    if (p === '/detail2') return 'judge';
    if (p === '/detail3') return 'short';
    if (p === '/detail4') return 'analysis';
    return 'unknown';
  }

  // ── 全局样式（白色简洁主题，仅非登录页注入）────────────────
  function injectGlobalStyles() {
    GM_addStyle(`
      *, *::before, *::after { box-sizing: border-box; }

      :root {
        --bg:         #f5f6fa;
        --bg-white:   #ffffff;
        --border:     #e2e5ec;
        --text:       #1a1d2e;
        --text-dim:   #8a8fa8;
        --accent:     #3b5bdb;
        --accent-bg:  #eef2ff;
        --green:      #2f9e44;
        --green-bg:   #ebfbee;
        --yellow:     #e67700;
        --yellow-bg:  #fff9db;
        --red:        #c92a2a;
        --red-bg:     #fff5f5;
        --radius:     8px;
        --shadow:     0 1px 4px rgba(0,0,0,.07), 0 4px 16px rgba(0,0,0,.05);
        --font:       'PingFang SC', 'Noto Sans SC', 'Microsoft YaHei', sans-serif;
      }

      html, body {
        margin: 0; padding: 0;
        background: var(--bg) !important;
        color: var(--text) !important;
        font-family: var(--font) !important;
        font-size: 16px; line-height: 1.65;
      }

      .sp-card {
        background: var(--bg-white);
        border: 1px solid var(--border);
        border-radius: var(--radius);
        padding: 20px 24px;
        box-shadow: var(--shadow);
      }

      .sp-btn {
        display: inline-flex; align-items: center; gap: 6px;
        padding: 7px 15px;
        border: 1px solid transparent;
        border-radius: 6px;
        cursor: pointer;
        font-size: 13px; font-family: var(--font); font-weight: 500;
        transition: background .13s, border-color .13s, opacity .13s;
        white-space: nowrap;
      }
      .sp-btn:disabled { opacity: .45; cursor: not-allowed; }
      .sp-btn-primary  { background: var(--accent); color: #fff; border-color: var(--accent); }
      .sp-btn-primary:hover:not(:disabled) { background: #2f4ac7; border-color: #2f4ac7; }
      .sp-btn-ghost    { background: var(--bg-white); color: var(--text-dim); border-color: var(--border); }
      .sp-btn-ghost:hover:not(:disabled) { border-color: #adb5bd; color: var(--text); }

      .sp-badge {
        display: inline-flex; align-items: center; gap: 5px;
        padding: 2px 9px; border-radius: 20px;
        font-size: 12px; font-weight: 600;
      }
      .sp-badge-active  { background: var(--green-bg);  color: var(--green); }
      .sp-badge-ended   { background: #f1f3f5; color: var(--text-dim); }
      .sp-badge-pending { background: var(--yellow-bg); color: var(--yellow); }

      #sp-toast {
        position: fixed; bottom: 22px; right: 22px; z-index: 999999;
        display: flex; flex-direction: column; gap: 8px; pointer-events: none;
      }
      .sp-toast-item {
        padding: 10px 15px; border-radius: 7px; font-size: 13px;
        box-shadow: 0 2px 10px rgba(0,0,0,.13);
        animation: sp-in .2s ease; pointer-events: none; max-width: 280px;
      }
      .sp-toast-item.success { background: var(--green-bg);  color: var(--green);  border: 1px solid #b2f2bb; }
      .sp-toast-item.error   { background: var(--red-bg);    color: var(--red);    border: 1px solid #ffc9c9; }
      .sp-toast-item.info    { background: var(--accent-bg); color: var(--accent); border: 1px solid #bac8ff; }
      @keyframes sp-in {
        from { opacity:0; transform:translateY(6px); }
        to   { opacity:1; transform:translateY(0); }
      }

      #sp-root {
        max-width: 860px; margin: 0 auto; padding: 36px 28px 70px;
      }

      #sp-topbar {
        display: flex; align-items: center; justify-content: space-between;
        margin-bottom: 22px; gap: 12px; flex-wrap: wrap;
      }
      #sp-topbar h2 { margin: 0; font-size: 18px; font-weight: 700; }
      .sp-user { font-size: 13px; color: var(--text-dim); }

      .sp-select {
        background: var(--bg-white); border: 1px solid var(--border);
        border-radius: 6px; color: var(--text); font-family: var(--font);
        padding: 6px 10px; font-size: 13px; cursor: pointer; margin-bottom: 18px;
      }
      .sp-select:focus { outline: 2px solid var(--accent); outline-offset: 1px; }

      .sp-section-label {
        font-size: 11px; font-weight: 600; color: var(--text-dim);
        text-transform: uppercase; letter-spacing: .07em; margin: 0 0 10px;
      }

      .sp-task-card {
        background: var(--bg-white); border: 1px solid var(--border);
        border-radius: var(--radius); padding: 15px 18px; margin-bottom: 9px;
        transition: box-shadow .13s;
      }
      .sp-task-card:hover { box-shadow: 0 2px 10px rgba(0,0,0,.09); }
      .sp-task-header {
        display: flex; align-items: flex-start; justify-content: space-between;
        gap: 10px; margin-bottom: 7px; flex-wrap: wrap;
      }
      .sp-task-id   { font-size: 12px; color: var(--text-dim); margin-bottom: 2px; }
      .sp-task-name { font-size: 15px; font-weight: 600; }
      .sp-task-meta {
        font-size: 13px; color: var(--text-dim);
        display: flex; gap: 14px; margin-bottom: 11px; flex-wrap: wrap;
      }
      .sp-type-group { display: flex; gap: 7px; flex-wrap: wrap; }
      .sp-type-btn {
        padding: 5px 14px; border-radius: 5px; font-size: 13px;
        background: var(--bg); border: 1px solid var(--border);
        color: var(--text); cursor: pointer; font-family: var(--font);
        transition: background .12s, border-color .12s, color .12s;
      }
      .sp-type-btn:hover {
        background: var(--accent-bg); border-color: var(--accent); color: var(--accent);
      }

      /* detail 页 */
      .sp-page-subtitle { font-size: 12px; color: var(--text-dim); margin-bottom: 3px; }
      .sp-page-title    { margin: 0 0 20px; font-size: 17px; font-weight: 700; }

      .sp-q-card {
        background: var(--bg-white); border: 1px solid var(--border);
        border-radius: var(--radius); padding: 18px 20px; margin-bottom: 10px;
      }
      .sp-q-body {
        font-size: 15px; line-height: 1.9; color: var(--text); margin-bottom: 13px;
      }
      .sp-q-body img   { max-width: 100%; border-radius: 5px; margin: 6px 0; }
      .sp-q-body *     { color: var(--text) !important; font-family: var(--font) !important; }

      .sp-radio-group  { display: flex; flex-direction: column; gap: 7px; }
      .sp-radio-opt {
        display: flex; align-items: center; gap: 9px;
        padding: 9px 14px; border: 1px solid var(--border);
        border-radius: 6px; cursor: pointer; font-size: 14px;
        transition: background .12s, border-color .12s;
      }
      .sp-radio-opt:hover { background: var(--accent-bg); border-color: var(--accent); }
      .sp-radio-opt input { accent-color: var(--accent); }

      .sp-submit-row {
        display: flex; align-items: center; gap: 10px;
        margin-top: 20px; padding-top: 16px; border-top: 1px solid var(--border);
      }
      .sp-submit-hint { font-size: 12px; color: var(--text-dim); }

      /* 上传区 */
      .sp-upload-area {
        margin-top: 12px; padding: 12px 14px;
        background: var(--bg); border: 1px dashed var(--border); border-radius: 7px;
      }
      .sp-upload-row { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; }
      .sp-file-pick {
        display: inline-flex; align-items: center; gap: 6px;
        padding: 6px 13px; background: var(--bg-white);
        border: 1px solid var(--border); border-radius: 6px;
        cursor: pointer; font-size: 13px; color: var(--text-dim); font-family: var(--font);
        transition: border-color .12s, color .12s;
      }
      .sp-file-pick:hover { border-color: var(--accent); color: var(--accent); }
      .sp-file-pick input[type=file] { display: none; }
      .sp-file-name { font-size: 12px; color: var(--text-dim); }
      .sp-thumb {
        width: 50px; height: 50px; object-fit: cover;
        border-radius: 5px; border: 1px solid var(--border);
      }
      .sp-submitted-img {
        display: block; max-width: 300px; margin-top: 10px;
        border-radius: 6px; border: 1px solid var(--border);
      }

      /* 裁切 Modal */
      #sp-crop-modal {
        position: fixed; inset: 0; z-index: 100000;
        background: rgba(0,0,0,.4); backdrop-filter: blur(3px);
        display: flex; align-items: center; justify-content: center;
      }
      #sp-crop-modal.sp-hidden { display: none; }
      #sp-crop-box {
        background: var(--bg-white); border: 1px solid var(--border);
        border-radius: 12px; padding: 22px;
        width: min(92vw, 660px); max-height: 90vh; overflow-y: auto;
        box-shadow: 0 8px 40px rgba(0,0,0,.15);
      }
      #sp-crop-box h3 { margin: 0 0 14px; font-size: 15px; font-weight: 600; }
      #sp-crop-img-wrap {
        width: 100%; max-height: 400px;
        background: #f1f3f5; border-radius: 7px; overflow: hidden;
      }
      #sp-crop-img-wrap img { display: block; max-width: 100%; }
      #sp-crop-footer {
        display: flex; align-items: center; gap: 10px;
        margin-top: 14px; flex-wrap: wrap;
      }
      #sp-crop-info { font-size: 12px; color: var(--text-dim); flex: 1; }
      #sp-crop-preview-row { margin-top: 12px; }
      #sp-crop-preview-row p { font-size: 12px; color: var(--text-dim); margin: 0 0 7px; }
      #sp-crop-preview {
        width: 100px; height: 100px; overflow: hidden;
        border-radius: 5px; border: 1px solid var(--border);
      }
      /* cropper.js */
      /*!
       * Cropper.js v1.6.2
       * https://fengyuanchen.github.io/cropperjs
       *
       * Copyright 2015-present Chen Fengyuan
       * Released under the MIT license
       *
       * Date: 2024-04-21T07:43:02.731Z
       */.cropper-container{-webkit-touch-callout:none;direction:ltr;font-size:0;line-height:0;position:relative;-ms-touch-action:none;touch-action:none;-webkit-user-select:none;-moz-user-select:none;-ms-user-select:none;user-select:none}.cropper-container img{backface-visibility:hidden;display:block;height:100%;image-orientation:0deg;max-height:none!important;max-width:none!important;min-height:0!important;min-width:0!important;width:100%}.cropper-canvas,.cropper-crop-box,.cropper-drag-box,.cropper-modal,.cropper-wrap-box{bottom:0;left:0;position:absolute;right:0;top:0}.cropper-canvas,.cropper-wrap-box{overflow:hidden}.cropper-drag-box{background-color:#fff;opacity:0}.cropper-modal{background-color:#000;opacity:.5}.cropper-view-box{display:block;height:100%;outline:1px solid #39f;outline-color:rgba(51,153,255,.75);overflow:hidden;width:100%}.cropper-dashed{border:0 dashed #eee;display:block;opacity:.5;position:absolute}.cropper-dashed.dashed-h{border-bottom-width:1px;border-top-width:1px;height:33.33333%;left:0;top:33.33333%;width:100%}.cropper-dashed.dashed-v{border-left-width:1px;border-right-width:1px;height:100%;left:33.33333%;top:0;width:33.33333%}.cropper-center{display:block;height:0;left:50%;opacity:.75;position:absolute;top:50%;width:0}.cropper-center:after,.cropper-center:before{background-color:#eee;content:" ";display:block;position:absolute}.cropper-center:before{height:1px;left:-3px;top:0;width:7px}.cropper-center:after{height:7px;left:0;top:-3px;width:1px}.cropper-face,.cropper-line,.cropper-point{display:block;height:100%;opacity:.1;position:absolute;width:100%}.cropper-face{background-color:#fff;left:0;top:0}.cropper-line{background-color:#39f}.cropper-line.line-e{cursor:ew-resize;right:-3px;top:0;width:5px}.cropper-line.line-n{cursor:ns-resize;height:5px;left:0;top:-3px}.cropper-line.line-w{cursor:ew-resize;left:-3px;top:0;width:5px}.cropper-line.line-s{bottom:-3px;cursor:ns-resize;height:5px;left:0}.cropper-point{background-color:#39f;height:5px;opacity:.75;width:5px}.cropper-point.point-e{cursor:ew-resize;margin-top:-3px;right:-3px;top:50%}.cropper-point.point-n{cursor:ns-resize;left:50%;margin-left:-3px;top:-3px}.cropper-point.point-w{cursor:ew-resize;left:-3px;margin-top:-3px;top:50%}.cropper-point.point-s{bottom:-3px;cursor:s-resize;left:50%;margin-left:-3px}.cropper-point.point-ne{cursor:nesw-resize;right:-3px;top:-3px}.cropper-point.point-nw{cursor:nwse-resize;left:-3px;top:-3px}.cropper-point.point-sw{bottom:-3px;cursor:nesw-resize;left:-3px}.cropper-point.point-se{bottom:-3px;cursor:nwse-resize;height:20px;opacity:1;right:-3px;width:20px}@media (min-width:768px){.cropper-point.point-se{height:15px;width:15px}}@media (min-width:992px){.cropper-point.point-se{height:10px;width:10px}}@media (min-width:1200px){.cropper-point.point-se{height:5px;opacity:.75;width:5px}}.cropper-point.point-se:before{background-color:#39f;bottom:-50%;content:" ";display:block;height:200%;opacity:0;position:absolute;right:-50%;width:200%}.cropper-invisible{opacity:0}.cropper-bg{background-image:url("data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQAQMAAAAlPW0iAAAAA3NCSVQICAjb4U/gAAAABlBMVEXMzMz////TjRV2AAAACXBIWXMAAArrAAAK6wGCiw1aAAAAHHRFWHRTb2Z0d2FyZQBBZG9iZSBGaXJld29ya3MgQ1M26LyyjAAAABFJREFUCJlj+M/AgBVhF/0PAH6/D/HkDxOGAAAAAElFTkSuQmCC")}.cropper-hide{display:block;height:0;position:absolute;width:0}.cropper-hidden{display:none!important}.cropper-move{cursor:move}.cropper-crop{cursor:crosshair}.cropper-disabled .cropper-drag-box,.cropper-disabled .cropper-face,.cropper-disabled .cropper-line,.cropper-disabled .cropper-point{cursor:not-allowed}
    `);
  }

  // ── Toast ──────────────────────────────────────
  function initToast() {
    if (document.getElementById('sp-toast')) return;
    const el = document.createElement('div');
    el.id = 'sp-toast';
    document.body.appendChild(el);
  }

  function toast(msg, type = 'info', ms = 3500) {
    initToast();
    const item = document.createElement('div');
    item.className = `sp-toast-item ${type}`;
    item.textContent = msg;
    document.getElementById('sp-toast').appendChild(item);
    setTimeout(() => item.remove(), ms);
  }

  // ── 日期工具 ───────────────────────────────────
  const parseDate = s => new Date(s.replace(/\//g, '-'));

  function taskStatus(start, end) {
    const now = new Date();
    if (now < parseDate(start)) return 'pending';
    if (now >= parseDate(end))  return 'ended';
    return 'active';
  }

  function daysLeft(end) {
    return Math.ceil((parseDate(end) - new Date()) / 86400000);
  }

  function statusBadge(status, end) {
    if (status === 'active') {
      const d = daysLeft(end);
      const dot = d <= 2 ? '#c92a2a' : d <= 5 ? '#e67700' : '#2f9e44';
      return `<span class="sp-badge sp-badge-active">
        <span style="width:6px;height:6px;border-radius:50%;background:${dot};display:inline-block;flex-shrink:0;"></span>
        进行中 · 剩 ${d} 天
      </span>`;
    }
    if (status === 'pending') return `<span class="sp-badge sp-badge-pending">未开始</span>`;
    return `<span class="sp-badge sp-badge-ended">已结束</span>`;
  }

  // ── 登录页：只加底部 toast 提示 ────────────────
  function enhanceLogin() {
    // 不注入任何 CSS，不动原始 DOM
    // 仅插入 toast 容器到 body 末尾
    const toastEl = document.createElement('div');
    toastEl.id = 'sp-toast';
    toastEl.style.cssText = `
      position:fixed; bottom:22px; right:22px; z-index:999999;
      display:flex; flex-direction:column; gap:8px; pointer-events:none;
      font-family:'PingFang SC','Microsoft YaHei',sans-serif;
    `;
    document.body.appendChild(toastEl);

    // 手动插一条 info toast（不依赖 GM_addStyle）
    const item = document.createElement('div');
    item.style.cssText = `
      padding:10px 15px; border-radius:7px; font-size:13px;
      background:#eef2ff; color:#3b5bdb; border:1px solid #bac8ff;
      box-shadow:0 2px 10px rgba(0,0,0,.1);
      animation:none; pointer-events:none; max-width:260px;
    `;
    item.textContent = '✓ sspuhw-studentweb-plus 已启动，请登录';
    toastEl.appendChild(item);
    setTimeout(() => item.remove(), 6000);
  }

  // ── TaskList ────────────────────────────────────
  function enhanceTaskList() {
    const origForm = document.getElementById('form1');
    if (!origForm) return;

    injectGlobalStyles();
    initToast();

    // 隐藏原始可见内容（保留 form 供 postback）
    $$('body > form > div:not(.aspNetHidden)').forEach(d => d.style.display = 'none');

    const username = (document.getElementById('Label1')?.textContent || '')
      .replace('欢迎：', '').trim();
    const selectEl = document.getElementById('DropDownList1');
    const courses  = selectEl
      ? Array.from(selectEl.options).map(o => ({ value: o.value, text: o.text }))
      : [];

    const rows  = $$('#GridView1 tbody tr').slice(1);
    const tasks = rows.map(tr => {
      const cells = $$('td', tr);
      if (cells.length < 4) return null;
      const link = $('a', cells[0]);
      return {
        id:       link?.textContent.trim() ?? '',
        postback: link?.getAttribute('href') ?? '',
        name:     cells[1].textContent.trim(),
        start:    cells[2].textContent.trim(),
        end:      cells[3].textContent.trim(),
      };
    }).filter(Boolean);

    const types = [
      { label: '选择题', value: '0' },
      { label: '判断题', value: '1' },
      { label: '简答题', value: '2' },
      { label: '分析题', value: '3' },
    ];

    const root = document.createElement('div');
    root.id = 'sp-root';

    root.innerHTML = `
      <div id="sp-topbar">
        <div>
          <div style="font-size:11px;color:var(--text-dim);margin-bottom:3px;">操作系统 · 作业提交</div>
          <h2>作业列表</h2>
        </div>
        <div style="display:flex;align-items:center;gap:10px;">
          <span class="sp-user">${username}</span>
          <button class="sp-btn sp-btn-ghost" id="sp-pwd-btn">修改密码</button>
        </div>
      </div>
    `;

    if (courses.length > 0) {
      const sel = document.createElement('select');
      sel.className = 'sp-select';
      courses.forEach(c => {
        const o = document.createElement('option');
        o.value = c.value; o.text = c.text;
        if (c.value === selectEl?.value) o.selected = true;
        sel.appendChild(o);
      });
      sel.addEventListener('change', () => {
        selectEl.value = sel.value;
        origForm.style.display = '';
        origForm.querySelector('#__EVENTTARGET').value = 'DropDownList1';
        origForm.submit();
      });
      root.appendChild(sel);
    }

    if (tasks.length > 0) {
      const label = document.createElement('div');
      label.className = 'sp-section-label';
      label.textContent = '作业';
      root.appendChild(label);

      tasks.forEach((task, idx) => {
        const status = taskStatus(task.start, task.end);
        const card = document.createElement('div');
        card.className = 'sp-task-card';
        card.innerHTML = `
          <div class="sp-task-header">
            <div>
              <div class="sp-task-id"># ${task.id}</div>
              <div class="sp-task-name">${task.name}</div>
            </div>
            ${statusBadge(status, task.end)}
          </div>
          <div class="sp-task-meta">
            <span>开始 ${task.start}</span>
            <span>截止 ${task.end}</span>
          </div>
          <div class="sp-type-group">
            ${types.map(t =>
              `<button class="sp-type-btn" data-idx="${idx}" data-type="${t.value}">${t.label}</button>`
            ).join('')}
          </div>
        `;
        root.appendChild(card);
      });
    } else {
      const empty = document.createElement('div');
      empty.className = 'sp-card';
      empty.style.cssText = 'text-align:center;padding:40px;color:var(--text-dim);';
      empty.textContent = '暂无作业';
      root.appendChild(empty);
    }

    document.body.appendChild(root);

    root.querySelector('#sp-pwd-btn')?.addEventListener('click', () => {
      origForm.style.display = '';
      document.getElementById('Button1')?.click();
    });

    root.addEventListener('click', e => {
      const btn = e.target.closest('.sp-type-btn');
      if (!btn) return;
      const task = tasks[parseInt(btn.dataset.idx)];
      if (!task) return;
      const radio = origForm.querySelector(`input[name="RadioButtonList1"][value="${btn.dataset.type}"]`);
      if (radio) radio.checked = true;
      const m = task.postback.match(/__doPostBack\('([^']+)','([^']*)'\)/);
      if (m) {
        sessionStorage.setItem('sp_task_end', task.end);
        sessionStorage.setItem('sp_task_name', task.name);
        origForm.style.display = '';
        origForm.querySelector('#__EVENTTARGET').value  = m[1];
        origForm.querySelector('#__EVENTARGUMENT').value = m[2];
        origForm.submit();
      }
    });
  }

  // ── 裁切 Modal ─────────────────────────────────
  let _cropper = null;
  let _cropResolve = null;

  function buildCropModal() {
    if (document.getElementById('sp-crop-modal')) return;
    const modal = document.createElement('div');
    modal.id = 'sp-crop-modal';
    modal.className = 'sp-hidden';
    modal.innerHTML = `
      <div id="sp-crop-box">
        <h3>裁切 &amp; 压缩图片</h3>
        <div id="sp-crop-img-wrap"><img id="sp-crop-img" src="" alt=""></div>
        <div id="sp-crop-preview-row">
          <p>裁切预览</p>
          <div id="sp-crop-preview"></div>
        </div>
        <div id="sp-crop-footer">
          <span id="sp-crop-info">—</span>
          <button class="sp-btn sp-btn-ghost" id="sp-crop-cancel">取消</button>
          <button class="sp-btn sp-btn-primary" id="sp-crop-ok">裁切并使用</button>
        </div>
      </div>
    `;
    document.body.appendChild(modal);
    modal.addEventListener('click', e => { if (e.target === modal) _closeCrop(null); });
    document.getElementById('sp-crop-cancel').addEventListener('click', () => _closeCrop(null));
    document.getElementById('sp-crop-ok').addEventListener('click', async () => {
      if (!_cropper) return;
      const okBtn = document.getElementById('sp-crop-ok');
      okBtn.textContent = '压缩中…'; okBtn.disabled = true;
      try {
        const blob = await _compress(_cropper);
        _closeCrop(blob);
      } catch (err) {
        toast('压缩失败：' + err.message, 'error');
        okBtn.textContent = '裁切并使用'; okBtn.disabled = false;
      }
    });
  }

  async function _compress(cropper) {
    const canvas = cropper.getCroppedCanvas({ maxWidth: 2048, maxHeight: 2048 });
    let q = 0.92, blob;
    do {
      blob = await new Promise(r => canvas.toBlob(r, 'image/jpeg', q));
      q -= 0.06;
    } while (blob && blob.size > 300 * 1024 && q > 0.1);
    return blob;
  }

  function openCropModal(file) {
    return new Promise(resolve => {
      _cropResolve = resolve;
      document.getElementById('sp-crop-modal').classList.remove('sp-hidden');
      const img = document.getElementById('sp-crop-img');
      const reader = new FileReader();
      reader.onload = ev => {
        img.src = ev.target.result;
        if (_cropper) { _cropper.destroy(); _cropper = null; }
        img.onload = () => {
          _cropper = new _CropperClass(img, {
            viewMode: 1, autoCropArea: 1, responsive: true,
            preview: '#sp-crop-preview',
            crop(ev) {
              const info = document.getElementById('sp-crop-info');
              if (info) info.textContent =
                `${Math.round(ev.detail.width)} × ${Math.round(ev.detail.height)} px`;
            }
          });
        };
      };
      reader.readAsDataURL(file);
    });
  }

  function _closeCrop(blob) {
    document.getElementById('sp-crop-modal').classList.add('sp-hidden');
    const okBtn = document.getElementById('sp-crop-ok');
    if (okBtn) { okBtn.textContent = '裁切并使用'; okBtn.disabled = false; }
    if (_cropper) { _cropper.destroy(); _cropper = null; }
    if (_cropResolve) { _cropResolve(blob); _cropResolve = null; }
  }

  // ── 已截止横幅 ────────────────────────────────
  function buildExpiredBanner(root) {
    const endStr  = sessionStorage.getItem('sp_task_end') || '';
    const name    = sessionStorage.getItem('sp_task_name') || '';
    const isEnded = endStr && new Date() >= new Date(endStr.replace(/\//g, '-'));
    if (!isEnded) return false;

    const d = document.createElement('div');
    d.style.cssText = [
      'background:#fff9db',
      'border:1px solid #f59f00',
      'border-radius:8px',
      'padding:12px 16px',
      'margin-bottom:18px',
      'display:flex',
      'align-items:flex-start',
      'gap:10px',
      'font-size:14px',
      'color:#664d03',
      'line-height:1.6',
    ].join(';');
    d.innerHTML = `
      <span style="font-size:18px;flex-shrink:0;margin-top:1px;">⚠️</span>
      <div>
        <strong>此作业已截止（${endStr}）</strong><br>
        提交功能已禁用，你仍可查看题目内容及已提交的记录。
      </div>
    `;
    root.insertBefore(d, root.firstChild);
    return true;
  }

  // ── 简答题 / 分析题 ─────────────────────────────
  function enhanceUploadPage() {
    const origForm = document.getElementById('form1');
    if (!origForm) return;

    injectGlobalStyles();
    initToast();
    buildCropModal();

    const viewDiv = document.getElementById('viewDiv');
    if (viewDiv) viewDiv.style.display = 'none';
    $$('body > form > div:not(.aspNetHidden)').forEach(d => d.style.display = 'none');
    origForm.style.display = 'none';

    const taskId     = document.getElementById('Label1')?.textContent?.trim() || '';
    const fileInputs = $$('input[type=file]', origForm);
    const submitBtns = $$('input[type=submit]', origForm);
    const qSpans     = viewDiv
      ? $$('span[id^="div"]', viewDiv).filter(s => /^div\d+$/.test(s.id) && parseInt(s.id.slice(3)) < 1000)
      : [];
    const pdivs = viewDiv ? $$('span[id^="pdiv"]', viewDiv) : [];

    const root = document.createElement('div');
    root.id = 'sp-root';
    root.innerHTML = `
      <div class="sp-page-subtitle"># ${taskId}</div>
      <div class="sp-page-title">${document.title}</div>
    `;
    document.body.appendChild(root);
    const _isEnded = buildExpiredBanner(root);

    qSpans.forEach((qSpan, idx) => {
      const origFile   = fileInputs[idx];
      const origSubmit = submitBtns[idx];
      const card = document.createElement('div');
      card.className = 'sp-q-card';

      const body = document.createElement('div');
      body.className = 'sp-q-body';
      body.innerHTML = qSpan.innerHTML;
      card.appendChild(body);

      // 已提交图片
      const pdiv = pdivs[idx];
      if (pdiv?.innerHTML.trim()) {
        const prevWrap = document.createElement('div');
        prevWrap.innerHTML = `<div style="font-size:12px;color:var(--text-dim);margin-bottom:6px;">已提交：</div>`;
        $$('img', pdiv).forEach(img => {
          const i = document.createElement('img');
          i.src = img.src; i.className = 'sp-submitted-img';
          prevWrap.appendChild(i);
        });
        card.appendChild(prevWrap);
      }

      if (origFile && origSubmit) {
        const area = document.createElement('div');
        area.className = 'sp-upload-area';

        const row = document.createElement('div');
        row.className = 'sp-upload-row';

        const label = document.createElement('label');
        label.className = 'sp-file-pick';
        label.innerHTML = `
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
            <polyline points="16 16 12 12 8 16"/>
            <line x1="12" y1="12" x2="12" y2="21"/>
            <path d="M20.39 18.39A5 5 0 0018 9h-1.26A8 8 0 103 16.3"/>
          </svg>
          选择图片
          <input type="file" accept="image/*">
        `;
        const fakeInput = label.querySelector('input[type=file]');
        const fileName  = document.createElement('span');
        fileName.className = 'sp-file-name';
        fileName.textContent = '未选择';
        const thumb = document.createElement('img');
        thumb.className = 'sp-thumb';
        thumb.style.display = 'none';
        row.appendChild(label); row.appendChild(fileName); row.appendChild(thumb);

        const submitRow = document.createElement('div');
        submitRow.className = 'sp-submit-row';
        const upBtn = document.createElement('button');
        upBtn.className = 'sp-btn sp-btn-primary';
        upBtn.textContent = '上传图片';
        upBtn.disabled = true;
        if (_isEnded) {
          upBtn.title = '作业已截止';
          label.style.opacity = '0.45';
          label.style.pointerEvents = 'none';
        }
        const hint = document.createElement('span');
        hint.className = 'sp-submit-hint';
        if (_isEnded) hint.textContent = '已截止，仅供查看';
        submitRow.appendChild(upBtn); submitRow.appendChild(hint);

        area.appendChild(row); area.appendChild(submitRow);
        card.appendChild(area);

        fakeInput.addEventListener('change', async () => {
          if (_isEnded) return;
          const file = fakeInput.files[0];
          if (!file) return;
          fileName.textContent = '裁切中…';
          thumb.style.display = 'none'; upBtn.disabled = true;

          const blob = await openCropModal(file);
          if (!blob) {
            fileName.textContent = '已取消';
            fakeInput.value = '';
            return;
          }
          const url = URL.createObjectURL(blob);
          thumb.src = url; thumb.style.display = 'block';
          const kb = Math.round(blob.size / 1024);
          fileName.textContent = `${file.name} → ${kb} KB`;
          hint.textContent = `已压缩至 ${kb} KB`;
          upBtn.disabled = false;

          const dt = new DataTransfer();
          dt.items.add(new File([blob], file.name.replace(/\.[^.]+$/, '.jpg'), { type: 'image/jpeg' }));
          origFile.files = dt.files;
          toast(`裁切完成，${kb} KB`, 'success');
        });

        upBtn.addEventListener('click', () => {
          if (_isEnded) { toast('作业已截止，无法提交', 'error'); return; }
          if (!origFile.files[0]) { toast('请先选择图片', 'error'); return; }
          upBtn.textContent = '上传中…'; upBtn.disabled = true;
          hint.textContent = '正在提交…';
          origForm.style.display = '';
          origSubmit.click();
        });
      }

      root.appendChild(card);
    });

    if (qSpans.length === 0) {
      const fb = document.createElement('div');
      fb.className = 'sp-card';
      fb.style.cssText = 'text-align:center;padding:40px;color:var(--text-dim);';
      fb.innerHTML = `⚠ 解析题目失败，<a href="javascript:history.back()" style="color:var(--accent)">返回重试</a>`;
      root.appendChild(fb);
    }
  }

  // ── 选择题 / 判断题 ────────────────────────────
  function enhanceChoicePage() {
    const origForm = document.getElementById('form1');
    if (!origForm) return;

    injectGlobalStyles();
    initToast();

    const viewDiv = document.getElementById('viewDiv');
    if (viewDiv) viewDiv.style.display = 'none';
    $$('body > form > div:not(.aspNetHidden)').forEach(d => d.style.display = 'none');
    origForm.style.display = 'none';

    const taskId = document.getElementById('Label1')?.textContent?.trim() || '';

    // 题目文字 span: div0, div1, div2, ...
    const qSpans = viewDiv
      ? $$('span[id^="div"]', viewDiv).filter(s => /^div\d+$/.test(s.id) && parseInt(s.id.slice(3)) < 1000)
      : [];

    // radio 控件 span: div1000, div1001, ...（与题目一一对应）
    const ctrlSpans = viewDiv
      ? $$('span[id^="div"]', viewDiv).filter(s => /^div1\d{3}$/.test(s.id))
      : [];

    const root = document.createElement('div');
    root.id = 'sp-root';
    root.innerHTML = `
      <div class="sp-page-subtitle"># ${taskId}</div>
      <div class="sp-page-title">${document.title}</div>
    `;
    document.body.appendChild(root);
    const _isEnded = buildExpiredBanner(root);

    qSpans.forEach((qSpan, idx) => {
      const ctrlSpan = ctrlSpans[idx];
      const card = document.createElement('div');
      card.className = 'sp-q-card';

      // 题目文字（纯文字+图片，不含 radio input）
      const body = document.createElement('div');
      body.className = 'sp-q-body';
      body.innerHTML = qSpan.innerHTML;
      card.appendChild(body);

      // 选项：从 ctrlSpan 取原始 radio，套新样式
      if (ctrlSpan) {
        const origRadios = $$('input[type=radio]', ctrlSpan);
        const origLabels = $$('label', ctrlSpan);

        const optGroup = document.createElement('div');
        optGroup.className = 'sp-radio-group';

        origRadios.forEach((origRadio, rIdx) => {
          const labelText = origLabels[rIdx]?.textContent?.trim() || origRadio.value;

          const lbl = document.createElement('label');
          lbl.className = 'sp-radio-opt';

          // 直接复用原始 radio（保持 name/value，提交时 origForm 里已是同一个元素）
          origRadio.style.accentColor = 'var(--accent)';
          lbl.appendChild(origRadio);
          lbl.appendChild(document.createTextNode(' ' + labelText));
          optGroup.appendChild(lbl);
        });

        card.appendChild(optGroup);
      }

      root.appendChild(card);
    });

    // 提交按钮
    if (qSpans.length > 0) {
      const row = document.createElement('div');
      row.className = 'sp-submit-row';
      const submitBtn = document.createElement('button');
      submitBtn.className = 'sp-btn sp-btn-primary';
      submitBtn.textContent = '提交答案';
      const hint = document.createElement('span');
      hint.className = 'sp-submit-hint';
      hint.textContent = `共 ${qSpans.length} 题`;
      row.appendChild(submitBtn); row.appendChild(hint);
      root.appendChild(row);

      if (_isEnded) {
        submitBtn.disabled = true;
        submitBtn.title = '作业已截止';
        hint.textContent = '已截止，仅供查看';
      }
      submitBtn.addEventListener('click', () => {
        if (_isEnded) return;
        submitBtn.textContent = '提交中…'; submitBtn.disabled = true;
        origForm.style.display = '';
        origForm.submit();
      });
    }
  }

  // ── 入口 ───────────────────────────────────────
  function main() {
    const page = getPage();
    console.log('[sspuhw-plus] page:', page);
    switch (page) {
      case 'login':    enhanceLogin();      break;
      case 'tasklist': enhanceTaskList();   break;
      case 'short':
      case 'analysis': enhanceUploadPage(); break;
      case 'choice':
      case 'judge':    enhanceChoicePage(); break;
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', main);
  } else {
    main();
  }

})();
