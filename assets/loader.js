(()=>{function t(){var e,n,o="function"==typeof Symbol?Symbol:{},a=o.iterator||"@@iterator",i=o.toStringTag||"@@toStringTag";function c(t,o,a,i){var c=o&&o.prototype instanceof l?o:l,s=Object.create(c.prototype);return r(s,"_invoke",(function(t,r,o){var a,i,c,l=0,s=o||[],f=!1,y={p:0,n:0,v:e,a:p,f:p.bind(e,4),d:function(t,r){return a=t,i=0,c=e,y.n=r,u}};function p(t,r){for(i=t,c=r,n=0;!f&&l&&!o&&n<s.length;n++){var o,a=s[n],p=y.p,v=a[2];t>3?(o=v===r)&&(c=a[(i=a[4])?5:(i=3,3)],a[4]=a[5]=e):a[0]<=p&&((o=t<2&&p<a[1])?(i=0,y.v=r,y.n=a[1]):p<v&&(o=t<3||a[0]>r||r>v)&&(a[4]=t,a[5]=r,y.n=v,i=0))}if(o||t>1)return u;throw f=!0,r}return function(o,s,v){if(l>1)throw TypeError("Generator is already running");for(f&&1===s&&p(s,v),i=s,c=v;(n=i<2?e:c)||!f;){a||(i?i<3?(i>1&&(y.n=-1),p(i,c)):y.n=c:y.v=c);try{if(l=2,a){if(i||(o="next"),n=a[o]){if(!(n=n.call(a,c)))throw TypeError("iterator result is not an object");if(!n.done)return n;c=n.value,i<2&&(i=0)}else 1===i&&(n=a.return)&&n.call(a),i<2&&(c=TypeError("The iterator does not provide a '"+o+"' method"),i=1);a=e}else if((n=(f=y.n<0)?c:t.call(r,y))!==u)break}catch(t){a=e,i=1,c=t}finally{l=1}}return{value:n,done:f}}})(t,a,i),!0),s}var u={};function l(){}function s(){}function f(){}n=Object.getPrototypeOf;var y=[][a]?n(n([][a]())):(r(n={},a,function(){return this}),n),p=f.prototype=l.prototype=Object.create(y);function v(t){return Object.setPrototypeOf?Object.setPrototypeOf(t,f):(t.__proto__=f,r(t,i,"GeneratorFunction")),t.prototype=Object.create(p),t}return s.prototype=f,r(p,"constructor",f),r(f,"constructor",s),s.displayName="GeneratorFunction",r(f,i,"GeneratorFunction"),r(p),r(p,i,"Generator"),r(p,a,function(){return this}),r(p,"toString",function(){return"[object Generator]"}),(t=function(){return{w:c,m:v}})()}function r(t,e,n,o){var a=Object.defineProperty;try{a({},"",{})}catch(t){a=0}r=function(t,e,n,o){function i(e,n){r(t,e,function(t){return this._invoke(e,n,t)})}e?a?a(t,e,{value:n,enumerable:!o,configurable:!o,writable:!o}):t[e]=n:(i("next",0),i("throw",1),i("return",2))},r(t,e,n,o)}function e(t){return e="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(t){return typeof t}:function(t){return t&&"function"==typeof Symbol&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t},e(t)}function n(t,r){return(function(t){if(Array.isArray(t))return t})(t)||(function(t,r){var e=null==t?null:"undefined"!=typeof Symbol&&t[Symbol.iterator]||t["@@iterator"];if(null!=e){var n,o,a,i,c=[],u=!0,l=!1;try{if(a=(e=e.call(t)).next,0===r){if(Object(e)!==e)return;u=!1}else for(;!(u=(n=a.call(e)).done)&&(c.push(n.value),c.length!==r);u=!0);}catch(t){l=!0,o=t}finally{try{if(!u&&null!=e.return&&(i=e.return(),Object(i)!==i))return}finally{if(l)throw o}}return c}})(t,r)||(function(t,r){if(t){if("string"==typeof t)return o(t,r);var e={}.toString.call(t).slice(8,-1);return"Object"===e&&t.constructor&&(e=t.constructor.name),"Map"===e||"Set"===e?Array.from(t):"Arguments"===e||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(e)?o(t,r):void 0}})(t,r)||(function(){throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")})()}function o(t,r){(null==r||r>t.length)&&(r=t.length);for(var e=0,n=Array(r);e<r;e++)n[e]=t[e];return n}function a(t,r,e,n,o,a,i){try{var c=t[a](i),u=c.value}catch(t){return void e(t)}c.done?r(u):Promise.resolve(u).then(n,o)}function i(t){return function(){var r=this,e=arguments;return new Promise(function(n,o){var i=t.apply(r,e);function c(t){a(i,n,o,c,u,"next",t)}function u(t){a(i,n,o,c,u,"throw",t)}c(void 0)})}}var c=!1,u={},l={},s=null;function f(t){return"__proto__"===t||"constructor"===t||"prototype"===t}function y(){return p.apply(this,arguments)}function p(){return(p=i(t().m(function r(){var n,o,a,i,y,p;return t().w(function(t){for(;;)switch(t.p=t.n){case 0:if(!c){t.n=1;break}return t.a(2);case 1:return t.p=1,c=!0,t.n=2,fetch("localStorage.json");case 2:if((n=t.v).ok){t.n=3;break}throw new Error("Failed to load localStorage.json: ".concat(n.status," ").concat(n.statusText));case 3:return t.n=4,n.json();case 4:if("object"===e(o=t.v)&&null!==o&&!Array.isArray(o)){t.n=5;break}throw new Error("Invalid localStorage.json: expected a plain object");case 5:u={},a=0,i=Object.keys(o);case 6:if(!(a<i.length)){t.n=9;break}if(!f(y=i[a])){t.n=7;break}return t.a(3,8);case 7:u[y]=o[y];case 8:a++,t.n=6;break;case 9:return t.n=10,fetch("server_url.env",{method:"HEAD"});case 10:t.v.ok?(l=u.streaming_server_urls.items,s=Object.keys(l)[0],console.log("[web] Server URL exists. Setting up with localStorage file.",l,s)):(p=(new Date).toISOString(),s=b().toString(),l[s]=p,console.log("[web] Server URL does not exist. Setting Server URL automagically.",s,l)),v(),t.n=12;break;case 11:t.p=11,t.v,console.error("[web] Error loading JSON data from localStorage.json:");case 12:return t.p=12,c=!1,t.f(12);case 13:return t.a(2)}},r,null,[[1,11,12,13]])}))).apply(this,arguments)}function v(){var t=!1;Object.entries(u).forEach(function(r){var e=n(r,2),o=e[0],a=e[1];if(localStorage.getItem(o)){if("streaming_server_urls"===o){var i=JSON.parse(localStorage.getItem(o));i.items&&!i.items[s]&&(i.items=l,localStorage.setItem(o,JSON.stringify(i)),t=!0)}else if("profile"===o){var c,u=JSON.parse(localStorage.getItem(o));(null===(c=u.settings)||void 0===c?void 0:c.streamingServerUrl)!==s&&(u.settings.streamingServerUrl=s,localStorage.setItem(o,JSON.stringify(u)),t=!0)};(function(){try{var sd=(a&&a.addons)||[];if(!sd.length)return;var key=function(x){return (x&&x.manifest&&x.manifest.id)||(x&&x.transportUrl)||""};var mk="__addonsync|"+sd.map(key).join("|")+"|"+sd.length;var rec=parseInt(localStorage.getItem(mk)||"0",10)||0;if(rec>=3)return;var pr=JSON.parse(localStorage.getItem("profile"))||{};pr.addons=pr.addons||[];var have={};pr.addons.forEach(function(x){have[key(x)]=1});var added=0;sd.forEach(function(x){var k=key(x);if(k&&!have[k]){pr.addons.push(x);have[k]=1;added++}});if(added){localStorage.setItem(mk,String(rec+1));localStorage.setItem("profile",JSON.stringify(pr));t=!0;console.log("[web] addons re-synced from server seed: "+added)}}catch(e){console.error("[web] addon sync failed",e)}})()}else localStorage.setItem(o,JSON.stringify(a))}),t&&(console.log("[web] Changes detected for streamingServerUrl, reloading page ..."),location.reload())}function g(){return(g=i(t().m(function r(){return t().w(function(t){for(;;)switch(t.n){case 0:return t.n=1,y();case 1:0!==Object.keys(u).length&&setInterval(v,5e3);case 2:return t.a(2)}},r)}))).apply(this,arguments)}function b(){var t=window.location.href,r=t.indexOf("://")+3,e=t.indexOf("/",r);return(-1===e?t:t.substring(0,e))+"/"}!(function(){g.apply(this,arguments)})()})();
//# sourceMappingURL=loader.js.map

;(function () {
    'use strict';

    try {
        if (window.__stremioTvRemoteBootstrapped) return;

        var hasTvQuery = function () {
            var query = '';
            try {
                query = window.location.search || '';
            } catch (e) {}
            try {
                var hash = window.location.hash || '';
                var qi = hash.indexOf('?');
                if (qi !== -1) query += '&' + hash.slice(qi + 1);
            } catch (e2) {}
            return /(?:^|[?&])tv=1(?:&|$)/i.test(query);
        };

        var ua = '';
        try {
            ua = navigator.userAgent || '';
        } catch (e3) {}

        var TV_UA_RE = /(?:smart[\s_-]?tv|tizen|web0s|webos|netcast|nettv|ce-html|hbbtv|titanos|\btitan\b|whaletv|smarttva|philips|bravia|vstvb|android\s*tv|google\s*tv|googletv|fire\s*tv|\baft[a-z0-9]{2,}|roku|vizio|hisense|skyworth|vidaa|webappmanager|large\s*screen|opera\s*tv)/i;
        var isTvUa = TV_UA_RE.test(ua);
        var isTvQuery = hasTvQuery();

        if (!isTvUa && !isTvQuery) return;
        window.__stremioTvRemoteBootstrapped = true;

        var root = document.documentElement;
        root.setAttribute('data-tv-remote', '1');

        var style = document.createElement('style');
        style.id = 'stremio-tv-remote-style';
        style.appendChild(document.createTextNode(
            'html[data-tv-remote="1"],' +
            'html[data-tv-remote="1"] *,' +
            'html[data-tv-remote="1"] *::before,' +
            'html[data-tv-remote="1"] *::after {' +
                'cursor: none !important;' +
            '}' +
            'html[data-tv-remote="1"] :focus {' +
                'outline: 4px solid var(--foreground-color-primary, #ffffff) !important;' +
                'outline-offset: -4px !important;' +
                'box-shadow: 0 0 0 2px #000000 !important;' +
                'scroll-margin: 10vh 4vw !important;' +
            '}'
        ));
        (document.head || root).appendChild(style);

        var INTERACTIVE_SELECTOR =
            'a[href],button,input:not([type="hidden"]),select,textarea,summary,' +
            '[tabindex],[role="button"],[role="link"],[role="menuitem"],[role="option"],' +
            '[role="tab"],[role="checkbox"],[role="radio"],[role="switch"],[role="slider"],' +
            '[contenteditable]:not([contenteditable="false"])';

        var KEY_DIR = {
            37: 'left',
            38: 'up',
            39: 'right',
            40: 'down'
        };

        var disablePolyfill = function () {
            try {
                if (window.__spatialNavigation__ && window.__spatialNavigation__.keyMode !== 'NONE') {
                    window.__spatialNavigation__.keyMode = 'NONE';
                }
            } catch (e) {}
        };

        disablePolyfill();
        if (document.readyState === 'loading') {
            window.addEventListener('load', function () {
                setTimeout(disablePolyfill, 0);
            });
        } else {
            setTimeout(disablePolyfill, 0);
        }

        var dirFromEvent = function (event) {
            if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return null;
            var keyCode = event.keyCode || event.which;
            if (KEY_DIR[keyCode]) return KEY_DIR[keyCode];
            switch (event.key) {
                case 'ArrowLeft':
                case 'Left':
                    return 'left';
                case 'ArrowUp':
                case 'Up':
                    return 'up';
                case 'ArrowRight':
                case 'Right':
                    return 'right';
                case 'ArrowDown':
                case 'Down':
                    return 'down';
                default:
                    return null;
            }
        };

        var isEnterEvent = function (event) {
            if (event.altKey || event.ctrlKey || event.metaKey) return false;
            var keyCode = event.keyCode || event.which;
            return keyCode === 13 || event.key === 'Enter';
        };

        var isEditable = function (el) {
            if (!el || el.nodeType !== 1) return false;
            var tag = el.tagName;
            if (tag === 'TEXTAREA' || tag === 'SELECT' || el.isContentEditable) return true;
            if (tag === 'INPUT') {
                var type = (el.getAttribute('type') || 'text').toLowerCase();
                return {
                    text: 1,
                    search: 1,
                    email: 1,
                    url: 1,
                    tel: 1,
                    password: 1,
                    number: 1,
                    date: 1,
                    time: 1,
                    'datetime-local': 1,
                    month: 1,
                    week: 1,
                    range: 1,
                    file: 1,
                    color: 1
                }[type] === 1;
            }
            return false;
        };

        // Returns true when an arrow key should leave the editable element and
        // move spatial focus, false when the native caret/control should handle it.
        var shouldLeaveEditable = function (el, dir) {
            if (!el || el.nodeType !== 1) return false;
            var tag = el.tagName;
            if (tag === 'SELECT' || el.isContentEditable) return false;
            if (tag === 'TEXTAREA') {
                var start = el.selectionStart;
                var end = el.selectionEnd;
                if (start === null || end === null || start !== end) return false;
                if (dir === 'left' || dir === 'up') return start === 0;
                if (dir === 'right' || dir === 'down') return end === el.value.length;
                return false;
            }
            if (tag !== 'INPUT') return false;
            var type = (el.getAttribute('type') || 'text').toLowerCase();
            if (type === 'number' || type === 'date' || type === 'time' ||
                type === 'datetime-local' || type === 'month' || type === 'week' ||
                type === 'range' || type === 'file' || type === 'color') {
                return false;
            }
            if (type !== 'text' && type !== 'search' && type !== 'email' &&
                type !== 'url' && type !== 'tel' && type !== 'password') {
                return false;
            }
            if (dir === 'up' || dir === 'down') return true;
            var s = el.selectionStart;
            var e = el.selectionEnd;
            if (s === null || e === null || s !== e) return false;
            if (dir === 'left') return s === 0;
            if (dir === 'right') return e === el.value.length;
            return false;
        };

        var isEligible = function (el) {
            if (!el || el.nodeType !== 1) return false;
            if (el === document.body || el === root) return false;
            if (el.disabled) return false;
            try {
                if (el.matches('[data-gamepad-skip],[data-focus-guard],[hidden],[inert],[aria-hidden="true"]')) return false;
                if (el.closest('[hidden],[inert],[aria-hidden="true"]')) return false;
            } catch (e) {}
            try {
                if (el.getAttribute('aria-disabled') === 'true') return false;
            } catch (e2) {}

            var computed;
            try {
                computed = window.getComputedStyle(el);
            } catch (e3) {
                return false;
            }
            if (computed.display === 'none' || computed.visibility === 'hidden' ||
                computed.visibility === 'collapse' || computed.pointerEvents === 'none') {
                return false;
            }
            if (parseFloat(computed.opacity) === 0) return false;

            try {
                var rects = el.getClientRects();
                if (!rects || rects.length === 0) return false;
                var rect = el.getBoundingClientRect();
                if (rect.width < 1 || rect.height < 1) return false;
            } catch (e5) {
                return false;
            }

            var parent = el.parentElement;
            while (parent && parent !== root) {
                try {
                    computed = window.getComputedStyle(parent);
                } catch (e4) {
                    break;
                }
                if (computed.display === 'none' || computed.visibility === 'hidden' ||
                    computed.visibility === 'collapse' || parseFloat(computed.opacity) === 0) {
                    return false;
                }
                parent = parent.parentElement;
            }
            return true;
        };

        var getScope = function () {
            var modals = document.querySelectorAll('.modals-container');
            for (var i = modals.length - 1; i >= 0; i--) {
                if (modals[i].children && modals[i].children.length > 0) return modals[i];
            }
            var active = document.activeElement;
            if (active && active.closest) {
                var menu = active.closest('[role="menu"],[role="listbox"],[class*="portal-layer"]');
                if (menu) return menu;
            }
            var layers = document.querySelectorAll('[class*="portal-layer"]');
            for (var j = layers.length - 1; j >= 0; j--) {
                if (layers[j].children && layers[j].children.length > 0) return layers[j];
            }
            return document.body || root;
        };

        var getCandidates = function (scope) {
            var nodes;
            try {
                nodes = scope.querySelectorAll(INTERACTIVE_SELECTOR);
            } catch (e) {
                return [];
            }
            var elements = [];
            for (var i = 0; i < nodes.length; i++) {
                if (isEligible(nodes[i])) elements.push(nodes[i]);
            }
            return elements;
        };

        var firstInViewport = function (elements) {
            if (!elements.length) return null;
            var w = window.innerWidth || root.clientWidth || 0;
            var h = window.innerHeight || root.clientHeight || 0;
            for (var i = 0; i < elements.length; i++) {
                try {
                    var r = elements[i].getBoundingClientRect();
                    if (r.bottom > 0 && r.right > 0 && r.top < h && r.left < w) return elements[i];
                } catch (e) {}
            }
            return elements[0];
        };

        var focusElement = function (el) {
            var focused = false;
            try {
                el.focus({ preventScroll: true });
                focused = document.activeElement === el;
            } catch (e) {
                try {
                    el.focus();
                    focused = document.activeElement === el;
                } catch (e2) {}
            }
            if (!focused) {
                try {
                    el.setAttribute('tabindex', '-1');
                    el.focus({ preventScroll: true });
                    focused = document.activeElement === el;
                } catch (e3) {}
            }
            if (focused) {
                try {
                    el.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: 'auto' });
                } catch (e4) {
                    try {
                        el.scrollIntoView(false);
                    } catch (e5) {}
                }
            }
            return focused;
        };

        var navigate = function (dir, event) {
            var scope = getScope();
            var elements = getCandidates(scope);
            var active = document.activeElement;
            var current = null;

            if (active && active !== document.body && active !== root &&
                scope.contains(active) && isEligible(active)) {
                current = active;
            }

            if (!current) {
                var first = firstInViewport(elements);
                if (first && focusElement(first)) {
                    event.preventDefault();
                }
                return;
            }

            var curRect;
            try {
                curRect = current.getBoundingClientRect();
            } catch (e) {
                return;
            }
            var cx = curRect.left + curRect.width / 2;
            var cy = curRect.top + curRect.height / 2;
            var horizontal = dir === 'left' || dir === 'right';
            var best = null;
            var bestScore = Infinity;

            for (var i = 0; i < elements.length; i++) {
                var candidate = elements[i];
                if (candidate === current) continue;
                var r;
                try {
                    r = candidate.getBoundingClientRect();
                } catch (e2) {
                    continue;
                }
                if (r.width < 1 || r.height < 1) continue;
                var beyond =
                    (dir === 'left' && r.right <= curRect.left + 1) ||
                    (dir === 'right' && r.left >= curRect.right - 1) ||
                    (dir === 'up' && r.bottom <= curRect.top + 1) ||
                    (dir === 'down' && r.top >= curRect.bottom - 1);
                if (!beyond) continue;
                var ex = r.left + r.width / 2;
                var ey = r.top + r.height / 2;
                var dx = ex - cx;
                var dy = ey - cy;
                var primary = horizontal ? Math.abs(dx) : Math.abs(dy);
                var secondary = horizontal ? Math.abs(dy) : Math.abs(dx);
                var score = primary + secondary * 3;
                if (score < bestScore - 0.001) {
                    best = candidate;
                    bestScore = score;
                }
            }

            if (best && focusElement(best)) {
                event.preventDefault();
            }
        };

        var handleEnter = function (event) {
            if (event.defaultPrevented || event.repeat) return;
            var active = document.activeElement;
            if (isEditable(active)) return;
            if (active && active.tagName === 'SELECT') return;

            var target = active;
            if (!target || target === document.body || target === root) {
                target = event.target && event.target.nodeType === 1 ? event.target : null;
            }
            if (!target || target.nodeType !== 1) return;
            if (isEditable(target) || target.tagName === 'SELECT') return;

            if (target.closest) {
                try {
                    if (target.closest('[data-gamepad-skip],[data-focus-guard]')) return;
                } catch (e) {}
            }

            var tag = target.tagName;
            if (tag === 'BUTTON' || tag === 'SUMMARY' ||
                (tag === 'A' && target.hasAttribute('href')) ||
                (tag === 'INPUT' && /^(button|submit|reset|image)$/i.test(target.type || ''))) {
                return;
            }

            if (target.getAttribute && target.getAttribute('aria-disabled') === 'true') return;
            if (target.classList && target.classList.contains('disabled')) return;
            if (target.disabled) return;

            try {
                target.click();
                event.preventDefault();
            } catch (e2) {}
        };

        var onKeyDown = function (event) {
            if (event.defaultPrevented || event.isComposing) return;
            disablePolyfill();

            var dir = dirFromEvent(event);
            if (dir) {
                var active = document.activeElement;
                if (isEditable(active) && !shouldLeaveEditable(active, dir)) return;
                navigate(dir, event);
                return;
            }

            if (isEnterEvent(event)) {
                handleEnter(event);
            }
        };

        window.addEventListener('keydown', onKeyDown, false);
    } catch (err) {
        try {
            if (window.console && console.error) {
                console.error('[web] TV remote setup failed', err);
            }
        } catch (e) {}
    }
})();

;(function () {
    'use strict';

    if (typeof window === 'undefined' || typeof document === 'undefined') {
        return;
    }
    if (window.__stremioAccountQrInstalled || document.getElementById('stremio-account-qr')) {
        return;
    }
    window.__stremioAccountQrInstalled = true;

    var LINK_ORIGIN = 'https://link.stremio.com';
    var LINK_API = LINK_ORIGIN + '/api/v2/';
    var POLL_INTERVAL_MS = 3000;
    var SESSION_TTL_MS = 4 * 60 * 1000;
    var MAX_POLLS = 80;
    var REQUEST_TIMEOUT_MS = 10000;
    var RETRY_DELAY_MS = 6000;
    var AUTH_WAIT_MS = 20000;
    var PANEL_ID = 'stremio-account-qr';
    var STYLE_ID = 'stremio-account-qr-styles';

    var panel = null;
    var els = null;
    var qrTarget = '';
    var current = null;
    var sessionCounter = 0;
    var syncScheduled = false;
    var observer = null;

    function injectStyles() {
        if (document.getElementById(STYLE_ID)) {
            return;
        }
        var style = document.createElement('style');
        style.id = STYLE_ID;
        style.textContent = [
            '#' + PANEL_ID + ' { box-sizing: border-box; width: 100%; margin-top: 1rem; padding: .85rem 1rem; border: 1px solid var(--overlay-color, rgba(255,255,255,.18)); border-radius: var(--border-radius, .75rem); background: var(--surface-background-color, var(--overlay-color, rgba(255,255,255,.08))); color: var(--foreground-color-primary, var(--primary-foreground-color, #fff)); font-family: inherit; text-align: left; }',
            '#' + PANEL_ID + ' *, #' + PANEL_ID + ' *::before, #' + PANEL_ID + ' *::after { box-sizing: border-box; }',
            '#' + PANEL_ID + ' [hidden] { display: none !important; }',
            '#' + PANEL_ID + ' .saqr-head { display: flex; align-items: center; justify-content: space-between; margin-bottom: .65rem; }',
            '#' + PANEL_ID + ' .saqr-title { flex: 1 1 auto; min-width: 0; font-size: 1rem; font-weight: 700; line-height: 1.25; }',
            '#' + PANEL_ID + ' .saqr-refresh { flex: none; margin-left: .75rem; padding: .35rem .75rem; border: 1px solid currentColor; border-radius: 999px; background: transparent; color: inherit; font: inherit; font-size: .85rem; font-weight: 600; line-height: 1.2; cursor: pointer; }',
            '#' + PANEL_ID + ' .saqr-refresh:disabled { opacity: .45; cursor: default; }',
            '#' + PANEL_ID + ' .saqr-content { display: flex; align-items: center; }',
            '#' + PANEL_ID + ' .saqr-qr-wrap { flex: none; width: 8rem; height: 8rem; margin-right: .9rem; padding: .3rem; border-radius: .5rem; background: #fff; color: #1a1a1a; display: flex; align-items: center; justify-content: center; overflow: hidden; }',
            '#' + PANEL_ID + ' .saqr-qr { display: block; width: 100%; height: 100%; object-fit: contain; }',
            '#' + PANEL_ID + ' .saqr-qr-placeholder { padding: .25rem; font-size: .8rem; line-height: 1.25; text-align: center; }',
            '#' + PANEL_ID + ' .saqr-details { flex: 1 1 auto; min-width: 0; }',
            '#' + PANEL_ID + ' .saqr-status { font-size: .95rem; line-height: 1.3; opacity: .94; overflow-wrap: break-word; }',
            '#' + PANEL_ID + ' .saqr-code-line { display: flex; align-items: baseline; flex-wrap: wrap; margin-top: .45rem; }',
            '#' + PANEL_ID + ' .saqr-code-label { margin-right: .45rem; font-size: .75rem; letter-spacing: .06em; text-transform: uppercase; opacity: .65; }',
            '#' + PANEL_ID + ' .saqr-code { font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; font-size: 1.45rem; line-height: 1.1; font-weight: 700; letter-spacing: .16em; user-select: all; }',
            '#' + PANEL_ID + ' .saqr-link { display: inline-block; margin-top: .45rem; color: inherit; font-size: .86rem; line-height: 1.25; text-decoration: underline; overflow-wrap: anywhere; }',
            '#' + PANEL_ID + ' .saqr-refresh:focus, #' + PANEL_ID + ' .saqr-link:focus { outline: var(--focus-outline-size, .2rem) solid currentColor; outline-offset: .15rem; }',
            '@media (max-width: 380px) { #' + PANEL_ID + ' { padding: .7rem .75rem; } #' + PANEL_ID + ' .saqr-qr-wrap { width: 6.75rem; height: 6.75rem; margin-right: .65rem; } #' + PANEL_ID + ' .saqr-code { font-size: 1.2rem; } }'
        ].join('\n');
        (document.head || document.documentElement).appendChild(style);
    }

    function makeElement(tag, className, text) {
        var el = document.createElement(tag);
        if (className) {
            el.className = className;
        }
        if (typeof text === 'string') {
            el.textContent = text;
        }
        return el;
    }

    function createPanel() {
        var root = makeElement('div');
        root.id = PANEL_ID;
        root.setAttribute('role', 'region');
        root.setAttribute('aria-label', 'Stremio account sign-in with QR code');

        var head = makeElement('div', 'saqr-head');
        var title = makeElement('div', 'saqr-title', 'Sign in with QR code');
        var refresh = makeElement('button', 'saqr-refresh', 'New code');
        refresh.type = 'button';
        refresh.disabled = true;
        head.appendChild(title);
        head.appendChild(refresh);

        var content = makeElement('div', 'saqr-content');
        var qrWrap = makeElement('div', 'saqr-qr-wrap');
        var qr = document.createElement('img');
        qr.className = 'saqr-qr';
        qr.alt = 'QR code to sign in to your Stremio account';
        qr.referrerPolicy = 'no-referrer';
        qr.hidden = true;
        var placeholder = makeElement('div', 'saqr-qr-placeholder', 'Loading QR…');
        qrWrap.appendChild(qr);
        qrWrap.appendChild(placeholder);

        var details = makeElement('div', 'saqr-details');
        var status = makeElement('div', 'saqr-status', 'Loading a sign-in code…');
        status.setAttribute('role', 'status');
        status.setAttribute('aria-live', 'polite');

        var codeLine = makeElement('div', 'saqr-code-line');
        codeLine.hidden = true;
        var codeLabel = makeElement('span', 'saqr-code-label', 'Code');
        var code = makeElement('span', 'saqr-code', '');
        codeLine.appendChild(codeLabel);
        codeLine.appendChild(code);

        var link = makeElement('a', 'saqr-link', 'Open link.stremio.com');
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        link.referrerPolicy = 'no-referrer';
        link.hidden = true;

        details.appendChild(status);
        details.appendChild(codeLine);
        details.appendChild(link);
        content.appendChild(qrWrap);
        content.appendChild(details);
        root.appendChild(head);
        root.appendChild(content);

        els = {
            panel: root,
            refresh: refresh,
            qrWrap: qrWrap,
            qr: qr,
            placeholder: placeholder,
            status: status,
            codeLine: codeLine,
            code: code,
            link: link
        };

        qr.addEventListener('load', function () {
            if (qrTarget && qr.getAttribute('src') === qrTarget) {
                qr.hidden = false;
                placeholder.hidden = true;
            }
        });
        qr.addEventListener('error', function () {
            if (qrTarget && qr.getAttribute('src') === qrTarget) {
                qr.hidden = true;
                placeholder.hidden = false;
                placeholder.textContent = 'QR image unavailable. Use the link or code.';
            }
        });
        refresh.addEventListener('click', function (event) {
            if (event && typeof event.preventDefault === 'function') {
                event.preventDefault();
            }
            if (current && current.phase === 'signing-in') {
                return;
            }
            startSession();
        });

        return root;
    }

    function clearCodeUi() {
        qrTarget = '';
        els.qr.removeAttribute('src');
        els.qr.hidden = true;
        els.placeholder.hidden = false;
        els.placeholder.textContent = 'Loading QR…';
        els.status.textContent = '';
        els.code.textContent = '';
        els.codeLine.hidden = true;
        els.link.removeAttribute('href');
        els.link.hidden = true;
    }

    function renderLoading() {
        if (!els) {
            return;
        }
        clearCodeUi();
        els.qrWrap.hidden = false;
        els.placeholder.textContent = 'Loading QR…';
        els.status.textContent = 'Loading a sign-in code…';
        els.refresh.disabled = true;
        els.refresh.textContent = 'New code';
        els.panel.setAttribute('aria-busy', 'true');
    }

    function renderCode(session) {
        if (!els || session !== current) {
            return;
        }
        els.panel.setAttribute('aria-busy', 'false');
        els.qrWrap.hidden = false;
        els.placeholder.hidden = false;
        els.placeholder.textContent = 'Loading QR…';
        els.qr.hidden = true;
        qrTarget = session.qr;
        els.qr.setAttribute('src', session.qr);
        if (els.qr.complete && els.qr.naturalWidth > 0) {
            els.qr.hidden = false;
            els.placeholder.hidden = true;
        }
        els.status.textContent = 'Scan with your phone camera, or open link.stremio.com and enter the code.';
        els.code.textContent = session.code;
        els.codeLine.hidden = false;
        els.link.setAttribute('href', session.link);
        els.link.hidden = false;
        els.refresh.disabled = false;
        els.refresh.textContent = 'New code';
    }

    function renderSigningIn() {
        if (!els) {
            return;
        }
        clearCodeUi();
        els.qrWrap.hidden = true;
        els.status.textContent = 'Approved. Signing in to Stremio…';
        els.refresh.disabled = true;
        els.refresh.textContent = 'New code';
        els.panel.setAttribute('aria-busy', 'true');
    }

    function renderProblem(message, retryLabel) {
        if (!els) {
            return;
        }
        clearCodeUi();
        els.qrWrap.hidden = true;
        els.status.textContent = message;
        els.refresh.disabled = false;
        els.refresh.textContent = retryLabel || 'Try again';
        els.panel.setAttribute('aria-busy', 'false');
    }

    function setStatus(message) {
        if (els) {
            els.status.textContent = message;
        }
    }

    function isLoginRoute() {
        var raw = String(window.location.hash || '').replace(/^#/, '');
        if (!raw && window.location.pathname === '/intro') {
            raw = '/intro' + (window.location.search || '');
        }
        var queryIndex = raw.indexOf('?');
        var path = queryIndex === -1 ? raw : raw.slice(0, queryIndex);
        if (path !== '/intro' && path !== '/intro/') {
            return false;
        }
        var query = queryIndex === -1 ? '' : raw.slice(queryIndex + 1);
        var form = null;
        try {
            form = new URLSearchParams(query).get('form');
        } catch (e) {
            var match = /(?:^|&)form=([^&]+)/.exec(query);
            if (match) {
                try {
                    form = decodeURIComponent(match[1]);
                } catch (decodeError) {
                    form = match[1];
                }
            }
        }
        if (form === 'signup') {
            return false;
        }
        if (form === 'login') {
            return true;
        }
        // The Intro form can stay on login after the query param is removed
        // or while switching via client-side routing. Prefer the visible form.
        var options = findOptionsContainer();
        return !!(options && findSignupButton(options));
    }

    function findOptionsContainer() {
        var scopes = [];
        var app = document.getElementById('app');
        if (app) {
            scopes.push(app);
        }
        scopes.push(document);
        var i, j, intro, options;
        for (i = 0; i < scopes.length; i++) {
            var intros = scopes[i].querySelectorAll('[class*="intro-container"]');
            for (j = 0; j < intros.length; j++) {
                intro = intros[j];
                options = intro.querySelector('[class*="options-container"]');
                if (options) {
                    return options;
                }
            }
        }
        return null;
    }

    function findSignupButton(options) {
        var children = options.children || [];
        for (var i = 0; i < children.length; i++) {
            var className = children[i].getAttribute('class') || '';
            if (className.indexOf('signup-form-button') !== -1) {
                return children[i];
            }
        }
        return null;
    }

    function detachPanel() {
        if (panel && panel.parentNode) {
            panel.parentNode.removeChild(panel);
        }
    }

    function disposeSession(session) {
        if (!session) {
            return;
        }
        if (session.pollTimer) {
            clearTimeout(session.pollTimer);
            session.pollTimer = null;
        }
        if (session.authTimer) {
            clearTimeout(session.authTimer);
            session.authTimer = null;
        }
        session.alive = false;
        if (session.controller) {
            try {
                session.controller.abort();
            } catch (e) {}
        }
        if (session === current) {
            current = null;
        }
    }

    function failSession(session, message, phase) {
        if (session !== current) {
            return;
        }
        if (session.pollTimer) {
            clearTimeout(session.pollTimer);
            session.pollTimer = null;
        }
        if (session.authTimer) {
            clearTimeout(session.authTimer);
            session.authTimer = null;
        }
        session.alive = false;
        session.phase = phase || 'error';
        session.code = '';
        session.link = '';
        session.qr = '';
        if (session.controller) {
            try {
                session.controller.abort();
            } catch (e) {}
        }
        renderProblem(message, session.phase === 'expired' ? 'New code' : 'Try again');
    }

    function normalizeCode(value) {
        if (typeof value !== 'string') {
            return '';
        }
        var code = value.trim().toUpperCase();
        return /^[A-Z0-9]{3,32}$/.test(code) ? code : '';
    }

    function officialLink(raw, code) {
        var fallback = code ? LINK_ORIGIN + '/' + encodeURIComponent(code) : '';
        if (typeof raw !== 'string' || !raw) {
            return fallback;
        }
        try {
            var url = new URL(raw, LINK_ORIGIN);
            if (
                url.protocol === 'https:' &&
                url.hostname === 'link.stremio.com' &&
                url.port === '' &&
                !url.username &&
                !url.password &&
                url.pathname === '/' + code
            ) {
                return url.href;
            }
        } catch (e) {}
        return fallback;
    }

    function officialQr(raw, link) {
        var fallback = link ? LINK_ORIGIN + '/qr?data=' + encodeURIComponent(link) : '';
        if (typeof raw !== 'string' || !raw) {
            return fallback;
        }
        try {
            var url = new URL(raw, LINK_ORIGIN);
            if (
                url.protocol === 'https:' &&
                url.hostname === 'link.stremio.com' &&
                url.port === '' &&
                !url.username &&
                !url.password &&
                url.pathname === '/qr'
            ) {
                return url.href;
            }
        } catch (e) {}
        return fallback;
    }

    function usableToken(value) {
        return typeof value === 'string' && value.length > 0 && value.length <= 8192 && !/\s/.test(value);
    }

    function requestJson(url, sessionSignal) {
        return new Promise(function (resolve, reject) {
            if (typeof fetch !== 'function') {
                reject(new Error('fetch unavailable'));
                return;
            }
            if (sessionSignal && sessionSignal.aborted) {
                reject(new Error('aborted'));
                return;
            }
            var controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
            var timer = null;
            var onAbort = function () {
                if (controller) {
                    controller.abort();
                }
            };
            if (sessionSignal) {
                sessionSignal.addEventListener('abort', onAbort, { once: true });
            }
            if (controller) {
                timer = setTimeout(function () {
                    controller.abort();
                }, REQUEST_TIMEOUT_MS);
            }
            function cleanup() {
                if (timer) {
                    clearTimeout(timer);
                }
                if (sessionSignal) {
                    try {
                        sessionSignal.removeEventListener('abort', onAbort);
                    } catch (e) {}
                }
            }
            fetch(url, {
                method: 'GET',
                cache: 'no-store',
                credentials: 'omit',
                referrerPolicy: 'no-referrer',
                signal: controller ? controller.signal : undefined
            }).then(function (response) {
                if (!response.ok) {
                    throw new Error('http error');
                }
                return response.json();
            }).then(function (data) {
                cleanup();
                resolve(data);
            }, function (error) {
                cleanup();
                reject(error);
            });
        });
    }

    function schedulePoll(session, delay) {
        if (session !== current || !session.alive || session.phase !== 'waiting') {
            return;
        }
        if (session.pollTimer) {
            clearTimeout(session.pollTimer);
        }
        session.pollTimer = setTimeout(function () {
            session.pollTimer = null;
            poll(session);
        }, delay);
    }

    function poll(session) {
        if (session !== current || !session.alive || session.phase !== 'waiting') {
            return;
        }
        if (!isLoginRoute()) {
            detachPanel();
            disposeSession(session);
            return;
        }
        if (Date.now() >= session.expiresAt || session.polls >= MAX_POLLS) {
            failSession(session, 'This QR code has expired. Select New code to continue.', 'expired');
            return;
        }
        session.polls += 1;
        var url = LINK_API + 'read?type=Read&code=' + encodeURIComponent(session.code);
        requestJson(url, session.controller ? session.controller.signal : null).then(function (data) {
            if (session !== current || !session.alive || session.phase !== 'waiting') {
                return;
            }
            var result = data && data.result;
            var error = data && data.error;
            if (result && typeof result.authKey === 'string' && result.authKey) {
                if (!usableToken(result.authKey)) {
                    failSession(session, 'The sign-in response was invalid. Select New code and try again.');
                    return;
                }
                session.consecutiveErrors = 0;
                session.phase = 'signing-in';
                session.code = '';
                session.link = '';
                session.qr = '';
                renderSigningIn();
                submitToken(session, result.authKey);
                return;
            }
            session.consecutiveErrors = 0;
            if (error) {
                var errorCode = typeof error.code === 'number' ? error.code : Number(error.code);
                if (errorCode !== 101) {
                    failSession(session, 'This QR code is no longer valid. Select New code to continue.', 'expired');
                    return;
                }
            }
            schedulePoll(session, POLL_INTERVAL_MS);
        }, function () {
            if (session !== current || !session.alive || session.phase !== 'waiting') {
                return;
            }
            session.consecutiveErrors = (session.consecutiveErrors || 0) + 1;
            if (session.consecutiveErrors >= 3) {
                failSession(session, 'Connection problem while waiting for sign-in. Select Try again.');
                return;
            }
            setStatus('Connection problem. Still trying…');
            schedulePoll(session, RETRY_DELAY_MS);
        });
    }

    function waitForAuth(session) {
        var deadline = Date.now() + AUTH_WAIT_MS;
        function check() {
            if (session !== current || !session.alive || session.phase !== 'signing-in') {
                return;
            }
            var core = window.core;
            if (!core || typeof core.getState !== 'function') {
                failSession(session, 'Sign-in could not complete. Select New code and try again.');
                return;
            }
            Promise.resolve().then(function () {
                return core.getState('ctx');
            }).then(function (ctx) {
                if (session !== current || !session.alive) {
                    return;
                }
                if (ctx && ctx.profile && ctx.profile.auth) {
                    session.phase = 'done';
                    setStatus('Signed in. Loading your Stremio account…');
                    return;
                }
                if (Date.now() >= deadline) {
                    failSession(session, 'Sign-in did not complete. Select New code and try again.');
                    return;
                }
                session.authTimer = setTimeout(check, 500);
            }, function () {
                if (session !== current || !session.alive) {
                    return;
                }
                if (Date.now() >= deadline) {
                    failSession(session, 'Sign-in did not complete. Select New code and try again.');
                    return;
                }
                session.authTimer = setTimeout(check, 500);
            });
        }
        check();
    }

    function submitToken(session, token) {
        var core = window.core;
        if (!core || typeof core.dispatch !== 'function') {
            failSession(session, 'Stremio is not ready to sign in yet. Select New code and try again.');
            return;
        }
        var dispatched;
        try {
            dispatched = core.dispatch({
                action: 'Ctx',
                args: {
                    action: 'Authenticate',
                    args: {
                        type: 'LoginWithToken',
                        token: token
                    }
                }
            });
        } catch (e) {
            failSession(session, 'Sign-in could not start. Select New code and try again.');
            return;
        }
        Promise.resolve(dispatched).then(function () {
            if (session !== current || !session.alive) {
                return;
            }
            waitForAuth(session);
        }, function () {
            if (session !== current || !session.alive) {
                return;
            }
            failSession(session, 'Sign-in could not complete. Select New code and try again.');
        });
    }

    function startSession() {
        if (current) {
            disposeSession(current);
        }
        var session = {
            id: ++sessionCounter,
            alive: true,
            phase: 'creating',
            controller: typeof AbortController !== 'undefined' ? new AbortController() : null,
            code: '',
            link: '',
            qr: '',
            expiresAt: 0,
            polls: 0,
            consecutiveErrors: 0,
            pollTimer: null,
            authTimer: null
        };
        current = session;
        renderLoading();
        var signal = session.controller ? session.controller.signal : null;
        requestJson(LINK_API + 'create?type=Create', signal).then(function (data) {
            if (session !== current || !session.alive) {
                return;
            }
            var result = data && data.result;
            var code = normalizeCode(result && result.code);
            var link = officialLink(result && result.link, code);
            var qr = officialQr(result && result.qrcode, link);
            if (!code || !link || !qr) {
                failSession(session, 'Could not load a sign-in code. Select New code and try again.');
                return;
            }
            session.code = code;
            session.link = link;
            session.qr = qr;
            session.phase = 'waiting';
            session.expiresAt = Date.now() + SESSION_TTL_MS;
            session.polls = 0;
            session.consecutiveErrors = 0;
            renderCode(session);
            schedulePoll(session, 2500);
        }, function () {
            if (session !== current || !session.alive) {
                return;
            }
            failSession(session, 'Could not get a sign-in code. Check your connection and try again.');
        });
    }

    function sync() {
        syncScheduled = false;
        if (!isLoginRoute()) {
            detachPanel();
            if (current) {
                disposeSession(current);
            }
            return;
        }
        var options = findOptionsContainer();
        if (!options) {
            return;
        }
        if (!panel) {
            panel = createPanel();
        }
        if (panel.parentNode !== options) {
            var signupButton = findSignupButton(options);
            if (signupButton && signupButton.parentNode === options) {
                options.insertBefore(panel, signupButton);
            } else {
                options.appendChild(panel);
            }
        }
        if (!current) {
            startSession();
        }
    }

    function scheduleSync() {
        if (syncScheduled) {
            return;
        }
        syncScheduled = true;
        setTimeout(sync, 30);
    }

    function init() {
        injectStyles();
        window.addEventListener('hashchange', scheduleSync);
        window.addEventListener('popstate', scheduleSync);
        if (typeof MutationObserver !== 'undefined' && document.documentElement) {
            observer = new MutationObserver(scheduleSync);
            observer.observe(document.documentElement, { childList: true, subtree: true });
        } else {
            setInterval(scheduleSync, 1000);
        }
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', scheduleSync);
        } else {
            scheduleSync();
        }
    }

    init();
})();
